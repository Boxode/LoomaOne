"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Bell,
  Check,
  Cloud,
  Download,
  HardDrive,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { cn } from "@/shared/lib/utils";
import { AppEmblem, LoomaInstallerLogo } from "@/shared/ui";

/**
 * Six bespoke miniatures for the Looma One capability list, each modelled on a real screen of the
 * desktop app (Apps, AI & MCP, Account, Files, tray and looma:// links). Every one loops on its own
 * and hands control to the visitor on the first click. Reduced motion shows the final state.
 */

const INK = "#EDEFF5";
const MUTED = "#8C93A5";
const LINE = "rgba(237,239,245,0.14)";
const CYAN = "#22D3EE";
const GREEN = "#6EE7B7";
const AMBER = "#FCD34D";

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReduced() {
  return useSyncExternalStore(subscribeReduced, getReduced, () => false);
}

/** Step machine: advances through `durations`, loops until the visitor takes over. */
function useCycle(durations: readonly number[], loop = true) {
  const reduced = useReduced();
  const [step, setStep] = useState(0);
  const [looping, setLooping] = useState(loop);
  const last = durations.length - 1;

  useEffect(() => {
    if (reduced) return;
    if (!looping && step >= last) return;
    const id = window.setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), durations[step]);
    return () => window.clearTimeout(id);
  }, [step, looping, reduced, durations, last]);

  return {
    step: reduced ? last : step,
    reduced,
    looping,
    /** Visitor action: jump to a step and stop looping. */
    go: (next: number) => {
      setLooping(false);
      setStep(next);
    },
  };
}

function Frame({
  screen,
  badge,
  children,
}: {
  screen: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="overflow-hidden rounded-[3px] border border-[#0B0D12] bg-[#080A0F] shadow-[0_14px_30px_-18px_rgba(11,13,18,0.7)]"
      style={{ color: INK }}
    >
      <div
        className="flex items-center justify-between gap-2 border-b bg-[#0A0C12] px-3 py-2"
        style={{ borderColor: LINE }}
      >
        <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em]">
          <LoomaInstallerLogo size={13} />
          LOOMA ONE · {screen}
        </span>
        {badge && (
          <span
            className="rounded-[2px] border px-1.5 py-px font-mono text-[0.52rem] uppercase tracking-[0.12em]"
            style={{ borderColor: LINE, color: MUTED }}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="relative min-h-[262px] p-3.5">{children}</div>
    </div>
  );
}

const keycap =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] bg-[#FFF4E0] px-2.5 py-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[2px_2px_0_rgba(255,244,224,0.28)] transition-transform enabled:hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-40";
const ghost =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.24)] bg-[#111520] px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#EDEFF5] transition-colors enabled:hover:border-[rgba(237,239,245,0.5)] disabled:cursor-not-allowed disabled:opacity-40";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
      {children}
    </p>
  );
}

function Switch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className="relative h-[18px] w-8 shrink-0 cursor-pointer rounded-full border transition-colors"
      style={{
        borderColor: on ? CYAN : "rgba(237,239,245,0.3)",
        background: on ? "rgba(34,211,238,0.25)" : "#111520",
      }}
    >
      <span
        className="absolute top-[2px] h-3 w-3 rounded-full transition-all"
        style={{ left: on ? 16 : 2, background: on ? CYAN : MUTED }}
      />
    </button>
  );
}

/* ───────────────────────────── 01 · Install, update, roll back ───────────────────────────── */

const INSTALL_STEPS = [1100, 1500, 1000, 3200] as const;

function InstallSpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const { step, go } = useCycle(INSTALL_STEPS);
  const [rolledBack, setRolledBack] = useState(false);

  const installed = step === 3;
  const rows = [
    { label: t("Descarga", "Download"), done: step >= 2, active: step === 1 },
    { label: t("Verifica sha256", "Verify sha256"), done: step >= 3, active: step === 2 },
    { label: t("Instala", "Install"), done: step >= 3, active: false },
  ];

  return (
    <Frame screen={t("APLICACIONES", "APPS")} badge={t("DEMO", "DEMO")}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <AppEmblem app="docs" size={30} />
          <div>
            <p className="font-serif text-[1.15rem] leading-none">Looma Docs</p>
            <p className="mt-1 font-mono text-[0.56rem]" style={{ color: MUTED }}>
              {installed ? (rolledBack ? "v0.1.0" : "v0.1.1") : t("Sin instalar", "Not installed")}
            </p>
          </div>
        </div>
        <span
          className="rounded-[2px] border px-1.5 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.12em]"
          style={{
            borderColor: installed ? "rgba(16,185,129,0.45)" : LINE,
            color: installed ? GREEN : MUTED,
          }}
        >
          {installed
            ? t("Al día", "Up to date")
            : step === 0
              ? t("Sin instalar", "Not installed")
              : "…"}
        </span>
      </div>

      <div
        className="mt-4 h-1.5 overflow-hidden rounded-full"
        style={{ background: "rgba(237,239,245,0.1)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: step === 0 ? "0%" : "100%",
            background: step >= 3 ? "#10B981" : CYAN,
            transition: step === 1 ? "width 1.4s linear" : "background 0.3s",
          }}
        />
      </div>

      <ol className="mt-3.5 space-y-1.5">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-2 text-[0.78rem]">
            <span
              className="flex h-4 w-4 items-center justify-center rounded-full border"
              style={{
                borderColor: r.done ? "#10B981" : r.active ? CYAN : LINE,
                background: r.done ? "rgba(16,185,129,0.18)" : "transparent",
              }}
            >
              {r.done && <Check size={10} color={GREEN} aria-hidden="true" />}
            </span>
            <span style={{ color: r.done || r.active ? INK : MUTED }}>{r.label}</span>
          </li>
        ))}
      </ol>

      <div
        className="mt-3 flex items-center justify-between gap-2 border-t pt-3"
        style={{ borderColor: LINE }}
      >
        <div
          className="font-mono text-[0.54rem] uppercase tracking-[0.1em]"
          style={{ color: MUTED }}
        >
          {t("Se guardan las 2 últimas versiones", "Last 2 verified versions kept")}
          <div className="mt-1 flex gap-1.5">
            {["v0.1.1", "v0.1.0"].map((v, i) => (
              <span
                key={v}
                className="rounded-[2px] border px-1.5 py-px"
                style={{
                  borderColor: installed && (i === 0) !== rolledBack ? CYAN : LINE,
                  color: installed && (i === 0) !== rolledBack ? CYAN : MUTED,
                }}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
        {installed ? (
          <button
            type="button"
            onClick={() => {
              go(3);
              setRolledBack((v) => !v);
            }}
            className={ghost}
          >
            <RotateCcw size={11} aria-hidden="true" />
            {rolledBack ? t("Actualizar", "Update") : t("Volver atrás", "Roll back")}
          </button>
        ) : (
          <button type="button" onClick={() => go(1)} disabled={step > 0} className={keycap}>
            <Download size={11} aria-hidden="true" />
            {t("Instalar", "Install")}
          </button>
        )}
      </div>
    </Frame>
  );
}

/* ───────────────────────────── 02 · One engine for every app ───────────────────────────── */

const APPS = [
  { id: "docs", label: "Docs", on: true },
  { id: "sheets", label: "Sheets", on: false },
  { id: "slides", label: "Slides", on: false },
  { id: "pdf", label: "PDF", on: false },
] as const;

function EngineSpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const reduced = useReduced();
  const [pulses, setPulses] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (reduced || manual) return;
    const id = window.setInterval(() => setPulses((n) => n + 1), 3600);
    return () => window.clearInterval(id);
  }, [reduced, manual]);

  const rowY = [24, 62, 100, 138];
  return (
    <Frame screen={t("IA Y MCP", "AI & MCP")} badge="127.0.0.1">
      <svg
        viewBox="0 0 360 160"
        className="h-[160px] w-full"
        role="img"
        aria-label={t("Apps conectadas al motor local", "Apps connected to the local engine")}
      >
        {APPS.map((a, i) => (
          <g key={a.id}>
            <path
              d={`M104 ${rowY[i]} L246 80`}
              stroke={a.on ? CYAN : "rgba(237,239,245,0.14)"}
              strokeWidth="1"
              strokeDasharray={a.on ? "none" : "3 4"}
              fill="none"
            />
            <rect
              x="8"
              y={rowY[i] - 14}
              width="96"
              height="28"
              rx="3"
              fill="#0B0E14"
              stroke={a.on ? "rgba(34,211,238,0.5)" : LINE}
            />
            <text
              x="38"
              y={rowY[i] + 4}
              fontSize="10"
              fill={a.on ? INK : MUTED}
              fontFamily="ui-monospace, monospace"
            >
              {a.label}
            </text>
            <circle cx="96" cy={rowY[i]} r="3" fill={a.on ? "#10B981" : "#3a3f4d"} />
          </g>
        ))}
        {/* App emblems drawn as foreign objects would be heavy; use tiny colored squares */}
        {["#22D3EE", "#10B981", "#F97316", "#E11D48"].map((c, i) => (
          <rect
            key={c}
            x="16"
            y={rowY[i] - 6}
            width="12"
            height="12"
            rx="2"
            fill={c}
            opacity={i === 0 ? 1 : 0.45}
          />
        ))}

        <rect
          x="246"
          y="46"
          width="106"
          height="68"
          rx="3"
          fill="#0B0E14"
          stroke="rgba(34,211,238,0.55)"
        />
        <text
          x="256"
          y="64"
          fontSize="8"
          fill={MUTED}
          fontFamily="ui-monospace, monospace"
          letterSpacing="1.5"
        >
          {t("MOTOR", "ENGINE")}
        </text>
        <text x="256" y="80" fontSize="11" fill={INK} fontFamily="ui-serif, Georgia, serif">
          Gemma 3 · 4B
        </text>
        <text x="256" y="96" fontSize="8" fill={CYAN} fontFamily="ui-monospace, monospace">
          :11430 → :11440
        </text>
        <text x="256" y="108" fontSize="7" fill={MUTED} fontFamily="ui-monospace, monospace">
          {t("token por app", "token per app")}
        </text>

        {pulses > 0 || manual ? (
          <circle key={pulses} r="4" fill={CYAN}>
            <animateMotion dur="0.9s" fill="freeze" path="M104 24 L246 80" />
          </circle>
        ) : null}
      </svg>

      <div className="mt-1 flex items-end justify-between gap-3">
        <div className="min-w-0 flex-1">
          <Eyebrow>{t("Se apaga tras 15 min sin uso", "Stops after 15 min idle")}</Eyebrow>
          <div
            className="mt-1.5 h-1 overflow-hidden rounded-full"
            style={{ background: "rgba(237,239,245,0.1)" }}
          >
            <div
              key={pulses}
              className="desktop-idle-bar h-full w-full rounded-full"
              style={{ background: CYAN }}
            />
          </div>
        </div>
        <button
          type="button"
          className={keycap}
          onClick={() => {
            setManual(true);
            setPulses((n) => n + 1);
          }}
        >
          {t("Pedir IA desde Docs", "Ask AI from Docs")}
        </button>
      </div>
      <p className="mt-2.5 text-[0.7rem] leading-snug" style={{ color: MUTED }}>
        {t(
          "Un solo modelo para toda la suite. Las demás apps se conectarán igual cuando lleguen.",
          "One model for the whole suite. The other apps will connect the same way when they arrive."
        )}
      </p>
    </Frame>
  );
}

