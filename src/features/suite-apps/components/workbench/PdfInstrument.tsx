"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AppWorkbenchPdfData } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

export function PdfInstrument({ workbench }: { workbench: AppWorkbenchPdfData }) {
  const { isSpanish } = useLocale();
  const [signed, setSigned] = useState(true);
  const [editedText, setEditedText] = useState(false);
  const [redacted, setRedacted] = useState(true);
  const [activePage, setActivePage] = useState(4);

  const pages = Array.from({ length: workbench.pageCount }, (_, i) => i + 1);

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
      <WindowChrome
        title={workbench.fileName}
        badge={
          signed
            ? isSpanish
              ? "FIRMADO · PDF/A"
              : "SIGNED · PDF/A"
            : isSpanish
              ? "BORRADOR EDITABLE"
              : "EDITABLE DRAFT"
        }
        badgeTone="pdf"
        app="pdf"
        rightControls={
          <span className="hidden font-mono text-[0.66rem] text-[var(--muted)] sm:inline">
            PÁG. 0{activePage} / 0{workbench.pageCount}
          </span>
        }
      />

      <div className="grid lg:grid-cols-[248px_1fr]">
        {/* Left Page Thumbnails & Tool Controls Rail */}
        <aside className="flex flex-col justify-between gap-5 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-4 lg:border-r lg:border-b-0">
          <div>
            <div className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              <FileText size={12} aria-hidden="true" />
              <span>Páginas ({workbench.pageCount})</span>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2 lg:grid-cols-2">
              {pages.map((page) => {
                const isCurrent = page === activePage;
                return (
                  <button
                    key={page}
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => setActivePage(page)}
                    className={cn(
                      "flex cursor-pointer flex-col items-start justify-between rounded-[3px] border p-2.5 text-left font-mono transition-colors",
                      isCurrent
                        ? "border-[#FB7185]/60 bg-[#E11D48]/12 text-[#FFE4E6]"
                        : "border-[rgba(237,239,245,0.1)] bg-[#080A0F] text-[var(--muted)] hover:border-[rgba(237,239,245,0.24)] hover:text-[var(--text)]"
                    )}
                  >
                    <span className="text-[0.62rem] tabular-nums">0{page}</span>
                    <span className="mt-2 h-1 w-full bg-current opacity-30" aria-hidden="true" />
                    <span className="mt-1 h-1 w-2/3 bg-current opacity-20" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-[rgba(237,239,245,0.09)] pt-4">
            <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              Herramientas activas
            </span>
            <button
              type="button"
              aria-pressed={editedText}
              onClick={() => setEditedText((prev) => !prev)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-[3px] border px-3 py-2 font-mono text-[0.68rem] transition-colors",
                editedText
                  ? "border-[#FB7185]/60 bg-[#E11D48]/15 text-[#FFE4E6]"
                  : "border-[rgba(237,239,245,0.16)] bg-[#0E121B] text-[var(--muted-strong)] hover:text-[var(--text)]"
              )}
            >
              <span>{isSpanish ? "Editar cláusula PDF" : "Edit PDF clause"}</span>
              <span>{editedText ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              aria-pressed={redacted}
              onClick={() => setRedacted((prev) => !prev)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-[3px] border px-3 py-2 font-mono text-[0.68rem] transition-colors",
                redacted
                  ? "border-[#FB7185]/60 bg-[#E11D48]/15 text-[#FFE4E6]"
                  : "border-[rgba(237,239,245,0.16)] bg-[#0E121B] text-[var(--muted-strong)] hover:text-[var(--text)]"
              )}
            >
              <span>{isSpanish ? "Censura permanente" : "Permanent redaction"}</span>
              <span>{redacted ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              aria-pressed={signed}
              onClick={() => setSigned((prev) => !prev)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-[3px] border px-3 py-2 font-mono text-[0.68rem] transition-colors",
                signed
                  ? "border-[#10B981]/50 bg-[#10B981]/14 text-[#A7F3D0]"
                  : "border-[rgba(237,239,245,0.16)] bg-[#0E121B] text-[var(--muted-strong)] hover:text-[var(--text)]"
              )}
            >
              <span>{isSpanish ? "Firma y sello SHA" : "Signature & SHA seal"}</span>
              <span>{signed ? "OK" : "OFF"}</span>
            </button>
          </div>
        </aside>

        {/* Right: Archival PDF Page Canvas */}
        <div className="flex flex-col justify-between bg-[#07090E] p-5 sm:p-7">
          <div className="mx-auto w-full max-w-[660px] rounded-[3px] border border-[#E2DDD2] bg-[#FAF8F4] p-6 text-[#0B0D12] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B0D12]/15 pb-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#5C574E]">
              <span>CONTRATO DE ARRENDAMIENTO · PÁG. 0{activePage}</span>
              <span>ESTÁNDAR PDF/A-2B</span>
            </div>

            <div className="mt-5 space-y-4">
              <div
                className={cn(
                  "rounded-[2px] border p-3.5 text-sm leading-relaxed transition-colors",
                  editedText
                    ? "border-[#E11D48]/50 bg-[#FFF1F2] text-[#0B0D12]"
                    : "border-transparent bg-transparent px-0 py-1 text-[#1E1C1A]"
                )}
              >
                {editedText && (
                  <span className="mb-1.5 inline-block font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#BE123C]">
                    TEXTO NATIVO EDITADO · SIN ROMPER MAQUETACIÓN
                  </span>
                )}
                <p>{editedText ? workbench.editedClause : workbench.originalClause}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#0B0D12]/12 py-3 text-xs">
                <span className="font-mono uppercase tracking-[0.08em] text-[#5C574E]">
                  {workbench.sensitiveFieldLabel}:
                </span>
                {redacted ? (
                  <span
                    aria-label={
                      isSpanish ? "Dato censurado permanentemente" : "Permanently redacted field"
                    }
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#0B0D12] px-3 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-[#FAF8F4]"
                  >
                    {isSpanish ? "████████████████ · REDACTADO" : "████████████████ · REDACTED"}
                  </span>
                ) : (
                  <span className="font-mono text-[#0B0D12]">{workbench.sensitiveFieldValue}</span>
                )}
              </div>

              {/* Signature & Cryptographic Seal Block */}
              <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
                <div className="min-w-[200px]">
                  <div className="flex h-14 items-end border-b border-[#0B0D12]/35 pb-1.5">
                    {signed ? (
                      <svg
                        viewBox="0 0 220 56"
                        className="h-11 w-40 text-[#BE123C]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M 10,44 C 28,14 52,4 64,8 C 75,12 60,42 72,44 C 84,46 98,22 112,25 C 122,27 126,41 146,40 C 164,39 182,32 204,28"
                          stroke="currentColor"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <span className="font-mono text-[0.65rem] text-[#7A7469]">
                        [ Espacio para firma ]
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#5C574E]">
                    {workbench.signerName}
                  </p>
                </div>

                {signed && (
                  <div className="rounded-[2px] border border-[#047857]/40 bg-[#ECFDF5] px-3 py-2 font-mono text-[0.6rem] text-[#065F46]">
                    <span className="block font-semibold uppercase tracking-[0.1em]">
                      SELLO VERIFICADO
                    </span>
                    <span className="mt-0.5 block opacity-80">{workbench.sealHash}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.64rem] text-[var(--muted)]">
            <span>MOTOR LOCAL PDF · 0 SUBIDAS A TERCEROS</span>
            <span className="text-[#FDA4AF]">
              {signed && redacted ? "LISTO PARA ENVÍO LEGAL" : "EDICIÓN EN CURSO"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
