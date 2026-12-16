import type { HeroScriptedExample, Locale } from "@/features/landing/content";
import { synthesizeHeroUniverse } from "./weave-synthesizer";

export const HERO_GENERATION_DURATION_MS = 6000;

export interface HeroStreamFrame {
  elapsedSeconds: number;
  threadProgress: number;
  docsProgress: number;
  sheetsRowsCount: number;
  sheetsChartScale: number;
  slidesCount: number;
  isComplete: boolean;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function segment(progress: number, start: number, end: number): number {
  return clamp01((progress - start) / (end - start));
}

/**
 * Deterministic 6-second timeline interpolating thread weave,
 * Docs character streaming, Sheets cell + chart growth, and Slides stacking.
 */
export function computeHeroStreamFrame(progress: number): HeroStreamFrame {
  const p = clamp01(progress);
  const threadProgress = segment(p, 0, 0.25);
  const docsProgress = segment(p, 0.16, 0.88);
  const sheetsProgress = segment(p, 0.22, 0.94);
  const slidesProgress = segment(p, 0.3, 1.0);

  return {
    elapsedSeconds: Math.min(6, Math.round(p * 6)),
    threadProgress,
    docsProgress,
    sheetsRowsCount: Math.min(4, Math.floor(sheetsProgress * 4.4)),
    sheetsChartScale: clamp01(segment(p, 0.42, 0.96)),
    slidesCount: Math.min(3, Math.floor(slidesProgress * 3.35)),
    isComplete: p >= 1,
  };
}

/** Checks whether the prompt is one of the 3 curated presets or closely asks for them. */
export function matchPresetExample(
  input: string,
  examples: HeroScriptedExample[]
): HeroScriptedExample | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return examples[0];

  const exactMatch = examples.find(
    (e) =>
      e.promptText.trim().toLowerCase() === normalized ||
      e.chipLabel.trim().toLowerCase() === normalized
  );
  if (exactMatch) return exactMatch;

  if (
    (normalized.includes("venta") || normalized.includes("sales")) &&
    (normalized.includes("reporte") || normalized.includes("report") || normalized.includes("mes"))
  ) {
    return examples.find((e) => e.id === "ventas-mes") ?? examples[2];
  }

  if (normalized.includes("marketing") && normalized.includes("q1")) {
    return examples.find((e) => e.id === "marketing-q1") ?? examples[1];
  }

  if (
    normalized.includes("cafeter") ||
    normalized.includes("roma norte") ||
    normalized.includes("coffee shop")
  ) {
    return examples.find((e) => e.id === "cafeteria") ?? examples[0];
  }

  return null;
}

/** Resolves a free-form prompt to either a curated preset or a bespoke semantic universe. */
export function resolveHeroExample(
  input: string,
  examples: HeroScriptedExample[],
  locale?: Locale
): HeroScriptedExample {
  const preset = matchPresetExample(input, examples);
  if (preset) return preset;
  return synthesizeHeroUniverse(input, locale);
}
