"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AppKey, JourneyContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";
import { AppEmblem } from "@/shared/ui";
import { DocsInlineDemo, SheetsNaturalFormulaDemo, SlidesBrandDemo } from "./JourneyDemos";
import { useJourneyPinnedStage } from "../../hooks/useJourneyPinnedStage";
import { PlanetOrb } from "./PlanetOrb";

interface JourneyDesktopStageProps {
  journey: JourneyContent;
}

const STOP_ACCENT: Record<AppKey, string> = {
  docs: "bg-[rgba(34,211,238,0.1)] text-[#22D3EE] shadow-[inset_0_-2px_0_#22D3EE]",
  sheets: "bg-[rgba(16,185,129,0.1)] text-[#A3E635] shadow-[inset_0_-2px_0_#10B981]",
  slides: "bg-[rgba(249,115,22,0.12)] text-[#FDBA74] shadow-[inset_0_-2px_0_#F97316]",
};

const AURA_GRADIENTS: readonly string[] = [
  "radial-gradient(ellipse 52% 48% at 22% 52%, rgba(47, 107, 255, 0.16), transparent 72%)",
  "radial-gradient(ellipse 52% 48% at 22% 52%, rgba(16, 185, 129, 0.15), transparent 72%)",
  "radial-gradient(ellipse 52% 48% at 22% 52%, rgba(249, 115, 22, 0.17), transparent 72%)",
];

/**
 * Desktop (>=768px & normal motion) pinned camera stage for Section 2.
 * Hidden automatically via CSS on mobile (<768px) or prefers-reduced-motion: reduce,
 * eliminating SSR/client hydration mismatches on mobile.
 */
