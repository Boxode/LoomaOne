import type { SiteContent } from "../types";

export const sharedContext: SiteContent["sharedContext"] = {
  telemetry: "T+00:24 · LOOMA ONE CORE",
  heading: "One AI. One shared memory.",
  subheadline:
    "Update a number in Looma Sheets and watch it travel along the light thread into Looma Slides and Looma Docs.",
  coreMessage: "No copy-pasting across tabs: your entire project shares one living context.",
  scenarios: [
    {
      id: "base",
      label: "Current scenario ($43,280)",
      sheetsTotal: "$43,280",
      sheetsDelta: "+16%",
      slideHeadline: "Q4 Consolidated: $43,280 (+16%)",
      docSummary:
        "Current close reaches $43,280 (+16%), maintaining positive cash flow for two regional routes.",
    },
    {
      id: "optimista",
      label: "Simulate +24% ($46,260)",
      sheetsTotal: "$46,260",
      sheetsDelta: "+24%",
      slideHeadline: "Q4 Consolidated: $46,260 (+24%)",
      docSummary:
        "At $46,260 (+24%), the budget funds phase two expansion with zero external financing.",
    },
  ],
  threads: [
    {
      id: "sheets-star",
      label: "Live range C2:C5 → AI Star",
      detail: "Looma Sheets publishes audited totals to the shared core.",
    },
    {
      id: "star-docs",
      label: "AI Star → Executive brief",
      detail: "Looma Docs updates narrative prose with the exact live figure.",
    },
    {
      id: "star-slides",
      label: "AI Star → Slide 02",
      detail: "Looma Slides refreshes KPI cards and charts without re-exporting.",
    },
  ],
};
