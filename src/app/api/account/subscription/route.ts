import { NextResponse } from "next/server";
import { matchesPausePhrase } from "@/features/account/lib/account-validation";
import { createRateLimiter } from "@/features/account/lib/rate-limit";
import { authorizeSensitiveRequest } from "@/features/account/server/guard";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import {
  changeSubscription,
  getBillingSummary,
  type BillingAction,
} from "@/features/billing/server/polar-subscriptions";

export const dynamic = "force-dynamic";

const allowRead = createRateLimiter(30, 60 * 1000);

function returnUrlFor(request: Request) {
  return `${new URL(request.url).origin}/account#subscription`;
}

/** GET /api/account/subscription: plan, renewal date and credits for the signed-in user. */
export async function GET(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return NextResponse.json({ status: "not_configured" });

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    return NextResponse.json(
      { error: "unauthenticated", code: "unauthenticated" },
      { status: 401 }
    );
  }
  if (!allowRead(data.user.id)) {
    return NextResponse.json(
      { error: "too_many_attempts", code: "too_many_attempts" },
      { status: 429 }
    );
  }

  const summary = await getBillingSummary(data.user.id, returnUrlFor(request));
  if (summary.status === "error") {
    return NextResponse.json({ error: "unavailable", code: "unavailable" }, { status: 502 });
  }
  return NextResponse.json(summary);
}

const FAILURE_STATUS = {
  not_configured: 503,
  no_subscription: 404,
  not_allowed: 403,
  payment_failed: 402,
  conflict: 409,
  unavailable: 502,
} as const;

/**
 * POST /api/account/subscription  { action: "pause" | "resume", confirmation?: string }
 * Pausing needs the typed phrase. Both need a fresh sign-in (and a fresh 2FA code when enabled).
 */
export async function POST(request: Request) {
  const guard = await authorizeSensitiveRequest(request);
  if (!guard.ok) return guard.response;
  const { user, body } = guard;

  const action = body.action;
  if (action !== "pause" && action !== "resume") {
    return NextResponse.json({ error: "bad_request", code: "bad_request" }, { status: 400 });
  }
  if (action === "pause" && !matchesPausePhrase(body.confirmation)) {
    return NextResponse.json(
      { error: "confirmation_mismatch", code: "confirmation_mismatch" },
      { status: 400 }
    );
  }

  const result = await changeSubscription(user.id, action as BillingAction, returnUrlFor(request));
  if (!result.ok) {
    return NextResponse.json(
      { error: result.failure, code: result.failure },
      { status: FAILURE_STATUS[result.failure] }
    );
  }
  return NextResponse.json(result.response);
}
