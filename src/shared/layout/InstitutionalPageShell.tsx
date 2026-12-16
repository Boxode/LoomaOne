"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  getInstitutionalContent,
  type InstitutionalLink,
} from "@/features/trust-and-support/content/institutional";
import { cn } from "@/shared/lib/utils";

interface InstitutionalPageShellProps {
  activeId: InstitutionalLink["id"];
  telemetryTag: string;
  sectionCode: string;
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  accentHex?: string;
  lead: string;
  metaSpecs: Array<{ label: string; value: string }>;
  children: ReactNode;
}

function renderHeadlineWithAccent(headline: string, accent?: string, accentHex = "var(--ai-star)") {
  if (!accent) return headline;
  const idx = headline.lastIndexOf(accent);
  if (idx === -1) return headline;
  return (
    <>
      {headline.slice(0, idx)}
      <span className="italic" style={{ color: accentHex }}>
        {accent}
      </span>
      {headline.slice(idx + accent.length)}
    </>
  );
}

/**
 * Shared 2026 Swiss Architectural page frame for FAQ, Privacy, Terms, and Discord Contact.
 */
export function InstitutionalPageShell({
  activeId,
  telemetryTag,
  sectionCode,
  eyebrow,
  headline,
  headlineAccent,
  accentHex = "var(--ai-star)",
  lead,
  metaSpecs,
  children,
}: InstitutionalPageShellProps) {
  const { locale, isSpanish } = useLocale();
  const { routes } = getInstitutionalContent(locale);
  return (
    <main
      id="main-content"
      className="relative z-[var(--z-content)] flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      {/* Orthogonal 72px blueprint grid backdrop behind header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Top Architectural Coordinate Strip */}
      <div className="mx-auto max-w-[1260px] px-4 pt-24 sm:px-8 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] sm:px-4">
          <Link
            href="/#hero"
            className="inline-flex items-center gap-2 text-[var(--muted-strong)] transition-colors hover:text-[var(--ai-star)]"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-[var(--muted)] sm:inline">{sectionCode}</span>
            <span className="hidden text-[rgba(237,239,245,0.22)] sm:inline">{"/"}</span>
            <span style={{ color: accentHex }}>{telemetryTag}</span>
          </div>
        </div>
      </div>

      {/* Editorial Hero Header + Metadata Ledger */}
      <section className="mx-auto max-w-[1260px] px-4 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-[2.6rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.75rem]">
              {renderHeadlineWithAccent(headline, headlineAccent, accentHex)}
            </h1>
            <p className="mt-5 max-w-[56ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.06rem]">
              {lead}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
              <div className="divide-y divide-[rgba(237,239,245,0.1)]">
                {metaSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]"
                  >
                    <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
                      {spec.label}
                    </span>
                    <span className="text-right text-[var(--text)]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Route Body */}
      <div className="mx-auto max-w-[1260px] px-4 pb-16 sm:px-8 sm:pb-24">{children}</div>

      {/* Cross-Route Institutional Index Bar */}
      <section
        aria-label={isSpanish ? "Índice documental" : "Documentation index"}
        className="border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] py-12"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <p className="mb-4 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            {isSpanish ? "DOCUMENTACIÓN Y CANALES // ÍNDICE" : "DOCUMENTATION & CHANNELS // INDEX"}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {routes.map((route) => {
              const isCurrent = route.id === activeId;
              return (
                <Link
                  key={route.id}
                  href={route.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "group flex flex-col justify-between rounded-[6px] border p-4 transition-colors duration-200",
                    isCurrent
                      ? "border-[rgba(255,244,224,0.38)] bg-[rgba(255,244,224,0.05)]"
                      : "border-[rgba(237,239,245,0.12)] bg-[#080A0F] hover:border-[rgba(237,239,245,0.28)]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.12em]">
                      <span className={isCurrent ? "text-[var(--ai-star)]" : "text-[var(--muted)]"}>
                        {`0${route.indexTag.replace(/^0/, "")}`}
                      </span>
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ai-star)]"
                      />
                    </div>
                    <p className="mt-2.5 text-[0.95rem] font-medium text-[var(--text)] group-hover:text-[var(--ai-star)]">
                      {route.label}
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--muted-strong)]">
                      {route.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
