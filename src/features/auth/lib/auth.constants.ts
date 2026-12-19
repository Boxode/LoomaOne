export type OAuthProvider = "google" | "microsoft" | "github";
export type AuthMode = "login" | "signup";

/** Maps Looma's provider ids onto Supabase Auth provider names. */
export const SUPABASE_OAUTH_PROVIDER: Record<OAuthProvider, "google" | "azure" | "github"> = {
  google: "google",
  microsoft: "azure",
  github: "github",
};

export const OAUTH_PROVIDER_TITLE: Record<OAuthProvider, string> = {
  google: "Google",
  microsoft: "Microsoft",
  github: "GitHub",
};

export const MIN_PASSWORD_LENGTH = 12;

export const STRENGTH_COLORS = [
  "bg-[rgba(237,239,245,0.12)]",
  "bg-[#F43F5E]",
  "bg-[#F97316]",
  "bg-[#22D3EE]",
  "bg-[#10B981]",
] as const;
