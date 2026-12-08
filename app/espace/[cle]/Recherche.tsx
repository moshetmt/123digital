'use client'

import { BookOpen, ChevronRight, ClipboardList, Hammer, Inbox, SearchX } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Donnees } from '@/lib/espace'
import { carte, dateCourte, aRepondu, normaliser, touche } from './commun'
import { lignesChantiers } from './Chantiers'
import { etudesDe } from './Etudes'
import type { EtatJournal } from './Journal'
import { titreJour } from './Journal'
import type { SousVue } from './Decider'

/* Recherche : décisions, idées, opportunités, chantiers, études et journal déjà chargé, résultats groupés par onglet.
   Sans accents ni majuscules ; chaque mot tapé doit se retrouver quelque part dans la ligne. */

type Hit = { cle: string; titre: string; sous: string; vers: () => void }
type Groupe = { nom: string; Icone: LucideIcon; hits: Hit[] }
const MAX = 8

export function Resultats({
  q, d, journal, onDecision, onSous, onChantier, onEtude, onChargerJournal,
}: {
  q: string; d: Donnees; journal: EtatJournal
  onDecision: (id: string) => void; onSous: (s: SousVue) => void; onChantier: (id: string) => void; onEtude: (id: string) => void; onChargerJournal: () => void
}) {
  const mots = normaliser(q).split(/\s+/).filter(Boolean)
  const trouve = (...champs: (string | undefined)[]) => {
    const b = normaliser(champs.filter(Boolean).join(' '))
    return mots.every((m) => b.includes(m))
  }

  const decider: Hit[] = [
    ...d.decisions
      .filter((x) => trouve(x.question, ...x.options.map((o) => o.texte), x.source))
      .map((x): Hit => ({ cle: 'd' + x.id, titre: x.question, sous: aRepondu(x) ? 'Déjà répondu' : x.gravite === 'grave' ? 'Question grave' : 'Question', vers: () => onDecision(x.id) })),
    ...d.idees
      .filter((i) => trouve(i.trouvaille, i.commentaire, i.metier, i.resultat))
      .map((i): Hit => ({ cle: 'i' + i.id, titre: i.trouvaille, sous: `Idée · ${i.statut}`, vers: () => onSous('idees') })),
    ...d.opportunites
      .filter((o) => trouve(o.quoi, o.action))
      .map((o): Hit => ({ cle: 'o' + o.id, titre: o.quoi, sous: `Opportunité · ${o.statut}`, vers: () => onSous('opportunites') })),
  ]
  const chantiers: Hit[] = lignesChantiers(d)
    .filter((c) => trouve(c.titre, c.client_nom, c.pilo?.prochaine_action, c.pilo?.derniere_action?.libelle, c.pilo?.a_surveiller))
    .map((c): Hit => ({ cle: 'c' + c.id, titre: c.titre, sous: c.client_nom, vers: () => onChantier(c.id) }))
  const etudes: Hit[] = etudesDe(d)
    .filter((e) => trouve(e.titre, e.client, e.en_clair, e.cause))
    .map((e): Hit => ({ cle: 'e' + e.id, titre: e.titre, sous: `${e.client} · ${dateCourte(e.date)}`, vers: () => onEtude(e.id) }))
  const jours: Hit[] = journal.entrees
    .filter((e) => trouve(e.texte, e.client_nom, e.client))
    .map((e): Hit => ({ cle: 'j' + e.cle, titre: e.texte, sous: `${e.client_nom || e.client} · ${titreJour(e.date)}`, vers: () => onChargerJournal() }))

  const groupes: Groupe[] = [
    { nom: 'À décider', Icone: Inbox, hits: decider },
    { nom: 'Chantiers', Icone: Hammer, hits: chantiers },
    { nom: 'Études', Icone: ClipboardList, hits: etudes },
    { nom: 'Journal', Icone: BookOpen, hits: jours },
  ]
  const total = groupes.reduce((n, g) => n + g.hits.length, 0)

  return (
    <div className="mx-auto max-w-[720px] lg:mx-0" aria-live="polite">
      <h1 className="mb-4 text-[24px] font-extrabold leading-tight">{total ? `${total} résultat${total > 1 ? 's' : ''}` : 'Aucun résultat'}</h1>
      {!total && (
        <div className={`${carte} flex items-start gap-3`}>
          <SearchX size={24} aria-hidden className="mt-0.5 shrink-0" style={{ color: 'var(--ink-2)' }} />
          <p className="text-[17px] leading-snug">Rien ne correspond à « {q.trim()} ». Essaie un seul mot, ou le nom du client.</p>
        </div>
      )}
      {groupes.map(({ nom, Icone, hits }) =>
        hits.length ? (
          <section key={nom} className="mb-6" aria-label={nom}>
            <h2 className="mb-2 flex items-center gap-2 px-1 text-[15px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>
              <Icone size={18} aria-hidden /> {nom} · {hits.length}
            </h2>
            <ul className="flex flex-col gap-2">
              {hits.slice(0, MAX).map((h) => (
                <li key={h.cle}>
                  <button type="button" onClick={h.vers} className={`${touche} flex min-h-[64px] w-full items-center gap-3 rounded-[24px] bg-white px-4 py-3 text-left shadow-[var(--ombre-carte)]`}>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{h.sous}</span>
                      <span className="line-clamp-2 block text-[17px] font-bold leading-snug [overflow-wrap:anywhere]">{h.titre}</span>
                    </span>
                    <ChevronRight size={20} aria-hidden className="shrink-0" style={{ color: 'var(--ink-2)' }} />
                  </button>
                </li>
              ))}
            </ul>
            {hits.length > MAX && <p className="mt-2 px-1 text-[14px]" style={{ color: 'var(--ink-2)' }}>et {hits.length - MAX} autres : précise ta recherche.</p>}
          </section>
        ) : null,
      )}
      {journal.jours === 0 && (
        <button type="button" onClick={onChargerJournal} className={`${touche} flex min-h-[48px] items-center gap-2 px-1 text-[16px] underline underline-offset-4`} style={{ color: 'var(--ink-2)' }}>
          <BookOpen size={18} aria-hidden /> Le journal n’est pas chargé : le charger pour le chercher aussi
        </button>
      )}
    </div>
  )
}
