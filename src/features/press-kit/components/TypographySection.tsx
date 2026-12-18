import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/shared/layout/editorial";
import { cn } from "@/shared/lib/utils";
import type { PressKitCopy } from "../content/copy.types";

const FAMILY_CLASS = { serif: "font-serif", sans: "font-sans", mono: "font-mono" } as const;

const HIERARCHY_CLASS = {
  display: "font-serif text-[3.2rem] leading-[0.98] tracking-[-0.02em] text-(--text)",
  h2: "font-serif text-[2.2rem] leading-[1.05] tracking-[-0.015em] text-(--text)",
  body: "font-sans text-[1rem] leading-[1.75] text-(--muted-strong)",
  label: "font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--ai-star)",
} as const;

export function TypographySection({ copy }: { copy: PressKitCopy["type"] }) {
  return (
    <section id="type" aria-labelledby="type-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="type-heading"
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {copy.families.map((family) => (
          <article
            key={family.id}
            className="flex flex-col overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]"
          >
            <div className="border-b border-[rgba(237,239,245,0.12)] bg-[#06080D] p-6">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-(--muted)">
                {family.role}
              </p>
              <p
                className={cn(
                  FAMILY_CLASS[family.id],
                  "mt-3 text-(--text)",
                  family.id === "serif" && "text-[4.2rem] leading-[0.9] tracking-[-0.02em]",
                  family.id === "sans" &&
                    "text-[4rem] leading-[0.95] font-medium tracking-[-0.03em]",
                  family.id === "mono" && "text-[3.2rem] leading-[1] font-medium tracking-[-0.04em]"
                )}
              >
                Aa
              </p>
              <p
                className={cn(
                  FAMILY_CLASS[family.id],
                  "mt-4 text-[1.05rem] leading-snug text-(--ai-star)",
                  family.id === "serif" && "italic"
                )}
              >
                {family.sample}
              </p>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-serif text-[1.6rem] leading-none text-(--text)">{family.name}</h3>
              <p
                className={cn(
                  FAMILY_CLASS[family.id],
                  "mt-3 text-[0.78rem] leading-[1.7] break-all text-(--muted)"
                )}
              >
                {copy.alphabet}
              </p>
              <p className="mt-4 flex-1 text-[0.84rem] leading-relaxed text-(--muted-strong)">
                {family.usage}
              </p>
              <dl className="mt-5 space-y-1.5 border-t border-[rgba(237,239,245,0.1)] pt-4 font-mono text-[0.64rem]">
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[0.1em] text-(--muted)">Weights</dt>
                  <dd className="text-right text-(--text)">{family.weights}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[0.1em] text-(--muted)">By</dt>
                  <dd className="text-right text-(--text)">{family.designer}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[0.1em] text-(--muted)">License</dt>
                  <dd className="text-right text-(--text)">{family.license}</dd>
                </div>
              </dl>
              <a
                href={family.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
              >
                {family.get}
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
        <p className="border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-5 py-3.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--ai-star)">
          {copy.hierarchyTitle}
        </p>
        <div className="divide-y divide-[rgba(237,239,245,0.08)]">
          {copy.hierarchy.map((row) => (
            <div
              key={row.label}
              className="grid items-center gap-3 px-5 py-6 md:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--text)">
                  {row.label}
                </p>
                <p className="mt-1 font-mono text-[0.6rem] leading-relaxed text-(--muted)">
                  {row.spec}
                </p>
              </div>
              <p className={HIERARCHY_CLASS[row.kind]}>{row.sample}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {(
          [
            { label: copy.doLabel, items: copy.do, color: "#10B981", mark: "✓" },
            { label: copy.dontLabel, items: copy.dont, color: "#FB7185", mark: "✕" },
          ] as const
        ).map((col) => (
          <div
            key={col.label}
            className="rounded-[6px] border bg-[#080A0F] p-5"
            style={{ borderColor: `${col.color}47` }}
          >
            <p
              className="font-mono text-[0.64rem] uppercase tracking-[0.16em]"
              style={{ color: col.color }}
            >
              {copy.rulesTitle} · {col.label}
            </p>
            <ul className="mt-3 space-y-2.5">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[0.84rem] leading-relaxed text-(--muted-strong)"
                >
                  <span aria-hidden="true" style={{ color: col.color }}>
                    {col.mark}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
