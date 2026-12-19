import { NextResponse } from "next/server";
import { createRateLimiter } from "@/features/account/lib/rate-limit";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import {
  isCustom,
  isInterval,
  isPack,
  isPlan,
  isValidCustomCredits,
} from "@/features/billing/lib/checkout-catalog";
import { createCheckout } from "@/features/billing/server/polar-checkout";
import { isSameOriginRequest, readJsonBody } from "@/shared/lib/security";

export const dynamic = "force-dynamic";

const allow = createRateLimiter(10, 10 * 60 * 1000);

const FAILURE_STATUS = {
  not_configured: 503,
  unknown_product: 503,
  already_subscribed: 409,
  unavailable: 502,
} as const;

function fail(status: number, code: string) {
  return NextResponse.json({ error: code, code }, { status });
}

/**
 * POST /api/billing/checkout  { item: "pro" | "pack-2000" | …, interval?: "monthly" | "annual" }
 * Returns `{ url }`, a Polar-hosted checkout for the signed-in user. No fresh-auth is needed
 * because nothing is changed on the account; payment happens on Polar's page.
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return fail(403, "forbidden");
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return fail(415, "unsupported_media_type");
  }
  const body = await readJsonBody(request, 1024);
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "bad_request");
  const { item, interval = "monthly", credits } = body as Record<string, unknown>;
  if (!(isPlan(item) || isPack(item) || isCustom(item)) || !isInterval(interval)) {
    return fail(400, "bad_request");
  }
  if (isCustom(item) && !isValidCustomCredits(credits)) return fail(400, "invalid_amount");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return fail(503, "auth_not_configured");
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return fail(401, "unauthenticated");
  if (!allow(data.user.id)) return fail(429, "too_many_attempts");

  const result = await createCheckout({
    userId: data.user.id,
    // An unconfirmed address could belong to someone else, so it is never prefilled.
    email: data.user.email_confirmed_at ? (data.user.email ?? null) : null,
    item,
    interval,
    credits: isCustom(item) ? (credits as number) : undefined,
    origin: new URL(request.url).origin,
  });
  if (!result.ok) return fail(FAILURE_STATUS[result.failure], result.failure);
  return NextResponse.json({ url: result.url });
}
