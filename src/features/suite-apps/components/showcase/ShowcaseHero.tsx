import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { AppPageData } from "@/features/suite-apps/content/apps";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";

function renderHeadlineWithAccent(headline: string, accent: string, accentHex: string) {
  const idx = headline.lastIndexOf(accent);
  if (idx === -1) return headline;
  const before = headline.slice(0, idx);
  const after = headline.slice(idx + accent.length);
  return (
    <>
      {before}
      <span className="italic" style={{ color: accentHex }}>
        {accent}
      </span>
      {after}
    </>
  );
}

interface Props {
  app: AppPageData;
  isSpanish: boolean;
  isOrbitalApp: boolean;
  /** Show the "download just this app" hint that jumps to the standalone installers. */
  showStandaloneHint: boolean;
}

export function ShowcaseHero({ app, isSpanish, isOrbitalApp, showStandaloneHint }: Props) {
  return (
    <section className="mx-auto max-w-315 px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3.5">
            {app.slug === "pdf" ? (
              <LoomaPdfLogo size={38} />
            ) : isOrbitalApp ? (
              <AppEmblem app={app.slug as "docs" | "sheets" | "slides"} size={38} />
            ) : (
              <LoomaInstallerLogo size={38} />
            )}
            <span
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: app.accentHex }}
            >
              {app.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-[clamp(2.75rem,6.1vw,5.15rem)] leading-[0.98] tracking-[-0.03em] text-text">
            {renderHeadlineWithAccent(app.headline, app.headlineAccent, app.accentHex)}
          </h1>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-[rgba(237,239,245,0.14)] lg:pl-10">
          <p className="text-[1rem] leading-relaxed text-(--muted-strong) sm:text-[1.06rem]">
            {app.subheadline}
          </p>

          {/* Tactile Mechanical Keycap Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={app.primaryCta.href}
              className="inline-flex h-12 items-center gap-2 rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{app.primaryCta.label}</span>
            </Link>

            <Link
              href={app.secondaryCta.href}
              className="inline-flex h-12 items-center gap-2 rounded-sm border border-[rgba(237,239,245,0.26)] bg-[#0D1017] px-5 font-mono text-xs uppercase tracking-[0.06em] text-text transition-colors hover:border-text hover:bg-[#141822]"
            >
              <span>{app.secondaryCta.label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {showStandaloneHint && (
            <p className="mt-3 font-mono text-[0.68rem] leading-relaxed text-muted">
              {isSpanish ? "¿Prefieres descargar solo " : "Prefer to download just "}
              <span className="text-(--muted-strong)">{app.name}</span>?{" "}
              <a
                href="#download-app"
                className="text-text underline decoration-[rgba(237,239,245,0.32)] underline-offset-4 transition-colors hover:text-ai-star hover:decoration-ai-star"
              >
                {isSpanish ? "Ver instaladores individuales ↓" : "See standalone installers ↓"}
              </a>
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] text-muted">
            {app.formats.map((fmt, i) => (
              <span key={fmt} className="inline-flex items-center gap-3">
                <span>{fmt}</span>
                {i < app.formats.length - 1 && (
                  <span className="text-[rgba(237,239,245,0.24)]" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
