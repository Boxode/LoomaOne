/**
 * Client operating-system detection used to recommend the right installer.
 * Pure function over a small signals object so it can be unit tested without a browser.
 */
export type DesktopOs = "windows" | "macos" | "linux";
export type DetectedOs = DesktopOs | "mobile" | "unknown";

export interface NavigatorSignals {
  /** `navigator.userAgentData?.platform` (Chromium) — most reliable when present. */
  uaDataPlatform?: string;
  userAgent: string;
  /** `navigator.platform` (deprecated but still widely populated). */
  platform?: string;
  maxTouchPoints?: number;
}

export function detectDesktopOs(signals: NavigatorSignals): DetectedOs {
  const ua = signals.userAgent.toLowerCase();
  const uaData = (signals.uaDataPlatform ?? "").toLowerCase();
  const platform = (signals.platform ?? "").toLowerCase();

  // Phones and tablets cannot run the desktop installers. Android UAs also contain "Linux".
  if (/android|iphone|ipod|ipad|mobile|cros/.test(ua) || uaData === "android" || uaData === "ios") {
    return "mobile";
  }
  // iPadOS 13+ reports as a Mac but exposes touch points.
  if (platform === "macintel" && (signals.maxTouchPoints ?? 0) > 1) return "mobile";

  if (uaData === "windows" || ua.includes("windows") || platform.startsWith("win"))
    return "windows";
  if (
    uaData === "macos" ||
    ua.includes("mac os x") ||
    ua.includes("macintosh") ||
    platform.startsWith("mac")
  ) {
    return "macos";
  }
  if (
    uaData === "linux" ||
    ua.includes("linux") ||
    ua.includes("x11") ||
    platform.includes("linux")
  ) {
    return "linux";
  }
  return "unknown";
}

interface NavigatorWithUaData extends Navigator {
  userAgentData?: { platform?: string };
}

export function readNavigatorSignals(): NavigatorSignals {
  const nav = navigator as NavigatorWithUaData;
  return {
    uaDataPlatform: nav.userAgentData?.platform,
    userAgent: nav.userAgent,
    platform: nav.platform,
    maxTouchPoints: nav.maxTouchPoints,
  };
}
