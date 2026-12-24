"use client";

import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import { cn } from "@/shared/lib/utils";
import { AppleMark, LinuxMark, WindowsMark } from "@/shared/ui";
import { APP_DOWNLOADS_EN, APP_DOWNLOADS_ES } from "../content/app-downloads.copy";
import { useDetectedOs } from "../hooks/useDetectedOs";
import {
  formatFileSize,
  getArtifactsForOs,
  getPortableArtifacts,
  type CdnArtifact,
  type CdnEntry,
  type OsTabId,
} from "../lib/cdn";
import type { DesktopOs } from "../lib/platform-detect";

interface AppDownloadsSectionProps {
  /** Catalog entry for the app shown on this page (or the launcher on `/apps/desktop`). */
  entry: CdnEntry;
  /** Looma One launcher entry, offered as "Option 1" on individual app pages. */
  launcher: CdnEntry;
  appName: string;
  accentHex: string;
  /** True on `/apps/desktop`, where the entry *is* the launcher. */
  isLauncherPage?: boolean;
}

const COLUMNS: Array<{ id: DesktopOs; tab: OsTabId; icon: typeof AppleMark }> = [
  { id: "macos", tab: "mac-universal", icon: AppleMark },
  { id: "windows", tab: "win-x64", icon: WindowsMark },
  { id: "linux", tab: "linux-x64", icon: LinuxMark },
];

function track(appId: string, os: DesktopOs, artifact: CdnArtifact, recommended: boolean) {
  trackAnalyticsEvent({
    name: "cta_windows_click",
    properties: { appId, platform: os, installerType: artifact.installerType, recommended },
  });
}

/**
 * Per-system download section shown under an app's specifications. Detects the visitor's OS,
 * highlights that column, and offers the main installer plus every alternative format.
 */
