import type { CollaborationContent } from "@/features/landing/content";
import { AppEmblem } from "@/shared/ui";

const DOC_STATUS_LABELS = ["Línea 1", "Línea 2", "Línea 3"] as const;
const SHEET_CELL_LABELS = ["Celda B1 activa", "Celda B2 activa", "Celda C3 activa"] as const;

interface Props {
  content: CollaborationContent;
}

export function CollaborationChassis({ content }: Props) {
  return (
    <div className="mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
      {/* Shared Session Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.13em]">
        <span className="text-(--text)">ESPACIO COMPARTIDO // PROYECTO_LANZAMIENTO</span>
        <span className="text-(--muted)">DOCS + SHEETS ENLAZADOS · REGLA CRDT ACTIVA</span>
      </div>

      {/* Hairline-Divided Collaborative Editors */}
      <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* PANE 01: SHARED DOC */}
        <div className="relative min-w-0 border-t-2 border-t-[#22D3EE] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
            <div className="flex items-center gap-2.5">
              <AppEmblem app="docs" size={26} />
              <div>
                <p className="font-mono text-xs font-semibold text-[#22D3EE]">{content.docTitle}</p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
                  BUFFER DE TEXTO · EDITORA SOFÍA M.
                </p>
              </div>
            </div>
            <span className="rounded-[2px] border border-[rgba(34,211,238,0.28)] bg-[rgba(34,211,238,0.07)] px-2.5 py-1 font-mono text-[0.62rem] text-(--muted-strong)">
              2 editando ·{" "}
              <span className="text-[#22D3EE]">
                {DOC_STATUS_LABELS.map((label, idx) => (
                  <span key={label} className={`collab-step-label-${idx}`}>
                    {label}
                  </span>
                ))}
              </span>
            </span>
          </div>

          {/* Line-numbered Editorial Buffer */}
          <div className="mt-4 overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#06080D]">
            <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.08)] bg-[#0A0D14] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
              <span>LN // CONTENIDO DEL DOCUMENTO</span>
              <span>UTF-8</span>
            </div>

            <div className="divide-y divide-[rgba(237,239,245,0.07)] text-sm leading-relaxed">
              {content.docLines.map((line, idx) => (
                <div
                  key={line}
                  className={`collab-doc-row-${idx} flex items-center justify-between gap-3 px-3 py-3 text-(--muted-strong) transition-all duration-500`}
                >
                  <span className="w-6 shrink-0 font-mono text-[0.64rem] text-(--muted) tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="min-w-0 flex-1 text-[0.86rem]">
                    {line}
                    <span
                      aria-hidden="true"
                      className="collab-doc-caret ml-1 inline-block h-[1em] w-[2px] translate-y-[2px] bg-[#22D3EE] opacity-0 transition-opacity duration-300"
                    />
                  </p>
                  <span
                    aria-hidden="true"
                    className="collab-doc-tag pointer-events-none shrink-0 translate-y-0.5 rounded-[2px] bg-[#22D3EE] px-2 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-[#05060A] opacity-0 transition-all duration-500"
                  >
                    Sofía M.
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PANE 02: SHARED SHEET */}
        <div className="relative min-w-0 border-t-2 border-t-[#10B981] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
            <div className="flex items-center gap-2.5">
              <AppEmblem app="sheets" size={26} />
              <div>
                <p className="font-mono text-xs font-semibold text-[#10B981]">
                  {content.sheetTitle}
                </p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
                  MATRIZ DE CELDAS · OPERADOR DIEGO R.
                </p>
              </div>
            </div>
            <span className="rounded-[2px] border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.07)] px-2.5 py-1 font-mono text-[0.62rem] text-[#6EE7B7]">
              {SHEET_CELL_LABELS.map((label, idx) => (
                <span key={label} className={`collab-step-label-${idx}`}>
                  {label}
                </span>
              ))}
            </span>
          </div>

          {/* Ruled Column Header + 3-Row Interactive Coordinate Grid */}
          <div className="mt-4 overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#06090C]">
            <div className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.08)] border-b border-[rgba(237,239,245,0.1)] bg-[#09100E] font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#6EE7B7]">
              <span className="px-3 py-1.5">A // CONCEPTO</span>
              <span className="px-3 py-1.5">B // MONTO</span>
              <span className="px-3 py-1.5 text-right">C // ESTADO</span>
            </div>

            <div className="relative">
              <div className="divide-y divide-[rgba(237,239,245,0.08)] font-mono text-xs">
                {content.sheetRows.map((row, idx) => (
                  <div
                    key={row[0]}
                    className={`collab-row-${idx} grid h-12 grid-cols-3 divide-x divide-[rgba(237,239,245,0.06)] items-center text-(--muted-strong) transition-colors duration-500`}
                  >
                    <span className="truncate px-3">{row[0]}</span>
                    <span className="truncate px-3 tabular-nums">{row[1]}</span>
                    <span className="px-3 text-right text-[#A3E635]">{row[2]}</span>
                  </div>
                ))}
              </div>

              {/* Active Cell Selection Frame + Crisp Architectural Nameplate */}
              <div
                aria-hidden="true"
                className="collab-cursor-diego pointer-events-none absolute top-0 left-1/3 z-20 h-1/3 w-1/3 p-[3px] transition-all duration-850 ease-(--ease-cosmic)"
              >
                <div className="relative h-full w-full rounded-[2px] border-2 border-[#10B981] bg-[#10B981]/12">
                  {/* Corner cell handle square */}
                  <span className="absolute right-[-3px] bottom-[-3px] h-1.5 w-1.5 bg-[#10B981]" />
                  <span className="collab-diego-badge absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[2px] bg-[#10B981] px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-[#05060A] transition-all duration-850 ease-(--ease-cosmic)">
                    Diego R.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Chassis Footer Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] px-4 py-3 font-mono text-[0.66rem] text-(--muted-strong) sm:px-6">
        <span>BLOQUEO ATÓMICO POR LÍNEA Y CELDA · CERO COLISIONES ENTRE EQUIPO</span>
        <span className="text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
          SYNC BIDIRECCIONAL
        </span>
      </div>
    </div>
  );
}
