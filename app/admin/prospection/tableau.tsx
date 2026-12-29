"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  conflitRdv,
  type ChampsIndispo,
  type Indispo,
} from "@/lib/admin/agenda";
import {
  labelStatut,
  STATUTS,
  type ChampsProspect,
  type Prospect,
  type Statut,
} from "@/lib/admin/prospection";
import { Agenda } from "./agenda";

type Vue = "menuisiers" | "agenda";
type Filtre = "tous" | "appeles" | Statut;
type Etat =
  | { type: "repos" }
  | { type: "envoi" }
  | { type: "ok" }
  | { type: "erreur"; message: string };

const normaliser = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const jourFr = (d: string) => d.slice(0, 10).split("-").reverse().join("/");

class ErreurApi extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function appeler<T>(
  url: string,
  init?: { method: string; corps?: unknown },
): Promise<T> {
  const rep = await fetch(url, {
    method: init?.method ?? "GET",
    headers:
      init?.corps !== undefined
        ? { "Content-Type": "application/json" }
        : undefined,
    body: init?.corps !== undefined ? JSON.stringify(init.corps) : undefined,
  });
  const corps = (await rep.json().catch(() => null)) as
    (T & { erreur?: string }) | null;
  if (!rep.ok || !corps)
    throw new ErreurApi(corps?.erreur ?? "Erreur du serveur.", rep.status);
  return corps;
}

