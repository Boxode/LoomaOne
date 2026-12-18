import type { SharedContextContent } from "@/features/landing/content";
import { LoomaStar } from "@/shared/ui";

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

interface Props {
  content: SharedContextContent;
}

export function SharedContextSwitchboard({ content }: Props) {
  return (
    <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] lg:grid-cols-[230px_1fr] lg:divide-x lg:divide-y-0">
      {/* Core Star Origin Tile */}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[rgba(255,244,224,0.38)] bg-[#07090E]">
            <LoomaStar size={18} glow />
          </div>
          <div>
            <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-(--ai-star)">
              NÚCLEO_IA
            </p>
            <p className="font-mono text-[0.58rem] uppercase tracking-widest text-(--muted)">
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
              className="shared-thread-btn flex cursor-pointer flex-col justify-between gap-1.5 px-4 py-3 text-left text-(--muted-strong) transition-colors hover:bg-[#111520] hover:text-(--text)"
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
  );
}
