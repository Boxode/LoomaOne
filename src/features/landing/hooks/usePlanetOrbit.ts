"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import type { AppKey } from "../content";
import {
  buildTrailArc,
  CX,
  CY,
  ORBIT_INITIAL_THETA,
  OUTER_RX,
  OUTER_RY,
  type PlanetOrbHandle,
} from "../lib/planet-orbit";

/**
 * Owns every SVG ref of the orbital core and exposes `setOrbitAngle` imperatively
 * (zero React re-renders while scrolling). Also fires the "ignite" pulse when the app changes.
 */
export function usePlanetOrbit(app: AppKey, orbitRef?: Ref<PlanetOrbHandle | null>) {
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

  return {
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
  };
}
