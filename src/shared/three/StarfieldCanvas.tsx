"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TIER_DPR, TIER_PARTICLE_COUNT, type QualityTier } from "@/shared/lib/quality-tier";

interface StarfieldCanvasProps {
  tier: Exclude<QualityTier, "low">;
  active: boolean;
  weaving: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWeave;
  uniform vec2 uPointer;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    vec3 pos = position;

    // Gentle orbital drift in z-depth
    float drift = sin(uTime * 0.18 + aPhase) * 0.45;
    pos.y += cos(uTime * 0.14 + aPhase * 1.3) * 0.28;
    pos.x += drift * 0.35;

    // Depth-weighted cursor parallax & subtle star-dust disturbance
    float depthFactor = clamp((pos.z + 28.0) / 34.0, 0.15, 1.0);
    vec2 parallax = uPointer * (1.8 * depthFactor);
    pos.xy += parallax;

    // Local cursor ripple for foreground stars
    vec2 pointerWorld = uPointer * vec2(11.0, 6.5);
    vec2 diff = pos.xy - pointerWorld;
    float dist = length(diff);
    float disturb = smoothstep(3.8, 0.0, dist) * depthFactor;
    pos.xy += normalize(diff + vec2(0.0001)) * disturb * 0.42;

    // Subtle inward pull pulse while Looma One is weaving
    pos.xy *= 1.0 - (uWeave * 0.04 * depthFactor);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.68 + 0.32 * sin(uTime * 1.4 + aPhase * 6.2831);
    vAlpha = twinkle * (0.36 + 0.44 * depthFactor) * (1.0 + uWeave * 0.28);

    float size = aScale * uPixelRatio * (40.0 / max(1.0, -mvPosition.z));
    gl_PointSize = clamp(size, 1.0, 5.5);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft optical falloff with bright core
    float core = exp(-d * d * 24.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.45;
    float intensity = core + halo;

    gl_FragColor = vec4(vColor, intensity * vAlpha);
  }
`;

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface StarPointsProps {
  count: number;
  weaving: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function StarPoints({ count, weaving, pointerRef }: StarPointsProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const smoothedPointer = useRef(new THREE.Vector2(0, 0));
  const weaveValue = useRef(0);

  const { geometry, uniforms } = useMemo(() => {
    const rand = createSeededRandom(20261112);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const ivory = new THREE.Color("#EDEFF5");
    const warmStar = new THREE.Color("#FFF4E0");
    const docsCyan = new THREE.Color("#22D3EE");
    const sheetsGreen = new THREE.Color("#10B981");
    const slidesViolet = new THREE.Color("#A855F7");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const spreadX = 36;
      const spreadY = 22;
      positions[i3] = (rand() - 0.5) * spreadX;
      positions[i3 + 1] = (rand() - 0.5) * spreadY;
      positions[i3 + 2] = -rand() * 28 + 2;

      scales[i] = 0.7 + rand() * 1.9;
      phases[i] = rand() * Math.PI * 2;

      const roll = rand();
      let chosen = ivory;
      if (roll > 0.92) {
        chosen = warmStar;
      } else if (roll > 0.87) {
        chosen = docsCyan;
      } else if (roll > 0.83) {
        chosen = sheetsGreen;
      } else if (roll > 0.79) {
        chosen = slidesViolet;
      }

      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

    const uni = {
      uTime: { value: 0 },
      uWeave: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
    };

    return { geometry: geo, uniforms: uni };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value += dt;

    smoothedPointer.current.x += (pointerRef.current.x - smoothedPointer.current.x) * 0.06;
    smoothedPointer.current.y += (pointerRef.current.y - smoothedPointer.current.y) * 0.06;
    mat.uniforms.uPointer.value.copy(smoothedPointer.current);

    const targetWeave = weaving ? 1 : 0;
    weaveValue.current += (targetWeave - weaveValue.current) * 0.08;
    mat.uniforms.uWeave.value = weaveValue.current;
    mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Lazy-loaded R3F starfield with custom GLSL particles and cursor depth parallax. */
export default function StarfieldCanvas({ tier, active, weaving }: StarfieldCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const count = TIER_PARTICLE_COUNT[tier];
  const dpr = TIER_DPR[tier];

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 52, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <StarPoints count={count} weaving={weaving} pointerRef={pointerRef} />
    </Canvas>
  );
}
