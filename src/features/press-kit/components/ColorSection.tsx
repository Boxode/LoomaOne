"use client";

import { SectionHeading } from "@/shared/layout/editorial";
import { APP_GRADIENTS, PALETTE, type PaletteColor } from "../content";
import type { PressKitCopy } from "../content/copy.types";
import { contrastRatio, readableOn, rgbString, wcagLevel } from "../lib/color";
import { CopyButton } from "./CopyButton";

interface ColorSectionProps {
  copy: PressKitCopy["color"];
  locale: "en" | "es-MX";
}

function Swatch({
  color,
  copy,
  locale,
}: {
  color: PaletteColor;
  copy: PressKitCopy["color"];
  locale: "en" | "es-MX";
}) {
  const ink = readableOn(color.hex);
  return (
    <article className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
      <div
        className="relative flex h-32 items-end justify-between p-3.5"
        style={{ backgroundColor: color.hex, color: ink }}
      >
        <p className="font-serif text-[1.35rem] leading-none">{color.name}</p>
        {color.hex === "#05060A" && (
          <span
            className="absolute inset-0 border-b border-[rgba(237,239,245,0.12)]"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="space-y-3 p-4">
        <dl className="grid grid-cols-[44px_1fr] gap-y-1.5 font-mono text-[0.7rem]">
          <dt className="text-(--muted)">HEX</dt>
          <dd className="text-(--text)">{color.hex}</dd>
          <dt className="text-(--muted)">RGB</dt>
          <dd className="text-(--text)">{rgbString(color.hex)}</dd>
          {color.token && (
            <>
              <dt className="text-(--muted)">CSS</dt>
              <dd className="text-(--text)">var({color.token})</dd>
            </>
          )}
        </dl>
        <p className="text-[0.76rem] leading-relaxed text-(--muted-strong)">{color.role[locale]}</p>
        <CopyButton
          text={color.hex}
          label={copy.copyHint}
          copiedLabel={copy.copiedHint}
          className="w-full justify-center"
        />
      </div>
    </article>
  );
}

const CONTRAST_PAIRS: Array<[string, string, string]> = [
  ["Signal White", "#EDEFF5", "#05060A"],
  ["Mist", "#B4BACB", "#05060A"],
  ["Slate", "#8A90A2", "#05060A"],
  ["Starlight", "#FFF4E0", "#05060A"],
  ["Docs Cyan", "#22D3EE", "#05060A"],
  ["Sheets Emerald", "#10B981", "#05060A"],
  ["Slides Ember", "#F97316", "#05060A"],
  ["PDF Rose", "#FB7185", "#05060A"],
  ["Cosmic Void", "#05060A", "#FFF4E0"],
  ["Cosmic Void", "#05060A", "#F2EFE9"],
];

export function ColorSection({ copy, locale }: ColorSectionProps) {
  const groups = ["foundation", "starlight", "apps"] as const;

  return (
    <section id="color" aria-labelledby="color-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="color-heading"
      />

      {groups.map((group) => (
        <div key={group} className="mb-8">
          <h3 className="mb-4 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
            {copy.groups[group]}
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PALETTE.filter((c) => c.group === group).map((color) => (
              <Swatch key={color.id} color={color} copy={copy} locale={locale} />
            ))}
          </div>
        </div>
      ))}

      <h3 className="mt-12 mb-4 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
        {copy.gradientsTitle}
      </h3>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[rgba(237,239,245,0.16)] lg:grid-cols-4">
        {APP_GRADIENTS.map((g) => (
          <div key={g.id} className="bg-[#07090E] p-4">
            <div
              className="h-20 rounded-[3px]"
              style={{ backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
            />
            <p className="mt-3 font-serif text-[1.2rem] text-(--text)">{g.name}</p>
            <p className="font-mono text-[0.64rem] text-(--muted)">
              {g.from} → {g.to}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 lg:col-span-7">
          <div className="border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-5 py-4">
            <h3 className="font-serif text-[1.5rem] text-(--text)">{copy.contrastTitle}</h3>
            <p className="mt-1 text-[0.8rem] text-(--muted-strong)">{copy.contrastBody}</p>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[rgba(237,239,245,0.1)] font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)">
                <th scope="col" className="px-5 py-2.5 font-normal">
                  {copy.contrastCols.pair}
                </th>
                <th scope="col" className="px-3 py-2.5 font-normal">
                  {copy.contrastCols.ratio}
                </th>
                <th scope="col" className="px-5 py-2.5 text-right font-normal">
                  {copy.contrastCols.level}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(237,239,245,0.07)]">
              {CONTRAST_PAIRS.map(([name, fg, bg]) => {
                const ratio = contrastRatio(fg, bg);
                const level = wcagLevel(ratio);
                return (
                  <tr key={`${fg}-${bg}`}>
                    <td className="px-5 py-2.5">
                      <span
                        className="inline-flex items-center gap-2.5 rounded-[3px] px-2.5 py-1 font-mono text-[0.7rem]"
                        style={{
                          color: fg,
                          backgroundColor: bg,
                          outline: "1px solid rgba(237,239,245,0.14)",
                        }}
                      >
                        Aa · {name}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[0.76rem] text-(--text) tabular-nums">
                      {ratio.toFixed(2)}:1
                    </td>
                    <td className="px-5 py-2.5 text-right font-mono text-[0.64rem] uppercase tracking-[0.1em]">
                      <span
                        className={
                          level === "Fail"
                            ? "text-[#FB7185]"
                            : level.startsWith("AA L")
                              ? "text-[#F97316]"
                              : "text-[#10B981]"
                        }
                      >
                        {level}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-5 sm:p-6 lg:col-span-5">
          <h3 className="font-serif text-[1.5rem] text-(--text)">{copy.balanceTitle}</h3>
          <p className="mt-1 text-[0.8rem] text-(--muted-strong)">{copy.balanceBody}</p>
          <div
            className="mt-5 flex h-10 overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.16)]"
            role="img"
            aria-label={copy.balance.map((b) => `${b.label} ${b.pct}%`).join(", ")}
          >
            {copy.balance.map((b) => (
              <span key={b.label} style={{ width: `${b.pct}%`, backgroundColor: b.hex }} />
            ))}
          </div>
          <ul className="mt-4 space-y-2">
            {copy.balance.map((b) => (
              <li key={b.label} className="flex items-center justify-between gap-3 text-[0.78rem]">
                <span className="inline-flex items-center gap-2.5 text-(--muted-strong)">
                  <span
                    className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.3)]"
                    style={{ backgroundColor: b.hex }}
                    aria-hidden="true"
                  />
                  {b.label}
                </span>
                <span className="font-mono text-(--text) tabular-nums">{b.pct}%</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2.5 border-t border-[rgba(237,239,245,0.12)] pt-5">
            {copy.rules.map((rule) => (
              <li
                key={rule}
                className="flex gap-3 text-[0.8rem] leading-relaxed text-(--muted-strong)"
              >
                <span aria-hidden="true" className="text-(--ai-star)">
                  ▪
                </span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
