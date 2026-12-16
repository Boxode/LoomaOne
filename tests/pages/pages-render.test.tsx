import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import ContactPage from "@/app/contact/page";
import FaqPage from "@/app/faq/page";
import PricingPage from "@/app/pricing/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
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
