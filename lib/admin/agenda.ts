/* Agenda de Maxence : indisponibilités et créneaux de visio proposés aux menuisiers.
   Partagé entre le serveur (validation) et l'interface (calcul des créneaux). Aucune dépendance.
   Toutes les heures sont celles de Paris, manipulées en texte (AAAA-MM-JJ, HH:MM). */

import type { Prospect } from "./prospection";

/** Plages où Maxence prend des visios, du lundi au vendredi. */
export const PLAGES: readonly (readonly [string, string])[] = [
  ["09:00", "12:00"],
  ["14:00", "18:00"],
];
/** Durée d'une visio, et pas de la grille des créneaux, en minutes. */
export const DUREE_RDV = 30;

export type Indispo = {
  id: number;
  jour: string; // AAAA-MM-JJ
  debut: string | null; // HH:MM, null = toute la journée
  fin: string | null; // HH:MM
  libelle: string;
};

export type ChampsIndispo = Omit<Indispo, "id">;

/* ---------- heures et jours ---------- */

export const minutes = (h: string): number =>
  Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));
export const heure = (m: number): string =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const versDate = (jour: string) => new Date(`${jour}T00:00:00Z`);
const versJour = (d: Date) => d.toISOString().slice(0, 10);

export function ajouterJours(jour: string, n: number): string {
  const d = versDate(jour);
  d.setUTCDate(d.getUTCDate() + n);
  return versJour(d);
}

/** 0 = lundi … 6 = dimanche. */
export const jourSemaine = (jour: string): number =>
  (versDate(jour).getUTCDay() + 6) % 7;
export const estOuvre = (jour: string): boolean => jourSemaine(jour) < 5;

/** Les jours affichés pour un mois (AAAA-MM) : du lundi qui précède le 1er au dimanche qui suit la fin. */
export function grilleMois(mois: string): string[] {
  const premier = `${mois}-01`;
  const debut = ajouterJours(premier, -jourSemaine(premier));
  const d = versDate(premier);
  d.setUTCMonth(d.getUTCMonth() + 1, 0);
  const dernier = versJour(d);
  const fin = ajouterJours(dernier, 6 - jourSemaine(dernier));
  const jours: string[] = [];
  for (let j = debut; j <= fin; j = ajouterJours(j, 1)) jours.push(j);
  return jours;
}

export function moisVoisin(mois: string, n: number): string {
  const d = versDate(`${mois}-01`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return versJour(d).slice(0, 7);
}

const MOIS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];
const JOURS = [
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
];

export const titreMois = (mois: string): string => {
  const nom = MOIS[Number(mois.slice(5, 7)) - 1];
  return `${nom.charAt(0).toUpperCase()}${nom.slice(1)} ${mois.slice(0, 4)}`;
};

/** « lundi 11 janvier » */
export const jourLong = (jour: string): string =>
  `${JOURS[jourSemaine(jour)]} ${Number(jour.slice(8, 10))}${jour.slice(8, 10) === "01" ? "er" : ""} ${MOIS[Number(jour.slice(5, 7)) - 1]}`;

/** « 14 h 30 » */
export const heureFr = (h: string): string =>
  `${Number(h.slice(0, 2))}\u00a0h${h.slice(3, 5) === "00" ? "" : `\u00a0${h.slice(3, 5)}`}`;

/** Date et heure de Paris, maintenant. */
export function maintenantParis(): { jour: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const v = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return {
    jour: `${v("year")}-${v("month")}-${v("day")}`,
    minutes: Number(v("hour")) * 60 + Number(v("minute")),
  };
}

/* ---------- créneaux ---------- */

export type Creneau =
  | { heure: string; etat: "libre" }
  | { heure: string; etat: "passe" }
  | { heure: string; etat: "occupe" }
  | { heure: string; etat: "rdv"; prospect: Prospect };

const chevauche = (a0: number, a1: number, b0: number, b1: number) =>
  a0 < b1 && b0 < a1;

/** Rendez-vous déjà pris ce jour-là (statut « Rendez-vous pris » et date renseignée). */
export const rdvDuJour = (jour: string, prospects: Prospect[]): Prospect[] =>
  prospects
    .filter((p) => p.statut === "rdv_pris" && p.date_rdv?.slice(0, 10) === jour)
    .sort((a, b) => (a.date_rdv ?? "").localeCompare(b.date_rdv ?? ""));

export const absentToutLeJour = (jour: string, indispos: Indispo[]): boolean =>
  indispos.some((i) => i.jour === jour && i.debut === null);

