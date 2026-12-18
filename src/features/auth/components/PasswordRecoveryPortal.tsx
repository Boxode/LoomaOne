"use client";

import Link from "next/link";
import { ArrowLeft, KeyRound, Mail } from "lucide-react";
import { LoomaOneLogo } from "@/shared/ui";
import { usePasswordRecovery } from "../hooks/usePasswordRecovery";
import type { RecoveryMode } from "../content/recovery.copy";
import { AuthCosmicBackdrop } from "./AuthCosmicBackdrop";
import { AuthPasswordField, AuthTextField } from "./portal/AuthFields";
import { RecoveryNotices } from "./portal/RecoveryNotices";
import { RecoverySubmitButton } from "./portal/RecoverySubmitButton";

interface PasswordRecoveryPortalProps {
  mode: RecoveryMode;
}

/**
 * Password recovery & reset portal (/forgot-password and /reset-password)
 * backed by Supabase Auth (bcrypt password hashing + PKCE recovery token exchange).
 */
export function PasswordRecoveryPortal({ mode }: PasswordRecoveryPortalProps) {
  const recovery = usePasswordRecovery();
  const { isSpanish, messages } = recovery;
  const isReset = mode === "reset";

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex min-h-screen flex-1 flex-col overflow-x-clip text-[#EDEFF5]"
    >
      <AuthCosmicBackdrop />

      <div className="mx-auto w-full max-w-315 px-4 pt-24 sm:px-8 sm:pt-28">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:text-(--ai-star)"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isSpanish ? "Volver a iniciar sesión" : "Back to sign in"}</span>
        </Link>
      </div>

      <section className="mx-auto flex w-full max-w-315 flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-115 rounded-[10px] border border-[rgba(237,239,245,0.16)] bg-[#080B14]/78 p-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col items-center text-center">
            <LoomaOneLogo size={34} />
            <div className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,244,224,0.24)] bg-[#0E1220] text-(--ai-star)">
              {isReset ? (
                <KeyRound size={18} aria-hidden="true" />
              ) : (
                <Mail size={18} aria-hidden="true" />
              )}
            </div>
            <h1 className="mt-4 font-serif text-[2rem] leading-[1.06] tracking-[-0.02em] text-(--text)">
              {messages.title(mode)}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-(--muted-strong)">
              {messages.description(mode)}
            </p>
          </div>

          <RecoveryNotices
            isReset={isReset}
            isSpanish={isSpanish}
            error={recovery.errorMessage}
            success={recovery.successMessage}
          />

          {!isReset ? (
            <form onSubmit={recovery.handleForgotSubmit} noValidate className="mt-6 space-y-4">
              <AuthTextField
                id="recovery-email"
                name="email"
                type="email"
                label={isSpanish ? "Correo electrónico" : "Email address"}
                autoComplete="email"
                placeholder="name@company.com"
                value={recovery.email}
                onChange={recovery.setEmail}
              />
              <RecoverySubmitButton
                submitting={recovery.submitting}
                idleLabel={isSpanish ? "Enviar enlace de recuperación" : "Send reset link"}
                busyLabel={isSpanish ? "Enviando enlace..." : "Sending link..."}
              />
            </form>
          ) : (
            <form onSubmit={recovery.handleResetSubmit} noValidate className="mt-6 space-y-4">
              <AuthPasswordField
                isSignup
                id="reset-password"
                label={isSpanish ? "Nueva contraseña" : "New password"}
                isSpanish={isSpanish}
                value={recovery.password}
                visible={recovery.showPassword}
                strength={recovery.strength}
                strengthLabels={messages.strengthLabels}
                onChange={recovery.setPassword}
                onToggleVisible={recovery.toggleShowPassword}
              />
              <AuthTextField
                id="reset-password-confirm"
                name="confirmPassword"
                type={recovery.showPassword ? "text" : "password"}
                label={isSpanish ? "Confirmar nueva contraseña" : "Confirm new password"}
                autoComplete="new-password"
                placeholder="••••••••••••"
                value={recovery.confirmPassword}
                onChange={recovery.setConfirmPassword}
              />
              <RecoverySubmitButton
                submitting={recovery.submitting}
                idleLabel={isSpanish ? "Guardar nueva contraseña" : "Save new password"}
                busyLabel={isSpanish ? "Actualizando contraseña..." : "Updating password..."}
              />
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
