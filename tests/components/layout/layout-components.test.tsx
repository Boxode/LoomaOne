import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { getSiteContent } from "@/features/landing/content";
import { Footer, Navbar } from "@/shared/layout";
import { AppEmblem, LoomaInstallerLogo, LoomaOneLogo, LoomaPdfLogo } from "@/shared/ui";
import { PUBLIC_ASSETS } from "@/shared/lib/assets";

describe("Layout components & brand marks", () => {
  const content = getSiteContent("es-MX");

  it("Navbar opens and closes desktop drawers and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Navbar nav={content.nav} />);

    const appsTrigger = screen.getByRole("button", { name: new RegExp(content.nav.apps.label) });
    expect(appsTrigger).toHaveAttribute("aria-expanded", "false");

    await user.hover(appsTrigger);
    expect(appsTrigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: content.nav.apps.label })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(appsTrigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog", { name: content.nav.apps.label })).not.toBeInTheDocument();
  });

  it("Navbar toggles mobile navigation drawer", async () => {
    const user = userEvent.setup();
    render(<Navbar nav={content.nav} />);

    const menuBtn = screen.getByRole("button", { name: content.nav.openMenuLabel });
    await user.click(menuBtn);
    expect(screen.getByRole("dialog", { name: content.nav.mobileMenuTitle })).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: content.nav.closeMenuLabel });
    await user.click(closeBtn);
    expect(
      screen.queryByRole("dialog", { name: content.nav.mobileMenuTitle })
    ).not.toBeInTheDocument();
  });

  it("Footer renders brand and institutional navigation links", () => {
    render(<Footer content={content} />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText(/© 2026 Looma One/i)).toBeInTheDocument();
  });

  it("LoomaMarks components use categorized public/assets/brand paths", () => {
    const { container } = render(
      <div>
        <LoomaOneLogo />
        <AppEmblem app="docs" />
        <AppEmblem app="sheets" />
        <AppEmblem app="slides" />
        <LoomaInstallerLogo />
        <LoomaPdfLogo />
      </div>
    );

    const imgs = Array.from(container.querySelectorAll("img"));
    const srcs = imgs.map((img) => img.getAttribute("src"));
    expect(srcs).toEqual([
      PUBLIC_ASSETS.brand.web.loomaOneBrandLogo,
      PUBLIC_ASSETS.brand.apps.docs,
      PUBLIC_ASSETS.brand.apps.sheets,
      PUBLIC_ASSETS.brand.apps.slides,
      PUBLIC_ASSETS.brand.launcher.loomaOneLogo,
      PUBLIC_ASSETS.brand.apps.pdf,
    ]);
  });
});
