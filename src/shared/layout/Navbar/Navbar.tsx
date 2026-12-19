"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Home, Menu, X } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { useSignedIn } from "@/features/auth/hooks/useSignedIn";
import { LoomaOneLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavbarDrawers } from "./NavbarDrawers";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";
import type { OpenMenu } from "./navbar.constants";
import { useNavbarState } from "./useNavbarState";

interface NavbarProps {
  nav?: SiteContent["nav"];
}

/**
 * Floating 2026 Swiss Architectural command dock header with hover-safe technical drawers.
 */
export function Navbar({ nav: navOverride }: NavbarProps) {
  const { content, isSpanish } = useLocale();
  const signedIn = useSignedIn();
  const nav = navOverride ?? content.nav;
  const {
    hidden,
    scrolled,
    mobileOpen,
    setMobileOpen,
    openMenu,
    setOpenMenu,
    triggerRefs,
    menuButtonRef,
    headerContainerRef,
    cancelScheduledClose,
    openOnHover,
    scheduleClose,
    toggleMenu,
  } = useNavbarState();

  const renderTrigger = (
    key: Exclude<OpenMenu, null>,
    indexTag: string,
    label: string,
    controlsId: string
  ) => {
    const isOpen = openMenu === key;
    return (
      <button
        ref={(el) => {
          triggerRefs.current[key] = el;
        }}
        type="button"
        aria-expanded={isOpen}
        aria-controls={controlsId}
        onMouseEnter={() => openOnHover(key)}
        onClick={() => toggleMenu(key)}
        className={cn(
          "relative inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-(--muted-strong) transition-all duration-200 hover:bg-[rgba(255,255,255,0.05)] hover:text-(--text)",
          isOpen && "bg-[rgba(255,244,224,0.08)] text-(--ai-star)"
        )}
      >
        <span className="hidden font-mono text-[0.6rem] tracking-[0.06em] opacity-45 xl:inline">
          {indexTag}
        </span>
        <span>{label}</span>
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={cn(
            "opacity-60 transition-transform duration-200",
            isOpen && "rotate-180 text-(--ai-star) opacity-100"
          )}
        />
        {isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 bottom-[-5px] h-[1.5px] bg-(--ai-star)"
          />
        )}
      </button>
    );
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-(--z-navbar) px-3.5 pt-3 sm:px-8 sm:pt-4 transition-transform duration-500 ease-(--ease-cosmic)",
        hidden ? "translate-y-[-120%]" : "translate-y-0"
      )}
    >
      <div
        ref={headerContainerRef}
        onMouseLeave={scheduleClose}
        className="relative mx-auto max-w-[1260px]"
      >
        {/* Main Swiss Architectural Command Dock */}
        <nav
          aria-label={isSpanish ? "Navegación principal" : "Main navigation"}
          className={cn(
            "relative flex h-[56px] items-center justify-between gap-3 rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#06080E]/92 px-3 sm:px-4 transition-[border-color,box-shadow,background-color] duration-300 md:backdrop-blur-2xl",
            scrolled
              ? "border-[rgba(255,244,224,0.26)] bg-[#05060A]/96 shadow-[0_22px_56px_-18px_rgba(0,0,0,0.96)]"
              : "shadow-[0_14px_40px_-16px_rgba(0,0,0,0.88)]"
          )}
        >
          {/* Top specular edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-[rgba(255,244,224,0.34)] to-transparent"
          />

          {/* Corner architectural registration ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-2 w-2 rounded-tl-[6px] border-l border-t border-[rgba(255,244,224,0.35)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-2 w-2 rounded-tr-[6px] border-r border-t border-[rgba(255,244,224,0.35)]"
          />

          {/* Left: Brand Mark & Sector Telemetry */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/#hero"
              onMouseEnter={scheduleClose}
              onClick={() => setOpenMenu(null)}
              className="shrink-0 rounded-[4px] py-1 pr-1 transition-opacity hover:opacity-90"
            >
              <LoomaOneLogo />
            </Link>

            <div className="hidden items-center gap-2 border-l border-[rgba(237,239,245,0.12)] pl-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted) xl:flex">
              <span
                className="hero-beacon inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              <span>{"LOOMA-01"}</span>
            </div>
          </div>

          {/* Center: Ruled Architectural Command Strip (lg+) */}
          <div className="hidden items-center gap-1 rounded-[5px] border border-[rgba(237,239,245,0.1)] bg-[#040509]/85 p-1 lg:flex">
            <Link
              href="/#hero"
              onMouseEnter={scheduleClose}
              onClick={() => setOpenMenu(null)}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.08)] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-(--ai-star) transition-colors duration-200 hover:bg-[rgba(255,244,224,0.14)]"
            >
              <Home size={12} aria-hidden="true" />
              <span>{nav.homeLabel}</span>
            </Link>

            <span className="mx-0.5 h-3.5 w-px bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />

            {renderTrigger("apps", "01", nav.apps.label, "nav-apps-panel")}
            {renderTrigger("resources", "02", nav.resources.label, "nav-resources-panel")}
            {renderTrigger("support", "03", nav.support.label, "nav-support-panel")}

            <Link
              href={nav.pricingHref}
              onMouseEnter={scheduleClose}
              onClick={() => setOpenMenu(null)}
              className="inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-(--muted-strong) transition-colors duration-200 hover:bg-[rgba(255,255,255,0.05)] hover:text-(--text)"
            >
              <span className="hidden font-mono text-[0.6rem] tracking-[0.06em] opacity-45 xl:inline">
                04
              </span>
              <span>{nav.pricingLabel}</span>
            </Link>

            <span className="mx-0.5 h-3.5 w-px bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />

            {renderTrigger("studio", "05", nav.studio.label, "nav-studio-preview")}
          </div>

          {/* Right: Language Switcher + Sign in + Hardware Primary CTA + Mobile Toggle */}
          <div onMouseEnter={scheduleClose} className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher />
            <Link
              href={signedIn ? "/account" : "/login"}
              onClick={() => setOpenMenu(null)}
              className="hidden items-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.08em] whitespace-nowrap text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.35)] hover:text-(--text) md:inline-flex"
            >
              {signedIn ? (isSpanish ? "Mi cuenta" : "Account") : isSpanish ? "Entrar" : "Sign in"}
            </Link>
            <Link
              href="/#hero"
              onClick={() => setOpenMenu(null)}
              className="hidden items-center gap-2 rounded-[4px] bg-(--ai-star) px-3.5 py-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.09em] whitespace-nowrap text-[#05060A] transition-all duration-200 hover:bg-[#FFF9ED] hover:shadow-[0_0_24px_-4px_rgba(255,244,224,0.45)] sm:inline-flex"
            >
              <span>{nav.primaryCta}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? nav.closeMenuLabel : nav.openMenuLabel}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] text-(--text) transition-colors hover:border-[rgba(255,244,224,0.35)] lg:hidden"
            >
              {mobileOpen ? (
                <X size={17} aria-hidden="true" />
              ) : (
                <Menu size={17} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {openMenu !== null && (
          <NavbarDrawers
            nav={nav}
            openMenu={openMenu}
            onClose={() => setOpenMenu(null)}
            onOpenMenu={openOnHover}
            onMouseEnter={cancelScheduledClose}
            onMouseLeave={scheduleClose}
          />
        )}

        {mobileOpen && <NavbarMobileDrawer nav={nav} onClose={() => setMobileOpen(false)} />}
      </div>
    </header>
  );
}
