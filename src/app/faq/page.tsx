import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { getFAQSchema, JsonLdScript } from "@/lib/seo/json-ld";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = createPageMetadata(
  "Preguntas Frecuentes",
  "Respuestas a las dudas más comunes sobre mantenimiento de transformadores, aceite dieléctrico, regeneración y normas de seguridad en subestaciones.",
  "/faq"
);

export default function FaqPage() {
  return (
    <>
      <JsonLdScript
        data={{ "@context": "https://schema.org", ...getFAQSchema() }}
      />

      <section className="section-padding pt-32">
        <Container className="max-w-3xl">
          <PageIntro
            eyebrow="FAQ"
            title="Preguntas frecuentes"
            description="Resolvemos las dudas más comunes sobre mantenimiento de transformadores, aceite dieléctrico y procesos de regeneración."
          />

          <FaqAccordion />
        </Container>
      </section>
    </>
  );
}