/** Les créneaux d'une journée ouvrée, de 30 en 30 minutes sur les plages de visio. Vide le week-end. */
export function creneauxDuJour(
  jour: string,
  indispos: Indispo[],
  prospects: Prospect[],
  maintenant: { jour: string; minutes: number },
): Creneau[] {
  if (!estOuvre(jour)) return [];
  const absences = indispos.filter((i) => i.jour === jour);
  const toutLeJour = absences.some((i) => i.debut === null);
  const rdvs = rdvDuJour(jour, prospects);
  const creneaux: Creneau[] = [];

  for (const [d, f] of PLAGES) {
    for (let m = minutes(d); m + DUREE_RDV <= minutes(f); m += DUREE_RDV) {
      const h = heure(m);
      const rdv = rdvs.find((p) => {
        const r = minutes((p.date_rdv ?? "").slice(11, 16));
        return chevauche(m, m + DUREE_RDV, r, r + DUREE_RDV);
      });
      if (rdv) creneaux.push({ heure: h, etat: "rdv", prospect: rdv });
      else if (
        jour < maintenant.jour ||
        (jour === maintenant.jour && m <= maintenant.minutes)
      )
        creneaux.push({ heure: h, etat: "passe" });
      else if (
        toutLeJour ||
        absences.some(
          (i) =>
            i.debut &&
            i.fin &&
            chevauche(m, m + DUREE_RDV, minutes(i.debut), minutes(i.fin)),
        )
      )
        creneaux.push({ heure: h, etat: "occupe" });
      else creneaux.push({ heure: h, etat: "libre" });
    }
  }
  return creneaux;
}

/**
 * Ce qui coince pour un rendez-vous à cette date (AAAA-MM-JJTHH:MM), ou null si Maxence est libre.
 * Sert à prévenir quand la date est saisie à la main.
 */
export function conflitRdv(
  dateRdv: string,
  idProspect: number,
  indispos: Indispo[],
  prospects: Prospect[],
): string | null {
  const jour = dateRdv.slice(0, 10);
  const m = minutes(dateRdv.slice(11, 16));
  if (!estOuvre(jour)) return "C'est un week-end.";
  if (!PLAGES.some(([d, f]) => m >= minutes(d) && m + DUREE_RDV <= minutes(f)))
    return `Hors des heures de visio (${PLAGES.map(([d, f]) => `${heureFr(d)} – ${heureFr(f)}`).join(", ")}).`;
  if (absentToutLeJour(jour, indispos))
    return "Maxence est indisponible ce jour-là.";
  if (
    indispos.some(
      (i) =>
        i.jour === jour &&
        i.debut &&
        i.fin &&
        chevauche(m, m + DUREE_RDV, minutes(i.debut), minutes(i.fin)),
    )
  )
    return "Maxence est indisponible à cette heure.";
  const autre = rdvDuJour(jour, prospects).find((p) => {
    if (p.id === idProspect) return false;
    const r = minutes((p.date_rdv ?? "").slice(11, 16));
    return chevauche(m, m + DUREE_RDV, r, r + DUREE_RDV);
  });
  if (autre)
    return `Déjà un rendez-vous avec ${autre.entreprise} à cette heure.`;
  return null;
}

/* ---------- validation ---------- */

type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string };

function dateValide(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

const heureValide = (v: unknown): v is string =>
  typeof v === "string" &&
  /^\d{2}:\d{2}$/.test(v) &&
  Number(v.slice(0, 2)) < 24 &&
  Number(v.slice(3)) < 60;

/** Une indisponibilité : un jour, et soit aucune heure (toute la journée), soit un début et une fin. */
export function validerIndispo(entree: unknown): Resultat<ChampsIndispo> {
  if (typeof entree !== "object" || entree === null || Array.isArray(entree))
    return { ok: false, erreur: "Requête invalide." };
  const e = entree as Record<string, unknown>;
  for (const cle of Object.keys(e)) {
    if (!["jour", "debut", "fin", "libelle"].includes(cle))
      return { ok: false, erreur: `Champ inconnu : ${cle.slice(0, 40)}.` };
  }
  if (typeof e.jour !== "string" || !dateValide(e.jour))
    return { ok: false, erreur: "Jour invalide." };
  const debut =
    e.debut === undefined || e.debut === null || e.debut === ""
      ? null
      : e.debut;
  const fin =
    e.fin === undefined || e.fin === null || e.fin === "" ? null : e.fin;
  if ((debut === null) !== (fin === null))
    return {
      ok: false,
      erreur: "Indiquez une heure de début et une heure de fin, ou aucune.",
    };
  if (debut !== null && (!heureValide(debut) || !heureValide(fin)))
    return { ok: false, erreur: "Heure invalide." };
  if (debut !== null && minutes(fin as string) <= minutes(debut))
    return {
      ok: false,
      erreur: "L'heure de fin doit suivre l'heure de début.",
    };
  const libelle = e.libelle === undefined ? "" : e.libelle;
  if (typeof libelle !== "string" || libelle.trim().length > 80)
    return { ok: false, erreur: "Libellé : 80 caractères au plus." };
  return {
    ok: true,
    valeur: {
      jour: e.jour,
      debut,
      fin: fin as string | null,
      libelle: libelle.trim(),
    },
  };
}
