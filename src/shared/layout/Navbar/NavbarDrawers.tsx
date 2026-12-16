"use client";

import Link from "next/link";
import { ArrowUpRight, Film, Image as ImageIcon, LifeBuoy, Monitor, Sparkles } from "lucide-react";
import type { AppKey, NavDropdownLink, SiteContent } from "@/features/landing/content";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { AppEmblem, LoomaPdfLogo, LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { ICON_MAP, ORBIT_CARD_ACCENT, type OpenMenu } from "./navbar.constants";

interface NavbarDrawersProps {
  nav: SiteContent["nav"];
  openMenu: Exclude<OpenMenu, null>;
  onClose: () => void;
  onOpenMenu: (key: Exclude<OpenMenu, null>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function NavbarDrawers({
  nav,
  openMenu,
  onClose,
  onOpenMenu,
  onMouseEnter,
  onMouseLeave,
}: NavbarDrawersProps) {
  const { isSpanish } = useLocale();
  const primaryApps = nav.apps.items.filter(
    (item): item is NavDropdownLink & { id: AppKey | "pdf" } =>
      item.id === "docs" || item.id === "sheets" || item.id === "slides" || item.id === "pdf"
  );
  const memoryItem = nav.apps.items.find((item) => item.id === "memory");
  const desktopItem = nav.apps.items.find((item) => item.id === "desktop");

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute inset-x-0 top-full hidden pt-2.5 lg:block"
    >
      {/* 1) LOOMA APPS — Architectural Two-Zone Orbital Console */}
      {openMenu === "apps" && (
        <div
          id="nav-apps-panel"
          role="dialog"
          aria-label={nav.apps.label}
          className="relative mx-auto max-w-[840px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
            <div className="flex items-center gap-2.5 text-[var(--ai-star)]">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--ai-star)]" aria-hidden="true" />
              <span>{`01 // ${nav.apps.statusTag}`}</span>
            </div>
            <span className="text-[var(--muted)]">
              {isSpanish ? "NÚCLEO ORBITAL · 01 — 04" : "ORBITAL CORE · 01 — 04"}
            </span>
          </div>

          <div className="grid grid-cols-[1.55fr_1fr]">
            {/* Left: Four Primary Suite Apps (2x2 clean hairline grid) */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[rgba(237,239,245,0.1)]">
              {primaryApps.map((appItem, idx) => {
                const accent = ORBIT_CARD_ACCENT[appItem.id];
                return (
                  <Link
                    key={appItem.id}
                    href={appItem.href ?? `/apps/${appItem.id}`}
                    onClick={onClose}
                    className={cn(
                      "group relative flex flex-col justify-between p-4 transition-colors duration-200",
                      accent.hoverBg
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 top-0 h-[2px] opacity-40 transition-opacity duration-200 group-hover:opacity-100",
                        accent.topBar
                      )}
                    />
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        {appItem.id === "pdf" ? (
                          <LoomaPdfLogo size={34} />
                        ) : (
                          <AppEmblem app={appItem.id} size={34} />
                        )}
                        <span className="font-mono text-[0.58rem] text-[var(--muted)]">
                          {`0${idx + 1}`}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-1">
                        <p className="text-[0.94rem] font-medium tracking-[-0.01em] text-[var(--text)] group-hover:text-[var(--ai-star)]">
                          {appItem.label}
                        </p>
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="shrink-0 text-[var(--muted)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)] group-hover:opacity-100"
                        />
                      </div>
                      <p className="mt-1.5 text-[0.76rem] leading-relaxed text-[var(--muted-strong)]">
                        {appItem.description}
                      </p>
                    </div>

                    {appItem.meta && (
                      <span
                        className={cn(
                          "mt-4 inline-block border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.62rem]",
                          accent.metaText
                        )}
                      >
                        {appItem.meta}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right: Shared Memory & Windows Desktop */}
            <div className="flex flex-col justify-between border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/75">
              <div className="divide-y divide-[rgba(237,239,245,0.1)]">
                {memoryItem && (
                  <Link
                    href={memoryItem.href ?? "/#contexto"}
                    onClick={onClose}
                    className="group flex items-start gap-3 p-4 transition-colors hover:bg-[rgba(255,244,224,0.04)]"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(255,244,224,0.28)] bg-[#080A0F]">
                      <LoomaStar size={14} glow={false} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.86rem] font-medium text-[var(--ai-star)]">
                          {memoryItem.label}
                        </span>
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="text-[var(--muted)] opacity-0 transition-opacity group-hover:text-[var(--ai-star)] group-hover:opacity-100"
                        />
                      </div>
                      <p className="mt-1 text-[0.74rem] leading-snug text-[var(--muted-strong)]">
                        {memoryItem.description}
                      </p>
                    </div>
                  </Link>
                )}

                {desktopItem && (
                  <Link
                    href={desktopItem.href ?? "/apps/desktop"}
                    onClick={onClose}
                    className="group flex items-start gap-3 p-4 transition-colors hover:bg-[rgba(255,255,255,0.03)]"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
                      <Monitor size={14} aria-hidden="true" className="text-[var(--text)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.86rem] font-medium text-[var(--text)] group-hover:text-[var(--ai-star)]">
                          {desktopItem.label}
                        </span>
                        {desktopItem.badge && (
                          <span className="rounded-[3px] border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#6EE7B7]">
                            {desktopItem.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[0.74rem] leading-snug text-[var(--muted-strong)]">
                        {desktopItem.description}
                      </p>
                      {desktopItem.meta && (
                        <span className="mt-1.5 inline-block font-mono text-[0.61rem] text-[var(--muted)]">
                          {desktopItem.meta}
                        </span>
                      )}
                    </div>
                  </Link>
                )}
              </div>

              {nav.apps.footerNote && (
                <div className="flex items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.1)] bg-[#040508] px-4 py-3 font-mono text-[0.6rem] text-[var(--muted)]">
                  <span className="leading-snug">{nav.apps.footerNote}</span>
                  <button
                    type="button"
                    onClick={() => onOpenMenu("studio")}
                    className="shrink-0 cursor-pointer whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[var(--ai-star)] hover:underline"
                  >
                    {`${nav.studio.label} →`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2) RECURSOS — Swiss Editorial & Brand Spec Ledger */}
      {openMenu === "resources" && (
        <div
          id="nav-resources-panel"
          role="dialog"
          aria-label={nav.resources.label}
          className="relative mx-auto max-w-[680px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
            <span className="text-[var(--ai-star)]">{`02 // ${nav.resources.statusTag ?? nav.resources.label}`}</span>
            <span className="text-[var(--muted)]">SPEC_ARCHIVE</span>
          </div>

          <div className="grid grid-cols-[1.08fr_1fr]">
            {/* Left: Practical Guides & FAQ */}
            <div className="divide-y divide-[rgba(237,239,245,0.1)] p-4">
              {nav.resources.items
                .filter((item) => item.id === "faq" || item.id === "tutorials")
                .map((item) => {
                  const Icon = ICON_MAP[item.id] ?? Sparkles;
                  return (
                    <Link
                      key={item.id}
                      href={item.href ?? "/#hero"}
                      onClick={onClose}
                      className="group flex items-start gap-3 py-3 first:pt-1 last:pb-1 transition-colors"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]">
                        <Icon
                          size={14}
                          aria-hidden="true"
                          className={item.id === "faq" ? "text-[#22D3EE]" : "text-[#10B981]"}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[0.86rem] font-medium text-[var(--text)] group-hover:text-[var(--ai-star)]">
                            {item.label}
                          </span>
                          {item.badge ? (
                            <span className="rounded-[3px] border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.1)] px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#6EE7B7]">
                              {item.badge}
                            </span>
                          ) : (
                            <ArrowUpRight
                              size={13}
                              aria-hidden="true"
                              className="text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100"
                            />
                          )}
                        </div>
                        <p className="mt-1 text-[0.74rem] leading-snug text-[var(--muted-strong)]">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>

            {/* Right: News + Press Kit & Typography Swatch */}
            <div className="flex flex-col justify-between border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/75 p-4">
              <div className="divide-y divide-[rgba(237,239,245,0.1)]">
                {nav.resources.items
                  .filter((item) => item.id === "news" || item.id === "press-kit")
                  .map((item) => {
                    const Icon = ICON_MAP[item.id] ?? Sparkles;
                    const isPressKit = item.id === "press-kit";
                    return (
                      <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-[0.86rem] font-medium text-[var(--text)]">
                            <Icon
                              size={14}
                              aria-hidden="true"
                              className={isPressKit ? "text-[#F43F5E]" : "text-[var(--ai-star)]"}
                            />
                            <span>{item.label}</span>
                          </span>
                          {item.meta && (
                            <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                              {item.meta}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[0.74rem] leading-snug text-[var(--muted-strong)]">
                          {item.description}
                        </p>

                        {isPressKit && (
                          <div className="mt-2.5 flex items-center gap-2">
                            <span className="font-serif text-[0.86rem] italic text-[var(--ai-star)]">
                              Aa
                            </span>
                            <span
                              className="h-3 w-3 rounded-[2px] border border-[rgba(237,239,245,0.3)] bg-[#05060A]"
                              title="#05060A"
                            />
                            <span className="h-3 w-3 rounded-[2px] bg-[#FFF4E0]" title="#FFF4E0" />
                            <span className="h-3 w-3 rounded-[2px] bg-[#22D3EE]" title="#22D3EE" />
                            <span className="h-3 w-3 rounded-[2px] bg-[#10B981]" title="#10B981" />
                            <span className="h-3 w-3 rounded-[2px] bg-[#F97316]" title="#F97316" />
                            <span className="h-3 w-3 rounded-[2px] bg-[#E11D48]" title="#E11D48" />
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>

              {nav.resources.footerNote && (
                <p className="mt-3 border-t border-[rgba(237,239,245,0.1)] pt-2.5 font-mono text-[0.58rem] text-[var(--muted)]">
                  {nav.resources.footerNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3) SOPORTE — Ruled Swiss Service Index */}
      {openMenu === "support" && (
        <div
          id="nav-support-panel"
          role="dialog"
          aria-label={nav.support.label}
          className="relative mx-auto max-w-[440px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-2 text-[var(--muted-strong)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span>{`03 // ${nav.support.statusTag ?? nav.support.label}`}</span>
            </span>
            <span className="text-[#6EE7B7]">ONLINE</span>
          </div>

          <div className="divide-y divide-[rgba(237,239,245,0.1)]">
            {nav.support.items.map((item) => {
              const Icon = ICON_MAP[item.id] ?? LifeBuoy;
              return (
                <Link
                  key={item.id}
                  href={item.href ?? "/#faq"}
                  onClick={onClose}
                  className="group flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[rgba(255,255,255,0.03)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]">
                      <Icon
                        size={14}
                        aria-hidden="true"
                        className="text-[var(--muted-strong)] transition-colors group-hover:text-[var(--ai-star)]"
                      />
                    </div>
                    <div>
                      <p className="text-[0.86rem] font-medium text-[var(--text)] group-hover:text-[var(--ai-star)]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[0.74rem] leading-snug text-[var(--muted-strong)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--muted)] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ai-star)] group-hover:opacity-100"
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-[rgba(237,239,245,0.12)] bg-[#040508] px-4 py-3 font-mono text-[0.6rem]">
            <span className="uppercase tracking-[0.1em] text-[var(--muted)]">
              {isSpanish ? "CANAL DIRECTO" : "DIRECT CHANNEL"}
            </span>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[#A5B4FC] hover:text-white"
            >
              <span>{isSpanish ? "Contacto en Discord →" : "Contact on Discord →"}</span>
            </Link>
          </div>
        </div>
      )}

      {/* 4) STUDIO — Darkroom Instrument Preview */}
      {openMenu === "studio" && (
        <div
          id="nav-studio-preview"
          role="dialog"
          aria-label={nav.studio.headline}
          className="relative mx-auto max-w-[780px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
            <span className="text-[var(--ai-star)]">{`05 // ${nav.studio.statusTag}`}</span>
            <span className="text-[var(--muted)]">
              {isSpanish ? "VIDEO + IMAGEN IA" : "AI VIDEO + IMAGE"}
            </span>
          </div>

          <div className="grid grid-cols-[0.95fr_1.5fr]">
            {/* Left Editorial Rail */}
            <div className="flex flex-col justify-between bg-[#080A0F]/90 p-5">
              <div>
                <h3 className="font-serif text-[1.72rem] leading-[1.06] tracking-[-0.02em] text-[var(--text)]">
                  {nav.studio.headline}
                </h3>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-[var(--muted-strong)]">
                  {nav.studio.description}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-[rgba(237,239,245,0.1)] pt-3.5 text-[0.72rem] leading-snug text-[var(--ai-star-soft)]">
                <LoomaStar size={14} glow={false} className="mt-0.5" />
                <span>{nav.studio.subscriptionNote}</span>
              </div>
            </div>

            {/* Right Visual Stage: Sharp Instrument Viewfinder & Composition Frame */}
            <div className="grid grid-cols-2 divide-x divide-[rgba(237,239,245,0.1)] border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/80">
              {nav.studio.tracks.map((track) => {
                const isVideo = track.id === "video";
                return (
                  <div key={track.id} className="flex flex-col justify-between p-4">
                    <div>
                      <div
                        className={cn(
                          "relative h-[78px] overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#070910]",
                          isVideo
                            ? "bg-[radial-gradient(circle_at_70%_28%,rgba(124,58,237,0.22),rgba(5,6,10,0.96)_72%)]"
                            : "bg-[radial-gradient(circle_at_30%_35%,rgba(34,211,238,0.2),rgba(5,6,10,0.96)_72%)]"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-2 top-2 h-2 w-2 border-l border-t border-[rgba(255,244,224,0.45)]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-2 top-2 h-2 w-2 border-r border-t border-[rgba(255,244,224,0.45)]"
                        />

                        {isVideo ? (
                          <div className="flex h-full flex-col justify-between p-2.5">
                            <div className="flex items-center justify-end">
                              <Film
                                size={13}
                                aria-hidden="true"
                                className="text-[var(--ai-star)]"
                              />
                            </div>
                            <div className="space-y-1">
                              <div className="relative h-1 w-full bg-[rgba(237,239,245,0.12)]">
                                <div className="h-full w-[42%] bg-[var(--ai-star)]" />
                                <span className="absolute left-[42%] top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-[var(--ai-star)] shadow-[0_0_8px_var(--ai-star)]" />
                              </div>
                              <p className="whitespace-nowrap font-mono text-[0.54rem] tracking-[0.05em] text-[var(--muted-strong)]">
                                {track.specs}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="flex h-full flex-col justify-between p-2.5">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-[rgba(237,239,245,0.08)]"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 right-1/3 w-px bg-[rgba(237,239,245,0.08)]"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[rgba(237,239,245,0.08)]"
                            />
                            <div className="relative flex items-center justify-end">
                              <ImageIcon
                                size={13}
                                aria-hidden="true"
                                className="text-[var(--ai-star)]"
                              />
                            </div>
                            <p className="relative font-mono text-[0.55rem] tracking-[0.06em] text-[var(--muted-strong)]">
                              {track.specs}
                            </p>
                          </div>
                        )}
                      </div>

                      <h4 className="mt-3 text-[0.88rem] font-medium text-[var(--text)]">
                        {track.title}
                      </h4>
                      <p className="mt-1 text-[0.73rem] leading-snug text-[var(--muted-strong)]">
                        {track.detail}
                      </p>
                    </div>

                    <ul className="mt-3 space-y-1 border-t border-[rgba(237,239,245,0.1)] pt-2.5">
                      {track.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-1.5 font-mono text-[0.58rem] text-[var(--muted)]"
                        >
                          <span aria-hidden="true" className="h-1 w-1 bg-[var(--ai-star)]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
