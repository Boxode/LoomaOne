import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PricingPageExperience } from "@/features/pricing/components/PricingPageExperience";
import { MODEL_CONSUMPTION_CATALOG } from "@/features/pricing/content/pricing";

describe("PricingPageExperience", () => {
  it("toggles between annual and monthly billing", async () => {
    const user = userEvent.setup();
    render(<PricingPageExperience />);

    expect(screen.getByText("20% OFF APPLIED")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Monthly/i }));
    expect(screen.getByText("SWITCH TO ANNUAL · -20%")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Annual/i }));
    expect(screen.getByText("20% OFF APPLIED")).toBeInTheDocument();
  });

  it("filters model consumption table by category and updates plan yield column", async () => {
    const user = userEvent.setup();
    render(<PricingPageExperience />);

    const videoModelsCount = MODEL_CONSUMPTION_CATALOG.filter((m) => m.category === "video").length;
    await user.click(screen.getByRole("button", { name: /AI Video/i }));

    const rows = screen.getAllByRole("row");
    // 1 header row + filtered video rows
    expect(rows).toHaveLength(videoModelsCount + 1);

    await user.click(screen.getByRole("button", { name: /Studio Max/i, pressed: false }));
    expect(screen.getByText(/Yield on Studio Max plan/i)).toBeInTheDocument();
  });
});
