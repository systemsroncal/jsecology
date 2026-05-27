import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diagnóstico Gratuito",
  description:
    "Solicita un Análisis de Aceite In Situ gratuito con JS ECOLOGY S.A.C. Diagnóstico profesional sin interrumpir la operación de tu transformador.",
};

export default function DiagnosticoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
