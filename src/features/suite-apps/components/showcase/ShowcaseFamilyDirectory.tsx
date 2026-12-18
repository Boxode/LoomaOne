import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { AppPageData } from "@/features/suite-apps/content/apps";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";

interface Props {
  siblings: AppPageData[];
  isSpanish: boolean;
}

export function ShowcaseFamilyDirectory({ siblings, isSpanish }: Props) {
  return (
    <section className="border-t border-[rgba(237,239,245,0.16)]">
      <div className="mx-auto max-w-315 px-5 pt-14 pb-20 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[rgba(237,239,245,0.14)] pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ai-star">
            {isSpanish ? "MÁS DE LA FAMILIA LOOMA" : "MORE FROM THE LOOMA FAMILY"}
          </span>
          <Link
            href="/#hero"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-(--muted-strong) transition-colors hover:text-text"
          >
            <span>{isSpanish ? "Explorar suite completa" : "Explore full suite"}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid divide-y divide-[rgba(237,239,245,0.14)] border-b border-[rgba(237,239,245,0.14)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {siblings.map((sibling, idx) => {
            const isOrbital =
              sibling.slug === "docs" || sibling.slug === "sheets" || sibling.slug === "slides";
            return (
              <Link
                key={sibling.slug}
                href={`/apps/${sibling.slug}`}
                className="group flex flex-col justify-between py-8 transition-colors hover:bg-white/2 sm:px-6 lg:first:pl-2 lg:last:pr-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                    {sibling.slug === "pdf" ? (
                      <LoomaPdfLogo size={28} />
                    ) : isOrbital ? (
                      <AppEmblem app={sibling.slug as "docs" | "sheets" | "slides"} size={28} />
                    ) : (
                      <LoomaInstallerLogo size={28} />
                    )}
                  </div>

                  <h3 className="mt-6 font-serif text-[1.75rem] leading-tight text-text transition-colors group-hover:text-ai-star">
                    {sibling.name}
                  </h3>
                  <p className="mt-2 font-mono text-[0.68rem] uppercase text-muted">
                    {sibling.shortTag}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-(--muted-strong)">
                    {sibling.familyCardSummary}
                  </p>
                </div>

                <div
                  className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
                  style={{ color: sibling.accentHex }}
                >
                  <span>{isSpanish ? "Explorar módulo" : "Explore module"}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
