"use client";

import { useState } from "react";
import { FileText, Plus, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import type { AppWorkbenchDesktopData } from "@/features/suite-apps/content/apps";
import { AppEmblem } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

interface QueuedChange {
  id: string;
  app: "docs" | "sheets" | "slides";
  fileName: string;
  changeLabel: string;
  synced: boolean;
}

export function DesktopInstrument({ workbench }: { workbench: AppWorkbenchDesktopData }) {
  const { isSpanish } = useLocale();
  const [offline, setOffline] = useState(true);
  const [changes, setChanges] = useState<QueuedChange[]>(() =>
    workbench.localTasks.map((t) => ({ ...t, synced: false }))
  );

  const pendingCount = changes.filter((c) => !c.synced).length;

  const handleToggleConnection = () => {
    setOffline((prev) => !prev);
  };

  const handleAddLocalChange = () => {
    const nextNum = changes.length + 1;
    const pool: Array<{
      app: "docs" | "sheets" | "slides";
      fileName: string;
      changeLabel: string;
    }> = [
      {
        app: "docs",
        fileName: "Notas_Vuelo.ldoc",
        changeLabel: `Párrafo local #${nextNum} guardado en disco`,
      },
      {
        app: "sheets",
        fileName: "Costos_Q1.lsht",
        changeLabel: `Recálculo local #${nextNum} guardado en disco`,
      },
      {
        app: "slides",
        fileName: "Deck_Directivo.lsld",
        changeLabel: `Ajuste de lámina #${nextNum} en cola`,
      },
    ];
    const picked = pool[nextNum % pool.length];
    setChanges((prev) => [
      {
        id: `local-${nextNum}`,
        app: picked.app,
        fileName: picked.fileName,
        changeLabel: picked.changeLabel,
        synced: false,
      },
      ...prev,
    ]);
  };

  const handleSyncQueue = () => {
    setOffline(false);
    setChanges((prev) => prev.map((c) => ({ ...c, synced: true })));
  };

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
      <WindowChrome
        title={workbench.installerName}
        badge={
          offline
            ? isSpanish
              ? "MODO OFFLINE ACTIVO"
              : "OFFLINE MODE ACTIVE"
            : isSpanish
              ? "WI-FI CONECTADO"
              : "WI-FI CONNECTED"
        }
        badgeTone={offline ? "star" : "sheets"}
        rightControls={
          <button
            type="button"
            aria-pressed={offline}
            onClick={handleToggleConnection}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.2)] bg-[#111520] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text)] transition-colors hover:border-[rgba(237,239,245,0.4)]"
          >
            {offline ? (
              <>
                <WifiOff size={12} aria-hidden="true" />
                <span>Simular Wi-Fi</span>
              </>
            ) : (
              <>
                <Wifi size={12} aria-hidden="true" />
                <span>Desconectar red</span>
              </>
            )}
          </button>
        }
      />

      <div className="grid lg:grid-cols-[248px_1fr]">
        <aside className="border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-4 lg:border-r lg:border-b-0">
          <div className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            <FileText size={12} aria-hidden="true" />
            <span>Entorno Win64</span>
          </div>
          <p className="mt-3 font-mono text-[0.72rem] leading-relaxed text-[var(--muted-strong)]">
            {workbench.systemSpecs}
          </p>
          <div className="mt-5 border-t border-[rgba(237,239,245,0.09)] pt-4 font-mono">
            <span className="block text-[0.64rem] uppercase text-[var(--muted)]">
              Cola pendiente
            </span>
            <span className="mt-1 block text-xl font-semibold text-[var(--ai-star)]">
              {isSpanish ? `Pendientes: ${pendingCount}` : `Pending: ${pendingCount}`}
            </span>
          </div>
        </aside>

        <div className="flex flex-col justify-between bg-[#080A0F] p-5 sm:p-6">
          <div className="max-h-60 divide-y divide-[rgba(237,239,245,0.08)] overflow-y-auto border border-[rgba(237,239,245,0.1)]">
            {changes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 bg-[#090C12] px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AppEmblem app={item.app} size={22} />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs text-[var(--text)]">{item.fileName}</p>
                    <p className="truncate text-xs text-[var(--muted-strong)]">
                      {item.changeLabel}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-[3px] border px-2.5 py-0.5 font-mono text-[0.62rem] uppercase",
                    item.synced
                      ? "border-[#10B981]/40 bg-[#10B981]/12 text-[#6EE7B7]"
                      : "border-[#FFF4E0]/30 bg-[#FFF4E0]/10 text-[var(--ai-star)]"
                  )}
                >
                  {item.synced ? "Sincronizado" : "En cola local"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddLocalChange}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#111520] px-4 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[rgba(237,239,245,0.45)]"
            >
              <Plus size={13} aria-hidden="true" />
              <span>{isSpanish ? "Editar archivo local" : "Edit local file"}</span>
            </button>
            <button
              type="button"
              onClick={handleSyncQueue}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] bg-[var(--ai-star)] px-4 py-2 font-mono text-xs font-semibold text-[#05060A] transition-transform hover:-translate-y-0.5"
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>{isSpanish ? "Reconectar y sincronizar" : "Reconnect & sync"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
