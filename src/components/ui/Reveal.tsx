"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";
import {
  fadeUp,
  revealTransition,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={revealTransition(delay)}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
};

export function Stagger({ children, className, as = "div" }: StaggerProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    if (as === "ul") return <ul className={className}>{children}</ul>;
    if (as === "section") return <section className={className}>{children}</section>;
    return <div className={className}>{children}</div>;
  }

  if (as === "ul") {
    return (
      <motion.ul
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        {children}
      </motion.ul>
    );
  }

  if (as === "section") {
    return (
      <motion.section
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        {children}
      </motion.section>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    if (as === "li") return <li className={className}>{children}</li>;
    if (as === "article") return <article className={className}>{children}</article>;
    return <div className={className}>{children}</div>;
  }

  if (as === "li") {
    return (
      <motion.li className={className} variants={fadeUp} transition={revealTransition()}>
        {children}
      </motion.li>
    );
  }

  if (as === "article") {
    return (
      <motion.article className={className} variants={fadeUp} transition={revealTransition()}>
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div className={className} variants={fadeUp} transition={revealTransition()}>
      {children}
    </motion.div>
  );
}
