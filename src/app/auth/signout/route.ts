import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";

/**
 * POST /auth/signout
 * Revokes the current Supabase session and clears HttpOnly auth cookies.
 */
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const { origin } = new URL(request.url);
  return NextResponse.redirect(`${origin}/`, { status: 303 });
}
