"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

function ConnectionLines({ mouse }: { mouse: THREE.Vector2 }) {
  const linesRef = useRef<THREE.Group>(null);
  const count = 30;

  const points = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4
        )
      );
    }
    return arr;
  }, []);

  useFrame(() => {
    if (!linesRef.current) return;
    linesRef.current.rotation.y += 0.001;
    linesRef.current.position.x = mouse.x * 0.5;
    linesRef.current.position.y = mouse.y * 0.3;
  });

  return (
    <group ref={linesRef}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.6} />
        </mesh>
      ))}
      {points.slice(0, -1).map((p, i) => {
        const next = points[i + 1];
        if (!next) return null;
        const mid = p.clone().add(next).multiplyScalar(0.5);
        const dist = p.distanceTo(next);
        return (
          <mesh key={`line-${i}`} position={mid}>
            <boxGeometry args={[dist, 0.005, 0.005]} />
            <meshBasicMaterial color="#22c55e" transparent opacity={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

export function ContactParticles() {
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 -z-10 opacity-40">
      <Canvas dpr={[1, 1]} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <ConnectionLines mouse={mouseRef.current} />
      </Canvas>
    </div>
  );
}
