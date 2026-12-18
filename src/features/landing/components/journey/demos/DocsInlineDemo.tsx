"use client";

import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { JourneyContent } from "@/features/landing/content";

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
            <div className="rounded-[3px] border border-[rgba(244,63,94,0.24)] border-l-2 border-l-[#F43F5E] bg-[rgba(244,63,94,0.06)] px-3.5 py-2.5 text-(--muted) line-through">
              {demo.originalText}
            </div>
            <div className="rounded-[3px] border border-[rgba(34,211,238,0.3)] border-l-2 border-l-[#22D3EE] bg-[#07131B] px-3.5 py-2.5 text-(--text)">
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
            <p className="rounded-[3px] border border-[rgba(34,211,238,0.34)] border-l-2 border-l-[#22D3EE] bg-[#07131B] px-3.5 py-2.5 text-(--text)">
              {demo.proposedText}
            </p>
          </div>
        )}

        {status === "rejected" && (
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
              <X size={12} aria-hidden="true" />
              {demo.rejectedBadge}
            </span>
            <p className="rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#0C0F16] px-3.5 py-2.5 text-(--muted-strong)">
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
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0E1118] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-[rgba(237,239,245,0.4)]"
              >
                <X size={12} aria-hidden="true" />
                <span>{demo.rejectLabel}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setStatus("diff")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0E1118] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>{demo.resetLabel}</span>
            </button>
          )}
        </div>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
          {"DIFF // INLINE"}
        </span>
      </div>
    </div>
  );
}
