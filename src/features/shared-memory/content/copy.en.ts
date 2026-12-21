import type { SharedMemoryCopy } from "./copy.types";

export const SHARED_MEMORY_EN: SharedMemoryCopy = {
  header: {
    back: "Back to Looma Docs",
    telemetry: "AI MEMORY · LOOMA DOCS",
    eyebrow: "SHARED AI MEMORY",
    headline: "The AI remembers your document, so you never start from scratch.",
    accent: "never start from scratch",
    lead: "Every Looma Docs document has its own memory: what it is about, the tone you prefer and what you have done with the AI. Suggestions follow the thread of your work, and everything stays on your machine.",
    meta: [
      { label: "Available today", value: "Looma Docs · per-document memory" },
      { label: "Where it lives", value: "On your machine" },
      { label: "Across apps", value: "Coming to Looma One" },
    ],
    primaryCta: "Download Looma Docs",
    secondaryCta: "Explore Looma Docs",
  },
  what: {
    eyebrow: "WHAT IT IS",
    title: "An assistant that doesn't forget what your document is about.",
    paragraphs: [
      "Most AI assistants start every conversation from zero: you have to explain again what the document is about, who it is for and how it should sound.",
      "In Looma Docs that information is saved with the document. Whenever you ask for a suggestion, to continue the text or to improve coherence, the AI receives that context automatically.",
      "It is a per-document memory: what it remembers about a report never mixes with what it remembers about a letter.",
    ],
  },
  panel: {
    header: "AI · Looma Docs",
    title: "Active document memory",
    docsCount: "3 doc(s) remembered",
    docTitle: "Renewal_proposal.docx",
    editsLabel: "Remembered edits: 8",
    goalPlaceholder: "Document context / goal",
    goalValue: "Proposal to renew the support contract with the client.",
    tonePlaceholder: "Tone / style",
    toneValue: "Formal and direct.",
    caption: "This is how it looks in the Looma Docs AI panel.",
  },
  remembers: {
    eyebrow: "WHAT IT REMEMBERS",
    title: "Five things, saved per document.",
    items: [
      {
        title: "Document goal",
        description:
          "One sentence about what it is and what it is for. Write it once; it is always remembered.",
        detail: "You write it",
      },
      {
        title: "Tone and style",
        description: "How it should sound: executive, technical, formal, friendly…",
        detail: "You write it",
      },
      {
        title: "Recent edits",
        description:
          "Your latest changes to the document, including text the AI inserted, so it knows where you are.",
        detail: "Last 8",
      },
      {
        title: "Accepted suggestions",
        description: "The suggestions you accepted, as a hint of what you like.",
        detail: "Last 4",
      },
      {
        title: "Assistant conversation",
        description: "The chat history for that document, so you can pick up where you left off.",
        detail: "Can be cleared",
      },
    ],
    mcpNote:
      "If you connect an MCP server, its data is added to each request as it happens, but it is not saved in the memory.",
  },
  how: {
    eyebrow: "HOW IT WORKS",
    title: "From your document to a suggestion, in four steps.",
    steps: [
      { title: "You write", description: "You work on your document as usual." },
      {
        title: "The memory loads",
        description: "Looma Docs reads that document's memory from your machine.",
      },
      {
        title: "The AI gets the context",
        description: "The text and its memory are sent together to the model you chose.",
      },
      {
        title: "You get the suggestion",
        description: "It follows your goal and tone. If you accept it, that is remembered too.",
      },
    ],
  },
  compare: {
    eyebrow: "EXAMPLE",
    title: "The same request, with and without memory.",
    note: "Illustrative example. Real answers depend on the model you use.",
    action: "Continue text",
    documentText: "Thank you for Tuesday's meeting. As agreed,",
    withoutLabel: "Without memory",
    withLabel: "With memory",
    withoutText:
      " here are some general thoughts on what we discussed. Let me know what you think.",
    withText:
      " please find attached the support contract renewal proposal, including scope, timelines and next year's investment.",
    memoryChips: ["Goal: renew the support contract", "Tone: formal and direct"],
    withoutHint: "The AI only sees the text, so it answers generically.",
  },
  privacy: {
    eyebrow: "PRIVACY AND CONTROL",
    title: "Your memory lives on your machine.",
    points: [
      {
        title: "Stored locally",
        description:
          "The memory is saved in a file inside the Looma Docs data folder. No telemetry and no cloud copy.",
      },
      {
        title: "It only leaves when you use AI",
        description:
          "When you ask for an AI action, the memory travels with the text to the provider you configured. With a local model (Windows), it never leaves your machine.",
      },
      {
        title: "You decide what it remembers",
        description:
          "Change the goal and tone whenever you like, and clear the document's conversation at any time.",
      },
      {
        title: "Separate per document",
        description:
          "Each file has its own memory. If you move or rename it, Looma Docs treats it as a new document.",
      },
    ],
  },
  roadmap: {
    eyebrow: "WHERE IT'S GOING",
    title: "One memory for the whole suite.",
    lead: "Today the memory lives inside each Looma Docs document. Next, Looma Sheets, Looma Slides and Looma PDF will share that same context: change a figure in a sheet and the report and the deck will know, without copy and paste.",
    apps: [
      { name: "Looma Docs", status: "Available", available: true, note: "Per-document memory" },
      {
        name: "Looma Sheets",
        status: "Coming soon",
        available: false,
        note: "Will share figures and tables",
      },
      {
        name: "Looma Slides",
        status: "Coming soon",
        available: false,
        note: "Will use the same context",
      },
      { name: "Looma PDF", status: "Coming soon", available: false, note: "Will join the memory" },
    ],
    demoLabel: "See the concept demo",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Good to know.",
    items: [
      {
        question: "Do I need to set anything up?",
        answer:
          "Only the AI needs to be on, with your own API key or a local model. The memory is created automatically when you use the AI in a document; the goal and tone are optional.",
      },
      {
        question: "Is my memory uploaded to the cloud?",
        answer:
          "No. It stays on your machine. It is only sent to the AI provider you configured, and only when you ask it for something.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes, with the local model, which is Windows-only for now. With a cloud provider you need a connection to get suggestions.",
      },
      {
        question: "Can I use Looma Docs without the memory?",
        answer:
          "Yes. The memory is only used when you ask the AI for something. If you turn the AI off, Looma Docs works as a regular word processor.",
      },
    ],
  },
  cta: {
    eyebrow: "PER-DOCUMENT MEMORY · BUILT IN",
    title: "Try it on your next document.",
    accent: "next document",
    subtitle: "Memory comes built into Looma Docs: turn on the AI and start writing.",
    code: "MEMORY_01 / DOWNLOAD",
    ledger: [
      { label: "Platforms", value: "Windows · macOS · Linux" },
      { label: "License", value: "Open source · Apache 2.0" },
      { label: "Memory", value: "Built in · on your machine" },
    ],
    primary: "Download Looma Docs",
    secondary: "See all features",
  },
};
