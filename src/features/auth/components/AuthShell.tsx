"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AuthMode } from "../lib/auth.constants";
import { AuthCosmicBackdrop } from "./AuthCosmicBackdrop";
import { AuthShowcase } from "./portal/AuthShowcase";

const AuthShellContext = createContext(false);

/** True when the login/signup card is already inside the persistent shell. */
export function useInsideAuthShell() {
  return useContext(AuthShellContext);
}

interface AuthShellProps {
  children: ReactNode;
  /** Forces the mode; by default it follows the URL (`/signup` vs `/login`). */
  mode?: AuthMode;
}

/**
 * Persistent frame of /login and /signup: the animated backdrop and the left-hand copy. It lives
 * in the `(auth)` route-group layout, so switching between the two tabs keeps it mounted and only
 * the card on the right (and the words of the headline) change, with no WebGL or scene reload.
 */
export function AuthShell({ children, mode }: AuthShellProps) {
  const pathname = usePathname();
  const { isSpanish } = useLocale();
  const isSignup = (mode ?? (pathname?.startsWith("/signup") ? "signup" : "login")) === "signup";

  return (
    <AuthShellContext.Provider value>
      <main
        id="main-content"
        className="relative z-(--z-content) flex min-h-screen flex-1 flex-col overflow-x-clip text-[#EDEFF5]"
      >
        <AuthCosmicBackdrop />

        <div className="mx-auto w-full max-w-315 px-4 pt-24 sm:px-8 sm:pt-28">
          <Link
            href="/#hero"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(237,239,245,0.14)] bg-[#080B14]/65 px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--muted-strong) backdrop-blur-xl transition-colors hover:border-[rgba(255,244,224,0.34)] hover:text-ai-star"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
          </Link>
        </div>

        <section className="mx-auto flex w-full max-w-315 flex-1 items-center px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <AuthShowcase isSignup={isSignup} isSpanish={isSpanish} />
            <div className="lg:col-span-6">{children}</div>
          </div>
        </section>
      </main>
    </AuthShellContext.Provider>
  );
}
