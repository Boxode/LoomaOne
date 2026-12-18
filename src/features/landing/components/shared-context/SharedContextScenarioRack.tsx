import type { SharedContextContent } from "@/features/landing/content";

interface Props {
  scenarios: SharedContextContent["scenarios"];
}

export function SharedContextScenarioRack({ scenarios }: Props) {
  return (
    <div className="rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
        <span className="text-(--muted)">SIMULADOR // CELDA C2:C5</span>
        <span className="inline-flex items-center gap-1.5 text-[#10B981]">
          <span className="h-1.5 w-1.5 bg-[#10B981]" aria-hidden="true" />
          EN VIVO
        </span>
      </div>

      <div
        role="group"
        aria-label="Simular cambio en contexto compartido"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
      >
        {scenarios.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            data-scenario-btn={item.id}
            aria-pressed={idx === 0}
            className="shared-scenario-btn group flex cursor-pointer items-center justify-between gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0E1118] px-3 py-2.5 text-left font-mono text-[0.72rem] text-(--muted-strong) transition-all hover:border-[rgba(237,239,245,0.34)] hover:text-(--text)"
          >
            <span className="flex items-center gap-2">
              <span className="shrink-0 text-[0.62rem] opacity-65 tabular-nums">0{idx + 1}</span>
              <span className="font-sans text-[0.76rem] font-medium whitespace-nowrap">
                {item.label}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
