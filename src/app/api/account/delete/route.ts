import { NextResponse } from "next/server";
import { matchesDeletePhrase } from "@/features/account/lib/account-validation";
import { createSupabaseAdminClient } from "@/features/account/server/admin-client";
import { authorizeSensitiveRequest } from "@/features/account/server/guard";

export const dynamic = "force-dynamic";

/**
 * POST /api/account/delete
 * Permanently deletes the signed-in account. Requires: same-origin request, a verified user, a
 * recent sign-in (and a fresh authenticator code when 2FA is on), and the typed confirmation phrase.
 */
export async function POST(request: Request) {
  const guard = await authorizeSensitiveRequest(request);
  if (!guard.ok) return guard.response;
  const { supabase, user, body } = guard;

  if (!matchesDeletePhrase(body.confirmation)) {
    return NextResponse.json(
      { error: "confirmation_mismatch", code: "confirmation_mismatch" },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "deletion_unavailable", code: "deletion_unavailable" },
      { status: 503 }
    );
  }

  // Best effort: the profile picture lives under the user's own folder.
  await admin.storage
    .from("avatars")
    .remove([`${user.id}/avatar.webp`])
    .catch(() => undefined);

  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    console.error("[account] delete failed", { userId: user.id, status: error.status });
    return NextResponse.json({ error: "delete_failed", code: "delete_failed" }, { status: 500 });
  }

  // The auth user is gone; clear the cookies on this device as well.
  await supabase.auth.signOut().catch(() => undefined);
  return NextResponse.json({ ok: true });
}
