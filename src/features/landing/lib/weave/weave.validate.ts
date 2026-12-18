import type { HeroScriptedExample, Locale } from "../../content";
import { synthesizeHeroUniverse } from "./weave.synthesize";

function sanitizeText(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return fallback;
  return trimmed.length > maxLen ? `${trimmed.slice(0, maxLen - 1).trimEnd()}…` : trimmed;
}

function ensureExtension(
  name: unknown,
  ext: ".ldoc" | ".lsht" | ".lsld",
  fallback: string
): string {
  const base = sanitizeText(name, fallback, 34).replace(/\.[^.]+$/, "");
  const clean = base.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_");
  return `${clean || fallback.replace(ext, "")}${ext}`;
}

/**
 * Strictly validates and normalizes AI-generated JSON against `HeroScriptedExample`,
 * filling any missing or malformed fields from the semantic local synthesizer.
 */
export function validateAndNormalizeWeave(
  candidate: unknown,
  rawPrompt: string,
  locale?: Locale
): HeroScriptedExample {
  const fallback = synthesizeHeroUniverse(rawPrompt, locale);
  if (!candidate || typeof candidate !== "object") return fallback;
  const obj = candidate as Record<string, unknown>;
  const rawDocs = (obj.docs && typeof obj.docs === "object" ? obj.docs : {}) as Record<
    string,
    unknown
  >;
  const rawSheets = (obj.sheets && typeof obj.sheets === "object" ? obj.sheets : {}) as Record<
    string,
    unknown
  >;
  const rawSlides = (obj.slides && typeof obj.slides === "object" ? obj.slides : {}) as Record<
    string,
    unknown
  >;

  const rawLines = Array.isArray(rawDocs.lines) ? rawDocs.lines : [];
  const lines = [0, 1, 2].map((i) => sanitizeText(rawLines[i], fallback.docs.lines[i], 130));

  const rawCols = Array.isArray(rawSheets.columns) ? rawSheets.columns : [];
  const columns: [string, string, string] = [
    sanitizeText(rawCols[0], fallback.sheets.columns[0], 18),
    sanitizeText(rawCols[1], fallback.sheets.columns[1], 18),
    sanitizeText(rawCols[2], fallback.sheets.columns[2], 18),
  ];

  const rawRows = Array.isArray(rawSheets.rows) ? rawSheets.rows : [];
  const rows: Array<[string, string, string]> = [0, 1, 2, 3].map((i) => {
    const r = Array.isArray(rawRows[i]) ? rawRows[i] : [];
    const fb = fallback.sheets.rows[i];
    return [
      sanitizeText(r[0], fb[0], 26),
      sanitizeText(r[1], fb[1], 16),
      sanitizeText(r[2], fb[2], 14),
    ];
  });

  const rawBars = Array.isArray(rawSheets.chartBars) ? rawSheets.chartBars : [];
  const chartBars = [0, 1, 2, 3].map((i) => {
    const b = (rawBars[i] && typeof rawBars[i] === "object" ? rawBars[i] : {}) as Record<
      string,
      unknown
    >;
    const fb = fallback.sheets.chartBars[i];
    const num =
      typeof b.value === "number" && Number.isFinite(b.value) ? Math.round(b.value) : fb.value;
    return {
      label: sanitizeText(b.label, fb.label, 10),
      value: Math.max(12, Math.min(100, num)),
    };
  });

  const rawCards = Array.isArray(rawSlides.cards) ? rawSlides.cards : [];
  const cards = [0, 1, 2].map((i) => {
    const c = (rawCards[i] && typeof rawCards[i] === "object" ? rawCards[i] : {}) as Record<
      string,
      unknown
    >;
    const fb = fallback.slides.cards[i];
    return {
      indexLabel: `0${i + 1} / 03`,
      title: sanitizeText(c.title, fb.title, 42),
      caption: sanitizeText(c.caption, fb.caption, 56),
    };
  });

  return {
    id: "ai-live",
    chipLabel: fallback.chipLabel,
    promptText: rawPrompt.trim(),
    generatedMode: "ai",
    docs: {
      fileName: ensureExtension(rawDocs.fileName, ".ldoc", fallback.docs.fileName),
      heading: sanitizeText(rawDocs.heading, fallback.docs.heading, 64),
      lines,
    },
    sheets: {
      fileName: ensureExtension(rawSheets.fileName, ".lsht", fallback.sheets.fileName),
      columns,
      rows,
      formulaNote: sanitizeText(rawSheets.formulaNote, fallback.sheets.formulaNote, 48),
      chartBars,
    },
    slides: {
      fileName: ensureExtension(rawSlides.fileName, ".lsld", fallback.slides.fileName),
      deckTitle: sanitizeText(rawSlides.deckTitle, fallback.slides.deckTitle, 56),
      cards,
    },
  };
}
