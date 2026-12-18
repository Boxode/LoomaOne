/**
 * LLM provider adapters for the landing "weave" preview.
 * Server-only: reads API keys from the environment and never exposes them to the client.
 */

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

const MAX_PROVIDER_RESPONSE_CHARS = 20_000;

function stripJsonFences(text: string): string {
  return text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function parseProviderJson(rawText: string | undefined): unknown {
  if (!rawText || rawText.length > MAX_PROVIDER_RESPONSE_CHARS) return null;
  return JSON.parse(stripJsonFences(rawText));
}

/** Accepts only HTTPS endpoints so API keys are never sent over cleartext or to odd schemes. */
function resolveOpenAiEndpoint(isGroqKey: boolean): string {
  const fallback = isGroqKey
    ? "https://api.groq.com/openai/v1/chat/completions"
    : "https://api.openai.com/v1/chat/completions";
  const custom = process.env.OPENAI_BASE_URL?.trim();
  if (!custom) return fallback;
  try {
    const url = new URL(custom);
    return url.protocol === "https:" ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

export function hasAiProvider(): boolean {
  return Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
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
  return parseProviderJson(data.candidates?.[0]?.content?.parts?.[0]?.text);
}

async function generateWithOpenAI(prompt: string, signal: AbortSignal): Promise<unknown> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const isGroqKey = apiKey.startsWith("gsk_");
  const endpoint = resolveOpenAiEndpoint(isGroqKey);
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
  return parseProviderJson(data.choices?.[0]?.message?.content);
}

/** Dispatches to the configured provider (Gemini first, then OpenAI-compatible). */
export function generateWeaveJson(prompt: string, signal: AbortSignal): Promise<unknown> {
  return process.env.GEMINI_API_KEY
    ? generateWithGemini(prompt, signal)
    : generateWithOpenAI(prompt, signal);
}
