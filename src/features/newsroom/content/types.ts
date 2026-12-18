export type PostCategoryId = "product" | "engineering" | "privacy" | "guides";
export type PostAccent = "docs" | "sheets" | "slides" | "pdf" | "star";

/** Structured article blocks. Rendering is allow-listed, so content can never inject markup. */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; label: string; text: string }
  | { type: "stats"; items: Array<{ value: string; label: string }> };

export interface PostTranslation {
  title: string;
  excerpt: string;
  /** Short strapline shown on cover plates. */
  kicker: string;
  body: PostBlock[];
}

export interface Post {
  slug: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  category: PostCategoryId;
  accent: PostAccent;
  authorId: "team" | "engineering";
  featured?: boolean;
  translations: { "en": PostTranslation; "es-MX": PostTranslation };
}

export interface PostAuthor {
  id: Post["authorId"];
  name: { "en": string; "es-MX": string };
  role: { "en": string; "es-MX": string };
}
