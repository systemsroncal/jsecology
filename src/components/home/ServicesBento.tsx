"use client";

import { SERVICES } from "@/lib/data";
import { gsap } from "@/lib/gsap-register";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef } from "react";

export function ServicesBento() {
  const sectionRef = useRef<HTMLElement>(null);

  // Header animation with gsap (keep existing)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".services-header", {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // We'll remove the gsap from service cards and replace with motion
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featured = SERVICES[0];
  const rest = SERVICES.slice(1);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-surface-muted"
      aria-labelledby="services-heading"
    >
      <Container>
        <div className="services-header mb-10 md:mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-display text-[10px] uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400">
              Servicios Especializados
            </span>
            <h2
              id="services-heading"
              className="heading-display mt-3 text-balance text-2xl sm:text-3xl md:text-4xl"
            >
              Soluciones integrales para transformadores de potencia
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-caption md:text-base">
              Diagnóstico, regeneración e ingeniería forense con cobertura
              completa del ciclo de vida del activo energético.
            </p>
          </div>
          <Link
            href="/servicios"
            className="shrink-0 font-display text-sm text-brand-700 transition-colors duration-200 ease-out hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Ver catálogo completo →
          </Link>
        </div>

        {/* Featured service — full width on mobile, hero card on desktop */}
        {featured && (
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="service-card group mb-4 block overflow-hidden rounded-2xl border theme-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5 dark:hover:border-brand-500/40 dark:hover:shadow-brand-950/20 sm:p-8 lg:mb-6"
            layoutId={`featured-${featured.slug}`}
          >
            <Link href={`/servicios/${featured.slug}`}>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-widest text-brand-700 dark:text-brand-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    Servicio destacado
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foreground sm:text-xl">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-caption">
                    {featured.shortDescription}
                  </p>
                </div>
                {/* Icon with bounce on hover */}
                <motion.span
                  whileHover={{ scale: [1, 1.2, 1] }}
                  className="inline-flex items-center gap-2 self-start rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-display text-brand-800 transition-colors group-hover:bg-brand-100 dark:border-brand-500/30 dark:bg-brand-950/40 dark:text-brand-300"
                >
                  {featured.icon}
                  Ver detalle →
                </motion.span>
              </div>
              <div className="mt-6 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand-500 via-energy-400 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </Link>
          </motion.div>
        )}

        {/* Responsive grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          className="services-grid grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3"
        >
          <AnimatePresence>
            {rest.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, stiffness: 260, damping: 20 }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="service-card group relative flex flex-col overflow-hidden rounded-2xl border theme-border bg-surface p-5 transition-[border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md hover:shadow-brand-900/5 active:scale-[0.98] dark:hover:border-brand-500/35 dark:hover:shadow-brand-950/15 sm:p-6"
                layoutId={`service-${service.slug}`}
              >
                {/* Icon with bounce on hover */}
                <motion.span
                  whileHover={{ scale: [1, 1.3, 1] }}
                  className="font-display text-[10px] tabular-nums text-foreground-muted mb-3"
                >
                  {service.icon}
                </motion.span>
                <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-brand-700 dark:group-hover:text-brand-400">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-caption sm:text-sm">
                  {service.shortDescription}
                </p>
                <span className="mt-4 text-[11px] font-display text-brand-700 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 dark:text-brand-500">
                  Explorar servicio →
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}