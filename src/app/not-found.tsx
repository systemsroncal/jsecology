import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DynamicNotFoundAnimation } from "@/lib/dynamic-imports";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center section-padding pt-32">
      <Container className="text-center">
        <DynamicNotFoundAnimation />
        <span className="font-display text-8xl font-bold text-industrial-800 block mt-8">
          404
        </span>
        <h1 className="heading-display text-2xl md:text-3xl mt-4 mb-4">
          Transformador desconectado
        </h1>
        <p className="text-industrial-400 max-w-md mx-auto mb-8">
          La página que buscas no existe o ha sido movida. Verifica la URL o
          regresa al inicio.
        </p>
        <Link href="/">
          <Button>Volver al inicio</Button>
        </Link>
      </Container>
    </section>
  );
}
