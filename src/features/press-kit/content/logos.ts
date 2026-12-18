export type LogoKind = "symbol" | "app";

export interface LogoAsset {
  id: string;
  name: string;
  kind: LogoKind;
  /** Which backdrop reads best by default. */
  defaultBackdrop: "void" | "paper";
  description: { "en": string; "es-MX": string };
}

export const LOGOS: LogoAsset[] = [
  {
    id: "looma-one-brand",
    name: "Looma One — Brand Mark",
    kind: "symbol",
    defaultBackdrop: "void",
    description: {
      "en": "The primary symbol with its ambient halo. Use on the website, social profiles and editorial.",
      "es-MX":
        "El símbolo principal con su halo ambiental. Úsalo en el sitio web, perfiles sociales y editorial.",
    },
  },
  {
    id: "looma-one-launcher",
    name: "Looma One — App Icon",
    kind: "symbol",
    defaultBackdrop: "void",
    description: {
      "en": "Squircle icon for installers, launchers, app stores and the desktop shell.",
      "es-MX": "Icono squircle para instaladores, lanzadores, tiendas de apps y el escritorio.",
    },
  },
  {
    id: "looma-star-starlight",
    name: "Looma Star — Starlight",
    kind: "symbol",
    defaultBackdrop: "void",
    description: {
      "en": "Single-colour four-point star in Starlight (#FFF4E0). For dark backgrounds and one-colour applications.",
      "es-MX":
        "Estrella de cuatro puntas en un solo color Starlight (#FFF4E0). Para fondos oscuros y aplicaciones a una tinta.",
    },
  },
  {
    id: "looma-star-ink",
    name: "Looma Star — Ink",
    kind: "symbol",
    defaultBackdrop: "paper",
    description: {
      "en": "Single-colour four-point star in Cosmic Void (#05060A). For light backgrounds, print and stamps.",
      "es-MX":
        "Estrella de cuatro puntas en un solo color Cosmic Void (#05060A). Para fondos claros, impresión y sellos.",
    },
  },
  {
    id: "looma-docs",
    name: "Looma Docs",
    kind: "app",
    defaultBackdrop: "void",
    description: {
      "en": "Product icon for Looma Docs: the writing app (cyan signature).",
      "es-MX": "Icono de producto de Looma Docs: la app de escritura (firma cian).",
    },
  },
  {
    id: "looma-sheets",
    name: "Looma Sheets",
    kind: "app",
    defaultBackdrop: "void",
    description: {
      "en": "Product icon for Looma Sheets: the spreadsheet app (emerald signature).",
      "es-MX": "Icono de producto de Looma Sheets: la app de hojas de cálculo (firma esmeralda).",
    },
  },
  {
    id: "looma-slides",
    name: "Looma Slides",
    kind: "app",
    defaultBackdrop: "void",
    description: {
      "en": "Product icon for Looma Slides: the presentation app (ember signature).",
      "es-MX": "Icono de producto de Looma Slides: la app de presentaciones (firma ámbar).",
    },
  },
  {
    id: "looma-pdf",
    name: "Looma PDF",
    kind: "app",
    defaultBackdrop: "void",
    description: {
      "en": "Product icon for Looma PDF: the reader and editor (rose signature).",
      "es-MX": "Icono de producto de Looma PDF: el lector y editor (firma rosa).",
    },
  },
];

export const PRESS_KIT_BASE = "/assets/press-kit";

export const logoPaths = (id: string) => ({
  svg: `${PRESS_KIT_BASE}/svg/${id}.svg`,
  png1024: `${PRESS_KIT_BASE}/png/${id}-1024.png`,
  png256: `${PRESS_KIT_BASE}/png/${id}-256.png`,
});

export const PRESS_KIT_ZIP = `${PRESS_KIT_BASE}/looma-one-press-kit.zip`;
