"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { LegalSection } from "@/features/trust-and-support/content/institutional";

interface LegalSummaryTile {
  label: string;
  value: string;
  accent?: string;
}

interface LegalDocumentLedgerProps {
  summaryTiles: LegalSummaryTile[];
  sections: LegalSection[];
  tocLabel: string;
}

/**
 * Shared Swiss architectural legal reader with top summary strip,
 * sticky section index on desktop, and ruled clause panels.
 */
export function LegalDocumentLedger({
  summaryTiles,
  sections,
  tocLabel,
}: LegalDocumentLedgerProps) {
  const { isSpanish } = useLocale();
  return (
    <div className="space-y-8">
      {/* At-a-glance architectural telemetry matrix */}
      <div className="grid grid-cols-2 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 md:grid-cols-4 md:divide-x md:divide-[rgba(237,239,245,0.12)]">
        {summaryTiles.map((tile) => (
          <div
            key={tile.label}
            className="border-b border-[rgba(237,239,245,0.12)] p-4 last:border-b-0 odd:border-r md:border-b-0 md:odd:border-r-0"
          >
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {tile.label}
            </p>
            <p
              className="mt-1.5 font-mono text-[0.82rem] font-semibold"
              style={{ color: tile.accent ?? "var(--text)" }}
            >
              {tile.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Split: Sticky Clause Directory + Ruled Clauses */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <aside aria-label={tocLabel} className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
          <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[#080A0F]/90">
            <div className="border-b border-[rgba(237,239,245,0.12)] bg-[#05060A] px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {tocLabel}
            </div>
            <nav className="divide-y divide-[rgba(237,239,245,0.08)]">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-baseline gap-3 px-4 py-2.5 text-[0.8rem] text-[var(--muted-strong)] transition-colors hover:bg-[rgba(255,244,224,0.04)] hover:text-[var(--ai-star)]"
                >
                  <span className="font-mono text-[0.62rem] text-[var(--muted)] group-hover:text-[var(--ai-star)]">
                    {section.index}
                  </span>
                  <span>{section.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 lg:col-span-8">
          <div className="divide-y divide-[rgba(237,239,245,0.12)]">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.72rem] text-[var(--ai-star)]">
                    {`${section.index} //`}
                  </span>
                  <h2 className="font-serif text-[1.55rem] leading-tight text-[var(--text)] sm:text-[1.75rem]">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-3 text-[0.94rem] leading-relaxed text-[var(--muted-strong)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 border-l border-[rgba(255,244,224,0.22)] pl-4 text-[0.9rem] leading-relaxed text-[var(--muted-strong)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {(section.id === "contacto-privacidad" || section.id === "contacto-legal") && (
                  <div className="mt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--ai-star)] px-4 py-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#05060A] transition-colors hover:bg-[#FFF9ED]"
                    >
                      <span>
                        {isSpanish ? "IR A CONTACTO EN DISCORD" : "GO TO DISCORD CONTACT"}
                      </span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
