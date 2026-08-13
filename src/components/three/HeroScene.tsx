'use client';

import { useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VIOLET = '#7c5cff';
const BLUE = '#4f7cff';
const CYAN = '#22d3ee';

interface RingConfig {
  radius: number;
  tube: number;
  color: string;
  opacity: number;
  tilt: [number, number, number];
  spin: number;
}

interface OrbConfig {
  ring: number;
  speed: number;
  phase: number;
  size: number;
  color: string;
}

const RINGS: RingConfig[] = [
  { radius: 2.9, tube: 0.007, color: CYAN, opacity: 0.16, tilt: [1.35, 0.2, 0], spin: 0.02 },
  { radius: 3.25, tube: 0.006, color: BLUE, opacity: 0.13, tilt: [0.45, -0.35, 0.3], spin: -0.015 },
  { radius: 3.6, tube: 0.008, color: VIOLET, opacity: 0.1, tilt: [2.0, 0.7, -0.2], spin: 0.012 },
];

// Fixed phases/speeds -- no randomness in the render loop.
const ORBS: OrbConfig[] = [
  { ring: 0, speed: 0.16, phase: 0.0, size: 0.06, color: CYAN },
  { ring: 1, speed: -0.12, phase: 2.1, size: 0.05, color: BLUE },
  { ring: 2, speed: 0.1, phase: 4.2, size: 0.075, color: VIOLET },
  { ring: 0, speed: 0.14, phase: 3.3, size: 0.045, color: VIOLET },
  { ring: 1, speed: -0.09, phase: 5.4, size: 0.065, color: CYAN },
];

const STAR_COUNT = 1400;

// Scratch objects reused every frame to avoid per-frame allocation.
const _vec = new THREE.Vector3();
const _euler = new THREE.Euler();

function StarField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      // Uniformly distributed directions on a sphere, pushed out to a shell.
      const radius = 9 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    points.rotation.y += delta * 0.004;
    points.rotation.x += delta * 0.0015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        sizeAttenuation
        color="#9db4ff"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Structure() {
  const icoRef = useRef<THREE.Mesh>(null);
  const ringRefs = useRef<Array<THREE.Mesh | null>>([]);
  const orbRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    const ico = icoRef.current;
    if (ico) {
      ico.rotation.x = t * 0.04;
      ico.rotation.y = t * 0.06;
    }

    for (let i = 0; i < RINGS.length; i++) {
      const ring = ringRefs.current[i];
      const cfg = RINGS[i];
      if (ring) {
        ring.rotation.set(cfg.tilt[0], cfg.tilt[1] + t * cfg.spin, cfg.tilt[2]);
      }
    }

    for (let i = 0; i < ORBS.length; i++) {
      const orb = orbRefs.current[i];
      if (!orb) continue;
      const cfg = ORBS[i];
      const ring = RINGS[cfg.ring];
      const angle = cfg.phase + t * cfg.speed;
      // Point on the ring's circle, rotated by the ring's current orientation,
      // so each orb tracks its (slowly precessing) ring path exactly.
      _vec.set(Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, 0);
      _euler.set(ring.tilt[0], ring.tilt[1] + t * ring.spin, ring.tilt[2]);
      _vec.applyEuler(_euler);
      orb.position.copy(_vec);
    }
  });

  return (
    <group position={[2.6, 0, 0]}>
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial wireframe color={VIOLET} transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {RINGS.map((ring, i) => (
        <mesh
          key={`ring-${i}`}
          ref={(el: THREE.Mesh | null) => {
            ringRefs.current[i] = el;
          }}
        >
          <torusGeometry args={[ring.radius, ring.tube, 8, 128]} />
          <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} depthWrite={false} />
        </mesh>
      ))}

      {ORBS.map((orb, i) => (
        <mesh
          key={`orb-${i}`}
          ref={(el: THREE.Mesh | null) => {
            orbRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[orb.size, 16, 16]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParallaxRig({ children }: { children: ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const targetY = state.pointer.x * 0.12;
    const targetX = -state.pointer.y * 0.12;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetY, 0.04);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.04);
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function HeroScene() {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 55 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ParallaxRig>
        <StarField />
        <Structure />
      </ParallaxRig>
    </Canvas>
  );
}
