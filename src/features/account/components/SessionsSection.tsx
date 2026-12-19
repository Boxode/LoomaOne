"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/features/auth/lib/supabase-browser";
import { useFreshAuth } from "../hooks/useFreshAuth";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_GHOST, BUTTON_PRIMARY } from "./AccountCard";
import { Notice } from "./Notice";

export function SessionsSection({ profile }: { profile: AccountProfile }) {
  const fresh = useFreshAuth(profile.factors);
  const { copy, isSpanish } = fresh;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  async function signOutOthers() {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signOut({ scope: "others" });
    setBusy(false);
    setMessage(
      error
        ? { kind: "error", text: copy.common.generic }
        : { kind: "success", text: copy.sessions.othersDone }
    );
  }

  const lastSignIn = profile.lastSignInAt
    ? new Intl.DateTimeFormat(isSpanish ? "es-MX" : "en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(profile.lastSignInAt))
    : "—";

  return (
    <AccountCard id="sessions" title={copy.sessions.title} description={copy.sessions.description}>
      <p className="font-mono text-xs text-(--muted-strong)">
        {copy.sessions.lastSignIn}: <span className="text-(--text)">{lastSignIn}</span>
      </p>
      {message && (
        <div className="mt-4">
          <Notice kind={message.kind}>{message.text}</Notice>
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={busy}
          onClick={() => void signOutOthers()}
          className={BUTTON_PRIMARY}
        >
          {busy ? copy.common.working : copy.sessions.others}
        </button>
        <form action="/auth/signout" method="post">
          <button type="submit" className={BUTTON_GHOST}>
            {copy.sessions.thisDevice}
          </button>
        </form>
      </div>

      <div className="mt-6 border-t border-[rgba(237,239,245,0.12)] pt-5">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong)">
          {copy.notifications.title}
        </p>
        <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-(--muted)">
          {copy.notifications.body}
        </p>
      </div>
    </AccountCard>
  );
}
