"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { AppFeatureCard, AppPageSlug } from "@/features/suite-apps/content/apps";
import { CapabilitySpecimen } from "./CapabilitySpecimen";
import { cn } from "@/shared/lib/utils";
import { useLocale } from "@/shared/layout/LocaleProvider";

interface AppCapabilityMatrixProps {
  slug: AppPageSlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: AppFeatureCard[];
  paperAccentHex: string;
}

/**
 * 2026 Swiss Editorial × Tactile Instrument "Paper Folio" band:
 * Breaks dark-mode SaaS monotony with archival warm paper (#F2EFE9),
 * 1px ink rules, interactive 01-06 specification rows, and a live schematic specimen.
 */
export function AppCapabilityMatrix({
  slug,
  eyebrow,
  title,
  subtitle,
  items,
  paperAccentHex,
}: AppCapabilityMatrixProps) {
  const { isSpanish } = useLocale();
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === selectedId)
  );
  const activeItem = items[activeIndex] ?? items[0];

  return (
    <section
      aria-labelledby="folio-heading"
      className="relative border-y border-[#1A1C22] bg-[#F2EFE9] text-[#0B0D12]"
    >
      {/* Swiss corner registration crosshairs */}
      <div className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#0B0D12]/20 pb-8">
          <div className="max-w-[70ch]">
            <div className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.16em]">
              <span
                className="inline-block h-2 w-2"
                style={{ backgroundColor: paperAccentHex }}
                aria-hidden="true"
              />
              <span style={{ color: paperAccentHex }}>{eyebrow}</span>
            </div>
            <h2
              id="folio-heading"
              className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.65rem)] leading-[1.03] tracking-tight text-[#0B0D12]"
            >
              {title}
            </h2>
          </div>

          <p className="max-w-[38ch] text-sm leading-relaxed text-[#45413A]">{subtitle}</p>
        </div>

        {/* Two-column architectural split: Ruled Interactive Index vs Sticky Technical Specimen */}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left: Ruled 01-06 Interactive Index (zero rounded bento cards) */}
          <div className="divide-y divide-[#0B0D12]/15 border-b border-[#0B0D12]/15">
            {items.map((item, idx) => {
              const isSelected = item.id === activeItem.id;
              const numLabel = `0${idx + 1}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "group w-full cursor-pointer py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0D12]",
                    isSelected ? "bg-[#E7E2D8]/70 px-4" : "px-2 hover:bg-[#EAE5DC]/60"
                  )}
                >
                  <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6 sm:gap-y-0">
                    {/* 1. Número: siempre arriba a la izquierda */}
                    <span
                      className="font-mono text-xs font-semibold tabular-nums"
                      style={{ color: isSelected ? paperAccentHex : "#6B655B" }}
                    >
                      {numLabel}
                    </span>

                    {/* 2. Eyebrow: arriba a la derecha en móvil, y al extremo derecho en PC (sm:order-3) */}
                    <span
                      className={cn(
                        "shrink-0 justify-self-end font-mono text-[0.65rem] uppercase tracking-widest transition-transform sm:order-3",
                        isSelected
                          ? "translate-x-0 opacity-100"
                          : "opacity-45 group-hover:opacity-90"
                      )}
                      style={{ color: isSelected ? paperAccentHex : "#45413A" }}
                    >
                      {item.eyebrow.replace(/^0\d\s*·\s*/, "")}
                    </span>

                    {/* 3. Título (h3): ocupa toda la segunda fila en móvil (col-span-2), y va en medio en PC */}
                    <h3 className="col-span-2 font-serif text-[1.45rem] leading-tight text-[#0B0D12] sm:col-span-1 sm:order-2 sm:text-[1.68rem]">
                      {item.title}
                    </h3>
                  </div>

                  {/* 4. Descripción (p): sin sangría en móvil para aprovechar el ancho, y con sangría en PC */}
                  <p
                    className={cn(
                      "mt-2.5 text-sm leading-relaxed sm:pl-10",
                      isSelected ? "text-[#1E1D1A]" : "text-[#575248]"
                    )}
                  >
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Tactile Hardware Blueprint Specimen */}
          <div className="lg:sticky lg:top-28">
            <div className="border border-[#0B0D12] bg-[#FAF8F4] p-6 shadow-[7px_7px_0px_#0B0D12] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#0B0D12]/15 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
                <span style={{ color: paperAccentHex }}>
                  {`${isSpanish ? "FICHA TÉCNICA" : "TECH SHEET"} // 0${activeIndex + 1}`}
                </span>
                <span className="text-[#575248]">LOOMA.{slug.toUpperCase()}</span>
              </div>

              {/* Bespoke Schematic Miniature per capability index */}
              <div className="mt-5 border border-[#0B0D12]/20 bg-[#F2EFE9] p-5">
                <CapabilitySpecimen
                  slug={slug}
                  index={activeIndex}
                  accentHex={paperAccentHex}
                  item={activeItem}
                />
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#0B0D12]/15 pt-4">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-[#575248]">
                    {isSpanish ? "Módulo seleccionado" : "Selected module"}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B0D12]">{activeItem.title}</p>
                </div>
                <span
                  className="flex h-8 w-8 items-center justify-center border border-[#0B0D12] text-[#0B0D12]"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
