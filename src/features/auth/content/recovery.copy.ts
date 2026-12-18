import type { PasswordStrengthLevel } from "../lib/auth.helpers";

export type RecoveryMode = "forgot" | "reset";

/** Bilingual copy for the forgot/reset password portal. */
export function getRecoveryMessages(isSpanish: boolean) {
  const t = (es: string, en: string) => (isSpanish ? es : en);

  return {
    emailInvalid: t("Ingresa un correo electrónico válido.", "Please enter a valid email address."),
    notConfigured: t(
      "La autenticación aún no está configurada en este entorno.",
      "Authentication is not configured in this environment yet."
    ),
    sendFailed: t(
      "No pudimos enviar el correo en este momento. Intenta nuevamente en unos minutos.",
      "We could not send the reset email right now. Please try again in a few minutes."
    ),
    // Neutral response prevents account enumeration.
    sendSuccess: t(
      "Si existe una cuenta con ese correo, te enviamos un enlace seguro para restablecer tu contraseña.",
      "If an account exists for that email, we sent a secure password reset link."
    ),
    passwordTooShort: t(
      "La nueva contraseña debe tener al menos 10 caracteres.",
      "Your new password must be at least 10 characters long."
    ),
    passwordMismatch: t("Las contraseñas no coinciden.", "Passwords do not match."),
    resetFailed: t(
      "El enlace de recuperación expiró o no es válido. Solicita uno nuevo.",
      "Your recovery link has expired or is invalid. Please request a new one."
    ),
    resetSuccess: t(
      "Tu contraseña se actualizó con éxito. Ya puedes iniciar sesión con tu nueva clave.",
      "Your password has been updated successfully. You can now sign in with your new password."
    ),
    title: (mode: RecoveryMode) =>
      mode === "reset"
        ? t("Crea una nueva contraseña", "Set a new password")
        : t("Recupera tu acceso", "Reset your password"),
    description: (mode: RecoveryMode) =>
      mode === "reset"
        ? t(
            "Elige una contraseña segura de al menos 10 caracteres. Se almacena cifrada con bcrypt en Supabase Auth.",
            "Choose a strong password of at least 10 characters. Passwords are salted and hashed with bcrypt by Supabase Auth."
          )
        : t(
            "Ingresa el correo de tu cuenta y te enviaremos un enlace de un solo uso para cambiar tu contraseña.",
            "Enter your account email and we will send you a one-time link to set a new password."
          ),
    strengthLabels: (isSpanish
      ? ["Vacía", "Débil", "Aceptable", "Fuerte", "Muy segura"]
      : ["Empty", "Weak", "Fair", "Strong", "Very strong"]) as readonly string[] & {
      [K in PasswordStrengthLevel]: string;
    },
  };
}
