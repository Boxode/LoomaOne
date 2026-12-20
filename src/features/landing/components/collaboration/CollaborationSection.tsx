import type { CollaborationContent } from "@/features/landing/content";
import { CollaborationCursorDriver } from "./CollaborationCursorDriver";

interface CollaborationSectionProps {
  content: CollaborationContent;
}
import { CollaborationChassis } from "./CollaborationChassis";
import { CollaborationHeader } from "./CollaborationHeader";
import { CollaborationTelemetryStrip } from "./CollaborationTelemetryStrip";

/**
 * Section 4: Live collaboration simulation (Server Component + 0-DOM cursor driver).
 * 2026 Swiss Architectural × Hardware-Precision Instrument layout:
 * Asymmetric editorial header with a hairline operator roster console, paired with
 * a unified dual-pane Docs & Sheets live editing buffer driven via data-collab-step.
 */
export function CollaborationSection({ content }: CollaborationSectionProps) {
  return (
    <section
      id="collaboration"
      data-collab-step="0"
      aria-labelledby="collaboration-heading"
      className="relative z-(--z-content) border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      <CollaborationCursorDriver sectionId="collaboration" />

      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <CollaborationTelemetryStrip content={content} />
        <CollaborationHeader content={content} />
        <CollaborationChassis content={content} />
      </div>
    </section>
  );
}
