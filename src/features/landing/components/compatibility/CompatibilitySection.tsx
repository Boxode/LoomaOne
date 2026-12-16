import type { CompatibilityContent } from "@/features/landing/content";
import { CompatibilityPipeline } from "./CompatibilityPipeline";

interface CompatibilitySectionProps {
  content: CompatibilityContent;
}

/**
 * Section 6: File format compatibility (.docx, .xlsx, .pptx, .pdf, .csv)
 * 2026 Swiss Architectural × Precision I/O Codec Console redesign.
 */
export function CompatibilitySection({ content }: CompatibilitySectionProps) {
  return (
    <section
      id="compatibilidad"
      aria-labelledby="compatibility-heading"
      className="relative z-[var(--z-content)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
            <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
            <span className="text-[var(--ai-star)]">{content.telemetry}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>{"CODEC_IO // ESTÁNDARES ABIERTOS"}</span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
            />
            <span className="hidden text-[var(--muted-strong)] sm:inline">
              SIN BLOQUEO DE FORMATO
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Header with + Registration Crosshairs */}
        <div className="relative grid gap-6 border-b border-[rgba(237,239,245,0.14)] pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 right-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>

          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              {"INTEROPERABILIDAD // FLUJO LIMPIO"}
            </p>
            <h2
              id="compatibility-heading"
              className="mt-3 font-serif text-[2.4rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.45rem]"
            >
              {content.heading}
            </h2>
          </div>

          <div className="space-y-3">
            <p className="text-[0.98rem] leading-relaxed text-[var(--muted-strong)]">
              {content.subheadline}
            </p>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {`${content.formats.length} FORMATOS NATIVOS · FIDELIDAD ESTRUCTURAL`}
            </p>
          </div>
        </div>

        <CompatibilityPipeline
          content={{
            formats: content.formats,
            importLabel: content.importLabel,
            coreLabel: content.coreLabel,
            exportLabel: content.exportLabel,
            honestyNote: content.honestyNote,
          }}
        />
      </div>
    </section>
  );
}
