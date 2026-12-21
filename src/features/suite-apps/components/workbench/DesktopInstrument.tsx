"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Check, Cloud, HardDrive, Wifi, WifiOff } from "lucide-react";
import {
  formatFileSize,
  getArtifactsForOs,
  getCdnEntryBySlug,
} from "@/features/desktop-distribution/lib/cdn";
import type { AppWorkbenchDesktopData } from "@/features/suite-apps/content/apps";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { cn } from "@/shared/lib/utils";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";

type SceneId = "home" | "apps" | "ai" | "files";
type DocsState = "none" | "downloading" | "verifying" | "installed" | "failed";
type EngineState = "off" | "starting" | "on";
type QueueStatus = "pending" | "working" | "done";

interface QueueItem {
  id: number;
  kind: "install" | "update";
  status: QueueStatus;
}

const SCENES: SceneId[] = ["home", "apps", "ai", "files"];

const SUITE = [
  { id: "docs", name: "Looma Docs", bar: "linear-gradient(90deg,#2F6BFF,#22D3EE)" },
  { id: "sheets", name: "Looma Sheets", bar: "#10B981" },
  { id: "slides", name: "Looma Slides", bar: "#F97316" },
  { id: "pdf", name: "Looma PDF", bar: "#E11D48" },
] as const;

function SuiteIcon({ app, size }: { app: "docs" | "sheets" | "slides" | "pdf"; size: number }) {
  return app === "pdf" ? <LoomaPdfLogo size={size} /> : <AppEmblem app={app} size={size} />;
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const BTN =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.08em] transition-[transform,opacity,border-color] disabled:cursor-not-allowed disabled:opacity-40";
const BTN_PRIMARY = `${BTN} bg-[#FFF4E0] font-semibold text-[#05060A] shadow-[2px_2px_0_rgba(255,244,224,0.28)] enabled:hover:-translate-y-px`;
const BTN_GHOST = `${BTN} border border-[rgba(237,239,245,0.22)] bg-[#111520] text-(--text) enabled:hover:border-[rgba(237,239,245,0.45)]`;

function Pill({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "ok" | "star" | "bad";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-[2px] border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.12em]",
        tone === "ok" && "border-[#10B981]/40 bg-[#10B981]/10 text-[#6EE7B7]",
        tone === "star" && "border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]",
        tone === "bad" && "border-[#FB7185]/40 bg-[#E11D48]/12 text-[#FDA4AF]",
        tone === "neutral" && "border-[rgba(237,239,245,0.2)] text-(--muted-strong)"
      )}
    >
      {children}
    </span>
  );
}

