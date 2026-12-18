"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { BlueprintBackdrop, PageCoordinateStrip } from "@/shared/layout/editorial";
import { LuminousButton } from "@/shared/ui";
import { POST_CATEGORIES } from "../content/categories";
import {
  formatPostDate,
  getAdjacentPosts,
  getHeadings,
  getPostBySlug,
  getRelatedPosts,
  type NewsLocale,
} from "../lib/posts";
import { CopyLinkButton } from "./CopyLinkButton";
import { PostBody } from "./PostBody";
import { PostCard } from "./PostCard";
import { PostCover } from "./PostCover";
import { PostMeta } from "./PostMeta";
import { ReadingProgress } from "./ReadingProgress";

export function PostArticle({ slug }: { slug: string }) {
  const { locale, isSpanish } = useLocale();
  const newsLocale: NewsLocale = locale;
  const post = getPostBySlug(slug, newsLocale);
  if (!post) return null;

  const category = POST_CATEGORIES[post.category];
  const headings = getHeadings(post.body);
  const { newer, older } = getAdjacentPosts(slug, newsLocale);
  const related = getRelatedPosts(slug, newsLocale, 3);

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <ReadingProgress targetId="post-body" />
      <BlueprintBackdrop heightClass="h-[620px]" />
      <PageCoordinateStrip
        backHref="/blog"
        backLabel={isSpanish ? "Todas las noticias" : "All news"}
        sectionCode={`${category.code}`}
        telemetryTag={category.label[newsLocale].toUpperCase()}
      />

      <header className="mx-auto max-w-315 px-4 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-4xl">
          <PostMeta
            publishedAt={post.publishedAt}
            readingMinutes={post.readingMinutes}
            categoryLabel={category.label[newsLocale]}
            locale={newsLocale}
          />
          <h1 className="mt-4 font-serif text-[2.4rem] leading-[1] tracking-tight text-(--text) sm:text-[3.6rem]">
            {post.title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.06rem] leading-relaxed text-(--muted-strong)">
            {post.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[rgba(237,239,245,0.14)] py-3.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted)">
              {isSpanish ? "Por" : "By"}{" "}
              <span className="text-(--text)">{post.author.name[newsLocale]}</span>
              <span className="mx-2 text-[rgba(237,239,245,0.25)]">/</span>
              {post.author.role[newsLocale]}
            </p>
            <CopyLinkButton
              label={isSpanish ? "Copiar enlace" : "Copy link"}
              copiedLabel={isSpanish ? "Enlace copiado" : "Link copied"}
            />
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)]">
          <PostCover
            accent={post.accent}
            kicker={post.kicker}
            code={`${category.code}-${post.publishedAt.replaceAll("-", "")}`}
            size="lg"
          />
        </div>
      </header>

      <div className="mx-auto grid max-w-315 gap-10 px-4 pt-12 pb-16 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)_220px] lg:gap-12">
        <aside className="hidden lg:block">
          {headings.length > 0 && (
            <nav
              aria-label={isSpanish ? "En este artículo" : "On this page"}
              className="sticky top-28"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-(--ai-star)">
                {isSpanish ? "En este artículo" : "On this page"}
              </p>
              <ol className="mt-4 space-y-3 border-l border-[rgba(237,239,245,0.14)] pl-4">
                {headings.map((h, i) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="block text-[0.82rem] leading-snug text-(--muted-strong) transition-colors hover:text-(--ai-star)"
                    >
                      <span className="mr-2 font-mono text-[0.6rem] text-(--muted)">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </aside>

        <article id="post-body" className="min-w-0 max-w-[68ch] justify-self-center">
          <PostBody blocks={post.body} />
          <p className="mt-12 border-t border-[rgba(237,239,245,0.12)] pt-5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
            {isSpanish ? "Publicado el" : "Published on"}{" "}
            {formatPostDate(post.publishedAt, newsLocale)}
          </p>
        </article>
        <div aria-hidden="true" className="hidden lg:block" />
      </div>

      <section className="border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] py-14">
        <div className="mx-auto flex max-w-315 flex-col items-start justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-(--ai-star)">
              {isSpanish ? "PRUÉBALO" : "TRY IT"}
            </p>
            <p className="mt-2 font-serif text-[2rem] leading-[1.05] tracking-tight text-(--text)">
              {isSpanish
                ? "Docs, Sheets y Slides. Una sola memoria."
                : "Docs, Sheets and Slides. One shared memory."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LuminousButton href="/#hero">
              {isSpanish ? "Probar gratis en la web" : "Try free on the web"}
            </LuminousButton>
            <LuminousButton href="/apps/desktop" variant="secondary">
              {isSpanish ? "Descargar para Windows" : "Download for Windows"}
            </LuminousButton>
          </div>
        </div>
      </section>

      <nav
        aria-label={isSpanish ? "Navegación entre artículos" : "Post navigation"}
        className="mx-auto grid max-w-315 grid-cols-1 gap-px px-4 pt-14 sm:px-8 md:grid-cols-2"
      >
        {[
          { post: newer, dir: "newer" as const },
          { post: older, dir: "older" as const },
        ].map(({ post: target, dir }) =>
          target ? (
            <Link
              key={dir}
              href={`/blog/${target.slug}`}
              className="group flex flex-col gap-2 border border-[rgba(237,239,245,0.14)] bg-[#080A0F] p-5 transition-colors hover:border-[rgba(255,244,224,0.34)] md:data-[dir=older]:items-end md:data-[dir=older]:text-right"
              data-dir={dir}
            >
              <span className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
                {dir === "newer" && <ArrowLeft size={12} aria-hidden="true" />}
                {dir === "newer"
                  ? isSpanish
                    ? "Más reciente"
                    : "Newer"
                  : isSpanish
                    ? "Anterior"
                    : "Older"}
                {dir === "older" && <ArrowRight size={12} aria-hidden="true" />}
              </span>
              <span className="font-serif text-[1.3rem] leading-tight text-(--text) group-hover:text-(--ai-star)">
                {target.title}
              </span>
            </Link>
          ) : (
            <span key={dir} aria-hidden="true" className="hidden md:block" />
          )
        )}
      </nav>

      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mx-auto max-w-315 px-4 pt-14 pb-20 sm:px-8 sm:pb-28"
        >
          <h2
            id="related-heading"
            className="border-t border-[rgba(237,239,245,0.14)] pt-6 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)"
          >
            {isSpanish ? "Sigue leyendo" : "Keep reading"}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, idx) => (
              <PostCard key={item.slug} post={item} locale={newsLocale} index={idx} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
