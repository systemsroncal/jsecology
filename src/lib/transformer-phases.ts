export interface TransformerPhase {
  id: string;
  label: string;
  description: string;
  /** Punto normalizado (0–1) en la línea de tiempo del ensamblaje */
  start: number;
}

const PHASE_COUNT = 10;

function evenPhaseStart(index: number): number {
  if (PHASE_COUNT <= 1) return 0;
  return index / (PHASE_COUNT - 1);
}

/** Fases del ensamblaje — distribuidas uniformemente en el scroll */
export const TRANSFORMER_PHASES: TransformerPhase[] = [
  {
    id: "exploded",
    label: "Vista explosionada",
    description: "Componentes separados para inspección y diagnóstico técnico.",
    start: evenPhaseStart(0),
  },
  {
    id: "core",
    label: "Núcleo magnético",
    description: "Laminaciones de acero siliconado que canalizan el flujo magnético.",
    start: evenPhaseStart(1),
  },
  {
    id: "primary",
    label: "Devanado primario",
    description: "Bobinado de alta tensión con aislamiento clase H.",
    start: evenPhaseStart(2),
  },
  {
    id: "secondary",
    label: "Devanado secundario",
    description: "Bobinado de baja tensión conectado a la red de distribución.",
    start: evenPhaseStart(3),
  },
  {
    id: "insulation",
    label: "Aislamiento dieléctrico",
    description: "Separadores y barreras entre devanados y núcleo.",
    start: evenPhaseStart(4),
  },
  {
    id: "bushings",
    label: "Bushings AT / BT",
    description: "Aisladores de alta y baja tensión para conexión externa.",
    start: evenPhaseStart(5),
  },
  {
    id: "tank",
    label: "Tanque de aceite",
    description: "Recipiente hermético con aceite dieléctrico aislante.",
    start: evenPhaseStart(6),
  },
  {
    id: "radiators",
    label: "Radiadores de enfriamiento",
    description: "Disipación térmica lateral del transformador.",
    start: evenPhaseStart(7),
  },
  {
    id: "auxiliary",
    label: "Conservador y válvulas",
    description: "Compensación térmica del aceite y puntos de muestreo.",
    start: evenPhaseStart(8),
  },
  {
    id: "complete",
    label: "Transformador operativo",
    description: "Activo energizado listo para operación en subestación.",
    start: evenPhaseStart(9),
  },
];

/** Índice de fase activa — un segmento igual por fase (~10 % del scroll cada una) */
export function getPhaseIndex(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  const count = TRANSFORMER_PHASES.length;
  if (p >= 1) return count - 1;
  return Math.min(count - 1, Math.floor(p * count));
}

/** Progreso continuo 0…N (p. ej. 3.6 = fase 4 al 60 %) */
export function getPhasePosition(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  return p * TRANSFORMER_PHASES.length;
}

export function mapScrollToVideoTime(
  progress: number,
  duration: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  return p * duration;
}

/** Viewport heights de scroll por fase */
export const HERO_VH_PER_PHASE = 48;

export const HERO_VH_PER_PHASE_MOBILE = 32;

export function getHeroScrollEnd(isMobile = false): string {
  const vhPerPhase = isMobile ? HERO_VH_PER_PHASE_MOBILE : HERO_VH_PER_PHASE;
  return `+=${TRANSFORMER_PHASES.length * vhPerPhase}%`;
}

/** @deprecated Usar getHeroScrollEnd() */
export const HERO_SCROLL_END = getHeroScrollEnd(false);

/** @deprecated Usar getHeroScrollEnd(true) */
export const HERO_SCROLL_END_MOBILE = getHeroScrollEnd(true);

/** Scrub mínimo: el progreso sigue al scroll casi 1:1 */
export const HERO_SCRUB_SMOOTH = 0.15;
