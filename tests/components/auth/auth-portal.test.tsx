import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import nextConfig from "../../../next.config";
import LoginPage from "@/app/(auth)/login/page";
import SignupPage from "@/app/(auth)/signup/page";
import ForgotPasswordPage from "@/app/forgot-password/page";
import ResetPasswordPage from "@/app/reset-password/page";
import { LocaleProvider } from "@/shared/layout";
import { evaluatePasswordStrength, isValidEmail } from "@/features/auth";

vi.mock("next/dynamic", () => ({
  default: () => {
    const MockDynamic = () => null;
    return MockDynamic;
  },
}));

describe("Authentication Portal (/login & /signup) and Security Headers", () => {
  it("renders LoginPage in English with Continue with + icon-only Google, Microsoft, and GitHub buttons", async () => {
    const user = userEvent.setup();
    render(await LoginPage({ searchParams: Promise.resolve({}) }));

    expect(screen.getByRole("heading", { level: 1, name: /Welcome back/i })).toBeInTheDocument();
    expect(screen.queryByText(/ZERO-TRUST/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Continue with/i)).toBeInTheDocument();

    const googleBtn = screen.getByRole("button", { name: "Continue with Google" });
    const msBtn = screen.getByRole("button", { name: "Continue with Microsoft" });
    const ghBtn = screen.getByRole("button", { name: "Continue with GitHub" });
    expect(googleBtn).toBeInTheDocument();
    expect(msBtn).toBeInTheDocument();
    expect(ghBtn).toBeInTheDocument();

    await user.click(googleBtn);
    expect(screen.getByRole("status")).toHaveTextContent(/OAuth 2\.0 \+ PKCE flow with Google/i);
  });

  it("renders SignupPage in Spanish with Continuar con + icon-only buttons and validates form inputs", async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider initialLocale="es-MX">
        <SignupPage />
      </LocaleProvider>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: /Un solo universo/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/ZERO-TRUST/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Continuar con/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continuar con Google" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continuar con Microsoft" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continuar con GitHub" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Crear cuenta gratis/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/nombre completo/i);
  });

  it("auth helpers validate emails and password entropy accurately", () => {
    expect(isValidEmail("team@getlooma.one")).toBe(true);
    expect(isValidEmail("invalid-email")).toBe(false);
    expect(evaluatePasswordStrength("")).toBe(0);
    expect(evaluatePasswordStrength("Short1!")).toBeLessThan(3);
    expect(evaluatePasswordStrength("LoomaSecure!2026#Vault")).toBe(4);
  });

  it("next.config.ts configures poweredByHeader: false and full HTTP security headers", async () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    const headerRules = await nextConfig.headers?.();
    expect(headerRules).toBeDefined();
    const keys = headerRules?.[0]?.headers.map((h) => h.key) ?? [];
    expect(keys).toEqual(
      expect.arrayContaining([
        "Content-Security-Policy",
        "Strict-Transport-Security",
        "X-Frame-Options",
        "X-Content-Type-Options",
        "Referrer-Policy",
        "Permissions-Policy",
        "Cross-Origin-Opener-Policy",
        "Cross-Origin-Resource-Policy",
      ])
    );
  });

  it("renders ForgotPasswordPage and ResetPasswordPage with validation", async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <LocaleProvider initialLocale="en">
        <ForgotPasswordPage />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { name: /Reset your password/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Send reset link/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
    unmount();

    render(
      <LocaleProvider initialLocale="es-MX">
        <ResetPasswordPage />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { name: /Crea una nueva contraseña/i })).toBeInTheDocument();
    await user.type(screen.getByLabelText("Nueva contraseña"), "LoomaSecure!2026");
    await user.type(screen.getByLabelText("Confirmar nueva contraseña"), "DifferentPass!2026");
    await user.click(screen.getByRole("button", { name: /Guardar nueva contraseña/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/no coinciden/i);
  });
});
