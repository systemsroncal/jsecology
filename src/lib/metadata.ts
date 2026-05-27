import type { Metadata } from "next";
import { COMPANY } from "./data";

const BASE_URL = COMPANY.url;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${COMPANY.name} | Mantenimiento de Transformadores de Potencia`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description:
    "JS ECOLOGY S.A.C. — Líder en mantenimiento especializado de transformadores de potencia. Análisis de aceite dieléctrico, regeneración, ingeniería forense y servicios integrales para el sector energético en Perú.",
  keywords: [
    "transformadores de potencia",
    "mantenimiento transformadores",
    "análisis aceite dieléctrico",
    "regeneración aceite",
    "subestaciones eléctricas",
    "sector energético Perú",
    "JS ECOLOGY",
    "ingeniería forense transformadores",
  ],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: BASE_URL,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Mantenimiento de Transformadores de Potencia`,
    description:
      "Soluciones integrales de mantenimiento y diagnóstico de transformadores de potencia para el sector energético.",
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY.name,
    description:
      "Mantenimiento especializado de transformadores de potencia en Perú.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function createPageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${COMPANY.shortName}`,
      description,
      url: `${BASE_URL}${path}`,
    },
    alternates: {
      canonical: `${BASE_URL}${path}`,
    },
  };
}