export function JourneyDesktopStage({ journey }: JourneyDesktopStageProps) {
  const { desktopEnabled, pinContainerRef, progressBarRef, orbitRef, activeStop, jumpToStop } =
    useJourneyPinnedStage();
  const currentStop = journey.stops[activeStop] ?? journey.stops[0];

  return (
    <div className="journey-desktop-stage hidden md:block">
      <div
        ref={pinContainerRef}
        data-testid="journey-pinned-stage"
        className="relative flex min-h-screen w-full items-center overflow-hidden py-16"
      >
        {!desktopEnabled ? (
          <div className="mx-auto w-full max-w-[1260px] px-6">
            <div className="mb-6 flex items-center justify-between border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--ai-star)">
              <span>{journey.telemetry}</span>
              <span className="text-(--muted)">{"TRES MÓDULOS // ORBITA_01-03"}</span>
            </div>
            <h2
              id="journey-heading"
              className="mt-2 font-serif text-[2.4rem] leading-[1.04] text-(--text) lg:text-[3.2rem]"
            >
              {journey.heading}
            </h2>
          </div>
        ) : (
          <>
            {AURA_GRADIENTS.map((gradient, idx) => (
              <div
                key={journey.stops[idx]?.id ?? idx}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 transition-opacity duration-700 ease-(--ease-cosmic)",
                  activeStop === idx ? "opacity-75" : "opacity-0"
                )}
                style={{ background: gradient }}
              />
            ))}

            {/* Subtle architectural grid backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
                backgroundSize: "72px 72px",
              }}
            />

            <div className="relative mx-auto w-full max-w-[1260px] px-6 lg:px-8">
              {/* Top Coordinate Telemetry Strip */}
              <div className="mb-6 flex items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.14em]">
                <span className="inline-flex items-center gap-2.5 text-(--ai-star)">
                  <span className="h-2 w-2 bg-(--ai-star)" aria-hidden="true" />
                  <span>{journey.telemetry}</span>
                </span>
                <span className="text-(--muted)">{`MÓDULO 0${activeStop + 1} / 03 · ${currentStop.appName.toUpperCase()}`}</span>
              </div>

              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <h2
                  id="journey-heading"
                  className="font-serif text-[2.45rem] leading-[1.02] tracking-tight text-(--text) lg:text-[3.15rem]"
                >
                  {journey.heading}
                </h2>

                {/* Ruled 3-Station Architectural Switchboard */}
                <div className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.14)] overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
                  {journey.stops.map((stop, idx) => (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => jumpToStop(idx)}
                      aria-pressed={activeStop === idx}
                      className={cn(
                        "cursor-pointer px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.06em] transition-colors duration-200",
                        activeStop === idx
                          ? STOP_ACCENT[stop.id]
                          : "text-(--muted) hover:bg-[#0D1017] hover:text-(--text)"
                      )}
                    >
                      0{idx + 1} · {stop.appName.replace("Looma ", "")}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-9 h-px w-full overflow-hidden bg-[rgba(237,239,245,0.14)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-linear-to-r from-[#22D3EE] via-[#10B981] to-[#F97316] transition-transform duration-300 ease-out"
                  style={{ transform: "scaleX(0.08)" }}
                />
              </div>

              <div className="grid grid-cols-12 items-center gap-10">
                {/* Left column: persistent luminous Saturn orb + crossfading stop copy */}
                <div className="col-span-6 flex flex-col justify-center">
                  {/* Unified Planet Header Row — single persistent PlanetOrb so color morph & orbit turn are seamless */}
                  <div className="mb-5 flex items-center gap-5">
                    <PlanetOrb app={currentStop.id} size="lg" orbitRef={orbitRef} />
                    <div className="grid flex-1">
                      {journey.stops.map((stop, idx) => {
                        const isActive = activeStop === idx;
                        return (
                          <div
                            key={stop.id}
                            aria-hidden={!isActive}
                            className={cn(
                              "col-start-1 row-start-1 flex items-center gap-3.5 transition-opacity ease-out",
                              isActive
                                ? "opacity-100 duration-360 delay-120"
                                : "pointer-events-none select-none opacity-0 duration-180 delay-0"
                            )}
                          >
                            <AppEmblem app={stop.id} size={38} className="shrink-0" />
                            <div className="flex flex-col">
                              <span className="font-mono text-[0.64rem] uppercase leading-tight tracking-[0.14em] text-(--muted)">
                                {stop.telemetry}
                              </span>
                              <span className="mt-1 font-serif text-[2rem] leading-none text-(--text)">
                                {stop.appName}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid">
                    {journey.stops.map((stop, idx) => {
                      const isActive = activeStop === idx;

                      return (
                        <div
                          key={stop.id}
                          aria-hidden={!isActive}
                          inert={!isActive}
                          className={cn(
                            "col-start-1 row-start-1 space-y-5 transition-opacity ease-out",
                            isActive
                              ? "z-10 pointer-events-auto opacity-100 duration-360 delay-150"
                              : "z-0 pointer-events-none select-none opacity-0 duration-180 delay-0"
                          )}
                        >
                          <h3 className="font-serif text-[2.2rem] leading-[1.06] tracking-[-0.02em] text-(--text) lg:text-[2.65rem]">
                            {stop.headline}
                          </h3>

                          <ul className="divide-y divide-[rgba(237,239,245,0.08)] border-y border-[rgba(237,239,245,0.12)] text-[0.94rem] text-(--muted-strong)">
                            {stop.flows.map((flow, flowIdx) => (
                              <li key={flow} className="flex items-baseline gap-3 py-2.5">
                                <span
                                  aria-hidden="true"
                                  className="shrink-0 font-mono text-[0.6rem] text-(--ai-star) tabular-nums"
                                >
                                  {`0${flowIdx + 1}`}
                                </span>
                                <span>{flow}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="pt-1">
                            <Link
                              href={`/apps/${stop.id}`}
                              className="inline-flex h-10 items-center gap-2.5 rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#0B0E14] px-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-(--text) transition-colors hover:border-(--ai-star) hover:text-(--ai-star)"
                            >
                              <span>Explorar {stop.appName}</span>
                              <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted)">
                    {journey.scrollHint}
                  </p>
                </div>

                {/* Right column: overlapping live demos crossfade cleanly in place */}
                <div className="col-span-6 grid items-center">
                  {journey.stops.map((stop, idx) => {
                    const isActive = activeStop === idx;

                    return (
                      <div
                        key={stop.id}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={cn(
                          "col-start-1 row-start-1 transition-opacity ease-out",
                          isActive
                            ? "z-10 pointer-events-auto opacity-100 duration-360 delay-150"
                            : "z-0 pointer-events-none select-none opacity-0 duration-180 delay-0"
                        )}
                      >
                        {idx === 0 && <DocsInlineDemo demo={journey.docsDemo} />}
                        {idx === 1 && <SheetsNaturalFormulaDemo demo={journey.sheetsDemo} />}
                        {idx === 2 && <SlidesBrandDemo demo={journey.slidesDemo} />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
