import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "../../components/contact";

export const metadata: Metadata = {
  title: "Boost, direction artistique et design d'application",
  description:
    "Boost, communauté d'entrepreneurs à Angers : direction artistique de la marque, écrans de l'application mobile, visuels des stores et supports de communication.",
  alternates: { canonical: "/clients/boost" },
  openGraph: {
    title: "Boost, direction artistique et design d'application",
    url: "/clients/boost",
    images: ["/clients/boost/affiche-soiree-rentree.webp"],
  },
};

type Visuel = { src: string; alt: string; w: number; h: number; large?: boolean };
const dossier = "/clients/boost";

const application: Visuel[] = [
  { src: "app-decouvrir-talents", alt: "Écran d'accueil de l'application Boost : découvrir les talents", w: 393, h: 852 },
  { src: "app-profil", alt: "Écran de profil dans l'application Boost", w: 393, h: 852 },
  { src: "app-tableau-de-bord", alt: "Tableau de bord de l'application Boost", w: 393, h: 1287 },
  { src: "app-chat", alt: "Discussion de groupe dans l'application Boost", w: 393, h: 852 },
];
const stores: Visuel[] = [
  { src: "store-1", alt: "Visuel de présentation de l'application Boost pour les stores, premier écran", w: 1320, h: 2868 },
  { src: "store-2", alt: "Visuel de présentation de l'application Boost pour les stores, deuxième écran", w: 1320, h: 2868 },
  { src: "store-3", alt: "Visuel de présentation de l'application Boost pour les stores, troisième écran", w: 1320, h: 2868 },
];
const communication: Visuel[] = [
  { src: "affiche-soiree-rentree", alt: "Affiche de la soirée de rentrée Boost", w: 1920, h: 1080, large: true },
  { src: "post-instagram", alt: "Post Instagram Boost", w: 1080, h: 1350 },
  { src: "affiche-ecosysteme", alt: "Affiche de l'écosystème Boost", w: 2000, h: 3002 },
  { src: "story-boost-cest-quoi", alt: "Story Instagram : Boost, c'est quoi ?", w: 2000, h: 3545 },
  { src: "banniere-linkedin", alt: "Bannière LinkedIn de Boost", w: 1584, h: 396, large: true },
];

function Galerie({ titre, visuels, colonnes }: { titre: string; visuels: Visuel[]; colonnes: 3 | 4 }) {
  const sizes = (v: Visuel) =>
    v.large ? "(min-width: 1296px) 1200px, 100vw" : `(min-width: 768px) ${colonnes === 4 ? 25 : 33}vw, 50vw`;
  return (
    <section className="section section-alt">
      <div className="conteneur">
        <h2>{titre}</h2>
        <ul className={`galerie galerie-${colonnes} mt-12`}>
          {visuels.map((v) => (
            <li key={v.src} className={v.large ? "large" : undefined}>
              <Image src={`${dossier}/${v.src}.webp`} alt={v.alt} width={v.w} height={v.h} sizes={sizes(v)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Boost() {
  return (
    <>
      <section className="hero">
        <div className="conteneur">
          <p className="petit">
            <Link href="/#clients" className="lien">
              Tous les clients
            </Link>
          </p>
          <h1 className="mt-6">Boost</h1>
          <p className="intro mt-8">
            Boost est une communauté d’entrepreneurs à Angers. Depuis septembre 2026, je conçois sa direction
            artistique, les écrans de son application mobile et ses supports de communication.
          </p>
          <p className="mt-8">
            <a href="https://www.joinboost.fr/" target="_blank" rel="noreferrer noopener" className="btn btn-secondaire">
              Voir le site
            </a>
          </p>
        </div>
      </section>
      <Galerie titre="Application mobile" visuels={application} colonnes={4} />
      <Galerie titre="Visuels des stores" visuels={stores} colonnes={3} />
      <Galerie titre="Communication" visuels={communication} colonnes={3} />
      <Contact />
    </>
  );
}
