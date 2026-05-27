"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/lib/data";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import {
  TRANSFORMER_PHASES,
  getPhaseIndex,
  mapScrollToVideoTime,
  HERO_SCROLL_END,
  HERO_SCROLL_END_MOBILE,
  HERO_SCRUB_SMOOTH,
} from "@/lib/transformer-phases";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/videos/transformador.mp4";
const VIDEO_LERP = 0.14;

export function ScrollVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const targetTimeRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const currentPhase = TRANSFORMER_PHASES[phaseIndex];

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        gsap.from(heroTextRef.current.children, {
          opacity: 0,
          y: 28,
          duration: 1,
          stagger: 0.09,
          ease: "power2.out",
          delay: 0.1,
        });
      }

      if (hintRef.current) {
        gsap.from(hintRef.current, {
          opacity: 0,
          y: 12,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.65,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => setVideoReady(true);
    video.addEventListener("loadedmetadata", markReady);
    video.addEventListener("loadeddata", markReady);
    if (video.readyState >= 1) markReady();

    return () => {
      video.removeEventListener("loadedmetadata", markReady);
      video.removeEventListener("loadeddata", markReady);
    };
  }, []);

  useEffect(() => {
    if (!videoReady) return;

    const container = containerRef.current;
    const pin = pinRef.current;
    const video = videoRef.current;
    if (!container || !pin || !video) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    video.pause();

    let rafId = 0;
    let running = true;

    const smoothVideoFrame = () => {
      if (!running || !Number.isFinite(video.duration) || video.duration <= 0) {
        rafId = requestAnimationFrame(smoothVideoFrame);
        return;
      }

      const target = targetTimeRef.current;
      const diff = target - video.currentTime;

      if (Math.abs(diff) > 0.008) {
        video.currentTime += diff * VIDEO_LERP;
      } else if (Math.abs(diff) > 0.0005) {
        video.currentTime = target;
      }

      rafId = requestAnimationFrame(smoothVideoFrame);
    };

    rafId = requestAnimationFrame(smoothVideoFrame);

    const ctx = gsap.context(() => {
      const scrollEnd = window.matchMedia("(max-width: 767px)").matches
        ? HERO_SCROLL_END_MOBILE
        : HERO_SCROLL_END;

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: scrollEnd,
        pin: pin,
        scrub: HERO_SCRUB_SMOOTH,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          setPhaseIndex(getPhaseIndex(p));

          if (Number.isFinite(video.duration) && video.duration > 0) {
            targetTimeRef.current = mapScrollToVideoTime(p, video.duration);
          }
        },
      });

      if (heroTextRef.current) {
        gsap.to(heroTextRef.current, {
          opacity: 0,
          y: -48,
          filter: "blur(4px)",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=22%",
            scrub: 1.2,
          },
        });
      }

      if (hintRef.current) {
        gsap.to(hintRef.current, {
          opacity: 0,
          y: 12,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=12%",
            scrub: 1,
          },
        });
      }
    }, container);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [videoReady]);

  return (
    <section
      ref={containerRef}
      aria-label="Hero interactivo — ensamblaje del transformador"
      className="relative bg-surface"
    >
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden bg-surface"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover will-change-transform"
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface/75 via-surface/15 to-surface/80 dark:from-surface/80 dark:via-transparent dark:to-surface/85" />
        <div className="pointer-events-none absolute inset-0 industrial-grid opacity-20 dark:opacity-15" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(238,246,241,0.55)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(20,26,24,0.55)_100%)]" />

        <Container className="relative z-10 flex h-full items-center">
          <div
            ref={heroTextRef}
            className="max-w-3xl pt-16 will-change-[transform,opacity]"
          >
            <span className="text-accent mb-6 inline-block font-display text-[10px] uppercase tracking-[0.2em]">
              Sector Energético · Perú
            </span>

            <h1 className="heading-display mb-6 text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
              Mantenimiento especializado de{" "}
              <span className="text-gradient-energy">
                transformadores de potencia
              </span>
            </h1>

            <p className="text-body mb-10 max-w-xl text-lg leading-relaxed">
              {COMPANY.tagline}. Desplázate para recorrer el ensamblaje del
              transformador fase a fase.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/diagnostico-gratuito">
                <Button size="lg">Solicitar Diagnóstico</Button>
              </Link>
              <Link href="/servicios">
                <Button size="lg" variant="outline">
                  Conoce Nuestros Servicios
                </Button>
              </Link>
            </div>
          </div>
        </Container>

        <div
          ref={hintRef}
          className="absolute bottom-32 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-foreground-muted"
        >
          <span className="font-display text-[10px] uppercase tracking-widest">
            Desliza para ensamblar
          </span>
          <motion.span
            className="block h-10 w-px origin-top bg-gradient-to-b from-brand-600 to-transparent dark:from-brand-400"
            animate={{ scaleY: [1, 0.55, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="absolute right-6 top-1/2 z-20 hidden max-h-[70vh] -translate-y-1/2 flex-col gap-2 overflow-y-auto lg:flex">
          {TRANSFORMER_PHASES.map((phase, i) => (
            <div key={phase.id} className="flex items-center gap-3">
              <div
                className={`h-2 w-2 shrink-0 rounded-full transition-all duration-500 ease-out ${
                  i <= phaseIndex
                    ? "scale-125 bg-brand-600 shadow-[0_0_8px_rgba(22,163,74,0.5)] dark:bg-brand-500"
                    : "scale-100 bg-industrial-300 dark:bg-industrial-700"
                }`}
              />
              <span
                className={`font-display text-[10px] uppercase tracking-wider transition-colors duration-500 ${
                  i <= phaseIndex
                    ? "text-brand-800 dark:text-brand-400"
                    : "text-foreground-muted"
                }`}
              >
                {phase.label}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 z-20 w-full max-w-xl -translate-x-1/2 px-6">
          <div className="glass-panel rounded-2xl px-5 py-4 shadow-md shadow-brand-950/5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="text-accent font-display text-[10px] uppercase tracking-widest">
                Fase {phaseIndex + 1}/{TRANSFORMER_PHASES.length}
              </span>
              <span className="font-display text-[10px] text-foreground-muted">
                {Math.round(progress * 100)}%
              </span>
            </div>
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-industrial-200 dark:bg-industrial-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-700 via-brand-500 to-energy-500 transition-[width] duration-300 ease-out dark:from-brand-600 dark:via-brand-400 dark:to-energy-400"
                style={{ width: `${Math.max(2, progress * 100)}%` }}
              />
            </div>
            <p className="font-display text-sm font-semibold text-foreground">
              {currentPhase.label}
            </p>
            <p className="text-caption mt-1 text-xs leading-relaxed">
              {currentPhase.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
