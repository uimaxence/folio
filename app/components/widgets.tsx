/**
 * Les widgets de la section Services : une tuile par service, à la manière des widgets iOS.
 * Tout est en CSS et SVG, sans JavaScript. Les chiffres affichés sont réels et sourcés
 * (Search Console pour Fenêtres sur Loir, Google Ads pour Fenêtres & Vérandas LUZ) : n'en mettre aucun autre.
 * Les animations se lancent quand la section entre à l'écran (classe .visible posée par <Apparait>).
 */
export type WidgetType = "web" | "seo" | "geo" | "ads";

function Web() {
  return (
    <>
      <p className="w-label">Votre site</p>
      <div className="w-page" aria-hidden>
        <span className="w-barre w-nav" />
        <span className="w-barre w-titre" />
        <span className="w-barre w-ligne" />
        <span className="w-barre w-ligne w-courte" />
        <span className="w-bouton" />
      </div>
      <p className="w-pied">De la maquette à la mise en ligne</p>
    </>
  );
}

function Seo() {
  return (
    <>
      <p className="w-label">Clics Google par mois</p>
      <div className="w-courbe">
        <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden>
          <line className="w-trait" x1="6" y1="58" x2="194" y2="12" pathLength="1" />
        </svg>
        <span className="w-point w-debut" aria-hidden />
        <span className="w-point w-fin" aria-hidden />
        <span className="w-valeur w-v1">186</span>
        <span className="w-valeur w-v2">518</span>
      </div>
      <p className="w-pied">Fenêtres sur Loir, de mars à octobre 2026</p>
    </>
  );
}

function Geo() {
  return (
    <>
      <p className="w-label">Dans une IA</p>
      <div className="w-chat" aria-hidden>
        <span className="w-bulle w-question">Un menuisier près de chez moi ?</span>
        <span className="w-bulle w-reponse">
          <i />
          <i />
          <i />
        </span>
      </div>
      <p className="w-pied">Votre entreprise, citée dans la réponse</p>
    </>
  );
}

function Ads() {
  return (
    <>
      <p className="w-label">Coût par clic</p>
      <div className="w-jauges">
        <p>
          <span>Oct.</span>
          <span className="w-jauge" aria-hidden>
            <i style={{ width: "100%" }} />
          </span>
          <span>1,58&nbsp;€</span>
        </p>
        <p>
          <span>Nov.</span>
          <span className="w-jauge w-accent" aria-hidden>
            <i style={{ width: "74%" }} />
          </span>
          <span>1,17&nbsp;€</span>
        </p>
      </div>
      <p className="w-pied">
        <strong>−26&nbsp;%</strong> · Fenêtres &amp; Vérandas LUZ, 2026
      </p>
    </>
  );
}

const contenus = { web: Web, seo: Seo, geo: Geo, ads: Ads };

export function Widget({ type }: { type: WidgetType }) {
  const Contenu = contenus[type];
  return (
    <div className={`widget widget-${type}`}>
      <Contenu />
    </div>
  );
}
