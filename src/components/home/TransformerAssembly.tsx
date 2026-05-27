"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Html,
  OrbitControls,
  PerspectiveCamera,
  useProgress,
} from "@react-three/drei";
import { useRef, useEffect, useState, useCallback, Suspense } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import { getPhaseIndex, TRANSFORMER_PHASES } from "@/lib/transformer-phases";

interface ComponentPart {
  id: string;
  label: string;
  description: string;
  explodedPosition: [number, number, number];
  assembledPosition: [number, number, number];
  geometry: "core" | "winding" | "insulation" | "bushing" | "tank" | "radiator" | "conservator" | "valve" | "connection";
  scale?: [number, number, number];
}

const PARTS: ComponentPart[] = [
  {
    id: "core",
    label: "Núcleo Magnético",
    description: "Laminaciones de acero siliconado que canalizan el flujo magnético.",
    explodedPosition: [0, -3, 0],
    assembledPosition: [0, 0, 0],
    geometry: "core",
  },
  {
    id: "primary",
    label: "Devanado Primario",
    description: "Bobinado de alta tensión con aislamiento clase H.",
    explodedPosition: [-2.5, 0, 0],
    assembledPosition: [-0.45, 0, 0],
    geometry: "winding",
  },
  {
    id: "secondary",
    label: "Devanado Secundario",
    description: "Bobinado de baja tensión conectado a la red de distribución.",
    explodedPosition: [2.5, 0, 0],
    assembledPosition: [0.45, 0, 0],
    geometry: "winding",
  },
  {
    id: "insulation",
    label: "Aislamiento",
    description: "Separadores dieléctricos entre devanados y núcleo.",
    explodedPosition: [0, 2, 0],
    assembledPosition: [0, 0, 0.35],
    geometry: "insulation",
  },
  {
    id: "bushing-hv",
    label: "Bushing AT",
    description: "Aislador de alta tensión para conexión externa.",
    explodedPosition: [0, 4, 0],
    assembledPosition: [0, 1.8, 0],
    geometry: "bushing",
  },
  {
    id: "bushing-lv",
    label: "Bushing BT",
    description: "Aislador de baja tensión lateral.",
    explodedPosition: [3, 2, 0],
    assembledPosition: [1.2, 0.5, 0],
    geometry: "bushing",
    scale: [0.7, 0.7, 0.7],
  },
  {
    id: "tank",
    label: "Tanque Principal",
    description: "Recipiente hermético que contiene aceite dieléctrico y componentes activos.",
    explodedPosition: [0, -5, 0],
    assembledPosition: [0, 0, 0],
    geometry: "tank",
  },
  {
    id: "radiator-l",
    label: "Radiador Izquierdo",
    description: "Sistema de enfriamiento por disipación térmica.",
    explodedPosition: [-4, 0, 0],
    assembledPosition: [-1.4, 0, 0],
    geometry: "radiator",
  },
  {
    id: "radiator-r",
    label: "Radiador Derecho",
    description: "Sistema de enfriamiento por disipación térmica.",
    explodedPosition: [4, 0, 0],
    assembledPosition: [1.4, 0, 0],
    geometry: "radiator",
  },
  {
    id: "conservator",
    label: "Conservador",
    description: "Compensa la expansión térmica del aceite dieléctrico.",
    explodedPosition: [0, 5, 0],
    assembledPosition: [0, 2.2, 0],
    geometry: "conservator",
  },
  {
    id: "valve",
    label: "Válvulas",
    description: "Válvulas de drenaje, muestreo y filtrado de aceite.",
    explodedPosition: [2, -3, 0],
    assembledPosition: [0.8, -1.2, 0.6],
    geometry: "valve",
  },
  {
    id: "connections",
    label: "Conexiones Externas",
    description: "Terminales y cables de conexión a la red eléctrica.",
    explodedPosition: [0, 6, 0],
    assembledPosition: [0, 2.5, 0],
    geometry: "connection",
  },
];

const PHASES = TRANSFORMER_PHASES.map((p) => p.label);

