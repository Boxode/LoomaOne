import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { Footer, LocaleProvider, Navbar } from "@/shared/layout";
import { DEFAULT_LOCALE, getSiteContent, normalizeLocale } from "@/features/landing/content";

describe("Internationalization (EN default + ES switcher)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.cookie = "looma-locale=; path=/; max-age=0";
    document.documentElement.lang = "en";
  });

  it("defaults to English when no locale is specified", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    expect(getSiteContent().locale).toBe("en");
    expect(normalizeLocale(undefined)).toBe("en");
    expect(normalizeLocale("es-MX")).toBe("es-MX");
    expect(normalizeLocale("es")).toBe("es-MX");
    expect(normalizeLocale("en-US")).toBe("en");
  });

  it("opens in English by default and switches live to Spanish and back via Navbar switcher", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <Navbar />
        <Footer />
      </LocaleProvider>
    );

    // Default English
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("link", { name: /^Home$/i })).toBeInTheDocument();
    expect(screen.getByText(/END OF PAGE/i)).toBeInTheDocument();

    // Switch to Spanish
    const esButtons = screen.getAllByRole("button", { name: "Español" });
    await user.click(esButtons[0]);

    expect(document.documentElement.lang).toBe("es-MX");
    expect(window.localStorage.getItem("looma-locale")).toBe("es-MX");
    expect(screen.getByRole("link", { name: /^Inicio$/i })).toBeInTheDocument();
    expect(screen.getByText(/FIN DE PÁGINA/i)).toBeInTheDocument();

    // Switch back to English
    const enButtons = screen.getAllByRole("button", { name: "English" });
    await user.click(enButtons[0]);

    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem("looma-locale")).toBe("en");
    expect(screen.getByRole("link", { name: /^Home$/i })).toBeInTheDocument();
  });
});
