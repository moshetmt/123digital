'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { lireEtude } from '@/lib/espace'
import type { Donnees, Etude } from '@/lib/espace'
import { EnTeteFiche, Pilules, carte, dateCourte, touche } from './commun'
import { CorpsEtude } from './CorpsEtude'

/* Onglet « Études » : une ligne par étude (client, date, titre), les plus récentes d'abord, jamais le résumé dans la liste.
   La lecture s'ouvre en plein écran avec « Retour » ; sur ordinateur elle s'affiche à droite. */

export const etudesDe = (d: Donnees): Etude[] =>
  (d.etudes ?? [])
    .map(lireEtude)
    .filter((e): e is Etude => !!e)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

export function Etudes({ d, detail, onOuvrir, onRetour }: { d: Donnees; detail: string | null; onOuvrir: (id: string) => void; onRetour: () => void }) {
  const [client, setClient] = useState('')
  const toutes = etudesDe(d)
  const clients = Array.from(new Set(toutes.map((e) => e.client))).sort((a, b) => a.localeCompare(b, 'fr'))
  const visibles = toutes.filter((e) => !client || e.client === client)
  const choisie = detail ? toutes.find((e) => e.id === detail) : undefined
  const lue = choisie ?? visibles[0]

  return (
    <div className="lg:grid lg:grid-cols-[minmax(340px,460px)_minmax(0,1fr)] lg:items-start lg:gap-8">
      <div className="min-w-0">
        <h1 className="mb-3 text-[26px] font-extrabold leading-tight">Études <span className="text-[18px] font-bold" style={{ color: 'var(--ink-2)' }}>· {toutes.length}</span></h1>
        {clients.length > 1 && <Pilules etiquette="Filtrer par client" actif={client} onChange={setClient} valeurs={[['', 'Tous'], ...clients.map((c): [string, string] => [c, c])]} />}
        <div className="mt-4 flex flex-col gap-2">
          {!toutes.length && <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Aucune étude pour l’instant. Chaque étude écrite par Claude apparaît ici.</p>}
          {visibles.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => onOuvrir(e.id)}
              className={`${touche} flex min-h-[72px] w-full items-center gap-3 rounded-[24px] bg-white px-4 py-3 text-left shadow-[var(--ombre-carte)] ${lue?.id === e.id ? 'lg:outline lg:outline-2 lg:-outline-offset-2 lg:outline-[var(--brand)]' : ''}`}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{e.client} · {dateCourte(e.date)}</span>
                <span className="line-clamp-2 mt-0.5 block text-[18px] font-extrabold leading-snug [overflow-wrap:anywhere]">{e.titre}</span>
              </span>
              <ChevronRight size={20} aria-hidden className="shrink-0 lg:hidden" style={{ color: 'var(--ink-2)' }} />
            </button>
          ))}
        </div>
      </div>

      <section
        aria-label="Lecture de l’étude"
        className={`${detail ? 'fixed inset-0 z-50 block' : 'hidden'} overflow-y-auto overscroll-contain px-4 pb-40 lg:sticky lg:top-4 lg:z-auto lg:block lg:max-h-[calc(100dvh-110px)] lg:overflow-y-auto lg:px-0 lg:pb-6`}
        style={{ backgroundColor: 'var(--surface-3)' }}
      >
        <EnTeteFiche onRetour={onRetour} />
        {lue ? (
          <article className={carte}>
            <p className="text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{lue.client} · {dateCourte(lue.date)}</p>
            <h2 className="mt-1 text-[24px] font-extrabold leading-snug [overflow-wrap:anywhere]">{lue.titre}</h2>
            <CorpsEtude key={lue.id} e={lue} />
          </article>
        ) : (
          <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Choisis une étude dans la liste.</p>
        )}
        {detail && !choisie && <p className={`${carte} mt-4 text-[17px]`}>Cette étude n’existe plus. Reviens à la liste.</p>}
      </section>
    </div>
  )
}
