import type { SharedContextContent } from "@/features/landing/content";
import { SharedContextScenarioRack } from "./SharedContextScenarioRack";

interface Props {
  content: SharedContextContent;
}

export function SharedContextHeader({ content }: Props) {
  return (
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
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
          ARQUITECTURA // CONTEXTO ÚNICO
        </p>
        <h2
          id="shared-context-heading"
          className="mt-3 font-serif text-[2.45rem] leading-[0.98] tracking-tight text-(--text) sm:text-[3.6rem] lg:text-[4rem]"
        >
          {content.heading}
        </h2>
        <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-(--muted-strong) sm:text-[1.06rem]">
          {content.subheadline}
        </p>
      </div>

      {/* Tactile Scenario Control Rack */}
      <SharedContextScenarioRack scenarios={content.scenarios} />
    </div>
  );
}
