"use client";

import { useState } from "react";
import { AlertTriangle, FileCode2, GitMerge, GitPullRequest } from "lucide-react";
import { ArgusZeroLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import {
  SCENARIOS,
  checkResult,
  ruleSeverity,
  scenarioSeverities,
  type RuleId,
  type Scenario,
} from "../data";
import type { ArgusZeroCopy } from "../content";
import { ACCENT, RESULT_STYLE, ResultPill, SeverityChip, Switch } from "./shared";

function uniqueRules(scenario: Scenario): RuleId[] {
  const seen = new Set<RuleId>();
  for (const file of scenario.files) {
    for (const line of file.lines) for (const id of line.rules ?? []) seen.add(id);
  }
  const order = { high: 0, medium: 1, low: 2, varies: 3 } as const;
  return [...seen].sort((x, y) => order[ruleSeverity(x)] - order[ruleSeverity(y)]);
}

/** Interactive pull request: pick a change and watch the check Argus Zero would publish. */
export function ReviewSimulator({
  copy,
  rules,
}: {
  copy: ArgusZeroCopy["review"];
  rules: ArgusZeroCopy["catalog"]["rules"];
}) {
  const [scenarioId, setScenarioId] = useState<Scenario["id"]>("install-script");
  const [strict, setStrict] = useState(false);
  const [required, setRequired] = useState(true);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const partial = scenario.files.some((f) => f.skipped);
  const severities = scenarioSeverities(scenario);
  const result = checkResult(severities, partial, strict);
  const style = RESULT_STYLE[result];
  const flagged = uniqueRules(scenario);
  const ui = copy.ui;

  let mergeText: string;
  if (result === "failure") mergeText = required ? ui.merge.blocked : ui.merge.unprotected;
  else if (result === "neutral") mergeText = ui.merge.warned;
  else mergeText = ui.merge.open;
  const blocked = result === "failure" && required;

  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.95)]">
      {/* Scenario picker */}
      <div className="border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] p-3 sm:p-4">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
          {ui.pickLabel}
        </p>
        <div
          role="tablist"
          aria-label={ui.pickLabel}
          className="mt-2.5 grid grid-cols-2 gap-px border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)] sm:grid-cols-3 lg:grid-cols-6"
        >
          {SCENARIOS.map((s, i) => {
            const active = s.id === scenarioId;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenarioId(s.id)}
                className={cn(
                  "cursor-pointer px-3 py-2.5 text-left transition-colors",
                  active ? "bg-[#0F1A22]" : "bg-[#080A0F] hover:bg-[#0C1017]"
                )}
              >
                <span
                  className="block font-mono text-[0.58rem] tracking-[0.12em]"
                  style={{ color: active ? ACCENT : "var(--muted)" }}
                >
                  0{i + 1}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block text-[0.82rem] font-medium",
                    active ? "text-(--text)" : "text-(--muted-strong)"
                  )}
                >
                  {copy.scenarios[s.id].title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr]" role="tabpanel">
        {/* Diff */}
        <div className="min-w-0 border-b border-[rgba(237,239,245,0.1)] lg:border-r lg:border-b-0">
          <div className="flex items-center gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-4 py-2.5">
            <GitPullRequest size={14} aria-hidden="true" style={{ color: ACCENT }} />
            <span className="truncate font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong)">
              {copy.scenarios[scenario.id].title}
            </span>
          </div>
          <p className="px-4 pt-3 text-[0.84rem] leading-snug text-(--muted-strong)">
            {copy.scenarios[scenario.id].summary}
          </p>

          <div key={scenario.id} className="space-y-3 p-4">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)">
              {ui.diffLabel}
            </p>
            {scenario.files.map((file) => (
              <div
                key={file.path}
                className={cn(
                  "overflow-hidden border border-[rgba(237,239,245,0.12)] bg-[#0B0E14]",
                  file.skipped && "opacity-70"
                )}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0E1118] px-3 py-1.5">
                  <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[0.68rem] text-(--text)">
                    <FileCode2 size={12} aria-hidden="true" className="shrink-0 text-(--muted)" />
                    <span className="truncate">{file.path}</span>
                  </span>
                  {file.skipped && (
                    <span className="shrink-0 border border-[#FBBF24]/40 px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#FCD34D]">
                      {ui.notReviewed}
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto py-1 font-mono text-[0.72rem] leading-[1.7]">
                  {file.lines.map((line, i) => {
                    const worst = (line.rules ?? []).reduce<"high" | "medium" | "low" | null>(
                      (acc, id) => {
                        const sev = ruleSeverity(id);
                        if (sev === "varies") return acc;
                        if (acc === "high" || sev === "high") return "high";
                        if (acc === "medium" || sev === "medium") return "medium";
                        return "low";
                      },
                      null
                    );
                    return (
                      <div key={i}>
                        <div
                          className={cn(
                            "flex min-w-max border-l-2 pr-3",
                            line.kind === "add" ? "bg-[#34D399]/6" : "",
                            worst === "high" && "border-l-[#F87171] bg-[#F87171]/10",
                            worst === "medium" && "border-l-[#FBBF24] bg-[#FBBF24]/10",
                            worst === "low" && "border-l-[#7DD3FC] bg-[#7DD3FC]/8",
                            !worst && "border-l-transparent"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "w-7 shrink-0 text-center select-none",
                              line.kind === "add" ? "text-[#6EE7B7]" : "text-(--muted)"
                            )}
                          >
                            {line.kind === "add" ? "+" : " "}
                          </span>
                          <code className="whitespace-pre text-(--text)">{line.text}</code>
                        </div>
                        {(line.rules ?? []).map((id, n) => (
                          <div
                            key={id}
                            style={{ animationDelay: `${(i + n) * 90 + 120}ms` }}
                            className="argus-reveal ml-7 flex flex-wrap items-center gap-2 border-l border-dashed border-[rgba(237,239,245,0.2)] py-1 pl-3 text-[0.68rem]"
                          >
                            <AlertTriangle
                              size={11}
                              aria-hidden="true"
                              className={
                                ruleSeverity(id) === "high"
                                  ? "text-[#F87171]"
                                  : ruleSeverity(id) === "medium"
                                    ? "text-[#FBBF24]"
                                    : "text-[#7DD3FC]"
                              }
                            />
                            <span className="text-(--text)">{id}</span>
                            <span className="font-sans text-(--muted-strong)">{rules[id]}</span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Check card */}
        <aside className="min-w-0 space-y-4 bg-[#090B10] p-4 sm:p-5" aria-live="polite">
          <div className={cn("border p-4 transition-colors duration-300", style.border, style.bg)}>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5">
                <ArgusZeroLogo size={26} />
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-(--text)">
                  {ui.checkLabel}
                </span>
              </span>
              <span key={`${scenario.id}-${strict}`} className="argus-pop">
                <ResultPill result={result} label={ui.results[result].label} />
              </span>
            </div>
            <p className="mt-3 text-[0.82rem] leading-snug text-(--muted-strong)">
              {ui.results[result].detail}
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)">
              {ui.findingsLabel} · {flagged.length + (partial ? 1 : 0)}
            </p>
            <ul className="mt-2 space-y-1.5">
              {flagged.map((id) => (
                <li
                  key={id}
                  className="flex items-start gap-2.5 border border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-2.5 py-2"
                >
                  <SeverityChip severity={ruleSeverity(id)} label={ui.severity[ruleSeverity(id)]} />
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.72rem] text-(--text)">{id}</span>
                    <span className="block text-[0.74rem] leading-snug text-(--muted-strong)">
                      {rules[id]}
                    </span>
                  </span>
                </li>
              ))}
              {partial && (
                <li className="flex items-start gap-2.5 border border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-2.5 py-2">
                  <SeverityChip severity="medium" label={ui.severity.medium} />
                  <span className="min-w-0 text-[0.74rem] leading-snug text-(--muted-strong)">
                    {ui.notReviewed}
                  </span>
                </li>
              )}
              {flagged.length === 0 && !partial && (
                <li className="border border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-2.5 py-2 text-[0.76rem] text-(--muted)">
                  {ui.noFindings}
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-2">
            <Switch
              mono
              checked={strict}
              onChange={setStrict}
              label={ui.strictLabel}
              hint={ui.strictHint}
            />
            <Switch
              checked={required}
              onChange={setRequired}
              label={ui.requiredLabel}
              hint={ui.requiredHint}
            />
          </div>

          <div
            className={cn(
              "flex items-center gap-2.5 border px-3 py-2.5 text-[0.78rem] leading-snug transition-colors duration-300",
              blocked
                ? "border-[#F87171]/45 bg-[#F87171]/8 text-[#FCA5A5]"
                : "border-[rgba(237,239,245,0.14)] bg-[#0B0E14] text-(--muted-strong)"
            )}
          >
            <GitMerge size={15} aria-hidden="true" className="shrink-0" />
            {mergeText}
          </div>
        </aside>
      </div>

      <p className="border-t border-[rgba(237,239,245,0.1)] px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-(--muted) sm:px-5">
        {ui.disclaimer}
      </p>
    </div>
  );
}
