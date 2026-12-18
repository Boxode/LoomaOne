import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import { isSameOriginRequest } from "@/shared/lib/security";

/**
 * POST /auth/signout
 * Revokes the current Supabase session and clears HttpOnly auth cookies.
 * Cross-site requests are rejected so third-party pages cannot force a sign-out (CSRF).
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const { origin } = new URL(request.url);
  return NextResponse.redirect(`${origin}/`, { status: 303 });
}
