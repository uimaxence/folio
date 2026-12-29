import type { NextRequest } from "next/server";
import { erreur, garde, json } from "@/lib/admin/api";
import { supprimerIndispo } from "@/lib/admin/db";
import { validerId } from "@/lib/admin/prospection";

export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/admin/agenda/[id]">) {
  const refus = await garde(req);
  if (refus) return refus;
  const id = validerId((await ctx.params).id);
  if (!id) return erreur("Identifiant invalide.", 400);
  if (!(await supprimerIndispo(id))) return erreur("Indisponibilité introuvable.", 404);
  return json({ ok: true });
}
