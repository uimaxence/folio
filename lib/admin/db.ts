import "server-only";
import { neon, neonConfig, type NeonQueryFunction } from "@neondatabase/serverless";
import type { ChampsIndispo, Indispo } from "./agenda";
import { aujourdhui, type Appel, type ChampsProspect, type Prospect, type Statut } from "./prospection";

/* Accès à la base Postgres Neon (DATABASE_URL), par le pilote HTTP : une requête = un appel, rien à fermer. */

// Développement local uniquement : permet de viser un proxy HTTP vers un Postgres local.
if (process.env.NEON_FETCH_ENDPOINT) neonConfig.fetchEndpoint = process.env.NEON_FETCH_ENDPOINT;

let client: NeonQueryFunction<false, false> | null = null;

export const baseConfiguree = (): boolean => !!process.env.DATABASE_URL;

function sql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquante");
  client ??= neon(url);
  return client;
}

/* Les dates sortent en texte (to_char) : pas d'objet Date, donc aucun décalage de fuseau entre Vercel et Paris. */
const COLONNES = `
  p.id, p.entreprise, p.ville, p.departement, p.telephone, p.statut,
  to_char(p.dernier_appel, 'YYYY-MM-DD') as dernier_appel,
  to_char(p.date_rdv, 'YYYY-MM-DD"T"HH24:MI') as date_rdv,
  to_char(p.date_rappel, 'YYYY-MM-DD') as date_rappel,
  p.interlocuteur, p.role, p.email, p.note,
  coalesce((
    select json_agg(json_build_object(
      'id', a.id, 'date', to_char(a.date, 'YYYY-MM-DD'), 'statut', a.statut, 'note', a.note
    ) order by a.date desc, a.id desc)
    from appels a where a.prospect_id = p.id
  ), '[]'::json) as appels`;

type Ligne = Omit<Prospect, "appels"> & { appels: Appel[] | string };

function versProspect(l: Ligne): Prospect {
  return { ...l, appels: typeof l.appels === "string" ? (JSON.parse(l.appels) as Appel[]) : l.appels };
}

export async function listerProspects(): Promise<Prospect[]> {
  const lignes = (await sql().query(`select ${COLONNES} from prospects p order by p.id`)) as Ligne[];
  return lignes.map(versProspect);
}

export async function lireProspect(id: number): Promise<Prospect | null> {
  const lignes = (await sql().query(`select ${COLONNES} from prospects p where p.id = $1`, [id])) as Ligne[];
  return lignes[0] ? versProspect(lignes[0]) : null;
}

/** Ordre fixe des colonnes modifiables : les noms viennent de cette liste, jamais de la requête. */
const MODIFIABLES = [
  "entreprise",
  "ville",
  "departement",
  "telephone",
  "statut",
  "dernier_appel",
  "date_rdv",
  "date_rappel",
  "interlocuteur",
  "role",
  "email",
  "note",
] as const satisfies readonly (keyof ChampsProspect)[];

export async function creerProspect(champs: Partial<ChampsProspect>): Promise<Prospect> {
  const cols = MODIFIABLES.filter((c) => champs[c] !== undefined);
  const valeurs = cols.map((c) => champs[c]);
  const lignes = (await sql().query(
    `insert into prospects (${cols.join(", ")}) values (${cols.map((_, i) => `$${i + 1}`).join(", ")}) returning id`,
    valeurs,
  )) as { id: number }[];
  const cree = await lireProspect(lignes[0].id);
  if (!cree) throw new Error("Prospect introuvable après création");
  return cree;
}

/**
 * Modifie un prospect. Quand le statut change, la date du dernier appel passe à aujourd'hui
 * (sauf si elle est fournie) et une ligne d'historique est ajoutée, dans la même transaction.
 */
