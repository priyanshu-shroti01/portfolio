"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

/*
  The hero scene: a slow wireframe icosahedron inside three tilted rings,
  with small nodes travelling along them. Restyled to the site's palette:
  line color follows the theme, nodes use the one teal accent.
*/

type Palette = { line: string; glow: string };

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const rgb = (name: string) => `rgb(${css.getPropertyValue(name).trim().split(/\s+/).join(",")})`;
  return { line: rgb("--scene-line"), glow: rgb("--scene-glow") };
}

type Ring = { radius: number; tilt: [number, number, number]; spin: number; opacity: number };

const RINGS: Ring[] = [
  { radius: 2.9, tilt: [1.35, 0.2, 0], spin: 0.02, opacity: 0.34 },
  { radius: 3.25, tilt: [0.45, -0.35, 0.3], spin: -0.015, opacity: 0.26 },
  { radius: 3.6, tilt: [2.0, 0.7, -0.2], spin: 0.012, opacity: 0.2 },
];

// Fixed phases and speeds: no randomness in the render loop.
const NODES = [
  { ring: 0, speed: 0.16, phase: 0.0, size: 0.065 },
  { ring: 1, speed: -0.12, phase: 2.1, size: 0.055 },
  { ring: 2, speed: 0.1, phase: 4.2, size: 0.075 },
  { ring: 0, speed: 0.14, phase: 3.3, size: 0.045 },
  { ring: 1, speed: -0.09, phase: 5.4, size: 0.06 },
];

const POINT_COUNT = 900;
const _vec = new THREE.Vector3();
const _euler = new THREE.Euler();

function Dust({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    // Deterministic pseudo-random shell so the scene is the same every load.
    const arr = new Float32Array(POINT_COUNT * 3);
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < POINT_COUNT; i++) {
      const r = 8 + rand() * 5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.004;
    ref.current.rotation.x += delta * 0.0015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} sizeAttenuation color={color} transparent opacity={0.35} depthWrite={false} />
    </points>
  );
}

function Structure({ palette }: { palette: Palette }) {
  const ico = useRef<THREE.Mesh>(null);
  const rings = useRef<Array<THREE.Mesh | null>>([]);
  const nodes = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ico.current) {
      ico.current.rotation.x = t * 0.04;
      ico.current.rotation.y = t * 0.06;
    }
    RINGS.forEach((cfg, i) => {
      rings.current[i]?.rotation.set(cfg.tilt[0], cfg.tilt[1] + t * cfg.spin, cfg.tilt[2]);
    });
    NODES.forEach((cfg, i) => {
      const node = nodes.current[i];
      if (!node) return;
      const ring = RINGS[cfg.ring];
      const angle = cfg.phase + t * cfg.speed;
      _vec.set(Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, 0);
      _euler.set(ring.tilt[0], ring.tilt[1] + t * ring.spin, ring.tilt[2]);
      node.position.copy(_vec.applyEuler(_euler));
    });
  });

  return (
    <group>
      <mesh ref={ico}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial wireframe color={palette.line} transparent opacity={0.16} depthWrite={false} />
      </mesh>
      {RINGS.map((ring, i) => (
        <mesh
          key={i}
          ref={(el: THREE.Mesh | null) => {
            rings.current[i] = el;
          }}
        >
          <torusGeometry args={[ring.radius, 0.007, 8, 160]} />
          <meshBasicMaterial color={palette.glow} transparent opacity={ring.opacity} depthWrite={false} />
        </mesh>
      ))}
      {NODES.map((node, i) => (
        <mesh
          key={i}
          ref={(el: THREE.Mesh | null) => {
            nodes.current[i] = el;
          }}
        >
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshBasicMaterial color={palette.glow} />
        </mesh>
      ))}
    </group>
  );
}

function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.12, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.12, 0.04);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ running }: { running: boolean }) {
  const [palette, setPalette] = useState<Palette | null>(null);

  useEffect(() => {
    const update = () => setPalette(readPalette());
    update();
    // Follow theme changes from the toggle and from the OS.
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", update);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  if (!palette) return null;

  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 55 }}
      style={{ width: "100%", height: "100%" }}
    >
      <Parallax>
        <Dust color={palette.line} />
        <Structure palette={palette} />
      </Parallax>
    </Canvas>
  );
}
