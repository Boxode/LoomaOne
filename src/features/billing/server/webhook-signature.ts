/**
 * Standard Webhooks signature check (what Polar sends): HMAC-SHA256 over
 * `${webhook-id}.${webhook-timestamp}.${rawBody}`, base64, header `v1,<sig> v1,<sig2>`.
 * Polar's secret is `whsec_…`. Newer secrets are used as a Standard Webhooks key (base64 after the
 * prefix); older ones used the full string's UTF-8 bytes, so both keys are tried.
 */
const TOLERANCE_SECONDS = 300;

function base64ToBytes(value: string): Uint8Array | null {
  try {
    const bin = atob(value);
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

function bytesToBase64(bytes: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sign(key: Uint8Array, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    key as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return bytesToBase64(
    await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(message))
  );
}

export async function verifyWebhook(input: {
  secret: string;
  id: string | null;
  timestamp: string | null;
  signatureHeader: string | null;
  rawBody: string;
  nowMs?: number;
}): Promise<boolean> {
  const { secret, id, timestamp, signatureHeader, rawBody } = input;
  if (!secret || !id || !timestamp || !signatureHeader) return false;

  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;
  const nowSeconds = (input.nowMs ?? Date.now()) / 1000;
  if (Math.abs(nowSeconds - ts) > TOLERANCE_SECONDS) return false;

  const keys: Uint8Array[] = [];
  const decoded = secret.startsWith("whsec_") ? base64ToBytes(secret.slice(6)) : null;
  if (decoded && decoded.length > 0) keys.push(decoded);
  keys.push(new TextEncoder().encode(secret));

  const provided = signatureHeader
    .split(" ")
    .map((part) => part.trim())
    .filter((part) => part.startsWith("v1,"))
    .map((part) => part.slice(3));
  if (provided.length === 0) return false;

  const message = `${id}.${timestamp}.${rawBody}`;
  for (const key of keys) {
    const expected = await sign(key, message);
    if (provided.some((candidate) => safeEqual(candidate, expected))) return true;
  }
  return false;
}
