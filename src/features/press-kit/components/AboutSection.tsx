"use client";

import { useState } from "react";
import { SectionHeading } from "@/shared/layout/editorial";
import { cn } from "@/shared/lib/utils";
import { BOILERPLATE, type BoilerplateLength } from "../content";
import type { PressKitCopy } from "../content/copy.types";
import { CopyButton } from "./CopyButton";

interface AboutSectionProps {
  copy: PressKitCopy["about"];
  locale: "en" | "es-MX";
}

const LENGTHS: BoilerplateLength[] = ["short", "medium", "long"];

export function AboutSection({ copy, locale }: AboutSectionProps) {
  const [length, setLength] = useState<BoilerplateLength>("medium");
  const text = BOILERPLATE[locale][length];
  const words = text.split(/\s+/).length;

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="about-heading"
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-3">
            <div
              role="tablist"
              className="inline-flex rounded-[4px] border border-[rgba(237,239,245,0.14)] p-0.5"
            >
              {LENGTHS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={length === id}
                  onClick={() => setLength(id)}
                  className={cn(
                    "cursor-pointer rounded-[3px] px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors",
                    length === id
                      ? "bg-(--ai-star) font-semibold text-[#05060A]"
                      : "text-(--muted-strong) hover:text-(--text)"
                  )}
                >
                  {copy.tabs[id]}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted) tabular-nums">
                {words} {copy.words}
              </span>
              <CopyButton text={text} label={copy.copy} copiedLabel={copy.copied} />
            </div>
          </div>
          <p
            role="tabpanel"
            className="p-6 font-serif text-[1.3rem] leading-[1.5] text-(--text) sm:p-8 sm:text-[1.45rem]"
          >
            {text}
          </p>
        </div>

        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 lg:col-span-5">
          <p className="border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--ai-star)">
            {copy.factsTitle}
          </p>
          <dl className="divide-y divide-[rgba(237,239,245,0.08)]">
            {copy.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[120px_1fr] gap-4 px-4 py-2.5 sm:grid-cols-[140px_1fr]"
              >
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-(--muted)">
                  {fact.label}
                </dt>
                <dd className="text-[0.84rem] leading-snug text-(--text)">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[rgba(237,239,245,0.14)] md:grid-cols-3">
        {copy.pillars.map((pillar, idx) => (
          <div key={pillar.title} className="bg-[#07090E] p-5 sm:p-6">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
              {copy.pillarsTitle} · 0{idx + 1}
            </p>
            <p className="mt-3 font-serif text-[1.45rem] leading-tight text-(--text)">
              {pillar.title}
            </p>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-(--muted-strong)">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
