"use client";

import Link from "next/link";
import { ArrowUpRight, Home, LifeBuoy, Sparkles } from "lucide-react";
import type { AppKey, SiteContent } from "@/features/landing/content";
import { useSignedIn } from "@/features/auth/hooks/useSignedIn";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { AppEmblem, ArgusZeroLogo, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ICON_MAP } from "./navbar.constants";

interface NavbarMobileDrawerProps {
  nav: SiteContent["nav"];
  onClose: () => void;
}

export function NavbarMobileDrawer({ nav, onClose }: NavbarMobileDrawerProps) {
  const { isSpanish } = useLocale();
  const signedIn = useSignedIn();
  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-label={nav.mobileMenuTitle}
      className="mt-2 max-h-[82vh] overflow-y-auto rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/98 p-4 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl lg:hidden"
    >
      {/* Primary Inicio Link */}
      <Link
        href="/#hero"
        onClick={onClose}
        className="flex items-center justify-between rounded-[4px] border border-[rgba(255,244,224,0.28)] bg-[rgba(255,244,224,0.08)] px-3.5 py-2.5 text-[0.9rem] font-medium text-(--ai-star)"
      >
        <span className="inline-flex items-center gap-2">
          <Home size={14} aria-hidden="true" />
          <span>{nav.homeLabel}</span>
        </span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>

      {/* 01 // Looma Apps */}
      <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
        {`01 // ${nav.apps.label}`}
      </p>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {nav.apps.items
          .filter((item) => item.id !== "memory")
          .map((item) => {
            const isOrbitApp = item.id === "docs" || item.id === "sheets" || item.id === "slides";
            return (
              <Link
                key={item.id}
                href={item.href ?? "/#hero"}
                onClick={onClose}
                className="flex items-center gap-2.5 rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-3 py-2 text-[0.85rem] text-(--text) hover:border-[rgba(255,244,224,0.25)]"
              >
                {item.id === "pdf" ? (
                  <LoomaPdfLogo size={22} />
                ) : isOrbitApp ? (
                  <AppEmblem app={item.id as AppKey} size={22} />
                ) : item.id === "argus-zero" ? (
                  <ArgusZeroLogo size={22} />
                ) : (
                  <LoomaInstallerLogo size={22} />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
      </div>

      {/* 02 // Recursos */}
      <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
        {`02 // ${nav.resources.label}`}
      </p>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {nav.resources.items.map((item) => {
          const Icon = ICON_MAP[item.id] ?? Sparkles;
          const inner = (
            <span className="flex w-full items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[0.83rem] text-(--text)">
                <Icon size={14} aria-hidden="true" className="text-(--muted-strong)" />
                <span>{item.label}</span>
              </span>
              {(item.badge ?? item.meta) && (
                <span className="font-mono text-[0.58rem] uppercase text-(--muted)">
                  {item.badge ?? item.meta}
                </span>
              )}
            </span>
          );
          return item.href ? (
            <Link
              key={item.id}
              href={item.href}
              onClick={onClose}
              className="flex items-center rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-3 py-2.5"
            >
              {inner}
            </Link>
          ) : (
            <div
              key={item.id}
              className="flex items-center rounded-[4px] border border-[rgba(237,239,245,0.1)] bg-[#05060A]/65 px-3 py-2.5"
            >
              {inner}
            </div>
          );
        })}
      </div>

      {/* 03 & 04 // Soporte & Precios */}
      <div className="mt-4 grid grid-cols-2 gap-1.5">
        <Link
          href="/#faq"
          onClick={onClose}
          className="flex items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-3 py-2.5 text-[0.85rem] text-(--text)"
        >
          <LifeBuoy size={14} aria-hidden="true" className="text-[#22D3EE]" />
          <span>{nav.support.label}</span>
        </Link>
        <Link
          href={nav.pricingHref}
          onClick={onClose}
          className="flex items-center justify-between rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-3 py-2.5 text-[0.85rem] text-(--text)"
        >
          <span>{nav.pricingLabel}</span>
          <ArrowUpRight size={14} aria-hidden="true" className="text-(--muted)" />
        </Link>
      </div>

      {/* 05 // Studio Darkroom Summary */}
      <div className="mt-3 rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]/90 p-3.5">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
          {`05 // ${nav.studio.statusTag}`}
        </p>
        <p className="mt-1 font-serif text-[1.1rem] text-(--text)">{nav.studio.headline}</p>
        <p className="mt-1 text-[0.75rem] leading-relaxed text-(--muted-strong)">
          {nav.studio.description}
        </p>
        <p className="mt-1.5 font-mono text-[0.6rem] text-(--ai-star-soft)">
          {nav.studio.subscriptionNote}
        </p>
      </div>

      <div className="mt-3 flex flex-col gap-2.5 border-t border-[rgba(237,239,245,0.12)] pt-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
            LANGUAGE / IDIOMA
          </span>
          <LanguageSwitcher compact />
        </div>
        <div className={signedIn ? "grid grid-cols-1 gap-2" : "grid grid-cols-2 gap-2"}>
          <Link
            href={signedIn ? "/account" : "/login"}
            onClick={onClose}
            className="flex items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#0A0D14] px-3 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-(--text)"
          >
            {signedIn
              ? isSpanish
                ? "Mi cuenta"
                : "Account"
              : isSpanish
                ? "Iniciar sesión"
                : "Sign in"}
          </Link>
          {!signedIn && (
            <Link
              href="/signup"
              onClick={onClose}
              className="flex items-center justify-center rounded-[4px] border border-[rgba(255,244,224,0.35)] bg-[rgba(255,244,224,0.08)] px-3 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-(--ai-star)"
            >
              {isSpanish ? "Crear cuenta" : "Sign up"}
            </Link>
          )}
        </div>
        <Link
          href="/#hero"
          onClick={onClose}
          className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-(--ai-star) px-4 py-2.5 font-mono text-[0.72rem] font-semibold uppercase tracking-widest text-[#05060A] transition-colors hover:bg-[#FFF9ED]"
        >
          <span>{nav.primaryCta}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