function PartMesh({
  part,
  progress,
  onClick,
  selected,
}: {
  part: ComponentPart;
  progress: number;
  onClick: (id: string) => void;
  selected: string | null;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    const t = Math.min(1, Math.max(0, progress));
    const [ex, ey, ez] = part.explodedPosition;
    const [ax, ay, az] = part.assembledPosition;

    meshRef.current.position.set(
      ex + (ax - ex) * t,
      ey + (ay - ey) * t,
      ez + (az - ez) * t
    );

    const opacity = part.geometry === "tank" ? 0.3 + t * 0.55 : 1;
    meshRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        child.material.opacity = opacity;
        child.material.transparent = part.geometry === "tank" || part.geometry === "insulation";
      }
    });
  });

  const scale = part.scale || [1, 1, 1];

  const renderGeometry = () => {
    switch (part.geometry) {
      case "core":
        return (
          <mesh>
            <boxGeometry args={[0.6 * scale[0], 1 * scale[1], 0.4 * scale[2]]} />
            <meshStandardMaterial color="#d97706" metalness={0.7} roughness={0.35} />
          </mesh>
        );
      case "winding":
        return (
          <mesh>
            <torusGeometry args={[0.3, 0.07, 8, 24]} />
            <meshStandardMaterial
              color={part.id === "primary" ? "#fbbf24" : "#22c55e"}
              emissive={part.id === "primary" ? "#f59e0b" : "#16a34a"}
              emissiveIntensity={0.2}
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>
        );
      case "insulation":
        return (
          <mesh>
            <boxGeometry args={[1.2, 1.4, 0.05]} />
            <meshStandardMaterial color="#eef2f0" transparent opacity={0.4} />
          </mesh>
        );
      case "bushing":
        return (
          <mesh>
            <cylinderGeometry args={[0.08, 0.12, 0.6, 12]} />
            <meshStandardMaterial color="#859690" metalness={0.9} roughness={0.15} />
          </mesh>
        );
      case "tank":
        return (
          <mesh>
            <boxGeometry args={[1.8, 2.2, 1.2]} />
            <meshStandardMaterial
              color="#2f3633"
              metalness={0.85}
              roughness={0.25}
              transparent
              opacity={0.3}
            />
          </mesh>
        );
      case "radiator":
        return (
          <mesh>
            <boxGeometry args={[0.12, 1.8, 0.6]} />
            <meshStandardMaterial color="#414d48" metalness={0.75} roughness={0.35} />
          </mesh>
        );
      case "conservator":
        return (
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 0.8, 12]} />
            <meshStandardMaterial color="#647870" metalness={0.8} roughness={0.3} />
          </mesh>
        );
      case "valve":
        return (
          <mesh>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
          </mesh>
        );
      case "connection":
        return (
          <group>
            <mesh position={[-0.3, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick(part.id);
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {renderGeometry()}
      {(hovered || selected === part.id) && progress > 0.8 && (
        <Html distanceFactor={8} position={[0, 0.5, 0]} center>
          <div className="pointer-events-none whitespace-nowrap rounded-md bg-surface-elevated/95 border border-brand-500/30 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-sm">
            <strong className="text-brand-400">{part.label}</strong>
            {selected === part.id && (
              <p className="mt-1 max-w-[200px] whitespace-normal text-industrial-300 font-body">
                {part.description}
              </p>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

function EnergyShader() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0.5]}>
      <torusGeometry args={[0.5, 0.003, 4, 64]} />
      <meshBasicMaterial color="#4ade80" transparent opacity={0.5} />
    </mesh>
  );
}

function TransformerModel({
  progress,
  selected,
  onSelect,
  enableOrbit,
}: {
  progress: number;
  selected: string | null;
  onSelect: (id: string) => void;
  enableOrbit: boolean;
}) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1, 5]} fov={40} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <pointLight position={[-2, 3, 2]} intensity={0.4} color="#4ade80" />

      {PARTS.map((part) => (
        <PartMesh
          key={part.id}
          part={part}
          progress={progress}
          onClick={onSelect}
          selected={selected}
        />
      ))}

      {progress > 0.3 && <EnergyShader />}

      {enableOrbit && (
        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={8}
          maxPolarAngle={Math.PI / 1.8}
        />
      )}
    </>
  );
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-1 w-32 overflow-hidden rounded-full bg-industrial-800">
          <div
            className="h-full bg-brand-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-industrial-400">
          Cargando modelo 3D {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

export function TransformerAssembly() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [enableOrbit, setEnableOrbit] = useState(false);

  const handleSelect = useCallback((id: string) => {
    setSelected((prev) => (prev === id ? null : id));
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setPhase(PHASES.length - 1);
      setEnableOrbit(true);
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
          const p = self.progress;
          setProgress(p);
          setPhase(getPhaseIndex(p));
          if (p >= 0.92) setEnableOrbit(true);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      <div ref={triggerRef} className="h-[300vh]" />
      <div className="absolute inset-0 flex">
        {/* Progress indicator */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col gap-3">
          {PHASES.map((label, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`h-2 w-2 rounded-full transition-all duration-300 ease-out ${
                  i <= phase
                    ? "bg-brand-500 scale-125"
                    : "bg-industrial-700 scale-100"
                }`}
              />
              <span
                className={`text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                  i <= phase ? "text-brand-400" : "text-industrial-600"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* 3D Canvas */}
        <div className="flex-1 h-screen">
          <Canvas dpr={[1, 1.5]} gl={{ antialias: true }}>
            <Suspense fallback={<Loader />}>
              <TransformerModel
                progress={progress}
                selected={selected}
                onSelect={handleSelect}
                enableOrbit={enableOrbit}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Side info panel */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-10 max-w-sm">
          <div className="glass-panel rounded-2xl p-6">
            <span className="text-[10px] uppercase tracking-widest text-brand-400 font-display">
              Fase {phase + 1} / {PHASES.length}
            </span>
            <h3 className="heading-display text-xl mt-2 mb-3">
              {PHASES[phase]}
            </h3>
            <p className="mb-3 text-xs leading-relaxed text-industrial-400">
              {TRANSFORMER_PHASES[phase]?.description}
            </p>
            <div className="h-1 w-full rounded-full bg-industrial-800 overflow-hidden">
              <div
                className="h-full bg-brand-500 transition-all duration-150 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            {enableOrbit && (
              <p className="mt-4 text-xs text-industrial-400">
                Arrastra para rotar · Clic en componentes para detalles
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
