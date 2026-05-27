"use client";

import { TESTIMONIALS } from "@/lib/data";
import { gsap } from "@/lib/gsap-register";
import { useEffect, useRef } from "react";

export function ReviewsGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".review-card", {
        y: 56,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      const counters = statsRef.current?.querySelectorAll(".stat-number");
      counters?.forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0", 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "Proyectos exitosos", target: 350, suffix: "+" },
    { label: "Años de experiencia", target: 20, suffix: "+" },
    { label: "Clientes activos", target: 85, suffix: "+" },
    { label: "Disponibilidad promedio", target: 99, suffix: ".8%" },
  ];

  return (
    <div ref={sectionRef}>
      <div
        ref={statsRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-panel rounded-2xl p-6 text-center"
          >
            <span className="text-accent font-display text-3xl font-bold md:text-4xl">
              <span className="stat-number" data-target={stat.target}>
                0
              </span>
              {stat.suffix}
            </span>
            <p className="text-caption mt-2 text-xs uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.author}
            className="review-card glass-panel rounded-2xl p-8 flex flex-col"
          >
            <span className="text-accent mb-4 inline-block font-display text-xs font-bold">
              {t.kpi}
            </span>
            <blockquote className="text-caption mb-6 flex-1 text-sm leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <footer>
              <cite className="font-display text-sm font-semibold not-italic text-foreground">
                {t.author}
              </cite>
              <p className="text-caption mt-1 text-xs">
                {t.role}, {t.company}
              </p>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
