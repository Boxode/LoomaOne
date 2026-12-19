"use client";

import { AppWindow, Download, ExternalLink } from "lucide-react";
import type { DesktopDownloadHubCopy } from "@/features/landing/content";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import { formatFileSize, getArtifactsForOs, type CdnCatalog, type OsTabId } from "../lib/cdn";

interface DesktopStandaloneTableProps {
  catalog: CdnCatalog;
  copy: DesktopDownloadHubCopy;
  platform: OsTabId;
  isSpanish?: boolean;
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
    platform === "win-x64"
      ? copy.platformLabels.win
      : platform === "linux-x64"
        ? copy.platformLabels.linux
        : copy.platformLabels.mac;

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95">
      {/* Table Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.14)] bg-[#0B0E14] px-4 py-3 sm:px-6">
        <div className="space-y-0.5">
          <p className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--ai-star)">
            <AppWindow size={14} aria-hidden="true" />
            <span>{copy.individualToggleShow}</span>
          </p>
          <p className="text-xs text-(--muted-strong)">{copy.individualSubtitle}</p>
        </div>
        <span className="rounded-[2px] border border-[rgba(255,244,224,0.22)] bg-[#07090E] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-widest text-(--ai-star)">
          {activePlatformLabel}
        </span>
      </div>

      {/* Column Headers (Desktop Table) */}
      <div className="hidden grid-cols-12 items-center gap-4 border-b border-[rgba(237,239,245,0.1)] bg-[#07090E] px-6 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted) lg:grid">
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
                  <p className="text-sm font-medium text-(--text)">{app.name}</p>
                  <p className="font-mono text-[0.64rem] text-(--muted) tabular-nums lg:hidden">
                    v{app.version}
                    {isAvailable && firstArtifact
                      ? ` · ${formatFileSize(firstArtifact.sizeBytes)}`
                      : ""}
                  </p>
                </div>
              </div>

              {/* 02. Description */}
              <p className="text-xs leading-relaxed text-(--muted-strong) lg:col-span-4">
                {localizedDescription}
              </p>

              {/* 03. Version & Size (Desktop) */}
              <div className="hidden font-mono text-[0.68rem] text-(--muted-strong) tabular-nums lg:col-span-2 lg:block">
                <span>v{app.version}</span>
                {isAvailable && firstArtifact && (
                  <span className="block text-[0.62rem] text-(--muted)">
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
                        className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#0E1118] px-3 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-(--ai-star) hover:text-(--ai-star)"
                      >
                        <Download size={12} aria-hidden="true" className="shrink-0" />
                        <span>
                          {copy.directDownloadLabel} {artifact.installerType}
                        </span>
                      </a>
                    ))}
                    <a
                      href={app.deepLink}
                      className="inline-flex h-8 items-center gap-1 whitespace-nowrap px-1.5 font-mono text-[0.62rem] text-(--muted) transition-colors hover:text-(--ai-star)"
                      title={app.deepLink}
                    >
                      <ExternalLink size={11} aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">{copy.openInHubLabel}</span>
                    </a>
                  </>
                ) : (
                  <span className="rounded-[2px] border border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-(--muted)">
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
