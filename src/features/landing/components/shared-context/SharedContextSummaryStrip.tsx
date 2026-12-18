import type { SharedContextContent } from "@/features/landing/content";

interface Props {
  content: SharedContextContent;
}

export function SharedContextSummaryStrip({ content }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.14)] bg-[#06070B] px-4 py-3 font-mono text-[0.68rem] text-(--muted-strong) sm:px-6">
      <span>{content.coreMessage}</span>
      <span className="text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
        CONTEXTO COMPARTIDO · CERO COPIA MANUAL
      </span>
    </div>
  );
}
