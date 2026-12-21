"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { LayoutTemplate, MousePointer2, Pause, Play, Sparkles, SpellCheck } from "lucide-react";
import type { AppWorkbenchDocsData } from "@/features/suite-apps/content/apps";
import { cn } from "@/shared/lib/utils";
import { WindowChrome } from "./WindowChrome";

/* ------------------------------------------------------------------ */
/* Timing helpers                                                      */
/* ------------------------------------------------------------------ */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeInOut = (v: number) => {
  const x = clamp01(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 1 while `t` is inside a short window around `at` (used for key presses and clicks). */
const pressed = (t: number, at: number, before = 90, after = 170) =>
  t >= at - before && t <= at + after;
/** Splits a suggestion into words, keeping each word's leading whitespace. */
const tokenize = (s: string) => s.match(/\s*\S+/g) ?? [];

function copilotTimeline(d: AppWorkbenchDocsData["copilot"]) {
  const CH = 46;
  const t0 = 450;
  const a1 = t0 + d.first.typed.length * CH;
  const g1 = a1 + 380;
  const k1 = g1 + 1500;
  const s2 = k1 + 700;
  const a2 = s2 + d.second.typed.length * CH;
  const g2 = a2 + 380;
  const tokens = tokenize(d.second.suggestion);
  const wordCount = Math.min(3, Math.max(0, tokens.length - 1));
  const w0 = g2 + 1150;
  const WG = 560;
  const k2 = w0 + Math.max(0, wordCount - 1) * WG + 760;
  const end = k2 + 2400;
  return { CH, t0, a1, g1, k1, s2, a2, g2, tokens, wordCount, w0, WG, k2, end };
}

function spellTimeline(d: AppWorkbenchDocsData["spell"]) {
  const CH = 30;
  const t0 = 350;
  const total = d.before.length + d.wrong.length + d.after.length;
  const typed = t0 + total * CH;
  const squiggle = typed + 350;
  const pointerIn = squiggle + 700;
  const pointerAt = pointerIn + 700;
  const rightClick = pointerAt + 180;
  const hover = rightClick + 950;
  const click = hover + 650;
  const end = click + 2500;
  return { CH, t0, typed, squiggle, pointerIn, pointerAt, rightClick, hover, click, end };
}

function templatesTimeline(count: number) {
  const cardsIn = 250;
  const stagger = 90;
  const highlight = cardsIn + count * stagger + 650;
  const click = highlight + 1000;
  const open = click + 260;
  const end = open + 2900;
  return { cardsIn, stagger, highlight, click, open, end };
}

/* ------------------------------------------------------------------ */
/* Environment hooks                                                   */
/* ------------------------------------------------------------------ */

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}
const getPageVisible = () => document.visibilityState !== "hidden";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

/** Drives a looping sequence of scenes with requestAnimationFrame. */
function useSceneClock(durations: number[], running: boolean) {
  const [state, setState] = useState({ scene: 0, elapsed: 0 });
  const stateRef = useRef(state);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      let { scene, elapsed } = stateRef.current;
      elapsed += dt;
      if (elapsed >= durations[scene]) {
        elapsed = 0;
        scene = (scene + 1) % durations.length;
      }
      stateRef.current = { scene, elapsed };
      setState(stateRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durations, running]);

  const jumpTo = (scene: number) => {
    stateRef.current = { scene, elapsed: 0 };
    setState(stateRef.current);
  };

  return { ...state, jumpTo };
}

/* ------------------------------------------------------------------ */
/* Small UI atoms                                                      */
/* ------------------------------------------------------------------ */

