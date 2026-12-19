import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { AccountPage, type AccountProfile } from "@/features/account";
import { AuthPortal } from "@/features/auth";
import { LocaleProvider } from "@/shared/layout";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/login",
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));

beforeAll(() => {
  // jsdom does not implement <dialog> modality.
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
});

const baseProfile: AccountProfile = {
  id: "user-1",
  email: "ana@example.com",
  fullName: "Ana Morales",
  avatarUrl: null,
  providers: ["email", "google"],
  hasPassword: true,
  createdAt: "2026-01-10T10:00:00Z",
  lastSignInAt: "2026-12-18T10:00:00Z",
  pendingEmail: null,
  factors: [],
};

function renderAccount(profile: AccountProfile | null, locale: "en" | "es-MX" = "en") {
  return render(
    <LocaleProvider initialLocale={locale}>
      <AccountPage profile={profile} />
    </LocaleProvider>
  );
}

describe("AccountPage", () => {
  it("shows every section for a signed-in account", () => {
    renderAccount(baseProfile);
    for (const name of [
      "Profile",
      "Two-step verification",
      "Password",
      "Email address",
      "Sessions",
      "Looma Studio subscription",
      "Delete account",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
    expect(screen.getByText("ana@example.com", { selector: "p span" })).toBeInTheDocument();
  });

  it("warns when two-step verification is off and offers to turn it on", () => {
    renderAccount(baseProfile);
    expect(screen.getByText(/Recommended: your account holds credits/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Turn on two-step verification" })
    ).toBeInTheDocument();
  });

  it("lists enrolled authenticators and asks for a code before removing one", async () => {
    const user = userEvent.setup();
    renderAccount({
      ...baseProfile,
      factors: [{ id: "f1", friendlyName: "Pixel 9", createdAt: "2026-02-01T00:00:00Z" }],
    });
    expect(screen.getByText("Pixel 9")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remove" }));
    const dialog = await screen.findByRole("dialog", { name: /Remove this device/i });
    expect(within(dialog).getByLabelText(/Authenticator app code/i)).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Remove" })).toBeDisabled();
  });

  it("keeps the delete button disabled until the confirmation phrase is typed", async () => {
    const user = userEvent.setup();
    renderAccount(baseProfile);
    await user.click(screen.getByRole("button", { name: /Delete my account…/ }));

    const dialog = await screen.findByRole("dialog", { name: /Are you sure/i });
    const confirm = within(dialog).getByRole("button", { name: "Delete account permanently" });
    expect(confirm).toBeDisabled();

    const phrase = within(dialog).getByLabelText(/Type “delete my account”/i);
    await user.type(phrase, "delete my");
    expect(confirm).toBeDisabled();
    await user.type(phrase, " account");
    await waitFor(() => expect(confirm).toBeEnabled());
  });

  it("also requires a 6-digit code to delete when 2FA is on", async () => {
    const user = userEvent.setup();
    renderAccount({
      ...baseProfile,
      factors: [{ id: "f1", friendlyName: "Phone", createdAt: "2026-02-01T00:00:00Z" }],
    });
    await user.click(screen.getByRole("button", { name: /Delete my account…/ }));
    const dialog = await screen.findByRole("dialog", { name: /Are you sure/i });
    const confirm = within(dialog).getByRole("button", { name: "Delete account permanently" });

    await user.type(
      within(dialog).getByLabelText(/Type “delete my account”/i),
      "delete my account"
    );
    expect(confirm).toBeDisabled();
    await user.type(within(dialog).getByLabelText(/Authenticator app code/i), "123456");
    await waitFor(() => expect(confirm).toBeEnabled());
  });

  it("renders in Spanish with the Spanish confirmation phrase", async () => {
    const user = userEvent.setup();
    renderAccount(baseProfile, "es-MX");
    expect(screen.getByRole("heading", { level: 2, name: "Eliminar cuenta" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Eliminar mi cuenta…/ }));
    const dialog = await screen.findByRole("dialog", { name: /¿Seguro/i });
    expect(within(dialog).getByLabelText(/Escribe «eliminar mi cuenta»/i)).toBeInTheDocument();
  });

  it("shows billing as not connected instead of a dead pause button", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ status: "not_configured" }), { status: 200 }))
    );
    renderAccount(baseProfile);
    expect((await screen.findAllByText(/Billing is not connected/i)).length).toBeGreaterThan(0);
    expect(screen.queryByRole("button", { name: /Pause subscription/i })).not.toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it("shows the credit balance even without a subscription", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(JSON.stringify({ status: "none", portalUrl: null, credits: 2400 }), {
            status: 200,
          })
      )
    );
    renderAccount(baseProfile);
    expect(await screen.findByText("2,400")).toBeInTheDocument();
    expect(screen.getByText(/AI credits available|Credits available/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Buy credits" })).toHaveAttribute(
      "href",
      "/pricing#top-ups"
    );
    vi.unstubAllGlobals();
  });

  it("shows the plan, credits and a pause button that needs the typed phrase", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              status: "ok",
              credits: 1250,
              portalUrl: "https://polar.sh/looma/portal",
              summary: {
                planName: "Studio Pro",
                state: "active",
                currentPeriodEnd: "2027-01-18T00:00:00Z",
                cancelAtPeriodEnd: false,
                pauseScheduled: false,
                resumesAt: null,
                canPause: true,
                canResume: false,
              },
            }),
            { status: 200 }
          )
      )
    );
    renderAccount(baseProfile);
    expect(await screen.findByText("Studio Pro")).toBeInTheDocument();
    expect(screen.getByText("1,250")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Pause subscription…/ }));
    const dialog = await screen.findByRole("dialog", { name: /Pause your subscription/i });
    const confirm = within(dialog).getByRole("button", { name: "Pause subscription" });
    expect(confirm).toBeDisabled();
    await user.type(
      within(dialog).getByLabelText(/pause my subscription/i),
      "pause my subscription"
    );
    await waitFor(() => expect(confirm).toBeEnabled());
    vi.unstubAllGlobals();
  });

  it("explains when authentication is not configured", () => {
    renderAccount(null);
    expect(screen.getByText(/Authentication is not configured/i)).toBeInTheDocument();
  });
});

describe("login second-factor step", () => {
  it("falls back to the normal form when there is no session to upgrade", async () => {
    render(
      <LocaleProvider initialLocale="en">
        <AuthPortal mode="login" initialMfa />
      </LocaleProvider>
    );
    expect(await screen.findByRole("button", { name: "Sign in to Looma" })).toBeInTheDocument();
    expect(screen.queryByText("Two-step verification")).not.toBeInTheDocument();
  });
});
