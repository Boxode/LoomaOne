"use client";

import { useState } from "react";
import type { JourneyContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";

interface SheetsDemoProps {
  demo: JourneyContent["sheetsDemo"];
}

export function SheetsNaturalFormulaDemo({ demo }: SheetsDemoProps) {
  const [selectedId, setSelectedId] = useState(demo.presets[0].id);
  const active = demo.presets.find((p) => p.id === selectedId) ?? demo.presets[0];

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] border-t-2 border-t-[#10B981] bg-[#080A0F]/95 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
      {/* Instrument Window Header */}
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[0.7rem] text-[#10B981]">
          <span className="h-1.5 w-1.5 bg-[#10B981]" aria-hidden="true" />
          <span>{demo.fileName}</span>
        </div>
        <span className="font-mono text-[0.62rem] uppercase tracking-widest text-[#A3E635]">
          fx · IA activa
        </span>
      </div>

      {/* Ruled Natural Language Formula Presets */}
      <div className="divide-y divide-[rgba(237,239,245,0.08)] border-b border-[rgba(237,239,245,0.12)] bg-[#07090E]">
        {demo.presets.map((preset, idx) => {
          const isCurrent = preset.id === active.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setSelectedId(preset.id)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2 text-left text-[0.73rem] transition-colors",
                isCurrent
                  ? "bg-[rgba(16,185,129,0.1)] text-(--text) shadow-[inset_2px_0_0_#10B981]"
                  : "text-(--muted-strong) hover:bg-[#0D1017] hover:text-(--text)"
              )}
            >
              <span className="truncate">{preset.naturalQuery}</span>
              <span className="shrink-0 font-mono text-[0.58rem] opacity-60 tabular-nums">
                {`0${idx + 1}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3 p-5 sm:p-6">
        {/* Formula Readout Strip */}
        <div className="rounded-[3px] border border-[rgba(16,185,129,0.3)] bg-[#06120E] px-3.5 py-2.5 font-mono text-[0.73rem]">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[#A3E635]">{active.formula}</span>
            <span className="shrink-0 text-sm font-semibold text-(--text) tabular-nums">
              {active.resultValue}
            </span>
          </div>
          <p className="mt-1 text-[0.62rem] text-(--muted)">{active.resultLabel}</p>
        </div>

        {/* Hairline Ledger Rows */}
        <div className="overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#06080B]">
          <div className="divide-y divide-[rgba(237,239,245,0.07)] font-mono text-[0.7rem]">
            {demo.rows.map((row) => (
              <div
                key={row.item}
                className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.06)] px-3 py-2 text-(--muted-strong)"
              >
                <span className="truncate pr-2">{row.region}</span>
                <span className="px-2 tabular-nums">{row.amount}</span>
                <span className="pl-2 text-right text-[#A3E635] tabular-nums">{row.margin}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
