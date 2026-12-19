"use client";

import { useState, type FormEvent } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { isValidTotpCode, normalizeTotpCode } from "@/features/auth/lib/auth.helpers";
import { createSupabaseBrowserClient } from "@/features/auth/lib/supabase-browser";
import { useFreshAuth } from "../hooks/useFreshAuth";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_GHOST, BUTTON_PRIMARY, FIELD_INPUT, FIELD_LABEL } from "./AccountCard";
import { Notice } from "./Notice";
import { SensitiveDialog } from "./SensitiveDialog";

interface Enrollment {
  factorId: string;
  qrCode: string;
  secret: string;
}

export function MfaSection({ profile }: { profile: AccountProfile }) {
  const fresh = useFreshAuth(profile.factors);
  const { copy, isSpanish } = fresh;
  const enabled = profile.factors.length > 0;
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  async function startEnrollment() {
    setMessage(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    // Abandoned, never-verified setups would otherwise pile up and block new enrolments.
    const { data: existing } = await supabase.auth.mfa.listFactors();
    for (const factor of existing?.all ?? []) {
      if (factor.status === "unverified") await supabase.auth.mfa.unenroll({ factorId: factor.id });
    }
    const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      issuer: "Looma One",
      friendlyName: `Authenticator ${stamp}`,
    });
    setBusy(false);
    if (error || !data) {
      setMessage({ kind: "error", text: copy.mfa.enrollFailed });
      return;
    }
    setEnrollment({ factorId: data.id, qrCode: data.totp.qr_code, secret: data.totp.secret });
    setCode("");
  }

  async function cancelEnrollment() {
    const supabase = createSupabaseBrowserClient();
    if (supabase && enrollment) await supabase.auth.mfa.unenroll({ factorId: enrollment.factorId });
    setEnrollment(null);
    setCode("");
  }

  async function verifyEnrollment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enrollment) return;
    setMessage(null);
    if (!isValidTotpCode(code)) {
      setMessage({ kind: "error", text: copy.common.codeInvalid });
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: enrollment.factorId,
      code: normalizeTotpCode(code),
    });
    setBusy(false);
    if (error) {
      setCode("");
      setMessage({ kind: "error", text: copy.common.codeWrong });
      return;
    }
    setEnrollment(null);
    setCode("");
    setMessage({ kind: "success", text: copy.mfa.enabled });
    fresh.router.refresh();
  }

  async function removeFactor(factorId: string) {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return { error: copy.common.generic };
    const { error } = await supabase.auth.mfa.unenroll({ factorId });
    if (error) return { error: copy.common.generic };
    setRemoving(null);
    setMessage({ kind: "success", text: copy.mfa.removed });
    fresh.router.refresh();
    return null;
  }

  const removingFactor = profile.factors.find((factor) => factor.id === removing);
  const formatter = new Intl.DateTimeFormat(isSpanish ? "es-MX" : "en", { dateStyle: "medium" });

  return (
    <AccountCard
      id="two-step"
      title={copy.mfa.title}
      description={copy.mfa.description}
      badge={{ label: enabled ? copy.mfa.on : copy.mfa.off, tone: enabled ? "good" : "warn" }}
    >
      {!enabled && !enrollment && (
        <div className="mb-5 flex items-start gap-3 rounded-md border border-[rgba(249,115,22,0.3)] bg-[rgba(249,115,22,0.06)] p-4 text-sm text-[#FDBA74]">
          <ShieldAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <p>{copy.mfa.offWarning}</p>
        </div>
      )}

      {enabled && (
        <div className="mb-5">
          <p className={FIELD_LABEL}>{copy.mfa.devices}</p>
          <ul className="mt-2 divide-y divide-[rgba(237,239,245,0.12)] border-y border-[rgba(237,239,245,0.12)]">
            {profile.factors.map((factor) => (
              <li key={factor.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-[#6EE7B7]" />
                  <div className="min-w-0">
                    <p className="truncate text-sm text-(--text)">{factor.friendlyName}</p>
                    <p className="font-mono text-[0.62rem] text-(--muted)">
                      {copy.mfa.added} {formatter.format(new Date(factor.createdAt))}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRemoving(factor.id)}
                  className={`${BUTTON_GHOST} h-9 px-3 text-[0.62rem]`}
                >
                  {copy.mfa.remove}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {enrollment ? (
        <form onSubmit={verifyEnrollment} noValidate className="space-y-5">
          <p className="text-sm text-(--muted-strong)">{copy.mfa.scan}</p>
          <div className="flex flex-wrap items-start gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- inline SVG QR returned by Supabase */}
            <img
              src={enrollment.qrCode}
              alt=""
              width={176}
              height={176}
              className="h-44 w-44 rounded-md bg-white p-2"
            />
            <div className="min-w-0 max-w-sm space-y-2">
              <p className="text-xs text-(--muted)">{copy.mfa.manual}</p>
              <code className="block break-all rounded-md border border-[rgba(237,239,245,0.16)] bg-[#05070E] px-3 py-2 font-mono text-xs tracking-wider text-(--text) select-all">
                {enrollment.secret}
              </code>
            </div>
          </div>

          <div>
            <label htmlFor="mfa-enroll-code" className={FIELD_LABEL}>
              {copy.mfa.enterCode}
            </label>
            <input
              id="mfa-enroll-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={7}
              placeholder="123 456"
              value={code}
              disabled={busy}
              onChange={(event) => setCode(event.target.value)}
              className={`${FIELD_INPUT} max-w-48 text-center font-mono tracking-[0.3em]`}
            />
          </div>

          <Notice kind="info">
            <strong className="font-semibold text-(--text)">{copy.mfa.backupTitle}. </strong>
            {copy.mfa.backupBody}
          </Notice>

          {message && <Notice kind={message.kind}>{message.text}</Notice>}

          <div className="flex flex-wrap gap-2.5">
            <button type="submit" disabled={busy} className={BUTTON_PRIMARY}>
              {busy ? copy.common.working : copy.mfa.verify}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void cancelEnrollment()}
              className={BUTTON_GHOST}
            >
              {copy.common.cancel}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          {message && <Notice kind={message.kind}>{message.text}</Notice>}
          <button
            type="button"
            disabled={busy}
            onClick={() => void startEnrollment()}
            className={enabled ? BUTTON_GHOST : BUTTON_PRIMARY}
          >
            {busy ? copy.common.working : enabled ? copy.mfa.addDevice : copy.mfa.enable}
          </button>
          {enabled && profile.factors.length === 1 && (
            <p className="max-w-[60ch] text-xs leading-relaxed text-(--muted)">
              {copy.mfa.backupBody}
            </p>
          )}
        </div>
      )}

      <SensitiveDialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        title={copy.mfa.removeTitle}
        body={profile.factors.length === 1 ? copy.mfa.removeLastBody : copy.mfa.removeBody}
        confirmLabel={copy.mfa.remove}
        tone="danger"
        factors={profile.factors}
        onConfirm={() => (removingFactor ? removeFactor(removingFactor.id) : Promise.resolve(null))}
      />
    </AccountCard>
  );
}
