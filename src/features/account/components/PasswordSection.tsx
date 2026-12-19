"use client";

import { useState, type FormEvent } from "react";
import { AuthPasswordField, AuthTextField } from "@/features/auth/components/portal/AuthFields";
import { evaluatePasswordStrength } from "@/features/auth/lib/auth.helpers";
import { useFreshAuth } from "../hooks/useFreshAuth";
import { postJson } from "../lib/api-client";
import { validateNewPassword } from "../lib/account-validation";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_PRIMARY } from "./AccountCard";
import { FreshCodeField } from "./FreshCodeField";
import { Notice } from "./Notice";

export function PasswordSection({ profile }: { profile: AccountProfile }) {
  const fresh = useFreshAuth(profile.factors);
  const { copy, isSpanish } = fresh;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [code, setCode] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{
    kind: "error" | "success";
    text: string;
    reauth?: boolean;
  } | null>(null);

  const strength = evaluatePasswordStrength(next);
  const labels = isSpanish
    ? ["Sin evaluar", "Débil", "Aceptable", "Fuerte", "Muy fuerte"]
    : ["Not rated", "Weak", "Fair", "Strong", "Very strong"];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const verdict = validateNewPassword(next, profile.hasPassword ? current : undefined);
    if (verdict !== "ok") {
      const text =
        verdict === "too_short"
          ? copy.password.tooShort
          : verdict === "same_as_current"
            ? copy.password.same
            : copy.password.tooWeak;
      setMessage({ kind: "error", text });
      return;
    }
    if (next !== confirm) {
      setMessage({ kind: "error", text: copy.password.mismatch });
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
    const result = await postJson("/api/account/password", {
      currentPassword: current,
      newPassword: next,
    });
    setBusy(false);
    setCode("");
    if (!result.ok) {
      const failure = fresh.describeFailure(result, {
        current_password_wrong: copy.password.wrongCurrent,
        current_password_required: copy.password.wrongCurrent,
        password_too_short: copy.password.tooShort,
        password_too_weak: copy.password.tooWeak,
        password_same_as_current: copy.password.same,
      });
      setMessage({ kind: "error", text: failure.message, reauth: failure.reauth });
      return;
    }
    setCurrent("");
    setNext("");
    setConfirm("");
    setMessage({ kind: "success", text: copy.password.saved });
  }

  return (
    <AccountCard
      id="password"
      title={copy.password.title}
      description={profile.hasPassword ? copy.password.description : copy.password.noPassword}
    >
      <form onSubmit={submit} noValidate className="max-w-md space-y-4">
        {profile.hasPassword && (
          <AuthTextField
            id="account-current-password"
            name="currentPassword"
            type="password"
            label={copy.password.current}
            autoComplete="current-password"
            placeholder="••••••••••••"
            value={current}
            onChange={setCurrent}
          />
        )}
        <AuthPasswordField
          isSignup
          id="account-new-password"
          label={copy.password.next}
          isSpanish={isSpanish}
          value={next}
          visible={visible}
          strength={strength}
          strengthLabels={labels}
          onChange={setNext}
          onToggleVisible={() => setVisible((prev) => !prev)}
        />
        <AuthTextField
          id="account-confirm-password"
          name="confirmPassword"
          type={visible ? "text" : "password"}
          label={copy.password.confirm}
          autoComplete="new-password"
          placeholder="••••••••••••"
          value={confirm}
          onChange={setConfirm}
        />
        {fresh.needsCode && (
          <FreshCodeField
            id="account-password-code"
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
        <button type="submit" disabled={busy || !next} className={BUTTON_PRIMARY}>
          {busy ? copy.common.working : copy.password.submit}
        </button>
      </form>
    </AccountCard>
  );
}
