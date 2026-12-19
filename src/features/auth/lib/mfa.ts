import type { SupabaseClient } from "@supabase/supabase-js";
import { normalizeTotpCode } from "./auth.helpers";

export interface TotpFactor {
  id: string;
  friendlyName: string;
  createdAt: string;
}

export interface MfaState {
  /** The session still has to pass a second-factor challenge (AAL1 → AAL2). */
  needsChallenge: boolean;
  /** At least one verified second factor is enrolled. */
  enrolled: boolean;
}

/** Reads the session's authenticator assurance level. Returns `null` when there is no session. */
export async function getMfaState(supabase: SupabaseClient): Promise<MfaState | null> {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (error || !data) return null;
  return {
    needsChallenge: data.nextLevel === "aal2" && data.currentLevel !== "aal2",
    enrolled: data.nextLevel === "aal2",
  };
}

/** Verified TOTP factors only. Unverified (abandoned) enrolments are ignored. */
export async function listVerifiedTotpFactors(supabase: SupabaseClient): Promise<TotpFactor[]> {
  const { data, error } = await supabase.auth.mfa.listFactors();
  if (error || !data) return [];
  return data.totp.map((factor) => ({
    id: factor.id,
    friendlyName: factor.friendly_name ?? "Authenticator",
    createdAt: factor.created_at,
  }));
}

/** Verifies a TOTP code and upgrades the session to AAL2. Returns `true` on success. */
export async function verifyTotpCode(
  supabase: SupabaseClient,
  factorId: string,
  code: string
): Promise<boolean> {
  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId,
    code: normalizeTotpCode(code),
  });
  return !error;
}
