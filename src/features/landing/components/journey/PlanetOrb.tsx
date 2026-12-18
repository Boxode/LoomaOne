"use client";

import { useId, type Ref } from "react";
import type { AppKey } from "@/features/landing/content";
import { LoomaStar } from "@/shared/ui";
import { usePlanetOrbit } from "../../hooks/usePlanetOrbit";
import { cn } from "@/shared/lib/utils";
import { ORBITAL_THEMES, type PlanetOrbHandle } from "../../lib/planet-orbit";

export type { PlanetOrbHandle } from "../../lib/planet-orbit";

interface PlanetOrbProps {
  app: AppKey;
  size?: "sm" | "lg";
  className?: string;
  orbitRef?: Ref<PlanetOrbHandle | null>;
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

  const {
    refs: {
      backTiltRef,
      frontTiltRef,
      backOuterDashRef,
      frontOuterDashRef,
      backInnerDashRef,
      frontInnerDashRef,
      backSatGroupRef,
      frontSatGroupRef,
      backTrailRef,
      backHaloRef,
      backCoreRef,
      frontTrailRef,
      frontHaloRef,
      frontCoreRef,
      pulseRingRef,
    },
    initial: { initX, initY, initTrailD, initTiltDeg, initOuterOffset, initInnerOffset },
  } = usePlanetOrbit(app, orbitRef);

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
          "relative z-10 flex items-center justify-center rounded-full border border-white/25 transition-[background,box-shadow] duration-700 ease-(--ease-cosmic)",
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
