import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type Tone = "star" | "docs" | "sheets" | "slides";

interface TelemetryBadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const DOT_TONES: Record<Tone, string> = {
  star: "bg-[var(--ai-star)] shadow-[0_0_10px_var(--ai-star)]",
  docs: "bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]",
  sheets: "bg-[#10B981] shadow-[0_0_10px_#10B981]",
  slides: "bg-[#F97316] shadow-[0_0_10px_#F97316]",
};

/** JetBrains Mono telemetry indicator pill for coordinates, status, and versions. */
export function TelemetryBadge({ children, tone = "star", className }: TelemetryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[rgba(237,239,245,0.14)] bg-[rgba(11,14,24,0.86)] md:backdrop-blur-md px-3 py-1 font-mono text-[0.7rem] tracking-[0.12em] uppercase text-[var(--muted-strong)] shadow-[inset_0_1px_0_rgba(255,244,224,0.12)]",
        className
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", DOT_TONES[tone])} />
      <span>{children}</span>
    </span>
  );
}
