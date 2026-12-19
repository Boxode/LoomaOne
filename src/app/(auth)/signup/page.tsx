import type { Metadata } from "next";
import { AuthPortal } from "@/features/auth";

export const metadata: Metadata = {
  title: "Create Account | Looma One & Studio",
  description:
    "Create a free Looma One & Looma Studio account with Google, GitHub, Microsoft, or email. Includes 100 starter AI credits.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return <AuthPortal mode="signup" />;
}
