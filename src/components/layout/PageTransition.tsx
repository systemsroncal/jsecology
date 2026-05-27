"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { pageTransition } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}
