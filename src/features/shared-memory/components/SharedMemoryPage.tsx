"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Download,
  FileText,
  HardDrive,
  History,
  MessagesSquare,
  PenLine,
  Shield,
  SlidersHorizontal,
  Sparkles,
  ThumbsUp,
  Trash2,
  Unplug,
} from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  BlueprintBackdrop,
  EditorialHero,
  PageCoordinateStrip,
  SectionHeading,
} from "@/shared/layout/editorial";
import { AppEmblem, LuminousButton } from "@/shared/ui";
import { SwissCross } from "@/features/suite-apps/components/showcase/SwissCross";
import { cn } from "@/shared/lib/utils";
import { getSharedMemoryCopy, type SharedMemoryCopy } from "../content";

const ACCENT = "#22D3EE";
const DOCS_DOWNLOAD_HREF = "/apps/docs#download-app";

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

/** Becomes true the first time the element enters the viewport (or immediately without IO). */
function useRevealOnce<T extends Element>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible] as const;
}

/* ------------------------------------------------------------------ */
/* Memory panel mock (mirrors the Looma Docs AI panel card)            */
/* ------------------------------------------------------------------ */

function MemoryPanel({ copy }: { copy: SharedMemoryCopy["panel"] }) {
  const [ref, visible] = useRevealOnce<HTMLDivElement>();
  const reveal = (i: number) => ({
    className: cn(
      "transition-all duration-500 ease-out motion-reduce:transition-none",
      visible
        ? "translate-y-0 opacity-100"
        : "translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
    ),
    style: { transitionDelay: `${i * 140}ms` },
  });

  return (
    <figure ref={ref}>
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
        <div className="flex items-center gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-4 py-2.5">
          <Sparkles size={13} aria-hidden="true" style={{ color: ACCENT }} />
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong)">
            {copy.header}
          </span>
        </div>
        <div className="space-y-3 p-4 sm:p-5">
          <div className="space-y-2 border border-[rgba(237,239,245,0.1)] bg-[#0B0E14] p-3.5">
            <div {...reveal(0)}>
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em]"
                  style={{ color: ACCENT }}
                >
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                  </span>
                  {copy.title}
                </span>
                <span className="font-mono text-[0.6rem] uppercase text-(--muted)">
                  {copy.docsCount}
                </span>
              </div>
            </div>
            <p {...reveal(1)}>
              <span className="block truncate text-[0.85rem] font-semibold text-(--text)">
                {copy.docTitle}
              </span>
            </p>
            <p {...reveal(2)}>
              <span className="text-[0.72rem] text-(--muted)">{copy.editsLabel}</span>
            </p>
            <div className="space-y-2 pt-1">
              {[
                [copy.goalPlaceholder, copy.goalValue],
                [copy.tonePlaceholder, copy.toneValue],
              ].map(([label, value], i) => (
                <div key={label} {...reveal(3 + i)}>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-widest text-(--muted)">
                    {label}
                  </span>
                  <span className="mt-1 block border border-[rgba(237,239,245,0.12)] bg-[#10131B] px-2.5 py-1.5 text-[0.78rem] text-(--text)">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted)">
        {copy.caption}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* "How it works" flow with a travelling signal                        */
/* ------------------------------------------------------------------ */

const STEP_ICONS = [PenLine, HardDrive, BrainCircuit, Sparkles] as const;
/** Delays that light each node as the eased signal (3.6s loop) passes over it. */
const NODE_DELAYS = [-0.33, 1.02, 1.72, 2.97];

function HowItWorks({ copy }: { copy: SharedMemoryCopy["how"] }) {
  return (
    <ol className="relative grid gap-4 md:grid-cols-4 md:gap-0">
      {/* Connector line + travelling signal (desktop) */}
      <div
        aria-hidden="true"
        className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-[rgba(237,239,245,0.14)] md:block"
      >
        <span className="shared-memory-signal absolute top-1/2 left-0 h-1.5 w-10 -translate-y-1/2 rounded-full bg-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.8)]" />
      </div>
      {copy.steps.map((step, i) => {
        const Icon = STEP_ICONS[i] ?? Sparkles;
        return (
          <li
            key={step.title}
            className="relative flex gap-4 border border-[rgba(237,239,245,0.1)] bg-[#080A0F] p-5 md:flex-col md:items-center md:border-0 md:bg-transparent md:px-4 md:text-center"
          >
            <span
              className="shared-memory-node relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[rgba(237,239,245,0.18)] bg-[#0B0E14]"
              style={{ animationDelay: `${NODE_DELAYS[i] ?? 0}s` }}
            >
              <Icon size={20} aria-hidden="true" style={{ color: ACCENT }} />
            </span>
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-(--muted)">0{i + 1}</p>
              <h3 className="mt-1 text-[1rem] font-semibold text-(--text)">{step.title}</h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* With / without memory comparison                                    */
/* ------------------------------------------------------------------ */

/** Reveals `text` one character at a time; restarts whenever the text changes. */
function useTypewriter(text: string, run: boolean, instant: boolean) {
  const [state, setState] = useState({ text: "", count: 0 });
  useEffect(() => {
    if (!run || instant) return;
    let i = 0;
    let timer = 0;
    const step = () => {
      i += 1;
      setState({ text, count: i });
      if (i < text.length) timer = window.setTimeout(step, 22);
    };
    timer = window.setTimeout(step, 350);
    return () => window.clearTimeout(timer);
  }, [text, run, instant]);
  if (instant) return text.length;
  return state.text === text ? state.count : 0;
}

function CompareDemo({ copy }: { copy: SharedMemoryCopy["compare"] }) {
  const reduced = useReducedMotion();
  const [ref, visible] = useRevealOnce<HTMLDivElement>();
  const [mode, setMode] = useState<"without" | "with">("with");
  const text = mode === "with" ? copy.withText : copy.withoutText;
  const typed = useTypewriter(text, visible, reduced);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong)">
          <Sparkles size={13} aria-hidden="true" style={{ color: ACCENT }} />
          {copy.action}
        </span>
        <div
          role="group"
          aria-label={copy.title}
          className="inline-flex border border-[rgba(237,239,245,0.16)] p-0.5"
        >
          {(["without", "with"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                "cursor-pointer px-3 py-1 font-mono text-[0.68rem] transition-colors",
                mode === m
                  ? "bg-[#22D3EE] text-[#05060A]"
                  : "text-(--muted-strong) hover:text-(--text)"
              )}
            >
              {m === "with" ? copy.withLabel : copy.withoutLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[1fr_240px]">
        <div className="bg-[#0E1118] p-4 sm:p-6">
          <div className="min-h-[170px] bg-white px-5 py-5 font-sans text-[15px] leading-7 text-[#1F2937] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] sm:px-7">
            <span>{copy.documentText}</span>
            <span
              key={mode}
              className={
                mode === "with"
                  ? "rounded-[2px] bg-[rgba(37,99,235,0.1)]"
                  : "rounded-[2px] bg-[rgba(120,128,145,0.12)]"
              }
            >
              {text.slice(0, typed)}
            </span>
            {typed < text.length && (
              <span
                aria-hidden="true"
                className="ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#111827]"
              />
            )}
            <span className="sr-only">{text.slice(typed)}</span>
          </div>
        </div>
        <aside className="border-t border-[rgba(237,239,245,0.1)] p-4 sm:p-5 md:border-t-0 md:border-l">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
            {mode === "with" ? copy.withLabel : copy.withoutLabel}
          </p>
          {mode === "with" ? (
            <ul className="mt-3 space-y-2">
              {copy.memoryChips.map((chip) => (
                <li
                  key={chip}
                  className="flex items-start gap-2 border border-[#22D3EE]/30 bg-[#22D3EE]/8 px-2.5 py-2 text-[0.78rem] leading-snug text-(--text)"
                >
                  <Check
                    size={13}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    style={{ color: ACCENT }}
                  />
                  {chip}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 border border-[rgba(237,239,245,0.12)] bg-white/3 px-2.5 py-2 text-[0.78rem] leading-snug text-(--muted-strong)">
              {copy.withoutHint}
            </p>
          )}
        </aside>
      </div>
      <p className="border-t border-[rgba(237,239,245,0.1)] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-(--muted) sm:px-5">
        {copy.note}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

function CtaCard({ copy }: { copy: SharedMemoryCopy["cta"] }) {
  const idx = copy.title.lastIndexOf(copy.accent);
  const title =
    idx === -1 ? (
      copy.title
    ) : (
      <>
        {copy.title.slice(0, idx)}
        <span className="italic" style={{ color: ACCENT }}>
          {copy.accent}
        </span>
        {copy.title.slice(idx + copy.accent.length)}
      </>
    );

  return (
    <section aria-labelledby="sm-cta" className="relative p-2 sm:p-3">
      <SwissCross className="absolute top-0 left-0" />
      <SwissCross className="absolute top-0 right-0" />
      <SwissCross className="absolute bottom-0 left-0" />
      <SwissCross className="absolute right-0 bottom-0" />

      <div className="border border-[rgba(237,239,245,0.16)] bg-[#0A0C12]">
        {/* Coordinate strip */}
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] sm:px-6">
          <span className="text-(--muted)">{copy.code}</span>
          <span style={{ color: ACCENT }}>LOOMA.DOCS</span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Headline column */}
          <div className="px-5 py-10 sm:px-8 sm:py-14 lg:col-span-7 lg:border-r lg:border-[rgba(237,239,245,0.12)]">
            <div className="flex items-center gap-3">
              <AppEmblem app="docs" size={30} />
              <span
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: ACCENT }}
              >
                {copy.eyebrow}
              </span>
            </div>
            <h2
              id="sm-cta"
              className="mt-6 font-serif text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.02] tracking-tight text-(--text)"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-(--muted-strong)">
              {copy.subtitle}
            </p>
          </div>

          {/* Action column */}
          <div className="flex flex-col justify-end gap-3 border-t border-[rgba(237,239,245,0.12)] px-5 py-8 sm:px-8 lg:col-span-5 lg:border-t-0 lg:py-14">
            <Link
              href={DOCS_DOWNLOAD_HREF}
              className="inline-flex h-12 items-center justify-between rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{copy.primary}</span>
              <Download size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/apps/docs"
              className="inline-flex h-12 items-center justify-between rounded-sm border border-[rgba(237,239,245,0.28)] bg-[#07080B] px-5 font-mono text-xs uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-(--text) hover:bg-[#111520]"
            >
              <span>{copy.secondary}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <dl className="mt-4 border-t-2 border-(--text)">
              {copy.ledger.map((row, i) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[28px_1fr] items-baseline gap-x-3 gap-y-1 border-b border-[rgba(237,239,245,0.14)] py-3 sm:grid-cols-[28px_96px_1fr]"
                >
                  <span className="font-mono text-[0.66rem] text-(--muted)">0{i + 1}</span>
                  <dt className="font-mono text-[0.66rem] uppercase tracking-widest text-(--muted-strong)">
                    {row.label}
                  </dt>
                  <dd className="col-start-2 text-[0.84rem] font-medium text-(--text) sm:col-start-3 sm:text-right sm:whitespace-nowrap">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const REMEMBER_ICONS = [FileText, SlidersHorizontal, History, ThumbsUp, MessagesSquare] as const;
const PRIVACY_ICONS = [HardDrive, Unplug, Trash2, Shield] as const;

/** `/shared-memory`: explains Looma Docs' per-document AI memory and the suite-wide roadmap. */
export function SharedMemoryPage() {
  const { locale } = useLocale();
  const copy = getSharedMemoryCopy(locale);

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <BlueprintBackdrop heightClass="h-[640px]" />
      <PageCoordinateStrip
        backHref="/apps/docs"
        backLabel={copy.header.back}
        sectionCode="MEMORY_01"
        telemetryTag={copy.header.telemetry}
        accentHex={ACCENT}
      />
      <EditorialHero
        eyebrow={copy.header.eyebrow}
        headline={copy.header.headline}
        headlineAccent={copy.header.accent}
        accentHex={ACCENT}
        lead={copy.header.lead}
        metaSpecs={copy.header.meta}
        actions={
          <>
            <LuminousButton href={DOCS_DOWNLOAD_HREF}>
              <Download size={15} aria-hidden="true" />
              {copy.header.primaryCta}
            </LuminousButton>
            <LuminousButton href="/apps/docs" variant="secondary">
              {copy.header.secondaryCta}
              <ArrowRight size={15} aria-hidden="true" />
            </LuminousButton>
          </>
        }
      />

      <div className="mx-auto max-w-315 space-y-20 px-4 pt-6 pb-24 sm:px-8 sm:pb-32">
        {/* 01 · What it is */}
        <section aria-labelledby="sm-what">
          <SectionHeading
            id="sm-what"
            code={`01 · ${copy.what.eyebrow}`}
            title={copy.what.title}
            accentHex={ACCENT}
          />
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 lg:col-span-6">
              {copy.what.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[1rem] leading-relaxed text-(--muted-strong) sm:text-[1.06rem]"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <MemoryPanel copy={copy.panel} />
            </div>
          </div>
        </section>

        {/* 02 · What it remembers */}
        <section aria-labelledby="sm-remembers">
          <SectionHeading
            id="sm-remembers"
            code={`02 · ${copy.remembers.eyebrow}`}
            title={copy.remembers.title}
            accentHex={ACCENT}
          />
          <div className="grid gap-px overflow-hidden border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)] sm:grid-cols-2 lg:grid-cols-5">
            {copy.remembers.items.map((item, i) => {
              const Icon = REMEMBER_ICONS[i] ?? FileText;
              return (
                <div key={item.title} className="flex flex-col bg-[#080A0F] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Icon size={18} aria-hidden="true" style={{ color: ACCENT }} />
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted)">
                      {item.detail}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[0.98rem] font-semibold text-(--text)">{item.title}</h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-(--muted-strong)">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[0.84rem] leading-relaxed text-(--muted)">
            {copy.remembers.mcpNote}
          </p>
        </section>

        {/* 03 · How it works */}
        <section aria-labelledby="sm-how">
          <SectionHeading
            id="sm-how"
            code={`03 · ${copy.how.eyebrow}`}
            title={copy.how.title}
            accentHex={ACCENT}
          />
          <HowItWorks copy={copy.how} />
        </section>

        {/* 04 · Example */}
        <section aria-labelledby="sm-compare">
          <SectionHeading
            id="sm-compare"
            code={`04 · ${copy.compare.eyebrow}`}
            title={copy.compare.title}
            accentHex={ACCENT}
          />
          <CompareDemo copy={copy.compare} />
        </section>

        {/* 05 · Privacy */}
        <section aria-labelledby="sm-privacy">
          <SectionHeading
            id="sm-privacy"
            code={`05 · ${copy.privacy.eyebrow}`}
            title={copy.privacy.title}
            accentHex={ACCENT}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {copy.privacy.points.map((point, i) => {
              const Icon = PRIVACY_ICONS[i] ?? Shield;
              return (
                <div
                  key={point.title}
                  className="flex gap-4 border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#22D3EE]/30 bg-[#22D3EE]/8">
                    <Icon size={18} aria-hidden="true" style={{ color: ACCENT }} />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] font-semibold text-(--text)">{point.title}</h3>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 06 · Roadmap */}
        <section aria-labelledby="sm-roadmap">
          <SectionHeading
            id="sm-roadmap"
            code={`06 · ${copy.roadmap.eyebrow}`}
            title={copy.roadmap.title}
            description={copy.roadmap.lead}
            accentHex={ACCENT}
          />
          <div className="grid gap-px overflow-hidden border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)] sm:grid-cols-2 lg:grid-cols-4">
            {copy.roadmap.apps.map((app) => (
              <div key={app.name} className="bg-[#080A0F] p-5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em]",
                    app.available
                      ? "border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]"
                      : "border-[rgba(237,239,245,0.16)] text-(--muted-strong)"
                  )}
                >
                  <span
                    className={cn("h-1.5 w-1.5", app.available ? "bg-[#22D3EE]" : "bg-(--muted)")}
                    aria-hidden="true"
                  />
                  {app.status}
                </span>
                <h3 className="mt-4 text-[1.02rem] font-semibold text-(--text)">{app.name}</h3>
                <p className="mt-1 text-[0.84rem] text-(--muted-strong)">{app.note}</p>
              </div>
            ))}
          </div>
          <Link
            href="/shared-memory/roadmap"
            className="mt-5 inline-flex items-center gap-2 border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-75"
            style={{ color: ACCENT }}
          >
            {copy.roadmap.demoLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>

        {/* 07 · FAQ */}
        <section aria-labelledby="sm-faq">
          <SectionHeading
            id="sm-faq"
            code={`07 · ${copy.faq.eyebrow}`}
            title={copy.faq.title}
            accentHex={ACCENT}
          />
          <div className="divide-y divide-[rgba(237,239,245,0.12)] border-y border-[rgba(237,239,245,0.12)]">
            {copy.faq.items.map((item) => (
              <details key={item.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1rem] font-medium text-(--text) [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="font-mono text-lg text-(--muted) transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[70ch] pb-5 text-[0.92rem] leading-relaxed text-(--muted-strong)">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <CtaCard copy={copy.cta} />
      </div>
    </main>
  );
}
