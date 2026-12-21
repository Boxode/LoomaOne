import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { getAppPage } from "@/features/suite-apps/content/apps";
import { AppPageWorkbench } from "@/features/suite-apps/components/workbench";

describe("AppPageWorkbench interactive instruments (English default)", () => {
  it("DocsInstrument switches demo scenes and can be paused", async () => {
    const user = userEvent.setup();
    const docsPage = getAppPage("docs", "en")!;
    render(<AppPageWorkbench workbench={docsPage.workbench} />);

    const copilotTab = screen.getByRole("tab", { name: /AI suggestions/i });
    expect(copilotTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText("You start the sentence. The AI suggests the rest.")
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Spelling/i }));
    expect(screen.getByRole("tab", { name: /Spelling/i })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Right-click the word and pick the correction.")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Templates/i }));
    expect(screen.getByText("Start from 15 templates.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Pause/i }));
    expect(screen.getByRole("button", { name: /Play/i })).toHaveAttribute("aria-pressed", "true");
  });

  it("SheetsInstrument switches query scenarios and updates displayed formula", async () => {
    const user = userEvent.setup();
    const sheetsPage = getAppPage("sheets", "en")!;
    render(<AppPageWorkbench workbench={sheetsPage.workbench} />);

    if (sheetsPage.workbench.kind !== "sheets") throw new Error("Expected sheets workbench");
    const secondScenario = sheetsPage.workbench.scenarios[1];
    await user.click(screen.getByRole("button", { name: /QUERY \/\/ 02/i }));

    expect(screen.getByText(secondScenario.formula)).toBeInTheDocument();
    expect(screen.getByText(secondScenario.summaryValue)).toBeInTheDocument();
  });

  it("SlidesInstrument switches slides and presentation themes", async () => {
    const user = userEvent.setup();
    const slidesPage = getAppPage("slides", "en")!;
    render(<AppPageWorkbench workbench={slidesPage.workbench} />);

    await user.click(screen.getByRole("button", { name: /Starlight/i }));
    expect(screen.getByText(/ACTIVE THEME: STARLIGHT/i)).toBeInTheDocument();

    if (slidesPage.workbench.kind !== "slides") throw new Error("Expected slides workbench");
    const secondSlide = slidesPage.workbench.slides[1];
    await user.click(
      screen.getByRole("button", { name: new RegExp(`Slide ${secondSlide.index}`) })
    );
    expect(screen.getByRole("heading", { name: secondSlide.title })).toBeInTheDocument();
  });

  it("PdfInstrument toggles redaction, text editing, and signature state", async () => {
    const user = userEvent.setup();
    const pdfPage = getAppPage("pdf", "en")!;
    render(<AppPageWorkbench workbench={pdfPage.workbench} />);

    expect(screen.getByText("SIGNED · PDF/A")).toBeInTheDocument();
    expect(screen.getByLabelText("Permanently redacted field")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Permanent redaction/i }));
    expect(screen.queryByLabelText("Permanently redacted field")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Signature & SHA seal/i }));
    expect(screen.getByText("EDITABLE DRAFT")).toBeInTheDocument();
  });

  it("DesktopInstrument installs with verification, gates cloud on both permissions and queues offline", async () => {
    const user = userEvent.setup();
    const desktopPage = getAppPage("desktop", "en")!;
    render(<AppPageWorkbench workbench={desktopPage.workbench} />);

    // Apps: a tampered file is rejected, a clean one installs
    await user.click(screen.getByRole("tab", { name: /Apps/ }));
    await user.click(screen.getByLabelText("Simulate a tampered file"));
    await user.click(screen.getByRole("button", { name: "Install" }));
    expect(
      await screen.findByText(/sha256 mismatch/i, undefined, { timeout: 4000 })
    ).toBeInTheDocument();
    await user.click(screen.getByLabelText("Simulate a tampered file"));
    await user.click(screen.getByRole("button", { name: "Install" }));
    expect(
      await screen.findByText("sha256 matches the catalog", undefined, { timeout: 4000 })
    ).toBeInTheDocument();

    // AI: the cloud route needs both permissions
    await user.click(screen.getByRole("tab", { name: /AI & MCP/ }));
    expect(screen.getByText(/Stays on your machine/)).toBeInTheDocument();
    await user.click(screen.getByLabelText("Allow cloud"));
    expect(screen.getByText(/Stays on your machine/)).toBeInTheDocument();
    await user.click(screen.getByLabelText("Provider enabled"));
    expect(screen.getByText(/Goes online/)).toBeInTheDocument();

    // Files: offline request waits, then runs when back online
    await user.click(screen.getByRole("tab", { name: /Files/ }));
    await user.click(screen.getByRole("button", { name: /Online/ }));
    await user.click(screen.getByRole("button", { name: "Request update" }));
    expect(screen.getByText("Waiting")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Offline/ }));
    expect(await screen.findByText("Completed", undefined, { timeout: 4000 })).toBeInTheDocument();
  }, 20000);
});
