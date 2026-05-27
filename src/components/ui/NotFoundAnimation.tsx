"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function ShortCircuitTransformer() {
  const groupRef = useRef<THREE.Group>(null);
  const sparkRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
    if (sparkRef.current) {
      sparkRef.current.intensity =
        0.5 + Math.sin(state.clock.elapsedTime * 10) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[1.5, 2, 1]} />
        <meshStandardMaterial color="#2f3633" metalness={0.8} roughness={0.3} wireframe />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.5, 8]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
      </mesh>
      <pointLight ref={sparkRef} position={[0, 0.5, 0]} color="#ef4444" intensity={1} distance={3} />
    </group>
  );
}

export function NotFoundAnimation() {
  return (
    <div className="h-64 w-full">
      <Canvas dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <ShortCircuitTransformer />
      </Canvas>
    </div>
  );
}
