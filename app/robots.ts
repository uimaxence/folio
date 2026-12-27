import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // L'espace privé n'est jamais exploré (il porte aussi noindex, nofollow).
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