export async function modifierProspect(id: number, champs: Partial<ChampsProspect>): Promise<Prospect | null> {
  const actuel = await lireProspect(id);
  if (!actuel) return null;

  const aEcrire: Partial<ChampsProspect> = { ...champs };
  const nouveauStatut: Statut | undefined =
    champs.statut !== undefined && champs.statut !== actuel.statut ? champs.statut : undefined;
  if (nouveauStatut && aEcrire.dernier_appel === undefined) aEcrire.dernier_appel = aujourdhui();

  const cols = MODIFIABLES.filter((c) => aEcrire[c] !== undefined);
  if (cols.length === 0) return actuel;
  const valeurs: unknown[] = cols.map((c) => aEcrire[c]);
  const maj = sql().query(
    `update prospects set ${cols.map((c, i) => `${c} = $${i + 1}`).join(", ")}, modifie_le = now() where id = $${cols.length + 1}`,
    [...valeurs, id],
  );

  if (nouveauStatut) {
    // La note permanente ne décrit pas cet appel : l'entrée part vide, sauf note envoyée avec le statut.
    const note = champs.note ?? "";
    await sql().transaction([
      maj,
      sql().query(`insert into appels (prospect_id, date, statut, note) values ($1, $2, $3, $4)`, [
        id,
        aEcrire.dernier_appel ?? aujourdhui(),
        nouveauStatut,
        note,
      ]),
    ]);
  } else {
    await maj;
  }
  return lireProspect(id);
}

/** Ajoute une entrée au journal (statut actuel, note libre) et met à jour la date du dernier appel. */
export async function ajouterAppel(id: number, note: string, date: string | null): Promise<Prospect | null> {
  const actuel = await lireProspect(id);
  if (!actuel) return null;
  const jour = date ?? aujourdhui();
  await sql().transaction([
    sql().query(`insert into appels (prospect_id, date, statut, note) values ($1, $2, $3, $4)`, [
      id,
      jour,
      actuel.statut,
      note,
    ]),
    sql().query(
      `update prospects set dernier_appel = greatest(coalesce(dernier_appel, $2::date), $2::date), modifie_le = now() where id = $1`,
      [id, jour],
    ),
  ]);
  return lireProspect(id);
}

export async function supprimerProspect(id: number): Promise<boolean> {
  const lignes = (await sql().query(`delete from prospects where id = $1 returning id`, [id])) as unknown[];
  return lignes.length > 0;
}

/* ---------- agenda : indisponibilités de Maxence ---------- */

const COLONNES_INDISPO = `id, to_char(jour, 'YYYY-MM-DD') as jour, to_char(debut, 'HH24:MI') as debut,
  to_char(fin, 'HH24:MI') as fin, libelle`;

/** Les indisponibilités à partir d'un mois avant aujourd'hui : le passé lointain ne sert plus. */
export async function listerIndispos(): Promise<Indispo[]> {
  return (await sql().query(
    `select ${COLONNES_INDISPO} from indisponibilites where jour >= $1::date - 31 order by jour, debut nulls first, id`,
    [aujourdhui()],
  )) as Indispo[];
}

export async function creerIndispo(c: ChampsIndispo): Promise<Indispo> {
  const lignes = (await sql().query(
    `insert into indisponibilites (jour, debut, fin, libelle) values ($1, $2, $3, $4) returning ${COLONNES_INDISPO}`,
    [c.jour, c.debut, c.fin, c.libelle],
  )) as Indispo[];
  return lignes[0];
}

export async function supprimerIndispo(id: number): Promise<boolean> {
  const lignes = (await sql().query(`delete from indisponibilites where id = $1 returning id`, [id])) as unknown[];
  return lignes.length > 0;
}

/* ---------- limitation des tentatives de connexion ---------- */

export const ESSAIS_MAX = 5;
export const FENETRE_MINUTES = 15;

export async function tentativesRecentes(ip: string): Promise<number> {
  const [{ n }] = (await sql().query(
    `select count(*)::int as n from tentatives_connexion where ip = $1 and le > now() - make_interval(mins => $2)`,
    [ip, FENETRE_MINUTES],
  )) as { n: number }[];
  return n;
}

export async function noterEchec(ip: string): Promise<void> {
  await sql().transaction([
    sql().query(`insert into tentatives_connexion (ip) values ($1)`, [ip]),
    // Ménage au passage : rien ne sert de garder plus d'une journée.
    sql().query(`delete from tentatives_connexion where le < now() - interval '1 day'`),
  ]);
}

export async function effacerEchecs(ip: string): Promise<void> {
  await sql().query(`delete from tentatives_connexion where ip = $1`, [ip]);
}
