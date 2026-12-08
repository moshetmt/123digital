'use client'

import { useState } from 'react'
import { Check, Clock, Handshake, Lightbulb, Plus, Signpost, X } from 'lucide-react'
import type { Chantier, Decision, Donnees, Idee, Opportunite } from '@/lib/espace'
import { carte, choix, action, reponse, dateCourte, aRepondu, euros, QUAND, Onglets, Vide, Titre, Champ } from './commun'
import { VERDICTS } from './CartesDecision'

/* Répondu : les décisions et les go déjà donnés, avec « Changer » en cas d'erreur de doigt. */
export function Repondu({
  d, onRepondre, onChantier,
}: { d: Donnees; onRepondre: (d: Decision, l: string) => void; onChantier: (c: Chantier, r: 'oui' | 'non' | 'plus-tard') => void }) {
  const [changer, setChanger] = useState('')
  const decisions = d.decisions.filter(aRepondu)
  const chantiers = d.chantiers.filter((x) => x.etat === 'attend-go' && aRepondu(x))
  const LIBELLE: Record<string, string> = { oui: 'Oui, mets en ligne', non: 'Non', 'plus-tard': 'Plus tard' }
  return (
    <>
      <Titre icone={<Signpost size={22} strokeWidth={1.5} />} texte="Répondu" />
      {!decisions.length && !chantiers.length && <Vide texte="Aucune réponse pour l’instant." />}
      <div className="flex flex-col gap-3">
        {decisions.map((dec) => {
          const choisie = dec.options.find((o) => o.lettre === dec.reponse)
          const ouvert = changer === dec.id
          return (
            <article key={dec.id} className={carte}>
              <p className="text-[18px] font-bold leading-snug">{dec.question}</p>
              <p className="mt-2 flex items-center gap-1 text-[16px]" style={{ color: 'var(--brand)' }}>
                {dec.reponse === 'plus-tard' ? <Clock size={16} aria-hidden /> : <Check size={16} aria-hidden />}
                {dec.reponse === 'plus-tard' ? 'Plus tard' : choisie?.texte ?? `Choix ${dec.reponse}`}
              </p>
              {ouvert ? (
                <div className="mt-3 flex flex-col gap-2">
                  {dec.options.map((o) => (
                    <button key={o.lettre} type="button" onClick={() => { onRepondre(dec, o.lettre); setChanger('') }} className={`${o.recommande ? 'btn-plein' : 'btn-contour'} ${reponse}`}>{o.texte}</button>
                  ))}
                  <button type="button" onClick={() => { onRepondre(dec, 'plus-tard'); setChanger('') }} className={`btn-contour ${reponse} gap-2`}><Clock size={18} aria-hidden /> Plus tard</button>
                </div>
              ) : (
                <button type="button" onClick={() => setChanger(dec.id)} className={`btn-contour ${choix} mt-3`}>Changer</button>
              )}
            </article>
          )
        })}
        {chantiers.map((c) => {
          const ouvert = changer === c.id
          return (
            <article key={c.id} className={carte}>
              <p className="text-[18px] font-bold leading-snug">Mise en ligne : {c.titre}</p>
              <p className="mt-2 flex items-center gap-1 text-[16px]" style={{ color: 'var(--brand)' }}>
                {c.reponse === 'plus-tard' ? <Clock size={16} aria-hidden /> : <Check size={16} aria-hidden />} {LIBELLE[c.reponse ?? ''] ?? c.reponse}
              </p>
              {ouvert ? (
                <div className="mt-3 flex flex-col gap-2">
                  <button type="button" onClick={() => { onChantier(c, 'oui'); setChanger('') }} className={`btn-plein ${reponse}`}>Oui, mets en ligne</button>
                  <button type="button" onClick={() => { onChantier(c, 'non'); setChanger('') }} className={`btn-contour ${reponse}`}>Non</button>
                  <button type="button" onClick={() => { onChantier(c, 'plus-tard'); setChanger('') }} className={`btn-contour ${reponse} gap-2`}><Clock size={18} aria-hidden /> Plus tard</button>
                </div>
              ) : (
                <button type="button" onClick={() => setChanger(c.id)} className={`btn-contour ${choix} mt-3`}>Changer</button>
              )}
            </article>
          )
        })}
      </div>
    </>
  )
}
/* ---------------------------------------------------------------- Idées R&D */

