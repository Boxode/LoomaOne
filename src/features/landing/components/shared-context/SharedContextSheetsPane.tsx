import type { SharedContextContent } from "@/features/landing/content";
import { AppEmblem } from "@/shared/ui";

interface Props {
  content: SharedContextContent;
}

export function SharedContextSheetsPane({ content }: Props) {
  return (
    <div
      data-thread-trigger="sheets-star"
      data-thread-card="sheets-star"
      className="shared-thread-card flex min-w-0 cursor-pointer flex-col justify-between border-t-2 border-t-[#10B981] bg-[#080A0F] p-5 transition-colors duration-200 sm:p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="sheets" size={26} />
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.72rem] font-semibold text-(--text)">
                Looma Sheets
              </p>
              <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#10B981]">
                ORIGEN · C2:C5
              </p>
            </div>
          </div>
          {content.scenarios.map((sc) => (
            <span
              key={sc.id}
              data-scenario-value={sc.id}
              className="shared-scenario-val rounded-[2px] border border-[rgba(163,230,53,0.34)] bg-[rgba(16,185,129,0.12)] px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-[#A3E635]"
            >
              {sc.sheetsDelta}
            </span>
          ))}
        </div>

        {/* Micro Grid Coordinate Table */}
        <div className="mt-4 overflow-hidden rounded-[3px] border border-[rgba(16,185,129,0.28)] bg-[#06100C]">
          <div className="grid grid-cols-[44px_1fr_auto] border-b border-[rgba(16,185,129,0.2)] bg-[#0A1812] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#6EE7B7]">
            <span>CEL</span>
            <span>MÉTRICA</span>
            <span>VALOR</span>
          </div>
          <div className="grid grid-cols-[44px_1fr_auto] items-center px-3 py-3 font-mono">
            <span className="text-[0.68rem] text-[#6EE7B7]">C6</span>
            <span className="text-xs text-(--muted-strong)">Total Q4</span>
            {content.scenarios.map((sc) => (
              <span
                key={sc.id}
                data-scenario-value={sc.id}
                className="shared-scenario-val text-xl font-semibold tracking-tight text-(--text) tabular-nums"
              >
                {sc.sheetsTotal}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-(--muted)">
        <span>=SUMA(C2:C5)</span>
        <span className="text-[#10B981]">EMISOR ACTIVO</span>
      </div>
    </div>
  );
}
