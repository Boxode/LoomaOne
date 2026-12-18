import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppEmblem } from "@/shared/ui";
import type { HeroScriptedExample } from "../../content";
import { cn } from "@/shared/lib/utils";

interface HeroSheetsPaneProps {
  example: HeroScriptedExample;
  showFull: boolean;
  rows: number;
  chartScale: number;
}

export function HeroSheetsPane({
  example,
  showFull,
  rows: effectiveRows,
  chartScale: effectiveChartScale,
}: HeroSheetsPaneProps) {
  const sheetsDone = showFull && effectiveRows >= 4 && effectiveChartScale >= 0.99;

  return (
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
        <div className="mx-auto h-[2px] w-3/4 bg-linear-to-r from-transparent via-[#6EE7B7] to-transparent shadow-[0_0_16px_2px_rgba(16,185,129,0.85)]" />
        <div className="h-14 w-full bg-linear-to-b from-[#10B981]/16 via-[#10B981]/5 to-transparent" />
      </div>

      <div className="relative min-w-0">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="sheets" size={26} />
            <div className="min-w-0">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-(--text)">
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
              sheetsDone ? "text-[#6EE7B7]" : "text-(--muted)"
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
          <p className="mt-4 text-xs leading-relaxed text-(--muted-strong)">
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
                        ? "bg-[#10B981]/10 font-medium text-(--text)"
                        : "text-(--muted-strong)"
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
                      className="w-full max-w-[22px] bg-linear-to-t from-[#10B981] to-[#A3E635] transition-all duration-300"
                      style={{
                        height: `${Math.max(8, Math.round(bar.value * effectiveChartScale))}%`,
                      }}
                    />
                  </div>
                  <span className="font-mono text-[0.58rem] text-(--muted)">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
        <span className="truncate text-(--muted)">{example.sheets.formulaNote}</span>
        <Link
          href="/apps/sheets"
          className="inline-flex shrink-0 items-center gap-1 text-[#10B981] transition-opacity hover:opacity-75"
        >
          <span>Abrir módulo</span>
          <ArrowUpRight size={11} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
