export type Categorie = "Site vitrine" | "Outil" | "App / Branding" | "Association" | "Éditorial";

export type Project = {
  slug: string;
  name: string;
  categorie: Categorie;
  annee: string;
  url: string;
  /** Le secteur, en deux mots, pour la fiche technique. */
  secteur: string;
  /** Une phrase : ce que c'est. */
  tagline: string;
  /** Pour qui le site est fait. */
  cible: string;
  /** Pourquoi ce site, ce qu'il devait faire. */
  pourquoi: string;
  /** Ce que j'ai fait, en trois points. Un chiffre seulement avec sa source. */
  fait: string[];
  /** Un résultat chiffré, seulement avec sa source. Sans source, rien ne s'affiche. */
  resultat?: { valeur: string; texte: string; source: string };
};

/** Les neuf sites présentés, dans l'ordre d'affichage. Capture : /public/shots/<slug>.jpg (2560 × 1600) */
export const projects: Project[] = [
  {
    slug: "fenetres-sur-loir",
    name: "Fenêtres-sur-Loir",
    categorie: "Site vitrine",
    annee: "2025",
    url: "https://www.fenetres-sur-loir.fr/",
    secteur: "Menuiserie · Anjou",
    tagline:
      "Menuiserie familiale installée depuis plus de 20 ans en Anjou. Un site vitrine, des pages par zone d'intervention et un accompagnement mensuel de référencement local.",
    cible:
      "Particuliers et professionnels du Maine-et-Loire qui cherchent des fenêtres, des portes ou des volets près de chez eux.",
    pourquoi:
      "Rassurer les particuliers qui comparent plusieurs menuisiers, déclencher la demande de devis, puis faire remonter l'entreprise sur les recherches locales.",
    fait: [
      "Une page par zone d'intervention et une fiche Google réglée champ par champ.",
      "Un catalogue produits structuré et un formulaire de devis simple.",
      "Chaque mois : position sur Google, avis, annuaires. Clics Google ×2,8 entre mars et octobre 2026, 186 puis 518 par mois (Search Console).",
    ],
    resultat: {
      valeur: "×2,8",
      texte: "clics Google entre mars et octobre 2026",
      source: "Search Console, 186 puis 518 clics par mois",
    },
  },
  {
    slug: "fenetres-luz",
    name: "Fenêtres & Vérandas Luz",
    categorie: "Site vitrine",
    annee: "2026",
    url: "https://www.fenetresluz.com/",
    secteur: "Menuiserie et vérandas · Charente-Maritime",
    tagline:
      "Menuisier-installateur à Jonzac et Royan : fenêtres, portes, vérandas, pergolas, volets et portails. Refonte du site, une page par prestation et par agence, et le référencement local chaque mois.",
    cible:
      "Propriétaires de maisons en Charente-Maritime, dans l'ouest de la Charente et le nord de la Gironde, qui rénovent, agrandissent ou équipent leur extérieur.",
    pourquoi:
      "Rendre lisible une offre large, onze prestations et deux agences, rassurer avec les labels et les avis, et amener à la demande de devis.",
    fait: [
      "Une page par prestation, des fenêtres aux pergolas bioclimatiques, et une page par agence, Jonzac et Royan.",
      "Les labels RGE, Qualibat et Menuisier d'Excellence MéO, les avis Google des deux agences et le parcours en quatre étapes, du rendez-vous à la pose.",
      "Chaque mois : position sur Google, fiches Google des deux agences, avis, annuaires.",
    ],
  },
  {
    slug: "malinge-associes",
    name: "Malinge & Associés",
    categorie: "Site vitrine",
    annee: "2026",
    url: "https://www.malingeassocies.fr/",
    secteur: "Menuiserie et agencement · Mauges",
    tagline:
      "Menuiserie et agencement sur mesure dans les Mauges, de la conception à la pose. Refonte du site, huit familles de produits, une page par commune desservie, et le référencement local chaque mois.",
    cible:
      "Particuliers des Mauges, du Choletais et de l'agglomération angevine qui rénovent ou construisent, et veulent un seul interlocuteur de l'étude à la pose.",
    pourquoi:
      "Montrer un atelier de huit personnes qui étudie, fabrique et pose en interne, rassurer avec les labels et les avis, puis déclencher la demande de devis depuis chaque commune.",
    fait: [
      "Huit familles de produits, des portes d'entrée au mobilier sur mesure, chacune avec sa page.",
      "Une page par commune desservie : Beaupréau, Cholet, Chemillé, Sèvremoine, Angers. Les labels RGE Qualibat et Menuisier d'Excellence MéO, les avis Google, un devis gratuit depuis chaque page.",
      "Chaque mois : position sur Google, fiche Google, avis, annuaires.",
    ],
  },
  {
    slug: "victoria-luz",
    name: "Victoria Luz",
    categorie: "Site vitrine",
    annee: "2026",
    url: "https://www.victoria-luz.fr/",
    secteur: "Tatouage · reconstruction",
    tagline:
      "Artiste tatoueuse spécialisée en reconstruction corporelle : tatouage, dermopigmentation et prise de rendez-vous.",
    cible:
      "Des femmes qui cherchent un tatouage ou une reconstruction (aréoles, cicatrices) dans un cadre rassurant.",
    pourquoi:
      "Un sujet intime : le site devait mettre en confiance avant le premier message et montrer chaque prestation clairement.",
    fait: [
      "Un univers doux, entre art et soin du corps.",
      "Des prestations structurées : tatouage, reconstruction, maquillage semi-permanent.",
      "Un parcours de prise de rendez-vous court, le podcast et les événements mis en avant.",
    ],
  },
  {
    slug: "ciel-en-couleurs",
    name: "Ciel en Couleurs",
    categorie: "Site vitrine",
    annee: "2026",
    url: "https://cielencouleurs.fr/",
    secteur: "Événementiel · Île-de-France",
    tagline:
      "Fumigènes colorés pour les mariages, les gender reveals et les événements pro, en Île-de-France.",
    cible: "Couples, futurs parents et organisateurs d'événements en Île-de-France.",
    pourquoi:
      "Un service qui se vend à l'image : le site devait montrer le résultat en grand et rassurer sur la sécurité.",
    fait: [
      "Un ton poétique et des visuels en grand pour montrer les prestations.",
      "Une page par prestation : mariage, gender reveal, événements pro.",
      "Un formulaire de devis et une section sécurité et certifications.",
    ],
  },
  {
    slug: "petit-tonnerre",
    name: "Petit Tonnerre",
    categorie: "Association",
    annee: "2025",
    url: "https://www.petittonnerre.fr/",
    secteur: "Association culturelle",
    tagline:
      "Association culturelle qui organise des rendez-vous musicaux et familiaux. Programmation, identité et contact.",
    cible: "Le public local et les partenaires culturels intéressés par des événements musicaux accessibles.",
    pourquoi: "Donner un lieu en ligne à la programmation et faciliter le contact des partenaires.",
    fait: [
      "Une direction artistique fidèle à l'univers de l'association.",
      "Les événements et la programmation à venir en première page.",
      "Un formulaire de contact et les liens vers les réseaux.",
    ],
  },
  {
    slug: "joinboost",
    name: "Boost",
    categorie: "App / Branding",
    annee: "2025",
    url: "https://www.joinboost.fr/",
    secteur: "Programme pour entrepreneurs",
    tagline:
      "Programme d'accélération pour jeunes entrepreneurs : maquettes de l'application, identité complète et site de candidature.",
    cible: "Porteurs de projets et jeunes fondateurs qui cherchent un collectif pour lancer leur entreprise.",
    pourquoi:
      "Un programme neuf : il fallait une identité reconnaissable et une page qui donne envie de candidater.",
    fait: [
      "Le branding complet et les maquettes de l'application.",
      "Une page de présentation claire, orientée vers la candidature.",
      "Une base pensée pour évoluer avec la communauté.",
    ],
  },
  {
    slug: "mamie-seo",
    name: "Mamie SEO",
    categorie: "Outil",
    annee: "2025",
    url: "https://www.mamie-seo.fr/",
    secteur: "Outil de référencement",
    tagline:
      "Un outil d'analyse de référencement en 60 secondes pour les indépendants et les petites entreprises. Un rapport concret, sans jargon.",
    cible: "Freelances, artisans et TPE qui veulent savoir où ils en sont sur Google.",
    pourquoi: "Rendre lisible un audit technique pour quelqu'un qui ne fait pas ce métier.",
    fait: [
      "Audit technique, textes et design réunis dans un seul rapport.",
      "Une interface volontairement simple, qui explique chaque point.",
      "Un appel découverte proposé à la fin du rapport.",
    ],
  },
  {
    slug: "mamie-vege",
    name: "Et si mamie était végé",
    categorie: "Éditorial",
    annee: "2025",
    url: "https://www.mamie-vege.fr/",
    secteur: "Recettes pour sportifs",
    tagline:
      "Recettes végétariennes riches en protéines pour les sportifs. Articles, plannings de repas et conseils.",
    cible: "Sportifs végétariens et végétaliens qui cherchent des repas protéinés faciles à préparer.",
    pourquoi:
      "Un site de contenu : la structure devait servir la lecture sur mobile et le référencement de chaque recette.",
    fait: [
      "Une architecture éditoriale pensée pour Google et la lecture sur mobile.",
      "Des articles rapides à publier.",
      "Une identité chaleureuse, un ton accessible.",
    ],
  },
];

export function projectShot(slug: string): string {
  return `/shots/${slug}.jpg`;
}

export function project(slug: string): Project | undefined {
  return projects.find((x) => x.slug === slug);
}
