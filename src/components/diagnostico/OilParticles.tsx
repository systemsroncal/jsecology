"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function OilBubbles() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 40;

  const bubbles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 6,
      z: (Math.random() - 0.5) * 4,
      speed: 0.005 + Math.random() * 0.01,
      size: 0.03 + Math.random() * 0.06,
    }));
  }, []);

  const meshRefs = useRef<THREE.Mesh[]>([]);

  useFrame(() => {
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.position.y += bubbles[i].speed;
      if (mesh.position.y > 4) {
        mesh.position.y = -4;
      }
    });
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      {bubbles.map((b, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el;
          }}
          position={[b.x, b.y, b.z]}
        >
          <sphereGeometry args={[b.size, 8, 8]} />
          <meshStandardMaterial
            color="#fbbf24"
            transparent
            opacity={0.4}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export function OilParticles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas dpr={[1, 1]} gl={{ alpha: true }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 2, 2]} intensity={0.5} color="#fbbf24" />
        <OilBubbles />
      </Canvas>
    </div>
  );
}
