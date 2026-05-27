"use client";

import { ABOUT_TEXT } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSnippet() {
  return (
    <section className="section-padding bg-surface-muted">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal delay={0}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80"
                alt="Subestación eléctrica con transformadores de potencia"
                fill
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent" />
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.08}>
              <span className="font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
                Sobre Nosotros
              </span>
            </Reveal>
            <Reveal delay={0.14}>
              <h2 className="heading-display mb-6 mt-3 text-balance text-3xl md:text-4xl">
                Experiencia que transforma el sector energético
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mb-8 leading-relaxed text-caption">{ABOUT_TEXT}</p>
            </Reveal>
            <Reveal delay={0.26}>
              <Link href="/nosotros">
                <Button variant="outline">Conoce nuestra historia</Button>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
