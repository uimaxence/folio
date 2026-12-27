import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Éditeur, hébergement et données personnelles du site ${site.url}.`,
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <section className="hero">
      <div className="conteneur">
        <h1>Mentions légales</h1>
        <ul className="lignes mt-12 max-w-[960px]">
          <li>
            <h2 className="t-h3">Éditeur</h2>
            <p>
              {site.name}, entrepreneur individuel, {site.accroche}, basé à {site.ville}.
              {site.siren ? ` SIREN ${site.siren}.` : ""}
              <br />
              Contact&nbsp;:{" "}
              <a href={`mailto:${site.email}`} className="lien">
                {site.email}
              </a>
            </p>
          </li>
          <li>
            <h2 className="t-h3">Hébergement</h2>
            <p>
              Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis ·{" "}
              <a href="https://vercel.com" className="lien" target="_blank" rel="noreferrer noopener">
                vercel.com
              </a>
            </p>
          </li>
          <li>
            <h2 className="t-h3">Données personnelles</h2>
            <p>
              Ce site ne dépose aucun cookie de suivi et ne contient aucun formulaire. Les e-mails reçus servent
              uniquement à vous répondre. Vous pouvez en demander la suppression par simple mail.
            </p>
          </li>
          <li>
            <h2 className="t-h3">Propriété intellectuelle</h2>
            <p>
              Les textes, le design et le code de ce site sont la propriété de {site.name}. Les captures d’écran
              des sites clients sont reproduites avec leur accord et restent la propriété de leurs auteurs
              respectifs.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