function Check2({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 text-[0.8rem] text-(--text)",
        disabled && "cursor-not-allowed opacity-45"
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-3.5 w-3.5 accent-[#22D3EE]"
      />
      {label}
    </label>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#0B0E14] p-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export function DesktopInstrument({ workbench }: { workbench: AppWorkbenchDesktopData }) {
  const { isSpanish } = useLocale();
  const { ui, scenes } = workbench;
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const uid = useId();

  const [scene, setScene] = useState<SceneId>("home");
  const [docs, setDocs] = useState<DocsState>("none");
  const [progress, setProgress] = useState(0);
  const [tamper, setTamper] = useState(false);
  const tamperRef = useRef(false);
  const [engine, setEngine] = useState<EngineState>("off");
  const [providerOn, setProviderOn] = useState(false);
  const [allowCloud, setAllowCloud] = useState(false);
  const [online, setOnline] = useState(true);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const nextId = useRef(1);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Real version and installer size come from the same catalog the download buttons use.
  const docsInfo = useMemo(() => {
    const entry = getCdnEntryBySlug("docs");
    const art = entry ? getArtifactsForOs(entry, "win-x64")[0] : undefined;
    return {
      version: entry?.version ?? "0.1.0",
      type: art?.installerType ?? ".exe",
      size: art ? formatFileSize(art.sizeBytes) : "—",
    };
  }, []);

  /* All timers start from event handlers (never from effects) and are cleared on unmount. */
  const timers = useRef<number[]>([]);
  const queueRef = useRef<QueueItem[]>([]);
  const onlineRef = useRef(true);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, reduced ? 0 : ms));
  };

  function writeQueue(next: QueueItem[]) {
    queueRef.current = next;
    setQueue(next);
  }

  /* Offline queue: attended in order, only while online. */
  function pump() {
    if (!onlineRef.current) return;
    const current = queueRef.current;
    if (current.some((i) => i.status === "working")) return;
    const first = current.find((i) => i.status === "pending");
    if (!first) return;
    writeQueue(current.map((i) => (i.id === first.id ? { ...i, status: "working" } : i)));
    later(() => {
      writeQueue(queueRef.current.map((i) => (i.id === first.id ? { ...i, status: "done" } : i)));
      if (first.kind === "install") {
        setProgress(100);
        setDocs("installed");
      }
      pump();
    }, 1500);
  }

  function toggleOnline() {
    const next = !onlineRef.current;
    onlineRef.current = next;
    setOnline(next);
    if (next) pump();
  }

  function requestFromQueue() {
    const kind = docs === "installed" ? "update" : "install";
    writeQueue([
      ...queueRef.current.filter((i) => i.status !== "done"),
      { id: nextId.current++, kind, status: "pending" },
    ]);
    pump();
  }

  /* Install flow: download -> verify sha256 -> installed (or failed if tampered). */
  function startInstall() {
    setProgress(0);
    setDocs("downloading");
    const verify = () => {
      setProgress(100);
      setDocs("verifying");
      later(() => setDocs(tamperRef.current ? "failed" : "installed"), 1000);
    };
    if (reduced) {
      verify();
      return;
    }
    let value = 0;
    const step = () => {
      value = Math.min(100, value + 5);
      setProgress(value);
      if (value >= 100) verify();
      else later(step, 60);
    };
    later(step, 60);
  }

  function removeDocs() {
    setDocs("none");
    setProgress(0);
  }

  function startEngine() {
    setEngine("starting");
    later(() => setEngine("on"), 1100);
  }

  const installedCount = docs === "installed" ? 1 : 0;
  const busy = docs === "downloading" || docs === "verifying";
  const cloudRoute = providerOn && allowCloud;
  const queueBlocked = queue.some((q) => q.status !== "done");

  function onTabKey(e: React.KeyboardEvent, index: number) {
    const last = SCENES.length - 1;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setScene(SCENES[next]);
    tabRefs.current[SCENES[next]]?.focus();
  }

  const recentDocs = isSpanish
    ? ["Minuta_reunion.docx", "Propuesta_comercial.docx", "Resumen_proyecto.docx"]
    : ["Meeting_notes.docx", "Business_proposal.docx", "Project_brief.docx"];

  const docsBadge =
    docs === "installed" ? (
      <Pill tone="ok">{ui.upToDate}</Pill>
    ) : docs === "none" ? (
      <Pill>{ui.notInstalled}</Pill>
    ) : docs === "failed" ? (
      <Pill tone="bad">{ui.notInstalled}</Pill>
    ) : (
      <Pill tone="star">{scenes.apps.installing}</Pill>
    );

  return (
    <div>
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
        {/* Title bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#0A0C12] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <LoomaInstallerLogo size={18} />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-(--text)">
              {ui.brand}
            </span>
          </div>
          <span className="rounded-[2px] border border-[#FFF4E0]/30 bg-[#FFF4E0]/8 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#FFF4E0]">
            {workbench.badge}
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[188px_minmax(0,1fr)]">
          {/* Sidebar = tablist */}
          <div className="flex flex-col border-b border-[rgba(237,239,245,0.1)] bg-[#090B10] md:border-r md:border-b-0">
            <div
              role="tablist"
              aria-label={ui.tablistLabel}
              aria-orientation="vertical"
              className="flex overflow-x-auto md:flex-col md:overflow-visible md:py-2"
            >
              {SCENES.map((id, i) => {
                const active = scene === id;
                return (
                  <button
                    key={id}
                    ref={(el) => {
                      tabRefs.current[id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${id}`}
                    aria-selected={active}
                    aria-controls={`${uid}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setScene(id)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={cn(
                      "flex shrink-0 cursor-pointer items-center gap-3 border-b-2 px-4 py-3 text-left text-[0.86rem] transition-colors md:border-b-0 md:border-l-2 md:py-2.5",
                      active
                        ? "border-[#22D3EE] bg-[#22D3EE]/8 text-(--text)"
                        : "border-transparent text-(--muted-strong) hover:text-(--text)"
                    )}
                  >
                    <span className="font-mono text-[0.62rem] text-(--muted)">0{i + 1}</span>
                    <span className="whitespace-nowrap">{scenes[id].label}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-auto hidden border-t border-[rgba(237,239,245,0.08)] px-4 py-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted) md:block">
              {ui.versionLine}
            </p>
          </div>

          {/* Pane */}
          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${scene}`}
            className="relative min-h-[420px] min-w-0 p-5 sm:p-6"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(237,239,245,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.025) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          >
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-(--muted)">
              {ui.brand} · {scenes[scene].label}
            </p>
            <h3 className="mt-1.5 font-serif text-[1.9rem] leading-none tracking-[-0.01em] text-(--text)">
              {scenes[scene].title}
            </h3>

            {scene === "home" && (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.12)] border border-[rgba(237,239,245,0.14)] bg-[#0B0E14]">
                  {[SUITE.length, installedCount, 0].map((n, i) => (
                    <div key={i} className="px-4 py-3">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-(--muted)">
                        {scenes.home.stats[i]}
                      </p>
                      <p className="mt-1 font-serif text-3xl leading-none text-(--text)">{n}</p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SUITE.map((app) => {
                    const isDocs = app.id === "docs";
                    return (
                      <div
                        key={app.id}
                        className={cn(
                          "overflow-hidden rounded-[3px] border border-[rgba(237,239,245,0.12)] bg-[#0B0E14]",
                          !isDocs && "opacity-60"
                        )}
                      >
                        <div className="h-0.5" style={{ background: app.bar }} />
                        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <SuiteIcon app={app.id} size={22} />
                            <span className="truncate font-serif text-[1.15rem] text-(--text)">
                              {app.name}
                            </span>
                          </div>
                          {isDocs ? docsBadge : <Pill>{ui.comingSoon}</Pill>}
                        </div>
                        <p className="border-t border-[rgba(237,239,245,0.08)] px-3.5 py-2 font-mono text-[0.64rem] text-(--muted-strong)">
                          {ui.installed}{" "}
                          <span className="float-right text-(--text)">
                            {isDocs && docs === "installed" ? docsInfo.version : "—"}
                          </span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {scene === "apps" && (
              <div className="mt-5 space-y-3">
                <Card>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <AppEmblem app="docs" size={34} />
                      <div>
                        <p className="font-serif text-[1.3rem] leading-none text-(--text)">
                          Looma Docs
                        </p>
                        <p className="mt-1.5 font-mono text-[0.62rem] text-(--muted-strong)">
                          {ui.latest} {docsInfo.version} · {ui.installer} {docsInfo.type} ·{" "}
                          {docsInfo.size}
                        </p>
                      </div>
                    </div>
                    {docsBadge}
                  </div>

                  {/* Fixed-height status area so the card never jumps */}
                  <div className="mt-4 min-h-[44px]" aria-live="polite">
                    {busy && (
                      <>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[rgba(237,239,245,0.1)]">
                          <div
                            className="h-full rounded-full bg-[#22D3EE] transition-[width] duration-100"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="mt-2 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-(--muted-strong)">
                          {docs === "verifying"
                            ? scenes.apps.verifying
                            : `${scenes.apps.installing} · ${progress}%`}
                        </p>
                      </>
                    )}
                    {docs === "installed" && (
                      <p className="flex items-center gap-2 text-[0.8rem] text-[#6EE7B7]">
                        <Check size={14} aria-hidden="true" />
                        {scenes.apps.verified}
                      </p>
                    )}
                    {docs === "failed" && (
                      <p className="text-[0.8rem] text-[#FDA4AF]">{scenes.apps.tampered}</p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {docs === "installed" ? (
                      <>
                        <button type="button" className={BTN_PRIMARY}>
                          {scenes.apps.open}
                        </button>
                        <button type="button" onClick={removeDocs} className={BTN_GHOST}>
                          {scenes.apps.remove}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={startInstall}
                        disabled={busy}
                        className={BTN_PRIMARY}
                      >
                        {scenes.apps.install}
                      </button>
                    )}
                    <Check2
                      checked={tamper}
                      onChange={(v) => {
                        tamperRef.current = v;
                        setTamper(v);
                      }}
                      label={scenes.apps.tamperToggle}
                      disabled={busy}
                    />
                  </div>
                </Card>

                <div className="grid gap-2 sm:grid-cols-3">
                  {SUITE.slice(1).map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between gap-2 rounded-[3px] border border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-3 py-2 opacity-60"
                    >
                      <span className="flex items-center gap-2 font-serif text-[0.95rem] text-(--text)">
                        <SuiteIcon app={app.id} size={16} />
                        {app.name.replace("Looma ", "")}
                      </span>
                      <Pill>{ui.comingSoon}</Pill>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-(--muted)">
                  {scenes.apps.note}
                </p>
              </div>
            )}

            {scene === "ai" && (
              <div className="mt-5 space-y-3">
                <div className="grid gap-3 md:grid-cols-2">
                  <Card>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-2 font-serif text-[1.15rem] leading-none text-(--text)">
                          <HardDrive size={14} aria-hidden="true" className="text-[#22D3EE]" />
                          Gemma 3 · 4B
                        </p>
                        <p
                          className="mt-1.5 font-mono text-[0.62rem] text-(--muted-strong)"
                          aria-live="polite"
                        >
                          {engine === "off" && scenes.ai.engineOff}
                          {engine === "starting" && scenes.ai.engineStarting}
                          {engine === "on" && `${scenes.ai.engineOn} · 127.0.0.1:11440`}
                        </p>
                      </div>
                      {engine === "on" ? <Pill tone="star">ON</Pill> : <Pill>OFF</Pill>}
                    </div>
                    <div className="mt-3">
                      {engine === "off" ? (
                        <button type="button" onClick={startEngine} className={BTN_PRIMARY}>
                          {scenes.ai.start}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEngine("off")}
                          disabled={engine === "starting"}
                          className={BTN_GHOST}
                        >
                          {scenes.ai.stop}
                        </button>
                      )}
                    </div>
                    <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-(--muted)">
                      {scenes.ai.idle}
                    </p>
                  </Card>

                  <Card>
                    <p className="font-serif text-[1.15rem] leading-none text-(--text)">
                      {scenes.ai.appsTitle}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border border-[rgba(237,239,245,0.1)] bg-[#090C12] px-3 py-2.5">
                      <span className="flex items-center gap-2 text-[0.84rem] text-(--text)">
                        <AppEmblem app="docs" size={18} />
                        Looma Docs
                      </span>
                      <Check2
                        checked={allowCloud}
                        onChange={setAllowCloud}
                        label={scenes.ai.allowCloud}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border border-[rgba(237,239,245,0.1)] bg-[#090C12] px-3 py-2.5">
                      <span className="flex items-center gap-2 text-[0.84rem] text-(--text)">
                        <Cloud size={15} aria-hidden="true" className="text-(--muted-strong)" />
                        OpenAI
                      </span>
                      <Check2
                        checked={providerOn}
                        onChange={setProviderOn}
                        label={scenes.ai.providerEnabled}
                      />
                    </div>
                    <p className="mt-3 text-[0.72rem] leading-snug text-(--muted-strong)">
                      {scenes.ai.keychain}
                    </p>
                  </Card>
                </div>

                <div
                  className={cn(
                    "rounded-[3px] border px-4 py-3 transition-colors",
                    cloudRoute
                      ? "border-[#F59E0B]/45 bg-[#F59E0B]/8"
                      : "border-[#22D3EE]/35 bg-[#22D3EE]/6"
                  )}
                  aria-live="polite"
                >
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-(--muted)">
                    {scenes.ai.routeLabel}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[0.88rem] font-medium",
                      cloudRoute ? "text-[#FCD34D]" : "text-[#67E8F9]"
                    )}
                  >
                    {cloudRoute ? scenes.ai.routeCloud : scenes.ai.routeLocal}
                  </p>
                  <p className="mt-1.5 text-[0.72rem] leading-snug text-(--muted-strong)">
                    {scenes.ai.rule}
                  </p>
                </div>
              </div>
            )}

            {scene === "files" && (
              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  aria-pressed={online}
                  onClick={toggleOnline}
                  className={BTN_GHOST}
                >
                  {online ? (
                    <Wifi size={13} aria-hidden="true" className="text-[#6EE7B7]" />
                  ) : (
                    <WifiOff size={13} aria-hidden="true" className="text-[#FCD34D]" />
                  )}
                  {online ? scenes.files.online : scenes.files.offline}
                </button>

                <div className="grid gap-3 md:grid-cols-2">
                  <Card>
                    <p className="font-serif text-[1.15rem] leading-none text-(--text)">
                      {scenes.files.recentTitle}
                    </p>
                    <ul className="mt-3 divide-y divide-[rgba(237,239,245,0.08)] border border-[rgba(237,239,245,0.1)] bg-[#090C12]">
                      {recentDocs.map((name) => (
                        <li key={name} className="flex items-center gap-2.5 px-3 py-2">
                          <AppEmblem app="docs" size={16} />
                          <span className="truncate font-mono text-[0.72rem] text-(--text)">
                            {name}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-[0.7rem] leading-snug text-(--muted-strong)">
                      {scenes.files.recentNote}
                    </p>
                  </Card>

                  <Card>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-serif text-[1.15rem] leading-none text-(--text)">
                        {scenes.files.queueTitle}
                      </p>
                      <button
                        type="button"
                        onClick={requestFromQueue}
                        disabled={queueBlocked}
                        className={BTN_PRIMARY}
                      >
                        {scenes.files.request}
                      </button>
                    </div>
                    <ul
                      className="mt-3 min-h-[52px] divide-y divide-[rgba(237,239,245,0.08)] border border-[rgba(237,239,245,0.1)] bg-[#090C12]"
                      aria-live="polite"
                    >
                      {queue.length === 0 && (
                        <li className="px-3 py-3 text-[0.76rem] text-(--muted)">
                          {scenes.files.queueEmpty}
                        </li>
                      )}
                      {queue.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 px-3 py-2.5"
                        >
                          <span className="flex items-center gap-2 text-[0.8rem] text-(--text)">
                            <AppEmblem app="docs" size={16} />
                            {item.kind === "update"
                              ? scenes.files.updateLabel
                              : scenes.files.installLabel}
                          </span>
                          <Pill
                            tone={
                              item.status === "done"
                                ? "ok"
                                : item.status === "working"
                                  ? "star"
                                  : "neutral"
                            }
                          >
                            {item.status === "done"
                              ? scenes.files.done
                              : item.status === "working"
                                ? scenes.files.working
                                : scenes.files.pending}
                          </Pill>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-[0.7rem] leading-snug text-(--muted-strong)">
                      {scenes.files.queueNote}
                    </p>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Captions stacked in one grid cell so the height never changes between scenes */}
      <div className="mt-4 grid" aria-live="polite">
        {SCENES.map((id) => (
          <p
            key={id}
            className={cn(
              "col-start-1 row-start-1 text-[0.92rem] leading-snug text-(--text) transition-opacity",
              scene === id ? "opacity-100" : "invisible opacity-0"
            )}
            aria-hidden={scene !== id}
          >
            {scenes[id].caption}
          </p>
        ))}
      </div>
      <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-(--muted)">
        {workbench.footnote}
      </p>
    </div>
  );
}