export function Tableau({
  initial,
  indisposInitiales,
  jour,
}: {
  initial: Prospect[];
  indisposInitiales: Indispo[];
  jour: string;
}) {
  const router = useRouter();
  const [prospects, setProspects] = useState(initial);
  const [indispos, setIndispos] = useState(indisposInitiales);
  const [vue, setVue] = useState<Vue>("menuisiers");
  // Menuisier pour qui on cherche un créneau dans l'agenda.
  const [aPlacer, setAPlacer] = useState<number | null>(null);
  const [filtre, setFiltre] = useState<Filtre>("tous");
  const [recherche, setRecherche] = useState("");
  const [ouverts, setOuverts] = useState<Set<number>>(() => new Set());
  const [ajout, setAjout] = useState(false);
  const [etat, setEtat] = useState<Etat>({ type: "repos" });
  const enCours = useRef(0);
  const minuteur = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---------- enregistrement ---------- */

  async function enregistrer<T>(action: () => Promise<T>): Promise<T | null> {
    enCours.current += 1;
    if (minuteur.current) clearTimeout(minuteur.current);
    setEtat({ type: "envoi" });
    try {
      const r = await action();
      enCours.current -= 1;
      if (enCours.current === 0) {
        setEtat({ type: "ok" });
        minuteur.current = setTimeout(() => setEtat({ type: "repos" }), 1800);
      }
      return r;
    } catch (e) {
      enCours.current -= 1;
      const status = e instanceof ErreurApi ? e.status : 0;
      if (status === 401) {
        setEtat({
          type: "erreur",
          message: "Session expirée. Reconnectez-vous.",
        });
        router.refresh();
        return null;
      }
      setEtat({
        type: "erreur",
        message:
          e instanceof ErreurApi
            ? `Non enregistré : ${e.message}`
            : "Non enregistré : pas de réseau.",
      });
      // On se recale sur la base pour ne pas afficher une valeur qui n'y est pas.
      appeler<{ prospects: Prospect[] }>("/api/admin/prospects")
        .then((r) => setProspects(r.prospects))
        .catch(() => {});
      appeler<{ indisponibilites: Indispo[] }>("/api/admin/agenda")
        .then((r) => setIndispos(r.indisponibilites))
        .catch(() => {});
      return null;
    }
  }

  const remplacer = (p: Prospect) =>
    setProspects((liste) => liste.map((x) => (x.id === p.id ? p : x)));

  function modifier(id: number, champs: Partial<ChampsProspect>) {
    // Affichage immédiat, puis la version de la base remplace la ligne.
    setProspects((liste) =>
      liste.map((x) => {
        if (x.id !== id) return x;
        const suite = { ...x, ...champs };
        if (
          champs.statut &&
          champs.statut !== x.statut &&
          champs.dernier_appel === undefined
        )
          suite.dernier_appel = jour;
        return suite;
      }),
    );
    void enregistrer(async () => {
      const r = await appeler<{ prospect: Prospect }>(
        `/api/admin/prospects/${id}`,
        { method: "PATCH", corps: champs },
      );
      remplacer(r.prospect);
    });
  }

  async function noterAppel(id: number, note: string): Promise<boolean> {
    const r = await enregistrer(() =>
      appeler<{ prospect: Prospect }>(`/api/admin/prospects/${id}/appels`, {
        method: "POST",
        corps: { note },
      }),
    );
    if (r) remplacer(r.prospect);
    return !!r;
  }

  async function supprimer(p: Prospect) {
    if (
      !window.confirm(
        `Supprimer ${p.entreprise} et tout son historique d'appels ?`,
      )
    )
      return;
    const r = await enregistrer(() =>
      appeler<{ ok: true }>(`/api/admin/prospects/${p.id}`, {
        method: "DELETE",
      }),
    );
    if (r) setProspects((liste) => liste.filter((x) => x.id !== p.id));
  }

  async function creer(champs: Partial<ChampsProspect>): Promise<boolean> {
    const r = await enregistrer(() =>
      appeler<{ prospect: Prospect }>("/api/admin/prospects", {
        method: "POST",
        corps: champs,
      }),
    );
    if (!r) return false;
    setProspects((liste) => [...liste, r.prospect]);
    setFiltre("tous");
    setRecherche("");
    setOuverts((o) => new Set(o).add(r.prospect.id));
    setAjout(false);
    requestAnimationFrame(() =>
      document
        .getElementById(`prospect-${r.prospect.id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
    return true;
  }

  /* ---------- agenda ---------- */

  function reserver(id: number, dateRdv: string) {
    modifier(id, { statut: "rdv_pris", date_rdv: dateRdv });
    setAPlacer(null);
  }

  function placer(id: number) {
    setAPlacer(id);
    setVue("agenda");
    window.scrollTo({ top: 0 });
  }

  async function bloquer(champs: ChampsIndispo): Promise<boolean> {
    const r = await enregistrer(() =>
      appeler<{ indisponibilite: Indispo }>("/api/admin/agenda", {
        method: "POST",
        corps: champs,
      }),
    );
    if (!r) return false;
    setIndispos((liste) =>
      [...liste, r.indisponibilite].sort(
        (a, b) =>
          a.jour.localeCompare(b.jour) ||
          (a.debut ?? "").localeCompare(b.debut ?? "") ||
          a.id - b.id,
      ),
    );
    return true;
  }

  function debloquer(id: number) {
    setIndispos((liste) => liste.filter((i) => i.id !== id));
    void enregistrer(() =>
      appeler<{ ok: true }>(`/api/admin/agenda/${id}`, { method: "DELETE" }),
    );
  }

  async function deconnecter() {
    await fetch("/api/admin/deconnexion", { method: "POST" }).catch(() => {});
    router.refresh();
  }

  const basculer = (id: number) =>
    setOuverts((o) => {
      const n = new Set(o);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  /* ---------- compteurs et filtres ---------- */

  const compteurs = useMemo(
    () => ({
      a_appeler: prospects.filter((p) => p.statut === "a_appeler").length,
      appeles: prospects.filter((p) => p.statut !== "a_appeler").length,
      rdv_pris: prospects.filter((p) => p.statut === "rdv_pris").length,
      en_attente: prospects.filter((p) => p.statut === "en_attente").length,
    }),
    [prospects],
  );

  const visibles = useMemo(() => {
    const q = normaliser(recherche.trim());
    return prospects.filter((p) => {
      if (
        filtre === "appeles"
          ? p.statut === "a_appeler"
          : filtre !== "tous" && p.statut !== filtre
      )
        return false;
      return (
        !q ||
        normaliser(`${p.entreprise} ${p.ville} ${p.departement}`).includes(q)
      );
    });
  }, [prospects, filtre, recherche]);

  const cartes: { id: Filtre; label: string; n: number }[] = [
    { id: "a_appeler", label: "À appeler", n: compteurs.a_appeler },
    { id: "appeles", label: "Appelés", n: compteurs.appeles },
    { id: "rdv_pris", label: "Rendez-vous pris", n: compteurs.rdv_pris },
    { id: "en_attente", label: "En attente", n: compteurs.en_attente },
  ];

  return (
    <div className="adm-page">
      <header className="adm-haut">
        <h1 className="adm-titre">Prospection MéO</h1>
        <div className="adm-haut-actions">
          <a href="/api/admin/export" className="btn btn-secondaire" download>
            Exporter en CSV
          </a>
          <button type="button" className="adm-lien" onClick={deconnecter}>
            Se déconnecter
          </button>
        </div>
      </header>

      <div className="adm-onglets" role="tablist" aria-label="Vue">
        <button
          type="button"
          role="tab"
          aria-selected={vue === "menuisiers"}
          onClick={() => setVue("menuisiers")}
        >
          Menuisiers
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={vue === "agenda"}
          onClick={() => setVue("agenda")}
        >
          Agenda
        </button>
      </div>

      {vue === "agenda" ? (
        <Agenda
          prospects={prospects}
          indispos={indispos}
          aPlacer={aPlacer}
          onAnnulerPlacement={() => {
            setAPlacer(null);
            setVue("menuisiers");
          }}
          onReserver={reserver}
          onBloquer={bloquer}
          onDebloquer={debloquer}
        />
      ) : (
        <>
          <ul className="adm-compteurs" aria-label="Compteurs">
            {cartes.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={filtre === c.id}
                  onClick={() => setFiltre(filtre === c.id ? "tous" : c.id)}
                >
                  <span className="adm-compteur-n">{c.n}</span>
                  <span className="adm-compteur-l">{c.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="adm-outils">
            <label className="adm-recherche">
              <span className="sr-only">Rechercher par nom ou ville</span>
              <input
                type="search"
                placeholder="Rechercher un nom, une ville"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
              />
            </label>
            <span className="adm-filtre">
              <select
                aria-label="Filtrer par statut"
                value={filtre}
                onChange={(e) => setFiltre(e.target.value as Filtre)}
              >
                <option value="tous">Tous les statuts</option>
                <option value="appeles">Déjà appelés</option>
                {STATUTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </span>
            <button
              type="button"
              className="btn btn-principal"
              onClick={() => setAjout((a) => !a)}
              aria-expanded={ajout}
            >
              Ajouter un menuisier
            </button>
          </div>

          {ajout && (
            <FormulaireAjout
              onCreer={creer}
              onAnnuler={() => setAjout(false)}
            />
          )}

          <p className="adm-total mini secondaire">
            {visibles.length === prospects.length
              ? `${prospects.length} menuisier${prospects.length > 1 ? "s" : ""}`
              : `${visibles.length} sur ${prospects.length}`}
          </p>

          {visibles.length === 0 ? (
            <p className="adm-vide secondaire">
              Aucun menuisier ne correspond.
            </p>
          ) : (
            <ul className="adm-liste">
              {visibles.map((p) => (
                <Ligne
                  key={p.id}
                  p={p}
                  jour={jour}
                  ouvert={ouverts.has(p.id)}
                  onBasculer={() => basculer(p.id)}
                  onModifier={(champs) => modifier(p.id, champs)}
                  onNoter={(note) => noterAppel(p.id, note)}
                  onSupprimer={() => supprimer(p)}
                  onPlacer={() => placer(p.id)}
                  conflit={
                    p.statut === "rdv_pris" && p.date_rdv
                      ? conflitRdv(p.date_rdv, p.id, indispos, prospects)
                      : null
                  }
                />
              ))}
            </ul>
          )}
        </>
      )}

      <div
        className="adm-etat"
        data-type={etat.type}
        role="status"
        aria-live="polite"
      >
        {etat.type === "envoi" && "Enregistrement…"}
        {etat.type === "ok" && "Enregistré"}
        {etat.type === "erreur" && etat.message}
      </div>
    </div>
  );
}

/* ---------- une ligne ---------- */

function Ligne({
  p,
  jour,
  ouvert,
  onBasculer,
  onModifier,
  onNoter,
  onSupprimer,
  onPlacer,
  conflit,
}: {
  p: Prospect;
  jour: string;
  ouvert: boolean;
  onBasculer: () => void;
  onModifier: (champs: Partial<ChampsProspect>) => void;
  onNoter: (note: string) => Promise<boolean>;
  onSupprimer: () => void;
  onPlacer: () => void;
  conflit: string | null;
}) {
  const lieu = [p.ville, p.departement && `(${p.departement})`]
    .filter(Boolean)
    .join(" ");
  const rappelDu =
    p.statut === "a_rappeler" && !!p.date_rappel && p.date_rappel <= jour;
  const idDetail = `detail-${p.id}`;

  return (
    <li className="adm-ligne" id={`prospect-${p.id}`} data-ouvert={ouvert}>
      <div className="adm-resume">
        <button
          type="button"
          className="adm-ident"
          onClick={onBasculer}
          aria-expanded={ouvert}
          aria-controls={idDetail}
        >
          <span className="adm-nom">{p.entreprise}</span>
          <span className="adm-lieu secondaire">
            {lieu || "Ville inconnue"}
          </span>
          <svg className="adm-chevron" viewBox="0 0 12 12" aria-hidden="true">
            <path
              d="M3 4.5 6 7.5 9 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>

        <div className="adm-tel">
          {p.telephone ? (
            <a href={`tel:${p.telephone.replace(/[^\d+]/g, "")}`}>
              {p.telephone.replace(/ /g, "\u00a0")}
            </a>
          ) : (
            <span className="secondaire">Pas de numéro</span>
          )}
        </div>

        <span className="adm-pastille" data-statut={p.statut}>
          <select
            aria-label={`Statut de ${p.entreprise}`}
            value={p.statut}
            onChange={(e) => onModifier({ statut: e.target.value as Statut })}
          >
            {STATUTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </span>

        {/* Jamais appelé : pas de champ date vide, il apparaît (rempli) au premier changement de statut. */}
        {(p.statut !== "a_appeler" || p.dernier_appel) && (
          <div className="adm-dates">
            <ChampDate
              label="Dernier appel"
              valeur={p.dernier_appel}
              onEnregistrer={(v) => onModifier({ dernier_appel: v })}
            />
            {p.statut === "rdv_pris" && (
              <div className="adm-rdv">
                <ChampDate
                  label="Rendez-vous"
                  heure
                  accent={!!conflit}
                  valeur={p.date_rdv}
                  onEnregistrer={(v) => onModifier({ date_rdv: v })}
                />
                {conflit && <p className="adm-alerte">{conflit}</p>}
                <button type="button" className="adm-lien" onClick={onPlacer}>
                  {p.date_rdv ? "Voir l'agenda" : "Choisir un créneau"}
                </button>
              </div>
            )}
            {p.statut === "a_rappeler" && (
              <ChampDate
                label={rappelDu ? "Rappel, à faire" : "Rappel"}
                accent={rappelDu}
                valeur={p.date_rappel}
                onEnregistrer={(v) => onModifier({ date_rappel: v })}
              />
            )}
          </div>
        )}
      </div>

      {!ouvert && p.note && <p className="adm-apercu secondaire">{p.note}</p>}

      {ouvert && (
        <div className="adm-detail" id={idDetail}>
          <div className="adm-grille">
            <ChampTexte
              label="Entreprise"
              valeur={p.entreprise}
              requis
              onEnregistrer={(v) => onModifier({ entreprise: v })}
            />
            <ChampTexte
              label="Ville"
              valeur={p.ville}
              onEnregistrer={(v) => onModifier({ ville: v })}
            />
            <ChampTexte
              label="Département"
              valeur={p.departement}
              maxLength={3}
              inputMode="numeric"
              onEnregistrer={(v) => onModifier({ departement: v })}
            />
            <ChampTexte
              label="Téléphone"
              type="tel"
              valeur={p.telephone}
              onEnregistrer={(v) => onModifier({ telephone: v })}
            />
            <ChampTexte
              label="Interlocuteur"
              valeur={p.interlocuteur}
              placeholder="Nom"
              onEnregistrer={(v) => onModifier({ interlocuteur: v })}
            />
            <ChampTexte
              label="Rôle"
              valeur={p.role}
              placeholder="Gérant, assistante…"
              onEnregistrer={(v) => onModifier({ role: v })}
            />
            <ChampTexte
              label="Adresse mail"
              type="email"
              valeur={p.email}
              lien={p.email ? `mailto:${p.email}` : undefined}
              onEnregistrer={(v) => onModifier({ email: v })}
            />
          </div>
          <ChampTexte
            label="Note"
            multiligne
            valeur={p.note}
            onEnregistrer={(v) => onModifier({ note: v })}
          />

          <Historique p={p} onNoter={onNoter} />

          <div className="adm-detail-pied">
            <button
              type="button"
              className="adm-lien adm-danger"
              onClick={onSupprimer}
            >
              Supprimer ce menuisier
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

function Historique({
  p,
  onNoter,
}: {
  p: Prospect;
  onNoter: (note: string) => Promise<boolean>;
}) {
  const [note, setNote] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function ajouter(e: React.FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    setEnvoi(true);
    if (await onNoter(note)) setNote("");
    setEnvoi(false);
  }

  return (
    <section
      className="adm-historique"
      aria-label={`Historique des appels, ${p.entreprise}`}
    >
      <h2 className="adm-sous-titre">Historique des appels</h2>
      <form className="adm-journal" onSubmit={ajouter}>
        <label className="sr-only" htmlFor={`journal-${p.id}`}>
          Noter un appel
        </label>
        <input
          id={`journal-${p.id}`}
          type="text"
          placeholder={`Noter un appel (statut : ${labelStatut(p.statut).toLowerCase()})`}
          value={note}
          maxLength={2000}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-secondaire"
          disabled={envoi || !note.trim()}
        >
          Ajouter
        </button>
      </form>
      {p.appels.length === 0 ? (
        <p className="mini secondaire">Aucun appel pour l&apos;instant.</p>
      ) : (
        <ol className="adm-appels">
          {p.appels.map((a) => (
            <li key={a.id}>
              <span className="adm-appel-date">{jourFr(a.date)}</span>
              <span className="adm-appel-statut" data-statut={a.statut}>
                {labelStatut(a.statut)}
              </span>
              {a.note && <span className="adm-appel-note">{a.note}</span>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/* ---------- champs qui s'enregistrent seuls ---------- */

/**
 * Texte : enregistré quand on quitte le champ, s'il a changé. Le `key` sur la valeur
 * recale le brouillon quand la base renvoie autre chose.
 */
function ChampTexte(props: {
  label: string;
  valeur: string;
  onEnregistrer: (v: string) => void;
  type?: "text" | "tel" | "email";
  multiligne?: boolean;
  requis?: boolean;
  placeholder?: string;
  maxLength?: number;
  inputMode?: "numeric";
  lien?: string;
}) {
  return <ChampTexteInterne key={props.valeur} {...props} />;
}

function ChampTexteInterne({
  label,
  valeur,
  onEnregistrer,
  type = "text",
  multiligne,
  requis,
  placeholder,
  maxLength,
  inputMode,
  lien,
}: Parameters<typeof ChampTexte>[0]) {
  const [brouillon, setBrouillon] = useState(valeur);

  function quitter() {
    const v = brouillon.trim();
    if (requis && !v) {
      setBrouillon(valeur);
      return;
    }
    if (v !== valeur) onEnregistrer(v);
  }

  return (
    <label className={`adm-champ${multiligne ? " adm-champ-large" : ""}`}>
      <span>
        {label}
        {lien && (
          <a href={lien} className="adm-champ-lien">
            Écrire
          </a>
        )}
      </span>
      {multiligne ? (
        <textarea
          rows={3}
          value={brouillon}
          maxLength={2000}
          onChange={(e) => setBrouillon(e.target.value)}
          onBlur={quitter}
        />
      ) : (
        <input
          type={type}
          value={brouillon}
          placeholder={placeholder}
          maxLength={maxLength ?? (type === "email" ? 160 : 120)}
          inputMode={inputMode}
          onChange={(e) => setBrouillon(e.target.value)}
          onBlur={quitter}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
        />
      )}
    </label>
  );
}

/**
 * Date : enregistrée dès qu'elle est complète et plausible (le sélecteur natif du téléphone
 * la donne d'un coup), sinon quand on quitte le champ. Vider le champ efface la date.
 */
function ChampDate(props: {
  label: string;
  valeur: string | null;
  onEnregistrer: (v: string | null) => void;
  heure?: boolean;
  accent?: boolean;
}) {
  return <ChampDateInterne key={props.valeur ?? ""} {...props} />;
}

function ChampDateInterne({
  label,
  valeur,
  onEnregistrer,
  heure,
  accent,
}: Parameters<typeof ChampDate>[0]) {
  const [brouillon, setBrouillon] = useState(valeur ?? "");
  const plausible = (v: string) => {
    const an = Number(v.slice(0, 4));
    return an >= 2020 && an <= 2100;
  };
  const envoyer = (v: string) => {
    if (v === (valeur ?? "")) return;
    if (v === "") onEnregistrer(null);
    else if (plausible(v)) onEnregistrer(v);
  };

  return (
    <label className="adm-date" data-accent={accent || undefined}>
      <span>{label}</span>
      <input
        type={heure ? "datetime-local" : "date"}
        value={brouillon}
        onChange={(e) => {
          setBrouillon(e.target.value);
          if (e.target.value === "" || plausible(e.target.value))
            envoyer(e.target.value);
        }}
        onBlur={() => envoyer(brouillon)}
      />
    </label>
  );
}

/* ---------- ajout ---------- */

function FormulaireAjout({
  onCreer,
  onAnnuler,
}: {
  onCreer: (champs: Partial<ChampsProspect>) => Promise<boolean>;
  onAnnuler: () => void;
}) {
  const [champs, setChamps] = useState({
    entreprise: "",
    ville: "",
    departement: "",
    telephone: "",
  });
  const [envoi, setEnvoi] = useState(false);
  const maj =
    (cle: keyof typeof champs) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setChamps((c) => ({ ...c, [cle]: e.target.value }));

  async function valider(e: React.FormEvent) {
    e.preventDefault();
    setEnvoi(true);
    await onCreer(champs);
    setEnvoi(false);
  }

  return (
    <form className="adm-ajout" onSubmit={valider}>
      <h2 className="adm-sous-titre">Nouveau menuisier</h2>
      <div className="adm-grille">
        <label className="adm-champ">
          <span>Entreprise</span>
          <input
            required
            maxLength={120}
            value={champs.entreprise}
            onChange={maj("entreprise")}
            autoFocus
          />
        </label>
        <label className="adm-champ">
          <span>Ville</span>
          <input maxLength={80} value={champs.ville} onChange={maj("ville")} />
        </label>
        <label className="adm-champ">
          <span>Département</span>
          <input
            maxLength={3}
            inputMode="numeric"
            value={champs.departement}
            onChange={maj("departement")}
          />
        </label>
        <label className="adm-champ">
          <span>Téléphone</span>
          <input
            type="tel"
            maxLength={30}
            value={champs.telephone}
            onChange={maj("telephone")}
          />
        </label>
      </div>
      <div className="adm-ajout-actions">
        <button
          type="submit"
          className="btn btn-principal"
          disabled={envoi || !champs.entreprise.trim()}
        >
          {envoi ? "Ajout…" : "Ajouter"}
        </button>
        <button
          type="button"
          className="btn btn-secondaire"
          onClick={onAnnuler}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
