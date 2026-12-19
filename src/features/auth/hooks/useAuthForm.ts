"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getAuthMessages } from "../content/auth.copy";
import {
  MIN_PASSWORD_LENGTH,
  SUPABASE_OAUTH_PROVIDER,
  type AuthMode,
  type OAuthProvider,
} from "../lib/auth.constants";
import { evaluatePasswordStrength, isValidEmail } from "../lib/auth.helpers";
import { getMfaState } from "../lib/mfa";
import { createSupabaseBrowserClient } from "../lib/supabase-browser";

/**
 * State + submit logic for the login/signup portal.
 * The UI components stay presentational and receive everything through this hook.
 */
interface UseAuthFormOptions {
  /** Same-origin path to open after sign-in (already sanitised by the page). */
  nextPath?: string;
  /** Start on the second-factor step (OAuth callback found an enrolled authenticator). */
  initialMfa?: boolean;
}

export function useAuthForm(
  mode: AuthMode,
  { nextPath = "/pricing", initialMfa = false }: UseAuthFormOptions = {}
) {
  const { isSpanish } = useLocale();
  const isSignup = mode === "signup";
  const messages = getAuthMessages(isSpanish);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [activeOAuth, setActiveOAuth] = useState<OAuthProvider | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [mfaRequired, setMfaRequired] = useState(initialMfa);

  const finishSignIn = useCallback(() => {
    // Full navigation on purpose: forces the server to read the freshly-set session cookies.
    window.location.assign(new URL(nextPath, window.location.origin).toString());
  }, [nextPath]);
  const dismissMfa = useCallback(() => setMfaRequired(false), []);

  const strength = evaluatePasswordStrength(password);

  function clearFeedback() {
    setErrorMessage(null);
    setStatusMessage(null);
  }

  async function signInWithProvider(provider: OAuthProvider) {
    clearFeedback();
    setActiveOAuth(provider);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatusMessage(messages.oauthNotConfigured(provider));
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: SUPABASE_OAUTH_PROVIDER[provider],
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        ...(provider === "microsoft" ? { scopes: "email profile openid" } : {}),
      },
    });
    setSubmitting(false);

    if (error) setErrorMessage(messages.oauthFailed(provider));
  }

  function validate(): string | null {
    if (isSignup && fullName.trim().length < 2) return messages.nameRequired;
    if (!isValidEmail(email)) return messages.emailInvalid;
    if (password.length < MIN_PASSWORD_LENGTH) return messages.passwordTooShort;
    if (isSignup && !acceptedTerms) return messages.termsRequired;
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearFeedback();
    setActiveOAuth(null);

    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatusMessage(messages.validationNotConfigured(mode));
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
      if (error) setErrorMessage(messages.signupFailed);
      else setStatusMessage(messages.signupConfirmEmail);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setSubmitting(false);
      setErrorMessage(messages.invalidCredentials);
      return;
    }
    const mfa = await getMfaState(supabase);
    setSubmitting(false);
    if (mfa?.needsChallenge) {
      setPassword("");
      setMfaRequired(true);
      return;
    }
    finishSignIn();
  }

  return {
    isSpanish,
    isSignup,
    messages,
    fields: { fullName, email, password, showPassword, acceptedTerms },
    setFullName,
    setEmail,
    setPassword,
    toggleShowPassword: () => setShowPassword((prev) => !prev),
    setAcceptedTerms,
    strength,
    activeOAuth,
    submitting,
    errorMessage,
    statusMessage,
    signInWithProvider,
    handleSubmit,
    mfaRequired,
    finishSignIn,
    dismissMfa,
  };
}
