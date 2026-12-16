import Link from "next/link";
import { ArrowUpRight, MonitorDown } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { GitHubMark, LoomaStar } from "@/shared/ui";
import { HeroCloneCommand } from "./HeroCloneCommand";
import { HeroMiniPanels } from "./HeroMiniPanels";
import { HeroWorkspace } from "./HeroWorkspace";

interface HeroProps {
  hero: SiteContent["hero"];
}

/** Splits the headline so the trailing accent fragment can carry the woven-thread treatment. */
function splitHeadline(headline: string, accent: string): [string, string] {
  if (accent && headline.endsWith(accent)) {
    return [headline.slice(0, headline.length - accent.length), accent];
  }
  return [headline, ""];
}

/**
 * Section 1 — Hero: "Prompt to Universe" (Server Component shell).
 * Pairs the live starfield with 2026 Swiss architectural framing:
 * ruled open-source coordinate rail, monumental woven Instrument Serif H1,
 * tactile mechanical CTAs, and an architectural manifesto ledger.
 */
export function Hero({ hero }: HeroProps) {
  const oss = hero.openSource;
  const [headlineLead, headlineAccent] = splitHeadline(hero.headline, hero.headlineAccent);

  const headerSlot = (
    <div className="w-full">
      {/* Top Architectural Open-Source Coordinate Strip */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/70 px-3 py-2.5 text-left backdrop-blur-sm sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
            <span aria-hidden="true" className="hero-beacon h-2 w-2 bg-[#10B981]" />
            <span>{oss.badgeLabel}</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
          />
          <span className="truncate font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--muted-strong)]">
            <span className="sm:hidden">{oss.badgeText.split(" · ")[0]}</span>
            <span className="hidden sm:inline">{oss.badgeText}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <HeroCloneCommand
            command={oss.cloneCommand}
            copyLabel={oss.copyLabel}
            copiedLabel={oss.copiedLabel}
          />
          <a
            href={oss.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[34px] items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.18)] bg-[#0E1118] px-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
          >
            <GitHubMark size={13} />
            <span className="hidden sm:inline">{oss.repoLabel}</span>
            <ArrowUpRight
              size={12}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      {/* Monumental Display Headline + Woven Tri-Strand Underline */}
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="relative flex min-h-[8.5rem] items-center justify-center sm:min-h-0">
          <h1
            id="hero-heading"
            className="font-serif text-[2.85rem] leading-[0.94] tracking-[-0.03em] text-[var(--text)] sm:text-[4.8rem] lg:text-[6rem]"
          >
            {headlineLead}
            {headlineAccent && (
              <span className="relative inline-block whitespace-nowrap pb-[0.08em]">
                <em className="bg-gradient-to-r from-[#FFF4E0] via-[#FFFFFF] to-[#FFDDB0] bg-clip-text pr-[0.06em] italic text-transparent">
                  {headlineAccent}
                </em>
                <svg
                  viewBox="0 0 300 26"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.28em] w-full overflow-visible"
                >
                  <path
                    className="hero-weave-strand"
                    pathLength={1}
                    d="M4 15 C 40 4, 72 24, 110 13 S 182 3, 220 14 S 276 22, 296 9"
                    stroke="#22D3EE"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="hero-weave-strand"
                    pathLength={1}
                    d="M4 11 C 44 22, 76 3, 114 14 S 186 23, 224 11 S 278 4, 296 14"
                    stroke="#10B981"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="hero-weave-strand"
                    pathLength={1}
                    d="M4 18 C 36 10, 80 14, 112 9 S 178 19, 218 17 S 272 10, 296 12"
                    stroke="#F97316"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeOpacity="0.92"
                  />
                </svg>
                <LoomaStar
                  size={24}
                  className="absolute -right-[0.42em] -top-[0.06em] hidden sm:block"
                />
              </span>
            )}
          </h1>
        </div>

        <p className="mt-7 min-h-[5.4rem] max-w-2xl text-[1rem] leading-relaxed text-[var(--muted-strong)] sm:min-h-0 sm:text-[1.12rem]">
          {hero.subheadline}
        </p>

        {/* Tactile Mechanical Keycap Actions */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <a
            href="#contexto"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#FFF4E0] bg-[#FFF4E0] px-6 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
          >
            <span>{hero.primaryCta}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <Link
            href="/apps/desktop"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.26)] bg-[#080A0F]/90 px-6 font-mono text-xs uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:bg-[#111520] sm:w-auto"
          >
            <MonitorDown size={15} aria-hidden="true" />
            <span>{hero.secondaryCta}</span>
          </Link>
        </div>

        <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--muted)]">
          {hero.secondaryCtaMeta}
        </p>
      </div>
    </div>
  );

  /* Architectural Manifesto Ledger closing the Hero */
  const footerSlot = (
    <div className="relative mx-auto mt-14 w-full">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 right-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
      >
        +
      </span>
      <dl className="grid w-full grid-cols-2 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/75 backdrop-blur-sm sm:grid-cols-4">
        {oss.pillars.map((pillar, index) => (
          <div
            key={pillar.id}
            className={[
              "flex flex-col items-start justify-between gap-2 px-5 py-5 text-left",
              index % 2 === 1 ? "border-l border-[rgba(237,239,245,0.12)]" : "",
              index >= 2 ? "border-t border-[rgba(237,239,245,0.12)] sm:border-t-0" : "",
              index === 2 ? "sm:border-l" : "",
            ].join(" ")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[0.62rem] text-[var(--muted)]">0{index + 1}</span>
              <span className="h-1.5 w-1.5 bg-[rgba(255,244,224,0.35)]" aria-hidden="true" />
            </div>
            <dd className="mt-1 font-serif text-[2.2rem] leading-none tracking-[-0.02em] text-[var(--ai-star)] sm:text-[2.6rem]">
              {pillar.value}
            </dd>
            <dt className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]">
              {pillar.label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );

  const mobilePanelsSlot = (
    <div className="hero-mobile-static mt-4 md:hidden">
      <HeroMiniPanels
        example={hero.examples[0]}
        frame={{
          elapsedSeconds: 6,
          threadProgress: 1,
          docsProgress: 1,
          sheetsRowsCount: 4,
          sheetsChartScale: 1,
          slidesCount: 3,
          isComplete: true,
        }}
        unfolded
        isStaticFallback
      />
    </div>
  );

  return (
    <HeroWorkspace
      hero={hero}
      headerSlot={headerSlot}
      mobilePanelsSlot={mobilePanelsSlot}
      footerSlot={footerSlot}
    />
  );
}
