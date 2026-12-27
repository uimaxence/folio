/**
 * Configuration centrale du site. Tout ce qui est affiché à plusieurs endroits
 * (accroche, mail, tarifs, liens) vit ici, une seule fois.
 *
 * Les champs marqués « À REMPLIR » sont à compléter avant la mise en ligne.
 */
export const site = {
  name: "Maxence Cailleau",
  /** Accroche officielle, toujours écrite ainsi. */
  accroche: "développement web & accompagnement SEO",
  url: "https://www.maxence-cailleau.fr",
  email: "maxencecailleau.pro@gmail.com",
  /** Tel qu'il s'affiche. Vide = non affiché. */
  telephone: "07 87 94 98 06",
  ville: "Angers",
  zone: "Angers · à distance partout",

  linkedin: "https://www.linkedin.com/in/maxence-cailleau-814871197/",
  /** À REMPLIR : URL du profil Instagram (vide = lien masqué). */
  instagram: "",
  siren: "980611560",

  tarifs: {
    /** Création d'un site, « à partir de ». */
    site: 900,
    /** À CONFIRMER : même prix qu'une création, ou « Sur devis après un premier appel ». */
    refonte: 900,
    /* L'accompagnement est toujours sur devis : construit pour chaque activité, aucun prix affiché. */
    engagementMois: 9,
  },
};

export const mailtoHref = `mailto:${site.email}`;

/** « 06 12 34 56 78 » → « tel:+33612345678 ». */
export const telHref = `tel:${site.telephone.replace(/[^\d+]/g, "").replace(/^0/, "+33")}`;

/** « 900 € », « 1 500 € » : espace fine avant le symbole. */
export function euros(n: number): string {
  return `${n.toLocaleString("fr-FR")} €`;
}

/* ------------------------------------------------------------------
   Chiffres. Règle DESIGN.md §10.2 : chaque chiffre a une source ou un
   contexte, sinon il n'apparaît pas. Remplir `source` pour l'afficher.
------------------------------------------------------------------- */

export type Chiffre = { valeur: string; texte: string; source: string };

export const chiffres = {
  /** À REMPLIR : source. */
  troisFiches: {
    valeur: "7 clients sur 10",
    texte: "passent par les trois fiches en haut de la carte",
    source: "",
  },
  /** À REMPLIR : source. */
  fiche: {
    valeur: "~90 %",
    texte: "des demandes locales passent par la fiche Google",
    source: "",
  },
  /** À REMPLIR : source. */
  appels: {
    valeur: "3 à 5×",
    texte: "plus d'appels à trafic égal, quand le site convertit",
    source: "",
  },
  top3: {
    valeur: "6 à 9 mois",
    texte: "pour viser le top 3 dans votre zone",
    source: "Mon estimation, selon la concurrence du secteur",
  },
} satisfies Record<string, Chiffre>;

export function avecSource(c: Chiffre): boolean {
  return c.source.trim().length > 0;
}

