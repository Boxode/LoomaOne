/**
 * Request-level security guards shared by Route Handlers.
 * Pure functions on Web-standard types so they stay testable and runtime-agnostic.
 */

const CONTROL_OR_BACKSLASH = /[\u0000-\u001f\u007f\\]/;

/**
 * Returns a same-origin relative path or `fallback`.
 * Rejects protocol-relative (`//host`), backslash tricks (`/\host`), control characters
 * and anything that does not resolve back to the same origin.
 */
export function sanitizeInternalPath(candidate: string | null | undefined, fallback: string) {
  if (!candidate) return fallback;
  if (!candidate.startsWith("/") || candidate.startsWith("//")) return fallback;
  if (CONTROL_OR_BACKSLASH.test(candidate)) return fallback;
  try {
    const probe = new URL(candidate, "https://internal.invalid");
    if (probe.origin !== "https://internal.invalid") return fallback;
    return `${probe.pathname}${probe.search}${probe.hash}`;
  } catch {
    return fallback;
  }
}

/**
 * CSRF / cost-abuse guard: browsers always send `Origin` on cross-site POSTs.
 * A request without `Origin` (same-site tools, server-to-server) is allowed; a mismatching one is not.
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

/**
 * Client IP for rate limiting. Prefers headers set by the edge (Cloudflare) that clients cannot spoof,
 * and never trusts the left-most `X-Forwarded-For` entry (attacker-controlled).
 */
export function getTrustedClientIp(headers: Headers): string {
  const edge = headers.get("cf-connecting-ip") ?? headers.get("x-real-ip");
  if (edge) return edge.trim().slice(0, 64);
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",");
    return (parts[parts.length - 1] ?? "").trim().slice(0, 64) || "unknown";
  }
  return "unknown";
}

/**
 * Reads and parses a JSON body while enforcing a hard byte limit.
 * Returns `null` when the body is oversized or invalid.
 */
export async function readJsonBody(request: Request, maxBytes: number): Promise<unknown | null> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > maxBytes) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}
