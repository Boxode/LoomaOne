"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import type { QualityTier } from "@/shared/lib/quality-tier";

const AUTH_PARTICLE_COUNT: Record<Exclude<QualityTier, "low">, number> = {
  high: 900,
  medium: 360,
};

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generates a smooth radial glow texture in memory (zero network asset overhead)
 * mirroring the luminous core halo of the official Looma One star emblem.
 */
function createRadialGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.28, midHex);
  grad.addColorStop(0.62, "rgba(255, 244, 224, 0.12)");
  grad.addColorStop(1, "rgba(255, 244, 224, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a razor-sharp 4-point optical lens flare / starburst texture.
 */
function createStarburstTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  ctx.clearRect(0, 0, size, size);

  // Horizontal flare beam
  const hGrad = ctx.createLinearGradient(0, half, size, half);
  hGrad.addColorStop(0, "rgba(255, 244, 224, 0)");
  hGrad.addColorStop(0.45, "rgba(255, 244, 224, 0.35)");
  hGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.95)");
  hGrad.addColorStop(0.55, "rgba(255, 244, 224, 0.35)");
  hGrad.addColorStop(1, "rgba(255, 244, 224, 0)");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, half - 2, size, 4);

  // Vertical flare beam
  const vGrad = ctx.createLinearGradient(half, 0, half, size);
  vGrad.addColorStop(0, "rgba(255, 244, 224, 0)");
  vGrad.addColorStop(0.45, "rgba(255, 244, 224, 0.35)");
  vGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.95)");
  vGrad.addColorStop(0.55, "rgba(255, 244, 224, 0.35)");
  vGrad.addColorStop(1, "rgba(255, 244, 224, 0)");
  ctx.fillStyle = vGrad;
  ctx.fillRect(half - 2, 0, 4, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function CosmicStarCloud({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const rand = seededRandom(202612);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#FFF4E0"),
      new THREE.Color("#22D3EE"),
      new THREE.Color("#818CF8"),
      new THREE.Color("#10B981"),
      new THREE.Color("#FB7185"),
    ];

    for (let i = 0; i < count; i++) {
      const radius = 3.5 + rand() * 14;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = radius * Math.cos(phi) - 3;

      const c = palette[Math.floor(rand() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.032;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.14,
      0.04
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -state.pointer.x * 0.08,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Builds the signature 4-point Looma Star geometry using exact quadratic curves
 * matching the official brand emblem, sculpted with smooth beveled edges.
 */
function createLoomaStarGeometry(radius = 1.18): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const c = radius * 0.19;

  shape.moveTo(0, radius);
  shape.quadraticCurveTo(c * 0.52, c * 0.52, radius, 0);
  shape.quadraticCurveTo(c * 0.52, -c * 0.52, 0, -radius);
  shape.quadraticCurveTo(-c * 0.52, -c * 0.52, -radius, 0);
  shape.quadraticCurveTo(-c * 0.52, c * 0.52, 0, radius);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.06,
    bevelSegments: 5,
    curveSegments: 36,
  });
  geom.center();
  return geom;
}

interface SuitePlanetSpec {
  id: string;
  color: string;
  rx: number;
  rz: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  phase: number;
  size: number;
}

const SUITE_PLANETS: readonly SuitePlanetSpec[] = [
  {
    id: "docs",
    color: "#22D3EE",
    rx: 2.35,
    rz: 1.55,
    tiltX: 0.42,
    tiltZ: 0.22,
    speed: 0.34,
    phase: 0.4,
    size: 0.13,
  },
  {
    id: "sheets",
    color: "#10B981",
    rx: 2.95,
    rz: 1.95,
    tiltX: -0.35,
    tiltZ: 0.48,
    speed: 0.26,
    phase: 2.1,
    size: 0.12,
  },
  {
    id: "slides",
    color: "#F97316",
    rx: 3.45,
    rz: 2.35,
    tiltX: 0.58,
    tiltZ: -0.32,
    speed: 0.21,
    phase: 3.9,
    size: 0.11,
  },
  {
    id: "pdf",
    color: "#FB7185",
    rx: 3.95,
    rz: 2.65,
    tiltX: -0.48,
    tiltZ: -0.25,
    speed: 0.17,
    phase: 5.3,
    size: 0.1,
  },
];

function computeOrbitPoint(
  spec: SuitePlanetSpec,
  angle: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const x0 = Math.cos(angle) * spec.rx;
  const z0 = Math.sin(angle) * spec.rz;
  out.set(x0, 0, z0);
  out.applyEuler(new THREE.Euler(spec.tiltX, 0, spec.tiltZ));
  return out;
}

function LoomaBrandConstellation() {
  const groupRef = useRef<THREE.Group>(null);
  const starGroupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Sprite>(null);
  const flareRef = useRef<THREE.Sprite>(null);
  const planetRefs = useRef<Array<THREE.Mesh | null>>([]);
  const threadLineRef = useRef<THREE.LineSegments | null>(null);

  const outerStarGeometry = useMemo(() => createLoomaStarGeometry(1.18), []);
  const innerStarGeometry = useMemo(() => createLoomaStarGeometry(0.68), []);
  const glowTexture = useMemo(
    () => createRadialGlowTexture("rgba(255, 252, 245, 0.95)", "rgba(255, 240, 205, 0.48)"),
    []
  );
  const flareTexture = useMemo(() => createStarburstTexture(), []);

  const orbitPaths = useMemo(() => {
    const temp = new THREE.Vector3();
    return SUITE_PLANETS.map((spec) => {
      const segments = 96;
      const pts: number[] = [];
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        computeOrbitPoint(spec, angle, temp);
        pts.push(temp.x, temp.y, temp.z);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      const mat = new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.2,
      });
      return new THREE.Line(geom, mat);
    });
  }, []);

  const threadLine = useMemo(() => {
    const positions = new Float32Array(SUITE_PLANETS.length * 2 * 3);
    const colors = new Float32Array(SUITE_PLANETS.length * 2 * 3);
    const starColor = new THREE.Color("#FFF4E0");

    SUITE_PLANETS.forEach((spec, idx) => {
      const pColor = new THREE.Color(spec.color);
      const base = idx * 6;
      colors[base] = starColor.r;
      colors[base + 1] = starColor.g;
      colors[base + 2] = starColor.b;
      colors[base + 3] = pColor.r;
      colors[base + 4] = pColor.g;
      colors[base + 5] = pColor.b;
    });

    const geom = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    geom.setAttribute("position", posAttr);
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.LineSegments(geom, mat);
  }, []);

  const scratchVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.42) * 0.16;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.24,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.15 + 0.1,
        0.04
      );
    }

    if (starGroupRef.current) {
      starGroupRef.current.rotation.y += delta * 0.26;
      starGroupRef.current.rotation.z = Math.sin(t * 0.5) * 0.07;
    }

    if (haloRef.current) {
      const pulse = 3.8 + Math.sin(t * 1.45) * 0.35;
      haloRef.current.scale.set(pulse, pulse, 1);
    }

    if (flareRef.current) {
      const flareScale = 4.6 + Math.sin(t * 1.9 + 0.8) * 0.45;
      flareRef.current.scale.set(flareScale, flareScale, 1);
    }

    const attr = threadLineRef.current?.geometry.getAttribute("position") as
      THREE.BufferAttribute | undefined;
    SUITE_PLANETS.forEach((spec, idx) => {
      const angle = spec.phase + t * spec.speed;
      computeOrbitPoint(spec, angle, scratchVec);

      const planet = planetRefs.current[idx];
      if (planet) {
        planet.position.copy(scratchVec);
      }

      if (attr) {
        attr.setXYZ(idx * 2, 0, 0, 0);
        attr.setXYZ(idx * 2 + 1, scratchVec.x, scratchVec.y, scratchVec.z);
      }
    });
    if (attr) attr.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[-2.1, -0.45, -2.8]} scale={0.84}>
      {/* Radiant Looma 4-Point Star (self-illuminated warm ivory core + HDR Bloom) */}
      <group ref={starGroupRef}>
        <mesh geometry={outerStarGeometry}>
          <meshStandardMaterial
            color="#FFF4E0"
            emissive="#FFE4B5"
            emissiveIntensity={1.25}
            metalness={0}
            roughness={0.14}
            transparent
            opacity={0.76}
            toneMapped={false}
          />
        </mesh>

        {/* Incandescent White-Hot Inner Star Core */}
        <mesh geometry={innerStarGeometry} scale={[1, 1, 1.35]}>
          <meshBasicMaterial color="#FFFDF7" transparent opacity={0.82} toneMapped={false} />
        </mesh>
      </group>

      {/* Luminous Radial Halo Sprite (matches official LoomaStar glow) */}
      {glowTexture && (
        <sprite ref={haloRef} scale={[3.8, 3.8, 1]}>
          <spriteMaterial
            map={glowTexture}
            transparent
            opacity={0.78}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      )}

      {/* Subtle 4-Point Optical Starburst Flare */}
      {flareTexture && (
        <sprite ref={flareRef} scale={[4.6, 4.6, 1]}>
          <spriteMaterial
            map={flareTexture}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      )}

      {/* Fine Astronomical Orbit Paths */}
      {orbitPaths.map((lineObj, i) => (
        <primitive key={SUITE_PLANETS[i].id} object={lineObj} />
      ))}

      {/* Live Shared-Memory Light Threads */}
      <primitive ref={threadLineRef} object={threadLine} />

      {/* 4 Glowing Suite Planetary Nodes (Docs, Sheets, Slides, PDF) */}
      {SUITE_PLANETS.map((spec, idx) => (
        <mesh
          key={spec.id}
          ref={(el) => {
            planetRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[spec.size, 20, 20]} />
          <meshStandardMaterial
            color={spec.color}
            emissive={spec.color}
            emissiveIntensity={1.8}
            metalness={0}
            roughness={0.15}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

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
