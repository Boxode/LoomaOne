"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Minus, Play, Plus, RotateCw } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { RETRY_SCENARIOS, buildRetryTimeline, type RetryScenarioId, type RunAction } from "../data";
import type { ArgusZeroCopy } from "../content";
import { ACCENT, useReducedMotion } from "./shared";

const STEP_MS = 950;
const MIN_RERUNS = 0;
const MAX_RERUNS = 5;

const ACTION_STYLE: Record<RunAction, string> = {
  rerun: "border-[#25D3E9]/45 bg-[#25D3E9]/10 text-[#67E8F9]",
  escalate: "border-[#FBBF24]/45 bg-[#FBBF24]/10 text-[#FCD34D]",
  resolve: "border-[#34D399]/45 bg-[#34D399]/10 text-[#6EE7B7]",
};

/** Replays Argus Zero's retry policy (`decide()`) for a failing workflow, one attempt at a time. */
export function RetryPolicy({ copy }: { copy: ArgusZeroCopy["workflows"] }) {
  const reduced = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<RetryScenarioId>("flaky");
  const [maxReruns, setMaxReruns] = useState(3);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  const scenario = RETRY_SCENARIOS.find((s) => s.id === scenarioId) ?? RETRY_SCENARIOS[0];
  const timeline = buildRetryTimeline(scenario, maxReruns);
  const finished = shown >= timeline.length;
  const last = timeline[timeline.length - 1];

  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  };

  // Timers are only ever started from event handlers; this just guarantees cleanup on unmount.
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    },
    []
  );

  const reset = () => {
    stop();
    setShown(0);
  };

  const run = () => {
    stop();
    if (reduced) {
      setShown(timeline.length);
      return;
    }
    const total = timeline.length;
    setShown(1);
    if (total <= 1) return;
    setRunning(true);
    let count = 1;
    timer.current = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= total) stop();
    }, STEP_MS);
  };

  const outcome =
    shown === 0
      ? copy.outcomes.idle
      : !finished
        ? null
        : last.action === "resolve"
          ? copy.outcomes.resolve
          : scenario.excluded
            ? copy.outcomes.escalateExcluded
            : scenario.startupFailure
              ? copy.outcomes.escalateInvalid
              : copy.outcomes.escalate;

  return (
    <div className="grid overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] lg:grid-cols-[1fr_320px]">
      <div className="min-w-0 border-b border-[rgba(237,239,245,0.1)] lg:border-r lg:border-b-0">
        {/* Controls */}
        <div className="space-y-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] p-3 sm:p-4">
          <div
            role="group"
            aria-label={copy.eyebrow}
            className="grid grid-cols-2 gap-px border border-[rgba(237,239,245,0.12)] bg-[rgba(237,239,245,0.12)] sm:grid-cols-4"
          >
            {RETRY_SCENARIOS.map((s) => {
              const active = s.id === scenarioId;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setScenarioId(s.id);
                    reset();
                  }}
                  className={cn(
                    "cursor-pointer px-3 py-2.5 text-left transition-colors",
                    active ? "bg-[#0F1A22]" : "bg-[#080A0F] hover:bg-[#0C1017]"
                  )}
                >
                  <span
                    className={cn(
                      "block text-[0.82rem] font-medium",
                      active ? "text-(--text)" : "text-(--muted-strong)"
                    )}
                  >
                    {copy.scenarios[s.id].label}
                  </span>
                  <span className="mt-0.5 block text-[0.7rem] leading-snug text-(--muted)">
                    {copy.scenarios[s.id].description}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-[0.66rem] tracking-[0.08em] text-(--muted-strong)">
                {copy.maxRerunsLabel}
              </span>
              <div className="inline-flex items-center border border-[rgba(237,239,245,0.16)]">
                <button
                  type="button"
                  aria-label={`${copy.maxRerunsLabel} −`}
                  disabled={maxReruns <= MIN_RERUNS}
                  onClick={() => {
                    setMaxReruns((v) => Math.max(MIN_RERUNS, v - 1));
                    reset();
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-(--muted-strong) transition-colors hover:text-(--text) disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Minus size={13} aria-hidden="true" />
                </button>
                <span
                  className="w-8 text-center font-mono text-[0.8rem] text-(--text)"
                  aria-live="polite"
                >
                  {maxReruns}
                </span>
                <button
                  type="button"
                  aria-label={`${copy.maxRerunsLabel} +`}
                  disabled={maxReruns >= MAX_RERUNS}
                  onClick={() => {
                    setMaxReruns((v) => Math.min(MAX_RERUNS, v + 1));
                    reset();
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-(--muted-strong) transition-colors hover:text-(--text) disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Plus size={13} aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={run}
              disabled={running}
              className="inline-flex h-9 cursor-pointer items-center gap-2 border border-[#25D3E9] bg-[#25D3E9] px-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#05060A] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {shown === 0 ? (
                <Play size={13} aria-hidden="true" />
              ) : (
                <RotateCw size={13} aria-hidden="true" />
              )}
              {shown === 0 ? copy.run : copy.replay}
            </button>
          </div>
        </div>

        {/* Timeline */}
        <ol className="space-y-2 p-3 sm:p-4" aria-live="polite">
          {timeline.map((step, i) => {
            const visible = i < shown;
            const ok = step.conclusion === "success";
            return (
              <li
                key={step.attempt}
                className={cn(
                  "flex flex-wrap items-center gap-x-3 gap-y-2 border px-3 py-2.5 transition-all duration-300",
                  visible
                    ? "border-[rgba(237,239,245,0.16)] bg-[#0B0E14] opacity-100"
                    : "border-dashed border-[rgba(237,239,245,0.1)] opacity-40"
                )}
              >
                <span className="w-6 font-mono text-[0.62rem] text-(--muted)">0{step.attempt}</span>
                <span className="min-w-[110px] text-[0.8rem] text-(--text)">
                  {step.attempt === 1 ? copy.original : `${copy.rerunLabel} ${step.attempt - 1}`}
                </span>
                {visible ? (
                  <>
                    <span
                      className={cn(
                        "border px-2 py-0.5 font-mono text-[0.62rem]",
                        ok
                          ? "border-[#34D399]/45 bg-[#34D399]/10 text-[#6EE7B7]"
                          : "border-[#F87171]/45 bg-[#F87171]/10 text-[#FCA5A5]"
                      )}
                    >
                      {copy.conclusions[step.conclusion]}
                    </span>
                    <ArrowRight size={13} aria-hidden="true" className="text-(--muted)" />
                    <span
                      className={cn(
                        "argus-reveal border px-2 py-0.5 text-[0.72rem]",
                        ACTION_STYLE[step.action]
                      )}
                    >
                      {copy.actions[step.action]}
                    </span>
                  </>
                ) : (
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-(--muted)">
                    {copy.attemptLabel} {step.attempt}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <p
          className="min-h-[3.2rem] border-t border-[rgba(237,239,245,0.1)] px-4 py-3 text-[0.84rem] leading-snug"
          style={{ color: finished && shown > 0 ? ACCENT : "var(--muted-strong)" }}
        >
          {outcome}
        </p>
      </div>

      {/* What the issue contains */}
      <aside className="bg-[#090B10] p-4 sm:p-5">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
          {copy.issueTitle}
        </p>
        <ul className="mt-3 space-y-2.5">
          {copy.issueIncludes.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-[0.8rem] leading-snug text-(--muted-strong)"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0"
                style={{ backgroundColor: ACCENT }}
              />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-[rgba(237,239,245,0.1)] pt-3 text-[0.74rem] leading-relaxed text-(--muted)">
          {copy.footnote}
        </p>
      </aside>
    </div>
  );
}
