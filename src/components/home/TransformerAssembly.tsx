"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import { TRANSFORMER_PHASES } from "@/lib/transformer-phases";

const COLORS = {
  core: { metalness: 0.9, roughness: 0.2, color: "#3d3d3d" },
  primaryWinding: {
    color: "#c47030",
    emissive: "#c47030",
    emissiveIntensity: 0.3,
    metalness: 0.8,
    roughness: 0.25,
  },
  secondaryWinding: {
    color: "#d48840",
    emissive: "#d48840",
    emissiveIntensity: 0.2,
    metalness: 0.8,
    roughness: 0.25,
  },
  tank: { color: "#2c3e50", metalness: 0.8, roughness: 0.2 },
  bushing: { color: "#f5f0e8", metalness: 0.8, roughness: 0.1 },
  radiator: { color: "#2c3e50", metalness: 0.8, roughness: 0.2 },
  conservator: { color: "#2c3e50", metalness: 0.8, roughness: 0.2 },
  energy: {
    color: "#fff9c4",
    emissive: "#fff9c4",
    emissiveIntensity: 0.5,
  },
};

interface TransformerSceneProps {
  progress: number;
}

function TransformerScene({ progress }: TransformerSceneProps) {
  const coreRef = useRef<THREE.Group>(null);
  const energyRef = useRef<THREE.Group>(null);

  const tankProgress = Math.min(1, Math.max(0, (progress - 0.45) / 0.15));
  const energyProgress = Math.min(1, Math.max(0, (progress - 0.9) / 0.1));

  useFrame(() => {
    if (coreRef.current) {
      coreRef.current.rotation.y = progress * Math.PI * 0.2;
    }
    if (energyRef.current) {
      energyRef.current.rotation.z = progress * Math.PI * 2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-2, 3, 2]} intensity={0.4} color={COLORS.energy.color} />
      <pointLight position={[2, -2, -2]} intensity={0.3} color={COLORS.energy.color} />

      <group ref={coreRef}>
        {[-0.8, 0, 0.8].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <boxGeometry args={[0.3, 2.5, 0.3]} />
            <meshStandardMaterial
              metalness={COLORS.core.metalness}
              roughness={COLORS.core.roughness}
              color={COLORS.core.color}
            />
          </mesh>
        ))}
      </group>

      <group>
        {[-0.8, 0, 0.8]
          .map((legX, legIndex) =>
            [0, 0.4, -0.4].map((zOffset, i) => (
              <mesh
                key={`${legIndex}-${i}`}
                position={[legX, 0, zOffset]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.5, 0.15, 16, 32]} />
                <meshStandardMaterial
                  color={COLORS.primaryWinding.color}
                  emissive={COLORS.primaryWinding.emissive}
                  emissiveIntensity={COLORS.primaryWinding.emissiveIntensity}
                  metalness={COLORS.primaryWinding.metalness}
                  roughness={COLORS.primaryWinding.roughness}
                />
              </mesh>
            ))
          )
          .flat()}
      </group>

      <group>
        {[-0.8, 0, 0.8]
          .map((legX, legIndex) =>
            [0.2, -0.2].map((zOffset, i) => (
              <mesh
                key={`${legIndex}-${i}`}
                position={[legX, 0, zOffset]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.5, 0.15, 16, 32]} />
                <meshStandardMaterial
                  color={COLORS.secondaryWinding.color}
                  emissive={COLORS.secondaryWinding.emissive}
                  emissiveIntensity={COLORS.secondaryWinding.emissiveIntensity}
                  metalness={COLORS.secondaryWinding.metalness}
                  roughness={COLORS.secondaryWinding.roughness}
                />
              </mesh>
            ))
          )
          .flat()}
      </group>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 3, 2]} />
        <meshStandardMaterial
          color={COLORS.tank.color}
          metalness={COLORS.tank.metalness}
          roughness={COLORS.tank.roughness}
          transparent
          opacity={0.2 + tankProgress * 0.7}
        />
      </mesh>

      <group>
        {[-0.8, 0, 0.8].map((x, i) => (
          <mesh key={`hv-${i}`} position={[x, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 1.5, 12]} />
            <meshStandardMaterial
              color={COLORS.bushing.color}
              metalness={COLORS.bushing.metalness}
              roughness={COLORS.bushing.roughness}
            />
          </mesh>
        ))}
        {[-0.8, 0, 0.8].map((x, i) => (
          <mesh key={`lv-${i}`} position={[x, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 1.0, 12]} />
            <meshStandardMaterial
              color={COLORS.bushing.color}
              metalness={COLORS.bushing.metalness}
              roughness={COLORS.bushing.roughness}
            />
          </mesh>
        ))}
      </group>

      <group>
        {[-1.4, -1.0, -0.6, -0.2].map((x, i) => (
          <mesh key={`left-${i}`} position={[x, 0, 0]}>
            <boxGeometry args={[0.1, 2, 1.5]} />
            <meshStandardMaterial
              color={COLORS.radiator.color}
              metalness={COLORS.radiator.metalness}
              roughness={COLORS.radiator.roughness}
            />
          </mesh>
        ))}
        {[1.4, 1.0, 0.6, 0.2].map((x, i) => (
          <mesh key={`right-${i}`} position={[x, 0, 0]}>
            <boxGeometry args={[0.1, 2, 1.5]} />
            <meshStandardMaterial
              color={COLORS.radiator.color}
              metalness={COLORS.radiator.metalness}
              roughness={COLORS.radiator.roughness}
            />
          </mesh>
        ))}
      </group>

      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial
          color={COLORS.conservator.color}
          metalness={COLORS.conservator.metalness}
          roughness={COLORS.conservator.roughness}
        />
      </mesh>

      <group ref={energyRef}>
        {[-0.8, 0, 0.8]
          .map((legX, legIndex) =>
            [
              { z: 0.4, y: 0, count: 3 },
              { z: 0, y: 0, count: 3 },
              { z: -0.4, y: 0, count: 3 },
            ]
              .map(({ z, y, count }, i) =>
                Array.from({ length: count }).map((_, j) => {
                  const angle = (j / count) * Math.PI * 2;
                  const radius = 0.5;
                  return (
                    <mesh
                      key={`energy-${legIndex}-${i}-${j}`}
                      position={[
                        legX + Math.cos(angle) * radius,
                        y,
                        z + Math.sin(angle) * radius,
                      ]}
                    >
                      <sphereGeometry args={[0.02, 8, 8]} />
                      <meshBasicMaterial
                        color={COLORS.energy.color}
                        transparent
                        opacity={energyProgress}
                      />
                    </mesh>
                  );
                })
              )
              .flat()
          )
          .flat()}
        {[-0.8, 0, 0.8]
          .map((legX, legIndex) =>
            [
              { z: 0.2, y: 0, count: 2 },
              { z: -0.2, y: 0, count: 2 },
            ]
              .map(({ z, y, count }, i) =>
                Array.from({ length: count }).map((_, j) => {
                  const angle = (j / count) * Math.PI * 2;
                  const radius = 0.5;
                  return (
                    <mesh
                      key={`energy-sec-${legIndex}-${i}-${j}`}
                      position={[
                        legX + Math.cos(angle) * radius,
                        y,
                        z + Math.sin(angle) * radius,
                      ]}
                    >
                      <sphereGeometry args={[0.02, 8, 8]} />
                      <meshBasicMaterial
                        color={COLORS.energy.color}
                        transparent
                        opacity={energyProgress}
                      />
                    </mesh>
                  );
                })
              )
              .flat()
          )
          .flat()}
      </group>
    </>
  );
}

