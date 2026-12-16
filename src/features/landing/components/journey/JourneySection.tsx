import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JourneyContent } from "@/features/landing/content";
import { DocsInlineDemo, SheetsNaturalFormulaDemo, SlidesBrandDemo } from "./JourneyDemos";
import { JourneyDesktopStage } from "./JourneyDesktopStage";
import { PlanetOrb } from "./PlanetOrb";

interface JourneySectionProps {
  journey: JourneyContent;
}

/**
 * Section 2: Journey through three planets (Server Component shell).
 * - Desktop (>=768px & normal motion): Lazy-loaded GSAP ScrollTrigger pinned camera scrubbing across 3 stops.
 * - Mobile (<768px) or prefers-reduced-motion: Simplified unpinned vertical stack without loading GSAP.
 */
export function JourneySection({ journey }: JourneySectionProps) {
  return (
    <section
      aria-labelledby="journey-heading"
      className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A]"
    >
      <div id="docs" className="sr-only" />
      <div id="sheets" className="sr-only" />
      <div id="slides" className="sr-only" />

      <JourneyDesktopStage journey={journey} />

      {/* MOBILE & REDUCED-MOTION SIMPLIFIED VERTICAL STACK */}
      <div
        data-testid="journey-simplified-stack"
        className="journey-simplified-stack mx-auto max-w-[1260px] px-4 py-16 sm:px-8 md:hidden"
      >
        <div className="mb-10 border-b border-[rgba(237,239,245,0.14)] pb-6">
          <div className="mb-4 flex items-center justify-between border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
            <span>{journey.telemetry}</span>
            <span className="text-[var(--muted)]">01–03</span>
          </div>
          <h2 className="font-serif text-[2.3rem] leading-[1.04] tracking-[-0.025em] text-[var(--text)] sm:text-[3rem]">
            {journey.heading}
          </h2>
        </div>

        <div className="divide-y divide-[rgba(237,239,245,0.14)]">
          {journey.stops.map((stop, idx) => (
            <article
              key={stop.id}
              className="grid grid-cols-1 items-center gap-6 py-10 first:pt-2 last:pb-2 md:grid-cols-12"
            >
              <div className="space-y-4 md:col-span-6">
                <div className="flex items-center gap-4">
                  <PlanetOrb app={stop.id} size="sm" />
                  <div>
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {stop.telemetry}
                    </span>
                    <h3 className="font-serif text-[1.75rem] leading-tight text-[var(--text)]">
                      {stop.appName}
                    </h3>
                  </div>
                </div>

                <p className="font-serif text-[1.45rem] leading-snug text-[var(--text)]">
                  {stop.headline}
                </p>

                <ul className="divide-y divide-[rgba(237,239,245,0.08)] border-y border-[rgba(237,239,245,0.1)] text-sm text-[var(--muted-strong)]">
                  {stop.flows.map((flow, flowIdx) => (
                    <li key={flow} className="flex items-baseline gap-3 py-2">
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-mono text-[0.58rem] text-[var(--ai-star)] tabular-nums"
                      >
                        {`0${flowIdx + 1}`}
                      </span>
                      <span>{flow}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <Link
                    href={`/apps/${stop.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0B0E14] px-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
                  >
                    <span>Explorar {stop.appName}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-6">
                {idx === 0 && <DocsInlineDemo demo={journey.docsDemo} />}
                {idx === 1 && <SheetsNaturalFormulaDemo demo={journey.sheetsDemo} />}
                {idx === 2 && <SlidesBrandDemo demo={journey.slidesDemo} />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
