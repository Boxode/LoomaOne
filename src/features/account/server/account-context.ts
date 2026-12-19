import { createSupabaseServerClient } from "@/features/auth/lib/supabase-server";
import type { TotpFactor } from "@/features/auth/lib/mfa";
import { safeAvatarUrl } from "../lib/account-validation";

export interface AccountProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  providers: string[];
  hasPassword: boolean;
  createdAt: string;
  lastSignInAt: string | null;
  pendingEmail: string | null;
  factors: TotpFactor[];
}

export type AccountContext =
  | { status: "unconfigured" }
  | { status: "anonymous" }
  | { status: "mfa_required" }
  | { status: "ready"; profile: AccountProfile };

/** Resolves the signed-in user for `/account`, verifying the JWT with Supabase on every call. */
export async function getAccountContext(): Promise<AccountContext> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: "unconfigured" };

  const { data, error } = await supabase.auth.getUser();
  const user = data.user;
  if (error || !user) return { status: "anonymous" };

  const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (assurance?.nextLevel === "aal2" && assurance.currentLevel !== "aal2") {
    return { status: "mfa_required" };
  }

  const { data: factorData } = await supabase.auth.mfa.listFactors();
  const identities = user.identities ?? [];
  const metadata = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    typeof metadata.full_name === "string"
      ? metadata.full_name
      : typeof metadata.name === "string"
        ? metadata.name
        : "";

  return {
    status: "ready",
    profile: {
      id: user.id,
      email: user.email ?? "",
      fullName,
      avatarUrl: safeAvatarUrl(metadata.avatar_url),
      providers: identities.map((identity) => identity.provider),
      hasPassword: identities.some((identity) => identity.provider === "email"),
      createdAt: user.created_at,
      lastSignInAt: user.last_sign_in_at ?? null,
      pendingEmail: user.new_email ?? null,
      factors: (factorData?.totp ?? []).map((factor) => ({
        id: factor.id,
        friendlyName: factor.friendly_name ?? "Authenticator",
        createdAt: factor.created_at,
      })),
    },
  };
}
