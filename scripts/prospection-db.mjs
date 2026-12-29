// Crée les tables du suivi de prospection, puis insère les menuisiers de départ.
// Usage : node --env-file=.env.local scripts/prospection-db.mjs [schema|seed|agenda]
// Sans argument : schema puis seed. Tous les scripts sont idempotents.
import { readFile } from "node:fs/promises";
import { neon, neonConfig } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquante. Lancer avec : node --env-file=.env.local scripts/prospection-db.mjs");
  process.exit(1);
}
if (process.env.NEON_FETCH_ENDPOINT) neonConfig.fetchEndpoint = process.env.NEON_FETCH_ENDPOINT;
const sql = neon(url);

const etape = process.argv[2];
const fichiers = etape ? [etape] : ["schema", "seed"];

for (const nom of fichiers) {
  if (!["schema", "seed", "agenda"].includes(nom)) {
    console.error(`Étape inconnue : ${nom} (attendu : schema, seed ou agenda)`);
    process.exit(1);
  }
  const texte = await readFile(new URL(`../db/prospection/${nom}.sql`, import.meta.url), "utf8");
  // Le pilote HTTP n'exécute qu'une instruction par requête : on découpe sur les « ; » de fin de ligne.
  const instructions = texte
    .split(/;\s*$/m)
    .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);
  for (const instruction of instructions) await sql.query(instruction);
  console.log(`${nom}.sql : ${instructions.length} instruction(s) exécutée(s)`);
}

const [{ total }] = await sql.query("select count(*)::int as total from prospects");
const [{ indispos }] = await sql.query("select count(*)::int as indispos from indisponibilites").catch(() => [{ indispos: 0 }]);
console.log(`${total} menuisier(s) et ${indispos} indisponibilité(s) en base.`);
