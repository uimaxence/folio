import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/accompagnement`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/menuisiers`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/clients/boost`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    ...projects.map((p) => ({
      url: `${site.url}/realisations/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${site.url}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
