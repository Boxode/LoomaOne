import { NextResponse } from "next/server";
import { validateNewEmail } from "@/features/account/lib/account-validation";
import { authorizeSensitiveRequest } from "@/features/account/server/guard";

export const dynamic = "force-dynamic";

/**
 * POST /api/account/email
 * Starts an email change. With "Secure email change" enabled in Supabase, the change only takes
 * effect after the link sent to BOTH the old and the new address is confirmed.
 */
export async function POST(request: Request) {
  const guard = await authorizeSensitiveRequest(request);
  if (!guard.ok) return guard.response;
  const { supabase, user, body } = guard;

  if (!validateNewEmail(body.email, user.email)) {
    return NextResponse.json({ error: "email_invalid", code: "email_invalid" }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  const { error } = await supabase.auth.updateUser(
    { email: (body.email as string).trim() },
    { emailRedirectTo: `${origin}/auth/callback?next=/account` }
  );
  if (error) {
    return NextResponse.json({ error: "email_failed", code: "email_failed" }, { status: 422 });
  }
  return NextResponse.json({ ok: true });
}
