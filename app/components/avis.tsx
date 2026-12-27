import type { Avis } from "@/data/avis";
import { fr } from "@/lib/texte";

/** Les avis cités tels quels : l'extrait, puis qui parle et son site. */
export function AvisListe({ avis }: { avis: Avis[] }) {
  return (
    <ul
      className={
        avis.length === 1 ? "avis avis-seul" : `colonnes avis ${avis.length > 2 ? "colonnes-3" : ""}`
      }
    >
      {avis.map((a) => (
        <li key={a.slug}>
          <figure>
            <blockquote>
              <p>«&nbsp;{fr(a.extrait)}&nbsp;»</p>
            </blockquote>
            <figcaption>
              <span className="font-medium">{a.nom}</span>
              {a.site && (
                <>
                  {" · "}
                  <a href={a.site.href} target="_blank" rel="noreferrer noopener" className="lien">
                    {a.site.label}
                  </a>
                </>
              )}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
