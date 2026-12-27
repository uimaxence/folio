import { fr } from "@/lib/texte";
import { Signature } from "./signature";
import { mailtoHref, site, telHref } from "@/lib/site";

/** Une phrase, le téléphone et le mail en grand. Le téléphone ne s'affiche que s'il est renseigné dans lib/site.ts. */
export function Contact({
  titre = "Parlons de votre visibilité.",
  texte = "Appelez-moi ou écrivez-moi. Je vous réponds directement, et vite.",
}: {
  titre?: string;
  texte?: string;
}) {
  return (
    <section id="contact" className="section section-alt">
      <div className="conteneur grille">
        <div className="lg:col-span-5!">
          <h2>{fr(titre)}</h2>
          <p className="intro mt-6">{fr(texte)}</p>
          <Signature className="mt-8" texte="Au téléphone comme par mail, c’est moi." />
        </div>
        <div className="lg:col-start-7! lg:col-span-6! contact-liens">
          {site.telephone && <a href={telHref}>{site.telephone.replace(/ /g, "\u00a0")}</a>}
          <a href={mailtoHref}>{site.email}</a>
        </div>
      </div>
    </section>
  );
}
