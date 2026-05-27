"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";

function MagneticParticles({ mouse }: { mouse: THREE.Vector2 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1500; // More particles for background

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 4; // Slightly larger radius
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      vel[i * 3] = (Math.random() - 0.5) * 0.015;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.015;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.015;
    }
    return [pos, vel];
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posArray = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      let x = posArray.array[ix];
      let y = posArray.array[ix + 1];
      let z = posArray.array[ix + 2];

      const dx = mouse.x * 3 - x; // Reduced influence for subtlety
      const dy = mouse.y * 3 - y;
      const dist = Math.sqrt(dx * dx + dy * dy + 0.01);
      const force = 0.002 / dist;

      x += velocities[ix] + dx * force;
      y += velocities[ix + 1] + dy * force;
      z += velocities[ix + 2];

      const len = Math.sqrt(x * x + y * y + z * z);
      if (len > 6) {
        x = (x / len) * 3;
        y = (y / len) * 3;
        z = (z / len) * 3;
      }

      posArray.array[ix] = x;
      posArray.array[ix + 1] = y;
      posArray.array[ix + 2] = z;
    }
    posArray.needsUpdate = true;
    pointsRef.current.rotation.y += 0.0005; // Slow rotation
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#4ade80" // Brand green
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Scene({ mouse }: { mouse: THREE.Vector2 }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
      <MagneticParticles mouse={mouse} />
    </>
  );
}

export function HeroParticleBackground() {
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [mounted, setMounted] = useState(false);

  // Handle mouse movement for parallax
  // We'll use a passive event listener for performance
  // Note: We attach to window; could also attach to a container
  // For simplicity, we use window.

  // We'll use useEffect to mount/unmount
  // But we need to avoid adding listeners during SSR
  // Since this is client-only, it's fine.

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        camera={{ position: [0, 0, 6] }}
      >
        <Scene mouse={mouseRef.current} />
      </Canvas>
    </div>
  );
}