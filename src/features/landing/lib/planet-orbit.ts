import type { AppKey } from "../content";

export interface PlanetOrbHandle {
  /** Updates the orbital core phase (in radians) directly via DOM refs with zero React re-renders. */
  setOrbitAngle: (thetaRad: number) => void;
}

export interface OrbitalTheme {
  coreGradient: string;
  sphereShadow: string;
  ringColor: string;
  ringHighlight: string;
  ambientGlow: string;
  tickColor: string;
  pulseBorder: string;
}

export const ORBITAL_THEMES: Record<AppKey, OrbitalTheme> = {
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

export const CX = 160;
export const CY = 160;
export const OUTER_RX = 134;
export const OUTER_RY = 58;
export const TRAIL_SPAN_RAD = 0.78;
export const ORBIT_INITIAL_THETA = 0.45;

export function buildTrailArc(theta: number): string {
  const startTheta = theta - TRAIL_SPAN_RAD;
  const x1 = (CX + OUTER_RX * Math.cos(startTheta)).toFixed(2);
  const y1 = (CY + OUTER_RY * Math.sin(startTheta)).toFixed(2);
  const x2 = (CX + OUTER_RX * Math.cos(theta)).toFixed(2);
  const y2 = (CY + OUTER_RY * Math.sin(theta)).toFixed(2);
  return `M ${x1} ${y1} A ${OUTER_RX} ${OUTER_RY} 0 0 1 ${x2} ${y2}`;
}
