"use client";

import { useState } from "react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AppWorkbenchSheetsData } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

export function SheetsInstrument({ workbench }: { workbench: AppWorkbenchSheetsData }) {
  const { isSpanish } = useLocale();
  const [scenarioId, setScenarioId] = useState(workbench.scenarios[0].id);
  const active = workbench.scenarios.find((s) => s.id === scenarioId) ?? workbench.scenarios[0];

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
      <WindowChrome
        title={workbench.fileName}
        badge={workbench.linkedDeck}
        badgeTone="sheets"
        app="sheets"
      />

      {/* Interactive Natural Language Formula Bar */}
      <div className="grid border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] sm:grid-cols-[90px_1fr_180px]">
        <div className="flex items-center border-b border-[rgba(237,239,245,0.08)] px-4 py-2.5 font-mono text-xs text-[#10B981] sm:border-r sm:border-b-0">
          fx · D2:D5
        </div>
        <div className="flex items-center overflow-x-auto px-4 py-2.5 font-mono text-xs text-[#A3E635]">
          {active.formula}
        </div>
        <div className="flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] bg-[#07090D] px-4 py-2.5 font-mono text-xs sm:border-t-0 sm:border-l">
          <span className="text-[var(--muted)]">OUT</span>
          <span className="font-semibold text-[var(--text)]">{active.summaryValue}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[270px_1fr]">
        {/* Left Query Scenarios Selector */}
        <aside className="border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-4 lg:border-r lg:border-b-0">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            {isSpanish ? "Consultas en español" : "Natural-language queries"}
          </p>
          <div className="mt-3 space-y-2">
            {workbench.scenarios.map((scenario, idx) => {
              const isCurrent = scenario.id === active.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setScenarioId(scenario.id)}
                  className={cn(
                    "w-full cursor-pointer rounded-[3px] border p-3 text-left transition-colors",
                    isCurrent
                      ? "border-[#10B981] bg-[#10B981]/12 text-[var(--text)]"
                      : "border-[rgba(237,239,245,0.1)] bg-[#080A0F] text-[var(--muted-strong)] hover:border-[rgba(237,239,245,0.26)]"
                  )}
                >
                  <span className="block font-mono text-[0.62rem] text-[#10B981]">
                    QUERY // 0{idx + 1}
                  </span>
                  <span className="mt-1 block text-xs leading-snug">{scenario.prompt}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 font-mono text-[0.66rem] text-[var(--muted)]">{active.summaryLabel}</p>
        </aside>

        {/* Right Spreadsheet Grid & Linked Trend Plot */}
        <div className="grid gap-0 md:grid-cols-[1.45fr_1fr]">
          <div className="border-b border-[rgba(237,239,245,0.1)] md:border-r md:border-b-0">
            <div className="grid grid-cols-[36px_1.3fr_1fr_0.9fr] border-b border-[rgba(237,239,245,0.1)] bg-[#0C0F16] font-mono text-[0.65rem] text-[var(--muted)]">
              <div className="border-r border-[rgba(237,239,245,0.08)] py-2 text-center">#</div>
              <div className="border-r border-[rgba(237,239,245,0.08)] px-3 py-2">A · LÍNEA</div>
              <div className="border-r border-[rgba(237,239,245,0.08)] px-3 py-2">B · Q1</div>
              <div className="px-3 py-2 text-right">C · VAR</div>
            </div>

            <div className="divide-y divide-[rgba(237,239,245,0.07)] font-mono text-xs">
              {active.rows.map((row, idx) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[36px_1.3fr_1fr_0.9fr] bg-[#080A0F] hover:bg-white/[0.02]"
                >
                  <div className="border-r border-[rgba(237,239,245,0.08)] py-3 text-center text-[var(--muted)]">
                    {idx + 1}
                  </div>
                  <div className="truncate border-r border-[rgba(237,239,245,0.08)] px-3 py-3 text-[var(--text)]">
                    {row.label}
                  </div>
                  <div className="border-r border-[rgba(237,239,245,0.08)] px-3 py-3 text-[var(--muted-strong)]">
                    {row.q1}
                  </div>
                  <div className="px-3 py-3 text-right font-medium text-[#A3E635]">{row.delta}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#07090D] p-5">
            <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.08)] pb-2.5">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                Serie sincronizada
              </span>
              <span className="font-mono text-[0.65rem] text-[#10B981]">M1 — M4</span>
            </div>

            <div className="mt-5 flex h-36 items-end gap-3 border-b border-[rgba(237,239,245,0.12)] pb-3">
              {active.bars.map((pct, index) => (
                <div key={index} className="flex h-full flex-1 flex-col items-center gap-1.5">
                  <span className="font-mono text-[0.6rem] text-[var(--muted)]">{pct}%</span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full bg-gradient-to-t from-[#10B981] to-[#A3E635] transition-all duration-300"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[0.64rem] text-[var(--text)]">M{index + 1}</span>
                </div>
              ))}
            </div>

            <p className="mt-3 font-mono text-[0.64rem] text-[var(--muted)]">
              SYNC // PUBLICADO EN SLIDE 02 Y DOCS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
