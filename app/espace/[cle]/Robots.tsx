'use client'

import { useState } from 'react'
import { ArrowDown, Bot, Check, CircleAlert, Wallet } from 'lucide-react'
import type { Decision, Robot } from '@/lib/espace'
import { carte, reponse, dateCourte, aRepondu, euros, ETAT_ROBOT, nombre } from './commun'

/* ---------------------------------------------------------------- Robots */

export function RobotsSection({ liste, decisions, demo, onVoir }: { liste: Robot[]; decisions: Decision[]; demo: boolean; onVoir: (id: string) => void }) {
  return (
    <section className="mt-8" aria-labelledby="titre-robots">
      <h2 id="titre-robots" className="mb-3 flex items-center gap-2 text-[22px] font-extrabold">
        <Bot size={24} strokeWidth={1.5} aria-hidden /> Robots
      </h2>
      {!liste.length ? (
        <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>
          Aucun passage pour l’instant. Chaque robot écrit ici après son passage du matin.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {liste.map((r) => (
            <CarteRobot key={r.slug} r={r} decisions={decisions} demo={demo} onVoir={onVoir} />
          ))}
        </div>
      )}
    </section>
  )
}

export function CarteRobot({ r, decisions, demo, onVoir }: { r: Robot; decisions: Decision[]; demo: boolean; onVoir: (id: string) => void }) {
  const lignes = (r.en_clair || '').split(' / ').map((l) => l.trim()).filter(Boolean)
  const [ouvertureMs] = useState(() => Date.now())
  const joursSansPassage = r.date && !demo ? Math.floor((ouvertureMs - new Date(r.date).getTime()) / 86_400_000) : 0
  const muet = joursSansPassage >= 3
  const etat = r.etat === 'rouge' ? 'rouge' : r.etat === 'orange' || muet ? 'orange' : 'vert'
  const { libelle: libelleEtat, couleur } = ETAT_ROBOT[etat]
  const depense = nombre(r.depense)
  const projection = nombre(r.projection)
  const plafond = nombre(r.plafond)
  // Rouge : « Au-dessus du budget » seulement si la projection dépasse le plafond ; sinon de l'argent est parti sans demande.
  const libelle = etat === 'rouge' && !(plafond > 0 && projection > plafond) ? 'Dépensé sans demande' : libelleEtat
  const part = (n: number) => (plafond > 0 ? Math.min(100, Math.max(0, (n / plafond) * 100)) : 0)
  const demandes = decisions.filter((x) => !aRepondu(x) && (x.id.startsWith(`pilote-${r.slug}-`) || (r.decision_id || '').split(/[\s,]+/).includes(x.id)))
  const [va, pasBien, budget] = lignes
  const rienAReporter = !pasBien || /^rien/i.test(pasBien)
  return (
    <article className={carte}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[20px] font-extrabold leading-snug">{r.client}</h3>
        <p className="flex shrink-0 items-center gap-2 pt-0.5 text-[15px] font-bold" style={{ color: couleur }}>
          <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: couleur }} aria-hidden /> {libelle}
        </p>
      </div>
      <ul className="mt-3 space-y-2.5">
        {va && (
          <li className="flex gap-3 text-[17px] leading-snug">
            <Check size={20} className="mt-0.5 shrink-0" style={{ color: 'var(--brand)' }} aria-hidden /> <span>{va}</span>
          </li>
        )}
        {pasBien && (
          <li className="flex gap-3 text-[17px] leading-snug">
            {rienAReporter ? (
              <Check size={20} className="mt-0.5 shrink-0" style={{ color: 'var(--brand)' }} aria-hidden />
            ) : (
              <CircleAlert size={20} className="mt-0.5 shrink-0" style={{ color: couleur }} aria-hidden />
            )}
            <span>{pasBien}</span>
          </li>
        )}
        {muet && (
          <li className="flex gap-3 text-[17px] font-bold leading-snug">
            <CircleAlert size={20} className="mt-0.5 shrink-0" style={{ color: couleur }} aria-hidden /> <span>Pas de passage depuis {joursSansPassage} jours</span>
          </li>
        )}
        {budget && (
          <li className="flex gap-3 text-[17px] leading-snug">
            <Wallet size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" style={{ color: 'var(--ink-2)' }} aria-hidden /> <span>{budget}</span>
          </li>
        )}
      </ul>
      {plafond > 0 && (
        <>
          <div
            className="mt-4 h-2.5 overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--g-100)' }}
            role="img"
            aria-label={`Dépensé ${euros(depense)}, projection ${euros(projection)}, plafond ${euros(plafond)}`}
          >
            <div className="relative h-full">
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${part(projection)}%`, backgroundColor: couleur, opacity: 0.3 }} />
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${part(depense)}%`, backgroundColor: couleur }} />
            </div>
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2">
            {(
              [
                ['Dépensé', depense],
                ['Projection', projection],
                ['Plafond', plafond],
              ] as [string, number][]
            ).map(([l, n]) => (
              <div key={l}>
                <dt className="text-[13px]" style={{ color: 'var(--ink-2)' }}>{l}</dt>
                <dd className="text-[19px] font-extrabold leading-tight" style={{ color: l === 'Projection' && projection > plafond ? 'var(--alerte)' : 'var(--ink)' }}>
                  {euros(n)}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {demandes.length > 0 && (
        <button type="button" onClick={() => onVoir(demandes[0].id)} className={`btn-contour ${reponse} mt-4 gap-2`}>
          <ArrowDown size={18} aria-hidden /> {demandes.length > 1 ? `Voir les ${demandes.length} demandes du robot` : 'Voir la demande du robot'}
        </button>
      )}
      {r.date && <p className="mt-3 text-[13px]" style={{ color: 'var(--ink-2)' }}>Passage du {dateCourte(r.date)}</p>}
    </article>
  )
}
