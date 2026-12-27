import type { Metadata } from "next";
import { Contact } from "../components/contact";
import { JsonLd } from "../components/json-ld";
import { faqAccompagnement } from "@/lib/faq";
import { faqPage } from "@/lib/schema";
import { avecSource, chiffres, euros, site } from "@/lib/site";
import { fr } from "@/lib/texte";

export const metadata: Metadata = {
  title: "Accompagnement référencement local sur devis, pour artisans et commerçants",
  description:
    "Référencement de votre site (SEO), visibilité dans les IA (GEO), fiche Google et avis, gérés par une seule personne chaque mois. Audit, contenus, technique, hébergement compris. Engagement de 9 mois, un rapport d'une page.",
  alternates: { canonical: "/accompagnement" },
  openGraph: {
    title: "Être trouvé sur Google, puis être appelé.",
    description:
      "Accompagnement mensuel de référencement local pour artisans, commerçants et indépendants. Sur devis, construit pour chaque activité.",
    url: "/accompagnement",
  },
};

const leviers = [
  {
    titre: "Votre site",
    texte:
      "Audit et corrections techniques, une page par prestation, des pages ville solides, des contenus ajoutés chaque mois qui répondent aux questions de vos clients, et un site lisible par les IA.",
  },
  {
    titre: "Votre fiche Google",
    texte:
      "Catégories principale et secondaires, services détaillés, vraies photos de terrain, publications régulières, réponses aux avis. Pour un métier de proximité, la carte compte beaucoup.",
  },
  {
    titre: "Vos signaux de confiance",
    texte:
      "Des avis récents, une présence cohérente sur les annuaires, des liens locaux pertinents. Ce sont aussi les sources dans lesquelles puisent ChatGPT, Perplexity ou Gemini.",
  },
];

const toujours = [
  "Un audit de départ, puis les corrections techniques",
  "Hébergement et maintenance de votre site",
  "Modifications courantes",
  "Surveillance de votre position sur Google",
  "Un rapport mensuel d'une page, sans jargon",
];
const ambition = [
  "Contenus ajoutés chaque mois : pages prestation, pages ville, articles",
  "Publications sur la fiche Google et réponses aux avis",
  "Collecte d'avis (QR code, relances)",
  "Annuaires, citations et liens locaux (CMA, CCI)",
  "Présence dans les réponses des IA (ChatGPT, Perplexity, Gemini)",
];

const varie = [
  { titre: "Votre objectif", texte: "Rester visible, ou grimper dans le top 3." },
  { titre: "Le rythme de travail sur votre fiche", texte: "Publications, photos, réponses aux avis." },
  { titre: "Les contenus à produire", texte: "Pages ville, pages prestations, textes." },
  { titre: "La concurrence de votre zone", texte: "Plus elle est forte, plus il faut de régularité." },
];

const etapes = [
  { titre: "Semaines 1 à 3", texte: "Mise en route. Audit, corrections techniques sur le site, fiche Google réglée, annuaires à jour." },
  { titre: "Mois 1 à 3", texte: "Premiers mouvements. Les premiers contenus sont en ligne, la fiche gagne en visibilité, les premiers avis récents arrivent." },
  { titre: "Mois 4 à 6", texte: "Montée dans la carte. Vous apparaissez sur plus de recherches, dans plus de communes." },
  { titre: "Mois 6 à 9", texte: "Top 3 visé. Figurer parmi les trois fiches en haut de la carte sur vos requêtes clés." },
];

const engagements = [
  {
    titre: "Aucune technique risquée",
    texte: "Pas de bourrage de mots-clés dans le nom de votre fiche : Google peut la suspendre. Je travaille pour le long terme.",
  },
  { titre: "Un rapport que vous comprenez", texte: "Chaque mois : votre position, les avis gagnés, ce qui a été fait. Une page." },
  {
    titre: "Une seule personne, du début à la fin",
    texte: "Design, développement, référencement : c'est moi. Vous savez toujours à qui parler.",
  },
  {
    titre: "Un engagement qui a du sens",
    texte: `${site.tarifs.engagementMois} mois, le temps qu'il faut pour construire une place dans le top 3. L'accompagnement peut évoluer à tout moment pendant la période.`,
  },
];

