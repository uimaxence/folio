import type { NextRequest } from "next/server";
import { erreur, garde, json, lireJson } from "@/lib/admin/api";
import { ajouterAppel } from "@/lib/admin/db";
import { validerAppel, validerId } from "@/lib/admin/prospection";

/** Ajoute une entrée au journal d'appels, avec le statut actuel du menuisier. */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/admin/prospects/[id]/appels">) {
  const refus = await garde(req);
  if (refus) return refus;
  const id = validerId((await ctx.params).id);
  if (!id) return erreur("Identifiant invalide.", 400);
  const appel = validerAppel(await lireJson(req));
  if (!appel.ok) return erreur(appel.erreur, 400);
  const prospect = await ajouterAppel(id, appel.valeur.note, appel.valeur.date);
  if (!prospect) return erreur("Menuisier introuvable.", 404);
  return json({ prospect }, 201);
}
