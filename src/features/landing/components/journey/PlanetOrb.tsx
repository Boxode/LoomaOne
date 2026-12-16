"use client";

import { useEffect, useId, useImperativeHandle, useRef, type Ref } from "react";
import type { AppKey } from "@/features/landing/content";
import { LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

export interface PlanetOrbHandle {
  /** Updates the orbital core phase (in radians) directly via DOM refs with zero React re-renders. */
  setOrbitAngle: (thetaRad: number) => void;
}

interface PlanetOrbProps {
  app: AppKey;
  size?: "sm" | "lg";
  className?: string;
  orbitRef?: Ref<PlanetOrbHandle | null>;
}

interface OrbitalTheme {
  coreGradient: string;
  sphereShadow: string;
  ringColor: string;
  ringHighlight: string;
  ambientGlow: string;
  tickColor: string;
  pulseBorder: string;
}

const ORBITAL_THEMES: Record<AppKey, OrbitalTheme> = {
  docs: {
    coreGradient:
      "radial-gradient(circle at 32% 28%, #E0F2FE 0%, #38BDF8 26%, #0284C7 60%, #071426 100%)",
    sphereShadow:
      "0 0 60px -6px rgba(56, 189, 248, 0.55), inset -12px -14px 26px rgba(4, 6, 12, 0.85)",
    ringColor: "#38BDF8",
    ringHighlight: "#BAE6FD",
    ambientGlow: "rgba(56, 189, 248, 0.42)",
    tickColor: "rgba(56, 189, 248, 0.48)",
    pulseBorder: "rgba(56, 189, 248, 0.72)",
  },
  sheets: {
    coreGradient:
      "radial-gradient(circle at 32% 28%, #D1FAE5 0%, #34D399 26%, #059669 60%, #041D16 100%)",
    sphereShadow:
      "0 0 60px -6px rgba(16, 185, 129, 0.52), inset -12px -14px 26px rgba(4, 6, 12, 0.85)",
    ringColor: "#10B981",
    ringHighlight: "#A7F3D0",
    ambientGlow: "rgba(16, 185, 129, 0.4)",
    tickColor: "rgba(16, 185, 129, 0.48)",
    pulseBorder: "rgba(16, 185, 129, 0.72)",
  },
  slides: {
    coreGradient:
      "radial-gradient(circle at 32% 28%, #FFEDD5 0%, #FB923C 26%, #EA580C 60%, #240D04 100%)",
    sphereShadow:
      "0 0 60px -6px rgba(249, 115, 22, 0.54), inset -12px -14px 26px rgba(4, 6, 12, 0.85)",
    ringColor: "#F97316",
    ringHighlight: "#FED7AA",
    ambientGlow: "rgba(249, 115, 22, 0.42)",
    tickColor: "rgba(249, 115, 22, 0.48)",
    pulseBorder: "rgba(249, 115, 22, 0.72)",
  },
};

const CX = 160;
const CY = 160;
const OUTER_RX = 134;
const OUTER_RY = 58;
const TRAIL_SPAN_RAD = 0.78;
export const ORBIT_INITIAL_THETA = 0.45;

function buildTrailArc(theta: number): string {
  const startTheta = theta - TRAIL_SPAN_RAD;
  const x1 = (CX + OUTER_RX * Math.cos(startTheta)).toFixed(2);
  const y1 = (CY + OUTER_RY * Math.sin(startTheta)).toFixed(2);
  const x2 = (CX + OUTER_RX * Math.cos(theta)).toFixed(2);
  const y2 = (CY + OUTER_RY * Math.sin(theta)).toFixed(2);
  return `M ${x1} ${y1} A ${OUTER_RX} ${OUTER_RY} 0 0 1 ${x2} ${y2}`;
}

/**
 * Scroll-driven Orbital Core modeled on the 5-layer split-Z architecture:
 * 1. Static radar reticle + 4 cardinal ticks
 * 2. Ambient glow + layer-switch pulse ring
 * 3. Back-half tilted ellipses + counter-flowing dashed rings + rear satellite/trail (z-0)
 * 4. Stationary specular sphere with active app emblem centered inside (z-10)
 * 5. Front-half tilted ellipses + counter-flowing dashed rings + foreground satellite/trail (z-20)
 *
 * Driven strictly by scroll progress via `orbitRef.current.setOrbitAngle(theta)` with zero auto-spin.
 */
export function PlanetOrb({ app, size = "lg", className, orbitRef }: PlanetOrbProps) {
  const rawId = useId().replace(/:/g, "");
  const theme = ORBITAL_THEMES[app];
  const isLarge = size === "lg";

  const backTiltRef = useRef<SVGGElement>(null);
  const frontTiltRef = useRef<SVGGElement>(null);

  const backOuterDashRef = useRef<SVGPathElement>(null);
  const frontOuterDashRef = useRef<SVGPathElement>(null);
  const backInnerDashRef = useRef<SVGPathElement>(null);
  const frontInnerDashRef = useRef<SVGPathElement>(null);

  const backSatGroupRef = useRef<SVGGElement>(null);
  const frontSatGroupRef = useRef<SVGGElement>(null);
  const backTrailRef = useRef<SVGPathElement>(null);
  const backHaloRef = useRef<SVGCircleElement>(null);
  const backCoreRef = useRef<SVGCircleElement>(null);
  const frontTrailRef = useRef<SVGPathElement>(null);
  const frontHaloRef = useRef<SVGCircleElement>(null);
  const frontCoreRef = useRef<SVGCircleElement>(null);

  const pulseRingRef = useRef<HTMLSpanElement>(null);
  const prevAppRef = useRef<AppKey>(app);

  // Trigger a crisp circular pulse wave when switching between Docs, Sheets, and Slides
  useEffect(() => {
    if (prevAppRef.current === app) return;
    prevAppRef.current = app;

    const ring = pulseRingRef.current;
    if (ring) {
      ring.classList.remove("animate-planet-ignite");
      void ring.offsetWidth;
      ring.classList.add("animate-planet-ignite");
    }
  }, [app]);

  useImperativeHandle(
    orbitRef,
    () => ({
      setOrbitAngle(thetaRad: number) {
        const cosT = Math.cos(thetaRad);
        const sinT = Math.sin(thetaRad);
        const sx = (CX + OUTER_RX * cosT).toFixed(2);
        const sy = (CY + OUTER_RY * sinT).toFixed(2);
        const trailD = buildTrailArc(thetaRad);

        // Gentle orbital plane precession (-16° base ±3° at half orbital frequency)
        const tiltDeg = (-16 + 3 * Math.sin(0.5 * thetaRad)).toFixed(2);
        const tiltAttr = `rotate(${tiltDeg} ${CX} ${CY})`;

        backTiltRef.current?.setAttribute("transform", tiltAttr);
        frontTiltRef.current?.setAttribute("transform", tiltAttr);

        // Counter-flowing dashed rings: outer streams clockwise, inner streams counter-clockwise
        const outerOffset = (-(46 * thetaRad)).toFixed(2);
        const innerOffset = (32 * thetaRad).toFixed(2);

        backOuterDashRef.current?.setAttribute("stroke-dashoffset", outerOffset);
        frontOuterDashRef.current?.setAttribute("stroke-dashoffset", outerOffset);
        backInnerDashRef.current?.setAttribute("stroke-dashoffset", innerOffset);
        frontInnerDashRef.current?.setAttribute("stroke-dashoffset", innerOffset);

        // Split-Z occlusion swap: front owns lower arc (sin >= 0), back owns upper arc (sin < 0)
        const isFront = sinT >= 0;
        if (frontSatGroupRef.current && backSatGroupRef.current) {
          frontSatGroupRef.current.style.opacity = isFront ? "1" : "0";
          backSatGroupRef.current.style.opacity = isFront ? "0" : "1";
        }

        backTrailRef.current?.setAttribute("d", trailD);
        frontTrailRef.current?.setAttribute("d", trailD);

        [
          backHaloRef.current,
          backCoreRef.current,
          frontHaloRef.current,
          frontCoreRef.current,
        ].forEach((node) => {
          if (!node) return;
          node.setAttribute("cx", sx);
          node.setAttribute("cy", sy);
        });
      },
    }),
    []
  );

  const initX = (CX + OUTER_RX * Math.cos(ORBIT_INITIAL_THETA)).toFixed(2);
  const initY = (CY + OUTER_RY * Math.sin(ORBIT_INITIAL_THETA)).toFixed(2);
  const initTrailD = buildTrailArc(ORBIT_INITIAL_THETA);
  const initTiltDeg = (-16 + 3 * Math.sin(0.5 * ORBIT_INITIAL_THETA)).toFixed(2);
  const initOuterOffset = (-(46 * ORBIT_INITIAL_THETA)).toFixed(2);
  const initInnerOffset = (32 * ORBIT_INITIAL_THETA).toFixed(2);

  const glowBackId = `coreRingGlowBack-${rawId}`;
  const glowFrontId = `coreRingGlowFront-${rawId}`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-square shrink-0 items-center justify-center select-none",
        isLarge ? "h-48 w-48 sm:h-56 sm:w-56" : "h-24 w-24",
        className
      )}
    >
      {/* 1. Static Radar Reticle + 4 Cardinal Ticks */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="160"
          cy="160"
          r="148"
          stroke="rgba(237, 241, 247, 0.14)"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
        <circle cx="160" cy="160" r="108" stroke="rgba(237, 241, 247, 0.06)" strokeWidth="1" />
        <g stroke={theme.tickColor} strokeWidth="1.25" className="transition-[stroke] duration-700">
          <line x1="160" y1="8" x2="160" y2="18" />
          <line x1="160" y1="302" x2="160" y2="312" />
          <line x1="8" y1="160" x2="18" y2="160" />
          <line x1="302" y1="160" x2="312" y2="160" />
        </g>
      </svg>

      {/* 2. Layer-Switch Pulse Ring + Soft Ambient Glow */}
      <span
        ref={pulseRingRef}
        className={cn(
          "pointer-events-none absolute rounded-full border-2 opacity-0 transition-[border-color] duration-700",
          isLarge ? "h-24 w-24 sm:h-28 sm:w-28" : "h-12 w-12"
        )}
        style={{ borderColor: theme.pulseBorder }}
      />
      <div
        className={cn(
          "pointer-events-none absolute rounded-full opacity-[0.26] blur-2xl transition-[background] duration-700",
          isLarge ? "h-40 w-40 sm:h-48 sm:w-48" : "h-20 w-20"
        )}
        style={{ background: theme.ambientGlow }}
      />

      {/* 3. Back-Half Orbit SVG (z-0, occluded behind the planet sphere) */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      >
        <defs>
          <filter id={glowBackId} x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g ref={backTiltRef} transform={`rotate(${initTiltDeg} 160 160)`}>
          {/* Outer back arc — solid base */}
          <path
            d="M 26 160 A 134 58 0 0 1 294 160"
            stroke={theme.ringColor}
            strokeWidth="2"
            strokeOpacity="0.42"
            className="transition-[stroke] duration-700"
          />
          {/* Outer back arc — clockwise streaming dashed highlight */}
          <path
            ref={backOuterDashRef}
            d="M 26 160 A 134 58 0 0 1 294 160"
            stroke={theme.ringHighlight}
            strokeWidth="2"
            strokeDasharray="24 18"
            strokeDashoffset={initOuterOffset}
            strokeOpacity="0.68"
            filter={`url(#${glowBackId})`}
            className="transition-[stroke] duration-700"
          />
          {/* Inner back arc — counter-clockwise streaming dashed ring */}
          <path
            ref={backInnerDashRef}
            d="M 48 160 A 112 46 0 0 1 272 160"
            stroke={theme.ringColor}
            strokeWidth="1.2"
            strokeDasharray="6 8"
            strokeDashoffset={initInnerOffset}
            strokeOpacity="0.34"
            className="transition-[stroke] duration-700"
          />

          {/* Rear-half satellite + luminous trail */}
          <g ref={backSatGroupRef} style={{ opacity: 0 }}>
            <path
              ref={backTrailRef}
              d={initTrailD}
              stroke={theme.ringHighlight}
              strokeWidth="3"
              strokeLinecap="round"
              strokeOpacity="0.82"
              filter={`url(#${glowBackId})`}
              className="transition-[stroke] duration-700"
            />
            <circle
              ref={backHaloRef}
              cx={initX}
              cy={initY}
              r="10"
              fill={theme.ringColor}
              fillOpacity="0.45"
              className="transition-[fill] duration-700"
            />
            <circle ref={backCoreRef} cx={initX} cy={initY} r="4.5" fill="#FFFFFF" />
          </g>
        </g>
      </svg>

      {/* 4. Stationary Central Planet Sphere with Looma 4-Point Star Core (z-10) */}
      <div
        className={cn(
          "relative z-10 flex items-center justify-center rounded-full border border-white/25 transition-[background,box-shadow] duration-700 ease-[var(--ease-cosmic)]",
          isLarge ? "h-20 w-20 sm:h-24 sm:w-24" : "h-10 w-10"
        )}
        style={{
          background: theme.coreGradient,
          boxShadow: theme.sphereShadow,
        }}
      >
        <LoomaStar
          size={isLarge ? 34 : 18}
          glow={false}
          className="opacity-95 drop-shadow-[0_2px_10px_rgba(4,8,20,0.55)]"
        />
      </div>

      {/* 5. Front-Half Orbit SVG (z-20, passes in front of the planet sphere) */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      >
        <defs>
          <filter id={glowFrontId} x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g ref={frontTiltRef} transform={`rotate(${initTiltDeg} 160 160)`}>
          {/* Outer front arc — solid base */}
          <path
            d="M 294 160 A 134 58 0 0 1 26 160"
            stroke={theme.ringColor}
            strokeWidth="2.1"
            strokeOpacity="0.82"
            className="transition-[stroke] duration-700"
          />
          {/* Outer front arc — clockwise streaming bright dashed highlight */}
          <path
            ref={frontOuterDashRef}
            d="M 294 160 A 134 58 0 0 1 26 160"
            stroke={theme.ringHighlight}
            strokeWidth="2.2"
            strokeDasharray="24 18"
            strokeDashoffset={initOuterOffset}
            strokeOpacity="0.98"
            filter={`url(#${glowFrontId})`}
            className="transition-[stroke] duration-700"
          />
          {/* Inner front arc — counter-clockwise streaming dashed ring */}
          <path
            ref={frontInnerDashRef}
            d="M 272 160 A 112 46 0 0 1 48 160"
            stroke={theme.ringColor}
            strokeWidth="1.25"
            strokeDasharray="6 8"
            strokeDashoffset={initInnerOffset}
            strokeOpacity="0.52"
            className="transition-[stroke] duration-700"
          />

          {/* Foreground satellite + luminous trail (slightly larger for depth) */}
          <g ref={frontSatGroupRef} style={{ opacity: 1 }}>
            <path
              ref={frontTrailRef}
              d={initTrailD}
              stroke={theme.ringHighlight}
              strokeWidth="3.2"
              strokeLinecap="round"
              filter={`url(#${glowFrontId})`}
              className="transition-[stroke] duration-700"
            />
            <circle
              ref={frontHaloRef}
              cx={initX}
              cy={initY}
              r="12"
              fill={theme.ringColor}
              fillOpacity="0.48"
              className="transition-[fill] duration-700"
            />
            <circle ref={frontCoreRef} cx={initX} cy={initY} r="5.2" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}
