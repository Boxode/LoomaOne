import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const desktop: SiteContent["desktop"] = {
  telemetry: "T+00:48 · WINDOWS DESKTOP",
  heading: "Works offline. Lives on your Windows.",
  subheadline:
    "Built with Rust and Tauri v2 (zero Electron) to open local files, system fonts, and offline AI with instant startup.",
  capsuleStatus: "CAPSULE DOCKED · LOCAL MODE READY",
  windowTitle: "Looma One Desktop — Local_Project.looma",
  windowBadge: "OFFLINE · AUTO-SYNC",
  features: [
    {
      title: "Opens local files immediately",
      detail: "Work directly on folders on your drive without uploading first.",
    },
    {
      title: "Zero interruptions offline",
      detail: "Draft documents, recalculate formulas, and refine decks anywhere.",
    },
    {
      title: "Syncs cleanly when back online",
      detail: "Local edits reconcile automatically in order once reconnected.",
    },
    {
      title: "Integrated local AI + MCP & BYOK",
      detail:
        "Run local models tuned to your RAM/CPU or connect MCP servers and your own API keys.",
    },
  ],
  ctaLabel: "Download Looma One",
  versionTag: `v${LAUNCHER_VERSION}`,
  requirementsNote: "Windows 10 / 11 (64-bit) · .exe & .msi installers · 8 GB RAM recommended",
  downloadHub: {
    defaultBadge: "RECOMMENDED INSTALLER · SUITE MANAGER",
    defaultNote:
      "Opens a dedicated window to download, update, and manage every Looma app from one place.",
    platformLabels: {
      win: "Windows (.exe / .msi)",
      mac: "macOS (.dmg)",
      linux: "Linux (.AppImage / .deb / .rpm)",
    },
    installerBadges: {
      exe: "Standard (.exe)",
      msi: "Enterprise (.msi)",
      dmg: "Universal (.dmg)",
      appimage: "Portable (.AppImage)",
      deb: "Debian / Ubuntu (.deb)",
      rpm: "Fedora / RHEL (.rpm)",
    },
    individualToggleShow: "Prefer to download apps individually?",
    individualToggleHide: "Hide individual installers",
    individualSubtitle:
      "Standalone per-app installers ready to download without installing the suite manager.",
    directDownloadLabel: "Download",
    openInHubLabel: "Open in Looma One",
    comingSoonLabel: "Coming soon",
    shaLabel: "SHA-256",
    copyShaLabel: "Copy",
    copiedShaLabel: "Copied",
    cdnEndpointLabel: "CDN",
  },
};
