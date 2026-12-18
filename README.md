# Next.js 16 SEO, GEO & CRO Starter

Minimal TypeScript reference for building high-converting, search- and AI-ready Next.js 16 applications — covering Google E-E-A-T, Core Web Vitals, Schema.org JSON-LD, bilingual `hreflang` sitemaps, AI search crawler rules, and low-friction inline lead capture.

Maintained by [pixoo.dev](https://pixoo.dev) (Ahmed / Solution Web Design).

---

## Included Reference Files

- [`src/app/robots.ts`](./src/app/robots.ts) — Next.js 16 `MetadataRoute.Robots` explicitly allowing `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, and `Claude-SearchBot`.
- [`src/app/sitemap.ts`](./src/app/sitemap.ts) — Clean bilingual EN/FR `MetadataRoute.Sitemap` with `alternates.languages` (`en`, `fr`, `x-default`).

---

## 2026 Next.js 16 SEO, GEO & CRO Checklist

### 1. Google E-E-A-T & Entity Trust
- Publish verifiable author profiles, real business contact details, and transparent pricing or scope estimators.
- Cross-link case studies, technical guides, and live utility tools to demonstrate first-hand engineering expertise.
- Keep canonicals and `hreflang` clusters strictly reciprocal across EN/FR routes (`en`, `fr`, `x-default`).

### 2. Core Web Vitals (LCP, INP, CLS)
- Render primary above-the-fold copy and hero media in Server Components (`LCP < 2.0s`).
- Minimize client bundle JS around interactive forms and calculators so `INP < 200ms`.
- Reserve explicit dimensions for images, embeds, and dynamic badges (`CLS < 0.05`).

### 3. Schema.org JSON-LD
- Emit clean `@graph` JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `Service`, `FAQPage`, `BreadcrumbList`) in Server Components.
- Ensure every JSON-LD entity matches visible page text and canonical URLs.

### 4. AI Search & GEO Readiness (`robots.ts` + `llms.txt`)
- Explicitly allow major search and AI retrieval user agents (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`) in [`src/app/robots.ts`](./src/app/robots.ts).
- Serve a structured `/llms.txt` and keep server TTFB fast so answer engines can index your core services and documentation reliably.
- Validate your domain with the [Free GEO & `llms.txt` Checker — with 6-bot matrix, TTFB, and copy-paste fix studio](https://pixoo.dev/tools/llms-txt-checker).

### 5. Low-Friction Inline Lead Capture (CRO)
- Replace multi-page generic forms with inline, context-aware actions (e.g., instant audit checkers, transparent budget calculators, or 2-field project scoping).
- Give visitors immediate value before asking for an email: test your site or estimate scope first with the [2026 Next.js & SaaS Budget Calculator](https://pixoo.dev/tools/website-cost-calculator).

---

## Guides & Services

- **EN Guide:** [Next.js SEO, Core Web Vitals & Lead Conversion (2026)](https://pixoo.dev/guides/nextjs-seo-core-web-vitals-lead-conversion-2026)
- **FR Guide:** [Optimiser son site web sur Google et convertir plus de clients (2026)](https://pixoo.dev/fr/guides/optimiser-site-web-google-convertir-clients-2026)
- **Free Tool:** [Free GEO & `llms.txt` Checker (6-bot matrix, TTFB & copy-paste fix studio)](https://pixoo.dev/tools/llms-txt-checker)
- **Free Tool:** [2026 Next.js & SaaS Budget Calculator](https://pixoo.dev/tools/website-cost-calculator)
- **Service:** [SEO & GEO (`llms.txt`) Technical Audit Service](https://pixoo.dev/services/seo-geo-llms-txt-audit)
- **Studio:** [pixoo.dev — Solution Web Design](https://pixoo.dev)

---

## License

[MIT](./LICENSE) © 2026 Ahmed / Solution Web Design — [pixoo.dev](https://pixoo.dev)