/* ───────────────────────────── 03 · Keys, keychain and MCP ───────────────────────────── */

const KEY_STEPS = [1800, 1800, 3000] as const;

function KeysSpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const { step } = useCycle(KEY_STEPS);
  const [manual, setManual] = useState<{ provider: boolean; cloud: boolean } | null>(null);
  // While looping the cycle drives the switches; the first click hands control to the visitor.
  const auto = { provider: step >= 1, cloud: step >= 2 };
  const state = manual ?? auto;
  const cloudRoute = state.provider && state.cloud;
  const flip = (k: "provider" | "cloud") => setManual({ ...state, [k]: !state[k] });

  return (
    <Frame screen={t("IA Y MCP", "AI & MCP")} badge={t("LLAVERO", "KEYCHAIN")}>
      <div
        className="flex items-center gap-2 rounded-[3px] border px-3 py-2"
        style={{ borderColor: LINE, background: "#0B0E14" }}
      >
        <KeyRound size={13} color={CYAN} aria-hidden="true" />
        <span className="text-[0.76rem]">
          {t("Clave guardada en el llavero del sistema", "Key stored in the system keychain")}
        </span>
        <Lock size={11} className="ml-auto shrink-0" color={MUTED} aria-hidden="true" />
      </div>

      <div className="mt-2.5 space-y-2">
        <div
          className="flex items-center justify-between gap-3 rounded-[3px] border px-3 py-2"
          style={{ borderColor: LINE }}
        >
          <span className="flex items-center gap-2 text-[0.8rem]">
            <Cloud size={13} color={MUTED} aria-hidden="true" />
            OpenAI · {t("proveedor activado", "provider enabled")}
          </span>
          <Switch
            on={state.provider}
            onChange={() => flip("provider")}
            label={t("Proveedor activado", "Provider enabled")}
          />
        </div>
        <div
          className="flex items-center justify-between gap-3 rounded-[3px] border px-3 py-2"
          style={{ borderColor: LINE }}
        >
          <span className="flex items-center gap-2 text-[0.8rem]">
            <AppEmblem app="docs" size={14} />
            Looma Docs · {t("Permitir nube", "Allow cloud")}
          </span>
          <Switch
            on={state.cloud}
            onChange={() => flip("cloud")}
            label={t("Permitir nube", "Allow cloud")}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2" aria-live="polite">
        <span
          className="rounded-[2px] border px-2 py-1 font-mono text-[0.58rem]"
          style={{ borderColor: LINE }}
        >
          Docs
        </span>
        <span style={{ color: MUTED }}>→</span>
        <span
          className="rounded-[2px] border px-2 py-1 font-mono text-[0.58rem]"
          style={{ borderColor: LINE }}
        >
          Looma One
        </span>
        <span style={{ color: cloudRoute ? AMBER : CYAN }}>→</span>
        <span
          className="flex items-center gap-1.5 rounded-[2px] border px-2 py-1 font-mono text-[0.58rem] transition-colors"
          style={{
            borderColor: cloudRoute ? "rgba(252,211,77,0.55)" : "rgba(34,211,238,0.5)",
            color: cloudRoute ? AMBER : CYAN,
            background: cloudRoute ? "rgba(252,211,77,0.08)" : "rgba(34,211,238,0.08)",
          }}
        >
          {cloudRoute ? (
            <Cloud size={11} aria-hidden="true" />
          ) : (
            <HardDrive size={11} aria-hidden="true" />
          )}
          {cloudRoute ? t("Nube", "Cloud") : t("Tu equipo", "Your machine")}
        </span>
      </div>
      <p className="mt-2 text-[0.7rem] leading-snug" style={{ color: MUTED }}>
        {t(
          "Hacen falta los dos permisos. La app nunca ve tu clave. Los servidores MCP se configuran una vez y eliges qué apps los usan.",
          "Both permissions are required. The app never sees your key. MCP servers are set up once and you choose which apps use them."
        )}
      </p>
    </Frame>
  );
}

