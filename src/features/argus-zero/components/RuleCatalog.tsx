"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { RULES, RULE_CATEGORIES, type RuleCategory, type Severity } from "../data";
import type { ArgusZeroCopy } from "../content";
import { ACCENT, SeverityChip } from "./shared";

const SEVERITY_FILTERS: Array<Severity | "all"> = ["all", "high", "medium", "low"];

function FilterButton({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  count?: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[0.68rem] transition-colors",
        active
          ? "border-[#25D3E9] bg-[#25D3E9] text-[#05060A]"
          : "border-[rgba(237,239,245,0.16)] text-(--muted-strong) hover:border-[rgba(237,239,245,0.4)] hover:text-(--text)"
      )}
    >
      {children}
      {count !== undefined && (
        <span className={cn("text-[0.6rem]", active ? "text-[#05060A]/70" : "text-(--muted)")}>
          {count}
        </span>
      )}
    </button>
  );
}

/** Filterable list of every real rule identifier, with the severity that drives the check result. */
export function RuleCatalog({ copy }: { copy: ArgusZeroCopy["catalog"] }) {
  const [category, setCategory] = useState<RuleCategory | "all">("all");
  const [severity, setSeverity] = useState<Severity | "all">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<RuleCategory | "all", number>([["all", RULES.length]]);
    for (const c of RULE_CATEGORIES) map.set(c, RULES.filter((r) => r.category === c).length);
    return map;
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RULES.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      // "varies" (vulnerable-dependency) follows the advisory, so it matches every severity filter.
      if (severity !== "all" && r.severity !== "varies" && r.severity !== severity) return false;
      if (!q) return true;
      return r.id.includes(q) || copy.rules[r.id].toLowerCase().includes(q);
    });
  }, [category, severity, query, copy.rules]);

  return (
    <div>
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
        <div className="space-y-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] p-3 sm:p-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.eyebrow}>
            <FilterButton
              active={category === "all"}
              onClick={() => setCategory("all")}
              count={counts.get("all")}
            >
              {copy.all}
            </FilterButton>
            {RULE_CATEGORIES.map((c) => (
              <FilterButton
                key={c}
                active={category === c}
                onClick={() => setCategory(c)}
                count={counts.get(c)}
              >
                {copy.categories[c]}
              </FilterButton>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex border border-[rgba(237,239,245,0.16)] p-0.5" role="group">
              {SEVERITY_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={severity === s}
                  onClick={() => setSeverity(s)}
                  className={cn(
                    "cursor-pointer px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.08em] transition-colors",
                    severity === s
                      ? "bg-[#25D3E9] text-[#05060A]"
                      : "text-(--muted-strong) hover:text-(--text)"
                  )}
                >
                  {s === "all" ? copy.all : s}
                </button>
              ))}
            </div>
            <label className="relative min-w-[200px] flex-1">
              <span className="sr-only">{copy.searchLabel}</span>
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-(--muted)"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="h-9 w-full border border-[rgba(237,239,245,0.16)] bg-[#0B0E14] pr-3 pl-9 font-mono text-[0.72rem] text-(--text) outline-none placeholder:text-(--muted) focus:border-[#25D3E9]"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.12em]">
          <span aria-live="polite" style={{ color: ACCENT }}>
            {visible.length} {copy.countLabel}
          </span>
          <span className="hidden text-(--muted) sm:inline">{copy.severityNote}</span>
        </div>

        {visible.length === 0 ? (
          <p className="px-4 py-10 text-center text-[0.88rem] text-(--muted)">{copy.empty}</p>
        ) : (
          <ul className="grid gap-px bg-[rgba(237,239,245,0.1)] sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((rule) => (
              <li key={rule.id} className="flex flex-col gap-2 bg-[#080A0F] p-4">
                <div className="flex items-start justify-between gap-2">
                  <code className="min-w-0 break-all font-mono text-[0.78rem] text-(--text)">
                    {rule.id}
                  </code>
                  <SeverityChip
                    severity={rule.severity}
                    label={rule.severity === "varies" ? copy.severityVaries : rule.severity}
                  />
                </div>
                <p className="text-[0.8rem] leading-snug text-(--muted-strong)">
                  {copy.rules[rule.id]}
                </p>
                <p className="mt-auto pt-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-(--muted)">
                  {copy.categories[rule.category]}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-4 text-[0.8rem] leading-relaxed text-(--muted)">{copy.footnote}</p>
    </div>
  );
}
