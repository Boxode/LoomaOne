"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, MonitorDown } from "lucide-react";
import type { DesktopDownloadHubCopy } from "@/features/landing/content";
import { LoomaInstallerLogo } from "@/shared/ui";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import {
  detectClientPlatform,
  formatFileSize,
  getArtifactsForOs,
  type CdnCatalog,
  type OsTabId,
} from "@/features/desktop-distribution/lib/cdn";
import { cn } from "@/shared/lib/utils";
import { getInstallerBadge } from "../lib/installer-badge";

interface DesktopDownloadHubProps {
  catalog: CdnCatalog;
  ctaLabel: string;
  requirementsNote: string;
  copy: DesktopDownloadHubCopy;
  platform?: OsTabId;
  onPlatformChange?: (platform: OsTabId) => void;
}

const emptySubscribe = () => () => {};
const getServerPlatform = (): OsTabId => "win-x64";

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
        <span className="inline-flex items-center gap-2 text-(--ai-star)">
          <LoomaInstallerLogo size={18} />
          <span>{copy.defaultBadge}</span>
        </span>
        <span className="text-(--muted-strong) tabular-nums">
          v{catalog.launcher.version}
          {primaryArtifact ? ` · ${formatFileSize(primaryArtifact.sizeBytes)}` : ""}
        </span>
      </div>

      {/* Ruled Platform Switchboard */}
      <div
        role="group"
        aria-label="Operating system"
        className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.12)] border-b border-[rgba(237,239,245,0.12)] bg-[#07090E]"
      >
        {(
          [
            { id: "win-x64", code: "01", label: copy.platformLabels.win },
            { id: "mac-universal", code: "02", label: copy.platformLabels.mac },
            { id: "linux-x64", code: "03", label: copy.platformLabels.linux },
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
                  ? "bg-[#111520] text-(--ai-star) shadow-[inset_0_-2px_0_#FFF4E0]"
                  : "text-(--muted) hover:bg-[#0D1017] hover:text-(--text)"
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
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] border border-[rgba(255,244,224,0.34)] bg-[#111520] px-4 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-(--ai-star) transition-colors hover:border-[#FFF4E0] hover:bg-[#171C2A]"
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
            className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#111520] px-5 font-mono text-xs uppercase tracking-[0.08em] text-(--muted)"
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
                className="rounded-[2px] border border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-(--muted-strong) tabular-nums"
              >
                {getInstallerBadge(artifact, copy)} · {formatFileSize(artifact.sizeBytes)}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs leading-relaxed text-(--muted-strong)">{copy.defaultNote}</p>

        <p className="border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.68rem] text-(--muted)">
          {primaryArtifact?.requirements
            ? `${primaryArtifact.requirements} · ${installerSummary}`
            : requirementsNote}
        </p>
      </div>
    </div>
  );
}
