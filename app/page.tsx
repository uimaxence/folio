import type { Metadata } from "next";
import Link from "next/link";
import { Apparait } from "./components/apparait";
import { ClientsGrid } from "./components/clients-grid";
import { Contact } from "./components/contact";
import { JsonLd } from "./components/json-ld";
import { ServicesRangee } from "./components/services-rangee";
import { Signature } from "./components/signature";
import { Widget, type WidgetType } from "./components/widgets";
import { graphe } from "@/lib/schema";
import { site } from "@/lib/site";
import { resultats } from "@/data/resultats";
import { fr } from "@/lib/texte";

export const metadata: Metadata = {
  title: { absolute: `Création de site et référencement local à ${site.ville} · ${site.name}` },
  description:
    "Développement web, accompagnement SEO, GEO et Google Ads pour artisans, commerçants et indépendants. Un seul interlocuteur, présent chaque semaine. Basé à Angers, à distance partout en France.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Je vous accompagne dans le développement de votre visibilité en ligne.",
    description:
      "Développement web, accompagnement SEO, GEO et Google Ads. Un seul interlocuteur, présent chaque semaine et chaque mois.",
    url: "/",
  },
};

const services: { titre: string; widget: WidgetType; lignes: string[] }[] = [
  {
    titre: "Développement web",
    widget: "web",
    lignes: ["Un site conçu pour votre métier, rapide et lisible sur mobile.", "Création ou refonte, de la maquette à la mise en ligne."],
  },
  {
    titre: "Accompagnement SEO",
    widget: "seo",
    lignes: ["Votre place sur Google, travaillée chaque mois.", "Site, fiche Google, avis et annuaires."],
  },
  {
    titre: "GEO",
    widget: "geo",
    lignes: [
      "Votre visibilité dans les réponses des IA (ChatGPT, Gemini, etc.).",
      "Des contenus clairs et cohérents, que ces outils peuvent citer.",
    ],
  },
  {
    titre: "Google Ads",
    widget: "ads",
    lignes: ["Des campagnes par besoin et par zone.", "Un budget suivi, des résultats mesurés."],
  },
];

const accompagnement = [
  { titre: "Un point régulier", texte: "Nous faisons le point ensemble, à un rythme fixé dès le départ." },
  { titre: "Un rapport clair", texte: "Ce qui a été fait, les chiffres, la suite. Une page, sans jargon." },
  {
    titre: "Un interlocuteur unique",
    texte: "Vous me joignez directement, par téléphone ou par mail. Je réponds vite.",
  },
];

/* Trois choses à comprendre : ce que je fais, que je suis présent chaque semaine, avec qui je travaille. */
export default function Accueil() {
  return (
    <>
      <JsonLd data={graphe()} />

      <section className="hero">
        <div className="conteneur">
          {/* Les espaces insécables gardent chaque petit mot avec le suivant : aucune ligne ne finit sur « Je vous » ou « dans le ». */}
          <h1 className="entree">
            Je&nbsp;vous accompagne dans&nbsp;le développement de&nbsp;votre visibilité en&nbsp;ligne.
          </h1>
          <div className="mt-12 md:mt-16 entree" style={{ animationDelay: "120ms" }}>
            <ServicesRangee services={services.map((s) => ({ titre: s.titre, ligne: s.lignes[0] }))} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-6 entree" style={{ animationDelay: "220ms" }}>
            <a href="#contact" className="btn btn-principal">
              Me contacter
            </a>
            <a href="#clients" className="btn btn-secondaire">
              Voir mes clients
            </a>
            {/* Un visage dès le premier écran, en petit : c'est une personne qui répond, pas une agence. */}
            <Signature className="sm:ml-5 sm:pl-8 sm:border-l sm:border-line" texte="Indépendant à Angers. C’est moi qui vous réponds." />
          </div>
        </div>
      </section>

      <section id="services" className="section section-alt">
        <div className="conteneur">
          <h2>Services</h2>
          <Apparait className="colonnes colonnes-4 colonnes-widgets mt-12 echelonne">
            {services.map((s) => (
              <div key={s.titre}>
                <Widget type={s.widget} />
                <h3>{s.titre}</h3>
                {s.lignes.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
          </Apparait>
        </div>
      </section>

      <section id="accompagnement" className="section">
        <div className="conteneur grille">
          <div className="lg:col-span-5!">
            <h2>Je travaille avec mes clients chaque semaine et chaque mois.</h2>
            <Signature className="mt-8" texte="Votre seul interlocuteur" />
          </div>
          <Apparait className="lg:col-start-7! lg:col-span-6!">
            <ul className="lignes">
              {accompagnement.map((a) => (
                <li key={a.titre}>
                  <h3>{a.titre}</h3>
                  <p>{a.texte}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 petit">
              <Link href="/accompagnement" className="lien">
                Voir l’accompagnement en détail
              </Link>
            </p>
          </Apparait>
        </div>
      </section>

      <section id="clients" className="section section-alt">
        <div className="conteneur">
          <h2>Clients</h2>
          <div className="mt-8">
            <ClientsGrid />
          </div>
        </div>
      </section>

      <section id="resultats" className="section">
        <div className="conteneur">
          <div className="grille">
            <h2 className="lg:col-span-6!">Ce que vous pouvez en attendre.</h2>
            <p className="intro lg:col-start-8! lg:col-span-5!">
              Chaque activité part d’un point différent. Voici ce que j’ai mesuré chez mes clients, avec la source
              de chaque chiffre.
            </p>
          </div>
          <Apparait className="colonnes colonnes-3 mt-12 echelonne">
            {resultats.map((r) => (
              <div key={r.value}>
                <p className="grand-chiffre">{fr(r.value)}</p>
                <h3 className="mt-4">{fr(r.label)}</h3>
                <p className="mini">{fr(r.source)}</p>
              </div>
            ))}
          </Apparait>
          <p className="mt-12 max-w-[68ch] secondaire">
            Je ne garantis aucune position&nbsp;: personne ne contrôle l’algorithme de Google. Je garantis le
            travail, et les chiffres chaque mois.{" "}
            <Link href="/accompagnement#mois" className="lien">
              Voir ce qui se passe mois après mois
            </Link>
          </p>
        </div>
      </section>

      <Contact />
    </>
  );
}
