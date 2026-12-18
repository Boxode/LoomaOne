/** Brand palette. Standalone (no aliases) so build scripts can import it directly. */
export interface PaletteColor {
  id: string;
  name: string;
  hex: string;
  /** CSS custom property in `src/shared/styles/tokens.css`, when one exists. */
  token?: string;
  group: "foundation" | "starlight" | "apps";
  role: { "en": string; "es-MX": string };
}

export const PALETTE: PaletteColor[] = [
  {
    id: "void",
    name: "Cosmic Void",
    hex: "#05060A",
    token: "--bg",
    group: "foundation",
    role: {
      "en": "Primary canvas. Never substitute pure black (#000000).",
      "es-MX": "Lienzo principal. Nunca sustituir por negro puro (#000000).",
    },
  },
  {
    id: "elevated",
    name: "Void Elevated",
    hex: "#0A0C14",
    token: "--bg-elevated",
    group: "foundation",
    role: {
      "en": "Raised surfaces, panels and cards over the canvas.",
      "es-MX": "Superficies elevadas, paneles y tarjetas sobre el lienzo.",
    },
  },
  {
    id: "text",
    name: "Signal White",
    hex: "#EDEFF5",
    token: "--text",
    group: "foundation",
    role: {
      "en": "Primary text on dark. Never pure white (#FFFFFF).",
      "es-MX": "Texto principal sobre oscuro. Nunca blanco puro (#FFFFFF).",
    },
  },
  {
    id: "muted-strong",
    name: "Mist",
    hex: "#B4BACB",
    token: "--muted-strong",
    group: "foundation",
    role: {
      "en": "Secondary text, descriptions and long-form body copy.",
      "es-MX": "Texto secundario, descripciones y cuerpo de texto largo.",
    },
  },
  {
    id: "muted",
    name: "Slate",
    hex: "#8A90A2",
    token: "--muted",
    group: "foundation",
    role: {
      "en": "Metadata, captions and labels. Large or uppercase text only.",
      "es-MX": "Metadatos, pies y etiquetas. Solo texto grande o en mayúsculas.",
    },
  },
  {
    id: "paper",
    name: "Archival Paper",
    hex: "#F2EFE9",
    group: "foundation",
    role: {
      "en": "Light-mode polarity for print and reversed editorial bands.",
      "es-MX": "Polaridad clara para impresión y bandas editoriales invertidas.",
    },
  },
  {
    id: "starlight",
    name: "Starlight",
    hex: "#FFF4E0",
    token: "--ai-star",
    group: "starlight",
    role: {
      "en": "The signature accent: the AI star, primary actions and key emphasis. Use sparingly.",
      "es-MX":
        "El acento distintivo: la estrella de IA, acciones primarias y énfasis clave. Úsalo con moderación.",
    },
  },
  {
    id: "docs",
    name: "Docs Cyan",
    hex: "#22D3EE",
    token: "--docs-end",
    group: "apps",
    role: {
      "en": "Looma Docs. Gradient runs from #2F6BFF to #22D3EE.",
      "es-MX": "Looma Docs. El degradado va de #2F6BFF a #22D3EE.",
    },
  },
  {
    id: "sheets",
    name: "Sheets Emerald",
    hex: "#10B981",
    token: "--sheets-start",
    group: "apps",
    role: {
      "en": "Looma Sheets. Gradient runs from #10B981 to #A3E635.",
      "es-MX": "Looma Sheets. El degradado va de #10B981 a #A3E635.",
    },
  },
  {
    id: "slides",
    name: "Slides Ember",
    hex: "#F97316",
    group: "apps",
    role: {
      "en": "Looma Slides. Gradient runs from #EA580C to #FB923C.",
      "es-MX": "Looma Slides. El degradado va de #EA580C a #FB923C.",
    },
  },
  {
    id: "pdf",
    name: "PDF Rose",
    hex: "#FB7185",
    group: "apps",
    role: {
      "en": "Looma PDF. Pair with #F43F5E for depth.",
      "es-MX": "Looma PDF. Combínalo con #F43F5E para dar profundidad.",
    },
  },
];

export const APP_GRADIENTS = [
  { id: "docs", name: "Docs", from: "#2F6BFF", to: "#22D3EE" },
  { id: "sheets", name: "Sheets", from: "#10B981", to: "#A3E635" },
  { id: "slides", name: "Slides", from: "#EA580C", to: "#FB923C" },
  { id: "pdf", name: "PDF", from: "#F43F5E", to: "#FB7185" },
] as const;
