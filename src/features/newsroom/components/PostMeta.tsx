import type { NewsLocale } from "../lib/posts";
import { formatPostDate } from "../lib/posts";

interface PostMetaProps {
  publishedAt: string;
  readingMinutes: number;
  categoryLabel: string;
  locale: NewsLocale;
  className?: string;
}

/** `CATEGORY · 16 DEC 2026 · 4 MIN` mono metadata line. */
export function PostMeta({
  publishedAt,
  readingMinutes,
  categoryLabel,
  locale,
  className = "",
}: PostMetaProps) {
  const isSpanish = locale === "es-MX";
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted) ${className}`}
    >
      <span className="text-(--ai-star)">{categoryLabel}</span>
      <span aria-hidden="true">/</span>
      <time dateTime={publishedAt}>{formatPostDate(publishedAt, locale, "short")}</time>
      <span aria-hidden="true">/</span>
      <span>{isSpanish ? `${readingMinutes} min de lectura` : `${readingMinutes} min read`}</span>
    </p>
  );
}
