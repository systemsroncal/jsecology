"use client";

import dynamic from "next/dynamic";

const loading3d = () => null;

export const DynamicScrollVideoHero = dynamic(
  () =>
    import("@/components/home/ScrollVideoHero").then((m) => m.ScrollVideoHero),
  { ssr: false, loading: loading3d }
);

export const DynamicHeroCanvas = dynamic(
  () => import("@/components/home/HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false, loading: loading3d }
);

export const DynamicTransformerEnergyShowcase = dynamic(
  () =>
    import("@/components/home/TransformerEnergyShowcase").then(
      (m) => m.TransformerEnergyShowcase
    ),
  { ssr: false, loading: loading3d }
);

export const DynamicTransformerAssembly = dynamic(
  () =>
    import("@/components/home/TransformerAssembly").then(
      (m) => m.TransformerAssembly
    ),
  { ssr: false, loading: loading3d }
);

export const DynamicContactParticles = dynamic(
  () =>
    import("@/components/contact/ContactParticles").then(
      (m) => m.ContactParticles
    ),
  { ssr: false, loading: loading3d }
);

export const DynamicOilParticles = dynamic(
  () =>
    import("@/components/diagnostico/OilParticles").then(
      (m) => m.OilParticles
    ),
  { ssr: false, loading: loading3d }
);

export const DynamicNotFoundAnimation = dynamic(
  () =>
    import("@/components/ui/NotFoundAnimation").then(
      (m) => m.NotFoundAnimation
    ),
  { ssr: false, loading: loading3d }
);
