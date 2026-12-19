import { NextResponse } from "next/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import { isSameOriginRequest, readJsonBody } from "@/shared/lib/security";
import { evaluateFreshAuth } from "../lib/fresh-auth";
import { createRateLimiter } from "../lib/rate-limit";

const allowAttempt = createRateLimiter(8, 10 * 60 * 1000);

export type GuardResult =
  | { ok: true; supabase: SupabaseClient; user: User; body: Record<string, unknown> }
  | { ok: false; response: NextResponse };

function fail(status: number, code: string): GuardResult {
  return { ok: false, response: NextResponse.json({ error: code, code }, { status }) };
}

/**
 * Shared gate for every sensitive account route:
 * same-origin (CSRF) → JSON body with a hard size cap → verified user (JWT checked against
 * Supabase, never just decoded) → rate limit → fresh sign-in and, with 2FA, a fresh TOTP code.
 */
export async function authorizeSensitiveRequest(request: Request): Promise<GuardResult> {
  if (!isSameOriginRequest(request)) return fail(403, "forbidden");
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return fail(415, "unsupported_media_type");
  }

  const parsed = await readJsonBody(request, 4096);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    return fail(400, "bad_request");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return fail(503, "auth_not_configured");

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return fail(401, "unauthenticated");
  const user = data.user;

  if (!allowAttempt(user.id)) return fail(429, "too_many_attempts");

  const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const verdict = evaluateFreshAuth({
    lastSignInAt: user.last_sign_in_at,
    nowMs: Date.now(),
    mfaEnrolled: assurance?.nextLevel === "aal2",
    currentLevel: assurance?.currentLevel,
    methods: (assurance?.currentAuthenticationMethods ?? []).filter(
      (entry): entry is { method: string; timestamp: number } => typeof entry === "object"
    ),
  });
  if (verdict !== "ok") return fail(403, verdict);

  return { ok: true, supabase, user, body: parsed as Record<string, unknown> };
}

export function hasPasswordIdentity(user: User): boolean {
  return (user.identities ?? []).some((identity) => identity.provider === "email");
}
