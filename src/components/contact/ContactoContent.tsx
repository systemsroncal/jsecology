"use client";

import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/lib/data";
import { LeadForm } from "@/components/forms/LeadForm";
import { DynamicContactParticles } from "@/lib/dynamic-imports";
import { PageIntro } from "@/components/layout/PageIntro";
import { Reveal } from "@/components/ui/Reveal";

export function ContactoContent() {
  return (
    <section className="relative section-padding overflow-hidden pt-32">
      <DynamicContactParticles />

      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <PageIntro
              eyebrow="Contáctenos"
              title="Hablemos de tu proyecto energético"
              description="Nuestro equipo de ingenieros especializados está listo para evaluar tus necesidades y proponer la solución técnica más adecuada."
              className="mb-10"
            />

            <Reveal delay={0.2}>
              <address className="space-y-8 not-italic">
                <div>
                  <span className="font-display text-[10px] uppercase tracking-widest text-foreground-muted">
                    {COMPANY.office.label}
                  </span>
                  <p className="mt-2 leading-relaxed text-foreground">
                    {COMPANY.office.address}
                  </p>
                  <div className="mt-3 space-y-1">
                    {COMPANY.office.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+51${phone.replace(/^511-?/, "")}`}
                        className="block cursor-pointer text-caption transition-colors duration-200 ease-out hover:text-brand-700 dark:hover:text-brand-400"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-display text-[10px] uppercase tracking-widest text-foreground-muted">
                    {COMPANY.workshop.label}
                  </span>
                  <p className="mt-2 leading-relaxed text-foreground">
                    {COMPANY.workshop.address}
                  </p>
                  <div className="mt-3 space-y-1">
                    {COMPANY.workshop.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+51${phone.replace(/^511-?/, "")}`}
                        className="block cursor-pointer text-caption transition-colors duration-200 ease-out hover:text-brand-700 dark:hover:text-brand-400"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-display text-[10px] uppercase tracking-widest text-foreground-muted">
                    Email
                  </span>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-2 block cursor-pointer text-foreground transition-colors duration-200 ease-out hover:text-brand-700 dark:hover:text-brand-400"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <p className="text-sm text-foreground-muted">
                  RUC: {COMPANY.ruc}
                </p>
              </address>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border theme-border bg-surface-elevated">
                <div className="absolute inset-0 industrial-grid opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="px-6 text-center">
                    <div className="mx-auto mb-2 h-3 w-3 animate-pulse rounded-full bg-brand-500" />
                    <p className="font-display text-sm text-foreground">
                      Comas, Lima
                    </p>
                    <p className="mt-1 text-xs text-foreground-muted">
                      Urb. El Pinar
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <div className="glass-panel rounded-2xl p-8 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-brand-900/5 dark:hover:shadow-brand-950/20">
              <LeadForm
                title="Envíanos un mensaje"
                subtitle="Respondemos en menos de 24 horas hábiles."
                ctaText="Enviar mensaje"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
