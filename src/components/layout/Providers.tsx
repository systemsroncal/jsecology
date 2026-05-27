"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { PageTransitionClient } from "./PageTransitionClient";

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    const refresh = async () => {
      const { ScrollTrigger } = await import("@/lib/gsap-register");
      if (!cancelled) ScrollTrigger.refresh();
    };

    const raf = requestAnimationFrame(() => {
      void refresh();
    });
    const t1 = window.setTimeout(() => void refresh(), 400);
    const t2 = window.setTimeout(() => void refresh(), 1000);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return <PageTransitionClient key={pathname}>{children}</PageTransitionClient>;
}
