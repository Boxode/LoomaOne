"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
} from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { LoomaOneLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import {
  evaluatePasswordStrength,
  isValidEmail,
  type PasswordStrengthLevel,
} from "../lib/auth.helpers";
import { createSupabaseBrowserClient } from "../lib/supabase-browser";
import { AuthCosmicBackdrop } from "./AuthCosmicBackdrop";

interface PasswordRecoveryPortalProps {
  mode: "forgot" | "reset";
}

const STRENGTH_COLORS: Record<PasswordStrengthLevel, string> = {
  0: "bg-[rgba(237,239,245,0.14)]",
  1: "bg-[#FB7185]",
  2: "bg-[#F97316]",
  3: "bg-[#22D3EE]",
  4: "bg-[#10B981]",
};

/**
 * Password recovery & reset portal (/forgot-password and /reset-password)
 * backed by Supabase Auth (bcrypt password hashing + PKCE recovery token exchange).
 */
export function PasswordRecoveryPortal({ mode }: PasswordRecoveryPortalProps) {
  const { isSpanish } = useLocale();
  const isReset = mode === "reset";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const strength = evaluatePasswordStrength(password);
  const strengthLabels: Record<PasswordStrengthLevel, string> = isSpanish
    ? { 0: "Vacía", 1: "Débil", 2: "Aceptable", 3: "Fuerte", 4: "Muy segura" }
    : { 0: "Empty", 1: "Weak", 2: "Fair", 3: "Strong", 4: "Very strong" };

  async function handleForgotSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!isValidEmail(email)) {
      setErrorMessage(
        isSpanish ? "Ingresa un correo electrónico válido." : "Please enter a valid email address."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        isSpanish
          ? "La autenticación aún no está configurada en este entorno."
          : "Authentication is not configured in this environment yet."
      );
      return;
    }

    setSubmitting(true);
    const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setSubmitting(false);

    if (error) {
      setErrorMessage(
        isSpanish
          ? "No pudimos enviar el correo en este momento. Intenta nuevamente en unos minutos."
          : "We could not send the reset email right now. Please try again in a few minutes."
      );
      return;
    }

    // Neutral response prevents account enumeration.
    setSuccessMessage(
      isSpanish
        ? "Si existe una cuenta con ese correo, te enviamos un enlace seguro para restablecer tu contraseña."
        : "If an account exists for that email, we sent a secure password reset link."
    );
  }

  async function handleResetSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password.length < 10) {
      setErrorMessage(
        isSpanish
          ? "La nueva contraseña debe tener al menos 10 caracteres."
          : "Your new password must be at least 10 characters long."
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage(isSpanish ? "Las contraseñas no coinciden." : "Passwords do not match.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        isSpanish
          ? "La autenticación aún no está configurada en este entorno."
          : "Authentication is not configured in this environment yet."
      );
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);

    if (error) {
      setErrorMessage(
        isSpanish
          ? "El enlace de recuperación expiró o no es válido. Solicita uno nuevo."
          : "Your recovery link has expired or is invalid. Please request a new one."
      );
      return;
    }

    setPassword("");
    setConfirmPassword("");
    setSuccessMessage(
      isSpanish
        ? "Tu contraseña se actualizó con éxito. Ya puedes iniciar sesión con tu nueva clave."
        : "Your password has been updated successfully. You can now sign in with your new password."
    );
  }

  return (
    <main
      id="main-content"
      className="relative z-[var(--z-content)] flex min-h-screen flex-1 flex-col overflow-x-clip text-[#EDEFF5]"
    >
      <AuthCosmicBackdrop />

      <div className="mx-auto w-full max-w-[1260px] px-4 pt-24 sm:px-8 sm:pt-28">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--muted-strong)] transition-colors hover:text-[var(--ai-star)]"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isSpanish ? "Volver a iniciar sesión" : "Back to sign in"}</span>
        </Link>
      </div>

      <section className="mx-auto flex w-full max-w-[1260px] flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-[460px] rounded-[10px] border border-[rgba(237,239,245,0.16)] bg-[#080B14]/78 p-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col items-center text-center">
            <LoomaOneLogo size={42} />
            <div className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,244,224,0.24)] bg-[#0E1220] text-[var(--ai-star)]">
              {isReset ? (
                <KeyRound size={18} aria-hidden="true" />
              ) : (
                <Mail size={18} aria-hidden="true" />
              )}
            </div>
            <h1 className="mt-4 font-serif text-[2rem] leading-[1.06] tracking-[-0.02em] text-[var(--text)]">
              {isReset
                ? isSpanish
                  ? "Crea una nueva contraseña"
                  : "Set a new password"
                : isSpanish
                  ? "Recupera tu acceso"
                  : "Reset your password"}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-strong)]">
              {isReset
                ? isSpanish
                  ? "Elige una contraseña segura de al menos 10 caracteres. Se almacena cifrada con bcrypt en Supabase Auth."
                  : "Choose a strong password of at least 10 characters. Passwords are salted and hashed with bcrypt by Supabase Auth."
                : isSpanish
                  ? "Ingresa el correo de tu cuenta y te enviaremos un enlace de un solo uso para cambiar tu contraseña."
                  : "Enter your account email and we will send you a one-time link to set a new password."}
            </p>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-[6px] border border-[#FB7185]/40 bg-[#FB7185]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#FECDD3]"
            >
              <AlertCircle
                size={15}
                className="mt-0.5 shrink-0 text-[#FB7185]"
                aria-hidden="true"
              />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mt-5 space-y-3 rounded-[6px] border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-3 text-xs leading-relaxed text-[#A7F3D0]"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#10B981]"
                  aria-hidden="true"
                />
                <span>{successMessage}</span>
              </div>
              {isReset && (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[var(--ai-star)] hover:underline"
                >
                  <span>{isSpanish ? "Ir a iniciar sesión" : "Go to sign in"}</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              )}
            </div>
          )}

          {!isReset ? (
            <form onSubmit={handleForgotSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="recovery-email"
                  className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                >
                  {isSpanish ? "Correo electrónico" : "Email address"}
                </label>
                <input
                  id="recovery-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 h-11 w-full rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--ai-star)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.22)] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? isSpanish
                      ? "Enviando enlace..."
                      : "Sending link..."
                    : isSpanish
                      ? "Enviar enlace de recuperación"
                      : "Send reset link"}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reset-password"
                  className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                >
                  {isSpanish ? "Nueva contraseña" : "New password"}
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="reset-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={10}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="h-11 w-full rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 pr-11 pl-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--ai-star)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? isSpanish
                          ? "Ocultar contraseña"
                          : "Hide password"
                        : isSpanish
                          ? "Mostrar contraseña"
                          : "Show password"
                    }
                    className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[var(--muted)] hover:text-[var(--text)]"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className={cn(
                          "h-1 rounded-full transition-colors",
                          strength >= level
                            ? STRENGTH_COLORS[strength]
                            : "bg-[rgba(237,239,245,0.12)]"
                        )}
                      />
                    ))}
                  </div>
                  <p className="font-mono text-[0.6rem] text-[var(--muted)]">
                    {isSpanish ? "Seguridad: " : "Strength: "}
                    <span className="text-[var(--muted-strong)]">{strengthLabels[strength]}</span>
                    {" · "}
                    {isSpanish ? "Mínimo 10 caracteres" : "Minimum 10 characters"}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reset-password-confirm"
                  className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                >
                  {isSpanish ? "Confirmar nueva contraseña" : "Confirm new password"}
                </label>
                <input
                  id="reset-password-confirm"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={10}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="mt-1.5 h-11 w-full rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--ai-star)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.22)] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? isSpanish
                      ? "Actualizando contraseña..."
                      : "Updating password..."
                    : isSpanish
                      ? "Guardar nueva contraseña"
                      : "Save new password"}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
