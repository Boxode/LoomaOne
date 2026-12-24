import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AppDownloadsSection,
  detectDesktopOs,
  getArtifactsForOs,
  getCdnCatalog,
  getCdnEntryBySlug,
} from "@/features/desktop-distribution";
import { LocaleProvider } from "@/shared/layout";

const UA = {
  win: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.4 Safari/605.1.15",
  linux: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:127.0) Gecko/20100101 Firefox/127.0",
  android:
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36",
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
};

describe("detectDesktopOs", () => {
  it("detects the three desktop systems", () => {
    expect(detectDesktopOs({ userAgent: UA.win })).toBe("windows");
    expect(detectDesktopOs({ userAgent: UA.mac })).toBe("macos");
    expect(detectDesktopOs({ userAgent: UA.linux })).toBe("linux");
  });

  it("prefers userAgentData.platform when present", () => {
    expect(detectDesktopOs({ userAgent: "", uaDataPlatform: "macOS" })).toBe("macos");
    expect(detectDesktopOs({ userAgent: "", uaDataPlatform: "Windows" })).toBe("windows");
  });

  it("does not treat Android as Linux, and recognises iOS/iPadOS as mobile", () => {
    expect(detectDesktopOs({ userAgent: UA.android })).toBe("mobile");
    expect(detectDesktopOs({ userAgent: UA.iphone })).toBe("mobile");
    expect(detectDesktopOs({ userAgent: UA.mac, platform: "MacIntel", maxTouchPoints: 5 })).toBe(
      "mobile"
    );
  });

  it("returns unknown for unrecognised agents", () => {
    expect(detectDesktopOs({ userAgent: "curl/8.0" })).toBe("unknown");
  });
});

describe("catalog Linux artifacts", () => {
  it("exposes AppImage, deb and rpm for the launcher and every app", () => {
    const catalog = getCdnCatalog();
    for (const entry of [catalog.launcher, ...catalog.apps]) {
      const types = getArtifactsForOs(entry, "linux-x64").map((a) => a.installerType);
      expect(types).toEqual([".AppImage", ".deb", ".rpm"]);
    }
  });
});

describe("AppDownloadsSection", () => {
  afterEach(() => vi.unstubAllGlobals());

  function renderSection(slug: string, userAgent: string, isLauncherPage = false) {
    vi.stubGlobal("navigator", { userAgent, platform: "", maxTouchPoints: 0 });
    const catalog = getCdnCatalog();
    const entry = getCdnEntryBySlug(slug, catalog)!;
    return render(
      <LocaleProvider initialLocale="en">
        <AppDownloadsSection
          entry={entry}
          launcher={catalog.launcher}
          appName={entry.name}
          accentHex="#22D3EE"
          isLauncherPage={isLauncherPage}
        />
      </LocaleProvider>
    );
  }

  it("shows three systems, marks yours, and offers standalone + alternates", () => {
    renderSection("docs", UA.linux);
    expect(
      screen.getByRole("heading", { name: /Just Looma Docs\? Download it standalone/i })
    ).toBeInTheDocument();
    expect(screen.getByText("YOUR SYSTEM")).toBeInTheDocument();
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href") ?? "");
    // Real release files are named by GitHub ("Looma.Docs_0.1.0_amd64.deb"), so match loosely.
    // There is no Windows ARM64 portable: Looma Docs does not build one.
    for (const ext of [".dmg", ".exe", ".msi", "-x64.zip", ".AppImage", ".deb", ".rpm"]) {
      expect(
        links.some((h) => /looma[-.]docs/i.test(h) && h.endsWith(ext)),
        `missing a Looma Docs download ending in ${ext}`
      ).toBe(true);
    }
    expect(screen.getByRole("link", { name: /Standalone for Linux/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/\.AppImage$/)
    );
  });

  it("credits the synonym sources on the Docs and Sheets pages only", () => {
    const { unmount } = renderSection("docs", UA.win);
    expect(screen.getByRole("link", { name: "FreeDictionaryAPI.com" })).toHaveAttribute(
      "href",
      "https://freedictionaryapi.com"
    );
    expect(screen.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute(
      "href",
      "https://creativecommons.org/licenses/by-sa/4.0/"
    );
    expect(screen.getByText(/portable edition does not include/i)).toBeInTheDocument();
    unmount();
    const sheets = renderSection("sheets", UA.win);
    expect(screen.getByRole("link", { name: "FreeDictionaryAPI.com" })).toBeInTheDocument();
    expect(screen.queryByText(/portable edition does not include/i)).not.toBeInTheDocument();
    sheets.unmount();
    renderSection("slides", UA.win);
    expect(screen.queryByRole("link", { name: "FreeDictionaryAPI.com" })).not.toBeInTheDocument();
  });

  it("offers the Looma One desktop app as option 1 on app pages", () => {
    renderSection("sheets", UA.mac);
    expect(screen.getByRole("link", { name: /Looma One for macOS/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/looma-one.*\.dmg$/)
    );
  });

  it("shows the three systems with disabled coming-soon buttons for unreleased apps", () => {
    renderSection("sheets", UA.win);
    expect(
      screen.getByText(/Standalone installers for Looma Sheets are coming soon/i)
    ).toBeInTheDocument();
    for (const os of ["Windows", "macOS", "Linux"]) {
      expect(screen.getByRole("heading", { name: os })).toBeInTheDocument();
    }
    expect(screen.getAllByText("Coming soon").length).toBeGreaterThanOrEqual(3);
    expect(screen.queryByRole("link", { name: /Standalone for/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Looma One for Windows/i })).toBeInTheDocument();
  });

  it("omits option 1 on the desktop page itself", () => {
    renderSection("desktop", UA.win, true);
    expect(screen.queryByText(/OPTION 1/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Download for Windows/i })).toBeInTheDocument();
  });
});
