"use client";

import { gsap } from "@/lib/gsap-register";
import { useEffect, useRef } from "react";

interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

interface ProcessDiagramProps {
  steps: ProcessStep[];
}

export function ProcessDiagram({ steps }: ProcessDiagramProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        x: -40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".process-line", {
        scaleY: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      <div className="process-line absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-brand-500/50 to-transparent origin-top hidden md:block" />

      <div className="space-y-8">
        {steps.map((step) => (
          <div key={step.step} className="process-step flex gap-6 items-start">
            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-500/50 bg-brand-50 font-display text-sm font-bold text-brand-800 dark:bg-brand-950/50 dark:text-brand-400">
              {step.step}
            </div>
            <div>
              <h4 className="mb-2 font-display text-base font-semibold text-foreground">
                {step.title}
              </h4>
              <p className="text-caption text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
