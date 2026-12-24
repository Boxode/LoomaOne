import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AppKey, NavDropdownLink, SiteContent } from "@/features/landing/content";
import { AppEmblem, ArgusZeroLogo, LoomaInstallerLogo, LoomaPdfLogo, LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { ORBIT_CARD_ACCENT, type OpenMenu } from "../navbar.constants";

interface Props {
  nav: SiteContent["nav"];
  isSpanish: boolean;
  onClose: () => void;
  onOpenMenu: (key: Exclude<OpenMenu, null>) => void;
}

export function AppsDrawerPanel({ nav, isSpanish, onClose, onOpenMenu }: Props) {
  const primaryApps = nav.apps.items.filter(
    (item): item is NavDropdownLink & { id: AppKey | "pdf" } =>
      item.id === "docs" || item.id === "sheets" || item.id === "slides" || item.id === "pdf"
  );
  const memoryItem = nav.apps.items.find((item) => item.id === "memory");
  const desktopItem = nav.apps.items.find((item) => item.id === "desktop");
  const argusItem = nav.apps.items.find((item) => item.id === "argus-zero");

  return (
    <div
      id="nav-apps-panel"
      role="dialog"
      aria-label={nav.apps.label}
      className="relative mx-auto max-w-[840px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-2.5 text-(--ai-star)">
          <span className="inline-block h-1.5 w-1.5 bg-(--ai-star)" aria-hidden="true" />
          <span>{`01 // ${nav.apps.statusTag}`}</span>
        </div>
        <span className="text-(--muted)">
          {isSpanish ? "NÚCLEO ORBITAL · 01 — 04" : "ORBITAL CORE · 01 — 04"}
        </span>
      </div>

      <div className="grid grid-cols-[1.55fr_1fr]">
        {/* Left: Four Primary Suite Apps (2x2 clean hairline grid) */}
        <div className="grid grid-cols-2 divide-x divide-y divide-[rgba(237,239,245,0.1)]">
          {primaryApps.map((appItem, idx) => {
            const accent = ORBIT_CARD_ACCENT[appItem.id];
            return (
              <Link
                key={appItem.id}
                href={appItem.href ?? `/apps/${appItem.id}`}
                onClick={onClose}
                className={cn(
                  "group relative flex flex-col justify-between p-4 transition-colors duration-200",
                  accent.hoverBg
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-[2px] opacity-40 transition-opacity duration-200 group-hover:opacity-100",
                    accent.topBar
                  )}
                />
                <div>
                  <div className="flex items-start justify-between gap-2">
                    {appItem.id === "pdf" ? (
                      <LoomaPdfLogo size={34} />
                    ) : (
                      <AppEmblem app={appItem.id} size={34} />
                    )}
                    <span className="font-mono text-[0.58rem] text-(--muted)">{`0${idx + 1}`}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-1">
                    <p className="text-[0.94rem] font-medium tracking-[-0.01em] text-(--text) group-hover:text-(--ai-star)">
                      {appItem.label}
                    </p>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="shrink-0 text-(--muted) opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--text) group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-(--muted-strong)">
                    {appItem.description}
                  </p>
                </div>

                {appItem.meta && (
                  <span
                    className={cn(
                      "mt-4 inline-block border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.62rem]",
                      accent.metaText
                    )}
                  >
                    {appItem.meta}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Shared Memory & Windows Desktop */}
        <div className="flex flex-col justify-between border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/75">
          <div className="divide-y divide-[rgba(237,239,245,0.1)]">
            {memoryItem && (
              <Link
                href={memoryItem.href ?? "/#shared-context"}
                onClick={onClose}
                className="group flex items-start gap-3 p-4 transition-colors hover:bg-[rgba(255,244,224,0.04)]"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(255,244,224,0.28)] bg-[#080A0F]">
                  <LoomaStar size={14} glow={false} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.86rem] font-medium text-(--ai-star)">
                      {memoryItem.label}
                    </span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-(--muted) opacity-0 transition-opacity group-hover:text-(--ai-star) group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-1 text-[0.74rem] leading-snug text-(--muted-strong)">
                    {memoryItem.description}
                  </p>
                </div>
              </Link>
            )}

            {desktopItem && (
              <Link
                href={desktopItem.href ?? "/apps/desktop"}
                onClick={onClose}
                className="group flex items-start gap-3 p-4 transition-colors hover:bg-[rgba(255,255,255,0.03)]"
              >
                <LoomaInstallerLogo size={28} className="mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.86rem] font-medium text-(--text) group-hover:text-(--ai-star)">
                      {desktopItem.label}
                    </span>
                    {desktopItem.badge && (
                      <span className="rounded-[3px] border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#6EE7B7]">
                        {desktopItem.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.74rem] leading-snug text-(--muted-strong)">
                    {desktopItem.description}
                  </p>
                  {desktopItem.meta && (
                    <span className="mt-1.5 inline-block font-mono text-[0.61rem] text-(--muted)">
                      {desktopItem.meta}
                    </span>
                  )}
                </div>
              </Link>
            )}

            {argusItem && (
              <Link
                href={argusItem.href ?? "/apps/argus-zero"}
                onClick={onClose}
                className="group flex items-start gap-3 p-4 transition-colors hover:bg-[rgba(37,211,233,0.05)]"
              >
                <ArgusZeroLogo size={28} className="mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.86rem] font-medium text-(--text) group-hover:text-[#25D3E9]">
                      {argusItem.label}
                    </span>
                    {argusItem.badge && (
                      <span className="rounded-[3px] border border-[rgba(37,211,233,0.32)] bg-[rgba(37,211,233,0.1)] px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#67E8F9]">
                        {argusItem.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.74rem] leading-snug text-(--muted-strong)">
                    {argusItem.description}
                  </p>
                  {argusItem.meta && (
                    <span className="mt-1.5 inline-block font-mono text-[0.61rem] text-(--muted)">
                      {argusItem.meta}
                    </span>
                  )}
                </div>
              </Link>
            )}
          </div>

          {nav.apps.footerNote && (
            <div className="flex items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.1)] bg-[#040508] px-4 py-3 font-mono text-[0.6rem] text-(--muted)">
              <span className="leading-snug">{nav.apps.footerNote}</span>
              <button
                type="button"
                onClick={() => onOpenMenu("studio")}
                className="shrink-0 cursor-pointer whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.08em] text-(--ai-star) hover:underline"
              >
                {`${nav.studio.label} →`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
