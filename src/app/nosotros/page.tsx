import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { NosotrosContent } from "@/components/nosotros/NosotrosContent";

export const metadata: Metadata = createPageMetadata(
  "Nosotros",
  "JS ECOLOGY S.A.C. — Líder en mantenimiento de transformadores de potencia con experiencia profunda en diseño, desarrollo y operación de transformadores.",
  "/nosotros"
);

export default function NosotrosPage() {
  return <NosotrosContent />;
}
