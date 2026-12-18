import type { SiteContent } from "../types";

export const collaboration: SiteContent["collaboration"] = {
  telemetry: "T+00:36 · LIVE COLLABORATION",
  heading: "Edit together without stepping on each other.",
  subheadline:
    "Named cursors, cell selections, and real-time updates spanning documents and spreadsheets.",
  docTitle: "Launch_Notes.ldoc",
  docLines: [
    "1. Confirm final packaging proof with supplier before Friday.",
    "2. Validate 68% minimum margin in cost worksheet.",
    "3. Share final pitch deck with partners.",
  ],
  sheetTitle: "Launch_Costs.lsht",
  sheetRows: [
    ["Kraft packaging", "$640", "Ready"],
    ["Roast batch 01", "$1,510", "Active"],
    ["Net margin", "68.4%", "Verified"],
  ],
  typingLabel: "Sofía M. is editing line 2…",
  collaborators: [
    { name: "Sofía M.", role: "Strategy", initials: "SM", tone: "docs" },
    { name: "Diego R.", role: "Finance", initials: "DR", tone: "sheets" },
    { name: "Camila V.", role: "Design", initials: "CV", tone: "slides" },
  ],
};
