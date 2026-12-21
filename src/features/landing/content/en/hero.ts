import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const hero: SiteContent["hero"] = {
  telemetryIdle: "CONSTELLATION STANDBY",
  telemetryWeaving: "WEAVING SHARED CONTEXT",
  telemetryDone: "UNIVERSE LINKED · 3 ACTIVE APPS",
  headline: "Your entire workspace, woven in real time.",
  headlineAccent: "woven in real time.",
  subheadline:
    "Docs, Sheets, Slides, and PDF orchestrated from a single live memory—native speed, local-first privacy, and zero copy-paste between files.",
  openSource: {
    badgeLabel: "Open source",
    badgeText: "Free forever · no card · no ads",
    repoLabel: "View on GitHub",
    repoUrl: "https://github.com/boxode/looma-website",
    cloneCommand: "git clone https://github.com/boxode/looma-website.git",
    copyLabel: "Copy command",
    copiedLabel: "Copied",
    promptEyebrow: "Try it here · no account needed",
    pillars: [
      { id: "free", value: "$0", label: "Forever, no card required" },
      { id: "open", value: "100%", label: "Open and auditable code" },
      { id: "private", value: "0", label: "Ads or trackers" },
      { id: "platforms", value: "Web + Win", label: "Same suite on both" },
    ],
  },
  promptLabel: "Describe the project or deliverable you want to weave",
  promptSubmitLabel: "Weave universe",
  promptResetLabel: "Reset view",
  rotatingPlaceholders: [
    "Launch my neighborhood specialty coffee shop...",
    "Q1 marketing plan with channel budget...",
    "Monthly sales report ready to present...",
  ],
  examples: [
    {
      id: "cafeteria",
      chipLabel: "Launch my coffee shop",
      promptText: "Launch my specialty coffee shop with startup plan and costs",
      docs: {
        fileName: "CoffeeShop_Brief.ldoc",
        heading: "Bruma Roasters · Launch Brief",
        lines: [
          "Concept: local micro-roastery with weekly fresh-ground subscription.",
          "Footprint: 48 m² espresso bar focused on morning commuter flow.",
          "Month 1 target: break even with 95 daily average tickets.",
        ],
      },
      sheets: {
        fileName: "Startup_Budget.lsht",
        columns: ["Item", "Budget", "Status"],
        rows: [
          ["Espresso setup", "$4,800", "Asset"],
          ["Month 1 beans", "$1,250", "68%"],
          ["Lease & fit-out", "$2,600", "Fixed"],
          ["Month 1 revenue", "$8,450", "+24%"],
        ],
        formulaNote: "=SUM(B2:B4) · linked to Slide 02",
        chartBars: [
          { label: "W1", value: 42 },
          { label: "W2", value: 58 },
          { label: "W3", value: 76 },
          { label: "W4", value: 94 },
        ],
      },
      slides: {
        fileName: "Bruma_Pitch.lsld",
        deckTitle: "Bruma Roasters · Launch Deck",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "Brand identity & bar concept",
            caption: "Sourced from Looma Docs brief",
          },
          {
            indexLabel: "02 / 03",
            title: "Cost & revenue forecast",
            caption: "Live range B2:C5 from Looma Sheets",
          },
          {
            indexLabel: "03 / 03",
            title: "30-day opening roadmap",
            caption: "Supplier schedule and soft launch",
          },
        ],
      },
    },
    {
      id: "marketing-q1",
      chipLabel: "Q1 marketing plan",
      promptText: "Q1 marketing plan with channels, goals, and leadership deck",
      docs: {
        fileName: "Q1_Strategy.ldoc",
        heading: "Q1 Growth Plan · Organic First",
        lines: [
          "Focus: lower acquisition cost with practical tutorials and partner sessions.",
          "Core channels: weekly newsletter, real workflows, and live workshops.",
          "Cadence: 3 coordinated drops per week across product and community.",
        ],
      },
      sheets: {
        fileName: "Q1_Budget.lsht",
        columns: ["Channel", "Spend", "ROAS"],
        rows: [
          ["Content & SEO", "$1,800", "4.2x"],
          ["Local events", "$1,450", "3.1x"],
          ["Targeted ads", "$2,200", "2.8x"],
          ["Q1 Total", "$5,450", "3.4x"],
        ],
        formulaNote: "=AVERAGE(C2:C4) · synced",
        chartBars: [
          { label: "Jan", value: 48 },
          { label: "Feb", value: 71 },
          { label: "Mar", value: 89 },
          { label: "Goal", value: 96 },
        ],
      },
      slides: {
        fileName: "Q1_Marketing_Deck.lsld",
        deckTitle: "Q1 Roadmap · Executive Review",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "Q1 goals & narrative",
            caption: "Drawn from Q1_Strategy.ldoc",
          },
          {
            indexLabel: "02 / 03",
            title: "Budget allocation",
            caption: "Synced table from Q1_Budget.lsht",
          },
          {
            indexLabel: "03 / 03",
            title: "February & March milestones",
            caption: "Owners and weekly deliverables",
          },
        ],
      },
    },
    {
      id: "ventas-mes",
      chipLabel: "Monthly sales report",
      promptText: "Monthly sales report with executive summary and charts",
      docs: {
        fileName: "Monthly_Summary.ldoc",
        heading: "Commercial Close · October",
        lines: [
          "Summary: recurring account retention drove net growth across regions.",
          "Key insight: SMB annual renewals doubled compared to the prior month.",
          "Next step: expand guided onboarding during the first 48 hours.",
        ],
      },
      sheets: {
        fileName: "October_Sales.lsht",
        columns: ["Region", "Revenue", "Delta"],
        rows: [
          ["Central", "$19,240", "+18%"],
          ["North", "$14,180", "+12%"],
          ["West", "$9,860", "+21%"],
          ["Total", "$43,280", "+16%"],
        ],
        formulaNote: "=GROWTH(B2:B4) · live link",
        chartBars: [
          { label: "W1", value: 54 },
          { label: "W2", value: 66 },
          { label: "W3", value: 82 },
          { label: "W4", value: 95 },
        ],
      },
      slides: {
        fileName: "Board_Sales_Deck.lsld",
        deckTitle: "Monthly Report · Leadership",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "October commercial pulse",
            caption: "Executive narrative from Looma Docs",
          },
          {
            indexLabel: "02 / 03",
            title: "Regional performance",
            caption: "Live figures from October_Sales.lsht",
          },
          {
            indexLabel: "03 / 03",
            title: "Next-month priorities",
            caption: "Retention-focused action items",
          },
        ],
      },
    },
  ],
  primaryCta: "Try free on the web",
  secondaryCta: "Download for Windows",
  secondaryCtaMeta: `[v${LAUNCHER_VERSION}] · offline .msi`,
  tierLabels: {
    high: "3D OPTICS HIGH",
    medium: "3D OPTICS MEDIUM",
    low: "LIGHTWEIGHT MODE",
  },
  reducedMotionNote: "Static view active due to reduced-motion preference.",
};
