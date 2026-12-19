"use client";

import { useState, type FormEvent } from "react";
import { useFreshAuth } from "../hooks/useFreshAuth";
import { postJson } from "../lib/api-client";
import { validateNewEmail } from "../lib/account-validation";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_PRIMARY, FIELD_INPUT, FIELD_LABEL } from "./AccountCard";
import { FreshCodeField } from "./FreshCodeField";
import { Notice } from "./Notice";

export function EmailSection({ profile }: { profile: AccountProfile }) {
  const fresh = useFreshAuth(profile.factors);
  const { copy } = fresh;
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{
    kind: "error" | "success";
    text: string;
    reauth?: boolean;
  } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    if (!validateNewEmail(email, profile.email)) {
      setMessage({ kind: "error", text: copy.email.invalid });
      return;
    }
    setBusy(true);
    const codeError = await fresh.confirmCode(code);
    if (codeError) {
      setBusy(false);
      setCode("");
      setMessage({ kind: "error", text: codeError });
      return;
    }
    const result = await postJson("/api/account/email", { email: email.trim() });
    setBusy(false);
    setCode("");
    if (!result.ok) {
      const failure = fresh.describeFailure(result, { email_invalid: copy.email.invalid });
      setMessage({ kind: "error", text: failure.message, reauth: failure.reauth });
      return;
    }
    setEmail("");
    setMessage({ kind: "success", text: copy.email.sent });
    fresh.router.refresh();
  }

  return (
    <AccountCard id="email" title={copy.email.title} description={copy.email.description}>
      <p className="font-mono text-sm text-(--text)">
        <span className={FIELD_LABEL}>{copy.email.current}</span>
        <span className="mt-1 block">{profile.email}</span>
      </p>

      {profile.pendingEmail && (
        <div className="mt-4">
          <Notice kind="info">{copy.email.pending(profile.pendingEmail)}</Notice>
        </div>
      )}

      <form onSubmit={submit} noValidate className="mt-6 max-w-md space-y-4">
        <div>
          <label htmlFor="account-new-email" className={FIELD_LABEL}>
            {copy.email.newLabel}
          </label>
          <input
            id="account-new-email"
            type="email"
            autoComplete="email"
            value={email}
            disabled={busy}
            onChange={(event) => setEmail(event.target.value)}
            className={FIELD_INPUT}
          />
        </div>
        {fresh.needsCode && (
          <FreshCodeField
            id="account-email-code"
            label={copy.common.codeLabel}
            hint={copy.common.codeHint}
            value={code}
            disabled={busy}
            onChange={setCode}
          />
        )}
        {message && (
          <Notice
            kind={message.kind}
            action={
              message.reauth && (
                <button
                  type="button"
                  onClick={() => void fresh.signInAgain()}
                  className="cursor-pointer font-mono text-[0.64rem] uppercase tracking-[0.1em] underline"
                >
                  {copy.common.reauthButton}
                </button>
              )
            }
          >
            {message.text}
          </Notice>
        )}
        <button type="submit" disabled={busy || !email} className={BUTTON_PRIMARY}>
          {busy ? copy.common.working : copy.email.submit}
        </button>
      </form>
    </AccountCard>
  );
}
