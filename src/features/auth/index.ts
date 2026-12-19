export { AuthPortal } from "./components/AuthPortal";
export { AuthShell } from "./components/AuthShell";
export { PasswordRecoveryPortal } from "./components/PasswordRecoveryPortal";
export { GitHubMark, GoogleMark, MicrosoftMark } from "./components/OAuthProviderMarks";
export {
  evaluatePasswordStrength,
  isValidEmail,
  type PasswordStrengthLevel,
} from "./lib/auth.helpers";
export {
  createSupabaseBrowserClient,
  getSupabaseEnv,
  isSupabaseConfigured,
} from "./lib/supabase-browser";
export { AuthTextField, AuthPasswordField } from "./components/portal/AuthFields";
export { AuthFeedback } from "./components/portal/AuthFeedback";
export { MfaChallengeForm } from "./components/portal/MfaChallengeForm";
export {
  getMfaState,
  listVerifiedTotpFactors,
  verifyTotpCode,
  type MfaState,
  type TotpFactor,
} from "./lib/mfa";
export { isValidTotpCode, normalizeTotpCode } from "./lib/auth.helpers";
