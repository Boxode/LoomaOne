export { AuthPortal } from "./components/AuthPortal";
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
