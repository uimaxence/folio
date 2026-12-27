-- Menuisiers du réseau MéO, au statut « À appeler ».
-- Idempotent : une entreprise déjà présente (même nom) n'est pas réinsérée.

insert into prospects (entreprise, ville, departement, telephone, note)
select v.entreprise, v.ville, v.departement, v.telephone, v.note
from (values
  ( 1, 'Gilmar',              'Blois',              '41', '02 54 56 06 89', 'Page MéO sur son site'),
  ( 2, 'Espace Fermeture',    'Olivet',             '45', '02 38 63 93 15', ''),
  ( 3, 'Belles Baies',        'Saint-Brieuc',       '22', '02 96 52 03 03', ''),
  ( 4, 'Ozen Menuiserie',     'Gratot',             '50', '02 33 45 05 23', 'Agences Saint-Lô et Granville'),
  ( 5, 'FARS',                'Clères',             '76', '02 35 76 82 05', ''),
  ( 6, 'Oguey MVM',           'Le Versoud',         '38', '04 76 77 26 44', ''),
  ( 7, 'Arbor & Sens',        'Voiron',             '38', '04 58 15 01 01', ''),
  ( 8, 'Leray Menuiserie',    'Trignac',            '44', '02 40 53 40 12', 'Mail envoyé le 20/10/2026'),
  ( 9, 'Menuiserie Lelièvre', 'Ancinnes',           '72', '02 33 26 42 98', 'Mail envoyé le 20/10/2026'),
  (10, 'AOC Ouvertures',      'Foix',               '09', '05 61 64 06 49', 'Numéro à vérifier'),
  (11, 'Gatiniol',            'Ydes',               '15', '',               'Numéro à trouver'),
  (12, 'Sillé Menuiseries',   'Sillé-le-Guillaume', '72', '',               'Mail envoyé le 19/10/2026'),
  (13, 'Alu Bertron',         '',                   '',   '',               'Numéro à trouver'),
  (14, 'Ker''Ouvertures',     '',                   '',   '',               'Numéro à trouver')
) as v (ordre, entreprise, ville, departement, telephone, note)
where not exists (select 1 from prospects p where p.entreprise = v.entreprise)
order by v.ordre;
