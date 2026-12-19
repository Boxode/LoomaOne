import { NextResponse } from "next/server";
import { grantCustomCredits } from "@/features/billing/server/grant-credits";
import { verifyWebhook } from "@/features/billing/server/webhook-signature";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 256 * 1024;

/**
 * Polar webhook receiver. No cookies or CSRF here: the HMAC signature is the authentication.
 * Answers 2xx only when the event is done (or irrelevant), so Polar retries real failures.
 */
export async function POST(request: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET?.trim();
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }

  const valid = await verifyWebhook({
    secret,
    id: request.headers.get("webhook-id"),
    timestamp: request.headers.get("webhook-timestamp"),
    signatureHeader: request.headers.get("webhook-signature"),
    rawBody,
  });
  if (!valid) return NextResponse.json({ error: "invalid_signature" }, { status: 403 });

  let event: { type?: unknown; data?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody) as typeof event;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  if (event.type === "order.paid" && event.data && typeof event.data === "object") {
    const result = await grantCustomCredits(event.data);
    if (result.handled && "error" in result) {
      // 5xx makes Polar retry; a malformed order will not get better, so it is acknowledged.
      const retry = result.error === "polar_failed" || result.error === "not_configured";
      return NextResponse.json({ error: result.error }, { status: retry ? 502 : 202 });
    }
  }
  return NextResponse.json({ received: true });
}
