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

/** Les questions de l'accueil : ce qui bloque juste avant de prendre contact. */
export const faqAccueil: Question[] = [
  {
    q: "Mon site m'appartient-il ?",
    r: "Oui, entièrement. Le code, le nom de domaine et les accès sont à vous. Si vous arrêtez l'accompagnement, vous gardez tout.",
  },
  {
    q: "Comment se passe la création d'un site ?",
    r: "Nous échangeons à chaque étape : maquette, contenus, mise en ligne. Vous voyez tout et vous validez tout, avec un seul interlocuteur du premier appel au rapport mensuel.",
  },
  {
    q: "Suis-je engagé ?",
    r: `La création du site est un achat unique. L'accompagnement mensuel couvre l'hébergement, la maintenance et le référencement ; il est engagé sur ${engagement}.`,
  },
  {
    q: "J'ai déjà un site : faut-il repartir de zéro ?",
    r: "Non. Je garde ce qui marche et je reprends ce qui bloque : le titre, le bouton d'appel, la vitesse, la structure des pages.",
  },
  {
    q: "Pourrai-je modifier mon site moi-même ?",
    r: "Les modifications courantes sont comprises dans l'accompagnement : vous m'écrivez, je m'en occupe. Si vous voulez la main sur certaines pages, nous le prévoyons dès la maquette.",
  },
  {
    q: "Qu'est-ce qui fait varier le prix ?",
    r: `Le nombre de pages, les fonctions (demande de devis, prise de rendez-vous), les contenus à écrire et le niveau de référencement visé. Le site démarre à ${euros(site.tarifs.site)}, l'accompagnement à ${euros(site.tarifs.accompagnement)} par mois. Après un premier échange, vous recevez un devis poste par poste.`,
  },
  {
    q: `Travaillez-vous seulement autour d'${site.ville} ?`,
    r: `Je suis basé à ${site.ville} et j'accompagne des clients partout en France, de la Vendée à la Charente-Maritime. Tout se fait très bien à distance, par téléphone et en visio.`,
  },
  {
    q: "Garantissez-vous des résultats sur Google ?",
    r: "Non. Personne ne contrôle l'algorithme de Google. Je garantis d'actionner chaque levier qui compte et de vous montrer chaque mois ce qui progresse.",
  },
];
