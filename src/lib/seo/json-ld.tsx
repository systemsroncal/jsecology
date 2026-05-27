import { COMPANY, FAQ_ITEMS, SERVICES } from "../data";

function safeJsonStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export function getOrganizationSchema() {
  return {
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: COMPANY.url,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    taxID: COMPANY.ruc,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle 48 Mz. W1 Lote. 9, Urb. El Pinar",
      addressLocality: "Comas, Lima",
      addressRegion: "Lima",
      addressCountry: "PE",
    },
    areaServed: { "@type": "Country", name: "Peru" },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@type": "LocalBusiness",
    name: COMPANY.name,
    url: COMPANY.url,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle 48 Mz. W1 Lote. 9, Urb. El Pinar",
      addressLocality: "Comas, Lima",
      addressCountry: "PE",
    },
  };
}

export function getFAQSchema() {
  return {
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Un solo bloque @graph — evita múltiples scripts que corrompen el layout */
export function getHomeJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getLocalBusinessSchema(),
      ...SERVICES.map((service) => ({
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        provider: { "@type": "Organization", name: COMPANY.name },
        url: `${COMPANY.url}/servicios/${service.slug}`,
      })),
      getFAQSchema(),
    ],
  };
}

export function JsonLdScript({
  data,
}: {
  data: Record<string, unknown>;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonStringify(data) }}
    />
  );
}
