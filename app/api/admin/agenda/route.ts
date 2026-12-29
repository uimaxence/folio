import type { NextRequest } from "next/server";
import { erreur, garde, json, lireJson } from "@/lib/admin/api";
import { validerIndispo } from "@/lib/admin/agenda";
import { creerIndispo, listerIndispos } from "@/lib/admin/db";

export async function GET(req: NextRequest) {
  const refus = await garde(req);
  if (refus) return refus;
  return json({ indisponibilites: await listerIndispos() });
}

export async function POST(req: NextRequest) {
  const refus = await garde(req);
  if (refus) return refus;
  const champs = validerIndispo(await lireJson(req));
  if (!champs.ok) return erreur(champs.erreur, 400);
  return json({ indisponibilite: await creerIndispo(champs.valeur) }, 201);
}
