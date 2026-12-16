import type { AppKey } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";
import { LiquidGlassPanel, type GlassAura } from "./LiquidGlassPanel";
import { AppEmblem, LoomaStar } from "./LoomaMarks";

interface BentoCardProps {
  title: string;
  description: string;
  telemetry: string;
  meta?: string;
  app?: AppKey;
  className?: string;
}

const APP_AURA_LIGHT: Record<AppKey | "star", string> = {
  docs: "rgba(34, 211, 238, 0.14)",
  sheets: "rgba(16, 185, 129, 0.14)",
  slides: "rgba(249, 115, 22, 0.16)",
  star: "rgba(255, 244, 224, 0.14)",
};

/** Bento card with CSS volumetric light hover aura and zero client hydration overhead. */
export function BentoCard({ title, description, telemetry, meta, app, className }: BentoCardProps) {
  const aura: GlassAura = app ?? "star";
  const glowColor = APP_AURA_LIGHT[app ?? "star"];

  return (
    <LiquidGlassPanel
      aura={aura}
      interactive
      className={cn("group flex h-full flex-col justify-between p-6 sm:p-7", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        style={{
          background: `radial-gradient(280px circle at 50% 22%, ${glowColor}, transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.68rem] tracking-[0.14em] uppercase text-[var(--muted)]">
            {telemetry}
          </span>
          {app ? <AppEmblem app={app} size={36} /> : <LoomaStar size={24} />}
        </div>

        <div className="space-y-2.5">
          <h3 className="font-serif text-[1.75rem] leading-[1.1] tracking-[-0.01em] text-[var(--text)]">
            {title}
          </h3>
          <p className="text-[0.94rem] leading-relaxed text-[var(--muted-strong)]">{description}</p>
        </div>
      </div>

      {meta && (
        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-[0.72rem] text-[var(--muted)]">
          <span>{meta}</span>
          <span
            aria-hidden="true"
            className="text-[var(--ai-star)] transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </div>
      )}
    </LiquidGlassPanel>
  );
}
