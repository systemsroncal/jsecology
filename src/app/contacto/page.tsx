import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { ContactoContent } from "@/components/contact/ContactoContent";

export const metadata: Metadata = createPageMetadata(
  "Contacto",
  "Contacta a JS ECOLOGY S.A.C. — Oficina y taller en Comas, Lima. Tel: 511-5573592. ventas@jsecologysac.com",
  "/contacto"
);

export default function ContactoPage() {
  return <ContactoContent />;
}
