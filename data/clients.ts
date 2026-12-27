/**
 * Tous les clients affichés sur l'accueil. Modifier un client = modifier ce fichier, rien d'autre.
 *
 * - `showSite: false` : ni capture, ni lien vers le site. La carte est typographique.
 * - `image` absente : la carte est typographique aussi, même si `showSite` vaut `true`.
 * - `trade` ou `city` vides : la ligne correspondante ne s'affiche pas.
 * - `metrics` : seulement des chiffres réels (Search Console, Google Ads). Vide = pas de bloc.
 *
 * L'ordre du tableau est l'ordre d'affichage, à l'intérieur de chaque statut.
 */

export type Service = "Développement web" | "SEO" | "GEO" | "Google Ads" | "Design";
export type Status = "accompagnement" | "maintenance" | "realisation";

export type Client = {
  name: string;
  trade: string;
  city: string;
  status: Status;
  services: Service[];
  /** false = pas de capture, pas de lien */
  showSite: boolean;
  url?: string;
  image?: string;
  /** « Depuis novembre 2026 » */
  since?: string;
  /** verso : ce que je fais */
  work: string[];
  /** verso : 0 à 3 chiffres */
  metrics: { value: string; label: string }[];
  /** lien vers une page dédiée, ex. /clients/boost */
  caseStudy?: string;
};

