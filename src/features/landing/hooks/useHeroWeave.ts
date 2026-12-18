"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { HeroScriptedExample, SiteContent } from "../content";
import {
  computeHeroStreamFrame,
  HERO_GENERATION_DURATION_MS,
  matchPresetExample,
  resolveHeroExample,
} from "../lib/hero-scripts";
import type { QualityTier } from "@/shared/lib/quality-tier";
import { useMediaQuery } from "@/shared/lib/use-media-query";

const DESKTOP_NORMAL_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const REDUCED_OR_MOBILE_QUERY = "(prefers-reduced-motion: reduce), (max-width: 767px)";
const PLACEHOLDER_ROTATION_MS = 3400;

export type HeroPhase = "idle" | "weaving" | "done";

/**
 * Drives the interactive hero: prompt state, preset selection, the scripted generation
 * animation (rAF) and the optional live `/api/weave` upgrade of the preview.
 */
export function useHeroWeave(hero: SiteContent["hero"]) {
  const [promptInput, setPromptInput] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [activeExample, setActiveExample] = useState<HeroScriptedExample>(hero.examples[0]);
  const [phase, setPhase] = useState<HeroPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [staticInstant, setStaticInstant] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const isDesktopNormal = useMediaQuery(DESKTOP_NORMAL_QUERY);

  const rafRef = useRef<number>(0);
  const fetchAbortRef = useRef<AbortController | null>(null);
  const runTokenRef = useRef(0);

  useEffect(() => {
    if (promptInput.trim().length > 0 || window.matchMedia(REDUCED_OR_MOBILE_QUERY).matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % hero.rotatingPlaceholders.length);
    }, PLACEHOLDER_ROTATION_MS);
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

  const cancelPendingWeave = useCallback(() => {
    fetchAbortRef.current?.abort();
    runTokenRef.current += 1;
  }, []);

  const startWeave = useCallback(
    (targetExample: HeroScriptedExample, customPrompt?: string) => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

      setHasInteracted(true);
      setActiveExample(targetExample);
      if (typeof customPrompt === "string") setPromptInput(customPrompt);

      if (staticInstant || window.matchMedia(REDUCED_OR_MOBILE_QUERY).matches) {
        setStaticInstant(true);
        setProgress(1);
        setPhase("done");
        return;
      }

      setPhase("weaving");
      setProgress(0);
      const startTime = performance.now();

      const tick = (now: number) => {
        const nextProgress = Math.min(1, (now - startTime) / HERO_GENERATION_DURATION_MS);
        setProgress(nextProgress);
        if (nextProgress < 1) rafRef.current = window.requestAnimationFrame(tick);
        else setPhase("done");
      };
      rafRef.current = window.requestAnimationFrame(tick);
    },
    [staticInstant]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = promptInput.trim();
    const preset = matchPresetExample(trimmed, hero.examples);
    if (preset) {
      cancelPendingWeave();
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
      const payload = (await res.json()) as { source?: string; example?: HeroScriptedExample };
      if (runTokenRef.current === token && payload.source === "ai" && payload.example) {
        setActiveExample(payload.example);
      }
    } catch {
      // Aborted or offline: local semantic synthesis stays active silently
    }
  };

  const selectPreset = (example: HeroScriptedExample) => {
    cancelPendingWeave();
    startWeave(example, example.promptText);
  };

  const reset = () => {
    cancelPendingWeave();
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

  return {
    promptInput,
    setPromptInput,
    placeholder: hero.rotatingPlaceholders[placeholderIndex],
    activeExample,
    phase,
    frame,
    unfolded,
    staticInstant,
    hasInteracted,
    isDesktopNormal,
    telemetryText,
    threadOffset: staticInstant ? 0 : Math.round(100 * (1 - frame.threadProgress)),
    threadDone: phase === "done" || (unfolded && frame.threadProgress >= 0.99),
    handleTierResolved,
    handleSubmit,
    selectPreset,
    reset,
  };
}
