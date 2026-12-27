import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { erreur, ipClient, json, lireJson, memeOrigine } from "@/lib/admin/api";
import { baseConfiguree, effacerEchecs, ESSAIS_MAX, FENETRE_MINUTES, noterEchec, tentativesRecentes } from "@/lib/admin/db";
import { authConfiguree, COOKIE, creerJeton, motDePasseCorrect, optionsCookie } from "@/lib/admin/session";

export async function POST(req: NextRequest) {
  if (!memeOrigine(req)) return erreur("Origine refusée.", 403);
  if (!authConfiguree() || !baseConfiguree()) {
    return erreur("Accès non configuré (ADMIN_PASSWORD, SESSION_SECRET, DATABASE_URL).", 500);
  }

  // 5 échecs par 15 minutes et par IP : au-delà, on ne regarde même plus le mot de passe.
  const ip = ipClient(req);
  if ((await tentativesRecentes(ip)) >= ESSAIS_MAX) {
    return erreur(`Trop de tentatives. Réessayez dans ${FENETRE_MINUTES} minutes.`, 429);
  }

  const corps = await lireJson(req);
  const brut = typeof corps === "object" && corps !== null ? (corps as Record<string, unknown>).motDePasse : undefined;
  const saisi = typeof brut === "string" ? brut.slice(0, 200) : "";

  if (!saisi || !motDePasseCorrect(saisi)) {
    await noterEchec(ip);
    return erreur("Mot de passe incorrect.", 401);
  }

  const jeton = creerJeton();
  if (!jeton) return erreur("Accès non configuré.", 500);
  await effacerEchecs(ip);
  (await cookies()).set(COOKIE, jeton, optionsCookie);
  return json({ ok: true });
}
