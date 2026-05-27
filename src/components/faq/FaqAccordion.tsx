"use client";

import { FAQ_ITEMS } from "@/lib/data";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { EASE_OUT } from "@/lib/motion";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const toggle = async (index: number) => {
    const newIndex = openIndex === index ? null : index;
    setOpenIndex(newIndex);

    try {
      const anime = (await import("animejs")).default;
      const icon = iconRefs.current[index];
      if (icon) {
        anime({
          targets: icon,
          rotate: newIndex === index ? 45 : 0,
          scale: [1, 1.15, 1],
          duration: 350,
          easing: "easeOutElastic(1, .8)",
        });
      }
    } catch {
      // fallback
    }
  };

  return (
    <Stagger className="space-y-3">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <StaggerItem key={index} as="article">
            <div
              className={cn(
                "overflow-hidden rounded-xl border transition-[border-color,box-shadow,transform] duration-300 ease-out",
                isOpen
                  ? "border-brand-300 bg-surface-elevated shadow-sm dark:border-brand-500/30 dark:bg-surface-elevated/80"
                  : "theme-border bg-surface-elevated/50 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-sm dark:bg-surface-elevated/30 dark:hover:border-brand-500/20"
              )}
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left btn-press"
                aria-expanded={isOpen}
              >
                <span className="font-display text-sm font-medium text-foreground">
                  {item.question}
                </span>
                <span
                  ref={(el) => {
                    iconRefs.current[index] = el;
                  }}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border theme-border text-foreground-muted text-lg leading-none transition-colors duration-200"
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                      transition: {
                        height: { duration: 0.35, ease: EASE_OUT },
                        opacity: { duration: 0.25, ease: EASE_OUT, delay: 0.05 },
                      },
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                      transition: {
                        height: { duration: 0.3, ease: EASE_OUT },
                        opacity: { duration: 0.15 },
                      },
                    }}
                  >
                    <div className="px-6 pb-5">
                      <p className="text-sm leading-relaxed text-caption">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
