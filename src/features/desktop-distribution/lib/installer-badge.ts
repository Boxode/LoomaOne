import type { DesktopDownloadHubCopy } from "@/features/landing/content";
import type { CdnArtifact } from "./cdn";

export function getInstallerBadge(artifact: CdnArtifact, copy: DesktopDownloadHubCopy): string {
  if (artifact.installerType === ".exe") return copy.installerBadges.exe;
  if (artifact.installerType === ".msi") return copy.installerBadges.msi;
  return copy.installerBadges.dmg;
}
