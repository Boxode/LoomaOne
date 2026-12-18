import type { HeroScriptedExample } from "@/features/landing/content";
import type { HeroStreamFrame } from "@/features/landing/lib/hero-scripts";
import { HeroDocsPane } from "./HeroDocsPane";
import { HeroSheetsPane } from "./HeroSheetsPane";
import { HeroSlidesPane } from "./HeroSlidesPane";

interface HeroMiniPanelsProps {
  example: HeroScriptedExample;
  frame: HeroStreamFrame;
  unfolded: boolean;
  isStaticFallback: boolean;
}

/**
 * Unified 3-pane Swiss OS workspace woven by the Hero AI star:
 * Divides Looma Docs, Sheets, and Slides via crisp 1px architectural hairlines inside one tactile shell.
 */
export function HeroMiniPanels({
  example,
  frame,
  unfolded,
  isStaticFallback,
}: HeroMiniPanelsProps) {
  const showFull = isStaticFallback || unfolded;

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 text-left shadow-[0_36px_100px_-24px_rgba(0,0,0,0.96)]">
      {/* Shared OS Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
        <div className="flex items-center gap-2.5 text-(--muted)">
          <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden="true">
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
          </span>
          <span className="text-(--text)">LOOMA SUITE // WORKSPACE VIVO</span>
        </div>
        <div className="flex items-center gap-3 text-(--muted-strong)">
          <span>
            {example.generatedMode === "ai"
              ? "IA EN VIVO · MEMORIA ACTIVA"
              : example.generatedMode === "semantic"
                ? "SÍNTESIS LOCAL"
                : "3 MÓDULOS ENLAZADOS"}
          </span>
        </div>
      </div>

      {/* Three hairline-divided panes */}
      <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] md:grid-cols-3 md:divide-x md:divide-y-0">
        <HeroDocsPane
          example={example}
          showFull={showFull}
          progress={isStaticFallback ? 1 : frame.docsProgress}
        />
        <HeroSheetsPane
          example={example}
          showFull={showFull}
          rows={isStaticFallback ? 4 : frame.sheetsRowsCount}
          chartScale={isStaticFallback ? 1 : frame.sheetsChartScale}
        />
        <HeroSlidesPane
          example={example}
          showFull={showFull}
          slidesCount={isStaticFallback ? 3 : frame.slidesCount}
        />
      </div>
    </div>
  );
}
