import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageCoordinateStripProps {
  backHref?: string;
  backLabel: string;
  sectionCode: string;
  telemetryTag: string;
  accentHex?: string;
}

/** Top hairline-ruled coordinate strip: back link on the left, section telemetry on the right. */
export function PageCoordinateStrip({
  backHref = "/#hero",
  backLabel,
  sectionCode,
  telemetryTag,
  accentHex = "var(--ai-star)",
}: PageCoordinateStripProps) {
  return (
    <div className="mx-auto max-w-315 px-4 pt-24 sm:px-8 sm:pt-28">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] sm:px-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-(--muted-strong) transition-colors hover:text-(--ai-star)"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-(--muted) sm:inline">{sectionCode}</span>
          <span className="hidden text-[rgba(237,239,245,0.22)] sm:inline">{"/"}</span>
          <span style={{ color: accentHex }}>{telemetryTag}</span>
        </div>
      </div>
    </div>
  );
}
