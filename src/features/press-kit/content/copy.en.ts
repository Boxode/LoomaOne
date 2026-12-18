import type { PressKitCopy } from "./copy.types";

export const PRESS_KIT_EN: PressKitCopy = {
  header: {
    telemetry: "BRAND_ASSETS // PRESS KIT v1.0",
    eyebrow: "01 // PRESS KIT & BRAND GUIDELINES",
    headline: "Everything you need to tell the Looma story.",
    accent: "Looma story.",
    lead: "Official logos, colour palette, typefaces and ready-to-publish descriptions, with clear rules for using them. Built for journalists, creators, partners and anyone writing about Looma One.",
    meta: [
      { label: "Version", value: "1.0 · December 2026" },
      { label: "Contents", value: "8 logos · 11 colours · 3 typefaces" },
      { label: "Formats", value: "SVG · PNG · JSON · CSS" },
    ],
    downloadAll: "Download full kit (.zip)",
    downloadAllNote: "Logos, palette, tokens and boilerplate",
    contact: "Press enquiries",
    back: "Back to Looma One",
  },
  nav: [
    { id: "about", label: "About" },
    { id: "logos", label: "Logos" },
    { id: "usage", label: "Usage" },
    { id: "color", label: "Colour" },
    { id: "type", label: "Typography" },
    { id: "voice", label: "Voice" },
    { id: "contact", label: "Contact" },
  ],
  about: {
    code: "01 // ABOUT LOOMA ONE",
    title: "Boilerplate and key facts",
    description:
      "Copy any description verbatim. Pick the length that fits your piece, and keep the product names exactly as written.",
    tabs: { short: "Short", medium: "Medium", long: "Long" },
    words: "words",
    copy: "Copy text",
    copied: "Copied",
    factsTitle: "Fast facts",
    facts: [
      { label: "Company / product", value: "Looma One" },
      { label: "Category", value: "AI-native productivity suite" },
      { label: "Tagline", value: "Docs, Sheets and Slides. One shared memory." },
      { label: "Apps", value: "Looma Docs · Looma Sheets · Looma Slides · Looma PDF" },
      { label: "Platforms", value: "Web · Windows 10/11 (64-bit)" },
      { label: "Desktop stack", value: "Rust + Tauri v2 (no Electron)" },
      { label: "File formats", value: ".docx · .xlsx · .pptx · .pdf · .csv" },
      { label: "AI options", value: "Local AI · BYOK & MCP · Looma Cloud Credits" },
      { label: "Pricing", value: "Core suite free forever · optional cloud credits" },
      { label: "Languages", value: "English · Spanish (Mexico)" },
      { label: "Website", value: "getlooma.one" },
    ],
    pillarsTitle: "Key messages",
    pillars: [
      {
        title: "One shared memory",
        detail:
          "Docs, Sheets, Slides and PDF share one living context, so a change made once appears everywhere it matters.",
      },
      {
        title: "Yours to control",
        detail:
          "Choose local AI, your own keys or managed credits. Customer content is never used to train public models.",
      },
      {
        title: "Fast, offline, open",
        detail:
          "A Rust-built desktop app that starts instantly and works offline, with open formats in and out.",
      },
    ],
  },
  logos: {
    code: "02 // LOGO LIBRARY",
    title: "Logos and product icons",
    description:
      "Every official mark in vector and raster. Preview each on the backgrounds it is designed for, then download the format you need.",
    backdrops: { void: "Void", paper: "Paper" },
    backdropLabel: "Preview background",
    download: { svg: "SVG", png: "PNG 1024", png2: "PNG 256" },
    kinds: { symbol: "Symbol", app: "Product icon" },
    licenseNote:
      "Logos may be used to refer to Looma One and its apps in editorial, review and partner contexts, following the usage rules below. Do not use them to imply endorsement.",
  },
  usage: {
    code: "03 // LOGO USAGE",
    title: "Using the marks correctly",
    description:
      "A consistent mark builds recognition. These rules keep the Looma symbol legible and unmistakably itself.",
    clearSpace: {
      title: "Clear space",
      body: "Keep a margin of at least one quarter of the mark's width on every side. Nothing, not text, edges or other logos, may enter this zone.",
      label: "¼ × width",
    },
    minSize: {
      title: "Minimum size",
      body: "Below these sizes the fine detail of the ribbons and star is lost. Use the single-colour Looma Star instead when you need to go smaller.",
      digital: "Digital",
      print: "Print",
      app: "App icons",
    },
    dosTitle: "Do",
    dos: [
      {
        id: "void",
        title: "Place on Cosmic Void",
        detail: "The full-colour marks are designed for the dark canvas (#05060A).",
      },
      {
        id: "paper",
        title: "Use the Ink star on light",
        detail: "On Archival Paper or white, switch to the single-colour Ink version.",
      },
      {
        id: "space",
        title: "Respect clear space",
        detail: "Leave a quarter of the mark's width free on all four sides.",
      },
      {
        id: "size",
        title: "Scale proportionally",
        detail: "Lock the aspect ratio. Resize from a corner, never from an edge.",
      },
    ],
    dontsTitle: "Don't",
    donts: [
      { id: "stretch", title: "Stretch or squash", detail: "Never distort the proportions." },
      { id: "rotate", title: "Rotate or tilt", detail: "The mark always sits upright." },
      { id: "recolor", title: "Recolour", detail: "Don't alter hues, gradients or opacity." },
      { id: "effects", title: "Add effects", detail: "No drop shadows, glows, bevels or blurs." },
      {
        id: "busy",
        title: "Place on busy imagery",
        detail: "Avoid photos or patterns that fight the mark.",
      },
      { id: "crop", title: "Crop or cut off", detail: "The full mark must always be visible." },
      {
        id: "contrast",
        title: "Use low contrast",
        detail: "Don't place the mark on similar-toned colours.",
      },
      {
        id: "outline",
        title: "Outline or box it",
        detail: "No strokes, frames or containers added around it.",
      },
    ],
    naming: {
      title: "Writing the name",
      body: "Looma One is two words, capitalised. Product names keep the Looma prefix and a capitalised app name.",
      correctLabel: "Correct",
      incorrectLabel: "Incorrect",
      correct: [
        "Looma One",
        "Looma Docs",
        "Looma Sheets",
        "Looma Slides",
        "Looma PDF",
        "Shared AI Memory",
      ],
      incorrect: [
        "LoomaOne",
        "Looma one",
        "LOOMA",
        "Loomadocs",
        "Looma-Sheets",
        "shared ai memory",
      ],
    },
  },
  color: {
    code: "04 // COLOUR",
    title: "A palette of emitted light",
    description:
      "Colour behaves as light emitted over a deep cosmic void. Neutrals carry the interface; Starlight and the four app signatures are the only accents.",
    groups: {
      foundation: "Foundation",
      starlight: "Signature accent",
      apps: "App signatures",
    },
    copyHint: "Click to copy HEX",
    copiedHint: "Copied",
    gradientsTitle: "App signature gradients",
    contrastTitle: "Accessible pairings",
    contrastBody:
      "Contrast ratios are calculated live against WCAG 2.2. Use only AA-passing pairs for body text.",
    contrastCols: { pair: "Pairing", ratio: "Ratio", level: "WCAG" },
    balanceTitle: "Colour balance",
    balanceBody: "Approximate proportion of each colour across a typical layout.",
    balance: [
      { label: "Cosmic Void & elevated surfaces", pct: 68, hex: "#05060A" },
      { label: "Signal White & Mist text", pct: 22, hex: "#EDEFF5" },
      { label: "App signature (per page)", pct: 8, hex: "#22D3EE" },
      { label: "Starlight", pct: 2, hex: "#FFF4E0" },
    ],
    rules: [
      "Never use pure black (#000000) or pure white (#FFFFFF).",
      "Use a single app signature per view; don't mix all four in one composition except in the suite lockup.",
      "Starlight marks the one thing you want noticed. If everything glows, nothing does.",
    ],
  },
  type: {
    code: "05 // TYPOGRAPHY",
    title: "Three voices, one system",
    description:
      "An editorial serif for ideas, a precise grotesque for reading, and a technical mono for data and labels. All three are open source (SIL OFL 1.1) and free for commercial use.",
    families: [
      {
        id: "serif",
        name: "Instrument Serif",
        role: "Display & headlines",
        designer: "Rodrigo Fuenzalida · Jordan Egstad",
        license: "SIL OFL 1.1",
        sample: "Docs, Sheets and Slides. One shared memory.",
        usage:
          "Headlines and pull quotes at 32 px and above. Use the italic for the single accent word in a headline, coloured Starlight or an app signature.",
        weights: "Regular · Italic",
        href: "https://fonts.google.com/specimen/Instrument+Serif",
        get: "Get on Google Fonts",
      },
      {
        id: "sans",
        name: "Geist",
        role: "Interface & body",
        designer: "Vercel · Basement Studio",
        license: "SIL OFL 1.1",
        sample: "Shared AI Memory keeps every file in agreement.",
        usage:
          "All interface text, paragraphs and buttons. Body copy at 15–17 px with 1.6–1.75 line height; medium weight for emphasis.",
        weights: "Light 300 → Black 900",
        href: "https://fonts.google.com/specimen/Geist",
        get: "Get on Google Fonts",
      },
      {
        id: "mono",
        name: "JetBrains Mono",
        role: "Labels & telemetry",
        designer: "JetBrains",
        license: "SIL OFL 1.1",
        sample: "T+00:24 · SHEETS [C2:C5] ──▶ CORE",
        usage:
          "Eyebrows, metadata, code and data. Set small, uppercase with 0.12–0.18em tracking. Never for paragraphs.",
        weights: "Regular 400 → ExtraBold 800",
        href: "https://fonts.google.com/specimen/JetBrains+Mono",
        get: "Get on Google Fonts",
      },
    ],
    alphabet:
      "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789",
    hierarchyTitle: "Type hierarchy",
    hierarchy: [
      {
        label: "Display",
        spec: "Instrument Serif · 60/58 · −0.02em",
        sample: "News from the core",
        kind: "display",
      },
      {
        label: "Heading",
        spec: "Instrument Serif · 36/38 · −0.015em",
        sample: "Shared by design",
        kind: "h2",
      },
      {
        label: "Body",
        spec: "Geist · 16/28 · Regular",
        sample: "Update a number in Looma Sheets and watch it travel into Slides and Docs.",
        kind: "body",
      },
      {
        label: "Label",
        spec: "JetBrains Mono · 10/14 · +0.16em · Uppercase",
        sample: "Telemetry // Sector Looma-01",
        kind: "label",
      },
    ],
    rulesTitle: "Typography rules",
    do: [
      "Pair a serif headline with a Geist deck and a mono label.",
      "Italicise one accent word per headline, never a whole line.",
      "Keep body copy left-aligned with a 56–68 character measure.",
    ],
    dont: [
      "Set paragraphs in JetBrains Mono or Instrument Serif.",
      "Use faux bold or faux italic on any family.",
      "Substitute other fonts; fall back to system serif, sans or mono only when needed.",
    ],
    doLabel: "Do",
    dontLabel: "Don't",
  },
  voice: {
    code: "06 // VOICE & TONE",
    title: "How Looma sounds",
    description:
      "Clear, precise and calm: the confidence of an instrument, not the volume of an ad.",
    traits: [
      { title: "Precise", detail: "Concrete numbers and nouns over adjectives." },
      { title: "Calm", detail: "No hype, no exclamation marks, no superlatives." },
      { title: "Plainspoken", detail: "Explain AI in everyday words, without jargon." },
      { title: "Honest", detail: "Say what it does and what it doesn't. Name the limits." },
    ],
    sayLabel: "We say",
    avoidLabel: "We avoid",
    say: [
      "“Shared AI Memory keeps your files in agreement.”",
      "“Credits are spent only on cloud generation.”",
    ],
    avoid: ["“Revolutionary, game-changing AI!!!”", "“Unleash limitless productivity.”"],
  },
  contact: {
    code: "07 // CONTACT & TERMS",
    title: "Press enquiries",
    body: "For interviews, additional media, early access or fact-checking, reach the team directly on Discord.",
    cta: "Contact on Discord",
    terms: [
      "Use the assets to report on, review or reference Looma One and its apps.",
      "Do not modify the marks, or use them in a way that suggests endorsement or partnership without written agreement.",
      "Third-party typefaces are licensed under SIL OFL 1.1 by their respective authors.",
    ],
    imagery: {
      title: "Social preview image",
      body: "Official Open Graph preview, ready for articles and social posts.",
      download: "Download PNG",
    },
  },
};
