"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { RotateCcw } from "lucide-react";
import type { HeroScriptedExample, SiteContent } from "@/features/landing/content";
import {
  computeHeroStreamFrame,
  HERO_GENERATION_DURATION_MS,
  matchPresetExample,
  resolveHeroExample,
} from "@/features/landing/lib/hero-scripts";
import type { QualityTier } from "@/shared/lib/quality-tier";
import { cn } from "@/shared/lib/utils";
import { HeroStarfield } from "@/shared/three";
import { LoomaStar } from "@/shared/ui";
import { HeroMiniPanels } from "./HeroMiniPanels";

const DESKTOP_NORMAL_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribeDesktopNormal(onStoreChange: () => void) {
  const mq = window.matchMedia(DESKTOP_NORMAL_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getDesktopNormalSnapshot() {
  return window.matchMedia(DESKTOP_NORMAL_QUERY).matches;
}

function getDesktopNormalServerSnapshot() {
  return false;
}

interface HeroWorkspaceProps {
  hero: SiteContent["hero"];
  headerSlot: ReactNode;
  mobilePanelsSlot: ReactNode;
  footerSlot?: ReactNode;
}

/**
 * Interactive Hero layer: starfield, drafting grid overlay, tactile Command Loom console,
 * numbered preset bank, and the 3-pane unified Looma workspace.
 */
export function HeroWorkspace({
  hero,
  headerSlot,
  mobilePanelsSlot,
  footerSlot,
}: HeroWorkspaceProps) {
  const [promptInput, setPromptInput] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [activeExample, setActiveExample] = useState<HeroScriptedExample>(hero.examples[0]);
  const [phase, setPhase] = useState<"idle" | "weaving" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [staticInstant, setStaticInstant] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const isDesktopNormal = useSyncExternalStore(
    subscribeDesktopNormal,
    getDesktopNormalSnapshot,
    getDesktopNormalServerSnapshot
  );

  const rafRef = useRef<number>(0);
  const fetchAbortRef = useRef<AbortController | null>(null);
  const runTokenRef = useRef(0);

  useEffect(() => {
    if (
      promptInput.trim().length > 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % hero.rotatingPlaceholders.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [hero.rotatingPlaceholders.length, promptInput]);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      fetchAbortRef.current?.abort();
    };
  }, []);

  const handleTierResolved = useCallback((_resolved: QualityTier, isReduced: boolean) => {
    if (isReduced) setStaticInstant(true);
  }, []);

  const startWeave = useCallback(
    (targetExample: HeroScriptedExample, customPrompt?: string) => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

      setHasInteracted(true);
      setActiveExample(targetExample);
      if (typeof customPrompt === "string") {
        setPromptInput(customPrompt);
      }

      const shouldInstant =
        staticInstant ||
        window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches;

      if (shouldInstant) {
        setStaticInstant(true);
        setProgress(1);
        setPhase("done");
        return;
      }

      setPhase("weaving");
      setProgress(0);
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const nextProgress = Math.min(1, elapsed / HERO_GENERATION_DURATION_MS);
        setProgress(nextProgress);

        if (nextProgress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          setPhase("done");
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [staticInstant]
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = promptInput.trim();
    const preset = matchPresetExample(trimmed, hero.examples);
    if (preset) {
      fetchAbortRef.current?.abort();
      runTokenRef.current += 1;
      startWeave(preset);
      return;
    }

    const token = ++runTokenRef.current;
    fetchAbortRef.current?.abort();
    const controller = new AbortController();
    fetchAbortRef.current = controller;

    const locale = document.documentElement.lang.startsWith("en") ? "en" : "es-MX";
    startWeave(resolveHeroExample(trimmed, hero.examples, locale));

    try {
      const res = await fetch("/api/weave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed, locale }),
        signal: controller.signal,
      });
      if (!res.ok) return;
      const payload = (await res.json()) as {
        source?: string;
        example?: HeroScriptedExample;
      };
      if (runTokenRef.current === token && payload.source === "ai" && payload.example) {
        setActiveExample(payload.example);
      }
    } catch {
      // Aborted or offline: local semantic synthesis stays active silently
    }
  };

  const handleChipClick = (example: HeroScriptedExample) => {
    fetchAbortRef.current?.abort();
    runTokenRef.current += 1;
    startWeave(example, example.promptText);
  };

  const handleReset = () => {
    fetchAbortRef.current?.abort();
    runTokenRef.current += 1;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    setPromptInput("");
    setProgress(0);
    setPhase("idle");
    setHasInteracted(false);
  };

  const frame = useMemo(() => computeHeroStreamFrame(progress), [progress]);
  const unfolded = phase !== "idle";

  const telemetrySeconds = staticInstant ? "06" : String(frame.elapsedSeconds).padStart(2, "0");

  const telemetryText =
    phase === "done"
      ? `T+00:${telemetrySeconds} · ${hero.telemetryDone}`
      : phase === "weaving"
        ? `T+00:${telemetrySeconds} · ${hero.telemetryWeaving}`
        : `T+00:00 · ${hero.telemetryIdle}`;

  const threadOffset = staticInstant ? 0 : Math.round(100 * (1 - frame.threadProgress));
  const threadDone = phase === "done" || (unfolded && frame.threadProgress >= 0.99);

  return (
    <section
      id="hero"
      data-custom-weave={hasInteracted ? "true" : "false"}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-start overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-28"
    >
      <HeroStarfield weaving={phase === "weaving"} onTierResolved={handleTierResolved} />

      {/* Precision architectural drafting grid layered subtly over cosmic starfield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 85% 70% at 50% 25%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 25%, #000 35%, transparent 100%)",
        }}
      />

      <div className="relative z-[var(--z-content)] mx-auto flex w-full max-w-[var(--container-max)] flex-col items-center px-4 sm:px-6">
        {headerSlot}

        {/* Tactile Command Loom Console */}
        <div className="mt-11 w-full max-w-4xl">
          <div className="relative overflow-hidden rounded-[6px] border border-[rgba(255,244,224,0.24)] bg-[#080A0F]/92 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.92)] backdrop-blur-md">
            {/* Console top bar */}
            <div className="flex flex-col items-start justify-between gap-1.5 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-2 text-[var(--ai-star)]">
                <LoomaStar size={12} glow={false} />
                <span>{hero.openSource.promptEyebrow}</span>
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-2 transition-colors duration-300",
                  phase === "weaving" ? "text-[#67E8F9]" : "text-[var(--muted-strong)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2",
                    phase === "weaving"
                      ? "bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
                      : phase === "done"
                        ? "bg-[#10B981]"
                        : "bg-[var(--muted)]"
                  )}
                />
                <span aria-live="polite">{telemetryText}</span>
              </span>
            </div>

            {/* Mechanical Prompt Row */}
            <form
              onSubmit={handleSubmit}
              data-weaving={phase === "weaving" ? "true" : "false"}
              className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:px-4 sm:py-3"
            >
              <label htmlFor="hero-prompt-input" className="sr-only">
                {hero.promptLabel}
              </label>
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span aria-hidden="true" className="font-mono text-sm text-[var(--ai-star)]">
                  &gt;_
                </span>
                <input
                  id="hero-prompt-input"
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder={hero.rotatingPlaceholders[placeholderIndex]}
                  className="h-11 w-full min-w-0 bg-transparent text-[0.96rem] text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                {phase !== "idle" && !staticInstant && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={hero.promptResetLabel}
                    title={hero.promptResetLabel}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.2)] bg-[#111520] text-[var(--muted-strong)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[2px_2px_0px_rgba(255,244,224,0.3)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
                >
                  <span>{hero.promptSubmitLabel}</span>
                </button>
              </div>
            </form>

            {/* Attached Preset Matrix Strip */}
            <div
              role="group"
              aria-label="Ejemplos rápidos de instrucción"
              className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.1)] border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {hero.examples.map((example, idx) => {
                const isSelected = activeExample.id === example.id && (unfolded || hasInteracted);
                return (
                  <button
                    key={example.id}
                    type="button"
                    onClick={() => handleChipClick(example)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-[0.72rem] transition-colors",
                      isSelected
                        ? "bg-[rgba(255,244,224,0.1)] text-[var(--ai-star)]"
                        : "text-[var(--muted-strong)] hover:bg-white/[0.03] hover:text-[var(--text)]"
                    )}
                  >
                    <span className="truncate">{example.chipLabel}</span>
                    <span className="shrink-0 text-[0.62rem] text-[var(--muted)]">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Central AI Star + Tri-Strand Loom Conduit + Unified Workspace */}
        <div className="mt-7 w-full">
          <div className="relative flex flex-col items-center">
            <div
              className={cn(
                "relative z-10 flex h-12 w-12 items-center justify-center rounded-[4px] border border-[rgba(255,244,224,0.42)] bg-[#090B10] transition-transform duration-500",
                phase === "weaving"
                  ? "scale-110 shadow-[0_0_46px_rgba(255,244,224,0.52)]"
                  : "shadow-[0_0_24px_rgba(255,244,224,0.2)]"
              )}
            >
              <LoomaStar size={24} glow />
            </div>

            <div className="hidden w-full px-2 md:block">
              <svg
                viewBox="0 0 1200 64"
                fill="none"
                aria-hidden="true"
                className="block h-14 w-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="hero-thread-docs"
                    x1="600"
                    y1="0"
                    x2="200"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="45%" stopColor="#67E8F9" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient
                    id="hero-thread-sheets"
                    x1="600"
                    y1="0"
                    x2="600"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                  <linearGradient
                    id="hero-thread-slides"
                    x1="600"
                    y1="0"
                    x2="1000"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFF4E0" />
                    <stop offset="45%" stopColor="#FDBA74" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>

                {/* Base orthogonal circuit rails connecting star center (600,0) to each card center (200, 600, 1000) */}
                <path
                  d="M600 0 L600 28 L200 28 L200 64"
                  stroke="rgba(237,239,245,0.14)"
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M600 0 L600 64"
                  stroke="rgba(237,239,245,0.14)"
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M600 0 L600 28 L1000 28 L1000 64"
                  stroke="rgba(237,239,245,0.14)"
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Animated signal beams flowing along the straight orthogonal rails */}
                {unfolded && (
                  <>
                    <path
                      d="M600 0 L600 28 L200 28 L200 64"
                      pathLength={100}
                      stroke="url(#hero-thread-docs)"
                      strokeWidth={threadDone ? "2.4" : "2"}
                      strokeDasharray={100}
                      strokeDashoffset={threadOffset}
                      vectorEffect="non-scaling-stroke"
                      style={
                        threadDone
                          ? { filter: "drop-shadow(0 0 6px rgba(34,211,238,0.75))" }
                          : undefined
                      }
                    />
                    <path
                      d="M600 0 L600 64"
                      pathLength={100}
                      stroke="url(#hero-thread-sheets)"
                      strokeWidth={threadDone ? "2.4" : "2"}
                      strokeDasharray={100}
                      strokeDashoffset={threadOffset}
                      vectorEffect="non-scaling-stroke"
                      style={
                        threadDone
                          ? { filter: "drop-shadow(0 0 6px rgba(16,185,129,0.75))" }
                          : undefined
                      }
                    />
                    <path
                      d="M600 0 L600 28 L1000 28 L1000 64"
                      pathLength={100}
                      stroke="url(#hero-thread-slides)"
                      strokeWidth={threadDone ? "2.4" : "2"}
                      strokeDasharray={100}
                      strokeDashoffset={threadOffset}
                      vectorEffect="non-scaling-stroke"
                      style={
                        threadDone
                          ? { filter: "drop-shadow(0 0 6px rgba(249,115,22,0.75))" }
                          : undefined
                      }
                    />
                  </>
                )}
              </svg>
            </div>
          </div>

          {!hasInteracted && mobilePanelsSlot}

          {isDesktopNormal || hasInteracted ? (
            <div className="relative mt-4 px-2 pb-2 pt-0 md:mt-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
              >
                +
              </span>
              <HeroMiniPanels
                example={activeExample}
                frame={frame}
                unfolded={unfolded}
                isStaticFallback={staticInstant}
              />
            </div>
          ) : (
            <div className="hero-desktop-idle hidden h-[220px] md:block" aria-hidden="true" />
          )}

          <p className="hero-reduced-note mt-3 font-mono text-[0.68rem] text-[var(--muted)] md:hidden">
            {hero.reducedMotionNote}
          </p>
        </div>

        {footerSlot}
      </div>
    </section>
  );
}
