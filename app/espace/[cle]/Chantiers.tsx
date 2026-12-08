'use client'

import { useState } from 'react'
import { Archive, Bot, CalendarClock, Check, ChevronDown, ChevronRight, Clock, ExternalLink, Hammer, User, Wallet, CircleAlert } from 'lucide-react'
import type { Chantier, ChantierPilotage, Decision, Donnees } from '@/lib/espace'
import { compterRetards, lireEcheance, trierParEcheance } from '@/lib/espace-logique'
import {
  ARGENT, ETATS_PILOTAGE, EnTeteFiche, Pastille, Pilules, PuceEtat, QUI, aRepondu, carte, ilYa, minutesDepuis, pluriel, fraicheur, quandCourt, reponse, touche,
} from './commun'

/* Onglet « Chantiers » : cinq compteurs qui filtrent, un filtre par client, une ligne par chantier.
   Au toucher, la fiche s'ouvre en plein écran (retour visible) ; sur ordinateur elle s'affiche à droite. */

export type LigneCh = {
  id: string
  client: string
  client_nom: string
  titre: string
  etat: string
  date: string
  echeance?: string
  pilo?: ChantierPilotage
  simple?: Chantier
}

const ORDRE = ETATS_PILOTAGE.map((e) => e.cle)
const COURT: Record<string, string> = { 'attend-go': 'Go', bloque: 'Bloqués', 'attend-autre': 'Attente', avance: 'Avancent', dort: 'Dorment' }
const dateEcheance = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`
const etatConnu = (e: string) => (ORDRE.includes(e) ? e : 'avance') // un état inconnu se range dans « Avance » au lieu de disparaître

/* Les chantiers du tableau de bord, plus ceux que le bras droit remonte seul (ancienne liste) : rien ne disparaît. */
export function lignesChantiers(d: Donnees): LigneCh[] {
  const pilo = (d.pilotage?.chantiers ?? []).map(
    (c): LigneCh => ({ id: c.id, client: c.client, client_nom: c.client_nom, titre: c.titre, etat: etatConnu(c.etat), date: c.derniere_action?.date ?? '', echeance: c.echeance, pilo: c }),
  )
  const simples = d.chantiers.map(
    (c): LigneCh => ({ id: 's-' + c.id, client: 'bras-droit', client_nom: 'Bras droit', titre: c.titre, etat: etatConnu(c.etat), date: '', simple: c }),
  )
  return [...pilo, ...simples].sort((a, b) => ORDRE.indexOf(a.etat) - ORDRE.indexOf(b.etat) || (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export const questionsOuvertes = (c: ChantierPilotage | undefined, decisions: Decision[]) =>
  (c?.questions ?? []).map((id) => decisions.find((x) => x.id === id)).filter((x): x is Decision => !!x && !aRepondu(x))

export function Chantiers({
  d, detail, onOuvrir, onRetour, onVoir,
}: { d: Donnees; detail: string | null; onOuvrir: (id: string) => void; onRetour: () => void; onVoir: (id: string) => void }) {
  const [etat, setEtat] = useState<string | null>(null)
  const [client, setClient] = useState('')
  const [dortOuvert, setDortOuvert] = useState(false)
  const [tri, setTri] = useState<'etat' | 'echeance'>('etat')
  const toutes = lignesChantiers(d)
  const clients = Array.from(new Map(toutes.map((c) => [c.client, c.client_nom])).entries()).sort((a, b) => a[1].localeCompare(b[1], 'fr'))
  const visibles = toutes.filter((c) => !client || c.client === client)
  const nombreDe = (e: string) => visibles.filter((c) => c.etat === e).length
  const filtrees = visibles.filter((c) => !etat || c.etat === etat)
  const dorment = !etat ? filtrees.filter((c) => c.etat === 'dort') : []
  const parEcheance = tri === 'echeance'
  const montrees = parEcheance ? trierParEcheance(filtrees) : !etat && !dortOuvert ? filtrees.filter((c) => c.etat !== 'dort') : filtrees
  const aDesEcheances = toutes.some((c) => !!lireEcheance(c.echeance))
  const retards = compterRetards(visibles)
  const choisie = detail ? toutes.find((c) => c.id === detail) : undefined
  const age = d.pilotage ? minutesDepuis(d.pilotage.genere) : null
  const rangees = d.pilotage?.a_ranger && d.pilotage.a_ranger.avec_travail > 0 ? d.pilotage.a_ranger.avec_travail : 0
  const parDefaut = montrees[0]

  return (
    <div className="lg:grid lg:grid-cols-[minmax(340px,460px)_minmax(0,1fr)] lg:items-start lg:gap-8">
      <div className="min-w-0">
        <h1 className="sr-only">Chantiers</h1>
        {age !== null && (
          <p className="mb-3 px-1 text-[14px]" style={{ color: age > 120 ? 'var(--alerte)' : 'var(--ink-2)' }}>
            {age > 120 ? `Données un peu anciennes : mises à jour ${fraicheur(age)}` : `Mis à jour ${fraicheur(age)}`}
          </p>
        )}

        <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Filtrer par état">
          {ETATS_PILOTAGE.map((e) => {
            const n = nombreDe(e.cle)
            const actif = etat === e.cle
            const Icone = e.Icone
            return (
              <button
                key={e.cle}
                type="button"
                onClick={() => setEtat(actif ? null : e.cle)}
                aria-pressed={actif}
                aria-label={`${e.libelle} : ${n}`}
                className={`${touche} flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-1 py-2 shadow-[var(--ombre-carte)]`}
                style={actif ? { backgroundColor: 'var(--brand)', color: 'var(--on-brand)' } : { backgroundColor: 'white', color: e.couleur }}
              >
                <span className="flex items-center gap-1 text-[22px] font-extrabold leading-none">
                  <Icone size={15} strokeWidth={2} aria-hidden /> {n}
                </span>
                <span className="text-[12.5px] font-bold leading-tight" style={{ color: actif ? 'var(--on-brand)' : 'var(--ink)' }}>{COURT[e.cle]}</span>
              </button>
            )
          })}
        </div>

        {aDesEcheances && (
          <div className="mt-3">
            {retards > 0 && (
              <button
                type="button"
                onClick={() => { setTri('echeance'); setEtat(null) }}
                className={`${touche} mb-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-[15px] font-extrabold`}
                style={{ backgroundColor: 'var(--alerte)', color: 'white' }}
              >
                <CalendarClock size={18} aria-hidden /> {retards} en retard
              </button>
            )}
            <Pilules<'etat' | 'echeance'> etiquette="Ordre de la liste" actif={tri} onChange={setTri} valeurs={[['etat', 'Par état'], ['echeance', 'Par échéance']]} />
          </div>
        )}

        {clients.length > 1 && (
          <div className="mt-3">
            <Pilules etiquette="Filtrer par client" actif={client} onChange={setClient} valeurs={[['', 'Tous'], ...clients] as [string, string][]} />
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2">
          {!montrees.length && (
            <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>
              {etat === 'attend-go' ? 'Rien n’attend ton go.' : 'Rien ici.'}
            </p>
          )}
          {montrees.map((c) => (
            <LigneListe key={c.id} c={c} actif={(choisie ?? parDefaut)?.id === c.id} questions={questionsOuvertes(c.pilo, d.decisions).length} onOuvrir={() => onOuvrir(c.id)} />
          ))}
        </div>

        {!etat && !parEcheance && dorment.length > 0 && (
          <button
            type="button"
            onClick={() => setDortOuvert((o) => !o)}
            aria-expanded={dortOuvert}
            className={`${touche} mt-2 flex min-h-[48px] w-full items-center gap-2 rounded-full px-3 text-left text-[16px]`}
            style={{ color: 'var(--ink-2)' }}
          >
            <span className="font-bold">{dortOuvert ? 'Cacher' : 'Voir'} les {dorment.length} qui dorment</span>
            <ChevronDown size={18} aria-hidden className={`ml-auto transition-transform motion-reduce:transition-none ${dortOuvert ? 'rotate-180' : ''}`} />
          </button>
        )}

        {rangees > 0 && (
          <p className="mt-5 flex items-start gap-2 px-1 text-[15px] leading-snug" style={{ color: 'var(--ink-2)' }}>
            <Archive size={18} aria-hidden className="mt-0.5 shrink-0" /> À ranger : {rangees} dossiers de travail avec des fichiers non enregistrés
          </p>
        )}
      </div>

      {/* Fiche : plein écran au téléphone, colonne de droite sur ordinateur */}
      <section
        aria-label="Fiche du chantier"
        className={`${detail ? 'fixed inset-0 z-50 block' : 'hidden'} overflow-y-auto overscroll-contain px-4 pb-40 lg:sticky lg:top-4 lg:z-auto lg:block lg:max-h-[calc(100dvh-110px)] lg:overflow-y-auto lg:px-0 lg:pb-6`}
        style={{ backgroundColor: 'var(--surface-3)' }}
      >
        <EnTeteFiche onRetour={onRetour} />
        {(choisie ?? parDefaut) ? (
          <FicheChantier c={(choisie ?? parDefaut)!} decisions={d.decisions} onVoir={onVoir} />
        ) : (
          <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Choisis un chantier dans la liste.</p>
        )}
        {detail && !choisie && <p className={`${carte} mt-4 text-[17px]`}>Ce chantier n’existe plus. Reviens à la liste.</p>}
      </section>
    </div>
  )
}

function LigneListe({ c, actif, questions, onOuvrir }: { c: LigneCh; actif: boolean; questions: number; onOuvrir: () => void }) {
  const quand = ilYa(c.date)
  return (
    <button
      type="button"
      onClick={onOuvrir}
      className={`${touche} flex min-h-[68px] w-full items-center gap-3 rounded-[24px] bg-white px-4 py-3 text-left shadow-[var(--ombre-carte)] ${actif ? 'lg:outline lg:outline-2 lg:-outline-offset-2 lg:outline-[var(--brand)]' : ''}`}
    >
      <PuceEtat etat={c.etat} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{c.client_nom}</span>
        <span className="line-clamp-2 block text-[17px] font-bold leading-snug [overflow-wrap:anywhere]">{c.titre}</span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5 empty:hidden">
          {questions > 0 && (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[13px] font-bold" style={{ backgroundColor: '#9A5B00', color: 'white' }}>
              {pluriel(questions, 'question', 'questions')}
            </span>
          )}
          <PastilleEcheance echeance={c.echeance} />
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        {quand && <span className="text-[14px]" style={{ color: 'var(--ink-2)' }}>{quand}</span>}
        <ChevronRight size={20} aria-hidden style={{ color: 'var(--ink-2)' }} className="lg:hidden" />
      </span>
    </button>
  )
}

/* « dans 3 j », « demain », « aujourd'hui », « en retard de 2 j » (rouge). Rien si le chantier n'a pas d'échéance. */
export function PastilleEcheance({ echeance }: { echeance?: string }) {
  const e = lireEcheance(echeance)
  if (!e) return null
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-bold"
      style={e.retard ? { backgroundColor: 'var(--alerte)', color: 'white' } : { backgroundColor: e.proche ? 'var(--g-100)' : 'white', color: e.proche ? 'var(--brand)' : 'var(--ink-2)', border: e.proche ? undefined : '1px solid var(--g-300)' }}
    >
      <CalendarClock size={13} aria-hidden /> {e.libelle}
    </span>
  )
}

function Rubrique({ Icone, titre, couleur, children }: { Icone: typeof Hammer; titre: string; couleur?: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide" style={{ color: couleur ?? 'var(--ink-2)' }}><Icone size={16} aria-hidden /> {titre}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  )
}

function FicheChantier({ c, decisions, onVoir }: { c: LigneCh; decisions: Decision[]; onVoir: (id: string) => void }) {
  const p = c.pilo
  const questions = questionsOuvertes(p, decisions)
  const e = ETATS_PILOTAGE.find((x) => x.cle === c.etat) ?? ETATS_PILOTAGE[3]
  const lien = /^https?:\/\//.test(p?.lien ?? c.simple?.lien ?? '') ? (p?.lien ?? c.simple?.lien ?? '') : ''
  const quand = quandCourt(p?.derniere_action?.date ?? '')
  const attenteGo = c.simple?.etat === 'attend-go' && !aRepondu(c.simple)
  return (
    <article className={carte}>
      <div className="flex flex-wrap items-center gap-2">
        <Pastille nom={c.client_nom} />
        <span className="inline-flex items-center gap-1.5 text-[14px] font-bold" style={{ color: e.couleur }}>
          <e.Icone size={16} strokeWidth={1.75} aria-hidden /> {e.libelle}
        </span>
      </div>
      <h2 className="mt-3 text-[24px] font-extrabold leading-snug [overflow-wrap:anywhere]">{c.titre}</h2>
      {p?.etape && <p className="mt-1 text-[16px]" style={{ color: 'var(--ink-2)' }}>Étape : {p.etape}</p>}

      <dl className="mt-5 space-y-5 border-t pt-5" style={{ borderColor: 'var(--g-100)' }}>
        {p && (
          <Rubrique Icone={Hammer} titre="Prochaine action">
            <p className="text-[17px] leading-snug [overflow-wrap:anywhere]">{p.prochaine_action || 'Rien de prévu'}</p>
          </Rubrique>
        )}
        {lireEcheance(c.echeance) && (
          <Rubrique Icone={CalendarClock} titre="Échéance" couleur={lireEcheance(c.echeance)?.retard ? 'var(--alerte)' : undefined}>
            <p className="text-[17px] font-bold leading-snug" style={lireEcheance(c.echeance)?.retard ? { color: 'var(--alerte)' } : undefined}>
              {dateEcheance(c.echeance!)} · {lireEcheance(c.echeance)!.libelle}
            </p>
          </Rubrique>
        )}
        {p?.derniere_action?.libelle && (
          <Rubrique Icone={Clock} titre="Dernière action">
            <p className="text-[17px] leading-snug [overflow-wrap:anywhere]">{quand} · {p.derniere_action.libelle}</p>
          </Rubrique>
        )}
        {p && (
          <div className="grid grid-cols-2 gap-4">
            <Rubrique Icone={p.qui === 'claude' ? Bot : User} titre="Qui">
              <span className="inline-flex min-h-[36px] items-center rounded-full px-4 text-[16px] font-bold" style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>{QUI[p.qui] ?? p.qui}</span>
            </Rubrique>
            <Rubrique Icone={Wallet} titre="Argent">
              <p className="text-[17px] font-bold">{ARGENT[p.argent] ?? p.argent}</p>
            </Rubrique>
          </div>
        )}
        {p?.a_surveiller && (
          <Rubrique Icone={CircleAlert} titre="À surveiller" couleur="var(--alerte)">
            <p className="text-[16px] leading-snug [overflow-wrap:anywhere]">{p.a_surveiller}</p>
          </Rubrique>
        )}
        {questions.length > 0 && (
          <Rubrique Icone={CircleAlert} titre={questions.length > 1 ? 'Questions' : 'Question'} couleur="#9A5B00">
            <ul className="flex flex-col gap-2">
              {questions.map((q) => (
                <li key={q.id}>
                  <button type="button" onClick={() => onVoir(q.id)} className={`${touche} flex min-h-[56px] w-full items-center gap-3 rounded-[12px] px-3 py-2 text-left`} style={{ backgroundColor: 'var(--g-100)' }}>
                    <span className="min-w-0 flex-1 text-[16px] font-bold leading-snug">{q.question}</span>
                    <span className="shrink-0 text-[14px] font-extrabold" style={{ color: 'var(--brand)' }}>Répondre</span>
                  </button>
                </li>
              ))}
            </ul>
          </Rubrique>
        )}
        {attenteGo && c.simple && (
          <Rubrique Icone={Check} titre="Ton go">
            <button type="button" onClick={() => onVoir(c.simple!.id)} className={`btn-plein ${reponse}`}>Répondre sur la carte</button>
          </Rubrique>
        )}
      </dl>

      {lien && (
        <a href={lien} target="_blank" rel="noreferrer" className={`btn-contour ${reponse} mt-5 gap-2`}>
          <ExternalLink size={18} aria-hidden /> Voir
        </a>
      )}
    </article>
  )
}
