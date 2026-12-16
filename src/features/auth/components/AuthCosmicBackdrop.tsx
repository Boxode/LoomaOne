"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { detectQualityTier, type QualityTier } from "@/shared/lib/quality-tier";
import { StarfieldFallback2D } from "@/shared/three/StarfieldFallback2D";

const AuthCosmicScene = dynamic(
  () => import("./AuthCosmicScene").then((mod) => mod.AuthCosmicScene),
  { ssr: false }
);

/**
 * Hardware-adaptive cosmic backdrop for /login and /signup:
 * - "high": Full Three.js 3D Looma Star + 900 particles + GPU Bloom.
 * - "medium": Lightweight Three.js (360 particles, lower DPR, no Bloom pass).
 * - "low" (low-end PCs, battery saver, Save-Data, mobile, no WebGL, reduced motion):
 *   Zero WebGL overhead — renders 2D StarfieldFallback2D + CSS nebula glow.
 * - Automatically pauses WebGL when the browser tab is hidden.
 */
export function AuthCosmicBackdrop() {
  const [tier, setTier] = useState<QualityTier>("low");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const resolveTier = async () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const detected = await detectQualityTier();
      if (cancelled) return;
      setReducedMotion(isReduced);
      setTier(detected);
    };

    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === "visible");
    };

    void resolveTier();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const show3D = tier !== "low";

  return (
    <div
      aria-hidden="true"
      data-quality-tier={tier}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070E]"
    >
      {/* Multi-layered luminous cosmic nebula atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(60% 55% at 18% 28%, rgba(34, 211, 238, 0.18), transparent 68%)",
            "radial-gradient(50% 48% at 84% 20%, rgba(129, 140, 248, 0.18), transparent 68%)",
            "radial-gradient(52% 48% at 72% 84%, rgba(249, 115, 22, 0.13), transparent 70%)",
            "radial-gradient(48% 44% at 24% 82%, rgba(16, 185, 129, 0.12), transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.75) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Low-end / Mobile / Reduced-Motion 2D Starfield Fallback (0% WebGL GPU cost) */}
      {!show3D && <StarfieldFallback2D active={tabVisible} reducedMotion={reducedMotion} />}

      {/* Hardware-Adaptive Three.js 3D Looma Star & Suite Constellation */}
      {show3D && (
        <div className="absolute inset-0 opacity-95">
          <AuthCosmicScene tier={tier} paused={!tabVisible} />
        </div>
      )}

      {/* Soft vignette to frame foreground glass card cleanly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(85% 75% at 50% 50%, transparent 45%, rgba(5, 6, 10, 0.72) 100%)",
        }}
      />
    </div>
  );
}
