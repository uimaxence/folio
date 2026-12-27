/**
 * Avis réellement publiés par des clients. On coupe avec […], on ne reformule jamais :
 * les superlatifs sont ceux du client.
 */
export type Avis = {
  slug: string;
  nom: string;
  /** Le site du client, affiché sous le nom. */
  site?: { label: string; href: string };
  /** Métier du client, pour filtrer (page /menuisiers). */
  metier?: "menuiserie";
  /** Extrait verbatim, coupures marquées par […]. */
  extrait: string;
};

export const avis: Avis[] = [
  {
    slug: "elisa-chene",
    nom: "Élisa Chene",
    site: { label: "Fenêtres-sur-Loir", href: "https://www.fenetres-sur-loir.fr/" },
    metier: "menuiserie",
    extrait:
      "[…] Le webdesign est moderne, unique et hyper dynamique. Techniquement, le site fonctionne à la perfection […] Maxence est ultra-professionnel, présent et force de proposition à chaque étape.",
  },
  {
    slug: "matteo-robert",
    nom: "Mattéo Robert",
    site: { label: "Boost", href: "https://www.joinboost.fr/" },
    extrait:
      "Bientôt un an que je travaille avec Maxence sur la conception des maquettes de mon application, du branding complet de mon projet […] Les délais sont toujours respectés et Maxence est en plus de ça force de proposition […] Je recommande les yeux fermés.",
  },
  {
    slug: "manon",
    nom: "Manon",
    extrait:
      "Maxence a créé mon site internet, il est dans l'air du temps, et tout s'est très bien passé, très réactif. Je recommande.",
  },
];
