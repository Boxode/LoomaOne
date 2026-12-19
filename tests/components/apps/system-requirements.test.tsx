import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowcaseSystemRequirements } from "@/features/suite-apps/components/showcase/ShowcaseSystemRequirements";
import { APP_ORDER, getAppPage } from "@/features/suite-apps/content/apps";
import { getSystemRequirements } from "@/features/suite-apps/content/system-requirements";
import { LocaleProvider } from "@/shared/layout";

describe("system requirements", () => {
  it("defines minimum and recommended values for every row, in both languages", () => {
    for (const slug of APP_ORDER) {
      for (const locale of ["en", "es-MX"] as const) {
        const req = getSystemRequirements(slug, locale);
        expect(req.groups.map((g) => g.id)).toEqual(["app", "files", "ai", "mcp"]);
        for (const group of req.groups) {
          for (const row of group.rows) {
            expect(row.minimum.length).toBeGreaterThan(2);
            expect(row.recommended.length).toBeGreaterThan(2);
          }
        }
      }
    }
  });

  it("uses an app-specific file-size row", () => {
    const files = (slug: (typeof APP_ORDER)[number]) =>
      getSystemRequirements(slug, "en").groups.find((g) => g.id === "files")!.rows[0].label;
    expect(files("docs")).toBe("Document size");
    expect(files("sheets")).toBe("Workbook size");
    expect(files("slides")).toBe("Deck size");
    expect(files("pdf")).toBe("PDF size");
  });

  it.each(APP_ORDER)("renders the section on the %s page, in English and Spanish", (slug) => {
    const app = getAppPage(slug, "en")!;
    const { unmount } = render(<ShowcaseSystemRequirements app={app} />);
    const en = screen.getByRole("region", { name: /Runs on the PC you already have/i });
    expect(within(en).getByText("MCP servers")).toBeInTheDocument();
    expect(within(en).getByText(/Local AI · memory/i)).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <ShowcaseSystemRequirements app={getAppPage(slug, "es-MX")!} />
      </LocaleProvider>
    );
    expect(screen.getByRole("region", { name: /Funciona en la PC/i })).toBeInTheDocument();
    expect(screen.getByText("Servidores MCP")).toBeInTheDocument();
  });
});