export const clients: Client[] = [
  /* ---------- Accompagnement en cours ---------- */
  {
    name: "Fenêtres sur Loir",
    trade: "Menuiserie",
    city: "Anjou",
    status: "accompagnement",
    services: ["Développement web", "SEO", "GEO"],
    showSite: true, // À CONFIRMER
    url: "https://www.fenetres-sur-loir.fr/",
    image: "/shots/fenetres-sur-loir.jpg",
    work: [
      "Suivi mensuel du référencement",
      "Contenus locaux",
      "Cohérence des fiches et des annuaires",
      "Visibilité dans les IA",
    ],
    metrics: [
      { value: "×2,8", label: "Clics depuis Google entre mars et octobre 2026 (Search Console)" },
      { value: "518", label: "Clics depuis Google en octobre 2026, contre 186 en mars" },
    ],
  },
  {
    name: "Fenêtres & Vérandas LUZ",
    trade: "Menuiserie",
    city: "Royan et Jonzac",
    status: "accompagnement",
    services: ["Développement web", "SEO", "Google Ads"],
    showSite: true,
    url: "https://www.fenetresluz.com/",
    image: "/shots/fenetres-luz.jpg",
    since: "Depuis novembre 2026",
    work: [
      "Refonte du site : une page par prestation et par agence",
      "Campagnes Google Ads par agence et par besoin : projets, dépannage",
      "Référencement local et suivi des deux fiches Google",
      "Rapports réguliers par mail",
    ],
    metrics: [
      { value: "−26 %", label: "Coût par clic Google Ads, de 1,58 € à 1,17 € entre octobre et novembre 2026" },
      { value: "589", label: "Clics en novembre 2026" },
      { value: "2", label: "Agences suivies" },
    ],
  },
  {
    name: "BPOuverture",
    trade: "Menuiserie",
    city: "Pouzauges et Les Herbiers",
    status: "accompagnement",
    services: ["Google Ads", "SEO", "GEO"],
    showSite: false, // Je ne fais que le référencement et les campagnes : ni capture, ni lien.
    since: "Depuis décembre 2026",
    work: [
      "Quatre campagnes Google Ads",
      "Pages par commune et par produit",
      "Fiches Google et visibilité dans les IA",
      "Un rapport toutes les deux semaines",
    ],
    metrics: [
      { value: "4", label: "Campagnes Google Ads" },
      { value: "6", label: "Communes ciblées" },
      { value: "2", label: "Agences" },
    ],
  },
  {
    name: "Boost",
    trade: "Communauté d'entrepreneurs",
    city: "Angers",
    status: "accompagnement",
    services: ["Design", "Développement web"],
    showSite: true,
    url: "https://www.joinboost.fr/",
    image: "/clients/boost/affiche-soiree-rentree.webp",
    since: "Depuis septembre 2026",
    work: [
      "Direction artistique de la marque",
      "Design des écrans de l'application mobile",
      "Visuels App Store et Google Play",
      "Posts, stories, affiches d'événements et gestion du site",
    ],
    metrics: [],
    caseStudy: "/clients/boost",
  },

  /* ---------- Maintenance ---------- */
  {
    name: "Malinge & Associés",
    trade: "Menuiserie",
    city: "Le Pin-en-Mauges",
    status: "maintenance",
    services: ["Développement web"],
    showSite: true,
    url: "https://www.malingeassocies.fr/",
    image: "/shots/malinge-associes.jpg",
    work: ["Refonte du site", "Une page par famille de produits et par commune desservie", "Maintenance du site"],
    metrics: [
      { value: "8", label: "Familles de produits, chacune avec sa page" },
      { value: "5", label: "Communes desservies, une page chacune" },
    ],
  },
  {
    name: "Victoria-Luz",
    trade: "Artiste et podcast",
    city: "",
    status: "maintenance",
    services: ["Développement web"],
    showSite: true,
    url: "https://www.victoria-luz.fr/",
    image: "/shots/victoria-luz.jpg",
    work: ["Site réalisé", "Maintenance du site"],
    metrics: [],
  },
  {
    name: "Ciel en Couleurs",
    // À VÉRIFIER : le brief dit « photographe de mariage », l'ancien site (repris ici) décrit des fumigènes colorés pour événements.
    trade: "Fumigènes colorés pour événements",
    city: "Île-de-France",
    status: "maintenance",
    services: ["Développement web"],
    showSite: true,
    url: "https://cielencouleurs.fr/",
    image: "/shots/ciel-en-couleurs.jpg",
    work: ["Site réalisé", "Maintenance du site"],
    metrics: [],
  },
  {
    name: "Raphaëlle Beaufils",
    trade: "Cabinet de psychologie",
    city: "", // À REMPLIR
    status: "maintenance",
    services: ["Développement web"],
    showSite: true, // À REMPLIR : url et image (capture manquante)
    work: ["Site réalisé", "Maintenance du site"],
    metrics: [],
  },
  {
    name: "PCRF",
    trade: "", // À REMPLIR : absent de l'ancien site
    city: "", // À REMPLIR
    status: "maintenance",
    services: ["Développement web"],
    showSite: false, // À REMPLIR : passer à true avec url et image si le site est de moi
    work: ["Maintenance du site"],
    metrics: [],
  },
  {
    name: "Mariealisation",
    trade: "", // À REMPLIR : absent de l'ancien site
    city: "", // À REMPLIR
    status: "maintenance",
    services: ["Développement web"],
    showSite: false, // À REMPLIR : passer à true avec url et image si le site est de moi
    work: ["Maintenance du site"],
    metrics: [],
  },

  /* ---------- Réalisations ---------- */
  {
    name: "Madame Planner",
    trade: "", // À REMPLIR : absent de l'ancien site
    city: "", // À REMPLIR
    status: "realisation",
    services: ["Développement web"],
    showSite: true, // À REMPLIR : url et image (capture manquante)
    work: ["Site réalisé"],
    metrics: [],
  },
  {
    name: "Petit Tonnerre",
    trade: "Association culturelle",
    city: "",
    status: "realisation",
    services: ["Design", "Développement web"],
    showSite: true,
    url: "https://www.petittonnerre.fr/",
    image: "/shots/petit-tonnerre.jpg",
    work: [
      "Une direction artistique fidèle à l'univers de l'association",
      "Les événements et la programmation à venir en première page",
      "Un formulaire de contact et les liens vers les réseaux",
    ],
    metrics: [],
  },
  {
    name: "Mamie SEO",
    trade: "Outil d'analyse de référencement",
    city: "",
    status: "realisation",
    services: ["Développement web"],
    showSite: true,
    url: "https://www.mamie-seo.fr/",
    image: "/shots/mamie-seo.jpg",
    work: [
      "Audit technique, textes et design réunis dans un seul rapport",
      "Une interface simple, qui explique chaque point",
      "Un appel découverte proposé à la fin du rapport",
    ],
    metrics: [],
  },
  {
    name: "Et si mamie était végé",
    trade: "Recettes végétariennes pour sportifs",
    city: "",
    status: "realisation",
    services: ["Développement web", "SEO"],
    showSite: true,
    url: "https://www.mamie-vege.fr/",
    image: "/shots/mamie-vege.jpg",
    work: [
      "Une architecture éditoriale pensée pour Google et la lecture sur mobile",
      "Des articles rapides à publier",
      "Une identité chaleureuse, un ton accessible",
    ],
    metrics: [],
  },
];

/** L'ordre par défaut : les accompagnements d'abord. */
export const statusOrder: Status[] = ["accompagnement", "maintenance", "realisation"];

export const statusLabels: Record<Status, string> = {
  accompagnement: "Accompagnement en cours",
  maintenance: "Maintenance",
  realisation: "Réalisations",
};
