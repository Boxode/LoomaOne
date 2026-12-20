import type { AppPageData, AppPageSlug } from "./apps";
import { DOCS_VERSION, LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const APP_PAGES_EN: Record<AppPageSlug, AppPageData> = {
  docs: {
    slug: "docs",
    name: "Looma Docs",
    shortTag: ".docx · Rust + Tauri v2",
    aura: "docs",
    accentHex: "#22D3EE",
    secondaryHex: "#2F6BFF",
    paperAccentHex: "#0369A1",
    seoTitle: "Looma Docs — Native Rust Word Processor with Local AI & MCP",
    seoDescription:
      "High-performance word processor built with Rust + Tauri v2 featuring a native OpenXML .docx engine, 11-tab ribbon, built-in local AI, MCP, and BYOK.",
    telemetryTag: "MODULE 01 · RUST ENGINE · .DOCX + LOCAL AI + MCP",
    eyebrow: "LOOMA DOCS · NATIVE RUST WORD PROCESSOR",
    headline: "True .docx fidelity. Local AI and MCP on your desktop.",
    headlineAccent: "Local AI and MCP",
    subheadline:
      "Built on Rust and Tauri v2 with our own OpenXML layout engine, system TrueType metrics, full 11-tab ribbon, offline local AI, and direct MCP server support.",
    metaLine: `v${DOCS_VERSION} available · Rust + Tauri v2 (zero Electron) · Native .docx, PDF, Local AI & BYOK`,
    primaryCta: { label: "Weave a document free", href: "/#hero" },
    secondaryCta: { label: "Download Looma One", href: "/apps/desktop" },
    formats: ["Native .docx", ".pdf", "MCP (HTTP/stdio)", "Local AI", "BYOK"],
    workbench: {
      kind: "docs",
      fileName: "Meeting_notes.docx",
      badge: "Preview",
      ui: {
        tablistLabel: "Looma Docs features",
        play: "Play",
        pause: "Pause",
        status: {
          typing: "Typing…",
          suggestion: "AI suggestion",
          accepted: "Suggestion accepted",
          checking: "Checking spelling",
          correcting: "Suggested fix",
          fixed: "Word corrected",
          gallery: "Template gallery",
          opened: "Template opened",
        },
      },
      copilot: {
        label: "AI suggestions",
        summary: "You type and the AI suggests how to finish the sentence.",
        caption: "You start the sentence. The AI suggests the rest.",
        footnote:
          "With your own API key or a local model (Windows only). Turn it off whenever you want.",
        first: {
          typed: "Tomorrow's meeting will focus on",
          suggestion: " reviewing the project's progress and defining the next steps.",
        },
        second: {
          typed: "Before we start, each team",
          suggestion: " will share a short summary of its progress.",
        },
        keys: { accept: "Accept", word: "Word by word", dismiss: "Dismiss" },
      },
      spell: {
        label: "Spelling",
        summary: "Catches mistakes in English and Spanish and suggests the fix.",
        caption: "Right-click the word and pick the correction.",
        footnote: "English and Spanish dictionaries, plus your personal dictionary.",
        before: "We will also review the budget and the ",
        wrong: "shedule",
        fix: "schedule",
        alternative: "schedules",
        after: " for the quarter.",
        menuHeader: "Spelling & grammar",
        addToDictionary: "+ Add to dictionary",
        ignore: "Ignore word",
      },
      templates: {
        label: "Templates",
        summary: "Reports, letters, proposals, résumés and more.",
        caption: "Start from 15 templates.",
        footnote: "Corporate, academic, personal, technology and management.",
        galleryTitle: "More templates",
        countLabel: "15 templates",
        useLabel: "Use template",
        items: [
          { title: "Executive Report", category: "Corporate", accent: "#0B2545" },
          { title: "Business Proposal", category: "Corporate", accent: "#0F766E" },
          { title: "Letterhead Letter", category: "Corporate", accent: "#1D4ED8" },
          { title: "Project Plan", category: "Management", accent: "#6D28D9" },
          { title: "Thesis / APA 7 Paper", category: "Academic", accent: "#7C2D12" },
          { title: "Résumé / CV", category: "Personal", accent: "#0F172A" },
        ],
        pickIndex: 1,
        preview: {
          kicker: "BUSINESS PROPOSAL",
          title: "[Proposal name]",
          subtitle: "Prepared for [Client]",
          bannerHex: "#134E4A",
          kickerHex: "#5EEAD4",
          sections: ["Scope", "Deliverables", "Timeline", "Investment"],
        },
      },
    },
    featuresSection: {
      eyebrow: "WHAT'S INSIDE",
      title: "Native Rust engineering built for serious writing—zero black boxes.",
      subtitle:
        "Every layer—from the OpenXML parser to spellcheck, local AI, and MCP servers—runs directly on your machine.",
      items: [
        {
          id: "rust-docx-engine",
          icon: "formats",
          eyebrow: "01 · RUST OPENXML ENGINE",
          title: "2D layout and 1:1 .docx fidelity",
          description:
            "Custom Rust pipeline (roxmltree + ttf-parser) reading styles, themes, tables, vector drawings, and true system font metrics.",
        },
        {
          id: "local-ai-byok",
          icon: "diff",
          eyebrow: "02 · LOCAL AI + BYOK",
          title: "Built-in offline AI or your own API keys",
          description:
            "Auto-detects RAM and CPU cores to run local models on 127.0.0.1 with zero uploads, or plug in Gemini, Claude, OpenAI, and Grok.",
        },
        {
          id: "mcp-and-memory",
          icon: "memory",
          eyebrow: "03 · MCP PROTOCOL + MEMORY",
          title: "MCP servers and per-document memory",
          description:
            "Connect external tools over MCP (HTTP or stdio) to power inline suggestions while each file keeps persistent memory.",
        },
        {
          id: "full-ribbon-backstage",
          icon: "design",
          eyebrow: "04 · FULL OFFICE WORKSPACE",
          title: "11-tab Ribbon, Backstage & ink",
          description:
            "Home, Insert, Design, Layout, References, Review, View, interactive ruler, navigation outline, and ink annotation canvas.",
        },
        {
          id: "native-rust-tools",
          icon: "collab",
          eyebrow: "05 · NATIVE SPEED",
          title: "Rust spellcheck, word count & print",
          description:
            "Ultrafast word analytics, personal dictionary, native OS file dialogs (rfd), system printer discovery, and auto-save recovery.",
        },
        {
          id: "offline-vault",
          icon: "offline",
          eyebrow: "06 · PRIVACY & TAURI V2",
          title: "Lightweight, auditable, 100% offline",
          description:
            "Zero Electron bloat: native binary compiled with Tauri v2 for private local work and clean .docx and .pdf exports.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "RUST + TAURI V2 ARCHITECTURE",
      title: "Native Rust backend + React 19 & Canvas Editor frontend.",
      description:
        "Looma Docs strictly separates its native Rust engine (OpenXML, TrueType fonts, paginated layout, Local AI, and MCP) from the React 19 + Zustand visual layer.",
      specs: [
        { label: "Desktop engine", value: "Rust + Tauri v2 (zero Electron)" },
        { label: ".docx pipeline", value: "OpenXML → TrueType → Native 2D Layout" },
        { label: "Artificial Intelligence", value: "Local AI (127.0.0.1) · MCP · BYOK" },
        { label: "Formats & license", value: ".docx · .pdf · $0 Open Source" },
      ],
      memoryLinkLabel: "Explore Shared AI Memory",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "TRY IT TODAY",
      title: "Start writing in seconds, no account required.",
      subtitle:
        "Try the full web preview right in your browser or install Looma One to work completely offline.",
      webLabel: "Open in browser",
      webHref: "/#hero",
      desktopLabel: "View Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Open source · No credit card · Zero ads or intrusive telemetry",
    },
    familyCardSummary:
      "Native Rust + Tauri v2 word processor with 1:1 .docx engine, offline local AI, and MCP.",
  },

  sheets: {
    slug: "sheets",
    name: "Looma Sheets",
    shortTag: ".lsht · .xlsx",
    aura: "sheets",
    accentHex: "#10B981",
    secondaryHex: "#A3E635",
    paperAccentHex: "#047857",
    seoTitle: "Looma Sheets — Spreadsheets with Natural-Language Formulas",
    seoDescription:
      "Turn plain-English questions into auditable formulas, clean tables, and charts synced automatically with your docs and decks.",
    telemetryTag: "MODULE 02 · SPREADSHEETS & NATURAL LANGUAGE",
    eyebrow: "LOOMA SHEETS · AI-LINKED DATA",
    headline: "Ask in plain language. Get auditable formulas.",
    headlineAccent: "auditable formulas.",
    subheadline:
      "Describe the calculation you need and inspect the exact formula before applying it. Every range stays live-linked to Docs and Slides.",
    metaLine: "Open .lsht format · Native .xlsx & .csv import/export · Zero black-box numbers",
    primaryCta: { label: "Try Sheets free", href: "/#hero" },
    secondaryCta: { label: "Download Looma One", href: "/apps/desktop" },
    formats: [".lsht", ".xlsx", ".csv", ".pdf"],
    workbench: {
      kind: "sheets",
      fileName: "Initial_Budget.lsht",
      linkedDeck: "Linked to Bruma_Pitch.lsld · Slide 02",
      scenarios: [
        {
          id: "margin",
          prompt: "Calculate Q1 net margin by product line",
          formula: '=SUMIF(B2:B5, ">0", C2:C5) / SUM(B2:B5)',
          summaryLabel: "Q1 Net Margin · Synced to Slide 02",
          summaryValue: "31.4%",
          rows: [
            { label: "Espresso Bar", q1: "$84,000", delta: "+24%" },
            { label: "House Pastry", q1: "$38,400", delta: "+18%" },
            { label: "250g Retail Bags", q1: "$25,800", delta: "+41%" },
          ],
          bars: [42, 64, 78, 92],
        },
        {
          id: "subscription",
          prompt: "Simulate +20% on weekly bean subscription",
          formula: "=SUM(B2:B4) * 1.20 - E2",
          summaryLabel: "Projected Recurring Revenue · Q2",
          summaryValue: "$177,840",
          rows: [
            { label: "Active Subscribers", q1: "148", delta: "+20%" },
            { label: "Avg Monthly Ticket", q1: "$1,201", delta: "+12%" },
            { label: "Net Retention", q1: "94.2%", delta: "+4.1%" },
          ],
          bars: [50, 72, 86, 98],
        },
        {
          id: "breakeven",
          prompt: "Find exact daily break-even ticket count",
          formula: "=ROUNDUP(FixedCosts / (AvgTicket - UnitCost), 0)",
          summaryLabel: "Minimum Daily Volume",
          summaryValue: "68 tickets / day",
          rows: [
            { label: "Monthly Fixed Costs", q1: "$67,500", delta: "0%" },
            { label: "Contribution Margin", q1: "$33.10", delta: "+6%" },
            { label: "Safety Cushion", q1: "+27 tickets", delta: "+39%" },
          ],
          bars: [36, 58, 70, 84],
        },
      ],
    },
    featuresSection: {
      eyebrow: "WHAT'S INSIDE",
      title: "Fast spreadsheets without fighting nested syntax.",
      subtitle:
        "Every AI suggestion writes a standard auditable formula you can inspect cell by cell.",
      items: [
        {
          id: "nl-formulas",
          icon: "formula",
          eyebrow: "01 · NATURAL LANGUAGE",
          title: "Plain-English to auditable formulas",
          description:
            "Ask for cohort margins, variance, or lookups and inspect the exact formula before committing it to your grid.",
        },
        {
          id: "live-ranges",
          icon: "memory",
          eyebrow: "02 · SHARED MEMORY",
          title: "Live ranges linked to Docs & Slides",
          description:
            "Publish any range to your executive report or investor deck—every number updates automatically when you edit a cell.",
        },
        {
          id: "xlsx-compat",
          icon: "formats",
          eyebrow: "03 · COMPATIBILITY",
          title: "Clean .xlsx and .csv import/export",
          description:
            "Open existing spreadsheets without breaking formulas, and export clean workbooks ready for finance or clients.",
        },
        {
          id: "instant-charts",
          icon: "design",
          eyebrow: "04 · VISUALIZATION",
          title: "Editorial-grade live charts",
          description:
            "Generate crisp charts that inherit your presentation palette and stay bound to live cells.",
        },
        {
          id: "live-collab",
          icon: "collab",
          eyebrow: "05 · MULTIPLAYER",
          title: "Named cell cursors in real time",
          description:
            "Work across finance and operations simultaneously with live cell presence and deterministic conflict handling.",
        },
        {
          id: "offline-calc",
          icon: "offline",
          eyebrow: "06 · LOCAL-FIRST",
          title: "Full offline recalculation",
          description:
            "Recalculate complex sheets locally on Looma One with zero internet dependency.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "OPEN ARCHITECTURE",
      title: "One calculation truth feeding every deliverable.",
      description:
        "Looma Sheets publishes typed ranges to Shared AI Memory so Docs narratives and Slides charts never drift out of sync.",
      specs: [
        { label: "Native format", value: ".lsht (open structured schema)" },
        { label: "Interchange", value: ".xlsx · .csv · .pdf" },
        { label: "Formula audit", value: "100% transparent syntax" },
        { label: "License", value: "$0 forever · Open Source" },
      ],
      memoryLinkLabel: "Explore Shared AI Memory",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "TRY IT TODAY",
      title: "Model numbers in seconds without formula friction.",
      subtitle: "Launch on the web or prepare Looma One for local offline workbooks.",
      webLabel: "Open in browser",
      webHref: "/#hero",
      desktopLabel: "View Looma One",
      desktopHref: "/apps/desktop",
      licenseNote: "Open source · Zero ads · Unlimited standard formulas",
    },
    familyCardSummary:
      "Natural-language auditable formulas and live ranges synced straight to Docs and Slides.",
  },

  slides: {
    slug: "slides",
    name: "Looma Slides",
    shortTag: ".lsld · .pptx",
    aura: "slides",
    accentHex: "#F97316",
    secondaryHex: "#FB923C",
    paperAccentHex: "#C2410C",
    seoTitle: "Looma Slides — Presentations Connected to Docs & Live Data",
    seoDescription:
      "Build consistent, brand-locked decks directly from Looma Docs and Looma Sheets with live metrics and clean .pptx/.pdf export.",
    telemetryTag: "MODULE 03 · PRESENTATIONS & LIVE DECKS",
    eyebrow: "LOOMA SLIDES · LIVE DATA DECKS",
    headline: "Presentations woven directly from your docs and numbers.",
    headlineAccent: "docs and numbers.",
    subheadline:
      "Stop taking static screenshots of spreadsheets. Every slide inherits your brand tokens and updates automatically when underlying data changes.",
    metaLine: "Open .lsld format · Clean .pptx & .pdf export · Brand-consistent themes",
    primaryCta: { label: "Weave a deck free", href: "/#hero" },
    secondaryCta: { label: "Download Looma One", href: "/apps/desktop" },
    formats: [".lsld", ".pptx", ".pdf", "16:9 Live"],
    workbench: {
      kind: "slides",
      fileName: "Bruma_Pitch.lsld",
      sourceDoc: "Opening_Manifesto.ldoc",
      sourceSheet: "Initial_Budget.lsht · B2:C5",
      slides: [
        {
          index: "01",
          tag: "EXECUTIVE THESIS",
          title: "Bruma Coffee · Downtown Launch",
          subtitle:
            "Specialty roastery and neighborhood flagship designed for 95 daily tickets and recurring bean subscriptions.",
          metricLabel: "MONTH 1 TARGET",
          metricValue: "$148,200",
        },
        {
          index: "02",
          tag: "LIVE FINANCIALS",
          title: "Unit Economics & 31.4% Net Margin",
          subtitle:
            "Live range bound to Initial_Budget.lsht—any cost adjustment refreshes this slide automatically.",
          metricLabel: "BREAK-EVEN",
          metricValue: "68 tickets / day",
        },
        {
          index: "03",
          tag: "EXECUTION ROADMAP",
          title: "6-Week Opening Timeline",
          subtitle:
            "Bar installation completed in Week 2, soft launch in Week 4, and full subscription rollout in Week 6.",
          metricLabel: "CAPEX READY",
          metricValue: "$84,000",
        },
      ],
    },
    featuresSection: {
      eyebrow: "WHAT'S INSIDE",
      title: "Decks that stay accurate until the second you present.",
      subtitle:
        "Switch themes in one click without breaking typography, grids, or linked data charts.",
      items: [
        {
          id: "live-deck-sync",
          icon: "memory",
          eyebrow: "01 · ZERO SCREENSHOTS",
          title: "Metrics synced live from Sheets",
          description:
            "Update a cell in Looma Sheets and watch your KPI callouts and charts refresh across your deck instantly.",
        },
        {
          id: "doc-narrative",
          icon: "design",
          eyebrow: "02 · FROM DOC TO DECK",
          title: "Weave slides from Looma Docs",
          description:
            "Turn structured briefs or executive memos into clean 16:9 slides while preserving your exact hierarchy.",
        },
        {
          id: "instant-themes",
          icon: "design",
          eyebrow: "03 · BRAND TOKENS",
          title: "Switch palettes without reflow bugs",
          description:
            "Toggle between Obsidian, Starlight, and Editorial themes with automatic contrast and typographic scale.",
        },
        {
          id: "pptx-export",
          icon: "formats",
          eyebrow: "04 · COMPATIBILITY",
          title: "Clean .pptx and PDF export",
          description:
            "Share decks with external stakeholders in standard PowerPoint or high-resolution archival PDF.",
        },
        {
          id: "studio-media",
          icon: "diff",
          eyebrow: "05 · LOOMA STUDIO",
          title: "AI visuals and video built in",
          description:
            "Drop 4K renders or animated sequences from Looma Studio directly onto any slide canvas.",
        },
        {
          id: "offline-present",
          icon: "offline",
          eyebrow: "06 · RELIABLE STAGE",
          title: "Present 100% offline",
          description:
            "Run smooth presentations from Looma One even in boardrooms or venues with zero Wi-Fi.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "OPEN ARCHITECTURE",
      title: "Your presentation layer, bound to live project truth.",
      description:
        "Looma Slides consumes structured blocks from Docs and typed ranges from Sheets so every deck stays current.",
      specs: [
        { label: "Native format", value: ".lsld (open declarative deck)" },
        { label: "Interchange", value: ".pptx · .pdf" },
        { label: "Live binding", value: "Docs + Sheets Shared Memory" },
        { label: "License", value: "$0 forever · Open Source" },
      ],
      memoryLinkLabel: "Explore Shared AI Memory",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "TRY IT TODAY",
      title: "Build executive decks in minutes, not hours.",
      subtitle: "Start directly in your browser or pair with Looma One for offline presenting.",
      webLabel: "Open in browser",
      webHref: "/#hero",
      desktopLabel: "View Looma One",
      desktopHref: "/apps/desktop",
      licenseNote: "Open source · Zero watermarks · Clean .pptx export",
    },
    familyCardSummary:
      "Brand-locked presentations woven from Docs and bound to live numbers from Sheets.",
  },

  pdf: {
    slug: "pdf",
    name: "Looma PDF",
    shortTag: ".pdf · PDF/A · OCR",
    aura: "slides",
    accentHex: "#FB7185",
    secondaryHex: "#E11D48",
    paperAccentHex: "#BE123C",
    seoTitle: "Looma PDF — Native PDF Editing, Signatures, Redaction & Offline OCR",
    seoDescription:
      "Edit native PDF text, permanently redact sensitive fields, sign with verifiable SHA seals, and run offline OCR without subscriptions.",
    telemetryTag: "MODULE 04 · PDF ENGINE · LOCAL-FIRST",
    eyebrow: "LOOMA PDF · EDIT, SIGN & REDACT",
    headline: "Edit, redact, and sign PDFs without paying subscriptions.",
    headlineAccent: "without paying subscriptions.",
    subheadline:
      "Process legal contracts and sensitive files locally on your device—zero third-party cloud uploads, permanent redaction, and cryptographic SHA seals.",
    metaLine: "PDF 1.7 / 2.0 & PDF/A-2B · Permanent redaction · Zero watermarks or page limits",
    primaryCta: { label: "Try PDF tools free", href: "/#hero" },
    secondaryCta: { label: "Download Looma One", href: "/apps/desktop" },
    formats: ["PDF 1.7 / 2.0", "PDF/A-2B", "Offline OCR", "SHA-256 Seal"],
    workbench: {
      kind: "pdf",
      fileName: "Commercial_Lease_v4.pdf",
      pageCount: 4,
      signerName: "M. VALDEZ · LEGAL DIRECTOR",
      sealHash: "SHA-256 · 8F4A...C91E · PDF/A-2B",
      originalClause:
        "Clause 12. The tenant agrees to deliver a 60-day written notice prior to any renewal adjustment.",
      editedClause:
        "Clause 12. Either party may deliver a 30-day written notice prior to renewal with capped CPI adjustment (max 4%).",
      sensitiveFieldLabel: "Tax ID / Account",
      sensitiveFieldValue: "MX-RFC-BRM260419-8K2",
    },
    featuresSection: {
      eyebrow: "WHAT'S INSIDE",
      title: "Real PDF tooling with zero paywalls or cloud uploads.",
      subtitle:
        "Edit clauses without breaking layout, scrub metadata permanently, and sign with verifiable seals.",
      items: [
        {
          id: "native-edit",
          icon: "diff",
          eyebrow: "01 · NATIVE TEXT EDIT",
          title: "Edit PDF text without breaking layout",
          description:
            "Modify clauses, dates, and amounts directly inside the PDF stream while preserving fonts and margins.",
        },
        {
          id: "true-redaction",
          icon: "privacy",
          eyebrow: "02 · TRUE REDACTION",
          title: "Permanent sensitive data scrubbing",
          description:
            "Redaction strips the underlying characters from the PDF object tree—never just a black rectangle on top.",
        },
        {
          id: "sha-sign",
          icon: "formats",
          eyebrow: "03 · VERIFIABLE SIGNATURES",
          title: "Handwritten signature & SHA seal",
          description:
            "Apply clean vector signatures with verifiable SHA-256 integrity hashes and PDF/A archival export.",
        },
        {
          id: "offline-ocr",
          icon: "offline",
          eyebrow: "04 · LOCAL OCR",
          title: "Searchable scans 100% offline",
          description:
            "Convert scanned contracts into selectable, searchable text locally without uploading sensitive pages.",
        },
        {
          id: "merge-split",
          icon: "design",
          eyebrow: "05 · PAGE CONTROL",
          title: "Merge, split, and reorder pages",
          description:
            "Assemble full legal packets from Docs, Sheets, and scanned annexes in seconds.",
        },
        {
          id: "zero-watermark",
          icon: "native",
          eyebrow: "06 · ZERO LOCK-IN",
          title: "No watermarks, no page caps",
          description:
            "Process 1-page receipts or 400-page dossiers completely free and open source.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "LOCAL-FIRST PDF ENGINE",
      title: "Confidential documents never leave your machine.",
      description:
        "Built for legal, finance, and operations teams that refuse to upload sensitive PDFs to random online converters.",
      specs: [
        { label: "Standard support", value: "PDF 1.7 / 2.0 · PDF/A archival" },
        { label: "Security", value: "Permanent redaction + AES-256" },
        { label: "Processing", value: "Local-first on web & Desktop" },
        { label: "License", value: "$0 forever · No subscription" },
      ],
      memoryLinkLabel: "View file compatibility",
      memoryLinkHref: "/#compatibility",
    },
    launchSection: {
      eyebrow: "USE IT TODAY",
      title: "Sign and edit PDFs in seconds with zero subscriptions.",
      subtitle:
        "Open files in your browser or install Looma One to handle confidential packets 100% offline.",
      webLabel: "Open in browser",
      webHref: "/#hero",
      desktopLabel: "View Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Zero watermarks · Unlimited pages · Open source",
    },
    familyCardSummary:
      "Edit native PDF text, sign with SHA seals, run offline OCR, and permanently redact sensitive data.",
  },

  desktop: {
    slug: "desktop",
    name: "Looma One",
    shortTag: "Rust + Tauri v2 · Win / macOS",
    aura: "star",
    accentHex: "#FFF4E0",
    secondaryHex: "#22D3EE",
    paperAccentHex: "#B45309",
    seoTitle: "Looma One — The Full Suite Offline (Rust + Tauri v2)",
    seoDescription:
      "Install Looma One on Windows and macOS to open local files, run built-in Local AI & MCP, and work 100% offline with zero Electron overhead.",
    telemetryTag: "MODULE 05 · RUST + TAURI V2 · LOCAL-FIRST",
    eyebrow: "Looma One · NATIVE OFFLINE SUITE",
    headline: "The entire suite on your machine. Zero cloud dependency.",
    headlineAccent: "cloud dependency.",
    subheadline:
      "A lightweight native installer powered by Rust and Tauri v2 (zero Electron) uniting Looma One, Looma Docs, Looma Sheets, Looma Slides, and Looma PDF with Local AI and MCP directly on your local drive.",
    metaLine: "Windows 10/11 (x64) & macOS · Verifiable installer · Local-first Rust architecture",
    primaryCta: { label: "Try on web while downloading", href: "/#hero" },
    secondaryCta: { label: "View file compatibility", href: "/#compatibility" },
    formats: ["Win 10/11 x64", "macOS Universal", "100% Offline", "Local AI + MCP"],
    workbench: {
      kind: "desktop",
      installerName: `Looma-One-Setup-${LAUNCHER_VERSION}.msi`,
      systemSpecs: "Rust + Tauri v2 · Encrypted local disk · Deterministic sync queue",
      localTasks: [
        {
          id: "t1",
          app: "docs",
          fileName: "Vendor_Contract.docx",
          changeLabel: "Section 3 edited via native Rust .docx engine",
        },
        {
          id: "t2",
          app: "sheets",
          fileName: "Q1_Costs.lsht",
          changeLabel: "14 cells recalculated offline",
        },
        {
          id: "t3",
          app: "slides",
          fileName: "Board_Deck.lsld",
          changeLabel: "Slide 02 refreshed with local data",
        },
      ],
    },
    featuresSection: {
      eyebrow: "WHAT'S INSIDE",
      title: "Native desktop speed without giving up seamless sync.",
      subtitle:
        "Built for teams working with confidential local files or requiring 100% reliability without Wi-Fi.",
      items: [
        {
          id: "true-offline",
          icon: "offline",
          eyebrow: "01 · LOCAL-FIRST",
          title: "Full editing with zero internet",
          description:
            "Write in Docs, recalculate formulas in Sheets, and present decks even in airplane mode.",
        },
        {
          id: "ordered-sync",
          icon: "sync",
          eyebrow: "02 · SAFE RECONNECT",
          title: "Deterministic sync queue",
          description:
            "Every offline edit queues in strict timestamp order and reconciles cleanly when you reconnect.",
        },
        {
          id: "local-files",
          icon: "native",
          eyebrow: "03 · YOUR LOCAL DRIVE",
          title: "Open local folders directly",
          description:
            "Work straight on local .docx, .xlsx, .pptx, .csv, or native Looma files using native OS dialogs.",
        },
        {
          id: "all-three-apps",
          icon: "memory",
          eyebrow: "04 · LOCAL AI + MCP",
          title: "Integrated Local AI & MCP servers",
          description:
            "Run local models tuned to your RAM/CPU on 127.0.0.1 or connect MCP tools and your own API keys.",
        },
        {
          id: "privacy-win",
          icon: "privacy",
          eyebrow: "05 · PRIVACY",
          title: "Zero ads or hidden telemetry",
          description:
            "Your private files never train external models and never leave your machine in local mode.",
        },
        {
          id: "open-audit",
          icon: "formats",
          eyebrow: "06 · OPEN SOURCE",
          title: "Transparent, auditable installer",
          description:
            "Built on verifiable open-source Rust + Tauri v2 code. Free forever for personal and professional use.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "DESKTOP SPECIFICATIONS",
      title: "Compiled with Rust + Tauri v2 for instant startup.",
      description:
        "No heavy Electron processes: Looma One pairs the OS WebView with a native Rust backend for local files, system fonts, printers, and offline AI.",
      specs: [
        { label: "Native architecture", value: "Rust + Tauri v2 (Win64 & macOS)" },
        { label: "Suite apps", value: "Looma One · Docs · Sheets · Slides · PDF" },
        { label: "AI & extensibility", value: "Offline Local AI · MCP · BYOK" },
        { label: "License", value: "$0 forever · Open Source" },
      ],
      memoryLinkLabel: "View desktop section on home",
      memoryLinkHref: "/#desktop",
    },
    launchSection: {
      eyebrow: "READY FOR DESKTOP & WEB",
      title: "Start on the web today or install Looma One.",
      subtitle:
        "Download the native installer for Windows or macOS, or explore the interactive suite in your browser right now.",
      webLabel: "Try suite on web",
      webHref: "/#hero",
      desktopLabel: "View compatibility & formats",
      desktopHref: "/#compatibility",
      licenseNote: "Verifiable open build · Web & Desktop 100% synchronized",
    },
    familyCardSummary:
      "Native Rust + Tauri v2 desktop app with full offline support, Local AI, and MCP.",
  },
};
