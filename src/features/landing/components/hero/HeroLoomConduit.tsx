import { cn } from "@/shared/lib/utils";
import { LoomaStar } from "@/shared/ui";

interface HeroLoomConduitProps {
  weaving: boolean;
  unfolded: boolean;
  threadDone: boolean;
  threadOffset: number;
}

const BASE_STROKE = "rgba(237,239,245,0.14)";

/** Orthogonal rails from the central star (600,0) to each app card centre (200 / 600 / 1000). */
const RAILS = [
  { id: "docs", d: "M600 0 L600 28 L200 28 L200 64", glow: "rgba(34,211,238,0.75)" },
  { id: "sheets", d: "M600 0 L600 64", glow: "rgba(16,185,129,0.75)" },
  { id: "slides", d: "M600 0 L600 28 L1000 28 L1000 64", glow: "rgba(249,115,22,0.75)" },
] as const;

const GRADIENTS = [
  {
    id: "docs",
    x2: 200,
    stops: [
      ["0%", "#FFF4E0"],
      ["45%", "#67E8F9"],
      ["100%", "#22D3EE"],
    ],
  },
  {
    id: "sheets",
    x2: 600,
    stops: [
      ["0%", "#FFF4E0"],
      ["100%", "#10B981"],
    ],
  },
  {
    id: "slides",
    x2: 1000,
    stops: [
      ["0%", "#FFF4E0"],
      ["45%", "#FDBA74"],
      ["100%", "#F97316"],
    ],
  },
] as const;

/** Central AI star plus the tri-strand conduit feeding Docs, Sheets and Slides. */
export function HeroLoomConduit({
  weaving,
  unfolded,
  threadDone,
  threadOffset,
}: HeroLoomConduitProps) {
  return (
    <div className="relative flex flex-col items-center pt-6 md:pt-0">
      <div
        className={cn(
          "relative z-10 flex h-12 w-12 items-center justify-center rounded-sm border border-[rgba(255,244,224,0.42)] bg-[#090B10] transition-transform duration-500",
          weaving
            ? "scale-110 shadow-[0_0_46px_rgba(255,244,224,0.52)]"
            : "shadow-[0_0_24px_rgba(255,244,224,0.2)]"
        )}
      >
        <LoomaStar size={24} glow />
      </div>

      <div className="hidden w-full px-2 md:block">
        <svg
          viewBox="0 0 1200 64"
          fill="none"
          aria-hidden="true"
          className="block h-14 w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            {GRADIENTS.map((gradient) => (
              <linearGradient
                key={gradient.id}
                id={`hero-thread-${gradient.id}`}
                x1="600"
                y1="0"
                x2={gradient.x2}
                y2="64"
                gradientUnits="userSpaceOnUse"
              >
                {gradient.stops.map(([offset, color]) => (
                  <stop key={offset} offset={offset} stopColor={color} />
                ))}
              </linearGradient>
            ))}
          </defs>

          {RAILS.map((rail) => (
            <path
              key={`base-${rail.id}`}
              d={rail.d}
              stroke={BASE_STROKE}
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {unfolded &&
            RAILS.map((rail) => (
              <path
                key={`beam-${rail.id}`}
                d={rail.d}
                pathLength={100}
                stroke={`url(#hero-thread-${rail.id})`}
                strokeWidth={threadDone ? "2.4" : "2"}
                strokeDasharray={100}
                strokeDashoffset={threadOffset}
                vectorEffect="non-scaling-stroke"
                style={threadDone ? { filter: `drop-shadow(0 0 6px ${rail.glow})` } : undefined}
              />
            ))}
        </svg>
      </div>
    </div>
  );
}
