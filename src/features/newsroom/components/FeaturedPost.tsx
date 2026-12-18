import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { POST_CATEGORIES } from "../content/categories";
import type { LocalizedPost, NewsLocale } from "../lib/posts";
import { PostCover } from "./PostCover";
import { PostMeta } from "./PostMeta";

export function FeaturedPost({ post, locale }: { post: LocalizedPost; locale: NewsLocale }) {
  const category = POST_CATEGORIES[post.category];
  return (
    <article className="group relative grid overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)] transition-colors hover:border-[rgba(255,244,224,0.34)] lg:grid-cols-12">
      <div className="lg:col-span-7">
        <PostCover
          accent={post.accent}
          kicker={post.kicker}
          code={`${category.code}-01`}
          size="lg"
          className="h-full min-h-60"
        />
      </div>
      <div className="flex flex-col justify-between gap-8 border-t border-[rgba(237,239,245,0.14)] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-[3px] border border-[rgba(255,244,224,0.3)] bg-[rgba(255,244,224,0.06)] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-(--ai-star)">
            <span className="h-1.5 w-1.5 bg-(--ai-star)" aria-hidden="true" />
            {locale === "es-MX" ? "Destacado" : "Featured"}
          </p>
          <PostMeta
            publishedAt={post.publishedAt}
            readingMinutes={post.readingMinutes}
            categoryLabel={category.label[locale]}
            locale={locale}
          />
          <h2 className="mt-4 font-serif text-[2rem] leading-[1.04] tracking-[-0.02em] text-(--text) sm:text-[2.4rem]">
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
              {post.title}
            </Link>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-(--muted-strong)">
            {post.excerpt}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-(--ai-star)">
          {locale === "es-MX" ? "Leer artículo" : "Read article"}
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
