"use client";

import { COMPANY, NAV_LINKS, SERVICES } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t theme-border bg-surface-muted industrial-grid">
      <Container className="section-padding">
        <Stagger className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="lg:col-span-1">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-600/20">
                <span className="font-display text-lg font-bold text-brand-700 dark:text-brand-400">
                  JS
                </span>
              </div>
              <div>
                <span className="font-display text-sm font-semibold text-foreground">
                  {COMPANY.shortName}
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-foreground-muted">
                  SAC
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-caption">
              {COMPANY.tagline}. Soluciones integrales para el sector energético
              en Perú y Latinoamérica.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Navegación
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="cursor-pointer text-sm text-caption transition-colors duration-200 ease-out hover:text-brand-700 dark:hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Servicios
            </h3>
            <ul className="space-y-3">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="line-clamp-1 cursor-pointer text-sm text-caption transition-colors duration-200 ease-out hover:text-brand-700 dark:hover:text-brand-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Contacto
            </h3>
            <address className="space-y-4 text-sm not-italic text-caption">
              <div>
                <span className="mb-1 block text-[10px] uppercase tracking-widest text-foreground-muted">
                  {COMPANY.office.label}
                </span>
                <p>{COMPANY.office.address}</p>
              </div>
              <div>
                <span className="mb-1 block text-[10px] uppercase tracking-widest text-foreground-muted">
                  {COMPANY.workshop.label}
                </span>
                <p>{COMPANY.workshop.address}</p>
              </div>
              <p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="cursor-pointer transition-colors duration-200 hover:text-brand-700 dark:hover:text-brand-400"
                >
                  {COMPANY.email}
                </a>
              </p>
              <div className="space-y-1">
                {COMPANY.phones.map((phone) => (
                  <p key={phone}>
                    <a
                      href={`tel:+51${phone.replace(/^511-?/, "")}`}
                      className="cursor-pointer transition-colors duration-200 hover:text-brand-700 dark:hover:text-brand-400"
                    >
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
              <p className="text-foreground-muted">RUC: {COMPANY.ruc}</p>
            </address>
          </StaggerItem>
        </Stagger>

        <StaggerItem className="mt-16 flex flex-col items-center justify-between gap-4 border-t theme-border pt-8 sm:flex-row">
          <p className="text-xs text-foreground-muted">
            © {new Date().getFullYear()} {COMPANY.name}. Todos los derechos
            reservados.
          </p>
          <Link
            href="/diagnostico-gratuito"
            className="cursor-pointer text-xs text-brand-700 transition-colors duration-200 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Solicita un Análisis de Aceite In Situ →
          </Link>
        </StaggerItem>
      </Container>
    </footer>
  );
}
