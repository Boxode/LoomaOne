import { POST_AUTHORS, POSTS } from "../content/posts";
import type { Post, PostAuthor, PostBlock, PostTranslation } from "../content/types";

export type NewsLocale = "en" | "es-MX";

export interface LocalizedPost extends PostTranslation {
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  category: Post["category"];
  accent: Post["accent"];
  featured: boolean;
  author: PostAuthor;
  readingMinutes: number;
}

const WORDS_PER_MINUTE = 200;

function blockText(block: PostBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "stats":
      return block.items.map((i) => `${i.value} ${i.label}`).join(" ");
    case "callout":
      return `${block.label} ${block.text}`;
    default:
      return block.text;
  }
}

export function estimateReadingMinutes(body: PostBlock[]): number {
  const words = body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function localize(post: Post, locale: NewsLocale): LocalizedPost {
  const translation = post.translations[locale];
  return {
    ...translation,
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    category: post.category,
    accent: post.accent,
    featured: Boolean(post.featured),
    author: POST_AUTHORS[post.authorId],
    readingMinutes: estimateReadingMinutes(translation.body),
  };
}

/** All posts, newest first. */
export function getAllPosts(locale: NewsLocale = "en"): LocalizedPost[] {
  return [...POSTS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((post) => localize(post, locale));
}

export function getPostBySlug(slug: string, locale: NewsLocale = "en"): LocalizedPost | undefined {
  const post = POSTS.find((p) => p.slug === slug);
  return post ? localize(post, locale) : undefined;
}

export function getPostSlugs(): string[] {
  return POSTS.map((p) => p.slug);
}

/** Posts sharing a category first, then newest; excludes the current post. */
export function getRelatedPosts(slug: string, locale: NewsLocale, limit = 3): LocalizedPost[] {
  const all = getAllPosts(locale);
  const current = all.find((p) => p.slug === slug);
  return all
    .filter((p) => p.slug !== slug)
    .sort(
      (a, b) => Number(b.category === current?.category) - Number(a.category === current?.category)
    )
    .slice(0, limit);
}

export function getAdjacentPosts(slug: string, locale: NewsLocale) {
  const all = getAllPosts(locale);
  const index = all.findIndex((p) => p.slug === slug);
  return {
    newer: index > 0 ? all[index - 1] : undefined,
    older: index >= 0 && index < all.length - 1 ? all[index + 1] : undefined,
  };
}

export function formatPostDate(iso: string, locale: NewsLocale, style: "long" | "short" = "long") {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Table of contents entries derived from `h2` blocks. */
export function getHeadings(body: PostBlock[]): Array<{ id: string; text: string }> {
  return body
    .filter((b): b is Extract<PostBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: slugifyHeading(b.text), text: b.text }));
}

export function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
