import type { SharedContextContent } from "@/features/landing/content";
import { AppEmblem } from "@/shared/ui";

interface Props {
  content: SharedContextContent;
}

export function SharedContextDocsPane({ content }: Props) {
  return (
    <div
      data-thread-trigger="star-docs"
      data-thread-card="star-docs"
      className="shared-thread-card flex min-w-0 cursor-pointer flex-col justify-between border-t-2 border-t-[#22D3EE] bg-[#080A0F] p-5 transition-colors duration-200 sm:p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="docs" size={26} />
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.72rem] font-semibold text-(--text)">
                Looma Docs
              </p>
              <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#22D3EE]">
                CITA SINCRONIZADA
              </p>
            </div>
          </div>
          <span className="rounded-[2px] border border-[rgba(34,211,238,0.32)] bg-[rgba(34,211,238,0.08)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-[#22D3EE]">
            ENLAZADO
          </span>
        </div>

        <div className="mt-4 rounded-[3px] border border-[rgba(34,211,238,0.22)] border-l-2 border-l-[#22D3EE] bg-[#071117] p-3.5">
          <div className="mb-2 flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#67E8F9]">
            <span>RESUMEN EJECUTIVO</span>
            <span>[REF:C6]</span>
          </div>
          {content.scenarios.map((sc) => (
            <p
              key={sc.id}
              data-scenario-value={sc.id}
              className="shared-scenario-val text-[0.84rem] leading-relaxed text-(--text)"
            >
              {sc.docSummary}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-(--muted)">
        <span>Resumen_Q4.ldoc</span>
        <span className="text-[#22D3EE]">LECTOR EN VIVO</span>
      </div>
    </div>
  );
}
