import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PressKitRoute from "@/app/press-kit/page";
import { LocaleProvider } from "@/shared/layout";
import {
  LOGOS,
  PALETTE,
  PRESS_KIT_ZIP,
  contrastRatio,
  logoPaths,
  wcagLevel,
} from "@/features/press-kit";

const pub = (p: string) => path.join(process.cwd(), "public", p);

describe("press kit", () => {
  it("ships every declared logo file and the zip", () => {
    for (const logo of LOGOS) {
      const { svg, png1024, png256 } = logoPaths(logo.id);
      for (const file of [svg, png1024, png256]) {
        expect(fs.statSync(pub(file)).size).toBeGreaterThan(0);
      }
    }
    expect(fs.statSync(pub(PRESS_KIT_ZIP)).size).toBeGreaterThan(1000);
  });

  it("uses valid unique hex colours and never pure black/white", () => {
    const hexes = PALETTE.map((c) => c.hex);
    expect(new Set(hexes).size).toBe(hexes.length);
    for (const hex of hexes) expect(hex).toMatch(/^#[0-9A-F]{6}$/);
    expect(hexes).not.toContain("#000000");
    expect(hexes).not.toContain("#FFFFFF");
  });

  it("computes WCAG contrast", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 0);
    expect(wcagLevel(contrastRatio("#EDEFF5", "#05060A"))).toBe("AAA");
  });

  it("renders in English and Spanish", () => {
    const { unmount } = render(<PressKitRoute />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Looma story/i);
    expect(screen.getByRole("link", { name: /Download full kit/i })).toHaveAttribute(
      "href",
      PRESS_KIT_ZIP
    );
    unmount();
    render(
      <LocaleProvider initialLocale="es-MX">
        <PressKitRoute />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/historia de Looma/i);
  });
});
