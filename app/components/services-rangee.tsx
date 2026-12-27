"use client";

import { useEffect, useState } from "react";

const DUREE = 3600;

/**
 * Les quatre services du hero. Ils défilent seuls : un trait se remplit au-dessus du service en cours,
 * et sa phrase s'affiche dessous. Au survol ou au focus, le défilement s'arrête sur le service pointé.
 * Avec « réduire les animations », rien ne défile : le premier service reste affiché, le survol fonctionne.
 */
export function ServicesRangee({ services }: { services: { titre: string; ligne: string }[] }) {
  const [actif, setActif] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActif((i) => (i + 1) % services.length), DUREE);
    return () => clearInterval(t);
  }, [pause, services.length]);

  return (
    <div
      onMouseLeave={() => setPause(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPause(false);
      }}
    >
      <ul className="rangee" data-pause={pause} style={{ "--duree": `${DUREE}ms` } as React.CSSProperties}>
        {services.map((s, i) => (
          <li key={s.titre} data-actif={i === actif}>
            <a
              href="#services"
              onMouseEnter={() => {
                setActif(i);
                setPause(true);
              }}
              onFocus={() => {
                setActif(i);
                setPause(true);
              }}
            >
              {s.titre}
            </a>
          </li>
        ))}
      </ul>
      <p key={actif} className="rangee-texte entree" aria-live="off">
        {services[actif].ligne}
      </p>
    </div>
  );
}
