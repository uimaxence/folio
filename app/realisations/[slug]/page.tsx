import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "../../components/contact";
import { project, projectShot, projects } from "@/lib/projects";
import { fr } from "@/lib/texte";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = project(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.categorie.toLowerCase()}`,
    description: fr(p.tagline),
    alternates: { canonical: `/realisations/${p.slug}` },
    openGraph: { title: p.name, description: fr(p.tagline), url: `/realisations/${p.slug}` },
  };
}

/** Une page courte par site : ce que c'est, pour qui, pourquoi, ce que j'ai fait. */
export default async function Realisation({ params }: Props) {
  const { slug } = await params;
  const p = project(slug);
  if (!p) notFound();

  const montrer = p.montrerSite !== false;
  const i = projects.findIndex((x) => x.slug === p.slug);
  const voisins = [projects[(i - 1 + projects.length) % projects.length], projects[(i + 1) % projects.length]];

  return (
    <>
      <section className="hero">
        <div className="conteneur">
          <p className="petit">
            <Link href="/#clients" className="lien">
              Tous les clients
            </Link>
          </p>
          <h1 className="mt-6">{p.name}</h1>
          <p className="petit secondaire mt-6">
            {p.secteur} · {p.annee}
          </p>
          <p className="intro mt-4">{fr(p.tagline)}</p>
          {montrer && (
            <>
              <p className="mt-8">
                <a href={p.url} target="_blank" rel="noreferrer noopener" className="btn btn-secondaire">
                  Voir le site
                </a>
              </p>
              <Image
                src={projectShot(p.slug)}
                alt={`La page d’accueil du site ${p.name}`}
                width={2560}
                height={1600}
                sizes="(min-width: 1296px) 1200px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="mt-12 w-full h-auto border border-line rounded-[4px]"
              />
            </>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="conteneur grille">
          <ul className="lignes lg:col-span-6!">
            <li>
              <h2 className="t-h3">Pour qui</h2>
              <p>{fr(p.cible)}</p>
            </li>
            <li>
              <h2 className="t-h3">Pourquoi</h2>
              <p>{fr(p.pourquoi)}</p>
            </li>
          </ul>
          <div className="lg:col-start-8! lg:col-span-5!">
            <h2 className="t-h3">Ce que j’ai fait</h2>
            <ul className="tirets mt-4">
              {p.fait.map((f) => (
                <li key={f}>{fr(f)}</li>
              ))}
            </ul>
            {p.resultat && (
              <p className="petit secondaire mt-6">
                {fr(`${p.resultat.valeur} ${p.resultat.texte} · ${p.resultat.source}`)}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <h2 className="t-h3">Autres réalisations</h2>
          <ul className="colonnes mt-6">
            {voisins.map((a) => (
              <li key={a.slug}>
                <Link href={`/realisations/${a.slug}`} className="lien">
                  {a.name}
                </Link>
                <p className="petit">{a.secteur}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  );
}
