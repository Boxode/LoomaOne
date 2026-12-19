import { OAUTH_PROVIDER_TITLE, type AuthMode, type OAuthProvider } from "../lib/auth.constants";

const ENV_HINT = "NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";

/** Bilingual copy for the login/signup portal (feedback messages and form validation). */
export function getAuthMessages(isSpanish: boolean) {
  const t = (es: string, en: string) => (isSpanish ? es : en);

  return {
    oauthNotConfigured: (provider: OAuthProvider) => {
      const title = OAUTH_PROVIDER_TITLE[provider];
      return t(
        `Flujo OAuth 2.0 + PKCE con ${title} listo. Configura ${ENV_HINT.replace(" and ", " y ")} para activarlo.`,
        `OAuth 2.0 + PKCE flow with ${title} ready. Set ${ENV_HINT} to enable live redirects.`
      );
    },
    oauthFailed: (provider: OAuthProvider) => {
      const title = OAUTH_PROVIDER_TITLE[provider];
      return t(
        `No se pudo iniciar la autenticación con ${title}. Intenta nuevamente.`,
        `Could not start ${title} authentication. Please try again.`
      );
    },
    nameRequired: t(
      "Ingresa tu nombre completo (mínimo 2 caracteres).",
      "Please enter your full name (at least 2 characters)."
    ),
    emailInvalid: t("Ingresa un correo electrónico válido.", "Please enter a valid email address."),
    passwordTooShort: t(
      "La contraseña debe tener al menos 12 caracteres.",
      "Password must be at least 12 characters long."
    ),
    termsRequired: t(
      "Debes aceptar los Términos de Servicio y el Aviso de Privacidad.",
      "You must accept the Terms of Service and Privacy Notice."
    ),
    validationNotConfigured: (mode: AuthMode) =>
      mode === "signup"
        ? t(
            `Validación completada. Configura ${ENV_HINT.replace(" and ", " y ")} para crear cuentas en Supabase.`,
            `Validation passed. Configure ${ENV_HINT} to provision accounts in Supabase.`
          )
        : t(
            `Validación completada. Configura ${ENV_HINT.replace(" and ", " y ")} para iniciar sesión con Supabase.`,
            `Validation passed. Configure ${ENV_HINT} to sign in with Supabase.`
          ),
    signupFailed: t(
      "No se pudo crear la cuenta. Verifica tus datos o intenta nuevamente.",
      "Could not create your account. Please check your details and try again."
    ),
    signupConfirmEmail: t(
      "Revisa tu correo electrónico para confirmar tu cuenta y activar tus 100 créditos iniciales.",
      "Check your email inbox to confirm your account and activate your 100 starter credits."
    ),
    invalidCredentials: t("Correo o contraseña incorrectos.", "Invalid email or password."),
    strengthLabels: isSpanish
      ? ["Sin evaluar", "Débil", "Aceptable", "Fuerte", "Muy fuerte"]
      : ["Not rated", "Weak", "Fair", "Strong", "Very strong"],
  };
}
