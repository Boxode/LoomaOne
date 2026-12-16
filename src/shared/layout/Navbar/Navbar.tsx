"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Home, Menu, X } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { LoomaOneLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavbarDrawers } from "./NavbarDrawers";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";
import type { OpenMenu } from "./navbar.constants";

interface NavbarProps {
  nav?: SiteContent["nav"];
}

/**
 * Floating 2026 Swiss Architectural command dock header with hover-safe technical drawers.
 */
export function Navbar({ nav: navOverride }: NavbarProps) {
  const { content, isSpanish } = useLocale();
  const nav = navOverride ?? content.nav;
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const lastScrollY = useRef(0);
  const closeTimerRef = useRef<number | null>(null);
  const headerContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<Exclude<OpenMenu, null>, HTMLButtonElement | null>>({
    apps: null,
    resources: null,
    support: null,
    studio: null,
  });

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openOnHover = (key: Exclude<OpenMenu, null>) => {
    cancelScheduledClose();
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 150);
  };

  const toggleMenu = (key: Exclude<OpenMenu, null>) => {
    cancelScheduledClose();
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    return () => cancelScheduledClose();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (mobileOpen || openMenu !== null) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 72) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    if (!mobileOpen && openMenu === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelScheduledClose();
        if (openMenu !== null) {
          const targetTrigger = triggerRefs.current[openMenu];
          setOpenMenu(null);
          targetTrigger?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        openMenu !== null &&
        headerContainerRef.current &&
        !headerContainerRef.current.contains(e.target as Node)
      ) {
        cancelScheduledClose();
        setOpenMenu(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [mobileOpen, openMenu]);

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
          "relative inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-[var(--muted-strong)] transition-all duration-200 hover:bg-[rgba(255,255,255,0.05)] hover:text-[var(--text)]",
          isOpen && "bg-[rgba(255,244,224,0.08)] text-[var(--ai-star)]"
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
            isOpen && "rotate-180 text-[var(--ai-star)] opacity-100"
          )}
        />
        {isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 -bottom-[5px] h-[1.5px] bg-[var(--ai-star)]"
          />
        )}
      </button>
    );
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[var(--z-navbar)] px-3.5 pt-3 sm:px-8 sm:pt-4 transition-transform duration-500 ease-[var(--ease-cosmic)]",
        hidden ? "-translate-y-[120%]" : "translate-y-0"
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
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,244,224,0.34)] to-transparent"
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

            <div className="hidden items-center gap-2 border-l border-[rgba(237,239,245,0.12)] pl-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)] xl:flex">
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
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.08)] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-[var(--ai-star)] transition-colors duration-200 hover:bg-[rgba(255,244,224,0.14)]"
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
              className="inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap text-[var(--muted-strong)] transition-colors duration-200 hover:bg-[rgba(255,255,255,0.05)] hover:text-[var(--text)]"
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
              href="/login"
              onClick={() => setOpenMenu(null)}
              className="hidden items-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.08em] whitespace-nowrap text-[var(--muted-strong)] transition-colors hover:border-[rgba(255,244,224,0.35)] hover:text-[var(--text)] md:inline-flex"
            >
              {isSpanish ? "Entrar" : "Sign in"}
            </Link>
            <Link
              href="/#hero"
              onClick={() => setOpenMenu(null)}
              className="hidden items-center gap-2 rounded-[4px] bg-[var(--ai-star)] px-3.5 py-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.09em] whitespace-nowrap text-[#05060A] transition-all duration-200 hover:bg-[#FFF9ED] hover:shadow-[0_0_24px_-4px_rgba(255,244,224,0.45)] sm:inline-flex"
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
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] text-[var(--text)] transition-colors hover:border-[rgba(255,244,224,0.35)] lg:hidden"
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
