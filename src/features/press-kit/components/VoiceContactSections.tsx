import Link from "next/link";
import Image from "next/image";
import { Download, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/shared/layout/editorial";
import { LuminousButton } from "@/shared/ui";
import { PUBLIC_ASSET_PATHS } from "@/shared/lib/assets";
import type { PressKitCopy } from "../content/copy.types";

export function VoiceSection({ copy }: { copy: PressKitCopy["voice"] }) {
  return (
    <section id="voice" aria-labelledby="voice-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="voice-heading"
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[rgba(237,239,245,0.14)] sm:grid-cols-2 lg:grid-cols-4">
        {copy.traits.map((trait, idx) => (
          <div key={trait.title} className="bg-[#07090E] p-5">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
              0{idx + 1}
            </p>
            <p className="mt-3 font-serif text-[1.5rem] leading-tight text-(--text)">
              {trait.title}
            </p>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-(--muted-strong)">
              {trait.detail}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-[6px] border border-[rgba(16,185,129,0.3)] bg-[#080A0F] p-5">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#10B981]">
            {copy.sayLabel}
          </p>
          <ul className="mt-3 space-y-3">
            {copy.say.map((line) => (
              <li key={line} className="font-serif text-[1.3rem] leading-snug text-(--text)">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[6px] border border-[rgba(251,113,133,0.3)] bg-[#080A0F] p-5">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#FB7185]">
            {copy.avoidLabel}
          </p>
          <ul className="mt-3 space-y-3">
            {copy.avoid.map((line) => (
              <li
                key={line}
                className="font-serif text-[1.3rem] leading-snug text-(--muted) line-through decoration-[#FB7185]/60"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ copy }: { copy: PressKitCopy["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-32">
      <SectionHeading code={copy.code} title={copy.title} id="contact-heading" />
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[6px] border border-[rgba(255,244,224,0.24)] bg-[#080A0F] p-6 sm:p-8 lg:col-span-7">
          <p className="max-w-[56ch] text-[1rem] leading-relaxed text-(--muted-strong)">
            {copy.body}
          </p>
          <div className="mt-6">
            <LuminousButton href="/contact">
              <MessageCircle size={15} aria-hidden="true" />
              {copy.cta}
            </LuminousButton>
          </div>
          <ul className="mt-8 space-y-2.5 border-t border-[rgba(237,239,245,0.12)] pt-6">
            {copy.terms.map((term) => (
              <li key={term} className="flex gap-3 text-[0.8rem] leading-relaxed text-(--muted)">
                <span aria-hidden="true" className="text-(--ai-star)">
                  ▪
                </span>
                {term}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] lg:col-span-5">
          <Image
            unoptimized
            src={PUBLIC_ASSET_PATHS.og.socialPreview}
            alt=""
            width={1200}
            height={630}
            className="aspect-[1200/630] w-full object-cover"
          />
          <div className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-serif text-[1.2rem] text-(--text)">{copy.imagery.title}</p>
              <p className="mt-1 text-[0.76rem] leading-snug text-(--muted-strong)">
                {copy.imagery.body}
              </p>
            </div>
            <Link
              href={PUBLIC_ASSET_PATHS.og.socialPreview}
              download="looma-one-social-preview.png"
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] px-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
            >
              <Download size={11} aria-hidden="true" />
              {copy.imagery.download}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
