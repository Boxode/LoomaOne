"use client";

import { useState } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { SectionHeading } from "@/shared/layout/editorial";
import { cn } from "@/shared/lib/utils";
import { LOGOS, logoPaths, type LogoAsset } from "../content";
import type { PressKitCopy } from "../content/copy.types";

type Backdrop = "void" | "paper";

const BACKDROP_STYLE: Record<Backdrop, string> = {
  void: "bg-[#05060A] bg-[radial-gradient(circle_at_50%_40%,rgba(255,244,224,0.05),transparent_65%)]",
  paper: "bg-[#F2EFE9]",
};

interface LogoLibraryProps {
  copy: PressKitCopy["logos"];
  locale: "en" | "es-MX";
}

function LogoCard({
  logo,
  backdrop,
  copy,
  locale,
}: {
  logo: LogoAsset;
  backdrop: Backdrop;
  copy: PressKitCopy["logos"];
  locale: "en" | "es-MX";
}) {
  const paths = logoPaths(logo.id);
  const links = [
    { href: paths.svg, label: copy.download.svg, file: `${logo.id}.svg` },
    { href: paths.png1024, label: copy.download.png, file: `${logo.id}-1024.png` },
    { href: paths.png256, label: copy.download.png2, file: `${logo.id}-256.png` },
  ];
  // Ink star disappears on Void and Starlight star on Paper: auto-switch to the readable backdrop.
  const effective: Backdrop =
    logo.id === "looma-star-ink" ? "paper" : logo.id === "looma-star-starlight" ? "void" : backdrop;

  return (
    <article className="flex flex-col overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
      <div
        className={cn(
          "relative flex aspect-[4/3] items-center justify-center border-b border-[rgba(237,239,245,0.12)] transition-colors duration-300",
          BACKDROP_STYLE[effective]
        )}
      >
        <Image
          unoptimized
          src={paths.svg}
          alt={logo.name}
          width={160}
          height={160}
          className="h-36 w-36 object-contain"
        />
        <span
          className={cn(
            "absolute top-2.5 left-3 font-mono text-[0.56rem] uppercase tracking-[0.16em]",
            effective === "paper" ? "text-[rgba(5,6,10,0.55)]" : "text-[rgba(237,239,245,0.45)]"
          )}
        >
          {copy.kinds[logo.kind]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-[1.3rem] leading-tight text-(--text)">{logo.name}</h3>
        <p className="mt-1.5 flex-1 text-[0.8rem] leading-relaxed text-(--muted-strong)">
          {logo.description[locale]}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {links.map((link) => (
            <a
              key={link.file}
              href={link.href}
              download={link.file}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] font-mono text-[0.56rem] uppercase tracking-[0.08em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
            >
              <Download size={11} aria-hidden="true" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function LogoLibrary({ copy, locale }: LogoLibraryProps) {
  const [backdrop, setBackdrop] = useState<Backdrop>("void");
  const symbols = LOGOS.filter((l) => l.kind === "symbol");
  const apps = LOGOS.filter((l) => l.kind === "app");

  return (
    <section id="logos" aria-labelledby="logos-heading" className="scroll-mt-32">
      <SectionHeading
        code={copy.code}
        title={copy.title}
        description={copy.description}
        id="logos-heading"
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
            {copy.backdropLabel}
          </span>
          <div
            role="group"
            aria-label={copy.backdropLabel}
            className="inline-flex rounded-[4px] border border-[rgba(237,239,245,0.14)] p-0.5"
          >
            {(["void", "paper"] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={backdrop === id}
                onClick={() => setBackdrop(id)}
                className={cn(
                  "cursor-pointer rounded-[3px] px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors",
                  backdrop === id
                    ? "bg-(--ai-star) font-semibold text-[#05060A]"
                    : "text-(--muted-strong) hover:text-(--text)"
                )}
              >
                {copy.backdrops[id]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {symbols.map((logo) => (
          <LogoCard key={logo.id} logo={logo} backdrop={backdrop} copy={copy} locale={locale} />
        ))}
      </div>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((logo) => (
          <LogoCard key={logo.id} logo={logo} backdrop={backdrop} copy={copy} locale={locale} />
        ))}
      </div>

      <p className="mt-5 max-w-[80ch] text-[0.8rem] leading-relaxed text-(--muted)">
        {copy.licenseNote}
      </p>
    </section>
  );
}
