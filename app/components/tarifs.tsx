import Link from "next/link";
import { euros, site } from "@/lib/site";

/** Les deux prix d'appel, et ce qui les fait varier. Repris sur l'accueil et la page menuisiers. */
export function Tarifs({ titre = "Des tarifs clairs.", alt = false }: { titre?: string; alt?: boolean }) {
  return (
    <section id="tarifs" className={`section${alt ? " section-alt" : ""}`}>
      <div className="conteneur grille">
        <div className="lg:col-span-5!">
          <h2>{titre}</h2>
          <p className="intro mt-6">
            Le prix d’un site dépend du nombre de pages et des contenus à écrire. L’accompagnement est construit
            sur mesure. Après un premier échange, vous recevez un devis précis, poste par poste.
          </p>
        </div>
        <ul className="lignes lg:col-start-7! lg:col-span-6!">
          <li>
            <h3>Le site</h3>
            <p>
              <span className="text-ink font-medium">À partir de {euros(site.tarifs.site)}.</span> Création ou
              refonte, payée une fois. Le site vous appartient.
            </p>
          </li>
          <li>
            <h3>L’accompagnement</h3>
            <p>
              <span className="text-ink font-medium">Sur devis.</span> Construit pour votre activité, votre zone
              et vos objectifs&nbsp;: hébergement, maintenance, référencement, rapport mensuel. Engagement de{" "}
              {site.tarifs.engagementMois}
              &nbsp;mois.{" "}
              <Link href="/accompagnement#prix" className="lien">
                Le détail
              </Link>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
