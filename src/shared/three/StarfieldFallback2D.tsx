"use client";

import { useEffect, useRef } from "react";

interface StarfieldFallback2DProps {
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Lightweight 2D starfield for mobile / low-power devices (0 WebGL particles).
 * Falls back to pure static radial starlight when prefers-reduced-motion is enabled.
 */
export function StarfieldFallback2D({ active, reducedMotion }: StarfieldFallback2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion || !active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const stars = Array.from({ length: 110 }, (_, idx) => {
      const seed = (idx * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7 + 13) % 233280) / 233280;
      const r3 = ((seed * 17 + 29) % 233280) / 233280;
      return {
        x: r1,
        y: r2,
        size: 0.7 + r3 * 1.4,
        speed: 0.008 + r3 * 0.015,
        phase: r1 * Math.PI * 2,
        warm: idx % 9 === 0,
      };
    });

    let time = 0;
    let lastDraw = 0;

    const applySize = (width: number, height: number) => {
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    const renderFrame = (stepSec: number) => {
      if (canvas.width === 0 || canvas.height === 0) return;
      time += stepSec;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const px = ((s.x + time * s.speed * 0.06) % 1) * w;
        const py = s.y * h;
        const alpha = 0.35 + 0.45 * Math.sin(time * 1.3 + s.phase);
        const dim = s.size * dpr * 1.6;
        ctx.fillStyle = s.warm
          ? `rgba(255, 244, 224, ${alpha.toFixed(2)})`
          : `rgba(237, 239, 245, ${(alpha * 0.8).toFixed(2)})`;
        ctx.fillRect(px, py, dim, dim);
      }
    };

    let drawnOnce = false;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      applySize(entry.contentRect.width, entry.contentRect.height);
      if (!drawnOnce) {
        drawnOnce = true;
        renderFrame(0.016);
      }
    });
    ro.observe(canvas);

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (now - lastDraw < 100) return;
      lastDraw = now;
      renderFrame(0.1);
    };

    const startTimer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(draw);
    }, 550);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [active, reducedMotion]);

  if (reducedMotion || !active) {
    return (
      <div
        aria-hidden="true"
        className="h-full w-full"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 14% 22%, rgba(255,244,224,0.55), transparent), radial-gradient(1px 1px at 32% 64%, rgba(237,239,245,0.4), transparent), radial-gradient(1.5px 1.5px at 68% 18%, rgba(34,211,238,0.45), transparent), radial-gradient(1px 1px at 84% 48%, rgba(255,244,224,0.45), transparent), radial-gradient(1.5px 1.5px at 52% 78%, rgba(244,63,94,0.35), transparent)",
        }}
      />
    );
  }

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />;
}
