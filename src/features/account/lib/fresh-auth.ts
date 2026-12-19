/** How recent a sign-in must be before sensitive account changes are allowed. */
export const RECENT_LOGIN_MAX_AGE_SECONDS = 15 * 60;
/** How recent the authenticator-app code must be when the account has 2FA. */
export const MFA_MAX_AGE_SECONDS = 5 * 60;

export type FreshAuthVerdict = "ok" | "recent_login_required" | "mfa_required";

export interface FreshAuthInput {
  lastSignInAt: string | null | undefined;
  nowMs: number;
  mfaEnrolled: boolean;
  currentLevel: string | null | undefined;
  methods: ReadonlyArray<{ method: string; timestamp: number }>;
}

/**
 * Decides whether a session is "fresh" enough for a sensitive action (delete account, change
 * password or email). Pure so it can be unit-tested; the route handlers feed it Supabase data.
 */
export function evaluateFreshAuth(input: FreshAuthInput): FreshAuthVerdict {
  const signedInAt = input.lastSignInAt ? Date.parse(input.lastSignInAt) : Number.NaN;
  if (!Number.isFinite(signedInAt)) return "recent_login_required";
  if (input.nowMs - signedInAt > RECENT_LOGIN_MAX_AGE_SECONDS * 1000) {
    return "recent_login_required";
  }
  if (!input.mfaEnrolled) return "ok";

  const nowSeconds = input.nowMs / 1000;
  const freshTotp =
    input.currentLevel === "aal2" &&
    input.methods.some(
      (entry) => entry.method === "totp" && nowSeconds - entry.timestamp <= MFA_MAX_AGE_SECONDS
    );
  return freshTotp ? "ok" : "mfa_required";
}
