"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Coins, Eye, EyeOff, Sparkles } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { AppEmblem, LoomaInstallerLogo, LoomaOneLogo, LoomaPdfLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { evaluatePasswordStrength, isValidEmail } from "../lib/auth.helpers";
import { createSupabaseBrowserClient } from "../lib/supabase-browser";
import { AuthCosmicBackdrop } from "./AuthCosmicBackdrop";
import { GitHubMark, GoogleMark, MicrosoftMark } from "./OAuthProviderMarks";

type OAuthProvider = "google" | "microsoft" | "github";

const SUPABASE_OAUTH_PROVIDER: Record<OAuthProvider, "google" | "azure" | "github"> = {
  google: "google",
  microsoft: "azure",
  github: "github",
};

interface AuthPortalProps {
  mode: "login" | "signup";
}

const STRENGTH_COLORS = [
  "bg-[rgba(237,239,245,0.12)]",
  "bg-[#F43F5E]",
  "bg-[#F97316]",
  "bg-[#22D3EE]",
  "bg-[#10B981]",
] as const;

/**
 * Frosted-glass authentication portal backed by an animated Three.js cosmic orbital scene.
 * Supports email/password + one-click Google, Microsoft, and GitHub OAuth via Supabase Auth.
 */
export function AuthPortal({ mode }: AuthPortalProps) {
  const { isSpanish } = useLocale();
  const isSignup = mode === "signup";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [activeOAuth, setActiveOAuth] = useState<OAuthProvider | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const strength = evaluatePasswordStrength(password);
  const strengthLabels = isSpanish
    ? ["Sin evaluar", "Débil", "Aceptable", "Fuerte", "Muy fuerte"]
    : ["Not rated", "Weak", "Fair", "Strong", "Very strong"];

  const oauthProviders: Array<{
    id: OAuthProvider;
    name: string;
    ariaLabel: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "google",
      name: "Google",
      ariaLabel: isSpanish ? "Continuar con Google" : "Continue with Google",
      icon: <GoogleMark size={20} />,
    },
    {
      id: "microsoft",
      name: "Microsoft",
      ariaLabel: isSpanish ? "Continuar con Microsoft" : "Continue with Microsoft",
      icon: <MicrosoftMark size={19} />,
    },
    {
      id: "github",
      name: "GitHub",
      ariaLabel: isSpanish ? "Continuar con GitHub" : "Continue with GitHub",
      icon: <GitHubMark size={20} />,
    },
  ];

  async function handleOAuthClick(provider: OAuthProvider) {
    setErrorMessage(null);
    setStatusMessage(null);
    setActiveOAuth(provider);

    const providerTitle =
      provider === "google" ? "Google" : provider === "github" ? "GitHub" : "Microsoft";
    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      setStatusMessage(
        isSpanish
          ? `Flujo OAuth 2.0 + PKCE con ${providerTitle} listo. Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para activarlo.`
          : `OAuth 2.0 + PKCE flow with ${providerTitle} ready. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to enable live redirects.`
      );
      return;
    }

    setSubmitting(true);
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: SUPABASE_OAUTH_PROVIDER[provider],
      options: {
        redirectTo,
        ...(provider === "microsoft" ? { scopes: "email profile openid" } : {}),
      },
    });
    setSubmitting(false);

    if (error) {
      setErrorMessage(
        isSpanish
          ? `No se pudo iniciar la autenticación con ${providerTitle}. Intenta nuevamente.`
          : `Could not start ${providerTitle} authentication. Please try again.`
      );
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    setActiveOAuth(null);

    if (isSignup && fullName.trim().length < 2) {
      setErrorMessage(
        isSpanish
          ? "Ingresa tu nombre completo (mínimo 2 caracteres)."
          : "Please enter your full name (at least 2 characters)."
      );
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage(
        isSpanish ? "Ingresa un correo electrónico válido." : "Please enter a valid email address."
      );
      return;
    }

    if (password.length < 10) {
      setErrorMessage(
        isSpanish
          ? "La contraseña debe tener al menos 10 caracteres."
          : "Password must be at least 10 characters long."
      );
      return;
    }

    if (isSignup && !acceptedTerms) {
      setErrorMessage(
        isSpanish
          ? "Debes aceptar los Términos de Servicio y el Aviso de Privacidad."
          : "You must accept the Terms of Service and Privacy Notice."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatusMessage(
        isSpanish
          ? isSignup
            ? "Validación completada. Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para crear cuentas en Supabase."
            : "Validación completada. Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para iniciar sesión con Supabase."
          : isSignup
            ? "Validation passed. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to provision accounts in Supabase."
            : "Validation passed. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to sign in with Supabase."
      );
      return;
    }

    setSubmitting(true);
    if (isSignup) {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      setSubmitting(false);
      if (error) {
        setErrorMessage(
          isSpanish
            ? "No se pudo crear la cuenta. Verifica tus datos o intenta nuevamente."
            : "Could not create your account. Please check your details and try again."
        );
        return;
      }
      setStatusMessage(
        isSpanish
          ? "Revisa tu correo electrónico para confirmar tu cuenta y activar tus 100 créditos iniciales."
          : "Check your email inbox to confirm your account and activate your 100 starter credits."
      );
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmitting(false);
    if (error) {
      setErrorMessage(
        isSpanish ? "Correo o contraseña incorrectos." : "Invalid email or password."
      );
      return;
    }
    window.location.assign("/pricing");
  }

  return (
    <main
      id="main-content"
      className="relative z-[var(--z-content)] flex min-h-screen flex-1 flex-col overflow-x-clip text-[#EDEFF5]"
    >
      {/* Animated Three.js Cosmic Orbital Background */}
      <AuthCosmicBackdrop />

      {/* Top Subtle Back Navigation */}
      <div className="mx-auto w-full max-w-[1260px] px-4 pt-24 sm:px-8 sm:pt-28">
        <Link
          href="/#hero"
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(237,239,245,0.14)] bg-[#080B14]/65 px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted-strong)] backdrop-blur-xl transition-colors hover:border-[rgba(255,244,224,0.34)] hover:text-[var(--ai-star)]"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
        </Link>
      </div>

      {/* Main Split Editorial Showcase + Frosted Auth Card */}
      <section className="mx-auto flex w-full max-w-[1260px] flex-1 items-center px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Suite Showcase floating over the 3D scene */}
          <div className="space-y-7 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.06)] px-3.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)] backdrop-blur-md">
                <Sparkles size={11} aria-hidden="true" />
                <span>{isSpanish ? "LOOMA ONE & LOOMA STUDIO" : "LOOMA ONE & LOOMA STUDIO"}</span>
              </div>

              <h1
                style={{
                  textShadow:
                    "0 2px 14px rgba(5, 6, 10, 0.96), 0 4px 32px rgba(5, 6, 10, 0.92), 0 0 6px rgba(5, 6, 10, 0.85)",
                }}
                className="mt-5 font-serif text-[2.65rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.75rem]"
              >
                {isSignup ? (
                  isSpanish ? (
                    <>
                      Un solo universo para{" "}
                      <span className="italic text-[var(--ai-star)]">crear sin límites.</span>
                    </>
                  ) : (
                    <>
                      One universe to{" "}
                      <span className="italic text-[var(--ai-star)]">create without limits.</span>
                    </>
                  )
                ) : isSpanish ? (
                  <>
                    Bienvenido de vuelta a{" "}
                    <span className="italic text-[var(--ai-star)]">Looma One.</span>
                  </>
                ) : (
                  <>
                    Welcome back to <span className="italic text-[var(--ai-star)]">Looma One.</span>
                  </>
                )}
              </h1>

              <p
                style={{
                  textShadow: "0 2px 12px rgba(5, 6, 10, 0.96), 0 0 24px rgba(5, 6, 10, 0.88)",
                }}
                className="mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)]"
              >
                {isSignup
                  ? isSpanish
                    ? "Conecta Looma Docs, Sheets, Slides, PDF y Looma Studio en una sola cuenta con 100 créditos iniciales para generación IA."
                    : "Unite Looma Docs, Sheets, Slides, PDF, and Looma Studio under one account with 100 starter credits for cloud AI."
                  : isSpanish
                    ? "Accede a tu bolsa de créditos IA, sincronización entre web y escritorio y a todos los modelos de Looma Studio."
                    : "Access your cloud AI credit balance, web-to-desktop sync, and every generative model in Looma Studio."}
              </p>
            </div>

            {/* Frosted Suite Emblem Strip */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: "Looma One", icon: <LoomaInstallerLogo size={18} /> },
                { label: "Docs", icon: <AppEmblem app="docs" size={18} /> },
                { label: "Sheets", icon: <AppEmblem app="sheets" size={18} /> },
                { label: "Slides", icon: <AppEmblem app="slides" size={18} /> },
                { label: "PDF", icon: <LoomaPdfLogo size={18} /> },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-[5px] border border-[rgba(237,239,245,0.14)] bg-[#080B14]/65 px-3 py-1.5 font-mono text-[0.66rem] text-[var(--text)] backdrop-blur-xl"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </span>
              ))}
            </div>

            {/* Subtle Credits Callout */}
            <div className="inline-flex flex-wrap items-center gap-4 rounded-[6px] border border-[rgba(255,244,224,0.18)] bg-[#080B14]/60 px-4 py-3 font-mono text-[0.66rem] backdrop-blur-xl">
              <span className="inline-flex items-center gap-2 text-[var(--ai-star)]">
                <Coins size={13} aria-hidden="true" />
                <span>
                  {isSpanish ? "100 CRÉDITOS INICIALES · $0" : "100 STARTER CREDITS · $0"}
                </span>
              </span>
              <span className="text-[rgba(237,239,245,0.2)]" aria-hidden="true">
                |
              </span>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[var(--muted-strong)] transition-colors hover:text-[var(--ai-star)]"
              >
                <span>{isSpanish ? "Ver planes y modelos" : "View plans & models"}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Frosted-Glass Auth Console */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-[460px] overflow-hidden rounded-[10px] border border-[rgba(255,244,224,0.18)] bg-[#080B14]/78 shadow-[0_36px_110px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
              {/* Top Specular Edge */}
              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(255,244,224,0.45)] to-transparent"
              />

              {/* Console Header */}
              <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.1)] px-6 py-4">
                <LoomaOneLogo />
                <div className="inline-flex rounded-[5px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]/80 p-0.5 font-mono text-[0.62rem] uppercase tracking-[0.08em]">
                  <Link
                    href="/login"
                    aria-current={!isSignup ? "page" : undefined}
                    className={cn(
                      "rounded-[4px] px-3 py-1.5 transition-colors",
                      !isSignup
                        ? "bg-[var(--ai-star)] font-semibold text-[#05060A]"
                        : "text-[var(--muted-strong)] hover:text-[var(--text)]"
                    )}
                  >
                    {isSpanish ? "Iniciar sesión" : "Sign in"}
                  </Link>
                  <Link
                    href="/signup"
                    aria-current={isSignup ? "page" : undefined}
                    className={cn(
                      "rounded-[4px] px-3 py-1.5 transition-colors",
                      isSignup
                        ? "bg-[var(--ai-star)] font-semibold text-[#05060A]"
                        : "text-[var(--muted-strong)] hover:text-[var(--text)]"
                    )}
                  >
                    {isSpanish ? "Crear cuenta" : "Sign up"}
                  </Link>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                {/* Email / Password Form FIRST */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {isSignup && (
                    <div>
                      <label
                        htmlFor="auth-fullname"
                        className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                      >
                        {isSpanish ? "Nombre completo" : "Full name"}
                      </label>
                      <input
                        id="auth-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isSpanish ? "Ana Sofía Morales" : "Alex Rivera"}
                        className="mt-1.5 h-11 w-full rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--ai-star)] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                    >
                      {isSpanish ? "Correo electrónico" : "Email address"}
                    </label>
                    <input
                      id="auth-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 h-11 w-full rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--ai-star)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="auth-password"
                        className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]"
                      >
                        {isSpanish ? "Contraseña" : "Password"}
                      </label>
                      {!isSignup && (
                        <Link
                          href="/forgot-password"
                          className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--ai-star)]"
                        >
                          {isSpanish ? "¿Olvidaste tu contraseña?" : "Forgot password?"}
                        </Link>
                      )}
                    </div>
                    <div className="relative mt-1.5">
                      <input
                        id="auth-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={isSignup ? "new-password" : "current-password"}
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

                    {isSignup && (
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
                          <span className="text-[var(--muted-strong)]">
                            {strengthLabels[strength]}
                          </span>
                          {" · "}
                          {isSpanish ? "Mínimo 10 caracteres" : "Minimum 10 characters"}
                        </p>
                      </div>
                    )}
                  </div>

                  {isSignup && (
                    <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-[var(--muted-strong)]">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded-[2px] border-[rgba(237,239,245,0.3)] bg-[#05060A] accent-[#FFF4E0]"
                      />
                      <span>
                        {isSpanish ? (
                          <>
                            Acepto los{" "}
                            <Link href="/terms" className="text-[var(--ai-star)] underline">
                              Términos de Servicio
                            </Link>{" "}
                            y el{" "}
                            <Link href="/privacy" className="text-[var(--ai-star)] underline">
                              Aviso de Privacidad
                            </Link>
                            .
                          </>
                        ) : (
                          <>
                            I agree to the{" "}
                            <Link href="/terms" className="text-[var(--ai-star)] underline">
                              Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link href="/privacy" className="text-[var(--ai-star)] underline">
                              Privacy Notice
                            </Link>
                            .
                          </>
                        )}
                      </span>
                    </label>
                  )}

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-[6px] border border-[rgba(244,63,94,0.4)] bg-[rgba(244,63,94,0.12)] px-3.5 py-2.5 text-xs text-[#FDA4AF]"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {statusMessage && (
                    <div
                      role="status"
                      className="rounded-[6px] border border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.12)] px-3.5 py-2.5 text-xs text-[#6EE7B7]"
                    >
                      {statusMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#FFF4E0] bg-[#FFF4E0] font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#05060A] shadow-[0_12px_32px_-8px_rgba(255,244,224,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#FFF9ED] disabled:cursor-not-allowed disabled:opacity-60"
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

                {/* OAuth Section BELOW Primary Button: "Continue with" + 3 Icon-Only Buttons */}
                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {isSpanish ? "Continuar con" : "Continue with"}
                    </span>
                    <span className="h-px flex-1 bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {oauthProviders.map((provider) => {
                      const isSelected = activeOAuth === provider.id;
                      return (
                        <button
                          key={provider.id}
                          type="button"
                          disabled={submitting}
                          title={provider.ariaLabel}
                          aria-label={provider.ariaLabel}
                          onClick={() => handleOAuthClick(provider.id)}
                          className={cn(
                            "flex h-12 cursor-pointer items-center justify-center rounded-[6px] border transition-all disabled:cursor-not-allowed disabled:opacity-60",
                            isSelected
                              ? "border-[var(--ai-star)] bg-[rgba(255,244,224,0.12)] shadow-[0_0_24px_-6px_rgba(255,244,224,0.4)]"
                              : "border-[rgba(237,239,245,0.16)] bg-[#0C101B]/80 hover:-translate-y-0.5 hover:border-[rgba(255,244,224,0.38)] hover:bg-[#131929]"
                          )}
                        >
                          {provider.icon}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Switch Link */}
                <p className="mt-6 border-t border-[rgba(237,239,245,0.1)] pt-4 text-center text-xs text-[var(--muted-strong)]">
                  {isSignup ? (
                    <>
                      {isSpanish ? "¿Ya tienes una cuenta? " : "Already have an account? "}
                      <Link
                        href="/login"
                        className="font-medium text-[var(--ai-star)] hover:underline"
                      >
                        {isSpanish ? "Iniciar sesión" : "Sign in"}
                      </Link>
                    </>
                  ) : (
                    <>
                      {isSpanish ? "¿Aún no tienes cuenta? " : "New to Looma One? "}
                      <Link
                        href="/signup"
                        className="font-medium text-[var(--ai-star)] hover:underline"
                      >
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