export function AppDownloadsSection({
  entry,
  launcher,
  appName,
  accentHex,
  isLauncherPage = false,
}: AppDownloadsSectionProps) {
  const { isSpanish } = useLocale();
  const copy = isSpanish ? APP_DOWNLOADS_ES : APP_DOWNLOADS_EN;
  const detected = useDetectedOs();
  const detectedOs: DesktopOs | null =
    detected === "windows" || detected === "macos" || detected === "linux" ? detected : null;
  const available = entry.status === "available";

  const headingText = isLauncherPage ? copy.headingLauncher : copy.headingStandalone(appName);
  const accentText = isLauncherPage ? copy.headingLauncherAccent : copy.headingAccent;
  const [headLead, headAccent] = headingText.endsWith(accentText)
    ? [headingText.slice(0, headingText.length - accentText.length), accentText]
    : [headingText, ""];

  const launcherDetected = COLUMNS.find((c) => c.id === detectedOs);
  const launcherPrimary = launcherDetected
    ? getArtifactsForOs(launcher, launcherDetected.tab)[0]
    : undefined;

  return (
    <section
      id="download-app"
      aria-labelledby="download-app-heading"
      className="relative border-t border-[rgba(237,239,245,0.14)] bg-[#07080B]"
    >
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.14)] px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] sm:px-8">
        <span className="text-(--muted-strong)">{copy.topLeft(appName)}</span>
        <span className="text-(--muted)">{copy.topRight}</span>
      </div>

      <div className="mx-auto max-w-315 px-5 pt-10 sm:px-8 sm:pt-14">
        {!isLauncherPage && (
          <div className="mb-12 grid gap-5 rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#0A0C12] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p
                className="font-mono text-[0.62rem] uppercase tracking-[0.16em]"
                style={{ color: accentHex }}
              >
                {copy.optionOneTag}
              </p>
              <h3 className="mt-2 font-serif text-[1.7rem] leading-tight text-(--text)">
                {copy.optionOneTitle}
              </h3>
              <p className="mt-2 max-w-[56ch] text-[0.88rem] leading-relaxed text-(--muted-strong)">
                {copy.optionOneBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:justify-end">
              {launcherPrimary && launcherDetected ? (
                <a
                  href={launcherPrimary.url}
                  download={launcherPrimary.fileName}
                  onClick={() => track(launcher.id, launcherDetected.id, launcherPrimary, true)}
                  className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-[#FFF4E0] bg-[#FFF4E0] px-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.24)] transition-transform hover:-translate-y-0.5"
                >
                  <Download size={14} aria-hidden="true" />
                  {copy.optionOneCta(copy.osLabels[launcherDetected.id])}
                </a>
              ) : null}
              <Link
                href="/apps/desktop"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0E1118] px-4 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
              >
                {copy.optionOneAll}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {!isLauncherPage && (
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
            {copy.optionTwoTag}
          </p>
        )}
        <h2
          id="download-app-heading"
          className="mt-3 max-w-[22ch] font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.04] tracking-[-0.02em] text-(--text)"
        >
          {headLead}
          <em style={{ color: accentHex }}>{headAccent}</em>
        </h2>
        <p className="mt-4 max-w-[64ch] text-[0.95rem] leading-relaxed text-(--muted-strong)">
          {isLauncherPage
            ? copy.leadLauncher
            : available
              ? copy.leadStandalone(appName)
              : copy.standaloneSoon(appName)}
        </p>
        {detected === "mobile" && (
          <p className="mt-3 font-mono text-[0.68rem] text-(--muted)">{copy.mobileNote}</p>
        )}
      </div>

      <div className="mx-auto mt-10 max-w-315 px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#07080B] md:grid-cols-3 md:divide-x md:divide-y-0">
          {COLUMNS.map(({ id, tab, icon: Icon }, idx) => {
            const artifacts = [
              ...getArtifactsForOs(entry, tab),
              ...(id === "windows" ? getPortableArtifacts(entry) : []),
            ];
            const [main, ...rest] = artifacts;
            const isYours = id === detectedOs;
            const osLabel = copy.osLabels[id];
            const mainLabel = isLauncherPage
              ? copy.downloadFor(osLabel)
              : copy.standaloneFor(osLabel);
            return (
              <div
                key={id}
                className={cn(
                  "relative flex flex-col transition-colors",
                  isYours && "bg-[#0B0E14] shadow-[inset_0_2px_0_#FFF4E0]"
                )}
              >
                <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.14)] px-6 py-3.5 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
                  <span
                    style={isYours ? { color: accentHex } : undefined}
                    className={cn(!isYours && "text-(--muted)")}
                  >
                    {isYours ? copy.yourSystem : copy.platform}
                  </span>
                  <span className="text-(--muted) tabular-nums">0{idx + 1}</span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0B0E14] text-(--text)"
                      style={isYours ? { borderColor: accentHex } : undefined}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[2rem] leading-none text-(--text)">
                        {osLabel}
                      </h3>
                      <p className="mt-1.5 font-mono text-[0.6rem] text-(--muted)">
                        {copy.osMeta[id]}
                      </p>
                    </div>
                  </div>

                  {main ? (
                    <>
                      <p className="mt-6 text-[1.02rem] font-medium text-(--text)">
                        {copy.formats[main.installerType]?.title ?? main.installerType}
                      </p>
                      <p className="mt-1 text-[0.88rem] leading-snug text-(--muted-strong)">
                        {copy.formats[main.installerType]?.note ?? main.requirements}
                        {available && (
                          <span className="font-mono text-[0.7rem] text-(--muted) tabular-nums">
                            {" "}
                            · {formatFileSize(main.sizeBytes)}
                          </span>
                        )}
                      </p>
                      {available ? (
                        <a
                          href={main.url}
                          download={main.fileName}
                          onClick={() => track(entry.id, id, main, isYours)}
                          className={cn(
                            "mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] border px-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] transition-colors",
                            isYours
                              ? "border-[#FFF4E0] bg-[#FFF4E0] text-[#05060A] hover:bg-white"
                              : "border-[rgba(237,239,245,0.24)] bg-transparent text-(--text) hover:border-[rgba(255,244,224,0.5)] hover:text-(--ai-star)"
                          )}
                        >
                          <Download size={14} aria-hidden="true" />
                          {mainLabel}
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="mt-5 inline-flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-[3px] border border-dashed border-[rgba(237,239,245,0.2)] bg-[#0A0D14] px-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-(--muted)"
                        >
                          <Download size={14} aria-hidden="true" className="opacity-60" />
                          {mainLabel}
                          <span className="text-(--ai-star)">· {copy.comingSoon}</span>
                        </span>
                      )}

                      {id === "linux" && (
                        <p className="mt-4 font-mono text-[0.62rem] leading-relaxed text-(--muted)">
                          {copy.linuxHint}
                        </p>
                      )}

                      <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-(--muted)">
                        {copy.otherFiles(appName, osLabel)}
                      </p>
                      <ul className="mt-3 border-t border-[rgba(237,239,245,0.14)]">
                        {rest.length === 0 && (
                          <li className="border-b border-[rgba(237,239,245,0.14)] py-4 text-[0.8rem] text-(--muted)">
                            {copy.noOtherFiles}
                          </li>
                        )}
                        {rest.map((artifact) => {
                          const format = copy.formats[artifact.installerType];
                          const inner = (
                            <>
                              <span className="min-w-0">
                                <span
                                  className={cn(
                                    "block text-[0.95rem] font-medium",
                                    available
                                      ? "text-(--text) group-hover:text-(--ai-star)"
                                      : "text-(--muted-strong)"
                                  )}
                                >
                                  {format?.title ?? artifact.installerType}
                                </span>
                                <span className="mt-0.5 block text-[0.82rem] leading-snug text-(--muted-strong)">
                                  {format?.note}
                                </span>
                                <span className="mt-1.5 block truncate font-mono text-[0.66rem] text-(--muted)">
                                  {available
                                    ? `${artifact.fileName} · ${formatFileSize(artifact.sizeBytes)}`
                                    : artifact.installerType}
                                </span>
                              </span>
                              {available ? (
                                <Download
                                  size={16}
                                  aria-hidden="true"
                                  className="mt-1 shrink-0 text-(--muted-strong) group-hover:text-(--ai-star)"
                                />
                              ) : (
                                <span className="mt-1 shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--ai-star)">
                                  {copy.comingSoon}
                                </span>
                              )}
                            </>
                          );
                          return (
                            <li
                              key={artifact.fileName}
                              className="border-b border-[rgba(237,239,245,0.14)]"
                            >
                              {available ? (
                                <a
                                  href={artifact.url}
                                  download={artifact.fileName}
                                  onClick={() => track(entry.id, id, artifact, isYours)}
                                  className="group flex items-start justify-between gap-4 py-4"
                                >
                                  {inner}
                                </a>
                              ) : (
                                <div
                                  aria-disabled="true"
                                  className="flex cursor-not-allowed items-start justify-between gap-4 py-4"
                                >
                                  {inner}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-(--muted)">
                      {copy.unavailable}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {available && (
          <p className="mt-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted) sm:px-8">
            {copy.checksumNote}
          </p>
        )}
        {(entry.id === "looma-docs" || entry.id === "looma-sheets") && (
          <p className="mx-auto mt-6 max-w-[72ch] text-center text-[0.82rem] leading-relaxed text-(--muted-strong)">
            {copy.synonymsCredit.lead}
            <a
              href="https://freedictionaryapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-(--ai-star)"
            >
              FreeDictionaryAPI.com
            </a>
            {copy.synonymsCredit.data}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="license noopener noreferrer"
              className="underline underline-offset-2 hover:text-(--ai-star)"
            >
              CC BY-SA 4.0
            </a>
            {copy.synonymsCredit.end}
            {entry.id === "looma-docs" && copy.synonymsCredit.notInPortable}
          </p>
        )}
      </div>
    </section>
  );
}
