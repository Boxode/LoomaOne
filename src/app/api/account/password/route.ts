import { NextResponse } from "next/server";
import { validateNewPassword } from "@/features/account/lib/account-validation";
import { authorizeSensitiveRequest, hasPasswordIdentity } from "@/features/account/server/guard";

export const dynamic = "force-dynamic";

function reject(status: number, code: string) {
  return NextResponse.json({ error: code, code }, { status });
}

/**
 * POST /api/account/password
 * Changes the password. Accounts that already have a password must prove the current one, which
 * Supabase verifies. Every other session is revoked afterwards, so a stolen session dies here.
 */
export async function POST(request: Request) {
  const guard = await authorizeSensitiveRequest(request);
  if (!guard.ok) return guard.response;
  const { supabase, user, body } = guard;

  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const needsCurrent = hasPasswordIdentity(user);

  if (needsCurrent && (!currentPassword || currentPassword.length > 256)) {
    return reject(400, "current_password_required");
  }
  const verdict = validateNewPassword(newPassword, needsCurrent ? currentPassword : undefined);
  if (verdict !== "ok") return reject(400, `password_${verdict}`);

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
    ...(needsCurrent ? { current_password: currentPassword } : {}),
  });
  if (error) {
    const wrongCurrent = error.code === "current_password_mismatch";
    return reject(
      wrongCurrent ? 400 : 422,
      wrongCurrent ? "current_password_wrong" : "password_failed"
    );
  }

  await supabase.auth.signOut({ scope: "others" }).catch(() => undefined);
  return NextResponse.json({ ok: true });
}
