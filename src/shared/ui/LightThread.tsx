import { useId } from "react";
import { cn } from "@/shared/lib/utils";

interface LightThreadProps {
  className?: string;
  showCenterStar?: boolean;
}

/**
 * Signature Looma "loom" motif: three luminous threads (Docs, Sheets, Slides)
 * weaving across a central warm-white AI star node.
 */
export function LightThread({ className, showCenterStar = true }: LightThreadProps) {
  const id = useId();

  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full overflow-hidden pointer-events-none select-none", className)}
    >
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-16"
        fill="none"
      >
        <defs>
          <linearGradient
            id={`docs-thread-${id}`}
            x1="0"
            y1="36"
            x2="1200"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2F6BFF" stopOpacity="0" />
            <stop offset="28%" stopColor="#2F6BFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#FFF4E0" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#22D3EE" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={`sheets-thread-${id}`}
            x1="0"
            y1="36"
            x2="1200"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
            <stop offset="32%" stopColor="#10B981" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFF4E0" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#A3E635" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={`slides-thread-${id}`}
            x1="0"
            y1="36"
            x2="1200"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
            <stop offset="30%" stopColor="#EA580C" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFF4E0" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#F97316" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base woven strands */}
        <path
          d="M0 22 C 260 4, 420 58, 600 36 C 780 14, 940 60, 1200 22"
          stroke={`url(#docs-thread-${id})`}
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <path
          d="M0 36 C 240 36, 420 36, 600 36 C 780 36, 960 36, 1200 36"
          stroke={`url(#sheets-thread-${id})`}
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
        <path
          d="M0 50 C 260 68, 420 14, 600 36 C 780 58, 940 12, 1200 50"
          stroke={`url(#slides-thread-${id})`}
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />

        {/* Animated light pulses (disabled cleanly under prefers-reduced-motion) */}
        <path
          d="M0 22 C 260 4, 420 58, 600 36 C 780 14, 940 60, 1200 22"
          stroke="#FFF4E0"
          strokeWidth="1.5"
          strokeOpacity="0.7"
          className="animate-thread-flow"
        />
        <path
          d="M0 50 C 260 68, 420 14, 600 36 C 780 58, 940 12, 1200 50"
          stroke="#22D3EE"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          className="animate-thread-flow"
        />

        {showCenterStar && (
          <g transform="translate(600 36)">
            <circle r="14" fill="#FFF4E0" fillOpacity="0.14" />
            <path
              d="M0 -9 C0.55 -2.7 2.7 -0.55 9 0 C2.7 0.55 0.55 2.7 0 9 C-0.55 2.7 -2.7 0.55 -9 0 C-2.7 -0.55 -0.55 -2.7 0 -9 Z"
              fill="#FFF4E0"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
