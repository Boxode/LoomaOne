import type { ReactNode } from "react";

export interface MetaSpec {
  label: string;
  value: string;
}

interface EditorialHeroProps {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  accentHex?: string;
  lead: string;
  metaSpecs?: MetaSpec[];
  /** Optional custom right-hand column (replaces the meta ledger). */
  aside?: ReactNode;
  /** Optional actions rendered under the lead paragraph. */
  actions?: ReactNode;
}

function renderHeadlineWithAccent(headline: string, accent?: string, accentHex = "var(--ai-star)") {
  if (!accent) return headline;
  const idx = headline.lastIndexOf(accent);
  if (idx === -1) return headline;
  return (
    <>
      {headline.slice(0, idx)}
      <span className="italic" style={{ color: accentHex }}>
        {accent}
      </span>
      {headline.slice(idx + accent.length)}
    </>
  );
}

/** Editorial page header: serif headline with italic accent + hairline metadata ledger. */
export function EditorialHero({
  eyebrow,
  headline,
  headlineAccent,
  accentHex = "var(--ai-star)",
  lead,
  metaSpecs,
  aside,
  actions,
}: EditorialHeroProps) {
  return (
    <section className="mx-auto max-w-315 px-4 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-[2.6rem] leading-[0.98] tracking-tight text-(--text) sm:text-[3.75rem]">
            {renderHeadlineWithAccent(headline, headlineAccent, accentHex)}
          </h1>
          <p className="mt-5 max-w-[56ch] text-[0.98rem] leading-relaxed text-(--muted-strong) sm:text-[1.06rem]">
            {lead}
          </p>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>

        <div className="lg:col-span-5">
          {aside ??
            (metaSpecs && (
              <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
                <div className="divide-y divide-[rgba(237,239,245,0.1)]">
                  {metaSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]"
                    >
                      <span className="uppercase tracking-[0.12em] text-(--muted)">
                        {spec.label}
                      </span>
                      <span className="text-right text-(--text)">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
