"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Stars } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";

function MagneticParticles({ mouse }: { mouse: THREE.Vector2 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 800;

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 3;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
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

      const dx = mouse.x * 4 - x;
      const dy = mouse.y * 4 - y;
      const dist = Math.sqrt(dx * dx + dy * dy + 0.01);
      const force = 0.003 / dist;

      x += velocities[ix] + dx * force;
      y += velocities[ix + 1] + dy * force;
      z += velocities[ix + 2];

      const len = Math.sqrt(x * x + y * y + z * z);
      if (len > 5) {
        x = (x / len) * 2;
        y = (y / len) * 2;
        z = (z / len) * 2;
      }

      posArray.array[ix] = x;
      posArray.array[ix + 1] = y;
      posArray.array[ix + 2] = z;
    }
    posArray.needsUpdate = true;
    pointsRef.current.rotation.y += 0.001;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#4ade80"
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function AbstractTransformer() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Tank body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 2.8, 1.6]} />
          <meshStandardMaterial
            color="#2f3633"
            metalness={0.8}
            roughness={0.3}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Core */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 1.2, 0.6]} />
          <meshStandardMaterial color="#d97706" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Primary winding */}
        <mesh position={[-0.5, 0, 0]}>
          <torusGeometry args={[0.35, 0.08, 8, 24]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.3}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Secondary winding */}
        <mesh position={[0.5, 0, 0]}>
          <torusGeometry args={[0.35, 0.08, 8, 24]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#16a34a"
            emissiveIntensity={0.2}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* HV Bushing */}
        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[0.12, 0.18, 0.8, 12]} />
          <meshStandardMaterial color="#859690" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Radiators */}
        {[-1.3, 1.3].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <boxGeometry args={[0.15, 2, 0.8]} />
            <meshStandardMaterial color="#414d48" metalness={0.7} roughness={0.4} />
          </mesh>
        ))}

        {/* Energy flow lines */}
        <EnergyLines />
      </group>
    </Float>
  );
}

function EnergyLines() {
  const linesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.children.forEach((child, i) => {
        child.rotation.z = state.clock.elapsedTime * (0.5 + i * 0.1);
      });
    }
  });

  return (
    <group ref={linesRef}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <torusGeometry args={[1.2 + i * 0.3, 0.005, 4, 64]} />
          <meshBasicMaterial
            color="#4ade80"
            transparent
            opacity={0.4 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ mouse }: { mouse: THREE.Vector2 }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1, 6]} fov={45} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-3, 2, 2]} intensity={0.5} color="#4ade80" />
      <pointLight position={[3, -1, -2]} intensity={0.3} color="#f59e0b" />
      <Stars radius={50} depth={30} count={2000} factor={2} fade speed={0.5} />
      <MagneticParticles mouse={mouse} />
      <AbstractTransformer />
    </>
  );
}

export function HeroCanvas() {
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene mouse={mouseRef.current} />
      </Canvas>
    </div>
  );
}
