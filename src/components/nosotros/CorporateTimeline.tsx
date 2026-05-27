"use client";

import { TIMELINE } from "@/lib/data";
import { gsap } from "@/lib/gsap-register";
import { useEffect, useRef } from "react";

export function CorporateTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".timeline-item", {
        x: (i) => (i % 2 === 0 ? -48 : 48),
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-8">
      <div className="absolute left-1/2 top-0 bottom-0 hidden w-px bg-industrial-200 dark:bg-industrial-800 md:block" />

      <div className="space-y-12">
        {TIMELINE.map((item, i) => (
          <div
            key={item.year}
            className={`timeline-item flex flex-col md:flex-row items-center gap-6 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
              <span className="text-accent font-display text-2xl font-bold">
                {item.year}
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-caption mt-2 inline-block max-w-sm text-sm">
                {item.description}
              </p>
            </div>

            <div className="relative z-10 h-4 w-4 rounded-full bg-brand-500 border-4 border-surface shrink-0" />

            <div className="flex-1 hidden md:block" />
          </div>
        ))}
      </div>
    </section>
  );
}