export const STATUTS_IDEE: [string, string][] = [['à essayer', 'À essayer'], ['en essai', 'En essai'], ['adopté', 'Adopté'], ['refusé', 'Refusé']]

export function Idees({ liste, onTrancher }: { liste: Idee[]; onTrancher: (i: Idee, oui: boolean) => void }) {
  const [vue, setVue] = useState('à essayer')
  const montrees = liste.filter((x) => x.statut === vue).reverse()
  return (
    <>
      <Titre icone={<Lightbulb size={22} strokeWidth={1.5} />} texte="Idées R&D" />
      <Onglets
        valeurs={STATUTS_IDEE.map(([v, l]) => [v, `${l} · ${liste.filter((x) => x.statut === v).length}`] as [string, string])}
        actif={vue}
        onChange={setVue}
      />
      {!montrees.length && <Vide texte="Rien ici pour l’instant." />}
      <div className="flex flex-col gap-3">
        {montrees.map((i) => (
          <article key={i.id} className={carte}>
            <div className="mb-1 flex items-center justify-between gap-2 text-[14px]" style={{ color: 'var(--ink-2)' }}>
              <span>{[i.metier, dateCourte(i.date)].filter(Boolean).join(' · ')}</span>
              <span className="font-bold" style={{ color: i.statut === 'refusé' ? 'var(--ink-2)' : 'var(--brand)' }}>{STATUTS_IDEE.find(([v]) => v === i.statut)?.[1]}</span>
            </div>
            <p className="text-[18px] font-bold leading-snug">{i.trouvaille}</p>
            {i.commentaire && <p className="mt-1 text-[16px]">{i.commentaire}</p>}
            {i.resultat && <p className="mt-2 text-[16px]"><b>Résultat de l’essai :</b> {i.resultat}</p>}
            {i.statut === 'à essayer' && i.verdict && (
              <p className="mt-2 text-[15px]" style={{ color: 'var(--ink-2)' }}>
                Le tri conseille : <b>{VERDICTS[i.verdict] ?? i.verdict}</b>
              </p>
            )}
            {i.statut === 'à essayer' && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => onTrancher(i, true)} className={`${i.verdict === 'a-mettre' ? 'btn-plein' : 'btn-contour'} ${choix} !w-full gap-2`}>
                  <Check size={18} aria-hidden /> Essaie-la
                </button>
                <button type="button" onClick={() => onTrancher(i, false)} className={`btn-contour ${choix} !w-full gap-2`}>
                  <X size={18} aria-hidden /> Non
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  )
}
/* ---------------------------------------------------------------- Opportunités */

export const STATUTS_OPP: [string, string][] = [['en cours', 'En cours'], ['gagné', 'Gagné'], ['perdu', 'Perdu']]

export function Opportunites({
  liste, onStatut, onAjouter,
}: { liste: Opportunite[]; onStatut: (o: Opportunite, s: string) => void; onAjouter: (o: { quoi: string; montant: string; action: string; quand: string }) => Promise<boolean> }) {
  const [vue, setVue] = useState('en cours')
  const [form, setForm] = useState(false)
  const montrees = liste.filter((x) => x.statut === vue)
  const total = liste.filter((x) => x.statut === 'en cours').reduce((s, x) => s + (parseInt(x.montant, 10) || 0), 0)
  return (
    <>
      <Titre icone={<Handshake size={22} strokeWidth={1.5} />} texte="Opportunités" />
      <div className={`${carte} mb-4 flex items-center justify-between gap-3`}>
        <div>
          <p className="text-[14px]" style={{ color: 'var(--ink-2)' }}>En cours, estimé</p>
          <p className="text-[26px] font-extrabold">{euros(total)}</p>
        </div>
        {!form && (
          <button type="button" onClick={() => setForm(true)} className={`btn-plein ${action} gap-2`}>
            <Plus size={18} aria-hidden /> Ajouter
          </button>
        )}
      </div>
      {form && <FormOpp onFermer={() => setForm(false)} onAjouter={onAjouter} />}
      <Onglets valeurs={STATUTS_OPP.map(([v, l]) => [v, `${l} · ${liste.filter((x) => x.statut === v).length}`] as [string, string])} actif={vue} onChange={setVue} />
      {!montrees.length && <Vide texte="Rien ici." />}
      <div className="flex flex-col gap-3">
        {montrees.map((o) => (
          <article key={o.id} className={carte}>
            <div className="flex items-start justify-between gap-3">
              <p className="text-[18px] font-bold leading-snug">{o.quoi}</p>
              <p className="shrink-0 text-[18px] font-extrabold" style={{ color: o.montant ? 'var(--ink)' : 'var(--ink-2)' }}>
                {o.montant ? euros(parseInt(o.montant, 10)) : 'à estimer'}
              </p>
            </div>
            {o.action && <p className="mt-2 text-[16px]"><b>Prochaine étape :</b> {o.action}</p>}
            <p className="mt-1 text-[14px]" style={{ color: 'var(--ink-2)' }}>
              {[QUAND[o.quand], o.origine === 'téléphone' ? 'ajoutée au téléphone' : ''].filter(Boolean).join(' · ')}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {STATUTS_OPP.map(([v, l]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={o.statut === v}
                  onClick={() => o.statut !== v && onStatut(o, v)}
                  className={`${o.statut === v ? 'btn-plein' : 'btn-contour'} ${choix} !w-full !px-2`}
                >
                  {l}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
export function FormOpp({ onFermer, onAjouter }: { onFermer: () => void; onAjouter: (o: { quoi: string; montant: string; action: string; quand: string }) => Promise<boolean> }) {
  const [quoi, setQuoi] = useState('')
  const [montant, setMontant] = useState('')
  const [act, setAct] = useState('')
  const [quand, setQuand] = useState('semaine')
  const [envoi, setEnvoi] = useState(false)
  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault()
    if (quoi.trim().length < 2 || envoi) return
    setEnvoi(true)
    const ok = await onAjouter({ quoi: quoi.trim(), montant: montant.replace(/\D/g, ''), action: act.trim(), quand })
    setEnvoi(false)
    if (ok) onFermer()
  }
  return (
    <form onSubmit={envoyer} className={`${carte} mb-4 flex flex-col gap-4`}>
      <Champ libelle="Qui et quoi" value={quoi} onChange={(e) => setQuoi(e.target.value)} placeholder="Client, ce qu’on lui vend" required maxLength={140} />
      <Champ libelle="Montant estimé (€)" value={montant} onChange={(e) => setMontant(e.target.value)} inputMode="numeric" placeholder="Laisser vide si inconnu" maxLength={9} />
      <Champ libelle="Prochaine étape" value={act} onChange={(e) => setAct(e.target.value)} placeholder="Appeler, envoyer le devis…" maxLength={140} />
      <div>
        <span className="mb-1 block text-[15px] font-bold">Pour quand</span>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries({ semaine: 'Semaine', mois: 'Ce mois', 'plus-tard': 'Plus tard' }).map(([v, l]) => (
            <button key={v} type="button" aria-pressed={quand === v} onClick={() => setQuand(v)} className={`${quand === v ? 'btn-plein' : 'btn-contour'} ${choix} !w-full !px-2 !text-[0.95rem]`}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button type="submit" disabled={envoi || quoi.trim().length < 2} className={`btn-plein ${action} gap-2`}>
          <Plus size={18} aria-hidden /> Ajouter
        </button>
        <button type="button" onClick={onFermer} className={`btn-contour ${choix} gap-2`}>
          <X size={18} aria-hidden /> Fermer
        </button>
      </div>
    </form>
  )
}
