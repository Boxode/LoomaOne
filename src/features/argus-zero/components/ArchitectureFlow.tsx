import type { ReactNode } from "react";
import { Bell, Database, MessageSquareWarning, ShieldCheck } from "lucide-react";
import { GitHubMark } from "@/shared/ui/GitHubMark";
import { cn } from "@/shared/lib/utils";
import type { ArgusZeroCopy } from "../content";
import { ACCENT } from "./shared";

function Connector({ dashed = false, delay = 0 }: { dashed?: boolean; delay?: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-9 w-px shrink-0 lg:mx-0 lg:h-px lg:w-12 xl:w-16"
    >
      <span
        className={cn(
          "absolute inset-0",
          dashed
            ? "bg-[repeating-linear-gradient(to_bottom,rgba(237,239,245,0.32)_0_4px,transparent_4px_8px)] lg:bg-[repeating-linear-gradient(to_right,rgba(237,239,245,0.32)_0_4px,transparent_4px_8px)]"
            : "bg-[rgba(237,239,245,0.24)]"
        )}
      />
      <span
        className="argus-dot absolute h-1.5 w-1.5 rounded-full bg-[#25D3E9] shadow-[0_0_12px_rgba(37,211,233,0.9)]"
        style={{ animationDelay: `${delay}s` }}
      />
    </div>
  );
}

function Node({
  title,
  subtitle,
  icon,
  className,
  optionalLabel,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  className?: string;
  optionalLabel?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex-1 border bg-[#0B0E14] p-4",
        optionalLabel
          ? "border-dashed border-[rgba(237,239,245,0.24)]"
          : "border-[rgba(237,239,245,0.18)]",
        className
      )}
    >
      {optionalLabel && (
        <span className="absolute -top-2 right-3 bg-[#080A0F] px-1.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-(--muted)">
          {optionalLabel}
        </span>
      )}
      <span
        className="flex h-8 w-8 items-center justify-center border border-[rgba(237,239,245,0.16)] bg-[#080A0F]"
        style={{ color: ACCENT }}
      >
        {icon}
      </span>
      <p className="mt-3 text-[0.92rem] font-semibold leading-snug text-(--text)">{title}</p>
      <p className="mt-0.5 font-mono text-[0.64rem] text-(--muted)">{subtitle}</p>
    </div>
  );
}

/** GitHub → Argus Zero → checks, comments and issues, with the optional pieces drawn dashed. */
export function ArchitectureFlow({ copy }: { copy: ArgusZeroCopy["how"] }) {
  const n = copy.nodes;
  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] p-4 sm:p-6">
        <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
          <Node
            title={n.github.title}
            subtitle={n.github.subtitle}
            icon={<GitHubMark size={16} />}
          />
          <Connector />

          {/* Argus Zero process */}
          <div className="relative flex-[1.6] border border-[#25D3E9]/45 bg-[#0B1218] p-4 shadow-[0_0_40px_-18px_rgba(37,211,233,0.5)]">
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 items-center justify-center border border-[#25D3E9]/45 bg-[#080A0F]"
                style={{ color: ACCENT }}
              >
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.92rem] font-semibold leading-snug text-(--text)">
                  {n.server.title}
                </p>
                <p className="font-mono text-[0.64rem] text-(--muted)">{n.server.subtitle}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                { key: "rules", node: n.rules, optional: false },
                { key: "osv", node: n.osv, optional: false },
                { key: "claude", node: n.claude, optional: true },
              ].map(({ key, node, optional }) => (
                <div
                  key={key}
                  className={cn(
                    "relative border px-3 py-2",
                    optional
                      ? "border-dashed border-[rgba(237,239,245,0.28)]"
                      : "border-[rgba(237,239,245,0.16)]"
                  )}
                >
                  {optional && (
                    <span className="absolute -top-2 right-2 bg-[#0B1218] px-1 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-(--muted)">
                      {copy.optional}
                    </span>
                  )}
                  <p className="text-[0.8rem] font-medium text-(--text)">{node.title}</p>
                  <p className="font-mono text-[0.6rem] text-(--muted)">{node.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <Connector delay={0.9} />
          <Node
            title={n.outputs.title}
            subtitle={n.outputs.subtitle}
            icon={<MessageSquareWarning size={16} aria-hidden="true" />}
          />
          <Connector dashed delay={1.8} />
          <Node
            title={n.notify.title}
            subtitle={n.notify.subtitle}
            icon={<Bell size={16} aria-hidden="true" />}
            optionalLabel={copy.optional}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex gap-4 border border-[rgba(237,239,245,0.12)] bg-[#080A0F] p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#25D3E9]/30 bg-[#25D3E9]/8"
            style={{ color: ACCENT }}
          >
            <Database size={18} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-[0.98rem] font-semibold text-(--text)">{copy.stateTitle}</h3>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-(--muted-strong)">
              {copy.stateBody}
            </p>
          </div>
        </div>

        <div className="border border-[rgba(237,239,245,0.12)] bg-[#080A0F]">
          <p className="border-b border-[rgba(237,239,245,0.1)] px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
            {copy.eventsTitle}
          </p>
          <dl className="divide-y divide-[rgba(237,239,245,0.08)]">
            {copy.events.map((row) => (
              <div
                key={row.event}
                className="grid gap-x-4 gap-y-1 px-4 py-2.5 sm:grid-cols-[minmax(0,13rem)_1fr]"
              >
                <dt className="font-mono text-[0.72rem] break-words text-(--text)">{row.event}</dt>
                <dd className="text-[0.8rem] leading-snug text-(--muted-strong)">{row.handler}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
