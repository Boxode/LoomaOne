import type { Metadata } from "next";
import { AuthPortal } from "@/features/auth";
import { sanitizeInternalPath } from "@/shared/lib/security";

export const metadata: Metadata = {
  title: "Sign In | Looma One & Studio",
  description:
    "Sign in securely to Looma One & Looma Studio with Google, GitHub, Microsoft, or email to manage your AI credits and synced workspaces.",
  robots: {
    index: false,
    follow: false,
  },
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string; mfa?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next, mfa } = await searchParams;
  return (
    <AuthPortal
      mode="login"
      nextPath={sanitizeInternalPath(next, "/pricing")}
      initialMfa={mfa === "1"}
    />
  );
}
