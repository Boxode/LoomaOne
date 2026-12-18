/**
 * In-memory abuse controls for the public `/api/weave` endpoint.
 * Per-isolate state: a best-effort first line of defence. Use Cloudflare Rate Limiting
 * rules at the edge for a global guarantee.
 */
import type { HeroScriptedExample } from "../content";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const GLOBAL_MAX_AI_REQUESTS_PER_WINDOW = 300;
const MAX_TRACKED_IPS = 1000;
const CACHE_TTL_MS = 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;

const responseCache = new Map<string, { example: HeroScriptedExample; expiresAt: number }>();
const ipBuckets = new Map<string, number[]>();
let globalWindowStart = 0;
let globalCount = 0;

/** True when the caller (or the whole instance) has exhausted the AI budget for this window. */
export function isRateLimited(ip: string, now: number): boolean {
  if (now - globalWindowStart > RATE_WINDOW_MS) {
    globalWindowStart = now;
    globalCount = 0;
  }
  if (globalCount >= GLOBAL_MAX_AI_REQUESTS_PER_WINDOW) return true;

  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, recent);
    return true;
  }

  // Evict the oldest tracked IP instead of wiping every bucket (which would reset all limits).
  if (!ipBuckets.has(ip) && ipBuckets.size >= MAX_TRACKED_IPS) {
    const oldest = ipBuckets.keys().next().value;
    if (oldest !== undefined) ipBuckets.delete(oldest);
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  globalCount += 1;
  return false;
}

export function getCachedWeave(key: string, now: number): HeroScriptedExample | null {
  const cached = responseCache.get(key);
  return cached && cached.expiresAt > now ? cached.example : null;
}

export function setCachedWeave(key: string, example: HeroScriptedExample, now: number) {
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = responseCache.keys().next().value;
    if (oldest) responseCache.delete(oldest);
  }
  responseCache.set(key, { example, expiresAt: now + CACHE_TTL_MS });
}
