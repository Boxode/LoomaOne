import { NextRequest } from "next/server";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { POST as weavePost } from "@/app/api/weave/route";
import FaqPage from "@/app/faq/page";
import PricingPage from "@/app/pricing/page";
import { Navbar } from "@/shared/layout";
import { AppShowcasePage } from "@/features/suite-apps/components/AppShowcasePage";
import { getSiteContent } from "@/features/landing/content";
import { getAppPage, getSiblingApps } from "@/features/suite-apps/content/apps";
import { getInstitutionalContent } from "@/features/trust-and-support/content/institutional";

describe("End-to-End User Journeys", () => {
  it("Navigation journey: opens Apps drawer, switches to Studio drawer, and dismisses with Escape", async () => {
    const user = userEvent.setup();
    const content = getSiteContent("es-MX");
    render(<Navbar nav={content.nav} />);

    const appsTrigger = screen.getByRole("button", { name: new RegExp(content.nav.apps.label) });
    await user.hover(appsTrigger);

    const appsDialog = screen.getByRole("dialog", { name: content.nav.apps.label });
    expect(appsDialog).toBeInTheDocument();

    const studioSwitchBtn = screen.getByRole("button", {
      name: new RegExp(`${content.nav.studio.label}\\s*→`),
    });
    await user.click(studioSwitchBtn);

    expect(screen.getByRole("dialog", { name: content.nav.studio.headline })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: content.nav.studio.headline })
    ).not.toBeInTheDocument();
  });

  it("App exploration journey: switches Docs demo scenes and pauses the animation", async () => {
    const user = userEvent.setup();
    const docsApp = getAppPage("docs")!;
    render(<AppShowcasePage app={docsApp} siblings={getSiblingApps("docs")} />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Right-click the word and pick the correction.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Pause/i }));
    expect(screen.getByRole("button", { name: /Play/i })).toBeInTheDocument();
  });

  it("Pricing evaluation journey: switches billing cycle, filters Image AI models, and simulates Basic plan", async () => {
    const user = userEvent.setup();
    render(<PricingPage />);

    await user.click(screen.getByRole("button", { name: /Monthly/i }));
    expect(screen.getByText("SWITCH TO ANNUAL · -20%")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /AI Image/i }));
    await user.click(screen.getByRole("button", { name: /Basic/i, pressed: false }));
    expect(screen.getByText(/Yield on Basic plan/i)).toBeInTheDocument();
  });

  it("FAQ discovery journey: filters entries by category and verifies counter update", async () => {
    const user = userEvent.setup();
    const { faqCategories, faqEntries } = getInstitutionalContent("en");
    render(<FaqPage />);

    const totalFormatted = String(faqEntries.length).padStart(2, "0");
    expect(screen.getByText(`SHOWING // ${totalFormatted}`)).toBeInTheDocument();

    const specificCategory = faqCategories.find((c) => c.id !== "all")!;
    const expectedCount = faqEntries.filter((e) => e.category === specificCategory.id).length;

    await user.click(screen.getByRole("button", { name: specificCategory.label }));
    expect(
      screen.getByText(`SHOWING // ${String(expectedCount).padStart(2, "0")}`)
    ).toBeInTheDocument();
  });

  it("Weave synthesis journey: generates synchronized Spanish and English workspaces via POST /api/weave", async () => {
    delete process.env.GEMINI_API_KEY;
    delete process.env.OPENAI_API_KEY;

    const esReq = new NextRequest("http://localhost:3000/api/weave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "Reporte trimestral de ventas LATAM", locale: "es-MX" }),
    });
    const esRes = await weavePost(esReq);
    expect(esRes.status).toBe(200);
    const esData = (await esRes.json()) as {
      source: string;
      example: {
        docs: { fileName: string };
        sheets: { fileName: string };
        slides: { cards: unknown[] };
      };
    };
    expect(esData.source).toBe("local");
    expect(esData.example.docs.fileName).toMatch(/\.ldoc$/);
    expect(esData.example.sheets.fileName).toMatch(/\.lsht$/);
    expect(esData.example.slides.cards).toHaveLength(3);

    const enReq = new NextRequest("http://localhost:3000/api/weave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "Q2 product launch plan and budget", locale: "en" }),
    });
    const enRes = await weavePost(enReq);
    expect(enRes.status).toBe(200);
  });
});
