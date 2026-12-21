import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import ContactPage from "@/app/contact/page";
import FaqPage from "@/app/faq/page";
import PricingPage from "@/app/pricing/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import SharedMemoryPage from "@/app/shared-memory/page";
import NotFound from "@/app/not-found";
import { LocaleProvider } from "@/shared/layout";
import { AppShowcasePage } from "@/features/suite-apps/components/AppShowcasePage";
import { APP_ORDER, getAppPage, getSiblingApps } from "@/features/suite-apps/content/apps";

vi.mock("next/dynamic", () => ({
  default: () => {
    const MockDynamic = () => null;
    return MockDynamic;
  },
}));

describe("Website pages smoke & bilingual checks", () => {
  it("renders HomePage with main landmark and English heading by default", () => {
    render(<HomePage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders PricingPage in English by default and Spanish when switched", () => {
    const { unmount } = render(<PricingPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Create and ship/i })).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <PricingPage />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { level: 1, name: /Crea e integra/i })).toBeInTheDocument();
  });

  it("renders FaqPage in English by default and Spanish when switched", () => {
    const { unmount } = render(<FaqPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Direct answers/i })).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <FaqPage />
      </LocaleProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Respuestas directas/i })
    ).toBeInTheDocument();
  });

  it("renders ContactPage in English by default and Spanish when switched", () => {
    const { unmount } = render(<ContactPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Direct contact/i })).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <ContactPage />
      </LocaleProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Contacto directo/i })
    ).toBeInTheDocument();
  });

  it("renders the 404 page with both locales and links to key destinations", () => {
    const { container } = render(<NotFound />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.querySelector('[data-locale="en"]')?.textContent).toBe(
      "This page isn't in the document."
    );
    expect(heading.querySelector('[data-locale="es-MX"]')?.textContent).toBe(
      "Esta página no está en el documento."
    );
    for (const href of ["/", "/apps/docs", "/shared-memory", "/pricing", "/faq", "/contact"]) {
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
  });

  it("renders SharedMemoryPage in English by default and Spanish when switched", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<SharedMemoryPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /remembers your document/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "With memory" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await user.click(screen.getByRole("button", { name: "Without memory" }));
    expect(
      screen.getByText("The AI only sees the text, so it answers generically.")
    ).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <SharedMemoryPage />
      </LocaleProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /recuerda tu documento/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText("Próximamente")).toHaveLength(3);
  });

  it("renders PrivacyPage and TermsPage in English by default and Spanish when switched", () => {
    const { unmount: u1 } = render(<PrivacyPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Your documents work/i })
    ).toBeInTheDocument();
    u1();

    const { unmount: u2 } = render(<TermsPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Clear terms/i })).toBeInTheDocument();
    u2();

    render(
      <LocaleProvider initialLocale="es-MX">
        <TermsPage />
      </LocaleProvider>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Condiciones claras/i })
    ).toBeInTheDocument();
  });

  it.each(APP_ORDER)("renders AppShowcasePage for /apps/%s in English and Spanish", (slug) => {
    const appEn = getAppPage(slug, "en")!;
    const siblingsEn = getSiblingApps(slug, "en");
    const { unmount } = render(<AppShowcasePage app={appEn} siblings={siblingsEn} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <AppShowcasePage app={appEn} siblings={siblingsEn} />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
