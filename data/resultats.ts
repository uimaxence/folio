/**
 * La section « Ce que vous pouvez en attendre » de l'accueil.
 * Uniquement des chiffres mesurés chez un client, avec leur source. Aucune moyenne tant qu'il n'y a pas
 * assez de clients mesurés pour en calculer une : ajouter une entrée ici suffit à l'afficher.
 */
export type Resultat = { value: string; label: string; source: string };

export const resultats: Resultat[] = [
  {
    value: "×2,8",
    label: "Clics depuis Google pour Fenêtres sur Loir, en sept mois",
    source: "Search Console : 186 clics en mars 2026, 518 en octobre",
  },
  {
    value: "−26 %",
    label: "Coût par clic Google Ads pour Fenêtres & Vérandas LUZ, en un mois",
    source: "Google Ads : de 1,58 € à 1,17 € entre octobre et novembre 2026",
  },
  {
    value: "6 à 9 mois",
    label: "Pour viser les trois premières places de la carte Google dans votre zone",
    source: "Mon estimation, selon la concurrence de votre secteur",
  },
];
