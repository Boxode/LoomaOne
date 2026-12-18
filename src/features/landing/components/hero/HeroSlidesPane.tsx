import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppEmblem } from "@/shared/ui";
import type { HeroScriptedExample } from "../../content";
import { cn } from "@/shared/lib/utils";

interface HeroSlidesPaneProps {
  example: HeroScriptedExample;
  showFull: boolean;
  slidesCount: number;
}

export function HeroSlidesPane({
  example,
  showFull,
  slidesCount: effectiveSlides,
}: HeroSlidesPaneProps) {
  const slidesDone = showFull && effectiveSlides >= 3;

  return (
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
        <div className="mx-auto h-[2px] w-3/4 bg-linear-to-r from-transparent via-[#FDBA74] to-transparent shadow-[0_0_16px_2px_rgba(249,115,22,0.85)]" />
        <div className="h-14 w-full bg-linear-to-b from-[#F97316]/16 via-[#F97316]/5 to-transparent" />
      </div>

      <div className="relative min-w-0">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="slides" size={26} />
            <div className="min-w-0">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-(--text)">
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
              slidesDone ? "text-[#FDBA74]" : "text-(--muted)"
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
          <p className="mt-4 text-xs leading-relaxed text-(--muted-strong)">
            Láminas directivas conectadas en vivo al texto de Docs y a las métricas de Sheets.
          </p>
        ) : (
          <div className="mt-3.5 space-y-2">
            <p className="font-serif text-[1.12rem] text-(--text)">{example.slides.deckTitle}</p>
            <div className="space-y-2">
              {example.slides.cards.slice(0, effectiveSlides).map((slide, idx) => (
                <div
                  key={`${idx}-${slide.indexLabel}`}
                  className="border-l-2 border-[#F97316] bg-[#0D1018] px-3 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.78rem] font-medium text-(--text)">{slide.title}</span>
                    <span className="font-mono text-[0.6rem] text-[#F97316]">
                      {slide.indexLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[0.7rem] text-(--muted-strong)">{slide.caption}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
        <span className="text-(--muted)">{effectiveSlides} / 3 láminas · .pptx</span>
        <Link
          href="/apps/slides"
          className="inline-flex items-center gap-1 text-[#F97316] transition-opacity hover:opacity-75"
        >
          <span>Abrir módulo</span>
          <ArrowUpRight size={11} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
