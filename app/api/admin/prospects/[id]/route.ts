import type { NextRequest } from "next/server";
import { erreur, garde, json, lireJson } from "@/lib/admin/api";
import { modifierProspect, supprimerProspect } from "@/lib/admin/db";
import { validerChamps, validerId } from "@/lib/admin/prospection";

export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/admin/prospects/[id]">) {
  const refus = await garde(req);
  if (refus) return refus;
  const id = validerId((await ctx.params).id);
  if (!id) return erreur("Identifiant invalide.", 400);
  const champs = validerChamps(await lireJson(req));
  if (!champs.ok) return erreur(champs.erreur, 400);
  const prospect = await modifierProspect(id, champs.valeur);
  if (!prospect) return erreur("Menuisier introuvable.", 404);
  return json({ prospect });
}

export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/prospects/[id]">) {
  const refus = await garde(req);
  if (refus) return refus;
  const id = validerId((await ctx.params).id);
  if (!id) return erreur("Identifiant invalide.", 400);
  if (!(await supprimerProspect(id))) return erreur("Menuisier introuvable.", 404);
  return json({ ok: true });
}
