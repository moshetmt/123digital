'use client'

import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import type { Etude } from '@/lib/espace'


export const GRAVITE_ETUDE: Record<string, { libelle: string; fond: string; texte: string }> = {
  bloquant: { libelle: 'Bloquant', fond: 'var(--alerte)', texte: '#fff' },
  gênant: { libelle: 'Gênant', fond: '#9A5B00', texte: '#fff' },
  finition: { libelle: 'Finition', fond: '#fff', texte: 'var(--ink-2)' },
}
export type PointEtude = NonNullable<NonNullable<Etude['lots']>[number]['points']>[number]
export function CorpsEtude({ e }: { e: Etude }) {
  const [lotsOuverts, setLotsOuverts] = useState<number[]>([0])
  const lots = e.lots ?? []
  return (
    <div id={`etude-${e.id}`} className="mt-4">
      <p className="text-[19px] font-bold leading-snug">{e.en_clair}</p>
      {!!e.chiffres?.length && (
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {e.chiffres.map((c, i) => (
            <div key={i} className="min-w-0 rounded-[12px] p-3" style={{ backgroundColor: 'var(--g-100)' }}>
              <dd className="break-words text-[34px] font-extrabold leading-none" style={{ color: 'var(--brand)' }}>{c.valeur}</dd>
              <dt className="mt-2 text-[15px] leading-snug">{c.libelle}</dt>
            </div>
          ))}
        </dl>
      )}
      {e.cause && (
        <>
          <h3 className="mt-6 text-[18px] font-extrabold">Pourquoi ça casse</h3>
          <p className="mt-1 text-[16px] leading-relaxed">{e.cause}</p>
        </>
      )}
      {!!e.decisions?.length && (
        <>
          <h3 className="mt-6 text-[18px] font-extrabold">Ce que tu as décidé</h3>
          <ul className="mt-2 space-y-2.5">
            {e.decisions.map((t, i) => (
              <li key={i} className="flex gap-3 text-[16px] leading-snug">
                <Check size={20} className="mt-0.5 shrink-0" style={{ color: 'var(--brand)' }} aria-hidden /> <span>{t}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {lots.map((lot, n) => {
        const ouvert = lotsOuverts.includes(n)
        return (
          <div key={n} className="mt-6 border-t pt-4" style={{ borderColor: 'var(--g-100)' }}>
            <button
              type="button"
              onClick={() => setLotsOuverts((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]))}
              aria-expanded={ouvert}
              className="flex min-h-[44px] w-full items-start gap-3 text-left"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[18px] font-extrabold leading-snug">{lot.titre}</span>
                {lot.etat && (
                  <span className="mt-1.5 inline-block rounded-full px-3 py-1 text-[14px] font-bold" style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>
                    {lot.etat}
                  </span>
                )}
              </span>
              <ChevronDown size={22} aria-hidden className={`mt-1 shrink-0 ${ouvert ? 'rotate-180' : ''}`} />
            </button>
            {ouvert && (
              <div className="mt-2">
                {lot.resume && <p className="text-[16px] leading-relaxed">{lot.resume}</p>}
                {!!lot.points?.length && (
                  <ul className="mt-3 flex flex-col gap-4">
                    {lot.points.map((p, i) => (
                      <PointEtudeCarte key={i} p={p} etude={e.id} />
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )
      })}
      {(e.limites || e.rapport) && (
        <div className="mt-6 border-t pt-4 text-[14px] leading-snug" style={{ borderColor: 'var(--g-100)', color: 'var(--ink-2)' }}>
          {e.limites && <p>{e.limites}</p>}
          {e.rapport && <p className="mt-2 break-words">Rapport complet : {e.rapport}</p>}
        </div>
      )}
    </div>
  )
}

export function PointEtudeCarte({ p, etude }: { p: PointEtude; etude: string }) {
  const g = GRAVITE_ETUDE[p.gravite ?? ''] ?? GRAVITE_ETUDE.finition
  const src = p.image ? `/espace/etudes/${etude}/${p.image}` : ''
  return (
    <li className="rounded-[12px] p-3" style={{ backgroundColor: 'var(--g-100)' }}>
      <p className="flex items-start justify-between gap-3">
        <span className="min-w-0 text-[17px] font-bold leading-snug">{p.titre}</span>
        <span className="shrink-0 rounded-full px-2.5 py-0.5 text-[13px] font-bold" style={{ backgroundColor: g.fond, color: g.texte }}>{g.libelle}</span>
      </p>
      {p.ou && <p className="mt-1.5 text-[16px] leading-snug">Où : {p.ou}</p>}
      {src && (
        <a href={src} target="_blank" rel="noreferrer" className="mt-3 block" aria-label={`Ouvrir la capture en grand : ${p.titre}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- capture statique de l'étude, ouverte en grand par le lien */}
          <img src={src} alt={p.titre} loading="lazy" className="mx-auto block max-h-[480px] w-auto max-w-full rounded-[8px] border" style={{ borderColor: 'var(--brand-line)' }} />
        </a>
      )}
      {p.reparation && <p className="mt-3 text-[16px] leading-snug"><strong>Réparation :</strong> {p.reparation}</p>}
    </li>
  )
}
