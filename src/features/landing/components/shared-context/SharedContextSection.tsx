import type { SharedContextContent } from "@/features/landing/content";
import { AppEmblem, LoomaStar } from "@/shared/ui";
import { SharedContextDriver } from "./SharedContextDriver";

interface SharedContextSectionProps {
  content: SharedContextContent;
}

const THREAD_META: Record<string, { code: string; dotColor: string; routeLabel: string }> = {
  "sheets-star": {
    code: "TR-01",
    dotColor: "#10B981",
    routeLabel: "SHEETS [C2:C5] ──▶ NÚCLEO",
  },
  "star-docs": {
    code: "TR-02",
    dotColor: "#22D3EE",
    routeLabel: "NÚCLEO ──▶ DOCS [CITA]",
  },
  "star-slides": {
    code: "TR-03",
    dotColor: "#F97316",
    routeLabel: "NÚCLEO ──▶ SLIDES [02]",
  },
};

/**
 * Section 3: "Looma One" — Architectural Shared Memory Bus.
 * 2026 Swiss Hardware-Precision redesign:
 * Asymmetric editorial header + mechanical scenario keycaps, integrated into a single
 * 1px hairline-ruled routing console with an orthogonal schematic trace bus across
 * Sheets (origin), Docs (synced citation), and Slides (live frame).
 */
