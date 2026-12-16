"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  getInstitutionalContent,
  type FaqCategory,
} from "@/features/trust-and-support/content/institutional";
import { cn } from "@/shared/lib/utils";

/**
 * Interactive category switcher + architectural ruled FAQ ledger.
 */
export function FaqDirectoryClient() {
  const { locale, isSpanish } = useLocale();
  const { faqCategories, faqEntries } = getInstitutionalContent(locale);
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");

  const visibleEntries =
    activeCategory === "all"
      ? faqEntries
      : faqEntries.filter((entry) => entry.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Category Selector Switchboard */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-3 sm:p-4">
        <div
          role="group"
          aria-label={
            isSpanish
              ? "Filtrar preguntas frecuentes por tema"
              : "Filter frequently asked questions by topic"
          }
          className="flex flex-wrap items-center gap-1.5"
        >
          {faqCategories.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "cursor-pointer rounded-[4px] border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.09em] transition-colors duration-150",
                  isSelected
                    ? "border-[var(--ai-star)] bg-[var(--ai-star)] font-semibold text-[#05060A]"
                    : "border-[rgba(237,239,245,0.12)] bg-[#05060A] text-[var(--muted-strong)] hover:border-[rgba(255,244,224,0.3)] hover:text-[var(--text)]"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
          {`${isSpanish ? "MOSTRANDO" : "SHOWING"} // ${String(visibleEntries.length).padStart(2, "0")}`}
        </span>
      </div>

      {/* Ruled FAQ Accordion */}
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95">
        <div className="divide-y divide-[rgba(237,239,245,0.12)]">
          {visibleEntries.map((item, idx) => (
            <details key={item.id} className="group" open={idx === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 transition-colors hover:bg-[rgba(255,255,255,0.02)] sm:px-7 [&::-webkit-details-marker]:hidden">
                <div className="flex items-baseline gap-3.5 sm:gap-5">
                  <span className="shrink-0 font-mono text-[0.7rem] text-[var(--ai-star)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="mb-1.5 inline-block font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {item.categoryLabel}
                    </span>
                    <p className="text-[1.02rem] font-medium leading-snug tracking-[-0.01em] text-[var(--text)] sm:text-[1.08rem]">
                      {item.question}
                    </p>
                  </div>
                </div>
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#05060A] text-[var(--muted-strong)] transition-colors group-open:border-[var(--ai-star)] group-open:text-[var(--ai-star)]">
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-open:rotate-180"
                  />
                </span>
              </summary>
              <div className="border-t border-[rgba(237,239,245,0.08)] bg-[#05060A]/65 px-5 py-4 pl-12 text-[0.94rem] leading-relaxed text-[var(--muted-strong)] sm:px-7 sm:pl-16">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Direct Escalation Strip to Discord Contact */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
            {isSpanish ? "SOPORTE DIRECTO // SIN FORMULARIOS" : "DIRECT SUPPORT // ZERO FORMS"}
          </p>
          <p className="mt-1.5 font-serif text-[1.45rem] leading-tight text-[var(--text)]">
            {isSpanish ? "¿No encontraste tu respuesta aquí?" : "Didn't find your answer here?"}
          </p>
          <p className="mt-1 text-[0.86rem] text-[var(--muted-strong)]">
            {isSpanish
              ? "Escríbenos directamente en nuestro servidor de Discord y abre hilo con el equipo."
              : "Message us directly on our official Discord server and open a thread with the team."}
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[var(--ai-star)] px-4 py-2.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#05060A] transition-colors hover:bg-[#FFF9ED]"
        >
          <span>{isSpanish ? "CONTACTAR EN DISCORD" : "CONTACT ON DISCORD"}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
