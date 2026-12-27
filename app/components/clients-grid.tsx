"use client";

import { useState } from "react";
import { ClientCard } from "./client-card";
import { clients, statusLabels, statusOrder, type Status } from "@/data/clients";

type Filtre = "tous" | Status;

const tries = [...clients].sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status));
const filtres: { cle: Filtre; label: string }[] = [
  { cle: "tous", label: "Tous" },
  ...statusOrder.map((s) => ({ cle: s, label: statusLabels[s] })),
];

export function ClientsGrid() {
  const [filtre, setFiltre] = useState<Filtre>("tous");
  const visibles = filtre === "tous" ? tries : tries.filter((c) => c.status === filtre);

  return (
    <>
      <div className="filtres" role="group" aria-label="Filtrer les clients">
        {filtres.map((f) => (
          <button key={f.cle} type="button" aria-pressed={filtre === f.cle} onClick={() => setFiltre(f.cle)}>
            {f.label}
            <span className="compte">
              {f.cle === "tous" ? tries.length : tries.filter((c) => c.status === f.cle).length}
            </span>
          </button>
        ))}
      </div>
      <ul className="cartes mt-8" aria-live="polite">
        {visibles.map((c, i) => (
          <li key={`${filtre}-${c.name}`} className="grid entree" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <ClientCard client={c} />
          </li>
        ))}
        {(filtre === "tous" || filtre === "realisation") && (
          <li key={`${filtre}-bientot`} className="grid entree" style={{ animationDelay: `${Math.min(visibles.length, 8) * 40}ms` }}>
            <a href="#contact" className="carte-bientot">
              <span className="carte-nom">Bientôt votre projet ?</span>
              <span className="carte-bas">
                <span className="petit secondaire">Un site, votre référencement, vos campagnes : parlons-en.</span>
                <span className="lien petit font-medium">Me contacter</span>
              </span>
            </a>
          </li>
        )}
      </ul>
    </>
  );
}
