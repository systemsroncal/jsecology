"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const leadSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre completo"),
  company: z.string().min(2, "Ingresa el nombre de tu empresa"),
  email: z.string().email("Ingresa un correo electrónico válido"),
  phone: z.string().min(9, "Ingresa un teléfono válido"),
  message: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  compact?: boolean;
}

function MagneticInput({
  label,
  error,
  ...props
}: {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLLabelElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current || !labelRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    labelRef.current.style.transform = `translate(${x * 0.03}px, ${y * 0.03}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (labelRef.current) {
      labelRef.current.style.transform = "translate(0, 0)";
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <label
        ref={labelRef}
        htmlFor={props.id}
        className="text-caption mb-2 block text-xs font-display pointer-events-none"
      >
        {label}
      </label>
      <input
        ref={inputRef}
        {...props}
        className={cn(
          "w-full rounded-lg border theme-border bg-surface px-4 py-3 text-sm text-foreground",
          "placeholder:text-foreground-muted transition-colors duration-200 ease-out",
          "focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:ring-offset-0",
          error ? "border-red-500/60 shake-field" : ""
        )}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0.95, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-xs text-red-400"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

export function LeadForm({
  title = "Contacto",
  subtitle,
  ctaText = "Enviar solicitud",
  compact = false,
}: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const submitRef = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const shakeFields = useCallback(async () => {
    const fields = document.querySelectorAll(".shake-field");
    if (fields.length === 0) return;

    const anime = (await import("animejs")).default;
    anime({
      targets: ".shake-field",
      translateX: [0, -8, 8, -6, 6, -3, 3, 0],
      duration: 500,
      easing: "easeOutElastic(1, .6)",
    });
  }, []);

  const burstSubmit = useCallback(async () => {
    if (!submitRef.current) return;
    try {
      const mojs = await import("@mojs/core");
      const burst = new mojs.Burst({
        parent: submitRef.current,
        radius: { 0: 40 },
        count: 8,
        children: {
          shape: "circle",
          fill: ["#22c55e", "#4ade80", "#fbbf24"],
          radius: 4,
          duration: 800,
          easing: "quad.out",
        },
      });
      burst.play();
    } catch {
      // mojs optional fallback
    }
  }, []);

  const onSubmit = async (data: LeadFormData) => {
    if (Object.keys(errors).length > 0) {
      await shakeFields();
      return;
    }

    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1500));

    console.log("Lead submitted:", data);
    await burstSubmit();
    setStatus("success");
    reset();
  };

  const onError = () => {
    shakeFields();
  };

  return (
    <div>
      {!compact && (
        <div className="mb-6">
          <h3 className="font-display text-xl font-semibold text-foreground">{title}</h3>
          {subtitle && (
            <p className="text-caption mt-1 text-sm">{subtitle}</p>
          )}
        </div>
      )}

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0.95, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.95, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="text-center py-8"
          >
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-600/20 border border-brand-500/30 mb-4">
              <span className="text-2xl">✓</span>
            </div>
            <h4 className="mb-2 font-display text-lg text-foreground">
              ¡Solicitud enviada!
            </h4>
            <p className="text-caption text-sm">
              Un ingeniero se comunicará contigo en menos de 24 horas.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="text-accent mt-4 cursor-pointer text-sm transition-colors duration-200 hover:text-brand-600 dark:hover:text-brand-300"
            >
              Enviar otra solicitud
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit, onError)}
            className="space-y-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0.95 }}
          >
            <div className={compact ? "space-y-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
              <MagneticInput
                id="name"
                label="Nombre completo"
                placeholder="Juan Pérez"
                error={errors.name?.message}
                {...register("name")}
              />
              <MagneticInput
                id="company"
                label="Empresa"
                placeholder="Empresa S.A.C."
                error={errors.company?.message}
                {...register("company")}
              />
              <MagneticInput
                id="email"
                label="Correo electrónico"
                type="email"
                placeholder="correo@empresa.com"
                error={errors.email?.message}
                {...register("email")}
              />
              <MagneticInput
                id="phone"
                label="Teléfono"
                type="tel"
                placeholder="+51 999 999 999"
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>

            {!compact && (
              <div>
                <MagneticInput
                  id="message"
                  label="Mensaje (opcional)"
                  placeholder="Describe tu necesidad..."
                  {...register("message")}
                />
              </div>
            )}

            <Button
              ref={submitRef}
              type="submit"
              className="w-full"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Enviando..." : ctaText}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
