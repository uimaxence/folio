"use client";

import { useMemo, useState } from "react";
import {
  absentToutLeJour,
  ajouterJours,
  creneauxDuJour,
  estOuvre,
  grilleMois,
  heureFr,
  jourLong,
  maintenantParis,
  moisVoisin,
  PLAGES,
  titreMois,
  type ChampsIndispo,
  type Creneau,
  type Indispo,
} from "@/lib/admin/agenda";
import type { Prospect } from "@/lib/admin/prospection";

const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Agenda({
  prospects,
  indispos,
  aPlacer,
  onAnnulerPlacement,
  onReserver,
  onBloquer,
  onDebloquer,
}: {
  prospects: Prospect[];
  indispos: Indispo[];
  aPlacer: number | null;
  onAnnulerPlacement: () => void;
  onReserver: (id: number, dateRdv: string) => void;
  onBloquer: (champs: ChampsIndispo) => Promise<boolean>;
  onDebloquer: (id: number) => void;
}) {
  // Le composant n'est monté qu'au clic sur l'onglet : l'heure est donc toujours celle du navigateur.
  const [maintenant] = useState(maintenantParis);
  const creneaux = (jour: string) =>
    creneauxDuJour(jour, indispos, prospects, maintenant);

  // Premier jour à venir qui a un créneau libre, sinon aujourd'hui.
  const [selection, setSelection] = useState(() => {
    for (let j = maintenant.jour, n = 0; n < 90; j = ajouterJours(j, 1), n++) {
      if (
        creneauxDuJour(j, indispos, prospects, maintenant).some(
          (c) => c.etat === "libre",
        )
      )
        return j;
    }
    return maintenant.jour;
  });
  const [mois, setMois] = useState(selection.slice(0, 7));
  const [choix, setChoix] = useState<string | null>(null);

  const placer =
    aPlacer !== null ? prospects.find((p) => p.id === aPlacer) : undefined;

  const aVenir = useMemo(
    () =>
      prospects
        .filter(
          (p) =>
            p.statut === "rdv_pris" &&
            p.date_rdv &&
            p.date_rdv.slice(0, 10) >= maintenant.jour,
        )
        .sort((a, b) => (a.date_rdv ?? "").localeCompare(b.date_rdv ?? "")),
    [prospects, maintenant.jour],
  );

  function choisirJour(j: string) {
    setSelection(j);
    setChoix(null);
    if (j.slice(0, 7) !== mois) setMois(j.slice(0, 7));
  }

  return (
    <div className="adm-agenda">
      {placer && (
        <p className="adm-bandeau">
          Choisissez un créneau libre pour <strong>{placer.entreprise}</strong>.
          <button
            type="button"
            className="adm-lien"
            onClick={onAnnulerPlacement}
          >
            Annuler
          </button>
        </p>
      )}

      <p className="mini secondaire adm-agenda-regle">
        Visios de 30 minutes, du lundi au vendredi,{" "}
        {PLAGES.map(([d, f]) => `${heureFr(d)} – ${heureFr(f)}`).join(" et ")}.
      </p>

      <div className="adm-agenda-corps">
        <section className="adm-cal" aria-label="Calendrier">
          <div className="adm-cal-haut">
            <button
              type="button"
              className="adm-cal-nav"
              onClick={() => setMois(moisVoisin(mois, -1))}
              aria-label="Mois précédent"
            >
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M7.5 3 4.5 6l3 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
            <h2 className="adm-sous-titre">{titreMois(mois)}</h2>
            <button
              type="button"
              className="adm-cal-nav"
              onClick={() => setMois(moisVoisin(mois, 1))}
              aria-label="Mois suivant"
            >
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M4.5 3 7.5 6l-3 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>

          <div className="adm-cal-grille" role="grid">
            {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((j) => (
              <span key={j} className="adm-cal-entete" role="columnheader">
                {j}
              </span>
            ))}
            {grilleMois(mois).map((j) => (
              <Jour
                key={j}
                jour={j}
                horsMois={j.slice(0, 7) !== mois}
                passe={j < maintenant.jour}
                aujourdhui={j === maintenant.jour}
                choisi={j === selection}
                absent={absentToutLeJour(j, indispos)}
                creneaux={creneaux(j)}
                onChoisir={() => choisirJour(j)}
              />
            ))}
          </div>
        </section>

        <Journee
          key={selection}
          jour={selection}
          creneaux={creneaux(selection)}
          indispos={indispos.filter((i) => i.jour === selection)}
          passe={selection < maintenant.jour}
          prospects={prospects}
          placer={placer}
          choix={choix}
          onChoix={setChoix}
          onReserver={(id, h) => {
            onReserver(id, `${selection}T${h}`);
            setChoix(null);
          }}
          onBloquer={onBloquer}
          onDebloquer={onDebloquer}
        />
      </div>

      <section className="adm-avenir" aria-label="Rendez-vous à venir">
        <h2 className="adm-sous-titre">Rendez-vous à venir</h2>
        {aVenir.length === 0 ? (
          <p className="mini secondaire">
            Aucun rendez-vous pour l&apos;instant.
          </p>
        ) : (
          <ol>
            {aVenir.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="adm-avenir-date"
                  onClick={() => choisirJour((p.date_rdv ?? "").slice(0, 10))}
                >
                  {majuscule(jourLong((p.date_rdv ?? "").slice(0, 10)))},{" "}
                  {heureFr((p.date_rdv ?? "").slice(11, 16))}
                </button>
                <span className="adm-avenir-nom">
                  {p.entreprise}
                  {p.interlocuteur && (
                    <span className="secondaire"> · {p.interlocuteur}</span>
                  )}
                </span>
                {p.telephone && (
                  <a
                    className="adm-avenir-tel"
                    href={`tel:${p.telephone.replace(/[^\d+]/g, "")}`}
                  >
                    {p.telephone.replace(/ /g, "\u00a0")}
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

/* ---------- une case du mois ---------- */

function Jour({
  jour,
  horsMois,
  passe,
  aujourdhui,
  choisi,
  absent,
  creneaux,
  onChoisir,
}: {
  jour: string;
  horsMois: boolean;
  passe: boolean;
  aujourdhui: boolean;
  choisi: boolean;
  absent: boolean;
  creneaux: Creneau[];
  onChoisir: () => void;
}) {
  const libres = creneaux.filter((c) => c.etat === "libre").length;
  const rdvs = creneaux.flatMap((c) => (c.etat === "rdv" ? [c] : []));
  // Un rendez-vous de 30 min qui tombe à cheval occupe deux créneaux : un seul nom par prospect.
  const noms = [...new Map(rdvs.map((c) => [c.prospect.id, c])).values()];

  let info = "";
  if (!passe && estOuvre(jour))
    info = absent ? "Absent" : libres === 0 ? "Complet" : `${libres}`;
  else if (!passe && absent) info = "Absent";

  const etiquette = `${majuscule(jourLong(jour))}${
    !passe && estOuvre(jour) && !absent
      ? `, ${libres} créneau${libres > 1 ? "x" : ""} libre${libres > 1 ? "s" : ""}`
      : ""
  }${absent ? ", absent" : ""}${noms.length ? `, ${noms.length} rendez-vous` : ""}`;

  return (
    <button
      type="button"
      role="gridcell"
      className="adm-cal-jour"
      data-hors={horsMois || undefined}
      data-passe={passe || undefined}
      data-weekend={!estOuvre(jour) || undefined}
      data-auj={aujourdhui || undefined}
      aria-selected={choisi}
      aria-label={etiquette}
      onClick={onChoisir}
    >
      <span className="adm-cal-num">{Number(jour.slice(8, 10))}</span>
      {info && (
        <span
          className="adm-cal-info"
          data-type={absent ? "absent" : libres === 0 ? "complet" : "libre"}
        >
          {info}
          {info !== "Absent" && info !== "Complet" && (
            <span className="adm-large"> libre{libres > 1 ? "s" : ""}</span>
          )}
        </span>
      )}
      {noms.length > 0 && (
        <span className="adm-cal-rdvs">
          {noms.map((c) => (
            <span key={c.prospect.id} className="adm-cal-rdv">
              <span className="adm-large">
                {heureFr(c.heure)} {c.prospect.entreprise}
              </span>
            </span>
          ))}
        </span>
      )}
    </button>
  );
}

/* ---------- le détail d'une journée ---------- */

function Journee({
  jour,
  creneaux,
  indispos,
  passe,
  prospects,
  placer,
  choix,
  onChoix,
  onReserver,
  onBloquer,
  onDebloquer,
}: {
  jour: string;
  creneaux: Creneau[];
  indispos: Indispo[];
  passe: boolean;
  prospects: Prospect[];
  placer: Prospect | undefined;
  choix: string | null;
  onChoix: (h: string | null) => void;
  onReserver: (id: number, heure: string) => void;
  onBloquer: (champs: ChampsIndispo) => Promise<boolean>;
  onDebloquer: (id: number) => void;
}) {
  const absent = indispos.some((i) => i.debut === null);
  const vus = new Set<number>();

  return (
    <section
      className="adm-journee"
      aria-label={`Créneaux du ${jourLong(jour)}`}
    >
      <h2 className="adm-sous-titre">{majuscule(jourLong(jour))}</h2>

      {!estOuvre(jour) ? (
        <p className="mini secondaire">Pas de visio le week-end.</p>
      ) : (
        <>
          {absent && !passe && (
            <p className="mini secondaire">
              Maxence est absent toute la journée.
            </p>
          )}
          <ul className="adm-creneaux">
            {creneaux.map((c) => {
              if (c.etat === "rdv") {
                const suite = vus.has(c.prospect.id);
                vus.add(c.prospect.id);
                return (
                  <li key={c.heure}>
                    <span
                      className="adm-creneau"
                      data-etat="rdv"
                      title={c.prospect.entreprise}
                    >
                      <span>{heureFr(c.heure)}</span>
                      <span className="adm-creneau-nom">
                        {suite ? "suite" : c.prospect.entreprise}
                      </span>
                    </span>
                  </li>
                );
              }
              if (c.etat === "libre")
                return (
                  <li key={c.heure}>
                    <button
                      type="button"
                      className="adm-creneau"
                      data-etat="libre"
                      aria-pressed={choix === c.heure}
                      onClick={() =>
                        onChoix(choix === c.heure ? null : c.heure)
                      }
                    >
                      {heureFr(c.heure)}
                    </button>
                  </li>
                );
              return (
                <li key={c.heure}>
                  <span
                    className="adm-creneau"
                    data-etat={c.etat}
                    aria-label={`${heureFr(c.heure)}, indisponible`}
                  >
                    {heureFr(c.heure)}
                  </span>
                </li>
              );
            })}
          </ul>
          {!passe &&
            creneaux.length > 0 &&
            !creneaux.some((c) => c.etat === "libre") &&
            !absent && (
              <p className="mini secondaire">
                Plus aucun créneau libre ce jour-là.
              </p>
            )}
        </>
      )}

      {choix && (
        <Reservation
          key={choix}
          jour={jour}
          heure={choix}
          prospects={prospects}
          placer={placer}
          onReserver={onReserver}
          onAnnuler={() => onChoix(null)}
        />
      )}

      <div className="adm-indispos">
        <h3 className="adm-indispos-titre">Indisponibilités de Maxence</h3>
        {indispos.length === 0 ? (
          <p className="mini secondaire">Aucune ce jour-là.</p>
        ) : (
          <ul>
            {indispos.map((i) => (
              <li key={i.id}>
                <span>
                  {i.debut && i.fin
                    ? `${heureFr(i.debut)} – ${heureFr(i.fin)}`
                    : "Toute la journée"}
                  {i.libelle && (
                    <span className="secondaire"> · {i.libelle}</span>
                  )}
                </span>
                <button
                  type="button"
                  className="adm-lien"
                  onClick={() => onDebloquer(i.id)}
                >
                  Retirer
                </button>
              </li>
            ))}
          </ul>
        )}
        {!passe && <Blocage jour={jour} onBloquer={onBloquer} />}
      </div>
    </section>
  );
}

function Reservation({
  jour,
  heure,
  prospects,
  placer,
  onReserver,
  onAnnuler,
}: {
  jour: string;
  heure: string;
  prospects: Prospect[];
  placer: Prospect | undefined;
  onReserver: (id: number, heure: string) => void;
  onAnnuler: () => void;
}) {
  // D'abord ceux qui n'ont pas encore de rendez-vous ; les « pas intéressés » ne sont pas proposés.
  const options = prospects
    .filter((p) => p.statut !== "pas_interesse" || p.id === placer?.id)
    .sort(
      (a, b) =>
        Number(a.statut === "rdv_pris") - Number(b.statut === "rdv_pris") ||
        a.entreprise.localeCompare(b.entreprise, "fr"),
    );
  const [id, setId] = useState<string>(placer ? String(placer.id) : "");
  const choisi = prospects.find((p) => String(p.id) === id);

  return (
    <form
      className="adm-reservation"
      onSubmit={(e) => {
        e.preventDefault();
        if (choisi) onReserver(choisi.id, heure);
      }}
    >
      <p>
        Rendez-vous le {jourLong(jour)} à {heureFr(heure)} avec :
      </p>
      <select
        aria-label="Menuisier"
        value={id}
        onChange={(e) => setId(e.target.value)}
        required
        autoFocus={!placer}
      >
        <option value="">Choisir un menuisier</option>
        {options.map((p) => (
          <option key={p.id} value={p.id}>
            {p.entreprise}
            {p.ville ? ` · ${p.ville}` : ""}
            {p.statut === "rdv_pris" && p.date_rdv
              ? " (a déjà un rendez-vous)"
              : ""}
          </option>
        ))}
      </select>
      {choisi?.statut === "rdv_pris" && choisi.date_rdv && (
        <p className="mini secondaire">
          Son rendez-vous du {jourLong(choisi.date_rdv.slice(0, 10))} à{" "}
          {heureFr(choisi.date_rdv.slice(11, 16))} sera déplacé ici.
        </p>
      )}
      <div className="adm-ajout-actions">
        <button type="submit" className="btn btn-principal" disabled={!choisi}>
          Confirmer le rendez-vous
        </button>
        <button
          type="button"
          className="btn btn-secondaire"
          onClick={onAnnuler}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

function Blocage({
  jour,
  onBloquer,
}: {
  jour: string;
  onBloquer: (champs: ChampsIndispo) => Promise<boolean>;
}) {
  const [toutLeJour, setToutLeJour] = useState(false);
  const [debut, setDebut] = useState("");
  const [fin, setFin] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const pret = toutLeJour || (debut !== "" && fin !== "" && fin > debut);

  async function valider(e: React.FormEvent) {
    e.preventDefault();
    if (!pret) return;
    setEnvoi(true);
    const ok = await onBloquer({
      jour,
      debut: toutLeJour ? null : debut,
      fin: toutLeJour ? null : fin,
      libelle: toutLeJour ? "Absent" : "",
    });
    setEnvoi(false);
    if (ok) {
      setDebut("");
      setFin("");
      setToutLeJour(false);
    }
  }

  return (
    <form className="adm-blocage" onSubmit={valider}>
      <label className="adm-case">
        <input
          type="checkbox"
          checked={toutLeJour}
          onChange={(e) => setToutLeJour(e.target.checked)}
        />
        <span>Toute la journée</span>
      </label>
      {!toutLeJour && (
        <div className="adm-blocage-heures">
          <label className="adm-champ">
            <span>De</span>
            <input
              type="time"
              step={900}
              value={debut}
              onChange={(e) => setDebut(e.target.value)}
            />
          </label>
          <label className="adm-champ">
            <span>À</span>
            <input
              type="time"
              step={900}
              value={fin}
              onChange={(e) => setFin(e.target.value)}
            />
          </label>
        </div>
      )}
      <button
        type="submit"
        className="btn btn-secondaire"
        disabled={!pret || envoi}
      >
        {envoi ? "Blocage…" : "Bloquer"}
      </button>
    </form>
  );
}
