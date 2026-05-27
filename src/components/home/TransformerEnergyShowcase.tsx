"use client";

import { TRANSFORMER_PHASES } from "@/lib/transformer-phases";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { useEffect, useRef, useCallback } from "react";

const TRANSFORMER_IMAGE =
  "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80";

interface Flash {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
}

function drawLightning(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  alpha: number
) {
  const segments = 6;
  const points: [number, number][] = [[x1, y1]];

  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 28;
    const y = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 18;
    points.push([x, y]);
  }
  points.push([x2, y2]);

  ctx.save();
  ctx.strokeStyle = `rgba(74, 222, 128, ${alpha})`;
  ctx.lineWidth = 1.5;
  ctx.shadowColor = "rgba(251, 191, 36, 0.8)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.stroke();

  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
  ctx.lineWidth = 0.5;
  ctx.stroke();
  ctx.restore();
}

export function TransformerEnergyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashesRef = useRef<Flash[]>([]);
  const rafRef = useRef<number>(0);
  const activeRef = useRef(false);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = visualRef.current;
    if (!canvas || !wrap) return;
    const { width, height } = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, []);

  const spawnFlash = useCallback(() => {
    const wrap = visualRef.current;
    if (!wrap) return;
    const { width, height } = wrap.getBoundingClientRect();
    const cx = width * 0.5;
    const cy = height * 0.42;

    flashesRef.current.push({
      x1: cx + (Math.random() - 0.5) * width * 0.5,
      y1: Math.random() * height * 0.25,
      x2: cx + (Math.random() - 0.5) * 80,
      y2: cy + (Math.random() - 0.5) * 60,
      life: 0,
      maxLife: 12 + Math.random() * 10,
    });

    if (flashesRef.current.length > 8) flashesRef.current.shift();
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return () => window.removeEventListener("resize", resizeCanvas);
    }

    const canvas = canvasRef.current;
    if (!canvas) return () => window.removeEventListener("resize", resizeCanvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return () => window.removeEventListener("resize", resizeCanvas);

    const tick = () => {
      const wrap = visualRef.current;
      if (!wrap || !activeRef.current) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const { width, height } = wrap.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      flashesRef.current = flashesRef.current.filter((f) => {
        f.life += 1;
        const alpha = 1 - f.life / f.maxLife;
        if (alpha <= 0) return false;
        drawLightning(ctx, f.x1, f.y1, f.x2, f.y2, alpha);
        return true;
      });

      if (Math.random() < 0.08) spawnFlash();

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(rafRef.current);
    };
  }, [resizeCanvas, spawnFlash]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".energy-copy", {
        x: -32,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".energy-visual", {
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".energy-hotspot", {
        scale: 0.95,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          activeRef.current = true;
        },
        onEnterBack: () => {
          activeRef.current = true;
        },
        onLeave: () => {
          activeRef.current = false;
          flashesRef.current = [];
        },
        onLeaveBack: () => {
          activeRef.current = false;
          flashesRef.current = [];
        },
      });

      gsap.to(".energy-ring", {
        rotate: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
        scrollTrigger: {
          trigger: visualRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const hotspots = TRANSFORMER_PHASES.filter((p) =>
    ["core", "primary", "bushings", "tank", "radiators"].includes(p.id)
  );

  return (
    <section
      ref={sectionRef}
      className="section-padding overflow-hidden bg-surface pt-12 sm:pt-16 md:pt-20"
      aria-labelledby="energy-heading"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="energy-copy order-2 lg:order-1">
            <span className="font-display text-[10px] uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400">
              Exploración Técnica
            </span>
            <h2
              id="energy-heading"
              className="heading-display mt-3 text-balance text-2xl sm:text-3xl md:text-4xl"
            >
              Inspecciona cada componente crítico
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-caption md:text-base">
              Anatomía del transformador de potencia con señalización de
              componentes clave — núcleo, devanados, bushings, tanque y
              sistemas de enfriamiento.
            </p>

            <ul className="mt-8 space-y-3">
              {hotspots.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-xl border theme-border bg-surface-elevated/60 px-4 py-3"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-caption">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="energy-visual relative order-1 lg:order-2">
            <div
              ref={visualRef}
              className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border theme-border sm:aspect-square lg:max-w-none"
            >
              <Image
                src={TRANSFORMER_IMAGE}
                alt="Transformador de potencia en subestación eléctrica"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/20 to-brand-50/30 dark:from-surface/90 dark:via-surface/30 dark:to-brand-950/20" />

              <div className="energy-ring pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[72%] w-[72%] rounded-full border border-brand-400/20 dark:border-brand-500/25" />
                <div className="absolute h-[55%] w-[55%] rounded-full border border-dashed border-brand-500/15" />
              </div>

              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 z-10"
                aria-hidden="true"
              />

              {[
                { label: "AT", top: "18%", left: "50%" },
                { label: "Núcleo", top: "42%", left: "50%" },
                { label: "Radiador", top: "58%", left: "18%" },
                { label: "Tanque", top: "72%", left: "50%" },
              ].map((spot) => (
                <div
                  key={spot.label}
                  className="energy-hotspot absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ top: spot.top, left: spot.left }}
                >
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-40" />
                    <span className="relative inline-flex h-3 w-3 rounded-full border border-brand-300 bg-brand-500 shadow-[0_0_10px_rgba(74,222,128,0.7)]" />
                  </span>
                  <span className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-md border theme-border bg-surface/95 px-2 py-0.5 font-display text-[9px] uppercase tracking-wider text-foreground shadow-sm">
                    {spot.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
