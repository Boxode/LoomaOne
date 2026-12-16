import Link from "next/link";
import { ArrowUpRight, ChevronDown, MonitorDown } from "lucide-react";
import type { FaqFinalCtaContent } from "@/features/landing/content";
import { FinalCtaInteractive } from "./FinalCtaInteractive";

interface FaqFinalCtaSectionProps {
  content: FaqFinalCtaContent;
}

/**
 * Section 8: Swiss Architectural Ruled FAQ Ledger (zero-JS accessible <details>)
 * + Monumental Final CTA console where threads converge cleanly back to the Hero prompt.
 */
export function FaqFinalCtaSection({ content }: FaqFinalCtaSectionProps) {
  return (
    <>
      {/* FAQ LEDGER (native <details> for zero hydration cost & native keyboard support) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
      >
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
          {/* Top Coordinate Telemetry Strip */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
            <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
              <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
              <span className="text-[var(--ai-star)]">{content.telemetry}</span>
            </div>
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              {`ÍNDICE TÉCNICO // ${content.items.length} ENTRADAS`}
            </div>
          </div>

          {/* Editorial 2-Column Split: Title Rail + Single Ruled Ledger */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                {"ESPECIFICACIONES // FAQ"}
              </p>
              <h2
                id="faq-heading"
                className="mt-3 font-serif text-[2.4rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.35rem]"
              >
                {content.heading}
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--muted-strong)]">
                Privacidad, créditos compartidos entre aplicaciones, compatibilidad de archivos y
                funcionamiento sin conexión en Windows.
              </p>
            </div>

            <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 lg:col-span-7">
              <div className="divide-y divide-[rgba(237,239,245,0.12)]">
                {content.items.map((item, idx) => (
                  <details key={item.id} className="group" name="looma-faq" open={idx === 0}>
                    <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[0.96rem] font-medium text-[var(--text)] transition-colors hover:bg-[#0E1118] sm:px-6 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-baseline gap-3.5">
                        <span className="shrink-0 font-mono text-[0.64rem] text-[var(--ai-star)] tabular-nums">
                          {`0${idx + 1}`}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--ai-star)] transition-transform duration-300 group-open:rotate-180"
                      />
                    </summary>
                    <div className="border-t border-[rgba(237,239,245,0.08)] bg-[#06070B] px-5 pb-5 pt-3.5 pl-12 text-sm leading-relaxed text-[var(--muted-strong)] sm:px-6 sm:pl-14">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.14)] bg-[#06070B] px-5 py-3.5 font-mono text-[0.64rem] uppercase tracking-[0.11em] sm:px-6">
                <Link
                  href="/faq"
                  className="text-[var(--ai-star)] transition-colors hover:underline"
                >
                  {"VER TODAS LAS PREGUNTAS FRECUENTES →"}
                </Link>
                <Link
                  href="/contact"
                  className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
                >
                  {"CONTACTO EN DISCORD →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL ARCHITECTURAL CTA */}
      <section
        id="cta-final"
        aria-labelledby="final-cta-heading"
        className="relative z-[var(--z-content)] overflow-hidden border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          }}
        />

        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
            <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
              <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
              <span className="text-[var(--ai-star)]">{content.finalCta.telemetry}</span>
            </div>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              {"INICIO_SESIÓN // WEB + ESCRITORIO"}
            </span>
          </div>

          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <FinalCtaInteractive
              rewindLabel={content.finalCta.rewindLabel}
              headline={content.finalCta.headline}
              subheadline={content.finalCta.subheadline}
              promptPlaceholder={content.finalCta.promptPlaceholder}
              primaryCta={content.finalCta.primaryCta}
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#hero"
                className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#080A0F] px-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
              >
                <span>{content.finalCta.primaryCta}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="#escritorio"
                className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#0B0E14] px-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--ai-star)]"
              >
                <MonitorDown size={14} aria-hidden="true" />
                <span>{content.finalCta.secondaryCta}</span>
                <span className="text-[var(--ai-star)]">{content.finalCta.versionTag}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
