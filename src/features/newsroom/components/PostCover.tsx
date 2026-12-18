import { cn } from "@/shared/lib/utils";
import { LoomaStar } from "@/shared/ui";
import { ACCENT_HEX } from "../content/categories";
import type { PostAccent } from "../content/types";

interface PostCoverProps {
  accent: PostAccent;
  kicker: string;
  code: string;
  size?: "sm" | "lg";
  className?: string;
}

/**
 * Generative cover plate in the Looma instrument language: blueprint grid, accent
 * light-thread, registration crosses and the Looma Star. Deterministic and image-free.
 */
export function PostCover({ accent, kicker, code, size = "sm", className }: PostCoverProps) {
  const hex = ACCENT_HEX[accent];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate overflow-hidden bg-[#06080D]",
        size === "lg" ? "aspect-[16/9]" : "aspect-[16/10]",
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.8) 1px, transparent 1px)",
          backgroundSize: size === "lg" ? "48px 48px" : "32px 32px",
        }}
      />
      <div
        className="absolute -right-[12%] top-1/2 h-[120%] w-[70%] -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${hex}40, transparent)` }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 160 100"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 74 H58 V38 H112 V62 H160"
          stroke={hex}
          strokeOpacity="0.7"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 82 H70 V50 H126 V70 H160"
          stroke="rgba(237,239,245,0.18)"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
        />
        <rect x="110" y="36" width="4" height="4" fill="#06080D" stroke={hex} strokeWidth="0.6" />
      </svg>
      <div className="absolute right-[9%] top-1/2 -translate-y-1/2">
        <LoomaStar size={size === "lg" ? 84 : 52} glow />
      </div>
      {["left-2 top-1", "right-2 top-1", "left-2 bottom-1", "right-2 bottom-1"].map((pos) => (
        <span
          key={pos}
          className={`absolute ${pos} font-mono text-[0.62rem] text-[rgba(237,239,245,0.34)]`}
        >
          +
        </span>
      ))}
      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between font-mono uppercase">
        <span className="text-[0.58rem] tracking-[0.18em]" style={{ color: hex }}>
          {kicker}
        </span>
        <span className="text-[0.56rem] tracking-[0.14em] text-[rgba(237,239,245,0.4)]">
          {code}
        </span>
      </div>
      <span className="absolute inset-x-0 top-0 h-[2px]" style={{ backgroundColor: hex }} />
    </div>
  );
}
