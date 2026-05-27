"use client";

import { TESTIMONIALS } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ClientsLogos } from "@/components/home/ClientsLogos";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function SocialProof() {
  return (
    <>
      <ClientsLogos />

      <section className="section-padding bg-surface">
        <Container>
          <div className="mb-12 text-center">
            <Reveal delay={0}>
              <span className="font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
                Testimonios
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-display mt-3 text-2xl md:text-3xl">
                Resultados en plantas eléctricas
              </h2>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.author} as="article">
                <blockquote className="glass-panel flex h-full flex-col rounded-2xl p-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:shadow-brand-900/5 dark:hover:shadow-brand-950/15">
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-caption">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer>
                    <span className="mb-1 inline-block font-display text-xs font-semibold text-brand-700 dark:text-brand-400">
                      {t.kpi}
                    </span>
                    <cite className="block text-sm font-medium not-italic text-foreground">
                      {t.author}
                    </cite>
                    <span className="text-xs text-foreground-muted">
                      {t.role}, {t.company}
                    </span>
                  </footer>
                </blockquote>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
