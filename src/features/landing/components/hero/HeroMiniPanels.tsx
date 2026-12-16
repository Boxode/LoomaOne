import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppEmblem } from "@/shared/ui";
import type { HeroScriptedExample } from "@/features/landing/content";
import type { HeroStreamFrame } from "@/features/landing/lib/hero-scripts";
import { cn } from "@/shared/lib/utils";

interface HeroMiniPanelsProps {
  example: HeroScriptedExample;
  frame: HeroStreamFrame;
  unfolded: boolean;
  isStaticFallback: boolean;
}

function sliceChars(text: string, ratio: number): string {
  if (ratio >= 1) return text;
  if (ratio <= 0) return "";
  return text.slice(0, Math.max(1, Math.floor(text.length * ratio)));
}

/**
 * Unified 3-pane Swiss OS workspace woven by the Hero AI star:
 * Divides Looma Docs, Sheets, and Slides via crisp 1px architectural hairlines inside one tactile shell.
 */
export function HeroMiniPanels({
  example,
  frame,
  unfolded,
  isStaticFallback,
}: HeroMiniPanelsProps) {
  const showFull = isStaticFallback || unfolded;
  const effectiveDocsProgress = isStaticFallback ? 1 : frame.docsProgress;
  const effectiveRows = isStaticFallback ? 4 : frame.sheetsRowsCount;
  const effectiveChartScale = isStaticFallback ? 1 : frame.sheetsChartScale;
  const effectiveSlides = isStaticFallback ? 3 : frame.slidesCount;

  const docsDone = showFull && effectiveDocsProgress >= 1;
  const sheetsDone = showFull && effectiveRows >= 4 && effectiveChartScale >= 0.99;
  const slidesDone = showFull && effectiveSlides >= 3;

  const fullDocsHeading = example.docs.heading;
  const headingRatio = Math.min(1, effectiveDocsProgress / 0.25);
  const lineRatios = [
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.22) / 0.26)),
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.46) / 0.26)),
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.7) / 0.3)),
  ];

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 text-left shadow-[0_36px_100px_-24px_rgba(0,0,0,0.96)]">
      {/* Shared OS Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
        <div className="flex items-center gap-2.5 text-[var(--muted)]">
          <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden="true">
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
            <span className="h-2 w-2 border border-[rgba(237,239,245,0.3)] bg-[#141824]" />
          </span>
          <span className="text-[var(--text)]">LOOMA SUITE // WORKSPACE VIVO</span>
        </div>
        <div className="flex items-center gap-3 text-[var(--muted-strong)]">
          <span>
            {example.generatedMode === "ai"
              ? "IA EN VIVO · MEMORIA ACTIVA"
              : example.generatedMode === "semantic"
                ? "SÍNTESIS LOCAL"
                : "3 MÓDULOS ENLAZADOS"}
          </span>
        </div>
      </div>

      {/* Three hairline-divided panes */}
      <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* 1. LOOMA DOCS PANE */}
        <div
          className={cn(
            "relative min-w-0 flex flex-col justify-between border-t-2 border-t-[#22D3EE] p-5 transition-all duration-500",
            showFull ? "min-h-[270px]" : "min-h-[164px]"
          )}
        >
          {/* Top-edge completion glow bar & subtle light bloom */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-500",
              docsDone ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="mx-auto h-[2px] w-3/4 bg-gradient-to-r from-transparent via-[#67E8F9] to-transparent shadow-[0_0_16px_2px_rgba(34,211,238,0.85)]" />
            <div className="h-14 w-full bg-gradient-to-b from-[#22D3EE]/16 via-[#22D3EE]/5 to-transparent" />
          </div>

          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <AppEmblem app="docs" size={26} />
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                    Looma Docs
                  </p>
                  <p className="truncate font-mono text-[0.64rem] text-[#22D3EE]">
                    {example.docs.fileName}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors",
                  docsDone ? "text-[#67E8F9]" : "text-[var(--muted)]"
                )}
              >
                {docsDone && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
                  />
                )}
                <span>
                  {showFull ? (effectiveDocsProgress < 1 ? "ESCRIBIENDO" : "LISTO") : "01"}
                </span>
              </span>
            </div>

            {!showFull ? (
              <p className="mt-4 text-xs leading-relaxed text-[var(--muted-strong)]">
                Documento vivo listo para redactar estructura, tono y citas sincronizadas desde
                Sheets.
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                <p className="font-serif text-[1.32rem] leading-tight text-[var(--text)]">
                  {sliceChars(fullDocsHeading, headingRatio)}
                  {effectiveDocsProgress > 0 && effectiveDocsProgress < 0.25 && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#22D3EE] align-middle"
                    />
                  )}
                </p>
                <ul className="space-y-1.5 text-[0.79rem] leading-relaxed text-[var(--muted-strong)]">
                  {example.docs.lines.map((line, idx) => {
                    const text = sliceChars(line, lineRatios[idx] ?? 0);
                    if (!text) return null;
                    const isTypingThisLine = lineRatios[idx] > 0 && lineRatios[idx] < 1;
                    return (
                      <li key={`${idx}-${line}`} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#22D3EE]"
                        />
                        <span>
                          {text}
                          {isTypingThisLine && (
                            <span
                              aria-hidden="true"
                              className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-[var(--ai-star)] align-middle"
                            />
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
            <span className="text-[var(--muted)]">.ldoc / .docx</span>
            <Link
              href="/apps/docs"
              className="inline-flex items-center gap-1 text-[#22D3EE] transition-opacity hover:opacity-75"
            >
              <span>Abrir módulo</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 2. LOOMA SHEETS PANE */}
        <div
          className={cn(
            "relative min-w-0 flex flex-col justify-between border-t-2 border-t-[#10B981] p-5 transition-all duration-500",
            showFull ? "min-h-[270px]" : "min-h-[164px]"
          )}
        >
          {/* Top-edge completion glow bar & subtle light bloom */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-500",
              sheetsDone ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="mx-auto h-[2px] w-3/4 bg-gradient-to-r from-transparent via-[#6EE7B7] to-transparent shadow-[0_0_16px_2px_rgba(16,185,129,0.85)]" />
            <div className="h-14 w-full bg-gradient-to-b from-[#10B981]/16 via-[#10B981]/5 to-transparent" />
          </div>

          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <AppEmblem app="sheets" size={26} />
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                    Looma Sheets
                  </p>
                  <p className="truncate font-mono text-[0.64rem] text-[#10B981]">
                    {example.sheets.fileName}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors",
                  sheetsDone ? "text-[#6EE7B7]" : "text-[var(--muted)]"
                )}
              >
                {sheetsDone && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]"
                  />
                )}
                <span>{showFull ? (effectiveRows < 4 ? "CALCULANDO" : "LISTO") : "02"}</span>
              </span>
            </div>

            {!showFull ? (
              <p className="mt-4 text-xs leading-relaxed text-[var(--muted-strong)]">
                Fórmulas auditables en español, tablas numéricas y rangos vivos enlazados al deck.
              </p>
            ) : (
              <div className="mt-3.5 space-y-3">
                <div className="overflow-hidden border border-[rgba(237,239,245,0.12)] bg-[#06070B]">
                  <div className="grid grid-cols-3 border-b border-[rgba(237,239,245,0.1)] bg-[#10B981]/10 px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-[#A3E635]">
                    {example.sheets.columns.map((col) => (
                      <span key={col}>{col}</span>
                    ))}
                  </div>
                  <div className="divide-y divide-[rgba(237,239,245,0.06)]">
                    {example.sheets.rows.slice(0, effectiveRows).map((row, idx) => (
                      <div
                        key={`${idx}-${row[0]}`}
                        className={cn(
                          "grid grid-cols-3 px-2.5 py-1.5 font-mono text-[0.68rem]",
                          idx === 3
                            ? "bg-[#10B981]/10 font-medium text-[var(--text)]"
                            : "text-[var(--muted-strong)]"
                        )}
                      >
                        <span className="truncate pr-1">{row[0]}</span>
                        <span>{row[1]}</span>
                        <span className="text-[#A3E635]">{row[2]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Growing bar plot */}
                <div className="flex items-end justify-between gap-2 border border-[rgba(237,239,245,0.09)] bg-[#0B0E14] px-3 py-2">
                  {example.sheets.chartBars.map((bar) => (
                    <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
                      <div className="flex h-10 w-full items-end justify-center">
                        <div
                          className="w-full max-w-[22px] bg-gradient-to-t from-[#10B981] to-[#A3E635] transition-all duration-300"
                          style={{
                            height: `${Math.max(8, Math.round(bar.value * effectiveChartScale))}%`,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[0.58rem] text-[var(--muted)]">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
            <span className="truncate text-[var(--muted)]">{example.sheets.formulaNote}</span>
            <Link
              href="/apps/sheets"
              className="inline-flex shrink-0 items-center gap-1 text-[#10B981] transition-opacity hover:opacity-75"
            >
              <span>Abrir módulo</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3. LOOMA SLIDES PANE */}
        <div
          className={cn(
            "relative min-w-0 flex flex-col justify-between border-t-2 border-t-[#F97316] p-5 transition-all duration-500",
            showFull ? "min-h-[270px]" : "min-h-[164px]"
          )}
        >
          {/* Top-edge completion glow bar & subtle light bloom */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-500",
              slidesDone ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="mx-auto h-[2px] w-3/4 bg-gradient-to-r from-transparent via-[#FDBA74] to-transparent shadow-[0_0_16px_2px_rgba(249,115,22,0.85)]" />
            <div className="h-14 w-full bg-gradient-to-b from-[#F97316]/16 via-[#F97316]/5 to-transparent" />
          </div>

          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <AppEmblem app="slides" size={26} />
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[var(--text)]">
                    Looma Slides
                  </p>
                  <p className="truncate font-mono text-[0.64rem] text-[#F97316]">
                    {example.slides.fileName}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors",
                  slidesDone ? "text-[#FDBA74]" : "text-[var(--muted)]"
                )}
              >
                {slidesDone && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]"
                  />
                )}
                <span>{showFull ? (effectiveSlides < 3 ? "DISEÑANDO" : "LISTO") : "03"}</span>
              </span>
            </div>

            {!showFull ? (
              <p className="mt-4 text-xs leading-relaxed text-[var(--muted-strong)]">
                Láminas directivas conectadas en vivo al texto de Docs y a las métricas de Sheets.
              </p>
            ) : (
              <div className="mt-3.5 space-y-2">
                <p className="font-serif text-[1.12rem] text-[var(--text)]">
                  {example.slides.deckTitle}
                </p>
                <div className="space-y-2">
                  {example.slides.cards.slice(0, effectiveSlides).map((slide, idx) => (
                    <div
                      key={`${idx}-${slide.indexLabel}`}
                      className="border-l-2 border-[#F97316] bg-[#0D1018] px-3 py-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.78rem] font-medium text-[var(--text)]">
                          {slide.title}
                        </span>
                        <span className="font-mono text-[0.6rem] text-[#F97316]">
                          {slide.indexLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.7rem] text-[var(--muted-strong)]">
                        {slide.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
            <span className="text-[var(--muted)]">{effectiveSlides} / 3 láminas · .pptx</span>
            <Link
              href="/apps/slides"
              className="inline-flex items-center gap-1 text-[#F97316] transition-opacity hover:opacity-75"
            >
              <span>Abrir módulo</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
