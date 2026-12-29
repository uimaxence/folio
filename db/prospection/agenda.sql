-- Indisponibilités de Maxence en janvier et février 2027 (relevées sur son agenda le 29 déc. 2026).
-- Les rendez-vous ponctuels sont bloqués de 30 min avant à 1 h après, pour le trajet.
-- Idempotent : une ligne identique n'est jamais insérée deux fois.
insert into indisponibilites (jour, debut, fin, libelle)
select v.jour::date, v.debut::time, v.fin::time, v.libelle
from (values
  ('2026-12-30', null, null, 'Absent'),
  ('2026-12-31', null, null, 'Absent'),
  ('2027-01-01', null, null, 'Absent'),
  ('2027-01-02', null, null, 'Absent'),
  ('2027-01-07', '19:00', '22:00', ''),
  ('2027-01-10', null, null, 'Absent'),
  ('2027-01-11', '11:30', '13:00', ''),
  ('2027-01-11', '15:15', '17:00', ''),
  ('2027-01-12', '08:30', '10:00', ''),
  ('2027-01-13', '11:30', '13:30', ''),
  ('2027-01-16', null, null, 'Absent'),
  ('2027-01-17', null, null, 'Absent'),
  ('2027-01-18', null, null, 'Absent'),
  ('2027-01-23', '09:30', '11:30', ''),
  ('2027-01-25', '10:30', '12:00', ''),
  ('2027-02-18', '19:00', '22:00', ''),
  ('2027-02-23', '16:30', '18:00', '')
) as v (jour, debut, fin, libelle)
where not exists (
  select 1 from indisponibilites i
  where i.jour = v.jour::date
    and i.debut is not distinct from v.debut::time
    and i.fin is not distinct from v.fin::time
);
