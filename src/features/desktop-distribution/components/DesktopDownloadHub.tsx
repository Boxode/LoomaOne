"use client";

import { useState, useSyncExternalStore } from "react";
import { AppWindow, Download, ExternalLink, MonitorDown } from "lucide-react";
import type { DesktopDownloadHubCopy } from "@/features/landing/content";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import {
  detectClientPlatform,
  formatFileSize,
  getArtifactsForOs,
  type CdnArtifact,
  type CdnCatalog,
  type OsTabId,
} from "@/features/desktop-distribution/lib/cdn";
import { cn } from "@/shared/lib/utils";

interface DesktopDownloadHubProps {
  catalog: CdnCatalog;
  ctaLabel: string;
  requirementsNote: string;
  copy: DesktopDownloadHubCopy;
  platform?: OsTabId;
  onPlatformChange?: (platform: OsTabId) => void;
}

interface DesktopStandaloneTableProps {
  catalog: CdnCatalog;
  copy: DesktopDownloadHubCopy;
  platform: OsTabId;
  isSpanish?: boolean;
}

const emptySubscribe = () => () => {};
const getServerPlatform = (): OsTabId => "win-x64";

function getInstallerBadge(artifact: CdnArtifact, copy: DesktopDownloadHubCopy): string {
  if (artifact.installerType === ".exe") return copy.installerBadges.exe;
  if (artifact.installerType === ".msi") return copy.installerBadges.msi;
  return copy.installerBadges.dmg;
}

/**
 * Architectural OS installer console for Looma One (suite manager),
 * supporting both .exe (NSIS) and .msi (WiX) on Windows plus .dmg on macOS.
 */
