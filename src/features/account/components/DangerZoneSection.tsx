"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/features/auth/lib/supabase-browser";
import { useFreshAuth } from "../hooks/useFreshAuth";
import { postJson } from "../lib/api-client";
import { matchesDeletePhrase } from "../lib/account-validation";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_DANGER } from "./AccountCard";
import { SensitiveDialog } from "./SensitiveDialog";

export function DangerZoneSection({ profile }: { profile: AccountProfile }) {
  const fresh = useFreshAuth(profile.factors);
  const { copy } = fresh;
  const [open, setOpen] = useState(false);

  async function deleteAccount() {
    const result = await postJson("/api/account/delete", {
      confirmation: copy.danger.phrase,
    });
    if (!result.ok) {
      const failure = fresh.describeFailure(result, {
        deletion_unavailable: copy.danger.unavailable,
        delete_failed: copy.danger.failed,
      });
      return { error: failure.message, reauth: failure.reauth };
    }
    // The session is already gone on the server; clear local state and leave.
    await createSupabaseBrowserClient()?.auth.signOut({ scope: "local" });
    window.location.assign(new URL("/", window.location.origin).toString());
    return null;
  }

  return (
    <AccountCard
      id="danger"
      tone="danger"
      title={copy.danger.title}
      description={copy.danger.description}
    >
      <button type="button" onClick={() => setOpen(true)} className={BUTTON_DANGER}>
        {copy.danger.open}
      </button>
      <SensitiveDialog
        open={open}
        onClose={() => setOpen(false)}
        title={copy.danger.dialogTitle}
        body={copy.danger.dialogBody}
        confirmLabel={copy.danger.confirm}
        tone="danger"
        factors={profile.factors}
        phrase={{
          hint: copy.danger.typeToConfirm(copy.danger.phrase),
          matches: matchesDeletePhrase,
        }}
        onConfirm={deleteAccount}
      />
    </AccountCard>
  );
}
