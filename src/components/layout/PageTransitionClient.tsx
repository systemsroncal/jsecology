"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import { pageTransition } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface PageTransitionClientProps {
  children: ReactNode;
}

export function PageTransitionClient({ children }: PageTransitionClientProps) {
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