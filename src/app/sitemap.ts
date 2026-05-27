import type { MetadataRoute } from "next";
import { COMPANY, SERVICES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.url;

  const staticPages = [
    "",
    "/nosotros",
    "/servicios",
    "/faq",
    "/reviews",
    "/contacto",
    "/diagnostico-gratuito",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const servicePages = SERVICES.map((service) => ({
    url: `${baseUrl}/servicios/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages];
}
