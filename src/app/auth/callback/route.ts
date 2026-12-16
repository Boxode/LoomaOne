import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";

/**
 * Prevents open-redirect attacks by ensuring the redirect target is a safe relative path.
 */
function sanitizeNextPath(nextParam: string | null): string {
  if (!nextParam) return "/pricing";
  if (!nextParam.startsWith("/") || nextParam.startsWith("//")) return "/pricing";
  return nextParam;
}

/**
 * GET /auth/callback
 * Exchanges the Supabase OAuth 2.0 PKCE authorization code (Google, GitHub, Microsoft/Azure)
 * or email confirmation code for an HttpOnly session cookie.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextPath = sanitizeNextPath(searchParams.get("next"));

  if (!code) {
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

  return NextResponse.redirect(`${origin}${nextPath}`);
}
