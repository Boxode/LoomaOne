"use client";

import { Fragment } from "react";
import { useDetectedOs } from "@/features/desktop-distribution/hooks/useDetectedOs";
import type { DesktopOs } from "@/features/desktop-distribution/lib/platform-detect";
import type { AppPageData } from "@/features/suite-apps/content/apps";
import {
  getSystemRequirements,
  type OsLines,
  type RequirementRow,
} from "@/features/suite-apps/content/system-requirements";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { cn } from "@/shared/lib/utils";

interface Props {
  app: AppPageData;
}

const OS_ORDER: DesktopOs[] = ["windows", "macos", "linux"];
const OS_NAME: Record<DesktopOs, string> = { windows: "Windows", macos: "macOS", linux: "Linux" };

function OsCell({ lines, detected }: { lines: OsLines; detected: DesktopOs | null }) {
  return (
    <ul className="space-y-1.5">
      {OS_ORDER.map((os) => (
        <li
          key={os}
          className={cn(
            "flex gap-2 text-[0.84rem] leading-snug",
            os === detected ? "text-text" : "text-(--muted-strong)"
          )}
        >
          <span
            className={cn(
              "w-14 shrink-0 font-mono text-[0.6rem] uppercase tracking-widest",
              os === detected ? "text-(--ai-star)" : "text-(--muted)"
            )}
          >
            {OS_NAME[os]}
          </span>
          <span>{lines[os]}</span>
        </li>
      ))}
    </ul>
  );
}

function RowShell({
  label,
  minimum,
  recommended,
  accentHex,
  columns,
}: {
  label: string;
  minimum: React.ReactNode;
  recommended: React.ReactNode;
  accentHex: string;
  columns: { minimum: string; recommended: string };
}) {
  return (
    <div className="grid gap-3 border-b border-[rgba(237,239,245,0.1)] px-5 py-5 sm:px-6 md:grid-cols-[200px_1fr_1fr] md:gap-8">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-(--muted-strong)">
        {label}
      </p>
      <div>
        <p className="mb-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-(--muted) md:hidden">
          {columns.minimum}
        </p>
        <div className="text-[0.88rem] leading-snug text-(--muted-strong)">{minimum}</div>
      </div>
      <div className="md:border-l md:border-[rgba(237,239,245,0.1)] md:pl-8">
        <p
          className="mb-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] md:hidden"
          style={{ color: accentHex }}
        >
          {columns.recommended}
        </p>
        <div className="text-[0.88rem] leading-snug text-text">{recommended}</div>
      </div>
    </div>
  );
}

function renderRow(
  row: RequirementRow,
  accentHex: string,
  columns: { minimum: string; recommended: string }
) {
  return (
    <RowShell
      key={row.label}
      label={row.label}
      minimum={row.minimum}
      recommended={row.recommended}
      accentHex={accentHex}
      columns={columns}
    />
  );
}

/** Minimum vs recommended PC specifications for an app: the app, AI models, MCP servers, files. */
export function ShowcaseSystemRequirements({ app }: Props) {
  const { locale } = useLocale();
  const req = getSystemRequirements(app.slug, locale);
  const detected = useDetectedOs();
  const detectedOs: DesktopOs | null =
    detected === "windows" || detected === "macos" || detected === "linux" ? detected : null;

  const [headLead, headAccent] = req.title.endsWith(req.titleAccent)
    ? [req.title.slice(0, req.title.length - req.titleAccent.length), req.titleAccent]
    : [req.title, ""];

  return (
    <section
      id="requirements"
      aria-labelledby="requirements-heading"
      className="border-t border-[rgba(237,239,245,0.14)] bg-[#07080B]"
    >
      <div className="mx-auto max-w-315 px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: app.accentHex }}
            >
              {req.eyebrow}
            </p>
            <h2
              id="requirements-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-text"
            >
              {headLead}
              <em style={{ color: app.accentHex }}>{headAccent}</em>
            </h2>
          </div>
          <p className="max-w-[56ch] text-sm leading-relaxed text-(--muted-strong) sm:text-base lg:col-span-5">
            {req.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[rgba(237,239,245,0.14)] sm:grid-cols-3">
          {req.quick.map((item, idx) => (
            <div key={item.label} className="bg-[#0A0C12] p-5 sm:p-6">
              <p
                className="font-mono text-[0.6rem] uppercase tracking-[0.16em]"
                style={{ color: idx === 0 ? undefined : app.accentHex }}
              >
                <span className={cn(idx === 0 && "text-(--muted)")}>{item.label}</span>
              </p>
              <p className="mt-2 font-serif text-[3rem] leading-none tracking-tight text-text tabular-nums">
                {item.value}
              </p>
              <p className="mt-2 text-[0.82rem] leading-snug text-(--muted-strong)">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
          <div className="hidden grid-cols-[200px_1fr_1fr] gap-8 border-b border-[rgba(237,239,245,0.16)] bg-[#0B0E14] px-6 py-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] md:grid">
            <span className="text-(--muted)">{req.columns.item}</span>
            <span className="text-(--muted-strong)">{req.columns.minimum}</span>
            <span className="pl-8" style={{ color: app.accentHex }}>
              {req.columns.recommended}
            </span>
          </div>

          {req.groups.map((group, groupIdx) => (
            <Fragment key={group.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#06080C] px-5 py-3 sm:px-6">
                <h3 className="font-serif text-[1.35rem] leading-none text-text">
                  <span className="mr-2.5 font-mono text-[0.62rem] text-(--muted) tabular-nums">
                    0{groupIdx + 1}
                  </span>
                  {group.title}
                </h3>
                <p className="text-[0.78rem] text-(--muted)">{group.description}</p>
              </div>
              {group.id === "app" && (
                <RowShell
                  label={req.os.label}
                  minimum={<OsCell lines={req.os.minimum} detected={detectedOs} />}
                  recommended={<OsCell lines={req.os.recommended} detected={detectedOs} />}
                  accentHex={app.accentHex}
                  columns={req.columns}
                />
              )}
              {group.rows.map((row) => renderRow(row, app.accentHex, req.columns))}
            </Fragment>
          ))}
        </div>

        <p className="mt-5 max-w-[80ch] text-[0.78rem] leading-relaxed text-(--muted)">
          {req.footnote}
        </p>
      </div>
    </section>
  );
}
