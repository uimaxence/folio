/* Types et validation du suivi de prospection, partagés entre le serveur et l'interface.
   Aucune dépendance : la validation est écrite à la main. */

export const STATUTS = [
  { id: "a_appeler", label: "À appeler" },
  { id: "pas_de_reponse", label: "Pas de réponse" },
  { id: "a_rappeler", label: "À rappeler" },
  { id: "en_attente", label: "En attente" },
  { id: "rdv_pris", label: "Rendez-vous pris" },
  { id: "pas_interesse", label: "Pas intéressé" },
] as const;

export type Statut = (typeof STATUTS)[number]["id"];

export const labelStatut = (s: Statut): string => STATUTS.find((x) => x.id === s)?.label ?? s;

export type Appel = {
  id: number;
  date: string; // AAAA-MM-JJ
  statut: Statut;
  note: string;
};

export type Prospect = {
  id: number;
  entreprise: string;
  ville: string;
  departement: string;
  telephone: string;
  statut: Statut;
  dernier_appel: string | null; // AAAA-MM-JJ
  date_rdv: string | null; // AAAA-MM-JJTHH:MM, heure de Paris
  date_rappel: string | null; // AAAA-MM-JJ
  interlocuteur: string;
  role: string;
  email: string;
  note: string;
  appels: Appel[];
};

/** Champs modifiables d'un prospect (tout sauf l'id et l'historique). */
export type ChampsProspect = Omit<Prospect, "id" | "appels">;

/* ---------- validation ---------- */

type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string };

const estStatut = (v: unknown): v is Statut => typeof v === "string" && STATUTS.some((s) => s.id === v);

function dateValide(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

function dateHeureValide(v: string): boolean {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})$/.exec(v);
  return !!m && dateValide(m[1]) && Number(m[2]) < 24 && Number(m[3]) < 60;
}

type Regle = {
  max: number;
  motif?: RegExp;
  message?: string;
};

const TEXTES: Record<
  "entreprise" | "ville" | "departement" | "telephone" | "interlocuteur" | "role" | "email" | "note",
  Regle
> = {
  entreprise: { max: 120 },
  ville: { max: 80 },
  departement: { max: 3, motif: /^(\d{2,3}|2A|2B)?$/i, message: "Département : deux ou trois chiffres." },
  telephone: { max: 30, motif: /^[0-9+ ().-]*$/, message: "Téléphone : chiffres, espaces, + . ( ) - uniquement." },
  interlocuteur: { max: 120 },
  role: { max: 80 },
  email: { max: 160, motif: /^([^\s@]+@[^\s@]+\.[^\s@]+)?$/, message: "Adresse mail invalide." },
  note: { max: 2000 },
};

const NOMS: Record<string, string> = {
  entreprise: "Entreprise",
  ville: "Ville",
  departement: "Département",
  telephone: "Téléphone",
  interlocuteur: "Interlocuteur",
  role: "Rôle",
  email: "Adresse mail",
  note: "Note",
};

/**
 * Valide un objet partiel de champs. Les clés inconnues sont refusées.
 * `creation` exige une entreprise non vide.
 */
export function validerChamps(entree: unknown, creation = false): Resultat<Partial<ChampsProspect>> {
  if (typeof entree !== "object" || entree === null || Array.isArray(entree)) {
    return { ok: false, erreur: "Requête invalide." };
  }
  const sortie: Partial<ChampsProspect> = {};

  for (const [cle, brut] of Object.entries(entree as Record<string, unknown>)) {
    if (cle in TEXTES) {
      if (typeof brut !== "string") return { ok: false, erreur: `${NOMS[cle]} : texte attendu.` };
      const v = brut.trim();
      const regle = TEXTES[cle as keyof typeof TEXTES];
      if (v.length > regle.max) return { ok: false, erreur: `${NOMS[cle]} : ${regle.max} caractères au plus.` };
      if (regle.motif && !regle.motif.test(v)) return { ok: false, erreur: regle.message ?? `${NOMS[cle]} invalide.` };
      (sortie as Record<string, string>)[cle] = cle === "departement" ? v.toUpperCase() : v;
    } else if (cle === "statut") {
      if (!estStatut(brut)) return { ok: false, erreur: "Statut inconnu." };
      sortie.statut = brut;
    } else if (cle === "dernier_appel" || cle === "date_rappel") {
      if (brut === null || brut === "") sortie[cle] = null;
      else if (typeof brut === "string" && dateValide(brut)) sortie[cle] = brut;
      else return { ok: false, erreur: "Date invalide." };
    } else if (cle === "date_rdv") {
      if (brut === null || brut === "") sortie.date_rdv = null;
      else if (typeof brut === "string" && dateHeureValide(brut)) sortie.date_rdv = brut;
      else return { ok: false, erreur: "Date du rendez-vous invalide." };
    } else {
      return { ok: false, erreur: `Champ inconnu : ${cle.slice(0, 40)}.` };
    }
  }

  if (creation && !sortie.entreprise) return { ok: false, erreur: "Le nom de l'entreprise est obligatoire." };
  if (sortie.entreprise === "") return { ok: false, erreur: "Le nom de l'entreprise ne peut pas être vide." };
  return { ok: true, valeur: sortie };
}

/** Entrée du journal ajoutée à la main : une note, une date facultative. */
export function validerAppel(entree: unknown): Resultat<{ note: string; date: string | null }> {
  if (typeof entree !== "object" || entree === null) return { ok: false, erreur: "Requête invalide." };
  const { note, date } = entree as Record<string, unknown>;
  if (typeof note !== "string" || !note.trim()) return { ok: false, erreur: "La note est vide." };
  if (note.trim().length > 2000) return { ok: false, erreur: "Note : 2000 caractères au plus." };
  if (date !== undefined && date !== null && !(typeof date === "string" && dateValide(date))) {
    return { ok: false, erreur: "Date invalide." };
  }
  return { ok: true, valeur: { note: note.trim(), date: typeof date === "string" ? date : null } };
}

export function validerId(brut: string): number | null {
  if (!/^\d{1,9}$/.test(brut)) return null;
  const n = Number(brut);
  return n > 0 ? n : null;
}

/** La date du jour à Paris, au format AAAA-MM-JJ. */
export function aujourdhui(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}
