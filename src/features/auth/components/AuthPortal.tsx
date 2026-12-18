"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { LoomaOneLogo } from "@/shared/ui";
import { useAuthForm } from "../hooks/useAuthForm";
import type { AuthMode } from "../lib/auth.constants";
import { AuthCosmicBackdrop } from "./AuthCosmicBackdrop";
import { AuthFeedback } from "./portal/AuthFeedback";
import { AuthPasswordField, AuthTermsCheckbox, AuthTextField } from "./portal/AuthFields";
import { AuthModeSwitch } from "./portal/AuthModeSwitch";
import { AuthShowcase } from "./portal/AuthShowcase";
import { OAuthButtons } from "./portal/OAuthButtons";

interface AuthPortalProps {
  mode: AuthMode;
}

/**
 * Frosted-glass authentication portal backed by an animated Three.js cosmic orbital scene.
 * Supports email/password + one-click Google, Microsoft, and GitHub OAuth via Supabase Auth.
 */
export function AuthPortal({ mode }: AuthPortalProps) {
  const form = useAuthForm(mode);
  const { isSpanish, isSignup, fields } = form;

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex min-h-screen flex-1 flex-col overflow-x-clip text-[#EDEFF5]"
    >
      <AuthCosmicBackdrop />

      <div className="mx-auto w-full max-w-315 px-4 pt-24 sm:px-8 sm:pt-28">
        <Link
          href="/#hero"
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(237,239,245,0.14)] bg-[#080B14]/65 px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--muted-strong) backdrop-blur-xl transition-colors hover:border-[rgba(255,244,224,0.34)] hover:text-ai-star"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
        </Link>
      </div>

      <section className="mx-auto flex w-full max-w-315 flex-1 items-center px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <AuthShowcase isSignup={isSignup} isSpanish={isSpanish} />

          <div className="lg:col-span-6">
            <div className="mx-auto max-w-115 overflow-hidden rounded-[10px] border border-[rgba(255,244,224,0.18)] bg-[#080B14]/78 shadow-[0_36px_110px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
              <div
                aria-hidden="true"
                className="h-px w-full bg-linear-to-r from-transparent via-[rgba(255,244,224,0.45)] to-transparent"
              />

              <div className="flex flex-col items-center justify-between border-b border-[rgba(237,239,245,0.1)] px-6 py-4 md:flex-row">
                <LoomaOneLogo className="pb-4 md:pb-0" />
                <AuthModeSwitch isSignup={isSignup} isSpanish={isSpanish} />
              </div>

              <div className="p-6 sm:p-7">
                <form onSubmit={form.handleSubmit} noValidate className="space-y-4">
                  {isSignup && (
                    <AuthTextField
                      id="auth-fullname"
                      name="fullName"
                      type="text"
                      label={isSpanish ? "Nombre completo" : "Full name"}
                      autoComplete="name"
                      placeholder={isSpanish ? "Ana Sofía Morales" : "Alex Rivera"}
                      value={fields.fullName}
                      onChange={form.setFullName}
                    />
                  )}

                  <AuthTextField
                    id="auth-email"
                    name="email"
                    type="email"
                    label={isSpanish ? "Correo electrónico" : "Email address"}
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={fields.email}
                    onChange={form.setEmail}
                  />

                  <AuthPasswordField
                    isSignup={isSignup}
                    isSpanish={isSpanish}
                    value={fields.password}
                    visible={fields.showPassword}
                    strength={form.strength}
                    strengthLabels={form.messages.strengthLabels}
                    onChange={form.setPassword}
                    onToggleVisible={form.toggleShowPassword}
                  />

                  {isSignup && (
                    <AuthTermsCheckbox
                      isSpanish={isSpanish}
                      checked={fields.acceptedTerms}
                      onChange={form.setAcceptedTerms}
                    />
                  )}

                  <AuthFeedback error={form.errorMessage} status={form.statusMessage} />

                  <button
                    type="submit"
                    disabled={form.submitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#FFF4E0] bg-[#FFF4E0] font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#05060A] shadow-[0_12px_32px_-8px_rgba(255,244,224,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#FFF9ED] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Sparkles size={13} aria-hidden="true" />
                    <span>
                      {isSignup
                        ? isSpanish
                          ? "Crear cuenta gratis"
                          : "Create free account"
                        : isSpanish
                          ? "Iniciar sesión"
                          : "Sign in to Looma"}
                    </span>
                  </button>
                </form>

                <OAuthButtons
                  isSpanish={isSpanish}
                  disabled={form.submitting}
                  activeProvider={form.activeOAuth}
                  onSelect={form.signInWithProvider}
                />

                <p className="mt-6 border-t border-[rgba(237,239,245,0.1)] pt-4 text-center text-xs text-(--muted-strong)">
                  {isSignup ? (
                    <>
                      {isSpanish ? "¿Ya tienes una cuenta? " : "Already have an account? "}
                      <Link href="/login" className="font-medium text-ai-star hover:underline">
                        {isSpanish ? "Iniciar sesión" : "Sign in"}
                      </Link>
                    </>
                  ) : (
                    <>
                      {isSpanish ? "¿Aún no tienes cuenta? " : "New to Looma One? "}
                      <Link href="/signup" className="font-medium text-ai-star hover:underline">
                        {isSpanish ? "Crear cuenta gratis" : "Create a free account"}
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
