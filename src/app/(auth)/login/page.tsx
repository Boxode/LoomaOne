import type { Metadata } from "next";
import { AuthPortal } from "@/features/auth";

export const metadata: Metadata = {
  title: "Sign In | Looma One & Studio",
  description:
    "Sign in securely to Looma One & Looma Studio with Google, GitHub, Microsoft, or email to manage your AI credits and synced workspaces.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <AuthPortal mode="login" />;
}
