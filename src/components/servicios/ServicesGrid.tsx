"use client";

import { SERVICES } from "@/lib/data";
import { gsap } from "@/lib/gsap-register";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export function ServicesGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 56,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SERVICES.map((service) => (
        <motion.div
          key={service.slug}
          whileHover={{ y: -6, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
        >
          <Link
            href={`/servicios/${service.slug}`}
            className="service-card group glass-panel block rounded-2xl p-8 h-full transition-colors duration-300 hover:border-brand-500/40"
          >
            <motion.span
              layoutId={`service-icon-${service.slug}`}
              className="text-3xl mb-4 block"
            >
              {service.icon}
            </motion.span>
            <h2 className="mb-3 font-display text-base font-semibold text-foreground transition-colors duration-200 group-hover:text-brand-800 dark:group-hover:text-brand-400">
              {service.title}
            </h2>
            <p className="text-caption text-sm leading-relaxed">
              {service.shortDescription}
            </p>
            <span className="mt-4 inline-block text-xs text-brand-800 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-brand-500">
              Ver detalle técnico →
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
