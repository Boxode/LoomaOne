"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Copy,
  Eye,
  EyeOff,
  Gauge,
  KeyRound,
  Lock,
  LockKeyhole,
  Scale,
  ShieldAlert,
  ShieldOff,
  Siren,
  TriangleAlert,
  X,
} from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  BlueprintBackdrop,
  EditorialHero,
  PageCoordinateStrip,
  SectionHeading,
} from "@/shared/layout/editorial";
import { ArgusZeroLogo, LuminousButton } from "@/shared/ui";
import { GitHubMark } from "@/shared/ui/GitHubMark";
import { SwissCross } from "@/features/suite-apps/components/showcase/SwissCross";
import { cn } from "@/shared/lib/utils";
import {
  checkResult,
  ruleSeverity,
  SCENARIOS,
  scenarioSeverities,
  type CheckResult,
} from "../data";
import { getArgusZeroCopy, type ArgusZeroCopy } from "../content";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { PostureGrader } from "./PostureGrader";
import { RetryPolicy } from "./RetryPolicy";
import { ReviewSimulator } from "./ReviewSimulator";
import { RuleCatalog } from "./RuleCatalog";
import { ACCENT, REPO_URL, ResultPill, RESULT_STYLE, useReducedMotion } from "./shared";

/* ------------------------------------------------------------------ */
/* Hero: a check run cycling through three real scenarios              */
/* ------------------------------------------------------------------ */

const HERO_SCENARIOS = ["install-script", "workflow", "hardening"] as const;
const HERO_STEP_MS = 3400;

