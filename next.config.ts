import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Espace privé : jamais indexé, jamais mis en cache.
    const prive = [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
    ];
    return [
      { source: "/admin/:path*", headers: prive },
      { source: "/api/admin/:path*", headers: prive },
    ];
  },
  async redirects() {
    // Anciennes URL du site en trois pages. 301 explicite (DESIGN.md §11).
    return [
      { source: "/referencement-local", destination: "/accompagnement", statusCode: 301 },
      { source: "/performance", destination: "/", statusCode: 301 },
      { source: "/realisations", destination: "/#clients", statusCode: 301 },
      // Boost a sa page dédiée depuis la refonte de décembre 2026.
      { source: "/realisations/joinboost", destination: "/clients/boost", statusCode: 301 },
      { source: "/etudes-de-cas/fenetres-sur-loir", destination: "/realisations/fenetres-sur-loir", statusCode: 301 },
      { source: "/etudes-de-cas/:path*", destination: "/#clients", statusCode: 301 },
      { source: "/design", destination: "/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
