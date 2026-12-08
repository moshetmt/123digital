'use client'

import { vueLegendee } from '@/lib/espace-logique'
import { useState } from 'react'
import { Bookmark, CircleAlert, Clock, ExternalLink, Hammer, Lightbulb, Trash2 } from 'lucide-react'
import type { Chantier, Decision, Idee } from '@/lib/espace'
import { carte, reponse, dateCourte, reperage, srcImage } from './commun'

export function CarteDecision({ dec, onRepondre, onLibre, marque }: { dec: Decision; onRepondre: (lettre: string) => void; onLibre?: (lettre: string, texte: string) => Promise<boolean>; marque?: boolean }) {
  const grave = dec.gravite === 'grave'
  const vues = dec.options.flatMap((o) => o.vues ?? [])
  const [libreOuvert, setLibreOuvert] = useState(false)
  const [texteLibre, setTexteLibre] = useState('')
  const [envoiLibre, setEnvoiLibre] = useState(false)
  const [erreurLibre, setErreurLibre] = useState('')
  const envoyerLibre = async (lettre: string) => {
    const t = texteLibre.trim()
    if (t.length < 2 || envoiLibre || !onLibre) return
    setEnvoiLibre(true)
    setErreurLibre('')
    const ok = await onLibre(lettre, t)
    setEnvoiLibre(false)
    if (!ok) setErreurLibre('Pas envoyé. Ton texte est gardé, réessaie dans un instant.')
  }
  return (
    <article className={carte} style={reperage(marque)}>
      <p className="mb-2 flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-wide" style={{ color: grave ? 'var(--alerte)' : 'var(--ink-2)' }}>
        {grave && <CircleAlert size={16} aria-hidden />} {grave ? 'Grave' : 'Utile'}
      </p>
      <h2 className="text-[20px] font-bold leading-snug">{dec.question}</h2>
      {vues.length > 0 && (
        <div className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto px-5 pb-1">
          {vues.map((brut, i) => {
            const v = vueLegendee(brut, i, vues.length)
            return (
              <a key={brut} href={srcImage(v.chemin)} target="_blank" rel="noreferrer" className="shrink-0 snap-start">
                {v.legende && <span className="mb-1.5 block text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{v.legende}</span>}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={srcImage(v.chemin)} alt={v.legende} loading="lazy" className="h-[300px] w-auto rounded-[12px] border border-black/10 object-contain" />
              </a>
            )
          })}
        </div>
      )}
      <div className="mt-4 flex flex-col gap-2">
        {dec.options.map((o) =>
          o.libre ? (
            <div key={o.lettre} className="flex flex-col gap-2">
              {!libreOuvert || !onLibre ? (
                onLibre && (
                  <button type="button" onClick={() => setLibreOuvert(true)} className={`btn-contour ${reponse}`}>
                    {o.texte}
                  </button>
                )
              ) : (
                <>
                  <textarea
                    value={texteLibre}
                    onChange={(e) => setTexteLibre(e.target.value)}
                    rows={3}
                    autoFocus
                    placeholder="Écris ta réponse"
                    aria-label="Ta réponse"
                    className="w-full rounded-[12px] border border-black/20 bg-white p-3 text-[16px] leading-snug"
                  />
                  {erreurLibre && <p className="text-[14px]" role="alert" style={{ color: 'var(--alerte)' }}>{erreurLibre}</p>}
                  <button type="button" onClick={() => envoyerLibre(o.lettre)} disabled={envoiLibre || texteLibre.trim().length < 2} className={`btn-plein ${reponse} disabled:opacity-50`}>
                    {envoiLibre ? 'Envoi…' : 'Envoyer ma réponse'}
                  </button>
                </>
              )}
            </div>
          ) : (
            <div key={o.lettre} className="flex flex-col gap-2">
              {o.image && (
                <a href={srcImage(o.image)} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={srcImage(o.image)} alt="" loading="lazy" className="max-h-[320px] w-full rounded-[12px] border border-black/10 object-contain" />
                </a>
              )}
              <button type="button" onClick={() => onRepondre(o.lettre)} className={`${o.recommande ? 'btn-plein' : 'btn-contour'} ${reponse}`}>
                {o.texte}
                {o.recommande && <span className="text-[13px] font-semibold opacity-90">conseillé</span>}
              </button>
            </div>
          ),
        )}
        <button type="button" onClick={() => onRepondre('plus-tard')} className={`btn-contour ${reponse} gap-2`}>
          <Clock size={18} aria-hidden /> Plus tard
        </button>
      </div>
    </article>
  )
}

export function CarteChantier({ ch, onRepondre, marque }: { ch: Chantier; onRepondre: (r: 'oui' | 'non' | 'plus-tard') => void; marque?: boolean }) {
  return (
    <article className={carte} style={reperage(marque)}>
      <p className="mb-2 flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>
        <Hammer size={16} aria-hidden /> Attend ton go
      </p>
      <h2 className="text-[20px] font-bold leading-snug">
        {ch.question ? ch.question.replace(/\s*\?\s*$/, '') : `Je mets en ligne : ${ch.titre}`}{'\u00a0'}?
      </h2>
      <div className="mt-4 flex flex-col gap-2">
        {/^https?:\/\//.test(ch.lien) && (
          <a href={ch.lien} target="_blank" rel="noreferrer" className={`btn-contour ${reponse} gap-2`}>
            <ExternalLink size={18} aria-hidden /> Voir l’aperçu
          </a>
        )}
        <button type="button" onClick={() => onRepondre('oui')} className={`btn-plein ${reponse}`}>Oui, mets en ligne</button>
        <button type="button" onClick={() => onRepondre('non')} className={`btn-contour ${reponse}`}>Non</button>
        <button type="button" onClick={() => onRepondre('plus-tard')} className={`btn-contour ${reponse} gap-2`}>
          <Clock size={18} aria-hidden /> Plus tard
        </button>
      </div>
    </article>
  )
}
export function CarteOpportuniteAgent({ idee, onChoix }: { idee: Idee; onChoix: (c: boolean | 'plus-tard') => void }) {
  const bouton = 'btn-sans-fleche !flex-col justify-center !gap-1 !px-1 !py-2 !text-[0.95rem] min-h-[64px] !w-full'
  const quand = [idee.metier, dateCourte(idee.date)].filter(Boolean).join(' · ')
  return (
    <article className={carte}>
      <p className="mb-1 flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>
        <Lightbulb size={16} aria-hidden /> Opportunité{quand ? ` · ${quand}` : ''}
      </p>
      <h3 className="text-[19px] font-bold leading-snug">{idee.trouvaille}</h3>
      {idee.commentaire && <p className="mt-1 text-[16px]">{idee.commentaire}</p>}
      {idee.verdict && (
        <p className="mt-2 text-[15px]" style={{ color: 'var(--ink-2)' }}>
          Le tri conseille : <b>{VERDICTS[idee.verdict] ?? idee.verdict}</b>
        </p>
      )}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button type="button" onClick={() => onChoix(true)} className={`${idee.verdict === 'a-mettre' ? 'btn-plein' : 'btn-contour'} ${bouton}`}>
          <Bookmark size={18} aria-hidden /> Garder
        </button>
        <button type="button" onClick={() => onChoix(false)} className={`btn-contour ${bouton}`}>
          <Trash2 size={18} aria-hidden /> Jeter
        </button>
        <button type="button" onClick={() => onChoix('plus-tard')} className={`btn-contour ${bouton}`}>
          <Clock size={18} aria-hidden /> Plus tard
        </button>
      </div>
    </article>
  )
}
export const VERDICTS: Record<string, string> = { 'a-mettre': 'à mettre', 'a-surveiller': 'attendre', 'a-ne-pas-mettre': 'ne pas mettre' }

