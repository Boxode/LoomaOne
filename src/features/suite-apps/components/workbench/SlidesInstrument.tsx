"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AppWorkbenchSlidesData } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

const SLIDE_THEMES = [
  { id: "obsidian", labelEs: "Obsidiana", labelEn: "Obsidian" },
  { id: "starlight", labelEs: "Luz Estelar", labelEn: "Starlight" },
  { id: "editorial", labelEs: "Editorial", labelEn: "Editorial" },
] as const;

type SlideThemeId = (typeof SLIDE_THEMES)[number]["id"];

export function SlidesInstrument({ workbench }: { workbench: AppWorkbenchSlidesData }) {
  const { isSpanish } = useLocale();
  const [slideIdx, setSlideIdx] = useState(0);
  const [theme, setTheme] = useState<SlideThemeId>("obsidian");
  const current = workbench.slides[slideIdx] ?? workbench.slides[0];

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
      <WindowChrome
        title={workbench.fileName}
        badge="16:9 · SYNC ACTIVO"
        badgeTone="slides"
        app="slides"
        rightControls={
          <div className="flex flex-wrap items-center gap-1">
            {SLIDE_THEMES.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTheme(item.id)}
                  className={cn(
                    "cursor-pointer rounded-[3px] border px-2.5 py-1 font-mono text-[0.66rem] transition-colors",
                    active
                      ? "border-[#F97316] bg-[#F97316]/15 text-[#FB923C]"
                      : "border-[rgba(237,239,245,0.12)] bg-[#0E1118] text-[var(--muted-strong)] hover:text-[var(--text)]"
                  )}
                >
                  {isSpanish ? item.labelEs : item.labelEn}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="grid lg:grid-cols-[248px_1fr]">
        {/* Left Slide Filmstrip Index */}
        <aside className="border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-4 lg:border-r lg:border-b-0">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            Láminas del deck
          </p>
          <div className="mt-3 space-y-2">
            {workbench.slides.map((slide, idx) => {
              const isCurrent = idx === slideIdx;
              return (
                <button
                  key={slide.index}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setSlideIdx(idx)}
                  className={cn(
                    "w-full cursor-pointer rounded-[3px] border p-3 text-left transition-colors",
                    isCurrent
                      ? "border-[#F97316] bg-[#F97316]/12 text-[var(--text)]"
                      : "border-[rgba(237,239,245,0.1)] bg-[#080A0F] text-[var(--muted)] hover:border-[rgba(237,239,245,0.26)] hover:text-[var(--text)]"
                  )}
                >
                  <span className="block font-mono text-[0.65rem] text-[#F97316]">
                    Slide {slide.index}
                  </span>
                  <span className="mt-1 block truncate text-xs">{slide.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 space-y-1.5 border-t border-[rgba(237,239,245,0.08)] pt-4 font-mono text-[0.66rem]">
            <p className="text-[var(--muted)]">ORÍGENES ENLAZADOS</p>
            <p className="flex items-center gap-1.5 truncate text-[#22D3EE]">
              <Link2 size={11} aria-hidden="true" />
              <span>{workbench.sourceDoc}</span>
            </p>
            <p className="flex items-center gap-1.5 truncate text-[#10B981]">
              <Link2 size={11} aria-hidden="true" />
              <span>{workbench.sourceSheet}</span>
            </p>
          </div>
        </aside>

        {/* Right Live Artboard Stage */}
        <div className="flex flex-col justify-between bg-[#07090D] p-5 sm:p-8">
          <div
            className={cn(
              "flex min-h-[250px] flex-col justify-between border p-6 sm:p-8 transition-colors duration-300",
              theme === "obsidian" && "border-[rgba(249,115,22,0.4)] bg-[#0A0C12] text-[#EDEFF5]",
              theme === "starlight" && "border-[#18181B] bg-[#F2EFE9] text-[#0B0D12]",
              theme === "editorial" && "border-[rgba(237,239,245,0.22)] bg-[#111521] text-[#EDEFF5]"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  "font-mono text-[0.66rem] uppercase tracking-[0.14em]",
                  theme === "starlight" ? "text-[#C2410C]" : "text-[#F97316]"
                )}
              >
                LÁMINA {current.index} {"//"} {current.tag}
              </span>
              <span
                className={cn(
                  "border px-2.5 py-0.5 font-mono text-xs font-medium",
                  theme === "starlight"
                    ? "border-[#0B0D12]/25 bg-[#0B0D12] text-[#F2EFE9]"
                    : "border-[#F97316]/40 bg-[#F97316]/15 text-[#FB923C]"
                )}
              >
                {current.metricLabel}: {current.metricValue}
              </span>
            </div>

            <div className="my-6">
              <h3 className="font-serif text-[clamp(1.75rem,3.2vw,2.6rem)] leading-[1.06]">
                {current.title}
              </h3>
              <p
                className={cn(
                  "mt-3 max-w-[54ch] text-sm leading-relaxed",
                  theme === "starlight" ? "text-[#3F3B34]" : "text-[var(--muted-strong)]"
                )}
              >
                {current.subtitle}
              </p>
            </div>

            <div
              className={cn(
                "flex items-center justify-between border-t pt-3 font-mono text-[0.64rem]",
                theme === "starlight"
                  ? "border-[#0B0D12]/15 text-[#4E4A42]"
                  : "border-[rgba(237,239,245,0.1)] text-[var(--muted)]"
              )}
            >
              <span>{`${isSpanish ? "TEMA ACTIVO" : "ACTIVE THEME"}: ${theme.toUpperCase()}`}</span>
              <span>
                {isSpanish ? "DATO VIVO · CERO CAPTURAS" : "LIVE DATA · ZERO SCREENSHOTS"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
