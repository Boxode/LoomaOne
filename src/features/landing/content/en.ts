import type { SiteContent } from "./types";

export const enContent: SiteContent = {
  locale: "en",
  meta: {
    title: "Looma One — One AI. All your work.",
    description:
      "Looma One brings together Looma Docs, Looma Sheets, and Looma Slides around one shared AI and one shared context on the web and Windows.",
    domainPlaceholder: "[DOMINIO]",
    versionPlaceholder: "[vX.Y.Z]",
  },
  skipToContent: "Skip to main content",
  brand: {
    suiteName: "Looma One",
    tagline: "One AI. All your work.",
    apps: {
      docs: "Looma Docs",
      sheets: "Looma Sheets",
      slides: "Looma Slides",
    },
  },
  nav: {
    homeLabel: "Home",
    apps: {
      label: "Looma Apps",
      statusTag: "LOOMA ORBITAL SUITE",
      items: [
        {
          id: "docs",
          label: "Looma Docs",
          meta: ".ldoc · .docx",
          description: "AI-assisted writing with live inline diff review.",
          href: "/apps/docs",
          accent: "docs",
        },
        {
          id: "sheets",
          label: "Looma Sheets",
          meta: ".lsht · .xlsx",
          description: "Natural-language formulas and live linked ranges.",
          href: "/apps/sheets",
          accent: "sheets",
        },
        {
          id: "slides",
          label: "Looma Slides",
          meta: ".lsld · .pptx",
          description: "Decks connected directly to your docs and numbers.",
          href: "/apps/slides",
          accent: "slides",
        },
        {
          id: "pdf",
          label: "Looma PDF",
          meta: ".pdf · PDF/A · OCR",
          description: "Native PDF editing, verifiable signatures, OCR, and redaction.",
          href: "/apps/pdf",
          accent: "slides",
        },
        {
          id: "desktop",
          label: "Looma Desktop",
          meta: "Windows .msi",
          description: "Native desktop application built for full offline work.",
          href: "/apps/desktop",
          badge: "Offline",
          accent: "star",
        },
        {
          id: "memory",
          label: "Shared AI Memory",
          meta: "Single Core",
          description: "One intelligence keeping Docs, Sheets, and Slides synced.",
          href: "/#contexto",
          accent: "star",
        },
      ],
      footerNote: "Web and Windows synchronized in real time.",
    },
    resources: {
      label: "Resources",
      statusTag: "LIBRARY & BRAND",
      items: [
        {
          id: "news",
          label: "News",
          description: "Product releases, model updates, and ecosystem milestones.",
          meta: "Ecosystem",
          accent: "star",
        },
        {
          id: "faq",
          label: "FAQ",
          description: "Privacy, AI credits, file compatibility, and offline usage.",
          href: "/faq",
          accent: "docs",
        },
        {
          id: "press-kit",
          label: "Press Kit & Style Guide",
          description: "Official logos, cosmic palette, and typography tokens.",
          meta: "Identity",
          accent: "slides",
        },
        {
          id: "tutorials",
          label: "Tutorials",
          description: "Practical walkthroughs to weave Docs, Sheets, and Slides.",
          href: "/#contexto",
          badge: "Guides",
          accent: "sheets",
        },
      ],
      footerNote: "Visual system: Instrument Serif · Geist · JetBrains Mono.",
    },
    support: {
      label: "Support",
      statusTag: "SYSTEM OPERATIONAL · WEB & WINDOWS",
      items: [
        {
          id: "help-center",
          label: "Help Center",
          description: "Direct answers before getting started",
          href: "/faq",
          accent: "docs",
        },
        {
          id: "compatibility",
          label: "File Compatibility",
          description: "Open .docx, .xlsx, .pptx, .pdf, and .csv import & export",
          href: "/#compatibilidad",
          accent: "sheets",
        },
        {
          id: "priority-support",
          label: "Team Support",
          description: "Priority assistance and centralized workspace admin",
          href: "/pricing",
          accent: "star",
        },
      ],
    },
    pricingLabel: "Pricing",
    pricingHref: "/pricing",
    items: [
      { label: "Docs", href: "/apps/docs", accent: "docs" },
      { label: "Sheets", href: "/apps/sheets", accent: "sheets" },
      { label: "Slides", href: "/apps/slides", accent: "slides" },
      { label: "Desktop", href: "/apps/desktop" },
      { label: "Pricing", href: "/pricing" },
    ],
    studio: {
      label: "Studio",
      statusTag: "LOOMA STUDIO · AI VIDEO & IMAGE",
      headline: "AI video and visual studio.",
      description:
        "Creative environment for generating studio-grade video sequences and imagery integrated directly into your documents and decks.",
      subscriptionNote:
        "Powered by frontier video and image generation models via dedicated subscription.",
      tracks: [
        {
          id: "video",
          title: "AI Video",
          detail: "Motion clips and visual scenes from prompt or script.",
          specs: "00:00 — 00:08 · 24 FPS",
          capabilities: ["Camera direction", "Scenes from Docs", "Direct to Slides"],
        },
        {
          id: "image",
          title: "AI Image",
          detail: "Art direction, photoreal renders, and brand visuals.",
          specs: "RAW · 4K · ASPECT 16:9",
          capabilities: ["Brand consistency", "Prompt layer edits", "Live doc insert"],
        },
      ],
    },
    primaryCta: "Try for free",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
    mobileMenuTitle: "Looma One Navigation",
  },
  hero: {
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
      repoUrl: "https://github.com/boxode/looma-one",
      cloneCommand: "git clone https://github.com/boxode/looma-one.git",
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
    secondaryCtaMeta: "[vX.Y.Z] · offline .msi",
    tierLabels: {
      high: "3D OPTICS HIGH",
      medium: "3D OPTICS MEDIUM",
      low: "LIGHTWEIGHT MODE",
    },
    reducedMotionNote: "Static view active due to reduced-motion preference.",
  },
  journey: {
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
  },
  sharedContext: {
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
  },
  collaboration: {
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
  },
  desktop: {
    telemetry: "T+00:48 · WINDOWS DESKTOP",
    heading: "Works offline. Lives on your Windows.",
    subheadline:
      "Built with Rust and Tauri v2 (zero Electron) to open local files, system fonts, and offline AI with instant startup.",
    capsuleStatus: "CAPSULE DOCKED · LOCAL MODE READY",
    windowTitle: "Looma One Desktop — Local_Project.looma",
    windowBadge: "OFFLINE · AUTO-SYNC",
    features: [
      {
        title: "Opens local files immediately",
        detail: "Work directly on folders on your drive without uploading first.",
      },
      {
        title: "Zero interruptions offline",
        detail: "Draft documents, recalculate formulas, and refine decks anywhere.",
      },
      {
        title: "Syncs cleanly when back online",
        detail: "Local edits reconcile automatically in order once reconnected.",
      },
      {
        title: "Integrated local AI + MCP & BYOK",
        detail:
          "Run local models tuned to your RAM/CPU or connect MCP servers and your own API keys.",
      },
    ],
    ctaLabel: "Download Looma One",
    versionTag: "v1.0.0",
    requirementsNote: "Windows 10 / 11 (64-bit) · .exe & .msi installers · 8 GB RAM recommended",
    downloadHub: {
      defaultBadge: "RECOMMENDED INSTALLER · SUITE MANAGER",
      defaultNote:
        "Opens a dedicated window to download, update, and manage every Looma app from one place.",
      platformLabels: {
        win: "Windows (.exe / .msi)",
        mac: "macOS (.dmg)",
      },
      installerBadges: {
        exe: "Standard (.exe)",
        msi: "Enterprise (.msi)",
        dmg: "Universal (.dmg)",
      },
      individualToggleShow: "Prefer to download apps individually?",
      individualToggleHide: "Hide individual installers",
      individualSubtitle:
        "Standalone per-app installers ready to download without installing the suite manager.",
      directDownloadLabel: "Download",
      openInHubLabel: "Open in Looma One",
      comingSoonLabel: "Coming soon",
      shaLabel: "SHA-256",
      copyShaLabel: "Copy",
      copiedShaLabel: "Copied",
      cdnEndpointLabel: "CDN",
    },
  },
  compatibility: {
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
  },
  pricing: {
    telemetry: "T+01:04 · PLANS & AI CREDITS",
    heading: "Start free. Expand when your team needs it.",
    subheadline:
      "Open-source core suite free forever. Add shared cloud credits for Looma Studio (image, video, and photo editing) or bring your own API keys.",
    billingMonthly: "Monthly",
    billingAnnual: "Annual (-20%)",
    annualHint: "Annual billing",
    creditsExplainer:
      "Manual editing and offline Windows work are unlimited ($0). Credits apply only to cloud AI generation (image, video, editing, and copilot) with automatic refund if a render fails.",
    tiers: [
      {
        id: "gratis",
        name: "Free",
        description: "For students, personal notes, and getting started on web or Windows.",
        monthlyLabel: "$0",
        annualLabel: "$0",
        creditsNote: "100 starter credits · Core suite free forever",
        features: [
          "Unlimited Looma Docs, Looma Sheets, and Looma Slides",
          "Windows desktop app (.msi) offline + BYOK keys",
          "Import & export .docx, .xlsx, .pptx, .pdf, and .csv",
        ],
        ctaLabel: "Try free on the web",
      },
      {
        id: "pro",
        name: "Pro",
        badge: "MOST POPULAR",
        highlighted: true,
        description: "For creators and teams producing imagery, video, and decks daily.",
        monthlyLabel: "$35 USD",
        annualLabel: "$28 USD",
        creditsNote: "3,900 credits / mo · Studio Image + Video + Suite",
        features: [
          "~975 Nano Banana images or ~260 Pro / 130 4K renders",
          "~243s Seedance 2.0 video or ~177s Kling 3.0 Pro",
          "Continuous shared context, optional local Windows AI & GPU priority",
        ],
        ctaLabel: "Explore models & start",
      },
      {
        id: "equipo",
        name: "Studio Max",
        description: "For studios and teams scaling cinematic video and deck production.",
        monthlyLabel: "$60 USD",
        annualLabel: "$48 USD",
        creditsNote: "6,800 credits / mo · Maximum audiovisual output",
        features: [
          "~1,700 Nano Banana images or ~453 Pro / 226 4K renders",
          "~425s Seedance 2.0 video or ~309s Kling 3.0 Pro",
          "Real-time collaboration, shared brand templates & priority support",
        ],
        ctaLabel: "View plans & credit packs",
      },
    ],
  },
  faqFinalCta: {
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
      versionTag: "[vX.Y.Z]",
      rewindLabel: "Collapse star",
    },
  },
  footer: {
    telemetryStamp: "TELEMETRY // SECTOR LOOMA-01 · WEB + WIN64",
    statusText: "Shared AI Core · Ready on web & desktop",
    description:
      "An AI-native productivity suite where writing, spreadsheets, and presentations share real context.",
    columns: [
      {
        heading: "Suite",
        links: [
          { label: "Looma Docs", href: "/apps/docs" },
          { label: "Looma Sheets", href: "/apps/sheets" },
          { label: "Looma Slides", href: "/apps/slides" },
          { label: "Looma PDF", href: "/apps/pdf" },
          { label: "Looma Desktop", href: "/apps/desktop" },
        ],
      },
      {
        heading: "Platform",
        links: [
          { label: "Try free on the web", href: "/#hero" },
          { label: "Shared AI Memory", href: "/#contexto" },
          { label: "File compatibility", href: "/#compatibilidad" },
          { label: "Pricing & models", href: "/pricing" },
        ],
      },
      {
        heading: "Legal & Support",
        links: [
          { label: "FAQ", href: "/faq" },
          { label: "Privacy notice", href: "/privacy" },
          { label: "Terms of service", href: "/terms" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    legalNote: "Final legal documents will be published prior to general availability.",
    copyright: "© 2026 Looma One",
  },
};
