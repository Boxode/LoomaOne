import type { Metadata } from "next";
import { PasswordRecoveryPortal } from "@/features/auth";

export const metadata: Metadata = {
  title: "Reset password",
  description:
    "Set a new strong password for your Looma One account. Passwords are salted and hashed with bcrypt by Supabase Auth.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResetPasswordPage() {
  return <PasswordRecoveryPortal mode="reset" />;
}