function Caret({ blink, t }: { blink: boolean; t: number }) {
  const visible = !blink || t % 1060 < 600;
  return (
    <span
      aria-hidden="true"
      className="ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#111827]"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}

function Keycap({
  children,
  isPressed,
  isActive,
}: {
  children: React.ReactNode;
  isPressed: boolean;
  isActive: boolean;
}) {
  return (
    <kbd
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border px-1.5 font-mono text-[0.68rem] leading-none transition-all duration-150",
        isPressed
          ? "translate-y-px border-[#22D3EE] bg-[#22D3EE] text-[#05060A] shadow-[0_0_0_3px_rgba(34,211,238,0.25)]"
          : isActive
            ? "border-[#22D3EE]/70 bg-[#121722] text-[#EDEFF5] shadow-[0_2px_0_rgba(34,211,238,0.35)]"
            : "border-[rgba(237,239,245,0.16)] bg-[#10131B] text-(--muted-strong) shadow-[0_2px_0_rgba(0,0,0,0.6)]"
      )}
    >
      {children}
    </kbd>
  );
}

function KeyHint({
  keys,
  label,
  isPressed,
  isActive,
}: {
  keys: string[];
  label: string;
  isPressed: boolean;
  isActive: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 transition-opacity duration-200",
        isActive || isPressed ? "opacity-100" : "opacity-55"
      )}
    >
      {keys.map((k, i) => (
        <span key={k} className="inline-flex items-center gap-1">
          {i > 0 && <span className="font-mono text-[0.65rem] text-(--muted)">+</span>}
          <Keycap isPressed={isPressed} isActive={isActive}>
            {k}
          </Keycap>
        </span>
      ))}
      <span className="font-mono text-[0.66rem] text-(--muted-strong)">{label}</span>
    </span>
  );
}

/** Mouse pointer drawn over the page. */
function Pointer({
  x,
  y,
  opacity,
  clicking,
}: {
  x: number;
  y: number;
  opacity: number;
  clicking: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-20"
      style={{ transform: `translate(${x}px, ${y}px)`, opacity }}
    >
      {clicking && (
        <span className="absolute -top-2.5 -left-2.5 h-5 w-5 animate-ping rounded-full bg-[#2563EB]/35" />
      )}
      <MousePointer2
        size={20}
        className="fill-[#0B0D12] text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
        strokeWidth={1.5}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scene 1 · Copilot-style inline suggestions                          */
/* ------------------------------------------------------------------ */

function CopilotScene({ d, t }: { d: AppWorkbenchDocsData["copilot"]; t: number }) {
  const tl = useMemo(() => copilotTimeline(d), [d]);

  const typed1 = d.first.typed.slice(0, Math.max(0, Math.floor((t - tl.t0) / tl.CH)));
  const ghost1Visible = t >= tl.g1 && t < tl.k1;
  const accepted1 = t >= tl.k1;
  const flash1 = accepted1 ? 1 - clamp01((t - tl.k1) / 900) : 0;

  const showP2 = t >= tl.s2;
  const typed2 = d.second.typed.slice(0, Math.max(0, Math.floor((t - tl.s2) / tl.CH)));
  const ghost2Active = t >= tl.g2 && t < tl.k2;
  const accepted2 = t >= tl.k2;
  let wordsTaken = 0;
  for (let i = 0; i < tl.wordCount; i++) if (t >= tl.w0 + i * tl.WG) wordsTaken = i + 1;
  const takenText = tl.tokens.slice(0, wordsTaken).join("");
  const ghostRest = tl.tokens.slice(wordsTaken).join("");
  const flash2 = accepted2 ? 1 - clamp01((t - tl.k2) / 900) : 0;

  const typing1 = t >= tl.t0 && t < tl.a1;
  const typing2 = t >= tl.s2 && t < tl.a2;

  const ghostStyle = (appearAt: number): React.CSSProperties => ({
    color: "rgba(120,128,145,0.9)",
    opacity: easeOut((t - appearAt) / 260),
  });

  return (
    <div className="font-sans text-[14px] leading-7 text-[#1F2937] sm:text-[15px]">
      <p>
        {accepted1 ? (
          <>
            {d.first.typed}
            <span
              className="rounded-[2px]"
              style={{ backgroundColor: `rgba(37,99,235,${0.16 * flash1})` }}
            >
              {d.first.suggestion}
            </span>
            {!showP2 && <Caret blink t={t} />}
          </>
        ) : (
          <>
            {typed1}
            {t >= tl.t0 - 200 && <Caret blink={!typing1} t={t} />}
            {ghost1Visible && <span style={ghostStyle(tl.g1)}>{d.first.suggestion}</span>}
          </>
        )}
      </p>

      {showP2 && (
        <p className="mt-3">
          {accepted2 ? (
            <>
              {d.second.typed}
              {takenText}
              <span
                className="rounded-[2px]"
                style={{ backgroundColor: `rgba(37,99,235,${0.16 * flash2})` }}
              >
                {ghostRest}
              </span>
              <Caret blink t={t} />
            </>
          ) : (
            <>
              {typed2}
              {takenText && (
                <span className="rounded-[2px] bg-[rgba(37,99,235,0.1)]">{takenText}</span>
              )}
              <Caret blink={!typing2} t={t} />
              {ghost2Active && <span style={ghostStyle(tl.g2)}>{ghostRest}</span>}
            </>
          )}
        </p>
      )}
    </div>
  );
}

function CopilotKeys({ d, t }: { d: AppWorkbenchDocsData["copilot"]; t: number }) {
  const tl = useMemo(() => copilotTimeline(d), [d]);
  const wordPressed = Array.from({ length: tl.wordCount }).some((_, i) =>
    pressed(t, tl.w0 + i * tl.WG)
  );
  const lastWordAt = tl.w0 + Math.max(0, tl.wordCount - 1) * tl.WG;
  const tabActive =
    (t >= tl.g1 + 300 && t < tl.k1) || (t > lastWordAt + 200 && t < tl.k2 && t >= tl.g2);
  const wordActive = t >= tl.g2 + 300 && t <= lastWordAt + 200;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <KeyHint
        keys={["Tab"]}
        label={d.keys.accept}
        isPressed={pressed(t, tl.k1) || pressed(t, tl.k2)}
        isActive={tabActive}
      />
      <KeyHint
        keys={["Ctrl", "→"]}
        label={d.keys.word}
        isPressed={wordPressed}
        isActive={wordActive}
      />
      <KeyHint keys={["Esc"]} label={d.keys.dismiss} isPressed={false} isActive={false} />
    </div>
  );
}

function copilotStatus(d: AppWorkbenchDocsData, t: number) {
  const tl = copilotTimeline(d.copilot);
  const s = d.ui.status;
  if (t < tl.g1) return s.typing;
  if (t < tl.k1) return s.suggestion;
  if (t < tl.s2) return s.accepted;
  if (t < tl.g2) return s.typing;
  if (t < tl.k2) return s.suggestion;
  return s.accepted;
}

/* ------------------------------------------------------------------ */
/* Scene 2 · Spelling fix from the context menu                         */
/* ------------------------------------------------------------------ */

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  pageW: number;
  pageH: number;
}

