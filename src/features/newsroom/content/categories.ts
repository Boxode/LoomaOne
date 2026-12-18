import type { PostCategoryId } from "./types";

export const POST_CATEGORIES: Record<
  PostCategoryId,
  { label: { "en": string; "es-MX": string }; code: string }
> = {
  product: { label: { "en": "Product", "es-MX": "Producto" }, code: "PRD" },
  engineering: { label: { "en": "Engineering", "es-MX": "Ingeniería" }, code: "ENG" },
  privacy: { label: { "en": "Privacy & Trust", "es-MX": "Privacidad y confianza" }, code: "PVC" },
  guides: { label: { "en": "Guides", "es-MX": "Guías" }, code: "GDE" },
};

export const ACCENT_HEX = {
  docs: "#22D3EE",
  sheets: "#10B981",
  slides: "#F97316",
  pdf: "#FB7185",
  star: "#FFF4E0",
} as const;
