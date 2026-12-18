"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getRecoveryMessages } from "../content/recovery.copy";
import { MIN_PASSWORD_LENGTH } from "../lib/auth.constants";
import { evaluatePasswordStrength, isValidEmail } from "../lib/auth.helpers";
import { createSupabaseBrowserClient } from "../lib/supabase-browser";

/** State + submit handlers for `/forgot-password` and `/reset-password`. */
export function usePasswordRecovery() {
  const { isSpanish } = useLocale();
  const messages = getRecoveryMessages(isSpanish);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function clearFeedback() {
    setErrorMessage(null);
    setSuccessMessage(null);
  }

  async function handleForgotSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearFeedback();

    if (!isValidEmail(email)) {
      setErrorMessage(messages.emailInvalid);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(messages.notConfigured);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });
    setSubmitting(false);

    if (error) setErrorMessage(messages.sendFailed);
    else setSuccessMessage(messages.sendSuccess);
  }

  async function handleResetSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearFeedback();

    if (password.length < MIN_PASSWORD_LENGTH) {
      setErrorMessage(messages.passwordTooShort);
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage(messages.passwordMismatch);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(messages.notConfigured);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);

    if (error) {
      setErrorMessage(messages.resetFailed);
      return;
    }
    setPassword("");
    setConfirmPassword("");
    setSuccessMessage(messages.resetSuccess);
  }

  return {
    isSpanish,
    messages,
    email,
    password,
    confirmPassword,
    showPassword,
    strength: evaluatePasswordStrength(password),
    submitting,
    errorMessage,
    successMessage,
    setEmail,
    setPassword,
    setConfirmPassword,
    toggleShowPassword: () => setShowPassword((prev) => !prev),
    handleForgotSubmit,
    handleResetSubmit,
  };
}
