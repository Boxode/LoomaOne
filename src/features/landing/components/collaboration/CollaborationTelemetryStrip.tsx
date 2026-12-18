import type { CollaborationContent } from "@/features/landing/content";

interface Props {
  content: CollaborationContent;
}

export function CollaborationTelemetryStrip({ content }: Props) {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
      <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
        <span className="inline-block h-2 w-2 bg-[#22D3EE]" aria-hidden="true" />
        <span className="text-[#22D3EE]">{content.telemetry}</span>
      </div>
      <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted)">
        <span>SINC_CRDT // 0 CONFLICTOS</span>
        <span
          aria-hidden="true"
          className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
        />
        <span className="hidden text-(--muted-strong) sm:inline">
          {content.collaborators.length} OPERADORES EN LÍNEA
        </span>
      </div>
    </div>
  );
}
