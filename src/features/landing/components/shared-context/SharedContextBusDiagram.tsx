import { LoomaStar } from "@/shared/ui";

/** Orthogonal PCB-style schematic bus (desktop only). Animated via `SharedContextDriver`. */
export function SharedContextBusDiagram() {
  return (
    <div className="hidden border-b border-[rgba(237,239,245,0.12)] bg-[#07090E] md:block">
      <div className="relative mx-auto flex flex-col items-center pt-4">
        {/* Bus Origin Header Chip */}
        <div className="relative z-10 inline-flex items-center gap-2 rounded-[3px] border border-[rgba(255,244,224,0.34)] bg-[#0B0E14] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--ai-star)">
          <LoomaStar size={13} glow />
          <span>ESTRELLA LOOMA · HUB CENTRAL</span>
        </div>

        <svg
          viewBox="0 0 1200 74"
          fill="none"
          aria-hidden="true"
          className="block h-[74px] w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="loom-sheets-star"
              x1="600"
              y1="36"
              x2="200"
              y2="72"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF4E0" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient
              id="loom-star-docs"
              x1="600"
              y1="36"
              x2="600"
              y2="72"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF4E0" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
            <linearGradient
              id="loom-star-slides"
              x1="600"
              y1="36"
              x2="1000"
              y2="72"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF4E0" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>

          {/* Subtle inactive guide grid */}
          <line
            x1="200"
            y1="36"
            x2="1000"
            y2="36"
            stroke="rgba(237,239,245,0.08)"
            strokeWidth="1"
          />

          {/* Static Upper Feed Stem: Estrella Looma Hub (600,4) -> Central Distributor Square (600,36) */}
          <path d="M 600 4 V 36" stroke="rgba(255,244,224,0.28)" strokeWidth="1.2" />

          {/* Base Orthogonal Traces all originating OUTWARD from central square (600, 36) */}
          {/* Green -> Left (Looma Sheets) */}
          <path
            d="M 600 36 H 200 V 72"
            stroke="url(#loom-sheets-star)"
            data-thread-trigger="sheets-star"
            data-thread-path="sheets-star"
            className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
          />
          {/* Blue -> Center Down (Looma Docs) */}
          <path
            d="M 600 36 V 72"
            stroke="url(#loom-star-docs)"
            data-thread-trigger="star-docs"
            data-thread-path="star-docs"
            className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
          />
          {/* Red -> Right (Looma Slides) */}
          <path
            d="M 600 36 H 1000 V 72"
            stroke="url(#loom-star-slides)"
            data-thread-trigger="star-slides"
            data-thread-path="star-slides"
            className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
          />

          {/* Outward Single-Pulse Dashes: Green LEFT, Blue CENTER, Red RIGHT */}
          <path
            d="M 600 36 H 200 V 72"
            pathLength={100}
            stroke="#34D399"
            strokeWidth="2.4"
            strokeLinecap="butt"
            className="shared-bus-energy pointer-events-none"
          />
          <path
            d="M 600 36 V 72"
            pathLength={100}
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeLinecap="butt"
            className="shared-bus-energy-center pointer-events-none"
          />
          <path
            d="M 600 36 H 1000 V 72"
            pathLength={100}
            stroke="#FB923C"
            strokeWidth="2.4"
            strokeLinecap="butt"
            className="shared-bus-energy pointer-events-none"
          />

          {/* Central Distributor Square */}
          <rect
            x="596"
            y="32"
            width="8"
            height="8"
            fill="#0B0E14"
            stroke="#FFF4E0"
            strokeWidth="1.4"
          />

          {/* Destination Connector Pads */}
          <rect x="196" y="66" width="8" height="8" fill="#10B981" />
          <rect x="596" y="66" width="8" height="8" fill="#22D3EE" />
          <rect x="996" y="66" width="8" height="8" fill="#F97316" />
        </svg>
      </div>
    </div>
  );
}
