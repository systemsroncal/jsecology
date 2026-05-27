export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  image: string;
  imageAlt: string;
  icon: string;
}

export const COMPANY = {
  name: "JS ECOLOGY S.A.C.",
  shortName: "JS EcologY",
  legalName: "JS ECOLOGY SAC",
  tagline: "Mantenimiento especializado de transformadores de potencia",
  ruc: "20517300897",
  email: "ventas@jsecologysac.com",
  phones: ["511-5573592", "511-945130896", "511-973868078"] as const,
  phone: "511-5573592",
  address: "Calle 48 Mz. W1 Lote. 9, Urb. El Pinar - Comas - Lima - Lima - Perú",
  office: {
    label: "Oficina",
    address: "Calle 48 Mz. W1 Lote. 9, Urb. El Pinar - Comas - Lima - Lima - Perú",
    phones: ["511-5573592", "511-945130896", "511-973868078"] as const,
  },
  workshop: {
    label: "Taller",
    address: "Calle 48 Mz. W1 Lote. 9, Urb. El Pinar - Comas - Lima - Lima - Perú",
    phones: ["511-5573592", "511-945130896"] as const,
  },
  url: "https://jsecologysac.com",
} as const;

/** Logos de clientes — archivos locales en /public/clientes/ (reemplazar por JPG reales cuando estén disponibles) */
export const CLIENT_LOGOS = Array.from({ length: 21 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: num,
    src: `/clientes/cliente-${num}.svg`,
    alt: `Cliente corporativo ${i + 1} — JS ECOLOGY S.A.C.`,
  };
});

/** Capacidades destacadas en el sitio original */
export const COMPANY_CAPABILITIES = [
  "MONTAJE ELECTROMECÁNICO",
  "MANTTO DE TRANSFORMADORES DE POTENCIA",
  "REGENERACIÓN DE ACEITE DE TRANSFORMADORES IN SITU",
  "MANTTO DE TRANSFORMADORES DE DISTRIBUCIÓN",
  "OPTIMIZANDO REFRIGERACIÓN DEL TRANSFORMADOR",
  "MONTAJE TRANSFORMADORES DE POTENCIA",
] as const;

/** Últimos proyectos del sitio original */
export const RECENT_PROJECTS = [
  { title: "Servicio desmontaje", category: "Transformadores" },
  { title: "Protecciones eléctricas", category: "Subestaciones" },
  { title: "Líneas de transmisión", category: "Transmisión" },
] as const;

export const ABOUT_TEXT =
  "JS ECOLOGY S.A.C. brinda servicios de mantenimiento de transformadores de potencia. La experiencia nos hace poseedores del más profundo conocimiento en diseño, desarrollo y operación de transformadores. JS ECOLOGY S.A.C. es líder en el mercado local en mantenimiento de transformadores, brindando soluciones integrales de productos y servicios especializados para el sector energético. JS ECOLOGY S.A.C. trabaja de manera estratégica con sus clientes, para cubrir el mercado global, entregando productos innovadores y soluciones en servicios de alta calidad.";

export const SOCIAL_IMPACT =
  "En JS ECOLOGY S.A.C. consideramos que en cada servicio atendido está el desarrollo económico y social de los pueblos del país.";

export const MISSION =
  "Brindar soluciones integrales de mantenimiento y diagnóstico de transformadores de potencia con la más alta calidad técnica, garantizando la continuidad operativa del sector energético peruano y global.";

export const VISION =
  "Ser la empresa líder en Latinoamérica en servicios especializados de transformadores de potencia, reconocida por innovación, excelencia técnica y compromiso con el desarrollo sostenible.";

