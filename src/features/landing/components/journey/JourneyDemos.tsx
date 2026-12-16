"use client";

import { useState } from "react";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import type { JourneyContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";

interface DocsDemoProps {
  demo: JourneyContent["docsDemo"];
}

export function DocsInlineDemo({ demo }: DocsDemoProps) {
  const [status, setStatus] = useState<"diff" | "accepted" | "rejected">("diff");

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] border-t-2 border-t-[#22D3EE] bg-[#080A0F]/95 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
      {/* Instrument Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[0.7rem] text-[#22D3EE]">
          <span className="h-1.5 w-1.5 bg-[#22D3EE]" aria-hidden="true" />
          <span>{demo.fileName}</span>
        </div>
        <span className="rounded-[2px] border border-[rgba(34,211,238,0.3)] bg-[rgba(34,211,238,0.08)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#22D3EE]">
          {demo.promptChip}
        </span>
      </div>

      {/* Live Diff Buffer */}
      <div className="space-y-3 p-5 text-left text-[0.86rem] leading-relaxed sm:p-6">
        {status === "diff" && (
          <>
            <div className="rounded-[3px] border border-[rgba(244,63,94,0.24)] border-l-2 border-l-[#F43F5E] bg-[rgba(244,63,94,0.06)] px-3.5 py-2.5 text-[var(--muted)] line-through">
              {demo.originalText}
            </div>
            <div className="rounded-[3px] border border-[rgba(34,211,238,0.3)] border-l-2 border-l-[#22D3EE] bg-[#07131B] px-3.5 py-2.5 text-[var(--text)]">
              {demo.proposedText}
            </div>
          </>
        )}

        {status === "accepted" && (
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#22D3EE]">
              <Check size={12} aria-hidden="true" />
              {demo.acceptedBadge}
            </span>
            <p className="rounded-[3px] border border-[rgba(34,211,238,0.34)] border-l-2 border-l-[#22D3EE] bg-[#07131B] px-3.5 py-2.5 text-[var(--text)]">
              {demo.proposedText}
            </p>
          </div>
        )}

        {status === "rejected" && (
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              <X size={12} aria-hidden="true" />
              {demo.rejectedBadge}
            </span>
            <p className="rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#0C0F16] px-3.5 py-2.5 text-[var(--muted-strong)]">
              {demo.originalText}
            </p>
          </div>
        )}
      </div>

      {/* Mechanical Action Rail */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {status === "diff" ? (
            <>
              <button
                type="button"
                onClick={() => setStatus("accepted")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[#22D3EE] bg-[#22D3EE] px-3.5 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#05060A] transition-opacity hover:opacity-90"
              >
                <Check size={12} aria-hidden="true" />
                <span>{demo.acceptLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setStatus("rejected")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0E1118] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[rgba(237,239,245,0.4)]"
              >
                <X size={12} aria-hidden="true" />
                <span>{demo.rejectLabel}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setStatus("diff")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0E1118] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>{demo.resetLabel}</span>
            </button>
          )}
        </div>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
          {"DIFF // INLINE"}
        </span>
      </div>
    </div>
  );
}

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
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#A3E635]">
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
                  ? "bg-[rgba(16,185,129,0.1)] text-[var(--text)] shadow-[inset_2px_0_0_#10B981]"
                  : "text-[var(--muted-strong)] hover:bg-[#0D1017] hover:text-[var(--text)]"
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
            <span className="shrink-0 text-sm font-semibold text-[var(--text)] tabular-nums">
              {active.resultValue}
            </span>
          </div>
          <p className="mt-1 text-[0.62rem] text-[var(--muted)]">{active.resultLabel}</p>
        </div>

        {/* Hairline Ledger Rows */}
        <div className="overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#06080B]">
          <div className="divide-y divide-[rgba(237,239,245,0.07)] font-mono text-[0.7rem]">
            {demo.rows.map((row) => (
              <div
                key={row.item}
                className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.06)] px-3 py-2 text-[var(--muted-strong)]"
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

interface SlidesDemoProps {
  demo: JourneyContent["slidesDemo"];
}

export function SlidesBrandDemo({ demo }: SlidesDemoProps) {
  const [theme, setTheme] = useState<"obsidian" | "starlight">("obsidian");
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = demo.slides[slideIdx] ?? demo.slides[0];

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] border-t-2 border-t-[#F97316] bg-[#080A0F]/95 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
      {/* Instrument Window Header + Mechanical Theme Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[0.7rem] text-[#F97316]">
          <span className="h-1.5 w-1.5 bg-[#F97316]" aria-hidden="true" />
          <span>{demo.fileName}</span>
        </div>
        <div className="flex items-center divide-x divide-[rgba(237,239,245,0.14)] overflow-hidden rounded-[2px] border border-[rgba(237,239,245,0.16)] bg-[#07090E]">
          {demo.themes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={theme === item.id}
              onClick={() => setTheme(item.id)}
              className={cn(
                "cursor-pointer px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] transition-colors",
                theme === item.id
                  ? "bg-[rgba(249,115,22,0.18)] text-[#FDBA74]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-[rgba(237,239,245,0.08)] bg-[#06070B] px-4 py-2 font-mono text-[0.62rem] text-[var(--muted)]">
        {demo.sourceDocSnippet}
      </div>

      {/* Live Precision Slide Frame */}
      <div className="p-5 sm:p-6">
        <div
          className={cn(
            "rounded-[3px] border p-5 transition-colors duration-300",
            theme === "obsidian"
              ? "border-[rgba(249,115,22,0.34)] bg-[#120C08]"
              : "border-[rgba(255,244,224,0.34)] bg-[#171210]"
          )}
        >
          <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ai-star)]">
              <Sparkles size={11} aria-hidden="true" />
              {`LÁMINA ${currentSlide.index}`}
            </span>
            <span className="font-semibold text-[#F97316] tabular-nums">{currentSlide.metric}</span>
          </div>
          <h4 className="mt-2.5 font-serif text-[1.5rem] leading-tight text-[var(--text)]">
            {currentSlide.title}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-strong)]">
            {currentSlide.subtitle}
          </p>
        </div>
      </div>

      {/* Hairline Slide Rail Switcher */}
      <div className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.12)] border-t border-[rgba(237,239,245,0.12)] bg-[#06070B]">
        {demo.slides.map((s, idx) => (
          <button
            key={s.index}
            type="button"
            aria-pressed={slideIdx === idx}
            onClick={() => setSlideIdx(idx)}
            className={cn(
              "cursor-pointer py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.08em] transition-colors",
              slideIdx === idx
                ? "bg-[rgba(249,115,22,0.12)] text-[#FDBA74] shadow-[inset_0_2px_0_#F97316]"
                : "text-[var(--muted)] hover:bg-[#0D1017] hover:text-[var(--text)]"
            )}
          >
            {`Slide ${s.index}`}
          </button>
        ))}
      </div>
    </div>
  );
}
