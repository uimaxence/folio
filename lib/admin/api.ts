import "server-only";
import type { NextRequest } from "next/server";
import { baseConfiguree } from "./db";
import { sessionValide } from "./session";

const ENTETES = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

export function json(corps: unknown, status = 200): Response {
  return Response.json(corps, { status, headers: ENTETES });
}

export const erreur = (message: string, status: number): Response => json({ erreur: message }, status);

/** Une écriture doit venir de la page elle-même : l'en-tête Origin, s'il est là, doit être notre hôte. */
export function memeOrigine(req: NextRequest): boolean {
  const origine = req.headers.get("origin");
  if (!origine) return true;
  try {
    return new URL(origine).host === req.headers.get("host");
  } catch {
    return false;
  }
}

/**
 * À appeler en tête de chaque route de données. Renvoie une réponse d'erreur à retourner telle quelle,
 * ou null si la requête peut continuer.
 */
export async function garde(req: NextRequest): Promise<Response | null> {
  if (req.method !== "GET" && !memeOrigine(req)) return erreur("Origine refusée.", 403);
  if (!(await sessionValide())) return erreur("Session absente ou expirée. Reconnectez-vous.", 401);
  if (!baseConfiguree()) return erreur("Base de données non configurée (DATABASE_URL).", 500);
  return null;
}

export async function lireJson(req: NextRequest): Promise<unknown> {
  if (!req.headers.get("content-type")?.includes("application/json")) return undefined;
  const texte = await req.text();
  if (texte.length > 20_000) return undefined;
  try {
    return JSON.parse(texte) as unknown;
  } catch {
    return undefined;
  }
}

/** IP du client. Sur Vercel, x-forwarded-for est posé par la plateforme (première valeur = le client). */
export function ipClient(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (xff || req.headers.get("x-real-ip") || "inconnue").slice(0, 64);
}
