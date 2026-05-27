import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getServiceBySlug, SERVICES, COMPANY } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServiceIconBurst } from "@/components/services/ServiceIconBurst";
import { ProcessDiagram } from "@/components/services/ProcessDiagram";
import Image from "next/image";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createPageMetadata(
    service.title,
    service.description,
    `/servicios/${slug}`
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.url,
    },
    serviceType: service.title,
    areaServed: { "@type": "Country", name: "Perú" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <article>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <Container>
            <Link
              href="/servicios"
              className="text-caption mb-6 inline-block cursor-pointer text-xs transition-colors duration-200 hover:text-brand-800 dark:hover:text-brand-400"
            >
              ← Todos los servicios
            </Link>

            <div className="flex items-start gap-6 mb-8">
              <ServiceIconBurst icon={service.icon} />
              <div>
                <h1 className="heading-display text-3xl md:text-4xl lg:text-5xl text-balance">
                  {service.title}
                </h1>
                <p className="text-caption mt-4 max-w-2xl leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Image + Description */}
        <section className="section-padding pt-0">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>

              <div>
                <h2 className="mb-4 font-display text-xl font-semibold text-foreground">
                  Descripción técnica
                </h2>
                <p className="text-body mb-8 leading-relaxed">
                  {service.description}
                </p>

                <h3 className="text-accent mb-4 font-display text-sm font-semibold uppercase tracking-wider">
                  Beneficios
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="text-body flex items-start gap-3 text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Process */}
        <section className="section-padding bg-surface-muted">
          <Container>
            <h2 className="heading-display text-2xl md:text-3xl mb-12">
              Proceso paso a paso
            </h2>
            <ProcessDiagram steps={service.process} />
          </Container>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <Container>
            <div className="glass-panel rounded-2xl p-10 md:p-16 text-center max-w-3xl mx-auto">
              <h2 className="heading-display text-2xl md:text-3xl mb-4">
                ¿Necesitas {service.title.toLowerCase()}?
              </h2>
              <p className="text-caption mx-auto mb-8 max-w-lg">
                Habla con uno de nuestros ingenieros especializados y recibe una
                evaluación personalizada para tu transformador.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contacto">
                  <Button size="lg">Hablar con un Ingeniero</Button>
                </Link>
                <Link href="/diagnostico-gratuito">
                  <Button size="lg" variant="outline">
                    Solicitar Diagnóstico
                  </Button>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