export function SharedContextSection({ content }: SharedContextSectionProps) {
  const defaultScenarioId = content.scenarios[0]?.id ?? "base";
  const defaultThreadId = content.threads[0]?.id ?? "sheets-star";

  return (
    <section
      id="contexto"
      data-scenario={defaultScenarioId}
      data-thread={defaultThreadId}
      aria-labelledby="shared-context-heading"
      className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      <SharedContextDriver sectionId="contexto" />

      {/* Subtle architectural drafting grid backdrop (no blurry SaaS blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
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
            <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
            <span className="text-[var(--ai-star)]">{content.telemetry}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>BUS_MEMORIA // 0x04A</span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
            />
            <span className="hidden text-[var(--muted-strong)] sm:inline">
              PROPAGACIÓN EN TIEMPO REAL
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Header + Mechanical Scenario Switch Rack */}
        <div className="relative grid gap-8 border-b border-[rgba(237,239,245,0.14)] pb-10 lg:grid-cols-[1fr_minmax(460px,540px)] lg:items-end lg:gap-10">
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
              ARQUITECTURA // CONTEXTO ÚNICO
            </p>
            <h2
              id="shared-context-heading"
              className="mt-3 font-serif text-[2.45rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.6rem] lg:text-[4rem]"
            >
              {content.heading}
            </h2>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.06rem]">
              {content.subheadline}
            </p>
          </div>

          {/* Tactile Scenario Control Rack */}
          <div className="rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] p-3.5 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] pb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
              <span className="text-[var(--muted)]">SIMULADOR // CELDA C2:C5</span>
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
              {content.scenarios.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  data-scenario-btn={item.id}
                  aria-pressed={idx === 0}
                  className="shared-scenario-btn group flex cursor-pointer items-center justify-between gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0E1118] px-3 py-2.5 text-left font-mono text-[0.72rem] text-[var(--muted-strong)] transition-all hover:border-[rgba(237,239,245,0.34)] hover:text-[var(--text)]"
                >
                  <span className="flex items-center gap-2">
                    <span className="shrink-0 text-[0.62rem] opacity-65 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-[0.76rem] font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Architectural Memory Bus Chassis */}
        <div className="relative mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
          {/* Top Switchboard Bar: AI Core Module + 3 Orthogonal Route Selectors */}
          <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] lg:grid-cols-[230px_1fr] lg:divide-x lg:divide-y-0">
            {/* Core Star Origin Tile */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[rgba(255,244,224,0.38)] bg-[#07090E]">
                  <LoomaStar size={18} glow />
                </div>
                <div>
                  <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[var(--ai-star)]">
                    NÚCLEO_IA
                  </p>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    MEMORIA COMPARTIDA
                  </p>
                </div>
              </div>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[rgba(237,239,245,0.34)] lg:hidden">
                BUS
              </span>
            </div>

            {/* 3 Hairline-Ruled Thread Selector Tabs */}
            <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {content.threads.map((thread, idx) => {
                const meta = THREAD_META[thread.id] ?? {
                  code: `TR-0${idx + 1}`,
                  dotColor: "#FFF4E0",
                  routeLabel: thread.label,
                };
                return (
                  <button
                    key={thread.id}
                    type="button"
                    data-thread-trigger={thread.id}
                    data-thread-btn={thread.id}
                    aria-pressed={idx === 0}
                    className="shared-thread-btn flex cursor-pointer flex-col justify-between gap-1.5 px-4 py-3 text-left text-[var(--muted-strong)] transition-colors hover:bg-[#111520] hover:text-[var(--text)]"
                  >
                    <div className="flex w-full items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] opacity-75">
                      <span>{meta.code}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5"
                        style={{ backgroundColor: meta.dotColor }}
                      />
                    </div>
                    <span className="font-mono text-[0.72rem] leading-snug">{thread.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signal Telemetry Readout Strip */}
          <div
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#06070B] px-4 py-2.5"
          >
            <div className="flex items-center gap-2.5 text-xs text-[var(--muted-strong)]">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
                TRAZA //
              </span>
              {content.threads.map((thread) => (
                <span
                  key={thread.id}
                  data-thread-detail={thread.id}
                  className="shared-thread-detail text-xs text-[var(--text)]"
                >
                  {thread.detail}
                </span>
              ))}
            </div>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              ACTUALIZACIÓN ATÓMICA
            </span>
          </div>

          {/* Orthogonal PCB / Drafting Schematic Bus (Desktop md+) */}
          <div className="hidden border-b border-[rgba(237,239,245,0.12)] bg-[#07090E] md:block">
            <div className="relative mx-auto flex flex-col items-center pt-4">
              {/* Bus Origin Header Chip */}
              <div className="relative z-10 inline-flex items-center gap-2 rounded-[3px] border border-[rgba(255,244,224,0.34)] bg-[#0B0E14] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
                <LoomaStar size={13} glow />
                <span>ESTRELLA LOOMA · HUB CENTRAL</span>
              </div>

              <svg
                viewBox="0 0 1200 74"
                fill="none"
                aria-hidden="true"
                className="block h-[74px] w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="loom-sheets-star"
                    x1="600"
                    y1="36"
                    x2="200"
                    y2="72"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                  <linearGradient
                    id="loom-star-docs"
                    x1="600"
                    y1="36"
                    x2="600"
                    y2="72"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient
                    id="loom-star-slides"
                    x1="600"
                    y1="36"
                    x2="1000"
                    y2="72"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>

                {/* Subtle inactive guide grid */}
                <line
                  x1="200"
                  y1="36"
                  x2="1000"
                  y2="36"
                  stroke="rgba(237,239,245,0.08)"
                  strokeWidth="1"
                />

                {/* Static Upper Feed Stem: Estrella Looma Hub (600,4) -> Central Distributor Square (600,36) */}
                <path d="M 600 4 V 36" stroke="rgba(255,244,224,0.28)" strokeWidth="1.2" />

                {/* Base Orthogonal Traces all originating OUTWARD from central square (600, 36) */}
                {/* Green -> Left (Looma Sheets) */}
                <path
                  d="M 600 36 H 200 V 72"
                  stroke="url(#loom-sheets-star)"
                  data-thread-trigger="sheets-star"
                  data-thread-path="sheets-star"
                  className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
                />
                {/* Blue -> Center Down (Looma Docs) */}
                <path
                  d="M 600 36 V 72"
                  stroke="url(#loom-star-docs)"
                  data-thread-trigger="star-docs"
                  data-thread-path="star-docs"
                  className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
                />
                {/* Red -> Right (Looma Slides) */}
                <path
                  d="M 600 36 H 1000 V 72"
                  stroke="url(#loom-star-slides)"
                  data-thread-trigger="star-slides"
                  data-thread-path="star-slides"
                  className="shared-thread-path pointer-events-auto cursor-pointer transition-all duration-300"
                />

                {/* Outward Single-Pulse Dashes: Green LEFT, Blue CENTER, Red RIGHT */}
                <path
                  d="M 600 36 H 200 V 72"
                  pathLength={100}
                  stroke="#34D399"
                  strokeWidth="2.4"
                  strokeLinecap="butt"
                  className="shared-bus-energy pointer-events-none"
                />
                <path
                  d="M 600 36 V 72"
                  pathLength={100}
                  stroke="#38BDF8"
                  strokeWidth="2.4"
                  strokeLinecap="butt"
                  className="shared-bus-energy-center pointer-events-none"
                />
                <path
                  d="M 600 36 H 1000 V 72"
                  pathLength={100}
                  stroke="#FB923C"
                  strokeWidth="2.4"
                  strokeLinecap="butt"
                  className="shared-bus-energy pointer-events-none"
                />

                {/* Central Distributor Square */}
                <rect
                  x="596"
                  y="32"
                  width="8"
                  height="8"
                  fill="#0B0E14"
                  stroke="#FFF4E0"
                  strokeWidth="1.4"
                />

                {/* Destination Connector Pads */}
                <rect x="196" y="66" width="8" height="8" fill="#10B981" />
                <rect x="596" y="66" width="8" height="8" fill="#22D3EE" />
                <rect x="996" y="66" width="8" height="8" fill="#F97316" />
              </svg>
            </div>
          </div>

          {/* 3 Hairline-Divided Workspace Panes Inside Same Chassis */}
          <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* PANE 01: LOOMA SHEETS (Origin) */}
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
                      <p className="truncate font-mono text-[0.72rem] font-semibold text-[var(--text)]">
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
                    <span className="text-xs text-[var(--muted-strong)]">Total Q4</span>
                    {content.scenarios.map((sc) => (
                      <span
                        key={sc.id}
                        data-scenario-value={sc.id}
                        className="shared-scenario-val text-xl font-semibold tracking-tight text-[var(--text)] tabular-nums"
                      >
                        {sc.sheetsTotal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-[var(--muted)]">
                <span>=SUMA(C2:C5)</span>
                <span className="text-[#10B981]">EMISOR ACTIVO</span>
              </div>
            </div>

            {/* PANE 02: LOOMA DOCS (Synchronized Citation) */}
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
                      <p className="truncate font-mono text-[0.72rem] font-semibold text-[var(--text)]">
                        Looma Docs
                      </p>
                      <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#22D3EE]">
                        CITA SINCRONIZADA
                      </p>
                    </div>
                  </div>
                  <span className="rounded-[2px] border border-[rgba(34,211,238,0.32)] bg-[rgba(34,211,238,0.08)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#22D3EE]">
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
                      className="shared-scenario-val text-[0.84rem] leading-relaxed text-[var(--text)]"
                    >
                      {sc.docSummary}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-[var(--muted)]">
                <span>Resumen_Q4.ldoc</span>
                <span className="text-[#22D3EE]">LECTOR EN VIVO</span>
              </div>
            </div>

            {/* PANE 03: LOOMA SLIDES (Live Frame 02) */}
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
                      <p className="truncate font-mono text-[0.72rem] font-semibold text-[var(--text)]">
                        Looma Slides
                      </p>
                      <p className="truncate font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#F97316]">
                        LÁMINA 02 · EN VIVO
                      </p>
                    </div>
                  </div>
                  <span className="rounded-[2px] border border-[rgba(249,115,22,0.34)] bg-[rgba(249,115,22,0.09)] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#FDBA74]">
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
                      className="shared-scenario-val mt-2 font-serif text-[1.42rem] leading-tight text-[var(--text)]"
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

              <div className="mt-5 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] text-[var(--muted)]">
                <span>Deck_Socios.lsld</span>
                <span className="text-[#F97316]">SIN RE-EXPORTAR</span>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Summary Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.14)] bg-[#06070B] px-4 py-3 font-mono text-[0.68rem] text-[var(--muted-strong)] sm:px-6">
            <span>{content.coreMessage}</span>
            <span className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              CONTEXTO COMPARTIDO · CERO COPIA MANUAL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
