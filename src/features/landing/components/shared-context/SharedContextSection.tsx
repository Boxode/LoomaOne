import type { SharedContextContent } from "@/features/landing/content";
import { SharedContextBusDiagram } from "./SharedContextBusDiagram";
import { SharedContextDocsPane } from "./SharedContextDocsPane";
import { SharedContextDriver } from "./SharedContextDriver";
import { SharedContextHeader } from "./SharedContextHeader";
import { SharedContextSheetsPane } from "./SharedContextSheetsPane";
import { SharedContextSlidesPane } from "./SharedContextSlidesPane";
import { SharedContextSummaryStrip } from "./SharedContextSummaryStrip";
import { SharedContextSwitchboard } from "./SharedContextSwitchboard";
import { SharedContextTelemetryStrip } from "./SharedContextTelemetryStrip";
import { SharedContextTraceReadout } from "./SharedContextTraceReadout";

interface SharedContextSectionProps {
  content: SharedContextContent;
}

/**
 * Section 3: "Looma One" — Architectural Shared Memory Bus.
 * 2026 Swiss Hardware-Precision redesign:
 * Asymmetric editorial header + mechanical scenario keycaps, integrated into a single
 * 1px hairline-ruled routing console with an orthogonal schematic trace bus across
 * Sheets (origin), Docs (synced citation), and Slides (live frame).
 */
export function SharedContextSection({ content }: SharedContextSectionProps) {
  const defaultScenarioId = content.scenarios[0]?.id ?? "base";
  const defaultThreadId = content.threads[0]?.id ?? "sheets-star";

  return (
    <section
      id="shared-context"
      data-scenario={defaultScenarioId}
      data-thread={defaultThreadId}
      aria-labelledby="shared-context-heading"
      className="relative z-(--z-content) border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      <SharedContextDriver sectionId="shared-context" />

      {/* Subtle architectural drafting grid backdrop (no blurry SaaS blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <SharedContextTelemetryStrip content={content} />
        <SharedContextHeader content={content} />

        <div className="relative mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
          <SharedContextSwitchboard content={content} />
          <SharedContextTraceReadout content={content} />
          <SharedContextBusDiagram />
          <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
            <SharedContextSheetsPane content={content} />
            <SharedContextDocsPane content={content} />
            <SharedContextSlidesPane content={content} />
          </div>
          <SharedContextSummaryStrip content={content} />
        </div>
      </div>
    </section>
  );
}
