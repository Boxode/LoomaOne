import type { SiteContent } from "../types";

export const journey: SiteContent["journey"] = {
  telemetry: "T+00:12 · PLANETARY JOURNEY",
  heading: "Three worlds built to think alongside you.",
  scrollHint: "Scroll to travel through each orbit",
  stops: [
    {
      id: "docs",
      telemetry: "PLANET 01 · WRITING",
      appName: "Looma Docs",
      headline: "Select a paragraph, tell it what you need, and accept or reject the revision.",
      flows: [
        "Inline editing with transparent accept/reject diff.",
        "Shift tone and length without starting over.",
        "Cite figures directly from your project sheets.",
      ],
    },
    {
      id: "sheets",
      telemetry: "PLANET 02 · DATA",
      appName: "Looma Sheets",
      headline: "Describe the formula in plain language.",
      flows: [
        "Turn questions into real, auditable formulas.",
        "Spot outliers and clean messy columns in one pass.",
        "Publish live ranges to documents and decks.",
      ],
    },
    {
      id: "slides",
      telemetry: "PLANET 03 · DECKS",
      appName: "Looma Slides",
      headline: "Turn this document into a branded presentation.",
      flows: [
        "Build slide layouts aligned to your palette and type.",
        "Keep charts bound to source spreadsheet cells.",
        "Adapt slide density for reading or live presenting.",
      ],
    },
  ],
  docsDemo: {
    fileName: "Client_Proposal.ldoc",
    promptChip: 'AI: "Make it sharper and include closing revenue"',
    originalText:
      "During this period we made solid progress across several key accounts and improved team operational stability.",
    proposedText:
      "In October, consolidated revenue grew 16% ($43,280) led by Central and West retention, doubling annual renewals.",
    acceptLabel: "Accept change",
    rejectLabel: "Reject",
    resetLabel: "Show diff",
    acceptedBadge: "Revision applied to document",
    rejectedBadge: "Original wording kept",
  },
  sheetsDemo: {
    fileName: "Q4_Finance.lsht",
    presets: [
      {
        id: "margen",
        naturalQuery: "Sum revenue for regions above 15% margin",
        formula: '=SUMIF(D2:D4, ">15%", C2:C4)',
        resultLabel: "Live total",
        resultValue: "$29,100",
      },
      {
        id: "promedio",
        naturalQuery: "Compute average revenue per region",
        formula: "=AVERAGE(C2:C4)",
        resultLabel: "Regional average",
        resultValue: "$14,427",
      },
      {
        id: "proyeccion",
        naturalQuery: "Project next month with 12% growth",
        formula: "=SUM(C2:C4)*1.12",
        resultLabel: "Projected close",
        resultValue: "$48,474",
      },
    ],
    rows: [
      { item: "Central Accounts", region: "Central", amount: "$19,240", margin: "18%" },
      { item: "North Accounts", region: "North", amount: "$14,180", margin: "12%" },
      { item: "West Accounts", region: "West", amount: "$9,860", margin: "21%" },
    ],
  },
  slidesDemo: {
    fileName: "Brand_Deck.lsld",
    sourceDocSnippet: "Source: Client_Proposal.ldoc + Q4_Finance.lsht",
    themes: [
      { id: "obsidian", label: "Night Mode" },
      { id: "starlight", label: "Warm Light" },
    ],
    slides: [
      {
        index: "01",
        title: "Quarter pulse",
        subtitle: "Executive summary woven from Looma Docs",
        metric: "+16% YoY",
      },
      {
        index: "02",
        title: "Regional revenue",
        subtitle: "Range B2:D4 synced from Looma Sheets",
        metric: "$43,280",
      },
      {
        index: "03",
        title: "Expansion plan",
        subtitle: "Next milestones for recurring accounts",
        metric: "Q1 · 2027",
      },
    ],
  },
};
