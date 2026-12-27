import type { NextRequest } from "next/server";
import { garde } from "@/lib/admin/api";
import { listerProspects } from "@/lib/admin/db";
import { aujourdhui, labelStatut } from "@/lib/admin/prospection";

/** Cellule CSV : guillemets doublés, et neutralisation des formules (=, +, -, @) sauf pour un numéro de téléphone. */
function cellule(v: string | null): string {
  let s = v ?? "";
  if (/^[=+\-@\t\r]/.test(s) && !/^\+?[\d .()-]+$/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const jourFr = (d: string | null): string => (d ? d.slice(0, 10).split("-").reverse().join("/") : "");

export async function GET(req: NextRequest) {
  const refus = await garde(req);
  if (refus) return refus;

  const prospects = await listerProspects();
  const entete = [
    "Entreprise",
    "Ville",
    "Département",
    "Téléphone",
    "Statut",
    "Dernier appel",
    "Rendez-vous",
    "Rappel",
    "Interlocuteur",
    "Rôle",
    "Adresse mail",
    "Note",
    "Historique",
  ];
  const lignes = prospects.map((p) =>
    [
      p.entreprise,
      p.ville,
      p.departement,
      p.telephone,
      labelStatut(p.statut),
      jourFr(p.dernier_appel),
      p.date_rdv ? `${jourFr(p.date_rdv)} ${p.date_rdv.slice(11, 16)}` : "",
      jourFr(p.date_rappel),
      p.interlocuteur,
      p.role,
      p.email,
      p.note,
      p.appels
        .map((a) => `${jourFr(a.date)} ${labelStatut(a.statut)}${a.note ? ` : ${a.note}` : ""}`)
        .join(" | "),
    ]
      .map(cellule)
      .join(";"),
  );

  // Point-virgule et BOM UTF-8 : le fichier s'ouvre tel quel dans Excel en français.
  const csv = "\uFEFF" + [entete.join(";"), ...lignes].join("\r\n") + "\r\n";
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="prospection-${aujourdhui()}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
