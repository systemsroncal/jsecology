import { AboutSnippet } from "@/components/home/AboutSnippet";
import { LeadMagnetSection } from "@/components/home/LeadMagnetSection";
import { SocialProof } from "@/components/home/SocialProof";
import { ServicesBento } from "@/components/home/ServicesBento";
import { getHomeJsonLdGraph, JsonLdScript } from "@/lib/seo/json-ld";
import {
  DynamicScrollVideoHero,
  DynamicTransformerEnergyShowcase,
} from "@/lib/dynamic-imports";

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getHomeJsonLdGraph()} />

      <DynamicScrollVideoHero />

      <DynamicTransformerEnergyShowcase />

      <ServicesBento />
      <AboutSnippet />
      <LeadMagnetSection />
      <SocialProof />
    </>
  );
}
