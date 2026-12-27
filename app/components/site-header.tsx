"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { site, telHref } from "@/lib/site";

const ancres = [
  { id: "services", label: "Services" },
  { id: "clients", label: "Clients" },
  { id: "contact", label: "Contact" },
];

/**
 * Fin, fixe, fond blanc. Deux détails le sortent du plat : le filet du bas n'apparaît qu'une fois la page
 * défilée, et un trait suit la section en cours de lecture. Sous 768 px, il reste le logo et le bouton.
 */
export function SiteHeader() {
  const [defile, setDefile] = useState(false);
  const [actif, setActif] = useState<string | null>(null);

  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 8);
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });

    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActif(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const sections = document.querySelectorAll("main section[id]");
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", surDefilement);
      io.disconnect();
    };
  }, []);

  return (
    <header className="entete" data-defile={defile}>
      <div className="conteneur h-full flex items-center justify-between gap-6">
        <Link href="/" className="entete-marque" aria-label={`${site.name}, accueil`}>
          <Logo className="h-7 w-auto" />
          <span className="hidden sm:flex flex-col">
            <span className="text-[14px] font-medium leading-[1.2]">{site.name}</span>
            <span className="hidden lg:block text-[12px] leading-[1.3] secondaire">{site.accroche}</span>
          </span>
        </Link>
        <div className="flex items-center gap-8 h-full">
          <nav aria-label="Navigation principale" className="hidden md:flex items-stretch gap-8 h-full">
            {ancres.map((a) => (
              <Link key={a.id} href={`/#${a.id}`} aria-current={actif === a.id ? "true" : undefined}>
                {a.label}
              </Link>
            ))}
          </nav>
          {site.telephone && (
            <a href={telHref} className="entete-tel hidden lg:block">
              {site.telephone.replace(/ /g, "\u00a0")}
            </a>
          )}
          <Link href="/#contact" className="btn btn-principal">
            Me contacter
          </Link>
        </div>
      </div>
    </header>
  );
}
