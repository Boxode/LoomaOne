import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

export type GlassAura = "neutral" | "star" | "docs" | "sheets" | "slides";

interface LiquidGlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  aura?: GlassAura;
  interactive?: boolean;
}

const AURA_STYLES: Record<GlassAura, string> = {
  neutral: "border-[var(--border-subtle)]",
  star: "border-[rgba(255,244,224,0.22)] shadow-[0_24px_60px_-28px_rgba(255,244,224,0.18)]",
  docs: "border-[rgba(47,107,255,0.28)] shadow-[0_24px_60px_-26px_rgba(47,107,255,0.26)]",
  sheets: "border-[rgba(16,185,129,0.28)] shadow-[0_24px_60px_-26px_rgba(16,185,129,0.24)]",
  slides: "border-[rgba(249,115,22,0.28)] shadow-[0_24px_60px_-26px_rgba(249,115,22,0.26)]",
};

const AURA_TOP_GLOW: Record<GlassAura, string> = {
  neutral: "from-transparent via-[rgba(237,239,245,0.22)] to-transparent",
  star: "from-transparent via-[rgba(255,244,224,0.5)] to-transparent",
  docs: "from-transparent via-[#22D3EE]/60 to-transparent",
  sheets: "from-transparent via-[#A3E635]/55 to-transparent",
  slides: "from-transparent via-[#F97316]/55 to-transparent",
};

/** Translucent liquid-glass container with luminous rim light and hairline specular refraction. */
export function LiquidGlassPanel({
  children,
  aura = "neutral",
  interactive = false,
  className,
  ...props
}: LiquidGlassPanelProps) {
  return (
    <div
      className={cn(
        "liquid-glass rounded-[var(--radius-lg)] overflow-hidden transition-[border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-cosmic)]",
        AURA_STYLES[aura],
        interactive && "hover:border-[var(--border-bright)] hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r opacity-80",
          AURA_TOP_GLOW[aura]
        )}
      />
      {children}
    </div>
  );
}
