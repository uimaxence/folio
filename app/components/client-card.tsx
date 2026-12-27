"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import type { Client } from "@/data/clients";
import { fr } from "@/lib/texte";

/**
 * Recto : nom, métier et ville, services, statut. Verso : ce que je fais, puis les chiffres.
 * La carte se retourne au survol (souris), au toucher (un second toucher la referme) et au focus clavier.
 * Le verso reste dans le DOM : les lecteurs d'écran le lisent à la suite du recto.
 */
export function ClientCard({ client: c }: { client: Client }) {
  const [touchee, setTouchee] = useState(false);
  const [clavier, setClavier] = useState(false);
  const id = useId();
  const retournee = touchee || clavier;
  const capture = c.showSite && c.image ? c.image : null;

  return (
    <article
      className={`carte ${c.status === "accompagnement" ? "carte-en-cours" : ""}`}
      data-retournee={retournee}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        // À la souris, le survol suffit : le clic ne doit pas figer la carte retournée.
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        setTouchee((v) => !v);
      }}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setClavier(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setClavier(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setClavier(false);
          setTouchee(false);
        }
      }}
    >
      <div className="carte-pivot">
        <div className={`carte-face carte-recto ${capture ? "" : "carte-typo"}`}>
          {capture && (
            <div className="carte-capture">
              <Image src={capture} alt="" fill sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw" />
            </div>
          )}
          <div className="carte-corps">
            <div>
              <h3 className="carte-nom">{c.name}</h3>
              {(c.trade || c.city) && (
                <p className="petit secondaire mt-2">
                  {fr(c.trade)}
                  {c.trade && c.city && ", "}
                  <span className="whitespace-nowrap">{c.city}</span>
                </p>
              )}
            </div>
            <div className="carte-bas">
              <ul className="etiquettes" aria-label="Services">
                {c.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="carte-statut">
                {c.status === "accompagnement" && (
                  <span className="en-cours">
                    <span className="pastille" aria-hidden />
                    Accompagnement en cours
                  </span>
                )}
                {c.status === "maintenance" && <span className="secondaire">Maintenance</span>}
                <button type="button" className="carte-detail" aria-expanded={retournee} aria-controls={id}>
                  Détail<span className="sr"> : {c.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id={id} className="carte-face carte-verso">
          <div>
            <p className="mini secondaire">
              {c.name}
              {c.since && <> · {c.since}</>}
            </p>
            <ul className="tirets petit mt-4">
              {c.work.map((w) => (
                <li key={w}>{fr(w)}</li>
              ))}
            </ul>
          </div>
          {c.metrics.length > 0 && (
            <dl className="chiffres">
              {c.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{fr(m.label)}</dt>
                  <dd>{fr(m.value)}</dd>
                </div>
              ))}
            </dl>
          )}
          {(c.caseStudy || (c.showSite && c.url)) && (
            <p className="carte-liens">
              {c.caseStudy && (
                <Link href={c.caseStudy} className="lien">
                  Voir le travail
                </Link>
              )}
              {c.showSite && c.url && (
                <a href={c.url} target="_blank" rel="noreferrer noopener" className="lien">
                  Voir le site
                </a>
              )}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
