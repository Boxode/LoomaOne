import type { SharedContextContent } from "@/features/landing/content";
import { AppEmblem } from "@/shared/ui";

interface Props {
  content: SharedContextContent;
}

export function SharedContextSlidesPane({ content }: Props) {
  return (
    <div
      data-thread-trigger="star-slides"
      data-thread-card="star-slides"
      className="shared-thread-card flex min-w-0 cursor-pointer flex-col justify-between border-t-2 border-t-[#F97316] bg-[#080A0F] p-5 transition-colors duration-200 sm:p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="slides" size={26} />
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.72rem] font-semibold text-(--text)">
                Looma Slides
              </p>
              <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#F97316]">
                LÁMINA 02 · EN VIVO
              </p>
            </div>
          </div>
          <span className="rounded-[2px] border border-[rgba(249,115,22,0.34)] bg-[rgba(249,115,22,0.09)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-[#FDBA74]">
            AUTO-SYNC
          </span>
        </div>

        {/* Precision 16:9 Dark Slide Canvas */}
        <div className="mt-4 rounded-[3px] border border-[rgba(249,115,22,0.32)] bg-[#120C08] p-4">
          <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#FDBA74]">
            <span>MÉTRICA CONECTADA</span>
            <span>02 / 06</span>
          </div>
          {content.scenarios.map((sc) => (
            <p
              key={sc.id}
              data-scenario-value={sc.id}
              className="shared-scenario-val mt-2 font-serif text-[1.42rem] leading-tight text-(--text)"
            >
              {sc.slideHeadline}
            </p>
          ))}
          {/* Minimal Architectural Trend Bar */}
          <div className="mt-3.5 grid grid-cols-4 gap-1.5 pt-2">
            <span className="h-1.5 bg-[rgba(249,115,22,0.28)]" />
            <span className="h-1.5 bg-[rgba(249,115,22,0.48)]" />
            <span className="h-1.5 bg-[rgba(249,115,22,0.72)]" />
            <span className="h-1.5 bg-[#F97316]" />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-(--muted)">
        <span>Deck_Socios.lsld</span>
        <span className="text-[#F97316]">SIN RE-EXPORTAR</span>
      </div>
    </div>
  );
}
