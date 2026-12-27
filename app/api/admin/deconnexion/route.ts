import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { erreur, json, memeOrigine } from "@/lib/admin/api";
import { COOKIE, optionsCookie } from "@/lib/admin/session";

export async function POST(req: NextRequest) {
  if (!memeOrigine(req)) return erreur("Origine refusée.", 403);
  (await cookies()).set(COOKIE, "", { ...optionsCookie, maxAge: 0 });
  return json({ ok: true });
}
