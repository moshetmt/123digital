'use client'

import { useState } from 'react'
import { BookOpen, CircleHelp, Hammer, MessageCircleReply } from 'lucide-react'
import type { Changement } from '@/lib/espace-logique'
import { carte, dateCourte, touche } from './commun'

/* « Depuis ta dernière visite » : en haut de À décider, seulement s'il y a quelque chose. Chaque ligne ouvre sa fiche ; « Vu » remet le compteur à zéro. */

const ICONE = { question: CircleHelp, etude: BookOpen, chantier: Hammer, reponse: MessageCircleReply }
const VISIBLES = 4

export function QuoiDeNeuf({ neuf, vuLe, onAller, onVu }: { neuf: Changement[]; vuLe: string; onAller: (c: Changement) => void; onVu: () => void }) {
  const [tout, setTout] = useState(false)
  if (!neuf.length) return null
  const montres = tout ? neuf : neuf.slice(0, VISIBLES)
  return (
    <section className={`${carte} mb-4 !p-4`} aria-labelledby="neuf-titre">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 id="neuf-titre" className="text-[18px] font-extrabold leading-snug">Depuis ta dernière visite</h2>
          {vuLe && <p className="text-[14px]" style={{ color: 'var(--ink-2)' }}>Vu le {dateCourte(vuLe)}</p>}
        </div>
        <button type="button" onClick={onVu} className={`${touche} btn-contour btn-sans-fleche min-h-[44px] shrink-0 !px-6 !text-[1rem]`}>Vu</button>
      </div>
      <ul className="mt-2 flex flex-col">
        {montres.map((c) => {
          const Icone = ICONE[c.type]
          return (
            <li key={c.type + c.id} className="border-t first:border-t-0" style={{ borderColor: 'var(--g-100)' }}>
              <button type="button" onClick={() => onAller(c)} className={`${touche} flex min-h-[48px] w-full items-center gap-3 py-2 text-left`}>
                <Icone size={20} strokeWidth={1.75} aria-hidden className="shrink-0" style={{ color: 'var(--brand)' }} />
                <span className="min-w-0 flex-1 text-[16px] leading-snug [overflow-wrap:anywhere]">{c.texte}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {neuf.length > VISIBLES && (
        <button type="button" onClick={() => setTout((t) => !t)} aria-expanded={tout} className={`${touche} mt-1 min-h-[44px] px-1 text-[15px] font-bold underline underline-offset-4`} style={{ color: 'var(--ink-2)' }}>
          {tout ? 'Voir moins' : `Voir les ${neuf.length - VISIBLES} autres`}
        </button>
      )}
    </section>
  )
}
