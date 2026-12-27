import type { NextRequest } from "next/server";
import { erreur, garde, json, lireJson } from "@/lib/admin/api";
import { creerProspect, listerProspects } from "@/lib/admin/db";
import { validerChamps } from "@/lib/admin/prospection";

export async function GET(req: NextRequest) {
  const refus = await garde(req);
  if (refus) return refus;
  return json({ prospects: await listerProspects() });
}

export async function POST(req: NextRequest) {
  const refus = await garde(req);
  if (refus) return refus;
  const champs = validerChamps(await lireJson(req), true);
  if (!champs.ok) return erreur(champs.erreur, 400);
  // Un nouveau menuisier démarre toujours à « À appeler », sans historique.
  const { statut: _ignore, ...reste } = champs.valeur;
  void _ignore;
  return json({ prospect: await creerProspect(reste) }, 201);
}
