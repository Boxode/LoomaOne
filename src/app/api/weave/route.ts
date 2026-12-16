import { NextResponse, type NextRequest } from "next/server";
import type { HeroScriptedExample, Locale } from "@/features/landing/content";
import {
  synthesizeHeroUniverse,
  validateAndNormalizeWeave,
} from "@/features/landing/lib/weave-synthesizer";

const MAX_PROMPT_LENGTH = 160;
const AI_TIMEOUT_MS = 4500;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const CACHE_TTL_MS = 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;

const responseCache = new Map<string, { example: HeroScriptedExample; expiresAt: number }>();
const ipBuckets = new Map<string, number[]>();

const SYSTEM_INSTRUCTIONS = `You power an interactive product preview on the landing page of Looma One (an AI office suite uniting Docs, Sheets, and Slides).
Given a short user prompt, invent plausible, cohesive demo content across 3 synced files and return ONLY valid JSON matching this exact shape:
{
  "docs": {
    "fileName": "Short_Slug_Name.ldoc",
    "heading": "Project Title · Subtitle",
    "lines": ["Concise sentence 1.", "Concise sentence 2.", "Concise sentence 3 with a metric or target."]
  },
  "sheets": {
    "fileName": "Short_Slug_Data.lsht",
    "columns": ["Column1", "Column2", "Column3"],
    "rows": [
      ["Row 1 label", "$value", "tag"],
      ["Row 2 label", "$value", "tag"],
      ["Row 3 label", "$value", "tag"],
      ["Total or Goal", "$total", "+delta%"]
    ],
    "formulaNote": "=SUM(B2:B4) · linked to Slide 02",
    "chartBars": [
      { "label": "P1", "value": 34 },
      { "label": "P2", "value": 52 },
      { "label": "P3", "value": 74 },
      { "label": "P4", "value": 92 }
    ]
  },
  "slides": {
    "fileName": "Short_Slug_Deck.lsld",
    "deckTitle": "Project Title · Deck",
    "cards": [
      { "title": "Slide 1 title", "caption": "Synced from Looma Docs" },
      { "title": "Slide 2 title", "caption": "Live B2:C5 range from Sheets" },
      { "title": "Slide 3 title", "caption": "Execution roadmap or next step" }
    ]
  }
}
Rules:
- Reply in the SAME language as the user's prompt (Spanish or English).
- Keep numbers internally coherent between Docs, Sheets, and Slides.
- All chartBars values must be integers between 20 and 98.
- Never include markdown fences, comments, or unsafe/NSFW text.`;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(ip: string, now: number): boolean {
  if (ipBuckets.size > 1000) ipBuckets.clear();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return false;
}

function setCached(key: string, example: HeroScriptedExample, now: number) {
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = responseCache.keys().next().value;
    if (oldest) responseCache.delete(oldest);
  }
  responseCache.set(key, { example, expiresAt: now + CACHE_TTL_MS });
}

function stripJsonFences(text: string): string {
  return text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

async function generateWithGemini(prompt: string, signal: AbortSignal): Promise<unknown> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.LOOMA_GEMINI_MODEL || "gemini-2.5-flash";

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTIONS }] },
        contents: [{ role: "user", parts: [{ text: `User prompt: ${prompt}` }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.7,
          maxOutputTokens: 700,
        },
      }),
    }
  );

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) return null;
  return JSON.parse(stripJsonFences(rawText));
}

async function generateWithOpenAI(prompt: string, signal: AbortSignal): Promise<unknown> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const isGroqKey = apiKey.startsWith("gsk_");
  const endpoint =
    process.env.OPENAI_BASE_URL ||
    (isGroqKey
      ? "https://api.groq.com/openai/v1/chat/completions"
      : "https://api.openai.com/v1/chat/completions");
  const model =
    process.env.LOOMA_OPENAI_MODEL || (isGroqKey ? "openai/gpt-oss-120b" : "gpt-4o-mini");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    signal,
    body: JSON.stringify({
      model,
      temperature: 0.7,
      max_tokens: 1400,
      ...(isGroqKey ? { reasoning_effort: "low" } : {}),
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_INSTRUCTIONS },
        { role: "user", content: `User prompt: ${prompt}` },
      ],
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const rawText = data.choices?.[0]?.message?.content;
  if (!rawText) return null;
  return JSON.parse(stripJsonFences(rawText));
}

/**
 * POST /api/weave
 * Generates a live 3-app preview with an LLM when GEMINI_API_KEY or OPENAI_API_KEY
 * is configured, falling back seamlessly to semantic synthesis otherwise.
 */
export async function POST(req: NextRequest) {
  let body: { prompt?: unknown; locale?: unknown };
  try {
    body = (await req.json()) as { prompt?: unknown; locale?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawPrompt = typeof body.prompt === "string" ? body.prompt.trim().replace(/\s+/g, " ") : "";
  if (rawPrompt.length < 2) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  const prompt = rawPrompt.slice(0, MAX_PROMPT_LENGTH);
  const locale: Locale = body.locale === "es-MX" || body.locale === "es" ? "es-MX" : "en";
  const now = Date.now();
  const cacheKey = `${locale}:${prompt.toLowerCase()}`;

  const cached = responseCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return NextResponse.json({ source: "ai", cached: true, example: cached.example });
  }

  const hasAiProvider = Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
  if (!hasAiProvider || isRateLimited(getClientIp(req), now)) {
    return NextResponse.json({
      source: "local",
      example: synthesizeHeroUniverse(prompt, locale),
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

  try {
    const rawJson = process.env.GEMINI_API_KEY
      ? await generateWithGemini(prompt, controller.signal)
      : await generateWithOpenAI(prompt, controller.signal);

    if (!rawJson) {
      return NextResponse.json({
        source: "local",
        example: synthesizeHeroUniverse(prompt, locale),
      });
    }

    const example = validateAndNormalizeWeave(rawJson, prompt, locale);
    setCached(cacheKey, example, now);
    return NextResponse.json({ source: "ai", example });
  } catch {
    return NextResponse.json({
      source: "local",
      example: synthesizeHeroUniverse(prompt, locale),
    });
  } finally {
    clearTimeout(timeout);
  }
}
