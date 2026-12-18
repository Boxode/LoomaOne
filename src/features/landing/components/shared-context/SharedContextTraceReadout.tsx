import type { SharedContextContent } from "@/features/landing/content";

interface Props {
  content: SharedContextContent;
}

export function SharedContextTraceReadout({ content }: Props) {
  return (
    <div
      aria-live="polite"
      className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#06070B] px-4 py-2.5"
    >
      <div className="flex items-center gap-2.5 text-xs text-(--muted-strong)">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--ai-star)">
          TRAZA //
        </span>
        {content.threads.map((thread) => (
          <span
            key={thread.id}
            data-thread-detail={thread.id}
            className="shared-thread-detail text-xs text-(--text)"
          >
            {thread.detail}
          </span>
        ))}
      </div>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted)">
        ACTUALIZACIÓN ATÓMICA
      </span>
    </div>
  );
}
