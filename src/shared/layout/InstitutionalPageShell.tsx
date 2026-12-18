"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlueprintBackdrop, EditorialHero, PageCoordinateStrip } from "./editorial";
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
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <BlueprintBackdrop />
      <PageCoordinateStrip
        backLabel={isSpanish ? "Volver a Looma One" : "Back to Looma One"}
        sectionCode={sectionCode}
        telemetryTag={telemetryTag}
        accentHex={accentHex}
      />
      <EditorialHero
        eyebrow={eyebrow}
        headline={headline}
        headlineAccent={headlineAccent}
        accentHex={accentHex}
        lead={lead}
        metaSpecs={metaSpecs}
      />

      {/* Route Body */}
      <div className="mx-auto max-w-[1260px] px-4 pb-16 sm:px-8 sm:pb-24">{children}</div>

      {/* Cross-Route Institutional Index Bar */}
      <section
        aria-label={isSpanish ? "Índice documental" : "Documentation index"}
        className="border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] py-12"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <p className="mb-4 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--muted)">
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
                      <span className={isCurrent ? "text-(--ai-star)" : "text-(--muted)"}>
                        {`0${route.indexTag.replace(/^0/, "")}`}
                      </span>
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="text-(--muted) transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--ai-star)"
                      />
                    </div>
                    <p className="mt-2.5 text-[0.95rem] font-medium text-(--text) group-hover:text-(--ai-star)">
                      {route.label}
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-(--muted-strong)">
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
