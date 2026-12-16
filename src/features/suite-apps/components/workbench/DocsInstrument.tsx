"use client";

import { useState } from "react";
import { Check, FolderTree, RotateCcw, Sparkles, X } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AppWorkbenchDocsData } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

export function DocsInstrument({ workbench }: { workbench: AppWorkbenchDocsData }) {
  const { isSpanish } = useLocale();
  const [activeTabId, setActiveTabId] = useState(workbench.tabs[0].id);
  const [decision, setDecision] = useState<"diff" | "accepted" | "rejected">("diff");

  const activeTab = workbench.tabs.find((tab) => tab.id === activeTabId) ?? workbench.tabs[0];

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    setDecision("diff");
  };

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
      <WindowChrome
        title={workbench.fileName}
        badge={workbench.linkedSource}
        badgeTone="docs"
        app="docs"
        rightControls={
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Modos de Looma Docs">
            {workbench.tabs.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectTab(tab.id)}
                  className={cn(
                    "cursor-pointer rounded-[3px] border px-2.5 py-1 font-mono text-[0.68rem] transition-colors",
                    isSelected
                      ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]"
                      : "border-[rgba(237,239,245,0.12)] bg-[#0E1118] text-[var(--muted-strong)] hover:border-[rgba(237,239,245,0.28)] hover:text-[var(--text)]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="grid lg:grid-cols-[248px_1fr]">
        {/* Left Document Structure & Synced Variables Rail */}
        <aside className="border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-4 lg:border-r lg:border-b-0">
          <div className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            <FolderTree size={12} aria-hidden="true" />
            <span>Estructura viva</span>
          </div>
          <ul className="mt-3 space-y-1 font-mono text-[0.72rem]">
            <li className="border-l-2 border-[#22D3EE] bg-white/[0.03] px-2.5 py-1.5 text-[var(--text)]">
              01 · Manifiesto apertura
            </li>
            <li className="border-l-2 border-transparent px-2.5 py-1.5 text-[var(--muted)]">
              02 · Capex e infraestructura
            </li>
            <li className="border-l-2 border-transparent px-2.5 py-1.5 text-[var(--muted)]">
              03 · Metas primer trimestre
            </li>
          </ul>

          <div className="mt-6 border-t border-[rgba(237,239,245,0.09)] pt-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
              Variable enlazada
            </p>
            <div className="mt-2 border border-[rgba(34,211,238,0.28)] bg-[#07090D] p-3 font-mono">
              <span className="block text-[0.64rem] text-[#22D3EE]">
                {activeTab.syncedMetricLabel}
              </span>
              <span className="mt-1 block text-xs font-semibold text-[var(--text)]">
                {activeTab.syncedMetricValue}
              </span>
            </div>
          </div>
        </aside>

        {/* Right Document Redline Canvas */}
        <div className="flex flex-col justify-between bg-[#080A0F] p-5 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.08)] pb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-[#22D3EE]">
                <Sparkles size={13} aria-hidden="true" />
                <span>{activeTab.promptChip}</span>
              </span>
              <span className="font-mono text-[0.64rem] uppercase text-[var(--muted)]">
                {decision === "diff"
                  ? isSpanish
                    ? "REVISION PENDIENTE"
                    : "PENDING REVIEW"
                  : decision === "accepted"
                    ? isSpanish
                      ? "COMMIT APLICADO"
                      : "CHANGE APPLIED"
                    : isSpanish
                      ? "TEXTO ORIGINAL"
                      : "ORIGINAL TEXT"}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-[32px_1fr] gap-3 font-sans text-[0.95rem] leading-relaxed">
              <div
                aria-hidden="true"
                className="select-none border-r border-[rgba(237,239,245,0.08)] pr-2 text-right font-mono text-[0.68rem] leading-7 text-[var(--muted)]"
              >
                <div>01</div>
                <div>02</div>
                <div>03</div>
                <div>04</div>
              </div>

              <div className="space-y-3">
                {decision === "diff" && (
                  <>
                    <div className="border-l-2 border-[#F43F5E] bg-[#F43F5E]/[0.06] px-4 py-3 text-[var(--muted)] line-through">
                      {activeTab.beforeText}
                    </div>
                    <div className="border-l-2 border-[#22D3EE] bg-[#22D3EE]/[0.07] px-4 py-3 text-[var(--text)]">
                      {activeTab.afterText}
                    </div>
                  </>
                )}

                {decision === "accepted" && (
                  <div className="border-l-2 border-[#22D3EE] bg-[#22D3EE]/[0.08] px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#22D3EE]">
                      <Check size={13} aria-hidden="true" />
                      <span>Cambio aplicado al documento y sincronizado</span>
                    </span>
                    <p className="mt-2 text-[var(--text)]">{activeTab.afterText}</p>
                  </div>
                )}

                {decision === "rejected" && (
                  <div className="border-l-2 border-[var(--muted)] bg-white/[0.03] px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                      <X size={13} aria-hidden="true" />
                      <span>Se conservó el texto original</span>
                    </span>
                    <p className="mt-2 text-[var(--muted-strong)]">{activeTab.beforeText}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.08)] pt-4">
            <div className="flex flex-wrap gap-2">
              {decision === "diff" ? (
                <>
                  <button
                    type="button"
                    onClick={() => setDecision("accepted")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] bg-[#22D3EE] px-4 py-2 font-mono text-xs font-semibold text-[#05060A] transition-transform hover:-translate-y-0.5"
                  >
                    <Check size={14} aria-hidden="true" />
                    <span>{isSpanish ? "Aceptar sugerencia" : "Accept suggestion"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision("rejected")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#111520] px-4 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[rgba(237,239,245,0.4)]"
                  >
                    <X size={14} aria-hidden="true" />
                    <span>{isSpanish ? "Rechazar" : "Reject"}</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setDecision("diff")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#111520] px-4 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[rgba(237,239,245,0.4)]"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{isSpanish ? "Restablecer comparación" : "Reset diff"}</span>
                </button>
              )}
            </div>

            <span className="font-mono text-[0.66rem] text-[var(--muted)]">
              RUST + TAURI V2 · MOTOR OPENXML .DOCX · MCP + IA LOCAL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
