import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { AppPageData } from "@/features/suite-apps/content/apps";

interface Props {
  app: AppPageData;
  isSpanish: boolean;
}

export function ShowcaseCoordinateRail({ app, isSpanish }: Props) {
  return (
    <div className="mx-auto max-w-315 px-5 pt-24 sm:px-8 sm:pt-28">
      <div className="flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] py-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted hidden md:flex">
        <Link
          href="/#hero"
          className="inline-flex items-center gap-2 text-(--muted-strong) transition-colors hover:text-text"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span style={{ color: app.accentHex }}>{app.telemetryTag}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden text-(--muted-strong) sm:inline">{app.shortTag}</span>
        </div>
      </div>
    </div>
  );
}
