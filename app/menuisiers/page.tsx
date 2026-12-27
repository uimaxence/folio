import type { Metadata } from "next";
import { Apparait } from "../components/apparait";
import { AvisListe } from "../components/avis";
import { ClientCard } from "../components/client-card";
import { Contact } from "../components/contact";
import { Signature } from "../components/signature";
import { Tarifs } from "../components/tarifs";
import { avis } from "@/data/avis";
import { clients } from "@/data/clients";
import { resultats } from "@/data/resultats";
import { site, telHref } from "@/lib/site";
import { fr } from "@/lib/texte";

export const metadata: Metadata = {
  title: "Site internet, référencement et Google Ads pour menuiseries",
  description:
    "Quatre menuiseries me confient leur site, leur référencement ou leurs campagnes Google Ads, de l'Anjou à la Charente-Maritime. Clics Google ×2,8 chez Fenêtres sur Loir.",
  alternates: { canonical: "/menuisiers" },
  openGraph: {
    title: "Je développe la visibilité en ligne des menuiseries.",
    description: "Site, fiches Google, référencement local et Google Ads, suivis chaque mois par une seule personne.",
    url: "/menuisiers",
  },
};

const menuiseries = clients.filter((c) => c.trade === "Menuiserie");
const nombres = ["Zéro", "Une", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"];
const combien = nombres[menuiseries.length] ?? String(menuiseries.length);
const avisMenuiserie = avis.filter((a) => a.metier === "menuiserie");
/* Les deux résultats mesurés chez des menuiseries (Fenêtres sur Loir, Fenêtres & Vérandas LUZ). */
const resultatsMenuiserie = resultats.filter((r) => /Fenêtres/.test(r.label));

const travail = [
  {
    titre: "Une page par produit et par commune",
    texte:
      "Fenêtres, portes, volets, portails, vérandas : chaque produit a sa page, et chaque commune que vous desservez aussi. C’est ce que vos clients tapent dans Google.",
  },
  {
    titre: "Vos fiches Google, agence par agence",
    texte: "Catégories, produits, photos de chantiers, réponses aux avis. Une fiche suivie pour chaque agence.",
  },
  {
    titre: "Des campagnes Google Ads par besoin",
    texte: "Les projets d’un côté, le dépannage de l’autre, par agence et par zone. Le coût par clic suivi chaque mois.",
  },
  {
    titre: "Des demandes de devis simples",
    texte: "Un téléphone visible partout et un formulaire court. Vous savez d’où vient chaque demande.",
  },
];

export default function Menuisiers() {
  return (
    <>
      <section className="hero">
        <div className="conteneur">
          <p className="petit secondaire">Menuiseries · fenêtres, portes, vérandas, fermetures</p>
          <h1 className="mt-6">Je&nbsp;développe la visibilité en&nbsp;ligne des menuiseries.</h1>
          <p className="intro mt-8">
            {combien} menuiseries me confient leur site, leur référencement ou leurs campagnes Google
            Ads, de l’Anjou à la Charente-Maritime. Je connais vos produits et la façon dont vos
            clients choisissent un artisan.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-6">
            <a href={telHref} className="btn btn-principal">
              Appeler le {site.telephone.replace(/ /g, "\u00a0")}
            </a>
            <a href="#resultats" className="btn btn-secondaire">
              Voir les résultats
            </a>
            <Signature className="sm:ml-5 sm:pl-8 sm:border-l sm:border-line" texte="Indépendant à Angers. C’est moi qui vous réponds." />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="conteneur">
          <div className="grille">
            <h2 className="lg:col-span-6!">Ce que je fais pour une menuiserie.</h2>
            <p className="intro lg:col-start-8! lg:col-span-5!">
              Avant de demander un devis, vos clients comparent sur Google&nbsp;: les résultats, la carte et ses
              trois fiches, les photos, les avis. Je travaille chacun de ces endroits.
            </p>
          </div>
          <Apparait className="colonnes colonnes-4 mt-12 echelonne">
            {travail.map((t) => (
              <div key={t.titre}>
                <h3>{t.titre}</h3>
                <p>{fr(t.texte)}</p>
              </div>
            ))}
          </Apparait>
        </div>
      </section>

      {resultatsMenuiserie.length > 0 && (
        <section id="resultats" className="section">
          <div className="conteneur">
            <h2>Mesuré chez mes clients menuisiers.</h2>
            <Apparait className="colonnes mt-12 echelonne">
              {resultatsMenuiserie.map((r) => (
                <div key={r.value}>
                  <p className="grand-chiffre">{fr(r.value)}</p>
                  <h3 className="mt-4">{fr(r.label)}</h3>
                  <p className="mini">{fr(r.source)}</p>
                </div>
              ))}
            </Apparait>
            <p className="mt-12 max-w-[68ch] secondaire">
              Je ne garantis aucune position&nbsp;: personne ne contrôle l’algorithme de Google. Je garantis le
              travail, et les chiffres chaque mois.
            </p>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="conteneur">
          <h2>Mes clients menuisiers.</h2>
          <ul className="cartes mt-12">
            {menuiseries.map((c) => (
              <li key={c.name} className="grid">
                <ClientCard client={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {avisMenuiserie.length > 0 && (
        <section className="section">
          <div className="conteneur">
            <AvisListe avis={avisMenuiserie} />
          </div>
        </section>
      )}

      <Tarifs alt titre="Combien ça coûte." />

      <Contact
        titre="Parlons de votre menuiserie."
        texte="Un premier échange de 30 minutes, gratuit. Je regarde votre site et vos fiches Google avant l’appel, et je vous dis ce que je ferais en premier."
      />
    </>
  );
}