const MENU_W = 232;
const MENU_H = 160;

function SpellScene({
  d,
  context,
  t,
}: {
  d: AppWorkbenchDocsData["spell"];
  context: string[];
  t: number;
}) {
  const tl = useMemo(() => spellTimeline(d), [d]);
  const pageRef = useRef<HTMLDivElement>(null);
  const [wordEl, setWordEl] = useState<HTMLSpanElement | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);

  // Measure the misspelled word relative to the scene box (async, via ResizeObserver).
  useEffect(() => {
    const page = pageRef.current;
    if (!page || !wordEl || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const p = page.getBoundingClientRect();
      const w = wordEl.getBoundingClientRect();
      setRect({
        x: w.left - p.left,
        y: w.top - p.top,
        w: w.width,
        h: w.height,
        pageW: p.width,
        pageH: p.height,
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(page);
    ro.observe(wordEl);
    return () => ro.disconnect();
  }, [wordEl]);

  const n = Math.max(0, Math.floor((t - tl.t0) / tl.CH));
  const b = d.before.slice(0, n);
  const w = d.wrong.slice(0, Math.max(0, n - d.before.length));
  const a = d.after.slice(0, Math.max(0, n - d.before.length - d.wrong.length));
  const typing = t >= tl.t0 && t < tl.typed;
  const fixed = t >= tl.click;
  const squiggle = fixed ? 0 : easeOut((t - tl.squiggle) / 450);
  const flash = fixed ? 1 - clamp01((t - tl.click) / 1000) : 0;

  // Menu geometry (clamped inside the scene box, flipped above the word if needed).
  let menuLeft = 0;
  let menuTop = 0;
  if (rect) {
    menuLeft = Math.min(Math.max(rect.x + rect.w * 0.4, 8), rect.pageW - MENU_W - 8);
    menuTop = rect.y + rect.h + 6;
    if (menuTop + MENU_H > rect.pageH + 28) menuTop = Math.max(4, rect.y - MENU_H - 6);
  }
  const menuOpen = t >= tl.rightClick && t < tl.click + 160;
  const menuOpacity =
    t < tl.click ? easeOut((t - tl.rightClick) / 180) : 1 - clamp01((t - tl.click) / 160);
  const hoverFix = t >= tl.hover;

  // Pointer path: off to the side → word → first suggestion in the menu.
  let px = 0;
  let py = 0;
  let pOpacity = 0;
  if (rect) {
    const wordX = rect.x + rect.w * 0.45;
    const wordY = rect.y + rect.h * 0.62;
    const startX = Math.min(rect.pageW - 24, wordX + 110);
    const startY = Math.min(rect.pageH - 24, wordY + 70);
    const itemX = menuLeft + 150;
    const itemY = menuTop + 50;
    if (t < tl.rightClick + 250) {
      const k = easeInOut((t - tl.pointerIn) / (tl.pointerAt - tl.pointerIn));
      px = lerp(startX, wordX, k);
      py = lerp(startY, wordY, k);
    } else {
      const k = easeInOut((t - (tl.rightClick + 250)) / (tl.hover - tl.rightClick - 250));
      px = lerp(wordX, itemX, k);
      py = lerp(wordY, itemY, k);
    }
    pOpacity =
      t < tl.click + 300
        ? easeOut((t - tl.pointerIn) / 200)
        : 1 - clamp01((t - tl.click - 300) / 300);
  }

  return (
    <div
      ref={pageRef}
      className="relative h-full font-sans text-[14px] leading-7 text-[#1F2937] sm:text-[15px]"
    >
      {context.map((line) => (
        <p key={line} className="mb-3 hidden sm:block">
          {line}
        </p>
      ))}
      <p>
        {b}
        <span ref={setWordEl} className="relative inline-block">
          <span
            className="rounded-[2px]"
            style={{ backgroundColor: `rgba(37,99,235,${0.18 * flash})` }}
          >
            {fixed ? d.fix : w}
          </span>
          {!fixed && w.length === d.wrong.length && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 text-transparent underline decoration-[#DC2626] decoration-wavy decoration-[1.5px] underline-offset-[5px]"
              style={{ clipPath: `inset(0 ${(1 - squiggle) * 100}% 0 0)` }}
            >
              {d.wrong}
            </span>
          )}
        </span>
        {a}
        {(typing || fixed || t < tl.t0) && <Caret blink={!typing} t={t} />}
      </p>

      {rect && menuOpen && (
        <div
          aria-hidden="true"
          className="absolute z-10 overflow-hidden border border-[#2A3040] bg-[#121620] text-[#EDEFF5] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)]"
          style={{
            left: menuLeft,
            top: menuTop,
            width: MENU_W,
            opacity: menuOpacity,
            transform: `scale(${lerp(0.96, 1, menuOpacity)})`,
            transformOrigin: "top left",
          }}
        >
          <div className="space-y-1.5 border-b border-[#232838] bg-[#0B0E14] p-2.5">
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F87171]">
              {d.menuHeader}
            </div>
            <div
              className={cn(
                "flex items-center gap-2 rounded-[2px] border px-2.5 py-1.5 text-xs transition-colors duration-150",
                hoverFix
                  ? "border-[#22D3EE]/60 bg-[#22D3EE]/20"
                  : "border-[#22D3EE]/25 bg-[#22D3EE]/8",
                pressed(t, tl.click) && "brightness-125"
              )}
            >
              <span className="text-[#F87171] line-through opacity-85">{d.wrong}</span>
              <span className="text-[#8B93A7]">→</span>
              <strong className="font-semibold text-[#22D3EE]">{d.fix}</strong>
            </div>
            <div className="px-2.5 py-1 text-xs text-[#C3C8D4]">{d.alternative}</div>
            <div className="flex flex-col items-start gap-1 pt-0.5 font-mono text-[9px] uppercase tracking-[0.06em] whitespace-nowrap">
              <span className="text-[#22D3EE]">{d.addToDictionary}</span>
              <span className="text-[#8B93A7]">{d.ignore}</span>
            </div>
          </div>
        </div>
      )}

      {rect && pOpacity > 0 && (
        <Pointer
          x={px}
          y={py}
          opacity={pOpacity}
          clicking={pressed(t, tl.rightClick, 0, 260) || pressed(t, tl.click, 0, 260)}
        />
      )}
    </div>
  );
}

function spellStatus(d: AppWorkbenchDocsData, t: number) {
  const tl = spellTimeline(d.spell);
  const s = d.ui.status;
  if (t < tl.squiggle) return s.typing;
  if (t < tl.rightClick) return s.checking;
  if (t < tl.click) return s.correcting;
  return s.fixed;
}

/* ------------------------------------------------------------------ */
/* Scene 3 · Template gallery                                          */
/* ------------------------------------------------------------------ */

function TemplateThumb({ accent }: { accent: string }) {
  return (
    <div className="aspect-[2/1] w-full overflow-hidden rounded-[2px] bg-white p-2">
      <div className="h-[30%] w-full rounded-[1px]" style={{ backgroundColor: accent }} />
      <div className="mt-2 space-y-1">
        <div className="h-1 w-3/4 rounded-full bg-[#CBD2DC]" />
        <div className="h-1 w-full rounded-full bg-[#E3E7ED]" />
        <div className="h-1 w-5/6 rounded-full bg-[#E3E7ED]" />
        <div className="h-1 w-2/3 rounded-full bg-[#E3E7ED]" />
      </div>
    </div>
  );
}

function TemplatesScene({ d, t }: { d: AppWorkbenchDocsData["templates"]; t: number }) {
  const tl = useMemo(() => templatesTimeline(d.items.length), [d.items.length]);
  const open = easeOut((t - tl.open) / 520);
  const galleryOut = clamp01((t - tl.click) / 300);
  const highlight = easeOut((t - tl.highlight) / 300);

  return (
    <div className="relative h-full">
      {/* Gallery */}
      {galleryOut < 1 && (
        <div
          className="absolute inset-x-0 top-0 mx-auto max-w-130"
          style={{ opacity: 1 - galleryOut, transform: `scale(${1 - 0.03 * galleryOut})` }}
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#EDEFF5]">
              {d.galleryTitle}
            </span>
            <span className="rounded-[3px] border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#22D3EE]">
              {d.countLabel}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {d.items.map((item, i) => {
              const k = easeOut((t - tl.cardsIn - i * tl.stagger) / 420);
              const isPick = i === d.pickIndex;
              const ring = isPick ? highlight : 0;
              return (
                <div
                  key={item.title}
                  className={cn(
                    "relative border bg-[#10141D] p-2 transition-colors",
                    i >= 4 && "hidden sm:block"
                  )}
                  style={{
                    opacity: k,
                    transform: `translateY(${(1 - k) * 10}px) scale(${isPick && pressed(t, tl.click, 60, 160) ? 0.97 : 1})`,
                    borderColor:
                      ring > 0 ? `rgba(34,211,238,${0.25 + 0.65 * ring})` : "rgba(237,239,245,0.1)",
                    boxShadow: ring > 0 ? `0 0 0 ${3 * ring}px rgba(34,211,238,0.18)` : undefined,
                  }}
                >
                  <TemplateThumb accent={item.accent} />
                  <p className="mt-2 truncate text-[0.72rem] font-medium text-[#EDEFF5]">
                    {item.title}
                  </p>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-(--muted)">
                    {item.category}
                  </p>
                  {isPick && ring > 0 && (
                    <span
                      className="absolute top-3.5 right-3.5 rounded-[2px] bg-[#22D3EE] px-1.5 py-0.5 font-mono text-[0.58rem] font-semibold uppercase text-[#05060A]"
                      style={{ opacity: ring }}
                    >
                      {d.useLabel}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Opened template */}
      {open > 0 && (
        <div
          className="absolute inset-x-0 top-0 mx-auto h-full max-w-160 overflow-hidden bg-white px-5 py-5 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] sm:px-8 sm:py-7"
          style={{
            opacity: open,
            transform: `translateY(${(1 - open) * 14}px) scale(${lerp(0.95, 1, open)})`,
          }}
        >
          <div className="px-4 py-4 sm:px-5" style={{ backgroundColor: d.preview.bannerHex }}>
            <p
              className="font-mono text-[0.62rem] tracking-[0.14em]"
              style={{ color: d.preview.kickerHex }}
            >
              {d.preview.kicker}
            </p>
            <p className="mt-1 text-lg font-bold text-white sm:text-xl">{d.preview.title}</p>
            <p className="mt-0.5 text-[0.72rem] text-white/80">{d.preview.subtitle}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {d.preview.sections.map((s, i) => {
              const k = easeOut((t - tl.open - 260 - i * 110) / 380);
              return (
                <div key={s} style={{ opacity: k, transform: `translateY(${(1 - k) * 6}px)` }}>
                  <p className="text-[0.78rem] font-semibold text-[#0F172A]">
                    {i + 1}. {s}
                  </p>
                  <div className="mt-1.5 space-y-1">
                    <div className="h-1 w-full rounded-full bg-[#E3E7ED]" />
                    <div className="h-1 w-11/12 rounded-full bg-[#E3E7ED]" />
                    <div className="h-1 w-3/5 rounded-full bg-[#E3E7ED]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function templatesStatus(d: AppWorkbenchDocsData, t: number) {
  const tl = templatesTimeline(d.templates.items.length);
  return t < tl.open ? d.ui.status.gallery : d.ui.status.opened;
}

/* ------------------------------------------------------------------ */
/* Instrument                                                          */
/* ------------------------------------------------------------------ */

const SCENE_ICONS = [Sparkles, SpellCheck, LayoutTemplate] as const;

export function DocsInstrument({ workbench: d }: { workbench: AppWorkbenchDocsData }) {
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const pageVisible = useSyncExternalStore(subscribeVisibility, getPageVisible, () => true);
  const [rootRef, inView] = useInView<HTMLDivElement>();
  const [playing, setPlaying] = useState(true);

  const scenes = useMemo(
    () => [
      { id: "copilot", copy: d.copilot, duration: copilotTimeline(d.copilot).end },
      { id: "spell", copy: d.spell, duration: spellTimeline(d.spell).end },
      {
        id: "templates",
        copy: d.templates,
        duration: templatesTimeline(d.templates.items.length).end,
      },
    ],
    [d]
  );
  const durations = useMemo(() => scenes.map((s) => s.duration), [scenes]);
  const running = playing && inView && pageVisible && !reducedMotion;
  const clock = useSceneClock(durations, running);

  // With reduced motion, show each scene's finished state instead of animating it.
  const scene = scenes[clock.scene];
  const t = reducedMotion ? scene.duration - 1 : clock.elapsed;
  const context = [
    d.copilot.first.typed + d.copilot.first.suggestion,
    d.copilot.second.typed + d.copilot.second.suggestion,
  ];

  const status =
    scene.id === "copilot"
      ? copilotStatus(d, t)
      : scene.id === "spell"
        ? spellStatus(d, t)
        : templatesStatus(d, t);

  const srDescription =
    scene.id === "copilot"
      ? `${d.copilot.caption} ${d.copilot.first.typed}${d.copilot.first.suggestion}`
      : scene.id === "spell"
        ? `${d.spell.caption} ${d.spell.wrong} → ${d.spell.fix}`
        : `${d.templates.caption} ${d.templates.items.map((i) => i.title).join(", ")}`;

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]"
    >
      <WindowChrome
        title={d.fileName}
        badge={d.badge}
        badgeTone="docs"
        app="docs"
        rightControls={
          !reducedMotion && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={!playing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.14)] bg-[#0E1118] px-2.5 py-1 font-mono text-[0.68rem] text-(--muted-strong) transition-colors hover:border-[rgba(237,239,245,0.3)] hover:text-(--text)"
            >
              {playing ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              <span>{playing ? d.ui.pause : d.ui.play}</span>
            </button>
          )
        }
      />

      <div className="grid lg:grid-cols-[248px_1fr]">
        {/* Scene rail */}
        <div
          role="tablist"
          aria-label={d.ui.tablistLabel}
          className="grid grid-cols-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] lg:flex lg:flex-col lg:border-r lg:border-b-0 lg:p-3"
        >
          {scenes.map((s, i) => {
            const Icon = SCENE_ICONS[i];
            const isActive = i === clock.scene;
            const progress = isActive
              ? reducedMotion
                ? 1
                : clamp01(clock.elapsed / s.duration)
              : 0;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`docs-demo-tab-${s.id}`}
                aria-selected={isActive}
                aria-controls="docs-demo-panel"
                onClick={() => clock.jumpTo(i)}
                className={cn(
                  "group relative cursor-pointer px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#22D3EE] lg:rounded-[3px] lg:px-3.5 lg:py-3.5",
                  isActive ? "bg-white/4" : "hover:bg-white/2"
                )}
              >
                <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2">
                  <Icon
                    size={14}
                    aria-hidden="true"
                    className={cn("shrink-0", isActive ? "text-[#22D3EE]" : "text-(--muted)")}
                  />
                  <span
                    className={cn(
                      "text-[0.78rem] leading-snug font-medium sm:text-[0.82rem]",
                      isActive ? "text-(--text)" : "text-(--muted-strong)"
                    )}
                  >
                    {s.copy.label}
                  </span>
                </span>
                <span className="mt-1.5 hidden text-[0.74rem] leading-snug text-(--muted) lg:block">
                  {s.copy.summary}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 h-[2px] overflow-hidden bg-white/6 lg:static lg:mt-3 lg:block"
                >
                  <span
                    className="block h-full bg-[#22D3EE]"
                    style={{ width: `${progress * 100}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage */}
        <div
          id="docs-demo-panel"
          role="tabpanel"
          aria-labelledby={`docs-demo-tab-${scene.id}`}
          className="flex min-w-0 flex-col bg-[#080A0F] p-4 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 pb-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#22D3EE]">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE] motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>{status}</span>
            </span>
            <span className="font-mono text-[0.64rem] text-(--muted)">
              0{clock.scene + 1} / 0{scenes.length}
            </span>
          </div>

          <p className="sr-only">{srDescription}</p>

          <div
            aria-hidden="true"
            className="relative h-[320px] overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.08)] bg-[#0E1118] px-3 pt-4 sm:h-[360px] sm:px-8 sm:pt-6"
          >
            {scene.id === "templates" ? (
              <TemplatesScene key="templates" d={d.templates} t={t} />
            ) : (
              <div className="mx-auto h-full max-w-160 bg-white px-5 py-5 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] sm:px-9 sm:py-8">
                {scene.id === "copilot" ? (
                  <CopilotScene key="copilot" d={d.copilot} t={t} />
                ) : (
                  <SpellScene key="spell" d={d.spell} context={context} t={t} />
                )}
              </div>
            )}
          </div>

          {/* All captions share one grid cell so the card keeps the same height in every scene. */}
          <div className="mt-4 grid">
            {scenes.map((s, i) => {
              const isActive = i === clock.scene;
              return (
                <div
                  key={s.id}
                  aria-hidden={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col gap-3 transition-opacity duration-300",
                    isActive ? "opacity-100" : "invisible opacity-0"
                  )}
                >
                  <div className="min-w-0">
                    <p className="font-serif text-[1.15rem] leading-snug text-(--text) sm:text-[1.3rem]">
                      {s.copy.caption}
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-(--muted-strong)">
                      {s.copy.footnote}
                    </p>
                  </div>
                  {s.id === "copilot" && <CopilotKeys d={d.copilot} t={isActive ? t : 0} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
