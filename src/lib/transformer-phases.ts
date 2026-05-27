export interface TransformerPhase {
  id: string;
  label: string;
  description: string;
  /** Punto de inicio normalizado (0–1) en la línea de tiempo del ensamblaje */
  start: number;
}

/** Fases sincronizadas al video y al modelo 3D procedural */
export const TRANSFORMER_PHASES: TransformerPhase[] = [
  {
    id: "exploded",
    label: "Vista explosionada",
    description: "Componentes separados para inspección y diagnóstico técnico.",
    start: 0,
  },
  {
    id: "core",
    label: "Núcleo magnético",
    description: "Laminaciones de acero siliconado que canalizan el flujo magnético.",
    start: 0.07,
  },
  {
    id: "primary",
    label: "Devanado primario",
    description: "Bobinado de alta tensión con aislamiento clase H.",
    start: 0.16,
  },
  {
    id: "secondary",
    label: "Devanado secundario",
    description: "Bobinado de baja tensión conectado a la red de distribución.",
    start: 0.26,
  },
  {
    id: "insulation",
    label: "Aislamiento dieléctrico",
    description: "Separadores y barreras entre devanados y núcleo.",
    start: 0.36,
  },
  {
    id: "bushings",
    label: "Bushings AT / BT",
    description: "Aisladores de alta y baja tensión para conexión externa.",
    start: 0.46,
  },
  {
    id: "tank",
    label: "Tanque de aceite",
    description: "Recipiente hermético con aceite dieléctrico aislante.",
    start: 0.56,
  },
  {
    id: "radiators",
    label: "Radiadores de enfriamiento",
    description: "Disipación térmica lateral del transformador.",
    start: 0.66,
  },
  {
    id: "auxiliary",
    label: "Conservador y válvulas",
    description: "Compensación térmica del aceite y puntos de muestreo.",
    start: 0.76,
  },
  {
    id: "complete",
    label: "Transformador operativo",
    description: "Activo energizado listo para operación en subestación.",
    start: 0.88,
  },
];

export function getPhaseIndex(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = TRANSFORMER_PHASES.length - 1; i >= 0; i--) {
    if (p >= TRANSFORMER_PHASES[i].start) return i;
  }
  return 0;
}

export function mapScrollToVideoTime(
  progress: number,
  duration: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  // Smoothstep: transición más fluida entre fases del video
  const eased = p * p * (3 - 2 * p);
  return eased * duration;
}

/** Distancia de scroll del hero (viewport heights) — reducido para evitar hueco excesivo */
export const HERO_SCROLL_END = "+=165%";

/** Scroll más corto en móvil */
export const HERO_SCROLL_END_MOBILE = "+=110%";

/** Suavizado del scrub — mayor = scroll más fluido (inercia suave) */
export const HERO_SCRUB_SMOOTH = 1.35;