export function DesktopDownloadHub({
  catalog,
  ctaLabel,
  requirementsNote,
  copy,
  platform: controlledPlatform,
  onPlatformChange,
}: DesktopDownloadHubProps) {
  const detectedPlatform = useSyncExternalStore(
    emptySubscribe,
    detectClientPlatform,
    getServerPlatform
  );
  const [internalPlatform, setInternalPlatform] = useState<OsTabId | null>(null);

  const platform = controlledPlatform ?? internalPlatform ?? detectedPlatform;
  const setPlatform = (next: OsTabId) => {
    setInternalPlatform(next);
    onPlatformChange?.(next);
  };

  const launcherArtifacts = getArtifactsForOs(catalog.launcher, platform);
  const primaryArtifact = launcherArtifacts[0];
  const secondaryArtifact = launcherArtifacts[1];

  function handleTrackDownload(appId: string, installerType?: string) {
    trackAnalyticsEvent({
      name: "cta_windows_click",
      properties: { appId, platform, ...(installerType ? { installerType } : {}) },
    });
  }

  const installerSummary = launcherArtifacts
    .map((item) => `${item.installerType} (${formatFileSize(item.sizeBytes)})`)
    .join(" · ");

  return (
    <div className="overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]">
      {/* Top Spec Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-2 text-[var(--ai-star)]">
          <LoomaInstallerLogo size={18} />
          <span>{copy.defaultBadge}</span>
        </span>
        <span className="text-[var(--muted-strong)] tabular-nums">
          v{catalog.launcher.version}
          {primaryArtifact ? ` · ${formatFileSize(primaryArtifact.sizeBytes)}` : ""}
        </span>
      </div>

      {/* Ruled Platform Switchboard */}
      <div
        role="group"
        aria-label="Operating system"
        className="grid grid-cols-2 divide-x divide-[rgba(237,239,245,0.12)] border-b border-[rgba(237,239,245,0.12)] bg-[#07090E]"
      >
        {(
          [
            { id: "win-x64", code: "01", label: copy.platformLabels.win },
            { id: "mac-universal", code: "02", label: copy.platformLabels.mac },
          ] as const
        ).map((item) => {
          const active = platform === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPlatform(item.id)}
              aria-pressed={active}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left font-mono text-[0.7rem] transition-colors",
                active
                  ? "bg-[#111520] text-[var(--ai-star)] shadow-[inset_0_-2px_0_#FFF4E0]"
                  : "text-[var(--muted)] hover:bg-[#0D1017] hover:text-[var(--text)]"
              )}
            >
              <span className="truncate">{item.label}</span>
              <span className="text-[0.58rem] opacity-65 tabular-nums">{item.code}</span>
            </button>
          );
        })}
      </div>

      {/* Primary & Secondary Mechanical Keycap Download CTAs + Description */}
      <div className="space-y-3 p-4">
        {primaryArtifact ? (
          <div
            className={cn(
              "grid gap-2.5",
              secondaryArtifact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            )}
          >
            <a
              href={primaryArtifact.url}
              download={primaryArtifact.fileName}
              onClick={() =>
                handleTrackDownload(catalog.launcher.id, primaryArtifact.installerType)
              }
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] border border-[#FFF4E0] bg-[#FFF4E0] px-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.24)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MonitorDown size={15} aria-hidden="true" className="shrink-0" />
              <span className="truncate">
                {secondaryArtifact
                  ? `${copy.directDownloadLabel} ${primaryArtifact.installerType}`
                  : ctaLabel}
              </span>
            </a>

            {secondaryArtifact && (
              <a
                href={secondaryArtifact.url}
                download={secondaryArtifact.fileName}
                onClick={() =>
                  handleTrackDownload(catalog.launcher.id, secondaryArtifact.installerType)
                }
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] border border-[rgba(255,244,224,0.34)] bg-[#111520] px-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[var(--ai-star)] transition-colors hover:border-[#FFF4E0] hover:bg-[#171C2A]"
              >
                <Download size={15} aria-hidden="true" className="shrink-0" />
                <span className="truncate">
                  {copy.directDownloadLabel} {secondaryArtifact.installerType}
                </span>
              </a>
            )}
          </div>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#111520] px-5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)]"
          >
            <MonitorDown size={16} aria-hidden="true" />
            <span>{ctaLabel}</span>
          </button>
        )}

        {launcherArtifacts.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {launcherArtifacts.map((artifact) => (
              <span
                key={artifact.fileName}
                className="rounded-[2px] border border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[var(--muted-strong)] tabular-nums"
              >
                {getInstallerBadge(artifact, copy)} · {formatFileSize(artifact.sizeBytes)}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs leading-relaxed text-[var(--muted-strong)]">{copy.defaultNote}</p>

        <p className="border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.68rem] text-[var(--muted)]">
          {primaryArtifact?.requirements
            ? `${primaryArtifact.requirements} · ${installerSummary}`
            : requirementsNote}
        </p>
      </div>
    </div>
  );
}

/**
 * Full-width Swiss Architectural table displaying all standalone per-app installers
 * (.exe & .msi on Windows, .dmg on macOS) across the full section container width.
 */
export function DesktopStandaloneTable({
  catalog,
  copy,
  platform,
  isSpanish = false,
}: DesktopStandaloneTableProps) {
  function handleTrackDownload(appId: string, installerType: string) {
    trackAnalyticsEvent({
      name: "cta_windows_click",
      properties: { appId, platform, installerType },
    });
  }

  const activePlatformLabel =
    platform === "win-x64" ? copy.platformLabels.win : copy.platformLabels.mac;

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95">
      {/* Table Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.14)] bg-[#0B0E14] px-4 py-3 sm:px-6">
        <div className="space-y-0.5">
          <p className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ai-star)]">
            <AppWindow size={14} aria-hidden="true" />
            <span>{copy.individualToggleShow}</span>
          </p>
          <p className="text-xs text-[var(--muted-strong)]">{copy.individualSubtitle}</p>
        </div>
        <span className="rounded-[2px] border border-[rgba(255,244,224,0.22)] bg-[#07090E] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[var(--ai-star)]">
          {activePlatformLabel}
        </span>
      </div>

      {/* Column Headers (Desktop Table) */}
      <div className="hidden grid-cols-12 items-center gap-4 border-b border-[rgba(237,239,245,0.1)] bg-[#07090E] px-6 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)] lg:grid">
        <span className="col-span-3">{isSpanish ? "01 // APLICACIÓN" : "01 // APPLICATION"}</span>
        <span className="col-span-4">{isSpanish ? "02 // DESCRIPCIÓN" : "02 // DESCRIPTION"}</span>
        <span className="col-span-2">{isSpanish ? "03 // VERSIÓN" : "03 // VERSION"}</span>
        <span className="col-span-3 text-right">
          {isSpanish ? "04 // INSTALADORES" : "04 // INSTALLERS"}
        </span>
      </div>

      {/* Ruled Table Rows */}
      <div className="divide-y divide-[rgba(237,239,245,0.1)]">
        {catalog.apps.map((app) => {
          const artifacts = getArtifactsForOs(app, platform);
          const firstArtifact = artifacts[0];
          const isAvailable = app.status === "available" && artifacts.length > 0;
          const localizedDescription = isSpanish
            ? (app.descriptionEs ?? app.description)
            : app.description;

          return (
            <div
              key={app.id}
              className="grid grid-cols-1 items-center gap-3 px-4 py-4 transition-colors hover:bg-[#0D1017] sm:px-6 lg:grid-cols-12 lg:gap-4"
            >
              {/* 01. App Identity */}
              <div className="flex items-center gap-3 lg:col-span-3">
                {app.accent === "star" ? (
                  <LoomaInstallerLogo size={26} className="shrink-0" />
                ) : app.accent === "pdf" ? (
                  <LoomaPdfLogo size={26} className="shrink-0" />
                ) : (
                  <AppEmblem app={app.accent} size={26} className="shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text)]">{app.name}</p>
                  <p className="font-mono text-[0.64rem] text-[var(--muted)] tabular-nums lg:hidden">
                    v{app.version}
                    {isAvailable && firstArtifact
                      ? ` · ${formatFileSize(firstArtifact.sizeBytes)}`
                      : ""}
                  </p>
                </div>
              </div>

              {/* 02. Description */}
              <p className="text-xs leading-relaxed text-[var(--muted-strong)] lg:col-span-4">
                {localizedDescription}
              </p>

              {/* 03. Version & Size (Desktop) */}
              <div className="hidden font-mono text-[0.68rem] text-[var(--muted-strong)] tabular-nums lg:col-span-2 lg:block">
                <span>v{app.version}</span>
                {isAvailable && firstArtifact && (
                  <span className="block text-[0.62rem] text-[var(--muted)]">
                    {formatFileSize(firstArtifact.sizeBytes)}
                  </span>
                )}
              </div>

              {/* 04. Direct Installers (.exe, .msi / .dmg) + Deep Link */}
              <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
                {isAvailable ? (
                  <>
                    {artifacts.map((artifact) => (
                      <a
                        key={artifact.fileName}
                        href={artifact.url}
                        download={artifact.fileName}
                        onClick={() => handleTrackDownload(app.id, artifact.installerType)}
                        className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#0E1118] px-3 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
                      >
                        <Download size={12} aria-hidden="true" className="shrink-0" />
                        <span>
                          {copy.directDownloadLabel} {artifact.installerType}
                        </span>
                      </a>
                    ))}
                    <a
                      href={app.deepLink}
                      className="inline-flex h-8 items-center gap-1 whitespace-nowrap px-1.5 font-mono text-[0.62rem] text-[var(--muted)] transition-colors hover:text-[var(--ai-star)]"
                      title={app.deepLink}
                    >
                      <ExternalLink size={11} aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">{copy.openInHubLabel}</span>
                    </a>
                  </>
                ) : (
                  <span className="rounded-[2px] border border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[var(--muted)]">
                    {copy.comingSoonLabel}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
