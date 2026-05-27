import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { ServicesGrid } from "@/components/servicios/ServicesGrid";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = createPageMetadata(
  "Servicios",
  "Servicios especializados de mantenimiento de transformadores: análisis de aceite dieléctrico, regeneración, reacondicionado e ingeniería forense.",
  "/servicios"
);

export default function ServiciosPage() {
  return (
    <section className="section-padding pt-32">
      <Container>
        <PageIntro
          eyebrow="Servicios"
          title="Soluciones integrales para transformadores de potencia"
          description="Selecciona un servicio para conocer el proceso técnico, beneficios y casos de aplicación."
        />

        <ServicesGrid />
      </Container>
    </section>
  );
}
