import type { Metadata } from "next";
import { PasswordRecoveryPortal } from "@/features/auth";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Request a secure one-time link to reset your Looma One password via Supabase Auth.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return <PasswordRecoveryPortal mode="forgot" />;
}
