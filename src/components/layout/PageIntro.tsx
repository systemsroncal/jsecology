"use client";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  className,
}: PageIntroProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <Reveal delay={0}>
        <span className="text-accent font-display text-[10px] uppercase tracking-widest">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="heading-display mt-3 max-w-3xl text-balance text-4xl md:text-5xl">
          {title}
        </h1>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-caption md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
