"use client";

import { CLIENT_LOGOS } from "@/lib/data";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import { Container } from "@/components/ui/Container";
import { useEffect, useRef } from "react";

interface ClientsLogosProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ClientsLogos({
  title = "NUESTROS CLIENTES",
  subtitle = "Empresas del sector energético que confían en JS ECOLOGY S.A.C.",
  className = "",
}: ClientsLogosProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".client-logo", {
        y: 24,
        opacity: 0,
        scale: 0.92,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-padding border-y theme-border bg-surface-muted ${className}`}
      aria-labelledby="clients-heading"
    >
      <Container>
        <div className="mb-12 text-center">
          <span className="font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
            Confianza del Sector
          </span>
          <h2
            id="clients-heading"
            className="heading-display mt-3 text-balance text-2xl md:text-3xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-caption">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-7">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              className="client-logo flex h-20 items-center justify-center rounded-xl border theme-border bg-white p-3 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-sm dark:bg-white/95 dark:hover:border-brand-500/30"
            >
              {/* img local — evita fetch a web.archive.org en el optimizador de Next.js */}
              <img
                src={client.src}
                alt={client.alt}
                width={120}
                height={60}
                className="max-h-12 w-auto object-contain md:max-h-14"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
