"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/lib/data";
import { gsap, ScrollTrigger } from "@/lib/gsap-register";
import { syncScrubVideo } from "@/lib/scroll-video-scrub";
import {
  TRANSFORMER_PHASES,
  getPhaseIndex,
  getPhasePosition,
  getHeroScrollEnd,
} from "@/lib/transformer-phases";
import Link from "next/link";
import { motion } from "motion/react";
import { HeroParticleBackground } from "./HeroParticleBackground";
import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/videos/transformador.mp4";

export function ScrollVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const phaseNumRef = useRef<HTMLSpanElement>(null);
  const phaseLabelRef = useRef<HTMLParagraphElement>(null);
  const phaseDescRef = useRef<HTMLParagraphElement>(null);
  const phaseListRef = useRef<HTMLDivElement>(null);
  const lastPhaseRef = useRef(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const currentPhase = TRANSFORMER_PHASES[phaseIndex];

  const updatePhaseRail = (position: number) => {
    if (!phaseListRef.current) return;

    phaseListRef.current
      .querySelectorAll<HTMLElement>("[data-phase-idx]")
      .forEach((el) => {
        const idx = Number(el.dataset.phaseIdx);
        const fill = Math.max(0, Math.min(1, position - idx));
        const scale = 0.9 + fill * 0.35;
        el.style.transform = `scale(${scale})`;
        el.style.opacity = String(0.35 + fill * 0.65);
      });

    phaseListRef.current
      .querySelectorAll<HTMLElement>("[data-phase-label]")
      .forEach((el) => {
        const idx = Number(el.dataset.phaseLabel);
        const fill = Math.max(0, Math.min(1, position - idx));
        el.style.opacity = String(0.4 + fill * 0.6);
      });
  };

  const updateScrollUI = (progress: number) => {
    const pct = Math.round(progress * 100);
    const position = getPhasePosition(progress);
    const phaseIdx = getPhaseIndex(progress);

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress)})`;
    }
    if (progressPctRef.current) {
      progressPctRef.current.textContent = `${pct}%`;
    }

    updatePhaseRail(position);

    if (phaseIdx !== lastPhaseRef.current) {
      lastPhaseRef.current = phaseIdx;
      const phase = TRANSFORMER_PHASES[phaseIdx];

      if (phaseNumRef.current) {
        phaseNumRef.current.textContent = `Fase ${phaseIdx + 1}/${TRANSFORMER_PHASES.length}`;
      }
      if (phaseLabelRef.current) {
        phaseLabelRef.current.textContent = phase.label;
      }
      if (phaseDescRef.current) {
        phaseDescRef.current.textContent = phase.description;
      }

      setPhaseIndex(phaseIdx);
    }
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        gsap.from(heroTextRef.current.children, {
          opacity: 0,
          y: 40, // Starting position
          duration: 1.2,
          stagger: {
            amount: 0.15,
            from: "random", // More organic feel
            ease: "power2.out"
          },
          ease: "elastic.out(0.8, 0.3)", // Emil Kowalski: organic, physical-feeling
        });
      }

      if (hintRef.current) {
        gsap.from(hintRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "elastic.out(0.5, 0.3)", // Emil Kowalski: ease-out curves only
          delay: 0.7,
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

    const updateScrollUI = (progress: number) => {
      const pct = Math.round(progress * 100);
      const position = getPhasePosition(progress);
      const phaseIdx = getPhaseIndex(progress);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress)})`;
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = `${pct}%`;
      }

      updatePhaseRail(position);

      if (phaseIdx !== lastPhaseRef.current) {
        lastPhaseRef.current = phaseIdx;
        const phase = TRANSFORMER_PHASES[phaseIdx];

        if (phaseNumRef.current) {
          phaseNumRef.current.textContent = `Fase ${phaseIdx + 1}/${TRANSFORMER_PHASES.length}`;
        }
        if (phaseLabelRef.current) {
          phaseLabelRef.current.textContent = phase.label;
        }
        if (phaseDescRef.current) {
          phaseDescRef.current.textContent = phase.description;
        }

        setPhaseIndex(phaseIdx);
      }
    };

    const ctx = gsap.context(() => {
      const scrollEnd = getHeroScrollEnd(
        window.matchMedia("(max-width: 767px)").matches
      );

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: scrollEnd,
        pin: pin,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          updateScrollUI(progress);
          syncScrubVideo(video, progress);
        },
      });

      if (heroTextRef.current) {
        gsap.to(heroTextRef.current, {
          opacity: 0,
          y: -40,
          ease: "power1.inOut",
          force3D: true,
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=22%",
            scrub: true,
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
            scrub: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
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
        <HeroParticleBackground />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover [transform:translateZ(0)]"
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
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div
          ref={phaseListRef}
          className="absolute right-6 top-1/2 z-20 hidden max-h-[70vh] -translate-y-1/2 flex-col gap-2 overflow-y-auto lg:flex"
        >
          {TRANSFORMER_PHASES.map((phase, i) => (
            <div key={phase.id} className="flex items-center gap-3">
              <div
                data-phase-idx={i}
                className={`h-2 w-2 shrink-0 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(22,163,74,0.5)] dark:bg-brand-500 ${
                  i <= phaseIndex ? "opacity-100" : "opacity-35"
                }`}
              />
              <span
                data-phase-label={i}
                className={`font-display text-[10px] uppercase tracking-wider ${
                  i <= phaseIndex
                    ? "text-brand-800 opacity-100 dark:text-brand-400"
                    : "text-foreground-muted opacity-40"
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
              <span
                ref={phaseNumRef}
                className="text-accent font-display text-[10px] uppercase tracking-widest"
              >
                Fase {phaseIndex + 1}/{TRANSFORMER_PHASES.length}
              </span>
              <span
                ref={progressPctRef}
                className="font-display text-[10px] text-foreground-muted"
              >
                0%
              </span>
            </div>
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-industrial-200 dark:bg-industrial-800">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-[0.02] rounded-full bg-gradient-to-r from-brand-700 via-brand-500 to-energy-500 dark:from-brand-600 dark:via-brand-400 dark:to-energy-400 [transform:translateZ(0)]"
              />
            </div>
            <p
              ref={phaseLabelRef}
              className="font-display text-sm font-semibold text-foreground"
            >
              {currentPhase.label}
            </p>
            <p
              ref={phaseDescRef}
              className="text-caption mt-1 text-xs leading-relaxed"
            >
              {currentPhase.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
