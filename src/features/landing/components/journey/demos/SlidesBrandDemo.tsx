"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { JourneyContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";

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
                  : "text-(--muted) hover:text-(--text)"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-[rgba(237,239,245,0.08)] bg-[#06070B] px-4 py-2 font-mono text-[0.62rem] text-(--muted)">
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
            <span className="inline-flex items-center gap-1.5 text-(--ai-star)">
              <Sparkles size={11} aria-hidden="true" />
              {`LÁMINA ${currentSlide.index}`}
            </span>
            <span className="font-semibold text-[#F97316] tabular-nums">{currentSlide.metric}</span>
          </div>
          <h4 className="mt-2.5 font-serif text-[1.5rem] leading-tight text-(--text)">
            {currentSlide.title}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-(--muted-strong)">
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
                : "text-(--muted) hover:bg-[#0D1017] hover:text-(--text)"
            )}
          >
            {`Slide ${s.index}`}
          </button>
        ))}
      </div>
    </div>
  );
}
