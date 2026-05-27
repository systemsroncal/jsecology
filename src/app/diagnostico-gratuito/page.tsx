"use client";

import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/forms/LeadForm";
import { DynamicOilParticles } from "@/lib/dynamic-imports";
import { gsap } from "@/lib/gsap-register";
import { useEffect, useRef } from "react";

export default function DiagnosticoGratuitoPage() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".step-item", {
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.14,
        ease: "power3.out",
      });

      if (countdownRef.current) {
        const target = 48;
        const obj = { hours: target };
        gsap.to(obj, {
          hours: 0,
          duration: 5,
          ease: "power2.out",
          onUpdate: () => {
            if (countdownRef.current) {
              countdownRef.current.textContent = `${Math.ceil(obj.hours)}h restantes esta semana`;
            }
          },
        });
      }
    }, stepsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <DynamicOilParticles />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/80 to-surface pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-energy-400 font-display mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-energy-400 animate-pulse" />
              Oferta limitada
            </span>

            <h1 className="heading-display text-4xl md:text-5xl mb-4 text-balance">
              Análisis de Aceite In Situ{" "}
              <span className="text-gradient-energy">Gratuito</span>
            </h1>

            <p className="text-body mb-6 leading-relaxed">
              Diagnóstico profesional del estado de tu transformador directamente
              en tu subestación, sin interrumpir la operación.
            </p>

            <p
              ref={countdownRef}
              className="mb-8 font-display text-sm text-energy-600 dark:text-energy-400"
            >
              48h restantes esta semana
            </p>

            <div ref={stepsRef} className="space-y-4">
              {[
                "Completa el formulario",
                "Agendamos visita técnica",
                "Análisis in situ en tu subestación",
                "Informe con recomendaciones",
              ].map((step, i) => (
                <div key={step} className="step-item flex items-center gap-4">
                  <span className="text-accent flex h-8 w-8 items-center justify-center rounded-full border border-brand-500/40 bg-brand-50 text-xs font-display font-bold dark:bg-brand-950/40">
                    {i + 1}
                  </span>
                  <span className="text-body text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-8 border-brand-500/20">
            <LeadForm
              title="Solicita tu análisis gratuito"
              ctaText="Solicitar Análisis In Situ"
              compact
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
