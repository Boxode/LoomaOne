"use client";

import type { ReactNode } from "react";
import type { SiteContent } from "../../content";
import { useHeroWeave } from "../../hooks/useHeroWeave";
import { HeroStarfield } from "@/shared/three";
import { HeroCommandConsole } from "./HeroCommandConsole";
import { HeroLoomConduit } from "./HeroLoomConduit";
import { HeroMiniPanels } from "./HeroMiniPanels";

interface HeroWorkspaceProps {
  hero: SiteContent["hero"];
  headerSlot: ReactNode;
  mobilePanelsSlot: ReactNode;
  footerSlot?: ReactNode;
}

const CORNER_MARKS = [
  "top-0 left-0",
  "top-0 right-0",
  "bottom-0 left-0",
  "right-0 bottom-0",
] as const;

const GRID_OVERLAY_STYLE = {
  backgroundImage:
    "linear-gradient(to right, rgba(237,239,245,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.6) 1px, transparent 1px)",
  backgroundSize: "72px 72px",
  maskImage: "radial-gradient(ellipse 85% 70% at 50% 25%, #000 35%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 85% 70% at 50% 25%, #000 35%, transparent 100%)",
} as const;

/**
 * Interactive Hero layer: starfield, drafting grid overlay, tactile Command Loom console,
 * numbered preset bank, and the 3-pane unified Looma workspace.
 * All behaviour lives in `useHeroWeave`; this component only composes the UI.
 */
export function HeroWorkspace({
  hero,
  headerSlot,
  mobilePanelsSlot,
  footerSlot,
}: HeroWorkspaceProps) {
  const weave = useHeroWeave(hero);

  return (
    <section
      id="hero"
      data-custom-weave={weave.hasInteracted ? "true" : "false"}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-start overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-28"
    >
      <HeroStarfield
        weaving={weave.phase === "weaving"}
        onTierResolved={weave.handleTierResolved}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 opacity-[0.045]"
        style={GRID_OVERLAY_STYLE}
      />

      <div className="relative z-(--z-content) mx-auto flex w-full max-w-(--container-max) flex-col items-center px-4 sm:px-6 sm:pt-6 md:pt-0">
        {headerSlot}

        <HeroCommandConsole
          hero={hero}
          phase={weave.phase}
          telemetryText={weave.telemetryText}
          promptInput={weave.promptInput}
          placeholder={weave.placeholder}
          showReset={weave.phase !== "idle" && !weave.staticInstant}
          activeExampleId={weave.activeExample.id}
          presetsSelectable={weave.unfolded || weave.hasInteracted}
          onPromptChange={weave.setPromptInput}
          onSubmit={weave.handleSubmit}
          onReset={weave.reset}
          onSelectPreset={weave.selectPreset}
        />

        <div className="mt-7 w-full">
          <HeroLoomConduit
            weaving={weave.phase === "weaving"}
            unfolded={weave.unfolded}
            threadDone={weave.threadDone}
            threadOffset={weave.threadOffset}
          />

          {!weave.hasInteracted && mobilePanelsSlot}

          {weave.isDesktopNormal || weave.hasInteracted ? (
            <div className="relative mt-4 px-2 pb-2 pt-0 md:mt-0">
              {CORNER_MARKS.map((position) => (
                <span
                  key={position}
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${position} font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]`}
                >
                  +
                </span>
              ))}
              <HeroMiniPanels
                example={weave.activeExample}
                frame={weave.frame}
                unfolded={weave.unfolded}
                isStaticFallback={weave.staticInstant}
              />
            </div>
          ) : (
            <div className="hero-desktop-idle hidden h-55 md:block" aria-hidden="true" />
          )}

          <p className="hero-reduced-note mt-3 font-mono text-[0.68rem] text-muted md:hidden">
            {hero.reducedMotionNote}
          </p>
        </div>

        {footerSlot}
      </div>
    </section>
  );
}
