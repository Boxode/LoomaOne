"use client";

import { useState } from "react";
import { ArrowRight, FileSpreadsheet, FileText, FileType2, Presentation } from "lucide-react";
import type { AppKey, CompatibilityContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";
import { AppEmblem, LoomaPdfLogo, LoomaStar } from "@/shared/ui";

interface CompatibilityPipelineProps {
  content: Pick<
    CompatibilityContent,
    "formats" | "importLabel" | "coreLabel" | "exportLabel" | "honestyNote"
  >;
}

const FORMAT_ACCENT: Record<
  AppKey | "star",
  {
    activeTab: string;
    railColor: string;
    badgeText: string;
    tag: string;
  }
> = {
  docs: {
    activeTab: "bg-[rgba(34,211,238,0.09)] text-[#22D3EE] shadow-[inset_0_-2px_0_#22D3EE]",
    railColor: "#22D3EE",
    badgeText: "text-[#22D3EE]",
    tag: "DOCS",
  },
  sheets: {
    activeTab: "bg-[rgba(16,185,129,0.09)] text-[#A3E635] shadow-[inset_0_-2px_0_#10B981]",
    railColor: "#10B981",
    badgeText: "text-[#6EE7B7]",
    tag: "SHEETS",
  },
  slides: {
    activeTab: "bg-[rgba(249,115,22,0.1)] text-[#FDBA74] shadow-[inset_0_-2px_0_#F97316]",
    railColor: "#F97316",
    badgeText: "text-[#FDBA74]",
    tag: "SLIDES",
  },
  star: {
    activeTab: "bg-[rgba(225,29,72,0.11)] text-[#FDA4AF] shadow-[inset_0_-2px_0_#E11D48]",
    railColor: "#E11D48",
    badgeText: "text-[#FDA4AF]",
    tag: "PDF",
  },
};

function FormatIcon({ ext }: { ext: string }) {
  if (ext === ".xlsx" || ext === ".csv") return <FileSpreadsheet size={15} aria-hidden="true" />;
  if (ext === ".pptx") return <Presentation size={15} aria-hidden="true" />;
  if (ext === ".pdf") return <FileType2 size={15} aria-hidden="true" />;
  return <FileText size={15} aria-hidden="true" />;
}

/**
 * Interactive I/O codec switchboard & 3-stage hairline conversion matrix for Section 6.
 */
export function CompatibilityPipeline({ content }: CompatibilityPipelineProps) {
  const [activeExt, setActiveExt] = useState(content.formats[0].ext);
  const current = content.formats.find((f) => f.ext === activeExt) ?? content.formats[0];
  const accent = FORMAT_ACCENT[current.targetApp];

  return (
    <div className="mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
      {/* 5-Channel Hairline Format Switchboard */}
      <div
        role="group"
        aria-label="Formatos de archivo compatibles"
        className="grid grid-cols-2 divide-x divide-y divide-[rgba(237,239,245,0.12)] border-b border-[rgba(237,239,245,0.14)] bg-[#0B0E14] sm:grid-cols-5 sm:divide-y-0"
      >
        {content.formats.map((format, idx) => {
          const selected = format.ext === current.ext;
          const style = FORMAT_ACCENT[format.targetApp];
          const isLastOdd = idx === content.formats.length - 1 && content.formats.length % 2 === 1;
          return (
            <button
              key={format.ext}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveExt(format.ext)}
              onMouseEnter={() => setActiveExt(format.ext)}
              className={cn(
                "flex cursor-pointer flex-col justify-between gap-2 px-4 py-3.5 text-left transition-colors duration-200",
                isLastOdd ? "col-span-2 sm:col-span-1" : "",
                selected
                  ? style.activeTab
                  : "text-[var(--muted-strong)] hover:bg-[#111520] hover:text-[var(--text)]"
              )}
            >
              <div className="flex w-full items-center justify-between gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] opacity-75">
                <span className="tabular-nums">{`0${idx + 1}`}</span>
                <span>{style.tag}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-sm font-semibold">
                <FormatIcon ext={format.ext} />
                <span>{format.ext}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3-Stage Hairline-Divided Conversion Matrix */}
      <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* Stage 01: Import */}
        <div className="relative flex flex-col justify-between gap-4 p-6 sm:p-7">
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            <span>{`01 // ${content.importLabel}`}</span>
            <span>LECTURA</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight text-[var(--text)]">
                {current.ext}
              </p>
              <p className="mt-1.5 text-xs text-[var(--muted-strong)]">Archivo existente</p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[rgba(237,239,245,0.16)] bg-[#0C0F16] text-[var(--muted-strong)]">
              <ArrowRight size={15} aria-hidden="true" className="rotate-90 md:rotate-0" />
            </span>
          </div>

          <div className="border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[var(--muted)]">
            INGESTA SIN CONVERSIÓN FORZADA
          </div>
        </div>

        {/* Stage 02: Core Processing */}
        <div
          className="relative flex flex-col justify-between gap-4 bg-[#0A0D14] p-6 sm:p-7"
          style={{ boxShadow: `inset 0 2px 0 ${accent.railColor}` }}
        >
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em]">
            <span className="text-[var(--ai-star)]">{`02 // ${content.coreLabel}`}</span>
            <span className={accent.badgeText}>{accent.tag}</span>
          </div>

          <div className="flex items-center gap-3.5">
            {current.ext === ".pdf" ? (
              <LoomaPdfLogo size={36} />
            ) : current.targetApp === "star" ? (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[rgba(255,244,224,0.34)] bg-[#07090E]">
                <LoomaStar size={20} glow={false} />
              </div>
            ) : (
              <AppEmblem app={current.targetApp} size={36} />
            )}
            <div className="min-w-0">
              <p className="font-serif text-2xl leading-tight text-[var(--text)]">
                {current.appLabel}
              </p>
              <p className="mt-1 text-xs text-[var(--muted-strong)]">Edición + contexto IA</p>
            </div>
          </div>

          <div className="border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[var(--ai-star)]">
            NÚCLEO COMPARTIDO ACTIVO
          </div>
        </div>

        {/* Stage 03: Clean Export */}
        <div className="relative flex flex-col justify-between gap-4 p-6 sm:p-7">
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            <span>{`03 // ${content.exportLabel}`}</span>
            <span className="text-[#10B981]">VERIFICADO</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight text-[var(--text)]">
                {current.ext}
              </p>
              <p className="mt-1.5 text-xs text-[var(--muted-strong)]">Listo para compartir</p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[rgba(16,185,129,0.32)] bg-[#071610] font-mono text-[0.62rem] font-semibold text-[#6EE7B7]">
              OK
            </span>
          </div>

          <div className="border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[var(--muted)]">
            COMPATIBLE CON CLIENTES Y EQUIPOS
          </div>
        </div>
      </div>

      {/* Live Format Note & Technical Scope Footer */}
      <div className="divide-y divide-[rgba(237,239,245,0.08)] border-t border-[rgba(237,239,245,0.14)] bg-[#06070B]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-baseline gap-3">
            <span className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
              {"DETALLE //"}
            </span>
            <p aria-live="polite" className="text-sm text-[var(--text)]">
              {current.note}
            </p>
          </div>
        </div>
        <div className="px-4 py-2.5 font-mono text-[0.68rem] leading-relaxed text-[var(--muted)] sm:px-6">
          {content.honestyNote}
        </div>
      </div>
    </div>
  );
}
