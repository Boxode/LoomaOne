import type { SiteContent } from "../types";

export const compatibility: SiteContent["compatibility"] = {
  telemetry: "T+00:56 · FILE COMPATIBILITY",
  heading: "Your existing files flow in and out cleanly.",
  subheadline:
    "Open the files you already work with, edit them inside Looma One, and export cleanly whenever you share.",
  importLabel: "IMPORT",
  coreLabel: "LOOMA ONE CORE",
  exportLabel: "CLEAN EXPORT",
  honestyNote:
    "Built for clean text, styles, tables, standard formulas, and slide layouts; legacy third-party macros are not executed.",
  formats: [
    {
      ext: ".docx",
      targetApp: "docs",
      appLabel: "Looma Docs",
      note: "Opens and exports documents with headings, lists, tables, and comments.",
    },
    {
      ext: ".xlsx",
      targetApp: "sheets",
      appLabel: "Looma Sheets",
      note: "Preserves sheets, number formats, and everyday spreadsheet formulas.",
    },
    {
      ext: ".pptx",
      targetApp: "slides",
      appLabel: "Looma Slides",
      note: "Opens editable decks and exports clean presentation slides.",
    },
    {
      ext: ".pdf",
      targetApp: "star",
      appLabel: "Docs + Slides",
      note: "Exports crisp documents and slide decks ready to send.",
    },
    {
      ext: ".csv",
      targetApp: "sheets",
      appLabel: "Looma Sheets",
      note: "Loads structured datasets in seconds with automatic column detection.",
    },
  ],
};
