"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, MonitorDown, Sparkles } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  formatFileSize,
  getArtifactsForOs,
  getCdnEntryBySlug,
} from "@/features/desktop-distribution/lib/cdn";
import { getAppPage, getSiblingApps, type AppPageData } from "@/features/suite-apps/content/apps";
import { AppEmblem, GitHubMark, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import { AppCapabilityMatrix } from "./AppCapabilityMatrix";
import { AppPageWorkbench } from "./workbench";

interface AppShowcasePageProps {
  app: AppPageData;
  siblings: AppPageData[];
}

function SwissCross({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[0.7rem] leading-none text-[rgba(237,239,245,0.34)] ${className}`}
    >
      +
    </span>
  );
}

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

/**
 * 2026 Swiss Editorial × Tactile Instrument Showcase (/apps/[slug]):
 * Built on 1px structural hairlines, registration crosshairs, full-width OS software canvas,
 * warm archival paper polarity flip (#F2EFE9), and ruled architectural ledgers.
 */
export function AppShowcasePage({
  app: initialApp,
  siblings: initialSiblings,
}: AppShowcasePageProps) {
  const { locale, isSpanish } = useLocale();
  const app = getAppPage(initialApp.slug, locale) ?? initialApp;
  const siblings = getSiblingApps(app.slug, locale) ?? initialSiblings;
  const isOrbitalApp = app.slug === "docs" || app.slug === "sheets" || app.slug === "slides";
  const cdnEntry = getCdnEntryBySlug(app.slug);
  const isInstallerAvailable = cdnEntry?.status === "available";
  const windowsInstallers = cdnEntry ? getArtifactsForOs(cdnEntry, "win-x64") : [];

  function handleInstallerClick(installerType: string) {
    trackAnalyticsEvent({
      name: "cta_windows_click",
      properties: { appId: cdnEntry?.id ?? app.slug, platform: "win-x64", installerType },
    });
  }

  return (
    <main
      id="main-content"
      className="relative z-[var(--z-content)] flex-1 overflow-x-clip bg-[#07080B] text-[#EDEFF5]"
    >
      {/* Subtle precision drafting grid behind hero only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* 1. Architectural Top Coordinate Rail */}
      <div className="mx-auto max-w-[1260px] px-5 pt-24 sm:px-8 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] py-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted)]">
          <Link
            href="/#hero"
            className="inline-flex items-center gap-2 text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span style={{ color: app.accentHex }}>{app.telemetryTag}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden text-[var(--muted-strong)] sm:inline">{app.shortTag}</span>
          </div>
        </div>
      </div>

      {/* 2. Monumental Editorial Header + Asymmetric Spec Rail */}
      <section className="mx-auto max-w-[1260px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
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

            <h1 className="mt-6 font-serif text-[clamp(2.75rem,6.1vw,5.15rem)] leading-[0.98] tracking-[-0.03em] text-[var(--text)]">
              {renderHeadlineWithAccent(app.headline, app.headlineAccent, app.accentHex)}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[rgba(237,239,245,0.14)] lg:pl-10">
            <p className="text-[1rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.06rem]">
              {app.subheadline}
            </p>

            {/* Tactile Mechanical Keycap Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={app.primaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-[4px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>{app.primaryCta.label}</span>
              </Link>

              <Link
                href={app.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.26)] bg-[#0D1017] px-5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[var(--text)] hover:bg-[#141822]"
              >
                <span>{app.secondaryCta.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {/* Direct Windows .exe & .msi Installers (or Coming Soon notice) */}
            {windowsInstallers.length > 0 && (
              <div className="mt-4 rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#0A0C12] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {isSpanish
                      ? `Instaladores directos Windows · ${app.name}`
                      : `Direct Windows installers · ${app.name}`}
                  </p>
                  {!isInstallerAvailable && (
                    <span className="rounded-[2px] border border-[rgba(255,244,224,0.24)] bg-[#111520] px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--ai-star)]">
                      {isSpanish ? "Próximamente" : "Coming soon"}
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {isInstallerAvailable ? (
                    windowsInstallers.map((artifact) => (
                      <a
                        key={artifact.fileName}
                        href={artifact.url}
                        download={artifact.fileName}
                        onClick={() => handleInstallerClick(artifact.installerType)}
                        className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#0E1118] px-3 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
                      >
                        {artifact.installerType === ".exe" ? (
                          <MonitorDown size={13} aria-hidden="true" className="shrink-0" />
                        ) : (
                          <Download size={13} aria-hidden="true" className="shrink-0" />
                        )}
                        <span>
                          {isSpanish ? "Descargar" : "Download"} {artifact.installerType}
                        </span>
                        <span className="text-[0.6rem] text-[var(--muted)] tabular-nums">
                          ({formatFileSize(artifact.sizeBytes)})
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="font-mono text-[0.66rem] text-[var(--muted-strong)]">
                      {isSpanish
                        ? "Instaladores .exe y .msi disponibles próximamente vía Looma One."
                        : ".exe & .msi installers coming soon via Looma One."}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] text-[var(--muted)]">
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

      {/* 3. Full-Width Interactive Software Instrument framed by Swiss registration crosshairs */}
      <section
        aria-label={
          isSpanish ? "Entorno interactivo de aplicación" : "Interactive application workbench"
        }
        className="mx-auto max-w-[1260px] px-5 pb-20 sm:px-8 sm:pb-28"
      >
        <div className="relative p-2 sm:p-3">
          <SwissCross className="absolute top-0 left-0" />
          <SwissCross className="absolute top-0 right-0" />
          <SwissCross className="absolute bottom-0 left-0" />
          <SwissCross className="absolute right-0 bottom-0" />

          <AppPageWorkbench workbench={app.workbench} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
          <span>
            {isSpanish
              ? "INSTANCIA INTERACTIVA EN VIVO · SIN CUENTA"
              : "LIVE INTERACTIVE INSTANCE · NO ACCOUNT REQUIRED"}
          </span>
          <span>{app.metaLine}</span>
        </div>
      </section>

      {/* 4. Polarity Reverse Band — Tactile Archival Paper Folio (#F2EFE9) */}
      <AppCapabilityMatrix
        slug={app.slug}
        eyebrow={app.featuresSection.eyebrow}
        title={app.featuresSection.title}
        subtitle={app.featuresSection.subtitle}
        items={app.featuresSection.items}
        paperAccentHex={app.paperAccentHex}
      />

      {/* 5. Architectural Spec Ledger (Zero rounded card containers — pure hairline ledger) */}
      <section className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: app.accentHex }}
            >
              {app.architectureSection.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[var(--text)]">
              {app.architectureSection.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
              {app.architectureSection.description}
            </p>
            <div className="mt-7">
              <Link
                href={app.architectureSection.memoryLinkHref}
                className="inline-flex items-center gap-2 border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-75"
                style={{ color: app.accentHex }}
              >
                <span>{app.architectureSection.memoryLinkLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t-2 border-[var(--text)]">
              {app.architectureSection.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-b border-[rgba(237,239,245,0.14)] py-5 sm:grid-cols-[56px_220px_1fr]"
                >
                  <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--muted-strong)]">
                    {spec.label}
                  </span>
                  <span className="col-start-2 text-base font-medium text-[var(--text)] sm:col-start-3 sm:text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Monumental Full-Bleed Launch Band */}
      <section className="border-t border-[rgba(237,239,245,0.14)] bg-[#0A0C12]">
        <div className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: app.accentHex }}
              >
                {app.launchSection.eyebrow}
              </span>
              <h2 className="mt-4 font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] tracking-[-0.025em] text-[var(--text)]">
                {app.launchSection.title}
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--muted-strong)]">
                {app.launchSection.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link
                href={app.launchSection.webHref}
                className="inline-flex h-12 items-center justify-between rounded-[4px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5"
              >
                <span>{app.launchSection.webLabel}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href={app.launchSection.desktopHref}
                className="inline-flex h-12 items-center justify-between rounded-[4px] border border-[rgba(237,239,245,0.28)] bg-[#07080B] px-5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[var(--text)] hover:bg-[#111520]"
              >
                <span>{app.launchSection.desktopLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {windowsInstallers.length > 0 &&
                (isInstallerAvailable ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    {windowsInstallers.map((artifact) => (
                      <a
                        key={artifact.fileName}
                        href={artifact.url}
                        download={artifact.fileName}
                        onClick={() => handleInstallerClick(artifact.installerType)}
                        className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-[rgba(255,244,224,0.28)] bg-[#0E1118] px-3 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--ai-star)] transition-colors hover:border-[#FFF4E0] hover:bg-[#141926]"
                      >
                        <Download size={13} aria-hidden="true" className="shrink-0" />
                        <span>
                          {isSpanish ? "Descargar" : "Download"} {artifact.installerType}
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="inline-flex h-11 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0B0E14] px-4 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {isSpanish
                      ? "Próximamente · Instaladores .exe y .msi"
                      : "Coming soon · .exe & .msi installers"}
                  </div>
                ))}
              <p className="mt-1 inline-flex items-center gap-2 font-mono text-[0.68rem] text-[var(--muted)]">
                <GitHubMark size={13} />
                <span>{app.launchSection.licenseNote}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Architectural Hairline Family Directory (Zero uniform cards) */}
      <section className="border-t border-[rgba(237,239,245,0.16)]">
        <div className="mx-auto max-w-[1260px] px-5 pt-14 pb-20 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[rgba(237,239,245,0.14)] pb-5">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ai-star)]">
              {isSpanish ? "MÁS DE LA FAMILIA LOOMA" : "MORE FROM THE LOOMA FAMILY"}
            </span>
            <Link
              href="/#hero"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
            >
              <span>{isSpanish ? "Explorar suite completa" : "Explore full suite"}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid divide-y divide-[rgba(237,239,245,0.14)] border-b border-[rgba(237,239,245,0.14)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {siblings.map((sibling, idx) => {
              const isOrbital =
                sibling.slug === "docs" || sibling.slug === "sheets" || sibling.slug === "slides";
              return (
                <Link
                  key={sibling.slug}
                  href={`/apps/${sibling.slug}`}
                  className="group flex flex-col justify-between py-8 transition-colors hover:bg-white/[0.02] sm:px-6 lg:first:pl-2 lg:last:pr-2"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                      {sibling.slug === "pdf" ? (
                        <LoomaPdfLogo size={28} />
                      ) : isOrbital ? (
                        <AppEmblem app={sibling.slug as "docs" | "sheets" | "slides"} size={28} />
                      ) : (
                        <LoomaInstallerLogo size={28} />
                      )}
                    </div>

                    <h3 className="mt-6 font-serif text-[1.75rem] leading-tight text-[var(--text)] transition-colors group-hover:text-[var(--ai-star)]">
                      {sibling.name}
                    </h3>
                    <p className="mt-2 font-mono text-[0.68rem] uppercase text-[var(--muted)]">
                      {sibling.shortTag}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">
                      {sibling.familyCardSummary}
                    </p>
                  </div>

                  <div
                    className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em]"
                    style={{ color: sibling.accentHex }}
                  >
                    <span>{isSpanish ? "Explorar módulo" : "Explore module"}</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1.5"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
