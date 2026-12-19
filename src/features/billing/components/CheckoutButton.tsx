"use client";

import { useState, type ReactNode } from "react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { CheckoutItem, Interval } from "../lib/checkout-catalog";

interface CheckoutButtonProps {
  item: CheckoutItem;
  interval?: Interval;
  credits?: number;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

function messageFor(code: string | null, isSpanish: boolean) {
  switch (code) {
    case "already_subscribed":
      return isSpanish
        ? "Ya tienes una suscripción. Adminístrala desde tu cuenta."
        : "You already have a subscription. Manage it from your account.";
    case "invalid_amount":
      return isSpanish
        ? "Elige entre 500 y 100,000 créditos."
        : "Choose between 500 and 100,000 credits.";
    case "too_many_attempts":
      return isSpanish
        ? "Demasiados intentos. Espera unos minutos."
        : "Too many attempts. Wait a few minutes.";
    case "not_configured":
    case "unknown_product":
      return isSpanish ? "La compra aún no está disponible." : "Checkout isn’t available yet.";
    default:
      return isSpanish
        ? "No pudimos abrir el pago. Inténtalo de nuevo."
        : "We couldn’t open checkout. Please try again.";
  }
}

/** Starts a Polar checkout. Signed-out visitors are sent to sign in and brought back. */
export function CheckoutButton({
  item,
  interval = "monthly",
  credits,
  disabled,
  className,
  children,
}: CheckoutButtonProps) {
  const { isSpanish } = useLocale();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ item, interval, credits }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string; code?: string };
      if (response.status === 401) {
        window.location.assign(new URL("/login?next=/pricing", window.location.origin).toString());
        return;
      }
      if (response.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setError(messageFor(data.code ?? null, isSpanish));
    } catch {
      setError(messageFor(null, isSpanish));
    }
    setBusy(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void start()}
        disabled={busy || disabled}
        className={className}
      >
        {children}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-xs text-[#FCA5A5]">
          {error}
        </p>
      )}
    </>
  );
}
