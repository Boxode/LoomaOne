"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getInstitutionalContent } from "@/features/trust-and-support/content/institutional";

function DiscordMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

/**
 * Discord-first Contact Hub: zero HTML forms, direct Discord launch, invite copy button,
 * and channel switchboard routing support, bugs, product ideas, and privacy/legal inquiries.
 */
export function DiscordContactPanel() {
  const { locale, isSpanish } = useLocale();
  const { discord } = getInstitutionalContent(locale);
  const [copied, setCopied] = useState(false);

  async function handleCopyInvite() {
    const text = discord.inviteUrl;
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== "undefined") {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="space-y-8">
      {/* Primary Discord Direct Launch Instrument */}
      <div className="relative overflow-hidden rounded-[6px] border border-[rgba(88,101,242,0.42)] bg-[#080A0F]/95 shadow-[0_28px_80px_-24px_rgba(88,101,242,0.28)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(620px circle at 15% 18%, rgba(88,101,242,0.16), transparent 65%)",
          }}
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12">
          {/* Left Launch Console */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-[rgba(88,101,242,0.4)] bg-[rgba(88,101,242,0.14)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#C7D2FE]">
                <span
                  className="hero-beacon h-1.5 w-1.5 rounded-full bg-[#10B981]"
                  aria-hidden="true"
                />
                <span>
                  {isSpanish
                    ? "DISCORD OFICIAL // CANAL ACTIVO"
                    : "OFFICIAL DISCORD // LIVE CHANNEL"}
                </span>
              </div>

              <h2 className="mt-5 font-serif text-[2rem] leading-[1.04] tracking-[-0.02em] text-[var(--text)] sm:text-[2.6rem]">
                {discord.headline}
              </h2>
              <p className="mt-3 max-w-[54ch] text-[0.95rem] leading-relaxed text-[var(--muted-strong)]">
                {discord.subheadline}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={discord.inviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[4px] bg-[#5865F2] px-5 py-3 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-white transition-all hover:bg-[#6A75F7] hover:shadow-[0_0_28px_-4px_rgba(88,101,242,0.65)]"
              >
                <DiscordMark />
                <span>{isSpanish ? "ENTRAR AL DISCORD OFICIAL" : "JOIN OFFICIAL DISCORD"}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyInvite}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] border border-[rgba(237,239,245,0.2)] bg-[#05060A] px-4 py-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[var(--text)] transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-[var(--ai-star)]"
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" className="text-[#10B981]" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>
                  {copied ? (isSpanish ? "ENLACE COPIADO" : "LINK COPIED") : discord.serverLabel}
                </span>
              </button>
            </div>
          </div>

          {/* Right Workflow Rail */}
          <div className="divide-y divide-[rgba(237,239,245,0.1)] border-t border-[rgba(237,239,245,0.14)] bg-[#05060A]/85 lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="px-6 py-3.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {isSpanish ? "FLUJO DIRECTO // SIN FORMULARIOS" : "DIRECT FLOW // ZERO FORMS"}
            </div>
            {discord.workflowSteps.map((step) => (
              <div key={step.step} className="flex items-start gap-4 px-6 py-4">
                <span className="mt-0.5 font-mono text-[0.72rem] text-[#A5B4FC]">{step.step}</span>
                <div>
                  <p className="text-[0.94rem] font-medium text-[var(--text)]">{step.title}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-[var(--muted-strong)]">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ruled Discord Channels Directory */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
          <span>
            {isSpanish ? "DIRECTORIO DE CANALES DISPONIBLES" : "AVAILABLE CHANNELS DIRECTORY"}
          </span>
          <span>{isSpanish ? "RESPUESTA POR HILO EN DISCORD" : "THREAD REPLIES ON DISCORD"}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {discord.channels.map((channel) => (
            <a
              key={channel.name}
              href={discord.inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95 p-5 transition-colors hover:border-[rgba(255,244,224,0.34)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity group-hover:opacity-100"
                style={{ backgroundColor: channel.accent }}
              />
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em]">
                  <span style={{ color: channel.accent }}>{channel.tag}</span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ai-star)]"
                  />
                </div>
                <p className="mt-3 font-mono text-[1.02rem] font-semibold text-[var(--text)] group-hover:text-[var(--ai-star)]">
                  {channel.name}
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--muted-strong)]">
                  {channel.description}
                </p>
              </div>
              <p className="mt-4 border-t border-[rgba(237,239,245,0.08)] pt-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                {channel.sla}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
