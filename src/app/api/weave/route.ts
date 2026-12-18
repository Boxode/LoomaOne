import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "@/features/landing/content";
import {
  synthesizeHeroUniverse,
  validateAndNormalizeWeave,
} from "@/features/landing/lib/weave-synthesizer";
import { generateWeaveJson, hasAiProvider } from "@/features/landing/server/weave-providers";
import {
  getCachedWeave,
  isRateLimited,
  setCachedWeave,
} from "@/features/landing/server/weave-limits";
import { getTrustedClientIp, isSameOriginRequest, readJsonBody } from "@/shared/lib/security";

const MAX_PROMPT_LENGTH = 160;
const MAX_BODY_BYTES = 2_048;
const AI_TIMEOUT_MS = 4500;

/**
 * POST /api/weave
 * Generates a live 3-app preview with an LLM when GEMINI_API_KEY or OPENAI_API_KEY
 * is configured, falling back seamlessly to semantic synthesis otherwise.
 */
export async function POST(req: NextRequest) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const parsed = await readJsonBody(req, MAX_BODY_BYTES);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const body = parsed as { prompt?: unknown; locale?: unknown };

  const rawPrompt = typeof body.prompt === "string" ? body.prompt.trim().replace(/\s+/g, " ") : "";
  if (rawPrompt.length < 2) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  const prompt = rawPrompt.slice(0, MAX_PROMPT_LENGTH);
  const locale: Locale = body.locale === "es-MX" || body.locale === "es" ? "es-MX" : "en";
  const now = Date.now();
  const cacheKey = `${locale}:${prompt.toLowerCase()}`;

  const cached = getCachedWeave(cacheKey, now);
  if (cached) {
    return NextResponse.json({ source: "ai", cached: true, example: cached });
  }

  const localResponse = () =>
    NextResponse.json({ source: "local", example: synthesizeHeroUniverse(prompt, locale) });

  if (!hasAiProvider() || isRateLimited(getTrustedClientIp(req.headers), now)) {
    return localResponse();
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

  try {
    const rawJson = await generateWeaveJson(prompt, controller.signal);
    if (!rawJson) return localResponse();

    const example = validateAndNormalizeWeave(rawJson, prompt, locale);
    setCachedWeave(cacheKey, example, now);
    return NextResponse.json({ source: "ai", example });
  } catch {
    return localResponse();
  } finally {
    clearTimeout(timeout);
  }
}
