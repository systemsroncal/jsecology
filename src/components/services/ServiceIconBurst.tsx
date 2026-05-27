"use client";

import { useRef, useCallback } from "react";

interface ServiceIconBurstProps {
  icon: string;
  className?: string;
}

export function ServiceIconBurst({ icon, className = "" }: ServiceIconBurstProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = useCallback(async () => {
    if (!containerRef.current) return;
    try {
      const mojs = await import("@mojs/core");
      const burst = new mojs.Burst({
        parent: containerRef.current,
        radius: { 0: 30 },
        count: 6,
        children: {
          shape: "circle",
          fill: ["#22c55e", "#4ade80"],
          radius: 3,
          duration: 600,
          easing: "quad.out",
        },
      });
      burst.play();
    } catch {
      // mojs fallback
    }
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className={`relative inline-flex items-center justify-center text-3xl cursor-default ${className}`}
      role="img"
      aria-hidden="true"
    >
      {icon}
    </div>
  );
}