/* ───────────────────────────── 04 · One account, identity only ───────────────────────────── */

const ID_STEPS = [1600, 1500, 1300, 3600] as const;
const PROVIDERS = ["Email", "Google", "Microsoft", "GitHub"] as const;

function IdentitySpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const { step, go } = useCycle(ID_STEPS);
  const [provider, setProvider] = useState<(typeof PROVIDERS)[number]>("Google");
  const digits = step === 1 ? 3 : step >= 2 ? 6 : 0;

  return (
    <Frame screen={t("CUENTA", "ACCOUNT")} badge={t("OPCIONAL", "OPTIONAL")}>
      {step < 3 ? (
        <div>
          <p className="font-serif text-[1.3rem] leading-none">
            {t("Inicia sesión una vez", "Sign in once")}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {PROVIDERS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setProvider(p);
                  go(1);
                }}
                className={cn(
                  ghost,
                  "justify-center",
                  step > 0 && provider === p && "border-[#22D3EE] text-[#22D3EE]"
                )}
              >
                {p}
              </button>
            ))}
          </div>
          <Eyebrow>
            <span className="mt-4 block">
              {t("Verificación en dos pasos (TOTP)", "Two-step verification (TOTP)")}
            </span>
          </Eyebrow>
          <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="flex h-8 w-8 items-center justify-center rounded-[3px] border font-mono text-sm"
                style={{ borderColor: i < digits ? CYAN : LINE, color: INK }}
              >
                {i < digits ? "•" : ""}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[0.7rem]" style={{ color: MUTED }}>
            {step > 0
              ? t(`Continuando con ${provider}…`, `Continuing with ${provider}…`)
              : t(
                  "Correo y contraseña, Google, Microsoft o GitHub.",
                  "Email and password, Google, Microsoft or GitHub."
                )}
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full font-serif text-lg"
              style={{ background: "linear-gradient(135deg,#2F6BFF,#22D3EE)", color: "#05060A" }}
            >
              AR
            </span>
            <div className="min-w-0">
              <p className="font-serif text-[1.2rem] leading-none">Alex Rivera</p>
              <p className="mt-1 font-mono text-[0.56rem]" style={{ color: MUTED }}>
                {t("Con", "Via")} {provider}
              </p>
            </div>
            <button type="button" onClick={() => go(0)} className={cn(ghost, "ml-auto")}>
              {t("Salir", "Sign out")}
            </button>
          </div>
          <Eyebrow>
            <span className="mt-4 block">
              {t("Lo que reciben las apps", "What the apps receive")}
            </span>
          </Eyebrow>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {["Docs", "Sheets", "Slides", "PDF"].map((a, i) => (
              <div
                key={a}
                className="flex items-center justify-between rounded-[3px] border px-2.5 py-1.5 text-[0.76rem]"
                style={{ borderColor: LINE, opacity: i === 0 ? 1 : 0.45 }}
              >
                {a}
                {i === 0 ? (
                  <Check size={12} color={GREEN} aria-hidden="true" />
                ) : (
                  <span className="font-mono text-[0.5rem]" style={{ color: MUTED }}>
                    {t("PRONTO", "SOON")}
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[0.7rem]" style={{ color: MUTED }}>
            <ShieldCheck size={12} color={CYAN} aria-hidden="true" />
            {t(
              "Nombre, correo y foto. Nunca tu sesión ni tus tokens.",
              "Name, email and photo. Never your session or tokens."
            )}
          </p>
        </div>
      )}
    </Frame>
  );
}

/* ───────────────────────────── 05 · Offline queue ───────────────────────────── */

// 0 online · 1-3 offline (1..3 requests wait) · 4-6 reconnected (processing) · 7 all done
const QUEUE_STEPS = [1400, 1100, 1100, 1100, 1300, 1300, 1300, 2600] as const;

function QueueSpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const { step, go } = useCycle(QUEUE_STEPS);
  const online = step === 0 || step >= 4;
  const queued = step === 0 ? 0 : Math.min(step, 3);
  const doneCount = step >= 7 ? 3 : step >= 4 ? step - 4 : 0;
  const labels = [
    t("Actualizar Looma Docs", "Update Looma Docs"),
    t("Instalar Looma Docs", "Install Looma Docs"),
    t("Actualizar Looma Docs", "Update Looma Docs"),
  ];

  return (
    <Frame
      screen={t("ARCHIVOS", "FILES")}
      badge={online ? t("CON CONEXIÓN", "ONLINE") : t("SIN CONEXIÓN", "OFFLINE")}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-[0.8rem]">
          {online ? (
            <Wifi size={14} color={GREEN} aria-hidden="true" />
          ) : (
            <WifiOff size={14} color={AMBER} aria-hidden="true" />
          )}
          {online ? t("Con conexión", "Online") : t("Sin conexión", "Offline")}
        </span>
        <span
          className="font-mono text-[0.56rem] uppercase tracking-[0.12em]"
          style={{ color: MUTED }}
        >
          {t("Cola", "Queue")} · {Math.max(0, queued - doneCount)}
        </span>
      </div>

      {/* Conveyor: the gate is closed offline and opens on reconnect */}
      <div
        className="relative mt-3 flex h-12 items-center overflow-hidden rounded-[3px] border"
        style={{ borderColor: LINE, background: "#0B0E14" }}
      >
        {[0, 1, 2].map((i) => {
          const waiting = i < queued && i >= doneCount;
          const done = i < doneCount;
          const working = online && step >= 4 && step <= 6 && i === doneCount;
          const visible = i < queued;
          return (
            <span
              key={i}
              className="absolute flex h-7 w-7 items-center justify-center rounded-[3px] border font-mono text-[0.62rem] transition-all duration-500"
              style={{
                left: done
                  ? `calc(100% - ${38 + (doneCount - 1 - i) * 34}px)`
                  : working
                    ? "62%"
                    : 14 + i * 34,
                opacity: visible ? 1 : 0,
                borderColor: done
                  ? "#10B981"
                  : working
                    ? CYAN
                    : waiting
                      ? "rgba(252,211,77,0.6)"
                      : LINE,
                color: done ? GREEN : working ? CYAN : AMBER,
                background: done ? "rgba(16,185,129,0.14)" : "#111520",
              }}
            >
              {done ? <Check size={12} aria-hidden="true" /> : i + 1}
            </span>
          );
        })}
        <span
          className="absolute top-0 bottom-0 w-px transition-colors"
          style={{
            left: "58%",
            background: online ? "rgba(110,231,183,0.5)" : "rgba(252,211,77,0.7)",
          }}
        />
      </div>

      <ul className="mt-3 space-y-1.5" aria-live="polite">
        {[0, 1, 2].map((i) => {
          const status =
            i >= queued
              ? null
              : i < doneCount
                ? "done"
                : online && step >= 4 && i === doneCount
                  ? "working"
                  : "waiting";
          return (
            <li
              key={i}
              className="flex h-7 items-center justify-between rounded-[3px] border px-2.5 text-[0.74rem] transition-opacity"
              style={{ borderColor: LINE, opacity: status ? 1 : 0.18 }}
            >
              <span className="flex items-center gap-2">
                <AppEmblem app="docs" size={13} />
                {labels[i]}
              </span>
              <span
                className="font-mono text-[0.52rem] uppercase tracking-[0.1em]"
                style={{ color: status === "done" ? GREEN : status === "working" ? CYAN : AMBER }}
              >
                {status === "done"
                  ? t("Completada", "Done")
                  : status === "working"
                    ? t("Verificando", "Verifying")
                    : status === "waiting"
                      ? t("En espera", "Waiting")
                      : ""}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center gap-2">
        {step === 0 || step === 7 ? (
          <button type="button" className={ghost} onClick={() => go(1)}>
            <WifiOff size={11} aria-hidden="true" /> {t("Quedarme sin conexión", "Go offline")}
          </button>
        ) : step <= 3 ? (
          <>
            <button
              type="button"
              className={ghost}
              onClick={() => go(Math.min(step + 1, 3))}
              disabled={step >= 3}
            >
              + {t("Petición", "Request")}
            </button>
            <button type="button" className={keycap} onClick={() => go(4)}>
              <Wifi size={11} aria-hidden="true" /> {t("Reconectar", "Reconnect")}
            </button>
          </>
        ) : (
          <span
            className="font-mono text-[0.58rem] uppercase tracking-[0.1em]"
            style={{ color: CYAN }}
          >
            {t("Atendiendo en orden…", "Running in order…")}
          </span>
        )}
      </div>
    </Frame>
  );
}

/* ───────────────────────────── 06 · Tray and looma:// links ───────────────────────────── */

const LINK_STEPS = [2600, 2600, 2600] as const;
const TRAY_STEPS = [1800, 3000] as const;

function TrayAndLinksSpecimen() {
  const { isSpanish } = useLocale();
  const t = (es: string, en: string) => (isSpanish ? es : en);
  const [mode, setMode] = useState<"tray" | "links">("tray");
  const [modelOn, setModelOn] = useState(true);
  const tray = useCycle(TRAY_STEPS);
  const link = useCycle(LINK_STEPS);

  const links = [
    {
      url: "looma://open",
      ok: true,
      title: t("Trae la ventana al frente", "Brings the window to the front"),
      detail: t("No instala nada.", "Installs nothing."),
    },
    {
      url: "looma://install/looma-docs",
      ok: true,
      title: t("Muestra una petición", "Shows a request"),
      detail: t(
        "Tú pulsas Instalar. Nunca se instala solo.",
        "You press Install. It never installs on its own."
      ),
    },
    {
      url: "looma://install/looma-docs?x=1",
      ok: false,
      title: t("Descartado", "Discarded"),
      detail: t("Solo valen las formas exactas.", "Only exact forms are accepted."),
    },
  ];
  const active = links[link.step];
  const closed = tray.step === 1;

  return (
    <Frame
      screen={mode === "tray" ? t("BANDEJA", "TRAY") : "LOOMA://"}
      badge={t("SEGUNDO PLANO", "BACKGROUND")}
    >
      <div className="flex gap-1.5">
        {(["tray", "links"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={cn(ghost, mode === m && "border-[#22D3EE] text-[#22D3EE]")}
          >
            {m === "tray" ? t("Bandeja", "Tray") : "looma://"}
          </button>
        ))}
      </div>

      {mode === "tray" ? (
        <div className="mt-3">
          {/* Mock desktop */}
          <div
            className="relative h-[116px] overflow-hidden rounded-[3px] border"
            style={{ borderColor: LINE, background: "linear-gradient(160deg,#0E1220,#080A0F)" }}
          >
            <div
              className="absolute left-3 top-3 w-[62%] rounded-[3px] border transition-all duration-500"
              style={{
                borderColor: LINE,
                background: "#0B0E14",
                opacity: closed ? (modelOn ? 0 : 0) : 1,
                transform: closed ? "scale(0.9) translateY(10px)" : "none",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-2 py-1"
                style={{ borderColor: LINE }}
              >
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em]">
                  LOOMA ONE
                </span>
                <X size={10} color={MUTED} aria-hidden="true" />
              </div>
              <p className="px-2 py-2.5 font-serif text-[0.95rem]">{t("Tu suite", "Your suite")}</p>
            </div>
            {closed && modelOn && (
              <div
                className="absolute right-2.5 top-3 flex max-w-[58%] items-start gap-1.5 rounded-[3px] border px-2.5 py-2 text-[0.64rem] leading-snug"
                style={{ borderColor: "rgba(34,211,238,0.5)", background: "#0B1118" }}
              >
                <Bell size={11} color={CYAN} className="mt-px shrink-0" aria-hidden="true" />
                {t(
                  "Sigue en segundo plano mientras el modelo esté activo",
                  "Keeps running while the model is active"
                )}
              </div>
            )}
            {closed && !modelOn && (
              <div
                className="absolute inset-x-3 top-12 text-center text-[0.7rem]"
                style={{ color: MUTED }}
              >
                {t(
                  "Sin modelo activo: se cierra por completo",
                  "No active model: it closes completely"
                )}
              </div>
            )}
            {/* taskbar */}
            <div
              className="absolute inset-x-0 bottom-0 flex h-6 items-center justify-end gap-2 border-t px-2.5"
              style={{ borderColor: LINE, background: "#06070B" }}
            >
              {closed && modelOn && <LoomaInstallerLogo size={13} />}
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: MUTED }} />
              <span className="font-mono text-[0.5rem]" style={{ color: MUTED }}>
                12:40
              </span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-[0.76rem]">
              <Switch
                on={modelOn}
                onChange={() => {
                  setModelOn((v) => !v);
                  tray.go(0);
                }}
                label={t("Modelo encendido", "Model running")}
              />
              {t("Modelo encendido", "Model running")}
            </label>
            <button type="button" className={keycap} onClick={() => tray.go(closed ? 0 : 1)}>
              {closed ? t("Abrir de nuevo", "Reopen") : t("Cerrar ventana", "Close window")}
            </button>
          </div>
          <p className="mt-2 text-[0.68rem] leading-snug" style={{ color: MUTED }}>
            {t(
              "Se apaga sola tras 15 minutos sin uso.",
              "It exits on its own after 15 idle minutes."
            )}
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <div className="space-y-1.5">
            {links.map((l, i) => (
              <button
                key={l.url}
                type="button"
                onClick={() => link.go(i)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-[3px] border px-2.5 py-1.5 text-left font-mono text-[0.62rem] transition-colors"
                style={{
                  borderColor: link.step === i ? (l.ok ? CYAN : "rgba(253,164,175,0.6)") : LINE,
                  color: link.step === i ? INK : MUTED,
                  background: link.step === i ? "#0E131C" : "transparent",
                }}
              >
                <span className="truncate">{l.url}</span>
              </button>
            ))}
          </div>
          <div
            className="mt-2.5 rounded-[3px] border px-3 py-2.5"
            style={{
              borderColor: active.ok ? "rgba(34,211,238,0.4)" : "rgba(253,164,175,0.5)",
              background: "#0B0E14",
            }}
            aria-live="polite"
          >
            <p
              className="flex items-center gap-1.5 text-[0.8rem] font-medium"
              style={{ color: active.ok ? CYAN : "#FDA4AF" }}
            >
              {active.ok ? (
                <Check size={12} aria-hidden="true" />
              ) : (
                <X size={12} aria-hidden="true" />
              )}
              {active.title}
            </p>
            <p className="mt-1 text-[0.7rem] leading-snug" style={{ color: MUTED }}>
              {active.detail}
            </p>
            {link.step === 1 && (
              <div className="mt-2 flex items-center gap-2">
                <span className="rounded-[2px] bg-[#FFF4E0] px-2 py-1 font-mono text-[0.54rem] font-semibold uppercase text-[#05060A]">
                  {t("Instalar", "Install")}
                </span>
                <span className="font-mono text-[0.54rem] uppercase" style={{ color: MUTED }}>
                  Looma Docs
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </Frame>
  );
}

const SPECIMEN_IDS = [
  "verified-installs",
  "shared-engine",
  "keys-and-mcp",
  "one-identity",
  "offline-queue",
  "background-links",
];

export const hasDesktopSpecimen = (id: string) => SPECIMEN_IDS.includes(id);

export function DesktopSpecimen({ id }: { id: string }) {
  switch (id) {
    case "verified-installs":
      return <InstallSpecimen />;
    case "shared-engine":
      return <EngineSpecimen />;
    case "keys-and-mcp":
      return <KeysSpecimen />;
    case "one-identity":
      return <IdentitySpecimen />;
    case "offline-queue":
      return <QueueSpecimen />;
    case "background-links":
      return <TrayAndLinksSpecimen />;
    default:
      return null;
  }
}
