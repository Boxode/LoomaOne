import type { AppKey, CollaborationContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";
import { AppEmblem } from "@/shared/ui";
import { CollaborationCursorDriver } from "./CollaborationCursorDriver";

interface CollaborationSectionProps {
  content: CollaborationContent;
}

const CURSOR_STYLE: Record<AppKey, { badge: string; dot: string; tagText: string }> = {
  docs: {
    badge: "border-[#22D3EE]/50 bg-[#0A1A20] text-[#22D3EE]",
    dot: "bg-[#22D3EE]",
    tagText: "DOCS",
  },
  sheets: {
    badge: "border-[#10B981]/50 bg-[#071913] text-[#10B981]",
    dot: "bg-[#10B981]",
    tagText: "SHEETS",
  },
  slides: {
    badge: "border-[#F43F5E]/50 bg-[#1B0B14] text-[#FDA4AF]",
    dot: "bg-[#F43F5E]",
    tagText: "SLIDES",
  },
};

const DOC_STATUS_LABELS = ["Línea 1", "Línea 2", "Línea 3"] as const;
const SHEET_CELL_LABELS = ["Celda B1 activa", "Celda B2 activa", "Celda C3 activa"] as const;

/**
 * Section 4: Live collaboration simulation (Server Component + 0-DOM cursor driver).
 * 2026 Swiss Architectural × Hardware-Precision Instrument layout:
 * Asymmetric editorial header with a hairline operator roster console, paired with
 * a unified dual-pane Docs & Sheets live editing buffer driven via data-collab-step.
 */
export function CollaborationSection({ content }: CollaborationSectionProps) {
  const typingPrefix = content.typingLabel.replace(/\s*\d+.*$/, "");

  return (
    <section
      id="colaboracion"
      data-collab-step="0"
      aria-labelledby="collaboration-heading"
      className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      <CollaborationCursorDriver sectionId="colaboracion" />

      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
            <span className="inline-block h-2 w-2 bg-[#22D3EE]" aria-hidden="true" />
            <span className="text-[#22D3EE]">{content.telemetry}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>SINC_CRDT // 0 CONFLICTOS</span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
            />
            <span className="hidden text-[var(--muted-strong)] sm:inline">
              {content.collaborators.length} OPERADORES EN LÍNEA
            </span>
          </div>
        </div>

        {/* Asymmetric Header + Hairline Operator Roster Console */}
        <div className="relative grid gap-8 border-b border-[rgba(237,239,245,0.14)] pb-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-end lg:gap-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 right-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>

          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              PRESENCIA // MULTIUSUARIO
            </p>
            <h2
              id="collaboration-heading"
              className="mt-3 font-serif text-[2.4rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.45rem] lg:text-[3.75rem]"
            >
              {content.heading}
            </h2>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.04rem]">
              {content.subheadline}
            </p>
          </div>

          {/* Architectural Presence Roster Module */}
          <div className="overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em]">
              <span className="text-[var(--muted)]">SESIONES ACTIVAS</span>
              <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
                <span className="h-1.5 w-1.5 bg-[#22D3EE]" aria-hidden="true" />
                EN TIEMPO REAL
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.1)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {content.collaborators.map((person) => {
                const style = CURSOR_STYLE[person.tone];
                return (
                  <div key={person.name} className="flex items-center gap-2.5 px-3.5 py-3">
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border font-mono text-[0.68rem] font-semibold",
                        style.badge
                      )}
                    >
                      {person.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[var(--text)]">
                        {person.name}
                      </p>
                      <p className="truncate font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                        {person.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[rgba(237,239,245,0.1)] bg-[#06070B] px-3.5 py-2 font-mono text-[0.66rem] text-[#22D3EE]">
              <span className="inline-flex items-center gap-2 truncate">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#22D3EE]" />
                <span className="truncate">
                  {typingPrefix} <span className="collab-step-label-0">1…</span>
                  <span className="collab-step-label-1">2…</span>
                  <span className="collab-step-label-2">3…</span>
                </span>
              </span>
              <span className="shrink-0 text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                CURSOR VIVO
              </span>
            </div>
          </div>
        </div>

        {/* Unified Split Collaborative Instrument Chassis */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
          {/* Shared Session Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.13em]">
            <span className="text-[var(--text)]">ESPACIO COMPARTIDO // PROYECTO_LANZAMIENTO</span>
            <span className="text-[var(--muted)]">DOCS + SHEETS ENLAZADOS · REGLA CRDT ACTIVA</span>
          </div>

          {/* Hairline-Divided Collaborative Editors */}
          <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* PANE 01: SHARED DOC */}
            <div className="relative min-w-0 border-t-2 border-t-[#22D3EE] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <AppEmblem app="docs" size={26} />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#22D3EE]">
                      {content.docTitle}
                    </p>
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                      BUFFER DE TEXTO · EDITORA SOFÍA M.
                    </p>
                  </div>
                </div>
                <span className="rounded-[2px] border border-[rgba(34,211,238,0.28)] bg-[rgba(34,211,238,0.07)] px-2.5 py-1 font-mono text-[0.62rem] text-[var(--muted-strong)]">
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
                <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.08)] bg-[#0A0D14] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span>LN // CONTENIDO DEL DOCUMENTO</span>
                  <span>UTF-8</span>
                </div>

                <div className="divide-y divide-[rgba(237,239,245,0.07)] text-sm leading-relaxed">
                  {content.docLines.map((line, idx) => (
                    <div
                      key={line}
                      className={`collab-doc-row-${idx} flex items-center justify-between gap-3 px-3 py-3 text-[var(--muted-strong)] transition-all duration-500`}
                    >
                      <span className="w-6 shrink-0 font-mono text-[0.64rem] text-[var(--muted)] tabular-nums">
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
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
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
                        className={`collab-row-${idx} grid h-12 grid-cols-3 divide-x divide-[rgba(237,239,245,0.06)] items-center text-[var(--muted-strong)] transition-colors duration-500`}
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
                    className="collab-cursor-diego pointer-events-none absolute top-0 left-1/3 z-20 h-1/3 w-1/3 p-[3px] transition-all duration-[850ms] ease-[var(--ease-cosmic)]"
                  >
                    <div className="relative h-full w-full rounded-[2px] border-2 border-[#10B981] bg-[#10B981]/12">
                      {/* Corner cell handle square */}
                      <span className="absolute -right-[3px] -bottom-[3px] h-1.5 w-1.5 bg-[#10B981]" />
                      <span className="collab-diego-badge absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[2px] bg-[#10B981] px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.05em] text-[#05060A] transition-all duration-[850ms] ease-[var(--ease-cosmic)]">
                        Diego R.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Chassis Footer Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] px-4 py-3 font-mono text-[0.66rem] text-[var(--muted-strong)] sm:px-6">
            <span>BLOQUEO ATÓMICO POR LÍNEA Y CELDA · CERO COLISIONES ENTRE EQUIPO</span>
            <span className="text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              SYNC BIDIRECCIONAL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
