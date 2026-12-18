import type { MetadataRoute } from "next";

const BASE_URL = "https://pixoo.dev";

type BilingualRoute = {
  en: string;
  fr: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
};

const ROUTES: BilingualRoute[] = [
  {
    en: "/",
    fr: "/fr",
    priority: 1.0,
    changeFrequency: "weekly",
  },
  {
    en: "/tools/llms-txt-checker",
    fr: "/fr/outils/verificateur-llms-txt",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    en: "/tools/website-cost-calculator",
    fr: "/fr/outils/calculateur-budget-site-web",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    en: "/guides/nextjs-seo-core-web-vitals-lead-conversion-2026",
    fr: "/fr/guides/optimiser-site-web-google-convertir-clients-2026",
    priority: 0.85,
    changeFrequency: "monthly",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-04-01");

  return ROUTES.flatMap((route) => {
    const enUrl = `${BASE_URL}${route.en === "/" ? "" : route.en}`;
    const frUrl = `${BASE_URL}${route.fr}`;
    const languages = {
      en: enUrl,
      fr: frUrl,
      "x-default": enUrl,
    };

    return [
      {
        url: enUrl,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      },
      {
        url: frUrl,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      },
    ];
  });
}
