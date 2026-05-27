"use client";

import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/forms/LeadForm";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const benefits = [
  "Resultados en campo el mismo día",
  "Sin costo para evaluación inicial",
  "Informe técnico con recomendaciones",
  "Respuesta en menos de 24 horas",
];

export function LeadMagnetSection() {
  return (
    <section className="section-padding industrial-grid bg-surface">
      <Container>
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <Reveal delay={0}>
              <span className="font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
                Diagnóstico Gratuito
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-display mb-4 mt-3 text-balance text-3xl md:text-4xl">
                Solicita un Análisis de Aceite In Situ
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mb-6 leading-relaxed text-caption">
                Obtén un diagnóstico profesional del estado de tu transformador
                sin interrumpir la operación. Nuestros ingenieros especializados
                evaluarán parámetros críticos directamente en tu subestación.
              </p>
            </Reveal>
            <Stagger className="space-y-3" as="ul">
              {benefits.map((item) => (
                <StaggerItem key={item} as="li" className="flex items-center gap-3 text-sm text-caption">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {item}
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.12}>
            <div className="glass-panel rounded-2xl p-8 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-brand-900/5 dark:hover:shadow-brand-950/20">
              <LeadForm
                title="Solicita tu diagnóstico"
                subtitle="Completa el formulario y un ingeniero se comunicará contigo."
                ctaText="Solicitar Análisis In Situ"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
