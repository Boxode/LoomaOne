import { SectionHeading } from "@/shared/layout/editorial";
import type { PressKitCopy } from "../content/copy.types";
import { ClearSpaceDiagram, MinSizeSpecimen } from "./ClearSpaceDiagram";
import { DoTiles, DontTiles } from "./UsageDemos";

export function LogoUsageSection({ copy }: { copy: PressKitCopy["usage"] }) {
  return (
    <section id="usage" aria-labelledby="usage-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="usage-heading"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-6 sm:p-8">
          <h3 className="font-serif text-[1.6rem] text-(--text)">{copy.clearSpace.title}</h3>
          <p className="mt-2 mb-6 max-w-[48ch] text-[0.88rem] leading-relaxed text-(--muted-strong)">
            {copy.clearSpace.body}
          </p>
          <ClearSpaceDiagram copy={copy.clearSpace} />
        </div>
        <div className="flex flex-col rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-6 sm:p-8">
          <h3 className="font-serif text-[1.6rem] text-(--text)">{copy.minSize.title}</h3>
          <p className="mt-2 mb-6 max-w-[48ch] text-[0.88rem] leading-relaxed text-(--muted-strong)">
            {copy.minSize.body}
          </p>
          <div className="mt-auto">
            <MinSizeSpecimen copy={copy.minSize} />
          </div>
        </div>
      </div>

      <h3 className="mt-12 mb-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#10B981]">
        {copy.dosTitle}
      </h3>
      <DoTiles items={copy.dos} />

      <h3 className="mt-12 mb-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#FB7185]">
        {copy.dontsTitle}
      </h3>
      <DontTiles items={copy.donts} />

      <div className="mt-12 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
        <div className="border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-5 py-4">
          <h3 className="font-serif text-[1.6rem] text-(--text)">{copy.naming.title}</h3>
          <p className="mt-1.5 max-w-[70ch] text-[0.86rem] leading-relaxed text-(--muted-strong)">
            {copy.naming.body}
          </p>
        </div>
        <div className="grid divide-y divide-[rgba(237,239,245,0.12)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {(
            [
              {
                label: copy.naming.correctLabel,
                items: copy.naming.correct,
                color: "#10B981",
                mark: "✓",
              },
              {
                label: copy.naming.incorrectLabel,
                items: copy.naming.incorrect,
                color: "#FB7185",
                mark: "✕",
              },
            ] as const
          ).map((col) => (
            <div key={col.label} className="p-5">
              <p
                className="font-mono text-[0.62rem] uppercase tracking-[0.16em]"
                style={{ color: col.color }}
              >
                {col.label}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-[3px] border border-[rgba(237,239,245,0.1)] bg-[#05060A] px-3 py-2 font-mono text-[0.78rem] text-(--text)"
                  >
                    <span aria-hidden="true" style={{ color: col.color }}>
                      {col.mark}
                    </span>
                    <span
                      className={col.mark === "✕" ? "line-through decoration-[#FB7185]/70" : ""}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
