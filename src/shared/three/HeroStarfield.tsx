"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { detectQualityTier, type QualityTier } from "@/shared/lib/quality-tier";
import { StarfieldFallback2D } from "./StarfieldFallback2D";

const LazyStarfieldCanvas = dynamic(() => import("./StarfieldCanvas"), {
  ssr: false,
  loading: () => null,
});

interface HeroStarfieldProps {
  weaving: boolean;
  onTierResolved?: (tier: QualityTier, reducedMotion: boolean) => void;
}

/**
 * Post-FCP lazy starfield controller:
 * - Waits for first paint before resolving quality tier & loading WebGL chunk.
 * - Pauses rendering when hero scrolls offscreen or tab becomes hidden.
 */
export function HeroStarfield({ weaving, onTierResolved }: HeroStarfieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<QualityTier>("low");
  const [hydratedAfterPaint, setHydratedAfterPaint] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let activated = false;

    const syncBaseline = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) {
        setReducedMotion(true);
        setTier("low");
        onTierResolved?.("low", true);
      } else if (window.matchMedia("(max-width: 767px)").matches) {
        setTier("low");
      }
    });

    const idleCanvasTimer = window.setTimeout(() => {
      if (cancelled) return;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!isReduced) {
        setHydratedAfterPaint(true);
      }
    }, 1500);

    const activateWebGL = async () => {
      if (activated || cancelled) return;
      activated = true;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const detected = await detectQualityTier();
      if (cancelled) return;
      setReducedMotion(isReduced);
      setTier(detected);
      setHydratedAfterPaint(true);
      onTierResolved?.(detected, isReduced);
    };

    const onFirstIntent = () => {
      void activateWebGL();
    };

    window.addEventListener("pointermove", onFirstIntent, { once: true, passive: true });
    window.addEventListener("pointerdown", onFirstIntent, { once: true, passive: true });
    window.addEventListener("focusin", onFirstIntent, { once: true, passive: true });
    window.addEventListener("scroll", onFirstIntent, { once: true, passive: true });
    window.addEventListener("keydown", onFirstIntent, { once: true });
    window.addEventListener("touchstart", onFirstIntent, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(syncBaseline);
      window.clearTimeout(idleCanvasTimer);
      window.removeEventListener("pointermove", onFirstIntent);
      window.removeEventListener("pointerdown", onFirstIntent);
      window.removeEventListener("focusin", onFirstIntent);
      window.removeEventListener("scroll", onFirstIntent);
      window.removeEventListener("keydown", onFirstIntent);
      window.removeEventListener("touchstart", onFirstIntent);
    };
  }, [onTierResolved]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );

    observer.observe(el);

    const onVisibility = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const active = inViewport && tabVisible;
  const shouldRenderWebGL = hydratedAfterPaint && !reducedMotion && tier !== "low";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[var(--z-starfield)] overflow-hidden"
    >
      {/* Volumetric cosmic horizon glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 44% at 50% 22%, rgba(255, 244, 224, 0.11), transparent 72%), radial-gradient(ellipse 42% 38% at 18% 58%, rgba(47, 107, 255, 0.13), transparent 72%), radial-gradient(ellipse 40% 36% at 82% 54%, rgba(124, 58, 237, 0.12), transparent 72%)",
        }}
      />

      {shouldRenderWebGL ? (
        <LazyStarfieldCanvas tier={tier} active={active} weaving={weaving} />
      ) : (
        <StarfieldFallback2D active={active && hydratedAfterPaint} reducedMotion={reducedMotion} />
      )}

      {/* Soft bottom fade into page void */}
      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg))",
        }}
      />
    </div>
  );
}
