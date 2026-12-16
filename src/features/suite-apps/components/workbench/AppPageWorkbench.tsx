"use client";

import type { AppWorkbenchData } from "@/features/suite-apps/content/apps";
import { DesktopInstrument } from "./DesktopInstrument";
import { DocsInstrument } from "./DocsInstrument";
import { PdfInstrument } from "./PdfInstrument";
import { SheetsInstrument } from "./SheetsInstrument";
import { SlidesInstrument } from "./SlidesInstrument";

interface AppPageWorkbenchProps {
  workbench: AppWorkbenchData;
}

/**
 * Full-width tactile software instrument window modeled after 2026 editorial hardware/OS shells:
 * sharp 1px structural dividers, crisp gutters, left inspector rail, and live stateful controls.
 */
export function AppPageWorkbench({ workbench }: AppPageWorkbenchProps) {
  switch (workbench.kind) {
    case "docs":
      return <DocsInstrument workbench={workbench} />;
    case "sheets":
      return <SheetsInstrument workbench={workbench} />;
    case "slides":
      return <SlidesInstrument workbench={workbench} />;
    case "pdf":
      return <PdfInstrument workbench={workbench} />;
    case "desktop":
      return <DesktopInstrument workbench={workbench} />;
  }
}
