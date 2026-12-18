import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { CdnArtifact } from "@/features/desktop-distribution/lib/cdn";
import type { AppPageData } from "@/features/suite-apps/content/apps";
import { GitHubMark } from "@/shared/ui";

interface Props {
  app: AppPageData;
  isSpanish: boolean;
  isInstallerAvailable: boolean;
  windowsInstallers: CdnArtifact[];
  onInstallerClick: (installerType: string) => void;
}

export function ShowcaseLaunchBand({
  app,
  isSpanish,
  isInstallerAvailable,
  windowsInstallers,
  onInstallerClick: handleInstallerClick,
}: Props) {
  return (
    <section className="border-t border-[rgba(237,239,245,0.14)] bg-[#0A0C12]">
      <div className="mx-auto max-w-315 px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: app.accentHex }}
            >
              {app.launchSection.eyebrow}
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] tracking-tight text-text">
              {app.launchSection.title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-(--muted-strong)">
              {app.launchSection.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link
              href={app.launchSection.webHref}
              className="inline-flex h-12 items-center justify-between rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <span>{app.launchSection.webLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href={app.launchSection.desktopHref}
              className="inline-flex h-12 items-center justify-between rounded-sm border border-[rgba(237,239,245,0.28)] bg-[#07080B] px-5 font-mono text-xs uppercase tracking-[0.06em] text-text transition-colors hover:border-text hover:bg-[#111520]"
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
                      className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-[rgba(255,244,224,0.28)] bg-[#0E1118] px-3 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ai-star transition-colors hover:border-[#FFF4E0] hover:bg-[#141926]"
                    >
                      <Download size={13} aria-hidden="true" className="shrink-0" />
                      <span>
                        {isSpanish ? "Descargar" : "Download"} {artifact.installerType}
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="inline-flex h-11 items-center justify-center rounded-sm border border-[rgba(237,239,245,0.16)] bg-[#0B0E14] px-4 font-mono text-[0.66rem] uppercase tracking-widest text-muted">
                  {isSpanish
                    ? "Próximamente · Instaladores .exe y .msi"
                    : "Coming soon · .exe & .msi installers"}
                </div>
              ))}
            <p className="mt-1 inline-flex items-center gap-2 font-mono text-[0.68rem] text-muted">
              <GitHubMark size={13} />
              <span>{app.launchSection.licenseNote}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
