import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const faqFinalCta: SiteContent["faqFinalCta"] = {
  telemetry: "T+01:12 · FAQ",
  heading: "Straight answers before you begin.",
  items: [
    {
      id: "privacidad",
      question: "Does Looma One train public AI models on my files?",
      answer:
        "No. Your files and prompts are processed solely to generate responses inside your workspace and maintain shared context across your own documents.",
    },
    {
      id: "contexto",
      question: "What does shared memory across Docs, Sheets, and Slides actually do?",
      answer:
        "When files belong to the same Looma One project, a number updated in Looma Sheets can refresh your Looma Docs summary and Looma Slides cards without manual copy-paste.",
    },
    {
      id: "offline",
      question: "Can I work completely offline on Windows?",
      answer:
        "Yes. The Windows desktop app (.msi) opens local files, edits writing, recalculates formulas, and updates decks offline, then syncs in order when you reconnect.",
    },
    {
      id: "formatos",
      question: "What happens with my existing Word, Excel, or PowerPoint files?",
      answer:
        "Looma One opens and exports .docx, .xlsx, .pptx, .pdf, and .csv files cleanly. Standard formatting, tables, and formulas carry over; legacy macros are not executed.",
    },
    {
      id: "creditos",
      question: "How do AI credits work across plans?",
      answer:
        "Credits are only used when asking the AI to draft, compute natural-language transforms, or build slides. Typing, manual formulas, collaborating, and offline edits never consume credits.",
    },
    {
      id: "plataformas",
      question: "Which platforms does Looma One support?",
      answer:
        "Looma One runs in modern web browsers and as a native desktop installer for Windows 10 and Windows 11 (64-bit).",
    },
  ],
  finalCta: {
    telemetry: "T+01:18 · END OF ORBIT",
    headline: "Your next project starts on one thread.",
    subheadline: "Launch Looma One in your browser or download the offline Windows desktop app.",
    promptPlaceholder: "Describe what you want to build today...",
    primaryCta: "Try free on the web",
    secondaryCta: "Download for Windows",
    versionTag: `[v${LAUNCHER_VERSION}]`,
    rewindLabel: "Collapse star",
  },
};
