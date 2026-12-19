import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import { sanitizeInternalPath } from "@/shared/lib/security";

/**
 * GET /auth/callback
 * Exchanges the Supabase OAuth 2.0 PKCE authorization code (Google, GitHub, Microsoft/Azure)
 * or email confirmation code for an HttpOnly session cookie.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextPath = sanitizeInternalPath(searchParams.get("next"), "/pricing");

  if (!code || code.length > 2048) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(`${origin}/login?error=auth_not_configured`);
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(`${origin}/login?error=oauth_exchange_failed`);
  }

  // Accounts with an authenticator app must pass the second factor before the session is usable.
  const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (assurance?.nextLevel === "aal2" && assurance.currentLevel !== "aal2") {
    return NextResponse.redirect(`${origin}/login?mfa=1&next=${encodeURIComponent(nextPath)}`);
  }

  return NextResponse.redirect(`${origin}${nextPath}`);
}
