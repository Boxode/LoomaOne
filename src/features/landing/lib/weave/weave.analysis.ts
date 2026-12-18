import type { Locale } from "../../content";
import {
  DOMAIN_KEYWORDS,
  LEAD_STOPWORDS_EN,
  LEAD_STOPWORDS_ES,
  SLUG_SKIP,
} from "./weave.dictionaries";
import type { DomainId, Lang, TopicContext } from "./weave.types";

export function stripDiacritics(input: string): string {
  return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function detectLanguage(normalized: string, fallbackLocale?: Locale): Lang {
  const spanishHits = (
    normalized.match(
      /\b(de|para|con|una|un|el|la|los|las|proyecto|plan|presupuesto|tienda|escuela|evento|torneo|reporte|venta|como)\b/g
    ) ?? []
  ).length;
  const englishHits = (
    normalized.match(
      /\b(the|for|with|and|my|our|build|create|budget|store|launch|plan|report|school|event|fitness|app)\b/g
    ) ?? []
  ).length;

  if (englishHits > spanishHits) return "en";
  if (spanishHits > englishHits) return "es";
  return fallbackLocale === "en" ? "en" : "es";
}

export function capitalizeWord(word: string): string {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function extractSubjectTitle(rawPrompt: string, lang: Lang): string {
  const cleaned = rawPrompt.trim().replace(/\s+/g, " ");
  const words = cleaned.split(" ");
  const stops = lang === "en" ? LEAD_STOPWORDS_EN : LEAD_STOPWORDS_ES;

  let start = 0;
  while (start < words.length - 1) {
    const token = stripDiacritics(words[start].toLowerCase()).replace(/[^a-z0-9]/g, "");
    if (!stops.has(token)) break;
    start += 1;
  }

  const slice = words.slice(start).join(" ").trim() || cleaned;
  const trimmed = slice.length > 44 ? `${slice.slice(0, 41).trimEnd()}...` : slice;
  return capitalizeWord(trimmed);
}

export function buildFileSlug(title: string): string {
  const tokens = stripDiacritics(title)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !/^\d+$/.test(w) && !SLUG_SKIP.has(w));

  const picked = (tokens.length > 0 ? tokens : ["Looma", "Proyecto"]).slice(0, 2);
  return picked.map(capitalizeWord).join("_");
}

export function detectCurrency(raw: string, normalized: string): string {
  if (raw.includes("€") || normalized.includes("eur")) return "€";
  if (normalized.includes("usd") || normalized.includes("dolar")) return "US$";
  return "$";
}

export function detectHorizon(raw: string, normalized: string, lang: Lang): string {
  const qMatch = raw.match(/\bQ[1-4]\b/i);
  if (qMatch) return qMatch[0].toUpperCase();
  if (normalized.includes("anual") || normalized.includes("ano") || normalized.includes("year")) {
    return lang === "en" ? "Year 1" : "Año 1";
  }
  if (normalized.includes("semana") || normalized.includes("week")) {
    return lang === "en" ? "4 weeks" : "4 semanas";
  }
  if (normalized.includes("trimest") || normalized.includes("quarter")) {
    return lang === "en" ? "90 days" : "90 días";
  }
  return lang === "en" ? "Month 1" : "Mes 1";
}

export function matchesKeyword(normalized: string, kw: string): boolean {
  if (kw.length <= 4) {
    return new RegExp(`(?:^|[^a-z0-9])${kw}(?:$|[^a-z0-9])`).test(normalized);
  }
  return normalized.includes(kw);
}

export function detectDomain(normalized: string): DomainId {
  let best: DomainId = "general";
  let bestScore = 0;

  for (const entry of DOMAIN_KEYWORDS) {
    let score = 0;
    for (const kw of entry.words) {
      if (matchesKeyword(normalized, kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry.id;
    }
  }
  return best;
}

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededPercent(seed: number, offset: number, min: number, max: number): number {
  const v = (seed >>> ((offset % 4) * 6)) & 0xff;
  return min + (v % (max - min + 1));
}

export function buildContext(rawPrompt: string, locale?: Locale): TopicContext {
  const normalized = stripDiacritics(rawPrompt.trim().toLowerCase());
  const lang = detectLanguage(normalized, locale);
  const title = extractSubjectTitle(rawPrompt, lang);
  const slug = buildFileSlug(title);
  const currency = detectCurrency(rawPrompt, normalized);
  const horizon = detectHorizon(rawPrompt, normalized, lang);
  const domain = detectDomain(normalized);

  return { rawPrompt, normalized, lang, title, slug, currency, horizon, domain };
}

export function makeBars(
  seed: number,
  labels: [string, string, string, string]
): Array<{ label: string; value: number }> {
  const b1 = seededPercent(seed, 0, 28, 46);
  const b2 = seededPercent(seed, 1, 48, 66);
  const b3 = seededPercent(seed, 2, 68, 84);
  const b4 = seededPercent(seed, 3, 86, 98);
  return [
    { label: labels[0], value: b1 },
    { label: labels[1], value: b2 },
    { label: labels[2], value: b3 },
    { label: labels[3], value: b4 },
  ];
}

export function fmtMoney(currency: string, base: number): string {
  return `${currency}${base.toLocaleString("en-US")}`;
}