function HeroCheckCard({
  copy,
  rules,
  labels,
}: {
  copy: ArgusZeroCopy["header"];
  rules: ArgusZeroCopy["catalog"]["rules"];
  labels: ArgusZeroCopy["review"];
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % HERO_SCENARIOS.length),
      HERO_STEP_MS
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  const panels = HERO_SCENARIOS.map((id) => {
    const scenario = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
    const result: CheckResult = checkResult(scenarioSeverities(scenario), false, false);
    const ruleIds = [
      ...new Set(scenario.files.flatMap((f) => f.lines.flatMap((l) => l.rules ?? []))),
    ];
    return { id, result, ruleIds };
  });

  return (
    <figure>
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-4 py-2.5">
          <span className="inline-flex items-center gap-2.5">
            <ArgusZeroLogo size={22} />
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted-strong)">
              {copy.heroCardLabel}
            </span>
          </span>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-(--muted)">
            {copy.heroCardNote}
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-5" aria-live="off">
          {/*
            Every scenario is rendered in the same grid cell and only the active one is visible, so the card is
            always as tall as the tallest scenario and the page below never moves when the card changes.
          */}
          <div className="grid">
            {panels.map((panel, i) => {
              const active = i === index;
              const style = RESULT_STYLE[panel.result];
              return (
                <div
                  key={panel.id}
                  aria-hidden={!active}
                  className={cn(
                    "col-start-1 row-start-1 space-y-3",
                    active ? "argus-reveal" : "invisible"
                  )}
                >
                  <div className={cn("border p-3.5", style.border, style.bg)}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[0.92rem] font-semibold text-(--text)">
                        {labels.scenarios[panel.id].title}
                      </span>
                      <ResultPill
                        result={panel.result}
                        label={labels.ui.results[panel.result].label}
                      />
                    </div>
                    <p className="mt-1.5 text-[0.78rem] leading-snug text-(--muted-strong)">
                      {labels.scenarios[panel.id].summary}
                    </p>
                  </div>
                  <ul className="space-y-1.5">
                    {panel.ruleIds.map((id) => (
                      <li
                        key={id}
                        className="flex items-center gap-2.5 border border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-2.5 py-1.5"
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0",
                            ruleSeverity(id) === "high"
                              ? "bg-[#F87171]"
                              : ruleSeverity(id) === "medium"
                                ? "bg-[#FBBF24]"
                                : "bg-[#7DD3FC]"
                          )}
                          aria-hidden="true"
                        />
                        <code className="shrink-0 font-mono text-[0.72rem] whitespace-nowrap text-(--text)">
                          {id}
                        </code>
                        <span className="truncate text-[0.72rem] text-(--muted)">{rules[id]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div
            className="flex items-center gap-2 pt-1"
            role="group"
            aria-label={copy.heroCardLabel}
          >
            {HERO_SCENARIOS.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-label={labels.scenarios[id].title}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 flex-1 cursor-pointer transition-colors",
                  i === index
                    ? "bg-[#25D3E9]"
                    : "bg-[rgba(237,239,245,0.16)] hover:bg-[rgba(237,239,245,0.32)]"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <dl className="mt-4 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
        {copy.meta.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center justify-between gap-4 border-b border-[rgba(237,239,245,0.1)] px-4 py-2.5 font-mono text-[0.68rem] last:border-b-0"
          >
            <dt className="uppercase tracking-[0.12em] text-(--muted)">{spec.label}</dt>
            <dd className="text-right text-(--text)">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Small shared blocks                                                 */
/* ------------------------------------------------------------------ */

const PRINCIPLE_ICONS = [ShieldAlert, KeyRound, EyeOff, Lock, BrainCircuit] as const;
const AI_ICONS = [ShieldAlert, Gauge, Siren] as const;

function Callout({
  tone,
  title,
  children,
}: {
  tone: "warn" | "info";
  title?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 border px-4 py-3.5",
        tone === "warn"
          ? "border-[#FBBF24]/40 bg-[#FBBF24]/8"
          : "border-[#25D3E9]/35 bg-[#25D3E9]/6"
      )}
    >
      <TriangleAlert
        size={16}
        aria-hidden="true"
        className={cn("mt-0.5 shrink-0", tone === "warn" ? "text-[#FBBF24]" : "text-[#25D3E9]")}
      />
      <div className="min-w-0 text-[0.84rem] leading-relaxed text-(--muted-strong)">
        {title && <p className="mb-0.5 font-semibold text-(--text)">{title}</p>}
        {children}
      </div>
    </div>
  );
}

function CodeBlock({
  code,
  label,
  copyLabel,
  copiedLabel,
}: {
  code: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    []
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden border border-[rgba(237,239,245,0.14)] bg-[#05070B]">
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-3 py-1.5">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted)">
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-(--muted-strong) transition-colors hover:text-(--text)"
        >
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.74rem] leading-relaxed text-[#C9D1D9]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const RUN_CODE = `git clone ${REPO_URL}.git
cd argus-zero
cp .env.example .env      # fill in APP_ID, PRIVATE_KEY_PATH and WEBHOOK_SECRET
npm ci
npm run build
npm start`;

const TRY_CODE = `npm run audit:repos -- --repo=my-repository`;

const CONFIG_CODE = `language: en                  # en or es
ignore_paths: ["test/fixtures/"]
disabled_rules: ["weak-hash"]
direct_push_alerts: true
required_approvals: 1         # 0 disables the merge approval policy
quality:
  enabled: true
  max_file_lines: 400
  max_function_lines: 80`;

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

function CtaCard({ copy }: { copy: ArgusZeroCopy["cta"] }) {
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
    <section aria-labelledby="az-cta" className="relative p-2 sm:p-3">
      <SwissCross className="absolute top-0 left-0" />
      <SwissCross className="absolute top-0 right-0" />
      <SwissCross className="absolute bottom-0 left-0" />
      <SwissCross className="absolute right-0 bottom-0" />

      <div className="border border-[rgba(237,239,245,0.16)] bg-[#0A0C12]">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] sm:px-6">
          <span className="text-(--muted)">{copy.code}</span>
          <span style={{ color: ACCENT }}>BOXODE</span>
        </div>

        <div className="grid lg:grid-cols-12">
          <div className="px-5 py-10 sm:px-8 sm:py-14 lg:col-span-7 lg:border-r lg:border-[rgba(237,239,245,0.12)]">
            <div className="flex items-center gap-3">
              <ArgusZeroLogo size={34} />
              <span
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: ACCENT }}
              >
                {copy.eyebrow}
              </span>
            </div>
            <h2
              id="az-cta"
              className="mt-6 font-serif text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.02] tracking-tight text-(--text)"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-(--muted-strong)">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col justify-end gap-3 border-t border-[rgba(237,239,245,0.12)] px-5 py-8 sm:px-8 lg:col-span-5 lg:border-t-0 lg:py-14">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-between rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{copy.primary}</span>
              <GitHubMark size={16} />
            </a>
            <Link
              href="/apps/desktop"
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
                  <dd className="col-start-2 text-[0.84rem] font-medium text-(--text) sm:col-start-3 sm:text-right">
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** `/apps/argus-zero`: what Argus Zero is, how it decides, and how to run it. */
export function ArgusZeroPage() {
  const { locale } = useLocale();
  const copy = getArgusZeroCopy(locale);
  const rules = copy.catalog.rules;

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <BlueprintBackdrop heightClass="h-[640px]" />
      <PageCoordinateStrip
        backHref="/apps/desktop"
        backLabel={copy.header.back}
        sectionCode="ARGUS_01"
        telemetryTag={copy.header.telemetry}
        accentHex={ACCENT}
      />
      <EditorialHero
        eyebrow={copy.header.eyebrow}
        headline={copy.header.headline}
        headlineAccent={copy.header.accent}
        accentHex={ACCENT}
        lead={copy.header.lead}
        aside={<HeroCheckCard copy={copy.header} rules={rules} labels={copy.review} />}
        actions={
          <>
            <LuminousButton href={REPO_URL} target="_blank" rel="noopener noreferrer">
              <GitHubMark size={15} />
              {copy.header.primaryCta}
            </LuminousButton>
            <LuminousButton href="#az-how" variant="secondary">
              {copy.header.secondaryCta}
              <ArrowRight size={15} aria-hidden="true" />
            </LuminousButton>
          </>
        }
      />

      <div className="mx-auto max-w-315 space-y-20 px-4 pt-6 pb-24 sm:px-8 sm:pb-32">
        {/* 01 · Why */}
        <section aria-labelledby="az-why" className="scroll-mt-24">
          <SectionHeading
            id="az-why"
            code={`01 · ${copy.why.eyebrow}`}
            title={copy.why.title}
            description={copy.why.lead}
            accentHex={ACCENT}
          />
          <div className="grid gap-px overflow-hidden border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)] sm:grid-cols-2 lg:grid-cols-5">
            {copy.why.principles.map((item, i) => {
              const Icon = PRINCIPLE_ICONS[i] ?? ShieldAlert;
              return (
                <div key={item.title} className="flex flex-col bg-[#080A0F] p-5">
                  <div className="flex items-center justify-between">
                    <Icon size={18} aria-hidden="true" style={{ color: ACCENT }} />
                    <span className="font-mono text-[0.6rem] tracking-[0.12em] text-(--muted)">
                      0{i + 1}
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
          <div className="mt-4">
            <Callout tone="info">{copy.why.note}</Callout>
          </div>
        </section>

        {/* 02 · How it works */}
        <section aria-labelledby="az-how" className="scroll-mt-24">
          <SectionHeading
            id="az-how"
            code={`02 · ${copy.how.eyebrow}`}
            title={copy.how.title}
            description={copy.how.lead}
            accentHex={ACCENT}
          />
          <ArchitectureFlow copy={copy.how} />
        </section>

        {/* 03 · Pull request review */}
        <section aria-labelledby="az-review" className="scroll-mt-24">
          <SectionHeading
            id="az-review"
            code={`03 · ${copy.review.eyebrow}`}
            title={copy.review.title}
            description={copy.review.lead}
            accentHex={ACCENT}
          />
          <ReviewSimulator copy={copy.review} rules={rules} />
        </section>

        {/* 04 · Rules */}
        <section aria-labelledby="az-rules" className="scroll-mt-24">
          <SectionHeading
            id="az-rules"
            code={`04 · ${copy.catalog.eyebrow}`}
            title={copy.catalog.title}
            description={copy.catalog.lead}
            accentHex={ACCENT}
          />
          <RuleCatalog copy={copy.catalog} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {copy.catalog.extras.map((item) => (
              <div
                key={item.title}
                className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5"
              >
                <h3 className="text-[0.98rem] font-semibold text-(--text)">{item.title}</h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 · Audit */}
        <section aria-labelledby="az-audit" className="scroll-mt-24">
          <SectionHeading
            id="az-audit"
            code={`05 · ${copy.audit.eyebrow}`}
            title={copy.audit.title}
            description={copy.audit.lead}
            accentHex={ACCENT}
          />
          <PostureGrader copy={copy.audit} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {copy.audit.reports.map((item) => (
              <div
                key={item.title}
                className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5"
              >
                <h3 className="text-[0.98rem] font-semibold text-(--text)">{item.title}</h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 · Failed workflows */}
        <section aria-labelledby="az-workflows" className="scroll-mt-24">
          <SectionHeading
            id="az-workflows"
            code={`06 · ${copy.workflows.eyebrow}`}
            title={copy.workflows.title}
            description={copy.workflows.lead}
            accentHex={ACCENT}
          />
          <RetryPolicy copy={copy.workflows} />
        </section>

        {/* 07 · Security and privacy */}
        <section aria-labelledby="az-safety" className="scroll-mt-24">
          <SectionHeading
            id="az-safety"
            code={`07 · ${copy.safety.eyebrow}`}
            title={copy.safety.title}
            description={copy.safety.lead}
            accentHex={ACCENT}
          />
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="border border-[#F87171]/30 bg-[#F87171]/5 p-5">
              <div className="flex items-center gap-2.5">
                <ShieldOff size={18} aria-hidden="true" className="text-[#F87171]" />
                <h3 className="text-[0.98rem] font-semibold text-(--text)">
                  {copy.safety.cannotTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {copy.safety.cannot.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[0.88rem] text-(--text)">
                    <X size={14} aria-hidden="true" className="shrink-0 text-[#F87171]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#F87171]/25 pt-4 text-[0.8rem] leading-relaxed text-(--muted-strong)">
                {copy.safety.cannotNote}
              </p>
            </div>

            <div className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5">
              <div className="flex items-center gap-2.5">
                <LockKeyhole size={18} aria-hidden="true" style={{ color: ACCENT }} />
                <h3 className="text-[0.98rem] font-semibold text-(--text)">
                  {copy.safety.writeTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {copy.safety.write.map((p) => (
                  <li key={p.name} className="text-[0.82rem] leading-snug">
                    <span className="font-mono text-(--text)">{p.name}</span>
                    <span className="text-(--muted-strong)"> · {p.use}</span>
                  </li>
                ))}
              </ul>
              <h4 className="mt-5 flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
                <Eye size={13} aria-hidden="true" />
                {copy.safety.readTitle}
              </h4>
              <ul className="mt-3 space-y-2">
                {copy.safety.read.map((p) => (
                  <li key={p.name} className="text-[0.8rem] leading-snug">
                    <span className="font-mono text-(--muted-strong)">{p.name}</span>
                    <span className="text-(--muted)"> · {p.use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5">
              <div className="flex items-center gap-2.5">
                <Scale size={18} aria-hidden="true" style={{ color: ACCENT }} />
                <h3 className="text-[0.98rem] font-semibold text-(--text)">
                  {copy.safety.leavesTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {copy.safety.leaves.map((l) => (
                  <li key={l.what} className="text-[0.82rem] leading-snug">
                    <span className="block text-(--text)">{l.what}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-(--muted-strong)">
                      <ArrowRight size={11} aria-hidden="true" className="shrink-0" />
                      {l.where}
                    </span>
                  </li>
                ))}
              </ul>
              <h4 className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
                {copy.safety.alertsTitle}
              </h4>
              <ol className="mt-3 space-y-2">
                {copy.safety.alerts.map((a, i) => (
                  <li
                    key={a}
                    className="flex gap-2.5 text-[0.8rem] leading-snug text-(--muted-strong)"
                  >
                    <span className="font-mono text-(--muted)">0{i + 1}</span>
                    {a}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 08 · AI */}
        <section aria-labelledby="az-ai" className="scroll-mt-24">
          <SectionHeading
            id="az-ai"
            code={`08 · ${copy.ai.eyebrow}`}
            title={copy.ai.title}
            description={copy.ai.lead}
            accentHex={ACCENT}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {copy.ai.features.map((f, i) => {
              const Icon = AI_ICONS[i] ?? BrainCircuit;
              return (
                <div
                  key={f.title}
                  className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center border border-[#25D3E9]/30 bg-[#25D3E9]/8">
                      <Icon size={18} aria-hidden="true" style={{ color: ACCENT }} />
                    </span>
                    <span className="border border-[rgba(237,239,245,0.2)] px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-(--muted-strong)">
                      {copy.ai.offBadge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[0.98rem] font-semibold text-(--text)">{f.title}</h3>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                    {f.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Callout tone="warn">{copy.ai.warning}</Callout>
            <Callout tone="info">{copy.ai.unverified}</Callout>
          </div>
        </section>

        {/* 09 · Getting started */}
        <section aria-labelledby="az-start" className="scroll-mt-24">
          <SectionHeading
            id="az-start"
            code={`09 · ${copy.start.eyebrow}`}
            title={copy.start.title}
            description={copy.start.lead}
            accentHex={ACCENT}
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
            <ol className="space-y-px border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)]">
              {copy.start.steps.map((step, i) => {
                const critical = i === copy.start.steps.length - 1;
                return (
                  <li
                    key={step.title}
                    className={cn("flex gap-4 p-5", critical ? "bg-[#0E1418]" : "bg-[#080A0F]")}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-[0.76rem]",
                        critical
                          ? "border-[#25D3E9] bg-[#25D3E9] text-[#05060A]"
                          : "border-[rgba(237,239,245,0.22)] text-(--muted-strong)"
                      )}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[0.98rem] font-semibold text-(--text)">{step.title}</h3>
                      <p className="mt-1 text-[0.84rem] leading-relaxed text-(--muted-strong)">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="min-w-0 space-y-5">
              <Callout tone="warn" title={copy.start.requiredTitle}>
                {copy.start.requiredBody}
              </Callout>
              <CodeBlock
                label="bash"
                code={RUN_CODE}
                copyLabel={copy.start.copy}
                copiedLabel={copy.start.copied}
              />
              <div>
                <h3 className="text-[0.92rem] font-semibold text-(--text)">
                  {copy.start.tryTitle}
                </h3>
                <p className="mt-1 mb-3 text-[0.82rem] leading-relaxed text-(--muted-strong)">
                  {copy.start.tryBody}
                </p>
                <CodeBlock
                  label="bash"
                  code={TRY_CODE}
                  copyLabel={copy.start.copy}
                  copiedLabel={copy.start.copied}
                />
              </div>
              <div>
                <h3 className="text-[0.92rem] font-semibold text-(--text)">
                  {copy.start.configTitle}
                </h3>
                <p className="mt-1 mb-3 text-[0.82rem] leading-relaxed text-(--muted-strong)">
                  {copy.start.configBody}
                </p>
                <CodeBlock
                  label=".github/argus-zero.yml"
                  code={CONFIG_CODE}
                  copyLabel={copy.start.copy}
                  copiedLabel={copy.start.copied}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 10 · Limits */}
        <section aria-labelledby="az-limits" className="scroll-mt-24">
          <SectionHeading
            id="az-limits"
            code={`10 · ${copy.limits.eyebrow}`}
            title={copy.limits.title}
            description={copy.limits.lead}
            accentHex={ACCENT}
          />
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <ul className="divide-y divide-[rgba(237,239,245,0.1)] border-y border-[rgba(237,239,245,0.12)]">
              {copy.limits.items.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-4 py-4 text-[0.9rem] leading-relaxed text-(--muted-strong)"
                >
                  <span className="font-mono text-[0.66rem] tracking-[0.12em] text-(--muted)">
                    0{i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="self-start border border-[rgba(237,239,245,0.16)] bg-[#0A0C12] p-5">
              <ArgusZeroLogo size={30} />
              <h3 className="mt-3 text-[1rem] font-semibold text-(--text)">
                {copy.limits.status.title}
              </h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
                {copy.limits.status.body}
              </p>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-75"
                style={{ color: ACCENT }}
              >
                {copy.header.primaryCta}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 11 · FAQ */}
        <section aria-labelledby="az-faq" className="scroll-mt-24">
          <SectionHeading
            id="az-faq"
            code={`11 · ${copy.faq.eyebrow}`}
            title={copy.faq.title}
            description={copy.faq.lead}
            accentHex={ACCENT}
          />
          <div className="space-y-10">
            {copy.faq.groups.map((group, g) => {
              // Running question number across groups: Q01, Q02, ...
              const offset = copy.faq.groups
                .slice(0, g)
                .reduce((n, previous) => n + previous.items.length, 0);
              return (
                <div key={group.label} className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-10">
                  <div className="lg:pt-5">
                    <p
                      className="font-mono text-[0.64rem] uppercase tracking-[0.16em]"
                      style={{ color: ACCENT }}
                    >
                      {`0${g + 1}`}
                    </p>
                    <h3 className="mt-1 text-[1.05rem] font-semibold text-(--text)">
                      {group.label}
                    </h3>
                  </div>

                  <div className="divide-y divide-[rgba(237,239,245,0.1)] border border-[rgba(237,239,245,0.14)] bg-[#080A0F]">
                    {group.items.map((item, i) => (
                      <details
                        key={item.question}
                        open={g === 0 && i === 0}
                        className="group relative open:bg-[#0A0E14]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-[#25D3E9] transition-transform duration-300 group-open:scale-y-100"
                        />
                        <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 transition-colors hover:bg-white/3 sm:items-center [&::-webkit-details-marker]:hidden">
                          <span className="mt-1 font-mono text-[0.64rem] tracking-[0.12em] text-(--muted) sm:mt-0">
                            {`Q${String(offset + i + 1).padStart(2, "0")}`}
                          </span>
                          <span className="min-w-0 flex-1 text-[1rem] leading-snug font-medium text-(--text)">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex h-6 w-6 shrink-0 items-center justify-center border border-[rgba(237,239,245,0.2)] font-mono text-base leading-none text-(--muted-strong) transition-all duration-200 group-open:rotate-45 group-open:border-[#25D3E9] group-open:text-[#25D3E9]"
                          >
                            +
                          </span>
                        </summary>
                        <div className="pr-5 pb-5 pl-5 sm:pl-[3.75rem]">
                          <p className="max-w-[68ch] text-[0.95rem] leading-relaxed text-(--text)">
                            {item.answer}
                          </p>
                          {item.points && (
                            <ul className="mt-3 max-w-[68ch] space-y-2">
                              {item.points.map((point) => (
                                <li
                                  key={point}
                                  className="flex gap-3 text-[0.88rem] leading-relaxed text-(--muted-strong)"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[0.55rem] h-1.5 w-1.5 shrink-0"
                                    style={{ backgroundColor: ACCENT }}
                                  />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <CtaCard copy={copy.cta} />
      </div>
    </main>
  );
}
