import type { AppKey, CollaborationContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";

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

interface Props {
  content: CollaborationContent;
}

export function CollaborationHeader({ content }: Props) {
  const typingPrefix = content.typingLabel.replace(/\s*\d+.*$/, "");

  return (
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
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
          PRESENCIA // MULTIUSUARIO
        </p>
        <h2
          id="collaboration-heading"
          className="mt-3 font-serif text-[2.4rem] leading-[0.98] tracking-tight text-(--text) sm:text-[3.45rem] lg:text-[3.75rem]"
        >
          {content.heading}
        </h2>
        <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-(--muted-strong) sm:text-[1.04rem]">
          {content.subheadline}
        </p>
      </div>

      {/* Architectural Presence Roster Module */}
      <div className="overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em]">
          <span className="text-(--muted)">SESIONES ACTIVAS</span>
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
                  <p className="truncate text-xs font-medium text-(--text)">{person.name}</p>
                  <p className="truncate font-mono text-[0.58rem] uppercase tracking-widest text-(--muted)">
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
          <span className="shrink-0 text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
            CURSOR VIVO
          </span>
        </div>
      </div>
    </div>
  );
}
