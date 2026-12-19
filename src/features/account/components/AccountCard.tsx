import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

interface AccountCardProps {
  id?: string;
  title: string;
  description?: string;
  badge?: { label: string; tone: "good" | "warn" | "neutral" };
  tone?: "default" | "danger";
  children: ReactNode;
}

const BADGE_TONE = {
  good: "border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.1)] text-[#6EE7B7]",
  warn: "border-[rgba(249,115,22,0.4)] bg-[rgba(249,115,22,0.1)] text-[#FDBA74]",
  neutral: "border-[rgba(237,239,245,0.2)] bg-[rgba(237,239,245,0.05)] text-(--muted-strong)",
} as const;

/** Hairline card used by every account section. */
export function AccountCard({
  id,
  title,
  description,
  badge,
  tone = "default",
  children,
}: AccountCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={cn(
        "scroll-mt-28 rounded-[6px] border bg-[#080A0F] p-5 sm:p-7",
        tone === "danger" ? "border-[rgba(244,63,94,0.32)]" : "border-[rgba(237,239,245,0.14)]"
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2
            id={id ? `${id}-title` : undefined}
            className="font-serif text-[1.6rem] leading-tight text-(--text)"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 max-w-[62ch] text-[0.9rem] leading-relaxed text-(--muted-strong)">
              {description}
            </p>
          )}
        </div>
        {badge && (
          <span
            className={cn(
              "rounded-[3px] border px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em]",
              BADGE_TONE[badge.tone]
            )}
          >
            {badge.label}
          </span>
        )}
      </header>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export const FIELD_LABEL =
  "block font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong)";
export const FIELD_INPUT =
  "mt-1.5 h-11 w-full rounded-md border border-[rgba(237,239,245,0.16)] bg-[#05070E] px-3.5 text-sm text-(--text) placeholder:text-(--muted) focus:border-(--ai-star) focus:outline-none disabled:opacity-50";
export const BUTTON_PRIMARY =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#05060A] transition-colors hover:bg-[#FFF9ED] disabled:cursor-not-allowed disabled:opacity-50";
export const BUTTON_GHOST =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-[rgba(237,239,245,0.24)] bg-transparent px-5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-(--text) transition-colors hover:border-[rgba(255,244,224,0.5)] hover:text-(--ai-star) disabled:cursor-not-allowed disabled:opacity-50";
export const BUTTON_DANGER =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-[rgba(244,63,94,0.6)] bg-[rgba(244,63,94,0.14)] px-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#FDA4AF] transition-colors hover:bg-[rgba(244,63,94,0.24)] disabled:cursor-not-allowed disabled:border-[rgba(237,239,245,0.14)] disabled:bg-transparent disabled:text-(--muted)";
