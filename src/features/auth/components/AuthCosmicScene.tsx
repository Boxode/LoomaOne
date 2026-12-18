"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import type { QualityTier } from "@/shared/lib/quality-tier";
import { CosmicStarCloud } from "../three/CosmicStarCloud";
import { LoomaBrandConstellation } from "../three/LoomaBrandConstellation";

const AUTH_PARTICLE_COUNT: Record<Exclude<QualityTier, "low">, number> = {
  high: 900,
  medium: 360,
};

export interface AuthCosmicSceneProps {
  tier: Exclude<QualityTier, "low">;
  paused?: boolean;
}

export function AuthCosmicScene({ tier, paused = false }: AuthCosmicSceneProps) {
  const isHigh = tier === "high";
  const dpr: [number, number] = isHigh ? [1, 1.75] : [1, 1.25];
  const particleCount = AUTH_PARTICLE_COUNT[tier];

  return (
    <Canvas
      dpr={dpr}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 7.6], fov: 46 }}
      gl={{
        antialias: isHigh,
        alpha: true,
        powerPreference: isHigh ? "high-performance" : "low-power",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 2]} intensity={2.2} color="#FFF4E0" />
      <pointLight position={[-5, -3, 3]} intensity={1.1} color="#22D3EE" />
      <CosmicStarCloud count={particleCount} />
      <LoomaBrandConstellation />
      {isHigh && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.85} intensity={1.1} radius={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
