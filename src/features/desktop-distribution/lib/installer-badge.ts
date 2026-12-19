import type { DesktopDownloadHubCopy } from "@/features/landing/content";
import type { CdnArtifact } from "./cdn";

export function getInstallerBadge(artifact: CdnArtifact, copy: DesktopDownloadHubCopy): string {
  if (artifact.installerType === ".exe") return copy.installerBadges.exe;
  if (artifact.installerType === ".msi") return copy.installerBadges.msi;
  if (artifact.installerType === ".AppImage") return copy.installerBadges.appimage;
  if (artifact.installerType === ".deb") return copy.installerBadges.deb;
  if (artifact.installerType === ".rpm") return copy.installerBadges.rpm;
  return copy.installerBadges.dmg;
}
