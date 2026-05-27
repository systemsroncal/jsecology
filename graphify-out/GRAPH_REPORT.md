# Graph Report - c:/computer-files/WEBSITES/proyectos/jsecology  (2026-05-26)

## Corpus Check
- Corpus is ~14,185 words - fits in a single context window. You may not need a graph.

## Summary
- 236 nodes · 377 edges · 24 communities (16 shown, 8 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Home UI & Leads|Home UI & Leads]]
- [[_COMMUNITY_Data & Navigation|Data & Navigation]]
- [[_COMMUNITY_Dev Dependencies|Dev Dependencies]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_Layout SEO FAQ|Layout SEO FAQ]]
- [[_COMMUNITY_Transformer Showcase|Transformer Showcase]]
- [[_COMMUNITY_Runtime Dependencies|Runtime Dependencies]]
- [[_COMMUNITY_Service Detail Pages|Service Detail Pages]]
- [[_COMMUNITY_Reviews & Clients|Reviews & Clients]]
- [[_COMMUNITY_Page Transitions|Page Transitions]]
- [[_COMMUNITY_Type Declarations|Type Declarations]]
- [[_COMMUNITY_Diagnostico Layout|Diagnostico Layout]]
- [[_COMMUNITY_Loading Fallback|Loading Fallback]]
- [[_COMMUNITY_ESLint Config|ESLint Config]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]
- [[_COMMUNITY_Tailwind Config|Tailwind Config]]
- [[_COMMUNITY_Root Metadata|Root Metadata]]

## God Nodes (most connected - your core abstractions)
1. `Container()` - 18 edges
2. `compilerOptions` - 16 edges
3. `COMPANY` - 10 edges
4. `cn()` - 9 edges
5. `createPageMetadata()` - 8 edges
6. `Button` - 7 edges
7. `SERVICES` - 7 edges
8. `getHomeJsonLdGraph()` - 6 edges
9. `scripts` - 5 edges
10. `LeadForm()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `getHomeJsonLdGraph()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/seo/json-ld.tsx
- `ServiceDetailPage()` --calls--> `NotFound()`  [INFERRED]
  src/app/servicios/[slug]/page.tsx → src/app/not-found.tsx
- `MagneticInput()` --calls--> `cn()`  [EXTRACTED]
  src/components/forms/LeadForm.tsx → src/lib/utils.ts
- `FaqPage()` --calls--> `getFAQSchema()`  [EXTRACTED]
  src/app/faq/page.tsx → src/lib/seo/json-ld.tsx
- `generateMetadata()` --calls--> `getServiceBySlug()`  [EXTRACTED]
  src/app/servicios/[slug]/page.tsx → src/lib/data.ts

## Communities (24 total, 8 thin omitted)

### Community 0 - "Home UI & Leads"
Cohesion: 0.09
Nodes (25): metadata, LeadForm(), LeadFormData, LeadFormProps, leadSchema, MagneticInput(), AboutSnippet(), LeadMagnetSection() (+17 more)

### Community 1 - "Data & Navigation"
Cohesion: 0.14
Nodes (11): COMPANY, COMPANY_CAPABILITIES, NAV_LINKS, RECENT_PROJECTS, Service, SERVICES, TIMELINE, CorporateTimeline() (+3 more)

### Community 2 - "Dev Dependencies"
Cohesion: 0.09
Nodes (21): devDependencies, autoprefixer, cross-env, eslint, eslint-config-next, postcss, tailwindcss, @types/animejs (+13 more)

### Community 3 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 4 - "Layout SEO FAQ"
Cohesion: 0.17
Nodes (15): dmSans, RootLayout(), sourceSans, FaqAccordion(), FaqPage(), metadata, Footer(), FAQ_ITEMS (+7 more)

### Community 5 - "Transformer Showcase"
Cohesion: 0.13
Nodes (8): ComponentPart, PARTS, PHASES, Flash, getPhaseIndex(), mapScrollToVideoTime(), TRANSFORMER_PHASES, TransformerPhase

### Community 6 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, animejs, framer-motion, gsap, @hookform/resolvers, @mojs/core, next, react (+8 more)

### Community 7 - "Service Detail Pages"
Cohesion: 0.18
Nodes (11): NotFound(), getServiceBySlug(), createPageMetadata(), ProcessDiagram(), ProcessDiagramProps, ProcessStep, ServiceIconBurst(), ServiceIconBurstProps (+3 more)

### Community 8 - "Reviews & Clients"
Cohesion: 0.25
Nodes (6): ClientsLogos(), ClientsLogosProps, CLIENT_LOGOS, TESTIMONIALS, metadata, ReviewsGrid()

### Community 11 - "Type Declarations"
Cohesion: 0.50
Nodes (3): AnimeParams, Burst, Html

## Knowledge Gaps
- **88 isolated node(s):** `extends`, `nextConfig`, `name`, `version`, `private` (+83 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Container()` connect `Home UI & Leads` to `Data & Navigation`, `Layout SEO FAQ`, `Transformer Showcase`, `Service Detail Pages`, `Reviews & Clients`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Dependencies` to `Dev Dependencies`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `COMPANY` connect `Data & Navigation` to `Home UI & Leads`, `Layout SEO FAQ`, `Transformer Showcase`, `Service Detail Pages`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **What connects `extends`, `nextConfig`, `name` to the rest of the system?**
  _88 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home UI & Leads` be split into smaller, more focused modules?**
  _Cohesion score 0.08562367864693446 - nodes in this community are weakly interconnected._
- **Should `Data & Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._
- **Should `Dev Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._