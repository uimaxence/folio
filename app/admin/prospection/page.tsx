import { connection } from "next/server";
import { baseConfiguree, listerIndispos, listerProspects } from "@/lib/admin/db";
import { aujourdhui } from "@/lib/admin/prospection";
import { authConfiguree, sessionValide } from "@/lib/admin/session";
import { Connexion } from "./connexion";
import { Tableau } from "./tableau";

export default async function PageProspection() {
  // Toujours rendue à la requête : rien de cette page ne doit être figé au build.
  await connection();
  if (!authConfiguree() || !baseConfiguree()) {
    return (
      <div className="adm-connexion">
        <h1 className="adm-titre">Prospection</h1>
        <p className="secondaire">
          Accès non configuré : il manque ADMIN_PASSWORD, SESSION_SECRET (32 caractères au moins) ou DATABASE_URL.
        </p>
      </div>
    );
  }

  if (!(await sessionValide())) return <Connexion />;

  const [prospects, indispos] = await Promise.all([listerProspects(), listerIndispos()]);
  return <Tableau initial={prospects} indisposInitiales={indispos} jour={aujourdhui()} />;
}
