import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { ClientsLogos } from "@/components/home/ClientsLogos";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = createPageMetadata(
  "Casos de Éxito",
  "Testimonios y KPIs de rendimiento de JS ECOLOGY S.A.C. en plantas eléctricas y subestaciones del sector energético peruano.",
  "/reviews"
);

export default function ReviewsPage() {
  return (
    <>
      <section className="section-padding pt-32">
        <Container>
          <PageIntro
            eyebrow="Casos de Éxito"
            title="Resultados que hablan por sí solos"
            description="Empresas del sector energético confían en JS ECOLOGY S.A.C. para maximizar la disponibilidad y vida útil de sus transformadores."
          />

          <ReviewsGrid />
        </Container>
      </section>

      <ClientsLogos className="border-t-0" />
    </>
  );
}
