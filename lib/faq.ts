import { euros, site } from "./site";

export type Question = { q: string; r: string };

const engagement = `${site.tarifs.engagementMois} mois`;

export const faqAccompagnement: Question[] = [
  {
    q: "C'est seulement la fiche Google ?",
    r: "Non. La fiche Google en fait partie, mais l'accompagnement couvre tout ce qui fait qu'on vous trouve : l'audit et la technique de votre site, les contenus et les pages ville, vos avis et les annuaires, et votre présence dans les réponses de ChatGPT, Perplexity ou Gemini.",
  },
  {
    q: "Faut-il déjà avoir un site ?",
    r: `Si vous en avez un, je l'optimise. Sinon, je le crée à partir de ${euros(site.tarifs.site)}, construit pour le référencement dès le départ.`,
  },
  {
    q: "En combien de temps aurai-je des résultats ?",
    r: "La fiche gagne en visibilité dès les premières semaines. Pour viser le top 3, comptez 6 à 9 mois selon la concurrence de votre secteur. L'avance prise est ensuite difficile à rattraper.",
  },
  {
    q: "C'est en plus de la maintenance de mon site ?",
    r: "Tout est compris : hébergement, maintenance et modifications courantes. Un seul abonnement.",
  },
  {
    q: `Pourquoi ${engagement} ?`,
    r: "C'est la durée réaliste pour construire une place solide dans le top 3. Plus court, on s'arrêterait juste avant que le travail porte.",
  },
  {
    q: "Garantissez-vous la première place ?",
    r: "Non. Personne ne contrôle l'algorithme de Google. Je garantis d'actionner chaque levier qui compte et de vous montrer chaque mois ce qui progresse.",
  },
];
