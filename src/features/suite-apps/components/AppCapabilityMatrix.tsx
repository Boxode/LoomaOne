"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { AppFeatureCard, AppPageSlug } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";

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
              className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.65rem)] leading-[1.03] tracking-[-0.025em] text-[#0B0D12]"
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
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="font-mono text-xs font-semibold tabular-nums"
                        style={{ color: isSelected ? paperAccentHex : "#6B655B" }}
                      >
                        {numLabel}
                      </span>
                      <h3 className="font-serif text-[1.45rem] leading-tight text-[#0B0D12] sm:text-[1.68rem]">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.1em] transition-transform",
                        isSelected
                          ? "translate-x-0 opacity-100"
                          : "opacity-45 group-hover:opacity-90"
                      )}
                      style={{ color: isSelected ? paperAccentHex : "#45413A" }}
                    >
                      {item.eyebrow.replace(/^0\d\s*·\s*/, "")}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-2.5 pl-8 text-sm leading-relaxed sm:pl-10",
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
                <span style={{ color: paperAccentHex }}>FICHA TÉCNICA // 0{activeIndex + 1}</span>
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
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[#575248]">
                    Módulo seleccionado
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

function CapabilitySpecimen({
  slug,
  index,
  accentHex,
  item,
}: {
  slug: AppPageSlug;
  index: number;
  accentHex: string;
  item: AppFeatureCard;
}) {
  if (slug === "docs" && index === 0) {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>DIFF ENGINE · LÍNEA 14</span>
          <span style={{ color: accentHex }}>CONTROL HUMANO</span>
        </div>
        <div className="border-l-2 border-[#BE123C] bg-[#BE123C]/10 px-3 py-2 text-[#575248] line-through">
          - Esperamos vender bien este mes.
        </div>
        <div
          className="border-l-2 bg-white px-3 py-2 text-[#0B0D12]"
          style={{ borderColor: accentHex }}
        >
          + Meta Mes 1: $148,200 MXN (+24%).
        </div>
      </div>
    );
  }

  if (slug === "sheets" && index === 0) {
    return (
      <div className="space-y-3 font-mono text-xs">
        <div className="border border-[#0B0D12]/25 bg-white px-3 py-2 text-[#0B0D12]">
          &quot;Calcula margen neto del Q1 por línea&quot;
        </div>
        <div className="flex items-center gap-2 text-[0.7rem]">
          <span style={{ color: accentHex }}>AST →</span>
          <span className="border border-[#0B0D12]/20 bg-[#FAF8F4] px-2 py-1 text-[#0B0D12]">
            =PROMEDIO.SI(C2:C5,&quot;&gt;0&quot;,D2:D5)
          </span>
        </div>
      </div>
    );
  }

  if (slug === "slides" && index === 0) {
    return (
      <div className="space-y-3 font-mono text-xs">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="border border-[#0B0D12]/25 bg-white p-2.5 text-center">
            <span className="block text-[0.6rem] text-[#575248]">SHEETS · B5</span>
            <strong className="text-sm text-[#0B0D12]">$148,200</strong>
          </div>
          <span style={{ color: accentHex }}>══▶</span>
          <div className="border border-[#0B0D12] bg-[#0B0D12] p-2.5 text-center text-[#F2EFE9]">
            <span className="block text-[0.6rem] text-[#A1A1AA]">SLIDE 02</span>
            <strong className="text-sm">$148,200</strong>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "pdf" && index === 0) {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>MOTOR PDF // ISO 32000</span>
          <span style={{ color: accentHex }}>EDICIÓN + FIRMA</span>
        </div>
        <div
          className="border-l-2 bg-white px-3 py-2 text-[#0B0D12]"
          style={{ borderColor: accentHex }}
        >
          Cláusula 4.ª actualizada · Tipografía preservada
        </div>
        <div className="flex items-center justify-between border border-[#0B0D12]/20 bg-[#FAF8F4] px-3 py-1.5 text-[0.66rem]">
          <span className="text-[#575248]">SHA256: 9F4E·21C8</span>
          <span className="font-semibold text-[#047857]">SELLO OK</span>
        </div>
      </div>
    );
  }

  if (slug === "desktop") {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>DISCO LOCAL // WIN64</span>
          <span style={{ color: accentHex }}>CRDT DETERMINISTA</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            ["01", "Edición local"],
            ["02", "Hash SHA256"],
            ["03", "Sync seguro"],
          ].map(([step, label]) => (
            <div key={step} className="border border-[#0B0D12]/25 bg-white p-2.5">
              <span className="block text-[0.6rem]" style={{ color: accentHex }}>
                {step}
              </span>
              <span className="mt-1 block text-[0.68rem] text-[#0B0D12]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
        <span>ESPECIFICACIÓN VERIFICADA</span>
        <span style={{ color: accentHex }}>0{index + 1} / 06</span>
      </div>
      <div className="border border-[#0B0D12]/20 bg-white p-4">
        <p className="text-[0.68rem] uppercase tracking-[0.1em]" style={{ color: accentHex }}>
          {item.eyebrow}
        </p>
        <p className="mt-1.5 font-sans text-sm font-semibold text-[#0B0D12]">{item.title}</p>
        <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#45413A]">
          {item.description}
        </p>
      </div>
    </div>
  );
}