export const PHILOSOPHY =
  "La experiencia técnica profunda, la innovación constante y el trabajo estratégico con nuestros clientes son los pilares que nos posicionan como referentes en el sector energético.";

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/faq", label: "FAQ" },
  { href: "/reviews", label: "Casos de Éxito" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const SERVICES: Service[] = [
  {
    slug: "analisis-aceite-in-situ",
    title: "ANÁLISIS DE ACEITE IN SITU",
    shortDescription:
      "Diagnóstico inmediato del estado del aceite dieléctrico directamente en la subestación.",
    description:
      "Realizamos análisis de aceite dieléctrico in situ con equipos portátiles de última generación, obteniendo resultados en tiempo real sin necesidad de desenergizar el transformador. Detectamos humedad, gases disueltos, rigidez dieléctrica y contaminantes que comprometen la vida útil del activo.",
    benefits: [
      "Resultados inmediatos en campo",
      "Sin interrupción del servicio eléctrico",
      "Detección temprana de fallas incipientes",
      "Reducción de costos operativos",
      "Cumplimiento normativo IEC 60422",
    ],
    process: [
      {
        step: 1,
        title: "Inspección preliminar",
        description:
          "Evaluación visual del transformador, válvulas de muestreo y condiciones ambientales.",
      },
      {
        step: 2,
        title: "Extracción de muestra",
        description:
          "Toma de muestra representativa siguiendo protocolos ASTM D923.",
      },
      {
        step: 3,
        title: "Análisis en campo",
        description:
          "Medición de rigidez dieléctrica, humedad, neutralización y gases disueltos.",
      },
      {
        step: 4,
        title: "Informe técnico",
        description:
          "Entrega de diagnóstico con recomendaciones de mantenimiento y plan de acción.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80",
    imageAlt: "Técnico realizando análisis de aceite dieléctrico in situ",
    icon: "⚡",
  },
  {
    slug: "analisis-aceite-dielectrico",
    title: "ANÁLISIS DE ACEITE DIELÉCTRICO",
    shortDescription:
      "Laboratorio especializado para caracterización completa del aceite aislante.",
    description:
      "Análisis exhaustivo en laboratorio acreditado del aceite dieléctrico según normas IEC 60422, ASTM D3487 y IEEE C57.106. Evaluamos parámetros físico-químicos, cromatografía de gases disueltos (DGA) y furanos para determinar el estado de envejecimiento del papel aislante y del aceite.",
    benefits: [
      "Diagnóstico preciso del estado del activo",
      "Detección de fallas térmicas y eléctricas",
      "Historial de tendencias para mantenimiento predictivo",
      "Cumplimiento de normas internacionales",
      "Recomendaciones técnicas especializadas",
    ],
    process: [
      {
        step: 1,
        title: "Recepción y cadena de custodia",
        description: "Registro y trazabilidad de muestras desde la subestación.",
      },
      {
        step: 2,
        title: "Ensayos físico-químicos",
        description:
          "Rigidez dieléctrica, humedad, acidez, color, viscosidad e interfaz.",
      },
      {
        step: 3,
        title: "Cromatografía DGA",
        description:
          "Análisis de gases disueltos para identificar fallas incipientes.",
      },
      {
        step: 4,
        title: "Informe y recomendaciones",
        description:
          "Diagnóstico integral con clasificación según IEC 60422 y plan de acción.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80",
    imageAlt: "Laboratorio analizando muestras de aceite dieléctrico",
    icon: "🔬",
  },
  {
    slug: "reacondicionado-aceite-dielectrico",
    title: "REACONDICIONADO DE ACEITE DIELÉCTRICO",
    shortDescription:
      "Filtrado y deshidratación para restaurar propiedades dieléctricas del aceite.",
    description:
      "Proceso de filtrado al vacío, desgasificación y deshidratación del aceite dieléctrico in situ o en planta. Eliminamos humedad, partículas y gases disueltos para restaurar la rigidez dieléctrica y extender la vida útil del transformador sin necesidad de cambio de aceite.",
    benefits: [
      "Restauración de propiedades dieléctricas",
      "Prolongación de vida útil del transformador",
      "Proceso realizado in situ sin desmontaje",
      "Reducción de costos vs. cambio de aceite",
      "Mejora de confiabilidad operativa",
    ],
    process: [
      {
        step: 1,
        title: "Diagnóstico previo",
        description: "Análisis del aceite para determinar el tratamiento requerido.",
      },
      {
        step: 2,
        title: "Filtrado al vacío",
        description:
          "Circulación del aceite a través de filtros de alta eficiencia.",
      },
      {
        step: 3,
        title: "Deshidratación",
        description:
          "Eliminación de humedad mediante calentamiento y vacío profundo.",
      },
      {
        step: 4,
        title: "Verificación final",
        description:
          "Análisis post-tratamiento y certificación de parámetros restaurados.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80",
    imageAlt: "Proceso industrial de filtrado de aceite dieléctrico",
    icon: "♻️",
  },
  {
    slug: "regeneracion-aceite-dielectrico",
    title: "REGENERACIÓN DE ACEITE DIELÉCTRICO",
    shortDescription:
      "Regeneración molecular del aceite degradado mediante adsorción y tratamiento avanzado.",
    description:
      "Regeneración completa del aceite dieléctrico degradado utilizando tecnología de adsorción con tierras Fuller y tratamiento al vacío. Restauramos el índice de neutralización, color, factor de disipación y rigidez dieléctrica a valores de aceite nuevo, cumpliendo normas IEC 60422.",
    benefits: [
      "Restauración a parámetros de aceite nuevo",
      "Eliminación de productos de degradación",
      "Sostenibilidad y reducción de residuos",
      "Ahorro significativo vs. aceite virgen",
      "Extensión de vida del activo por décadas",
    ],
    process: [
      {
        step: 1,
        title: "Evaluación de degradación",
        description:
          "Análisis completo para determinar viabilidad de regeneración.",
      },
      {
        step: 2,
        title: "Tratamiento de adsorción",
        description:
          "Paso por columnas de tierras Fuller para eliminar ácidos y sludge.",
      },
      {
        step: 3,
        title: "Filtrado y desgasificación",
        description:
          "Eliminación de humedad, gases y partículas finales.",
      },
      {
        step: 4,
        title: "Certificación",
        description:
          "Ensayos finales comparativos con especificaciones de aceite nuevo.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200&q=80",
    imageAlt: "Planta de regeneración de aceite dieléctrico industrial",
    icon: "🌿",
  },
  {
    slug: "servicios-transformadores",
    title: "SERVICIOS EN TRANSFORMADORES NUEVOS Y EN USO",
    shortDescription:
      "Mantenimiento integral, pruebas eléctricas y puesta en servicio de transformadores.",
    description:
      "Servicios completos para transformadores de potencia nuevos y en operación: pruebas de aceptación, mantenimiento preventivo y correctivo, pruebas eléctricas (ratio, resistencia de devanados, rigidez dieléctrica, SFRA), puesta en servicio y comisionamiento según normas IEEE e IEC.",
    benefits: [
      "Cobertura de ciclo de vida completo",
      "Pruebas eléctricas certificadas",
      "Mantenimiento preventivo programado",
      "Respuesta rápida ante emergencias",
      "Equipo técnico especializado certificado",
    ],
    process: [
      {
        step: 1,
        title: "Planificación",
        description:
          "Diseño del plan de mantenimiento según criticidad y condición del activo.",
      },
      {
        step: 2,
        title: "Ejecución en campo",
        description:
          "Pruebas eléctricas, limpieza, ajustes y reemplazo de componentes.",
      },
      {
        step: 3,
        title: "Análisis de resultados",
        description:
          "Evaluación de pruebas y comparación con historial y normas.",
      },
      {
        step: 4,
        title: "Reporte y seguimiento",
        description:
          "Documentación técnica completa y programación de próximas intervenciones.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
    imageAlt: "Transformador de potencia en subestación eléctrica",
    icon: "⚙️",
  },
  {
    slug: "ingenieria-forense",
    title: "INGENIERÍA FORENSE EN TRANSFORMADORES",
    shortDescription:
      "Investigación técnica de fallas y análisis post-mortem de transformadores.",
    description:
      "Servicio especializado de ingeniería forense para investigación de fallas en transformadores de potencia. Realizamos análisis de evidencia, reconstrucción de eventos, evaluación de daños en núcleo, devanados, aislamiento y bushings, con informes periciales para seguros, litigios y mejora de diseño.",
    benefits: [
      "Determinación de causa raíz de fallas",
      "Informes periciales para seguros y legal",
      "Prevención de fallas recurrentes",
      "Metodología basada en IEEE C57.125",
      "Equipo multidisciplinario especializado",
    ],
    process: [
      {
        step: 1,
        title: "Recolección de evidencia",
        description:
          "Inspección del sitio, fotografía, muestreo de aceite y componentes dañados.",
      },
      {
        step: 2,
        title: "Análisis de laboratorio",
        description:
          "DGA, metales en aceite, análisis de papel aislante y bushings.",
      },
      {
        step: 3,
        title: "Reconstrucción de eventos",
        description:
          "Correlación de datos operativos, protecciones y condiciones ambientales.",
      },
      {
        step: 4,
        title: "Informe pericial",
        description:
          "Conclusiones técnicas, causa raíz y recomendaciones preventivas.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    imageAlt: "Ingeniero realizando análisis forense en transformador",
    icon: "🔍",
  },
];

export const FAQ_ITEMS = [
  {
    question: "¿Cuál es la vida útil del aceite dieléctrico en un transformador?",
    answer:
      "La vida útil del aceite dieléctrico depende de las condiciones de operación, carga térmica y mantenimiento. Con análisis periódicos y tratamiento oportuno (reacondicionado o regeneración), el aceite puede mantener propiedades óptimas por 20-30 años. Sin mantenimiento, la degradación acelerada puede comprometer el activo en 5-10 años.",
  },
  {
    question: "¿Con qué periodicidad se debe realizar el mantenimiento de transformadores?",
    answer:
      "Recomendamos análisis de aceite dieléctrico cada 12 meses para transformadores críticos y cada 24-36 meses para activos en condiciones normales. El mantenimiento preventivo completo (pruebas eléctricas, limpieza, ajustes) debe realizarse cada 3-5 años según normas IEEE e IEC y criticidad del activo.",
  },
  {
    question: "¿Qué normas de seguridad aplican en subestaciones eléctricas?",
    answer:
      "Las subestaciones deben cumplir normas de seguridad eléctrica como NFPA 70E, IEC 61936 y regulaciones locales de OSINERGMIN. Incluyen procedimientos de bloqueo/etiquetado (LOTO), distancias de seguridad, EPP certificado y capacitación del personal. JS ECOLOGY S.A.C. opera bajo estrictos protocolos de seguridad en todos sus servicios.",
  },
  {
    question: "¿Cuándo es recomendable regenerar vs. reacondicionar el aceite?",
    answer:
      "El reacondicionado (filtrado y deshidratación) es suficiente cuando el aceite presenta humedad elevada o contaminación por partículas. La regeneración es necesaria cuando el aceite muestra degradación química: índice de neutralización alto, color oscuro, factor de disipación elevado o presencia de sludge. Nuestro análisis de laboratorio determina el tratamiento óptimo.",
  },
  {
    question: "¿Qué es la cromatografía de gases disueltos (DGA)?",
    answer:
      "La DGA es una técnica de diagnóstico que analiza los gases generados en el aceite dieléctrico por degradación térmica o eléctrica del papel aislante y aceite. Permite detectar fallas incipientes como descargas parciales, arco eléctrico, sobrecalentamiento localizado o fallas en el núcleo, antes de que causen una falla catastrófica.",
  },
  {
    question: "¿Ofrecen servicios de emergencia 24/7?",
    answer:
      "Sí, JS ECOLOGY S.A.C. cuenta con equipos de respuesta rápida para emergencias en transformadores de potencia, incluyendo análisis in situ, diagnóstico de fallas y soporte técnico inmediato para minimizar tiempos de indisponibilidad.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "El análisis in situ de JS ECOLOGY nos permitió detectar una falla incipiente que hubiera causado una indisponibilidad de semanas. Profesionalismo excepcional.",
    author: "Ing. Carlos Mendoza",
    role: "Gerente de Mantenimiento",
    company: "Cliente 1",
    kpi: "99.8% disponibilidad",
  },
  {
    quote:
      "La regeneración de aceite extendió la vida útil de nuestros transformadores por 15 años adicionales, con ahorro del 60% vs. reemplazo de aceite.",
    author: "Dra. Ana Torres",
    role: "Directora Técnica",
    company: "Cliente 2",
    kpi: "60% ahorro en aceite",
  },
  {
    quote:
      "Su ingeniería forense determinó la causa raíz de una falla en 72 horas. Informe pericial impecable para nuestro proceso de seguros.",
    author: "Ing. Roberto Silva",
    role: "Superintendente de Planta",
    company: "Cliente 3",
    kpi: "72h diagnóstico forense",
  },
];

export const TIMELINE = [
  { year: "2005", title: "Fundación", description: "Inicio de operaciones especializadas en mantenimiento de transformadores." },
  { year: "2010", title: "Expansión regional", description: "Cobertura de servicios en todo el territorio peruano." },
  { year: "2015", title: "Laboratorio acreditado", description: "Certificación de laboratorio de análisis de aceite dieléctrico." },
  { year: "2018", title: "Regeneración avanzada", description: "Implementación de tecnología de regeneración molecular de aceite." },
  { year: "2022", title: "Ingeniería forense", description: "Lanzamiento del servicio de investigación de fallas especializado." },
  { year: "2025", title: "Liderazgo regional", description: "Consolidación como referente en Latinoamérica del sector energético." },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
