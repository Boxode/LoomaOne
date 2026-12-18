"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Palette, Rss } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { BlueprintBackdrop, EditorialHero, PageCoordinateStrip } from "@/shared/layout/editorial";
import { cn } from "@/shared/lib/utils";
import { POST_CATEGORIES } from "../content/categories";
import type { PostCategoryId } from "../content/types";
import { getAllPosts, type NewsLocale } from "../lib/posts";
import { FeaturedPost } from "./FeaturedPost";
import { PostCard } from "./PostCard";

type Filter = PostCategoryId | "all";

export function NewsroomIndex() {
  const { locale, isSpanish } = useLocale();
  const newsLocale: NewsLocale = locale;
  const [filter, setFilter] = useState<Filter>("all");

  const posts = useMemo(() => getAllPosts(newsLocale), [newsLocale]);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const visible = posts.filter(
    (p) => p.slug !== featured.slug && (filter === "all" || p.category === filter)
  );
  const showFeatured = filter === "all" || featured.category === filter;

  const filters: Array<{ id: Filter; label: string; count: number }> = [
    { id: "all", label: isSpanish ? "Todo" : "All", count: posts.length },
    ...(Object.keys(POST_CATEGORIES) as PostCategoryId[]).map((id) => ({
      id,
      label: POST_CATEGORIES[id].label[newsLocale],
      count: posts.filter((p) => p.category === id).length,
    })),
  ];

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <BlueprintBackdrop />
      <PageCoordinateStrip
        backLabel={isSpanish ? "Volver a Looma One" : "Back to Looma One"}
        sectionCode="NEWS_01"
        telemetryTag={
          isSpanish
            ? `SALA_DE_PRENSA // ${posts.length} ARTÍCULOS`
            : `NEWSROOM // ${posts.length} ARTICLES`
        }
      />
      <EditorialHero
        eyebrow={
          isSpanish ? "01 // NOTICIAS Y NOTAS DE INGENIERÍA" : "01 // NEWS & ENGINEERING NOTES"
        }
        headline={isSpanish ? "Noticias desde el núcleo de Looma." : "News from the Looma core."}
        headlineAccent={isSpanish ? "núcleo" : "Looma core."}
        lead={
          isSpanish
            ? "Lanzamientos de producto, decisiones de ingeniería y guías prácticas sobre la suite que comparte una sola memoria de IA."
            : "Product releases, engineering decisions and practical guides on the suite that shares one AI memory."
        }
        metaSpecs={[
          { label: isSpanish ? "Artículos" : "Articles", value: String(posts.length) },
          { label: isSpanish ? "Idiomas" : "Languages", value: "EN · ES-MX" },
          {
            label: isSpanish ? "Última publicación" : "Latest post",
            value: new Intl.DateTimeFormat(newsLocale, {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            }).format(new Date(`${posts[0].publishedAt}T00:00:00Z`)),
          },
        ]}
        actions={
          <>
            <a
              href="/blog/rss.xml"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#0A0D14] px-4 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
            >
              <Rss size={13} aria-hidden="true" />
              RSS
            </a>
            <Link
              href="/press-kit"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#0A0D14] px-4 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
            >
              <Palette size={13} aria-hidden="true" />
              Press Kit
            </Link>
          </>
        }
      />

      <div className="mx-auto max-w-315 px-4 pb-20 sm:px-8 sm:pb-28">
        <div
          role="group"
          aria-label={isSpanish ? "Filtrar por categoría" : "Filter by category"}
          className="mb-8 flex flex-wrap gap-2 border-t border-[rgba(237,239,245,0.14)] pt-6"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center gap-2 rounded-[3px] border px-3.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors",
                filter === item.id
                  ? "border-[rgba(255,244,224,0.5)] bg-[rgba(255,244,224,0.08)] text-(--ai-star)"
                  : "border-[rgba(237,239,245,0.14)] bg-[#080A0F] text-(--muted-strong) hover:border-[rgba(237,239,245,0.3)] hover:text-(--text)"
              )}
            >
              {item.label}
              <span className="text-[0.58rem] opacity-60 tabular-nums">{item.count}</span>
            </button>
          ))}
        </div>

        {showFeatured && <FeaturedPost post={featured} locale={newsLocale} />}

        {visible.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, idx) => (
              <PostCard key={post.slug} post={post} locale={newsLocale} index={idx + 1} />
            ))}
          </div>
        )}

        {!showFeatured && visible.length === 0 && (
          <p className="rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[#080A0F] p-8 text-center text-sm text-(--muted-strong)">
            {isSpanish
              ? "Aún no hay artículos en esta categoría."
              : "No articles in this category yet."}
          </p>
        )}
      </div>
    </main>
  );
}
