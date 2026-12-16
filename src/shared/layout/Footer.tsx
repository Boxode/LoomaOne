"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { LanguageSwitcher } from "@/shared/layout/Navbar/LanguageSwitcher";
import { LoomaOneLogo } from "@/shared/ui";

interface FooterProps {
  content?: SiteContent;
}

const SUITE_SIGNATURES = [
  { id: "docs", label: "DOCS", href: "/apps/docs", color: "#22D3EE" },
  { id: "sheets", label: "SHEETS", href: "/apps/sheets", color: "#10B981" },
  { id: "slides", label: "SLIDES", href: "/apps/slides", color: "#F97316" },
  { id: "pdf", label: "PDF", href: "/apps/pdf", color: "#FB7185" },
  { id: "desktop", label: "DESKTOP", href: "/apps/desktop", color: "#FFF4E0" },
] as const;

/**
 * 2026 Swiss Architectural telemetry footer closing the page cleanly
 * with ruled columns, live core status readout, and architectural colophon.
 */
export function Footer({ content: contentOverride }: FooterProps) {
  const { content: localeContent, isSpanish } = useLocale();
  const content = contentOverride ?? localeContent;
  return (
    <footer className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] pb-10 pt-10 sm:pb-12 sm:pt-12">
      {/* Orthogonal 72px architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Calibration Telemetry Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/90 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.14em]">
            <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
            <span className="text-[var(--ai-star)]">
              {isSpanish
                ? "TERMINAL // LOOMA-01 · FIN DE PÁGINA"
                : "TERMINAL // LOOMA-01 · END OF PAGE"}
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <LanguageSwitcher compact />
            <span className="hidden sm:inline">ORBIT_SYSTEMS</span>
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-1.5 bg-[#22D3EE]" />
              <span className="h-1.5 w-1.5 bg-[#10B981]" />
              <span className="h-1.5 w-1.5 bg-[#F97316]" />
            </span>
          </div>
        </div>

        {/* Main Ruled Architectural Console Frame */}
        <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Rail: Brand Identity, System Status & Direct Suite Channels */}
            <div className="flex flex-col justify-between border-b border-[rgba(237,239,245,0.14)] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <LoomaOneLogo size={50} />
                  <div className="inline-flex items-center gap-2 rounded-[3px] border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.08)] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#6EE7B7]">
                    <span
                      className="hero-beacon h-1.5 w-1.5 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>SYNC_OK</span>
                  </div>
                </div>

                <p className="mt-5 font-serif text-[1.75rem] leading-[1.06] tracking-[-0.02em] text-[var(--text)]">
                  {content.brand.tagline}
                </p>

                <p className="mt-3 max-w-sm text-[0.88rem] leading-relaxed text-[var(--muted-strong)]">
                  {content.footer.description}
                </p>
              </div>

              <div className="mt-7 space-y-4">
                {/* Hardware channel pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {SUITE_SIGNATURES.map((sig) => (
                    <Link
                      key={sig.id}
                      href={sig.href}
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#05060A] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--muted-strong)] transition-colors hover:border-[rgba(255,244,224,0.32)] hover:text-[var(--text)]"
                    >
                      <span
                        className="h-1.5 w-1.5"
                        style={{ backgroundColor: sig.color }}
                        aria-hidden="true"
                      />
                      <span>{sig.label}</span>
                    </Link>
                  ))}
                </div>

                {/* Telemetry Status Block */}
                <div className="rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-3.5 py-2.5 font-mono">
                  <p className="text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
                    {content.footer.telemetryStamp}
                  </p>
                  <p className="mt-1 text-[0.68rem] tracking-[0.04em] text-[var(--muted)]">
                    {content.footer.statusText}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Rail: 3 Ruled Navigation Columns */}
            <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-7">
              {content.footer.columns.map((column, colIdx) => (
                <div key={column.heading} className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center border-b border-[rgba(237,239,245,0.1)] pb-3 font-mono text-[0.61rem] uppercase tracking-[0.11em]">
                      <h2 className="text-[var(--ai-star)]">
                        {`0${colIdx + 1} // ${column.heading}`}
                      </h2>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {column.links.map((link) => {
                        const isAppRoute = link.href.startsWith("/apps/");
                        const dotColor = link.href.includes("/docs")
                          ? "#22D3EE"
                          : link.href.includes("/sheets")
                            ? "#10B981"
                            : link.href.includes("/slides")
                              ? "#F97316"
                              : "#FFF4E0";

                        return (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="group flex items-center justify-between gap-2 rounded-[3px] py-1 text-[0.86rem] text-[var(--muted-strong)] transition-colors duration-150 hover:text-[var(--ai-star)]"
                            >
                              <span className="inline-flex items-center gap-2">
                                {isAppRoute && (
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 shrink-0 opacity-75 transition-opacity group-hover:opacity-100"
                                    style={{ backgroundColor: dotColor }}
                                  />
                                )}
                                <span>{link.label}</span>
                              </span>
                              <ArrowUpRight
                                size={12}
                                aria-hidden="true"
                                className="shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {`IDX_0${colIdx + 1}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Colophon & Legal Bar */}
          <div className="flex flex-col gap-4 border-t border-[rgba(237,239,245,0.14)] bg-[#05060A]/90 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[0.66rem] text-[var(--muted)]">
              <span className="text-[var(--muted-strong)]">{content.footer.copyright}</span>
              <span className="hidden text-[rgba(237,239,245,0.2)] sm:inline">{"/"}</span>
              <span>{content.footer.legalNote}</span>
            </div>

            <Link
              href="/#hero"
              className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted-strong)] transition-colors hover:border-[rgba(255,244,224,0.35)] hover:text-[var(--ai-star)]"
            >
              <span>{isSpanish ? "VOLVER AL INICIO" : "BACK TO TOP"}</span>
              <ArrowUp size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
