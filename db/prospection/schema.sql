-- Suivi de prospection (page privée /admin/prospection).
-- Idempotent : peut être relancé sans rien casser.

create table if not exists prospects (
  id            serial primary key,
  entreprise    text not null check (length(entreprise) between 1 and 120),
  ville         text not null default '',
  departement   text not null default '',
  telephone     text not null default '',
  statut        text not null default 'a_appeler'
                check (statut in ('a_appeler', 'pas_de_reponse', 'a_rappeler', 'en_attente', 'rdv_pris', 'pas_interesse')),
  dernier_appel date,
  date_rdv      timestamp,          -- heure de Paris, saisie telle quelle
  date_rappel   date,
  interlocuteur text not null default '',
  role          text not null default '',
  email         text not null default '',
  note          text not null default '',
  cree_le       timestamptz not null default now(),
  modifie_le    timestamptz not null default now()
);

-- Historique : une ligne par appel (date, statut, note).
create table if not exists appels (
  id          serial primary key,
  prospect_id integer not null references prospects (id) on delete cascade,
  date        date not null,
  statut      text not null
              check (statut in ('a_appeler', 'pas_de_reponse', 'a_rappeler', 'en_attente', 'rdv_pris', 'pas_interesse')),
  note        text not null default '',
  cree_le     timestamptz not null default now()
);
create index if not exists appels_prospect_idx on appels (prospect_id, date desc);

-- Tentatives de connexion échouées, pour limiter à 5 essais par 15 minutes et par IP.
-- (La mémoire d'une fonction Vercel ne survit pas d'une requête à l'autre : il faut la base.)
create table if not exists tentatives_connexion (
  ip text not null,
  le timestamptz not null default now()
);
create index if not exists tentatives_connexion_idx on tentatives_connexion (ip, le);

-- Agenda de Maxence : ses indisponibilités, pour que les rendez-vous tombent sur un créneau libre.
-- Sans heures : absent toute la journée. Les libellés restent neutres (« Absent »), l'agenda est privé.
create table if not exists indisponibilites (
  id      serial primary key,
  jour    date not null,
  debut   time,
  fin     time,
  libelle text not null default '' check (length(libelle) <= 80),
  cree_le timestamptz not null default now(),
  check ((debut is null and fin is null) or (debut is not null and fin is not null and fin > debut))
);
create index if not exists indisponibilites_jour_idx on indisponibilites (jour);
