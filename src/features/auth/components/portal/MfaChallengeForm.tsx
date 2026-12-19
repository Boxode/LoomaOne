"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { isValidTotpCode } from "../../lib/auth.helpers";
import {
  getMfaState,
  listVerifiedTotpFactors,
  verifyTotpCode,
  type TotpFactor,
} from "../../lib/mfa";
import { createSupabaseBrowserClient } from "../../lib/supabase-browser";
import { AuthFeedback } from "./AuthFeedback";

interface MfaChallengeFormProps {
  /** Called once the session has been upgraded to AAL2. */
  onVerified: () => void;
  /** Called when there is no session to upgrade (expired link, direct visit). */
  onExpired: () => void;
}

/**
 * Second-factor step shown after a password or OAuth sign-in when the account has an
 * authenticator app enrolled. It loads the account's factors itself so it can be rendered
 * from either the password flow or the OAuth callback redirect.
 */
export function MfaChallengeForm({ onVerified, onExpired }: MfaChallengeFormProps) {
  const { isSpanish } = useLocale();
  const [factors, setFactors] = useState<TotpFactor[] | null>(null);
  const [factorId, setFactorId] = useState("");
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createSupabaseBrowserClient();
      const state = supabase ? await getMfaState(supabase) : null;
      if (cancelled) return;
      if (!supabase || !state?.needsChallenge) {
        onExpired();
        return;
      }
      const list = await listVerifiedTotpFactors(supabase);
      if (cancelled) return;
      if (list.length === 0) {
        onExpired();
        return;
      }
      setFactors(list);
      setFactorId(list[0].id);
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [onExpired]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!isValidTotpCode(code)) {
      setError(
        isSpanish ? "Ingresa el código de 6 dígitos." : "Enter the 6-digit code from your app."
      );
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setSubmitting(true);
    const ok = await verifyTotpCode(supabase, factorId, code);
    setSubmitting(false);
    if (!ok) {
      setCode("");
      setError(
        isSpanish
          ? "Código incorrecto o vencido. Inténtalo de nuevo."
          : "That code is incorrect or expired. Try again."
      );
      return;
    }
    onVerified();
  }

  if (!factors) {
    return (
      <p role="status" className="py-8 text-center font-mono text-xs text-(--muted)">
        {isSpanish ? "Cargando verificación…" : "Loading verification…"}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(255,244,224,0.24)] bg-[#0E1220] text-(--ai-star)">
            <ShieldCheck size={19} aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-serif text-[1.7rem] leading-tight text-(--text)">
            {isSpanish ? "Verificación en dos pasos" : "Two-step verification"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-(--muted-strong)">
            {isSpanish
              ? "Abre tu app de autenticación e ingresa el código de 6 dígitos de Looma One."
              : "Open your authenticator app and enter the 6-digit code for Looma One."}
          </p>
        </div>

        {factors.length > 1 && (
          <div>
            <label
              htmlFor="mfa-factor"
              className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted-strong)"
            >
              {isSpanish ? "Dispositivo" : "Device"}
            </label>
            <select
              id="mfa-factor"
              value={factorId}
              onChange={(event) => setFactorId(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-md border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3 text-sm text-(--text)"
            >
              {factors.map((factor) => (
                <option key={factor.id} value={factor.id}>
                  {factor.friendlyName}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="mfa-code"
            className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted-strong)"
          >
            {isSpanish ? "Código de verificación" : "Verification code"}
          </label>
          <input
            id="mfa-code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={7}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="123 456"
            className="mt-1.5 h-12 w-full rounded-md border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3.5 text-center font-mono text-xl tracking-[0.4em] text-(--text) placeholder:text-(--muted) focus:border-(--ai-star) focus:outline-none"
          />
        </div>

        <AuthFeedback error={error} status={null} />

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md border border-[#FFF4E0] bg-[#FFF4E0] font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#05060A] transition-all hover:bg-[#FFF9ED] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? isSpanish
              ? "Verificando…"
              : "Verifying…"
            : isSpanish
              ? "Verificar y entrar"
              : "Verify and continue"}
        </button>
      </form>

      <form action="/auth/signout" method="post" className="text-center">
        <button
          type="submit"
          className="cursor-pointer font-mono text-[0.64rem] uppercase tracking-[0.1em] text-(--muted) hover:text-(--ai-star)"
        >
          {isSpanish ? "Cancelar y salir" : "Cancel and sign out"}
        </button>
      </form>
    </div>
  );
}
