"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { cn } from "@/shared/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  compact?: boolean;
}

/**
 * Architectural EN / ES language selector persisted in localStorage and cookie.
 */
export function LanguageSwitcher({ className, compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();
  const isEn = locale === "en";

  return (
    <div
      role="group"
      aria-label={isEn ? "Select language" : "Seleccionar idioma"}
      className={cn(
        "inline-flex items-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#040509]/90 p-0.5 font-mono text-[0.62rem] uppercase tracking-[0.1em]",
        className
      )}
    >
      {!compact && (
        <span
          aria-hidden="true"
          className="hidden items-center px-1.5 text-[var(--muted)] sm:inline-flex"
        >
          <Globe size={11} />
        </span>
      )}
      <button
        type="button"
        aria-pressed={isEn}
        aria-label="English"
        onClick={() => setLocale("en")}
        className={cn(
          "cursor-pointer rounded-[3px] px-2 py-1 transition-colors",
          isEn
            ? "bg-[var(--ai-star)] font-semibold text-[#05060A]"
            : "text-[var(--muted-strong)] hover:text-[var(--text)]"
        )}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={!isEn}
        aria-label="Español"
        onClick={() => setLocale("es-MX")}
        className={cn(
          "cursor-pointer rounded-[3px] px-2 py-1 transition-colors",
          !isEn
            ? "bg-[var(--ai-star)] font-semibold text-[#05060A]"
            : "text-[var(--muted-strong)] hover:text-[var(--text)]"
        )}
      >
        ES
      </button>
    </div>
  );
}
