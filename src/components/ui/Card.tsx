"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

type CardProps = HTMLMotionProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return (
    <motion.div
      className={cn("transition-shadow duration-300 ease-out", className)}
      whileHover={{
        y: -4,
        boxShadow:
          "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      }}
      whileTap={{ scale: 0.97 }}
      {...props}
    />
  );
}
