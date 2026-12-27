import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/* Session de la page privée : un cookie signé (HMAC-SHA256), sans stockage côté serveur.
   Jeton = "v1.<expiration en secondes>.<signature>". La signature dépend aussi du mot de passe :
   changer ADMIN_PASSWORD déconnecte tout le monde. */

export const COOKIE = "prospection_session";
export const DUREE_SECONDES = 30 * 24 * 60 * 60;

type Config = { motDePasse: string; secret: string };

function config(): Config | null {
  const motDePasse = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!motDePasse || !secret || secret.length < 32) return null;
  return { motDePasse, secret };
}

export const authConfiguree = (): boolean => config() !== null;

const sha256 = (s: string): Buffer => createHash("sha256").update(s, "utf8").digest();

/** Comparaison en temps constant : les deux côtés sont ramenés à 32 octets avant timingSafeEqual. */
export function motDePasseCorrect(saisi: string): boolean {
  const c = config();
  if (!c) return false;
  return timingSafeEqual(sha256(saisi), sha256(c.motDePasse));
}

function signer(charge: string, c: Config): string {
  return createHmac("sha256", c.secret)
    .update(`${charge}|${sha256(c.motDePasse).toString("hex")}`)
    .digest("base64url");
}

export function creerJeton(): string | null {
  const c = config();
  if (!c) return null;
  const charge = `v1.${Math.floor(Date.now() / 1000) + DUREE_SECONDES}`;
  return `${charge}.${signer(charge, c)}`;
}

export function jetonValide(jeton: string | undefined): boolean {
  const c = config();
  if (!c || !jeton) return false;
  const m = /^(v1\.(\d{1,12}))\.([A-Za-z0-9_-]{43})$/.exec(jeton);
  if (!m) return false;
  if (Number(m[2]) * 1000 <= Date.now()) return false;
  const attendu = Buffer.from(signer(m[1], c));
  const recu = Buffer.from(m[3]);
  return attendu.length === recu.length && timingSafeEqual(attendu, recu);
}

export const optionsCookie = {
  httpOnly: true,
  // `next dev` tourne en http : le cookie secure n'y serait pas renvoyé par tous les navigateurs.
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: DUREE_SECONDES,
};

/** Pour les composants serveur et les routes : la requête en cours porte-t-elle une session valide ? */
export async function sessionValide(): Promise<boolean> {
  const jar = await cookies();
  return jetonValide(jar.get(COOKIE)?.value);
}
