"use client";

import {
  ABOUT_TEXT,
  SOCIAL_IMPACT,
  MISSION,
  VISION,
  PHILOSOPHY,
  RECENT_PROJECTS,
  COMPANY_CAPABILITIES,
} from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { CorporateTimeline } from "@/components/nosotros/CorporateTimeline";
import { PageIntro } from "@/components/layout/PageIntro";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import Image from "next/image";

export function NosotrosContent() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-20">
        <div className="pointer-events-none absolute inset-0 industrial-grid opacity-30 dark:opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-50/90 via-surface to-surface-muted dark:from-brand-950/40 dark:via-surface dark:to-surface-muted" />

        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <PageIntro
                eyebrow="Sobre Nosotros"
                title="Liderazgo técnico en el sector energético"
                description={ABOUT_TEXT}
                className="mb-0"
              />
            </div>

            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border theme-border bg-surface-muted shadow-lg shadow-brand-950/5 dark:shadow-black/20">
                  <Image
                    src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80"
                    alt="Subestación eléctrica con transformadores de potencia en operación"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/30 via-transparent to-transparent dark:from-surface/50" />
                </div>

                <div className="glass-panel absolute -bottom-5 left-4 right-4 rounded-xl px-4 py-3 sm:left-6 sm:right-auto sm:max-w-xs">
                  <p className="text-accent font-display text-[10px] uppercase tracking-widest">
                    +20 años
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    Experiencia en mantenimiento de transformadores
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Reveal>
        <section className="section-padding border-y border-brand-500/10 bg-brand-50/60 dark:bg-brand-950/20">
          <Container>
            <blockquote className="mx-auto max-w-3xl text-center">
              <p className="font-display text-xl italic leading-relaxed text-brand-800 dark:text-brand-300 md:text-2xl">
                &ldquo;{SOCIAL_IMPACT}&rdquo;
              </p>
            </blockquote>
          </Container>
        </section>
      </Reveal>

      <section className="section-padding">
        <Container>
          <Stagger className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: "Misión", content: MISSION },
              { title: "Visión", content: VISION },
              { title: "Filosofía", content: PHILOSOPHY },
            ].map((item) => (
              <StaggerItem key={item.title} as="article">
                <div className="glass-panel h-full rounded-2xl p-8 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                  <h2 className="mb-4 font-display text-lg font-semibold text-brand-700 dark:text-brand-400">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-caption">
                    {item.content}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mb-20 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
                  alt="Técnicos en laboratorio analizando aceite dieléctrico"
                  fill
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
            <div>
              <Reveal delay={0.08}>
                <h2 className="heading-display mb-4 text-2xl md:text-3xl">
                  Nuestra trayectoria
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="leading-relaxed text-caption">
                  Más de dos décadas de experiencia nos han convertido en
                  referentes del mantenimiento especializado de transformadores
                  en Perú y Latinoamérica.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal>
            <h2 className="heading-display mb-6 text-2xl md:text-3xl">
              Capacidades técnicas
            </h2>
          </Reveal>
          <Stagger className="mb-20 grid grid-cols-1 gap-3 md:grid-cols-2" as="ul">
            {COMPANY_CAPABILITIES.map((item) => (
              <StaggerItem key={item} as="li">
                <div className="glass-panel flex items-start gap-3 rounded-xl px-4 py-3 text-sm text-caption transition-colors duration-200 ease-out hover:border-brand-300 dark:hover:border-brand-500/30">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {item}
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <h2 className="heading-display mb-6 text-2xl md:text-3xl">
              Últimos proyectos
            </h2>
          </Reveal>
          <Stagger className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-3">
            {RECENT_PROJECTS.map((project) => (
              <StaggerItem key={project.title} as="article">
                <div className="glass-panel rounded-2xl p-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                  <span className="font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <CorporateTimeline />
        </Container>
      </section>
    </>
  );
}
