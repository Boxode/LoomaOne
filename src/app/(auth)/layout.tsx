import type { ReactNode } from "react";
import { AuthShell } from "@/features/auth";

/**
 * Shared frame for /login and /signup. Layouts stay mounted across navigations inside the group,
 * so the animated backdrop and the left-hand copy are not rebuilt when switching tabs.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