export default function Accompagnement() {
  const cartes = [chiffres.fiche, chiffres.appels, chiffres.top3].filter(avecSource);
  return (
    <>
      <JsonLd data={faqPage(faqAccompagnement)} />

      <section className="hero">
        <div className="conteneur">
          <p className="petit secondaire">
            Accompagnement mensuel · sur devis
          </p>
          <h1 className="mt-6">Être trouvé sur Google, puis être appelé.</h1>
          <p className="intro mt-8">
            Référencement de votre site, visibilité dans les IA, fiche Google et avis&nbsp;: gérés par une seule
            personne, chaque mois. Pour les artisans, les commerçants, les indépendants et les prestataires.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-principal">
              Me contacter
            </a>
            <a href="#prix" className="btn btn-secondaire">
              Ce qui fait le prix
            </a>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="conteneur grille">
          <h2 className="lg:col-span-5!">Google, la carte, les IA&nbsp;: les trois endroits où l’on vous cherche.</h2>
          <div className="lg:col-start-7! lg:col-span-6!">
            <p className="intro">
              Vos clients vous cherchent dans les résultats Google, dans la carte avec ses trois fiches, et de
              plus en plus dans les réponses de ChatGPT, Perplexity ou Gemini.
            </p>
            <p className="mt-4 max-w-[60ch]">
              Le référencement consiste à travailler les trois en même temps&nbsp;: votre site, votre fiche
              Google, et tout ce qui inspire confiance autour (avis, annuaires, liens locaux). C’est là que je
              concentre le travail, chaque mois.
            </p>
            {cartes.length > 0 && (
              <dl className="chiffres mt-8">
                {cartes.map((c) => (
                  <div key={c.valeur}>
                    <dt>
                      {fr(c.texte)}
                      <br />
                      {fr(c.source)}
                    </dt>
                    <dd>{c.valeur}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      <section id="methode" className="section">
        <div className="conteneur">
          <h2>Trois leviers, travaillés ensemble.</h2>
          <p className="intro mt-6">
            Tout commence par un audit&nbsp;: ce qui bloque, ce qui manque, par où commencer. Ensuite, chaque
            mois, le travail avance sur les trois.
          </p>
          <div className="colonnes colonnes-3 mt-12">
            {leviers.map((l) => (
              <div key={l.titre}>
                <h3>{l.titre}</h3>
                <p>{l.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="compris" className="section section-alt">
        <div className="conteneur">
          <h2>Ce qui est compris.</h2>
          <div className="colonnes mt-12">
            <div>
              <h3>Toujours</h3>
              <ul className="tirets mt-4">
                {toujours.map((t) => (
                  <li key={t}>{fr(t)}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Selon votre ambition</h3>
              <ul className="tirets mt-4">
                {ambition.map((t) => (
                  <li key={t}>{fr(t)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="prix" className="section">
        <div className="conteneur grille">
          <div className="lg:col-span-5!">
            <h2>Un accompagnement sur devis.</h2>
            <p className="intro mt-6">
              Chaque accompagnement est construit pour votre activité, votre zone et vos objectifs. Engagement de{" "}
              {site.tarifs.engagementMois}&nbsp;mois&nbsp;: la durée qu’il faut pour
              construire une place dans le top 3 et la tenir. Aucun frais de mise en route.
            </p>
            <p className="mt-4 max-w-[60ch]">
              Pas encore de site, ou un site à refaire&nbsp;? Je le crée à partir de {euros(site.tarifs.site)},
              construit pour le référencement dès le départ.
            </p>
          </div>
          <div className="lg:col-start-7! lg:col-span-6!">
            <h3>Ce qui fait varier le prix</h3>
            <ul className="lignes mt-4">
              {varie.map((v) => (
                <li key={v.titre}>
                  <p className="text-ink! font-medium">{v.titre}</p>
                  <p>{v.texte}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6">Après un premier audit, gratuit, vous recevez un devis précis, poste par poste.</p>
          </div>
        </div>
      </section>

      <section id="mois" className="section section-alt">
        <div className="conteneur">
          <h2>Ce qui se passe mois après mois.</h2>
          <div className="colonnes colonnes-4 mt-12">
            {etapes.map((e) => (
              <div key={e.titre}>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="engagements" className="section">
        <div className="conteneur grille">
          <h2 className="lg:col-span-5!">Mes engagements.</h2>
          <ul className="lignes lg:col-start-7! lg:col-span-6!">
            {engagements.map((e) => (
              <li key={e.titre}>
                <h3>{e.titre}</h3>
                <p>{fr(e.texte)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ia" className="section section-alt">
        <div className="conteneur grille">
          <h2 className="lg:col-span-6!">Vos clients interrogent aussi ChatGPT, Perplexity ou Gemini.</h2>
          <p className="intro lg:col-start-8! lg:col-span-5!">
            «&nbsp;Quel plombier fiable près de chez moi&nbsp;?&nbsp;» De plus en plus de gens posent la question
            à une IA. Les réponses des IA puisent dans les mêmes annuaires, avis et pages que le référencement
            local. Les premiers installés seront difficiles à déloger. Je peux l’intégrer à votre accompagnement.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur grille">
          <h2 className="lg:col-span-5!">Les questions qu’on me pose sur l’accompagnement.</h2>
          <div className="faq lg:col-start-7! lg:col-span-6!">
            {faqAccompagnement.map((f) => (
              <details key={f.q}>
                <summary>{fr(f.q)}</summary>
                <p>{fr(f.r)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact
        titre="Un audit gratuit ?"
        texte="Je regarde votre fiche Google et votre site, et je vous montre ce qui vous fait perdre des appels : dernière publication qui date, avis sans réponse, prestations invisibles sur Google, concurrents passés devant vous. Sans engagement."
      />
    </>
  );
}