export function TransformerAssembly() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "+=300%",
        pin: sectionRef.current,
        scrub: 1.1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const phaseIndex = Math.min(
    TRANSFORMER_PHASES.length - 1,
    Math.floor(progress * TRANSFORMER_PHASES.length)
  );
  const currentPhase = TRANSFORMER_PHASES[phaseIndex];

  return (
    <div ref={sectionRef} className="relative">
      <div ref={triggerRef} className="h-[300vh]" />
      <div className="absolute inset-0 flex">
        <div className="h-screen flex-1">
          <Canvas
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <TransformerScene progress={progress} />
          </Canvas>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 max-w-sm -translate-x-1/2 md:bottom-auto md:left-auto md:right-8 md:top-1/2 md:-translate-y-1/2 md:translate-x-0">
          <div className="glass-panel rounded-2xl p-6">
            <span className="font-display text-[10px] uppercase tracking-widest text-brand-400">
              Fase {phaseIndex + 1} / {TRANSFORMER_PHASES.length}
            </span>
            <h3 className="heading-display mb-3 mt-2 text-xl">{currentPhase.label}</h3>
            <p className="mb-3 text-xs leading-relaxed text-industrial-400">
              {currentPhase.description}
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-industrial-800">
              <div
                className="h-full bg-brand-500 transition-all duration-150 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
