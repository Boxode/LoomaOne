import Link from "next/link";
import { cn } from "@/shared/lib/utils";

interface AuthModeSwitchProps {
  isSignup: boolean;
  isSpanish: boolean;
}

function tabClass(active: boolean) {
  return cn(
    "rounded-sm px-3 py-1.5 transition-colors",
    active ? "bg-ai-star font-semibold text-[#05060A]" : "text-(--muted-strong) hover:text-text"
  );
}

/** Sign in / Sign up segmented control in the card header. */
export function AuthModeSwitch({ isSignup, isSpanish }: AuthModeSwitchProps) {
  return (
    <div className="inline-flex rounded-[5px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]/80 p-0.5 font-mono text-[0.62rem] uppercase tracking-[0.08em]">
      <Link
        href="/login"
        aria-current={!isSignup ? "page" : undefined}
        className={tabClass(!isSignup)}
      >
        {isSpanish ? "Iniciar sesión" : "Sign in"}
      </Link>
      <Link
        href="/signup"
        aria-current={isSignup ? "page" : undefined}
        className={tabClass(isSignup)}
      >
        {isSpanish ? "Crear cuenta" : "Sign up"}
      </Link>
    </div>
  );
}
