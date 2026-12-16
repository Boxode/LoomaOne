"use client";

import { useState, useSyncExternalStore } from "react";
import { Cpu, FolderOpen, RefreshCw, WifiOff } from "lucide-react";
import type { DesktopContent } from "@/features/landing/content";
import {
  detectClientPlatform,
  getCdnCatalog,
  type OsTabId,
} from "@/features/desktop-distribution/lib/cdn";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { LoomaInstallerLogo } from "@/shared/ui";
import { CapsuleLandingFrame } from "@/shared/layout/CapsuleLandingFrame";
import { DesktopDownloadHub, DesktopStandaloneTable } from "./DesktopDownloadHub";

interface DesktopOfflineSectionProps {
  content: DesktopContent;
}

const FEATURE_ICONS = [FolderOpen, WifiOff, RefreshCw, Cpu];
const emptySubscribe = () => () => {};
const getServerPlatform = (): OsTabId => "win-x64";

/**
 * Section 5: Windows/macOS Desktop offline capsule landing into a native instrument console.
 * Equal-height top split (Recommended Installer Console + Offline Autosync Console),
 * followed by a full-width ruled standalone installers table spanning all 12 columns.
 */
export function DesktopOfflineSection({ content }: DesktopOfflineSectionProps) {
  const { isSpanish } = useLocale();
  const catalog = getCdnCatalog();
  const detectedPlatform = useSyncExternalStore(
    emptySubscribe,
    detectClientPlatform,
    getServerPlatform
  );
  const [selectedPlatform, setSelectedPlatform] = useState<OsTabId | null>(null);
  const platform = selectedPlatform ?? detectedPlatform;

  return (
    <section
      id="escritorio"
      aria-labelledby="desktop-heading"
      className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
            <span className="inline-block h-2 w-2 bg-[#22D3EE]" aria-hidden="true" />
            <span className="text-[#22D3EE]">{content.telemetry}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>
              {isSpanish ? "RUNTIME_NATIVO // 100% LOCAL" : "NATIVE_RUNTIME // 100% LOCAL"}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
            />
            <span className="hidden text-[var(--muted-strong)] sm:inline">
              {isSpanish ? "SIN DEPENDENCIA CLOUD" : "NO CLOUD DEPENDENCY"}
            </span>
          </div>
        </div>

        {/* Equal-Height Architectural Split: Installer Console vs Native Desktop Frame */}
        <div className="relative grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Mechanical Download Console */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                {isSpanish ? "ESCRITORIO // OFFLINE FIRST" : "DESKTOP // OFFLINE FIRST"}
              </p>
              <h2
                id="desktop-heading"
                className="mt-3 font-serif text-[2.45rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.35rem]"
              >
                {content.heading}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[var(--muted-strong)]">
                {content.subheadline}
              </p>
            </div>

            <DesktopDownloadHub
              catalog={catalog}
              ctaLabel={content.ctaLabel}
              requirementsNote={content.requirementsNote}
              copy={content.downloadHub}
              platform={platform}
              onPlatformChange={setSelectedPlatform}
            />
          </div>

          {/* Right: Landing Capsule + Full-Height Native Windows Instrument Console */}
          <div className="flex flex-col lg:col-span-7">
            <CapsuleLandingFrame />
            <div
              id="escritorio-capsule"
              data-landed="false"
              className="flex flex-1 flex-col -translate-y-8 scale-[0.96] opacity-70 transition-all duration-1000 ease-[var(--ease-cosmic)] data-[landed=true]:translate-y-0 data-[landed=true]:scale-100 data-[landed=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100"
            >
              <div className="flex flex-1 flex-col overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.2)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
                {/* Precision Windows Instrument Title Bar */}
                <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.14)] bg-[#0B0E14] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <LoomaInstallerLogo size={18} />
                    <span className="truncate font-mono text-[0.7rem] text-[var(--text)]">
                      {content.windowTitle}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5 pl-2">
                    <span className="hidden rounded-[2px] border border-[rgba(16,185,129,0.34)] bg-[rgba(16,185,129,0.1)] px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[#A3E635] sm:inline-block">
                      {content.windowBadge}
                    </span>
                    <div aria-hidden="true" className="hidden items-center gap-1 sm:flex">
                      <span className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.24)] bg-[#141824]" />
                      <span className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.24)] bg-[#141824]" />
                      <span className="h-2.5 w-2.5 border border-[rgba(244,63,94,0.48)] bg-[rgba(244,63,94,0.2)]" />
                    </div>
                  </div>
                </div>

                {/* Docked Capsule Status Telemetry Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#07090E] px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                  <span className="inline-flex items-center gap-2 text-[var(--ai-star)]">
                    <span className="h-1.5 w-1.5 bg-[var(--ai-star)]" aria-hidden="true" />
                    <span>{content.capsuleStatus}</span>
                  </span>
                  <span className="text-[#10B981]">
                    {isSpanish ? "LOCAL READY · CACHÉ ACTIVO" : "LOCAL READY · CACHE ACTIVE"}
                  </span>
                </div>

                {/* 2x2 Hairline-Ruled Architectural Feature Grid (stretches cleanly to fill full height) */}
                <div className="relative grid flex-1 grid-cols-1 sm:grid-cols-2">
                  {/* Center Registration Crosshair on sm+ */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 bg-[#080A0F] px-1 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)] sm:block"
                  >
                    +
                  </span>

                  {content.features.map((feat, idx) => {
                    const Icon = FEATURE_ICONS[idx] ?? FolderOpen;
                    const borderClasses =
                      [
                        "border-b border-[rgba(237,239,245,0.12)] sm:border-r",
                        "border-b border-[rgba(237,239,245,0.12)]",
                        "border-b border-[rgba(237,239,245,0.12)] sm:border-b-0 sm:border-r",
                        "",
                      ][idx] ?? "";

                    return (
                      <div
                        key={feat.title}
                        className={`flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#0D1017] sm:p-8 ${borderClasses}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)] tabular-nums">
                              {isSpanish ? `0${idx + 1} // MÓDULO` : `0${idx + 1} // MODULE`}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[rgba(255,244,224,0.22)] bg-[#0D1018] text-[var(--ai-star)]">
                              <Icon size={15} aria-hidden="true" />
                            </span>
                          </div>
                          <h3 className="mt-4 text-[1rem] font-medium text-[var(--text)]">
                            {feat.title}
                          </h3>
                          <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--muted-strong)]">
                            {feat.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Window Footer Telemetry Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] px-4 py-3 font-mono text-[0.62rem] text-[var(--muted)]">
                  <span>
                    {isSpanish
                      ? "ARCHIVO_LOCAL: Proyecto_Local.looma"
                      : "LOCAL_FILE: Local_Project.looma"}
                  </span>
                  <span className="uppercase tracking-[0.12em] text-[var(--muted-strong)]">
                    {isSpanish ? "RECONCILIACIÓN EN COLA · LISTA" : "QUEUED RECONCILIATION · READY"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Standalone App Installers Table (spans all 12 columns cleanly, no dropdown) */}
        <div className="mt-10">
          <DesktopStandaloneTable
            catalog={catalog}
            copy={content.downloadHub}
            platform={platform}
            isSpanish={isSpanish}
          />
        </div>
      </div>
    </section>
  );
}
