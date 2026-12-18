import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { POST_CATEGORIES } from "../content/categories";
import type { LocalizedPost, NewsLocale } from "../lib/posts";
import { PostCover } from "./PostCover";
import { PostMeta } from "./PostMeta";

interface PostCardProps {
  post: LocalizedPost;
  locale: NewsLocale;
  index: number;
  className?: string;
}

export function PostCard({ post, locale, index, className }: PostCardProps) {
  const category = POST_CATEGORIES[post.category];
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[#080A0F] transition-colors duration-200 hover:border-[rgba(255,244,224,0.34)]",
        className
      )}
    >
      <PostCover
        accent={post.accent}
        kicker={post.kicker}
        code={`${category.code}-${String(index + 1).padStart(2, "0")}`}
      />
      <div className="flex flex-1 flex-col p-5">
        <PostMeta
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
          categoryLabel={category.label[locale]}
          locale={locale}
        />
        <h3 className="mt-3 font-serif text-[1.45rem] leading-[1.12] tracking-[-0.01em] text-(--text) group-hover:text-(--ai-star)">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-[0.86rem] leading-relaxed text-(--muted-strong)">
          {post.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--muted) group-hover:text-(--ai-star)">
          {locale === "es-MX" ? "Leer artículo" : "Read article"}
          <ArrowUpRight size={12} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
