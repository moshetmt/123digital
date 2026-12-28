'use client'

import { useState } from 'react'
import { ArrowDown, Bot, Check, ChevronDown, CircleAlert, Moon } from 'lucide-react'
import type { Chantier, Decision, Donnees, Idee } from '@/lib/espace'
import {
  Anime, Panne, Pilules, agentDecision, agentIdee, aRepondu, carte, dateCourte, nettoyer, pluriel, touche,
} from './commun'
import type { Carte } from './commun'
import { CarteChantier, CarteDecision } from './CartesDecision'
import { CarteRobot } from './Robots'
import { AgentsSection } from './Agents'
import { Idees, Opportunites, Repondu } from './AutresVues'
import { QuoiDeNeuf } from './QuoiDeNeuf'
import type { Changement } from '@/lib/espace-logique'

/* Onglet « À décider » : les questions d'abord (graves en tête), le bouton conseillé plein. « Cette nuit » et les robots
   tiennent en deux lignes repliées sous les cartes (un robot rouge ou orange reste visible, replié). Idées, opportunités,
   agents et « répondu » se prennent par le petit menu sous le titre. */

export type SousVue = 'questions' | 'agents' | 'idees' | 'opportunites' | 'repondu'
export const SOUS_VUES: SousVue[] = ['questions', 'agents', 'idees', 'opportunites', 'repondu']

/* Tout ce que les cartes et les compteurs ont besoin de savoir, calculé au même endroit. */
export function calculerDecider(d: Donnees, sortantes: string[] = []) {
  const ouvertes = d.decisions.filter((x) => !aRepondu(x) && !agentDecision(x))
  const cartes: Carte[] = [
    ...ouvertes.filter((x) => x.gravite === 'grave').map((dec): Carte => ({ type: 'decision', id: dec.id, dec })),
    ...d.chantiers.filter((x) => x.etat === 'attend-go' && !aRepondu(x)).map((ch): Carte => ({ type: 'chantier', id: ch.id, ch })),
    ...ouvertes.filter((x) => x.gravite !== 'grave').map((dec): Carte => ({ type: 'decision', id: dec.id, dec })),
  ]
  const restantes = cartes.filter((c) => !sortantes.includes(c.id)).length
  const chezAgents = d.decisions.filter((x) => !aRepondu(x) && agentDecision(x) && !sortantes.includes(x.id)).length
  const repondues = d.decisions.filter(aRepondu).length + d.chantiers.filter((x) => x.etat === 'attend-go' && aRepondu(x)).length
  const nbIdees = d.idees.filter((x) => x.statut === 'à essayer').length
  const nbOpp = d.opportunites.filter((x) => x.statut === 'en cours').length
  const opportunitesAgents = d.idees.filter((i) => agentIdee(i) && i.statut === 'à essayer' && !aRepondu(i)).length
  const grave = cartes.some((c) => c.type === 'decision' && c.dec.gravite === 'grave' && !sortantes.includes(c.id))
  return { cartes, restantes, chezAgents, repondues, nbIdees, nbOpp, opportunitesAgents, grave }
}

type Props = {
  d: Donnees
  etat: 'charge' | 'ok' | 'cle' | 'branchement' | 'reseau'
  demo: boolean
  neuf: Changement[]
  vuLe: string
  onAllerChangement: (c: Changement) => void
  onVu: () => void
  sous: SousVue
  onSous: (s: SousVue) => void
  sortantes: string[]
  marque: string
  ouverts: string[]
  onBascule: (cle: string) => void
  onRepondre: (dec: Decision, lettre: string) => void
  onRepondreChange: (dec: Decision, lettre: string) => void
  onLibre: (dec: Decision, lettre: string, texte: string) => Promise<boolean>
  onChantier: (ch: Chantier, r: 'oui' | 'non' | 'plus-tard') => void
  onChantierChange: (ch: Chantier, r: 'oui' | 'non' | 'plus-tard') => void
  onIdee: (i: Idee, c: boolean | 'plus-tard') => void
  onIdeeCartes: (i: Idee, c: boolean | 'plus-tard') => void
  onStatutOpp: Parameters<typeof Opportunites>[0]['onStatut']
  onAjouterOpp: Parameters<typeof Opportunites>[0]['onAjouter']
  onVoir: (id: string) => void
}

export function Decider(p: Props) {
  const { d, etat, demo, sous, onSous, sortantes, marque } = p
  const c = calculerDecider(d, sortantes)
  const vide = c.restantes === 0
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,640px)_minmax(320px,1fr)] lg:items-start lg:gap-8">
      <div className="min-w-0">
        {etat !== 'ok' && etat !== 'charge' && (
          <div className={`${carte} mb-4`}>
            <Panne etat={etat} />
          </div>
        )}
        <QuoiDeNeuf neuf={p.neuf} vuLe={p.vuLe} onAller={p.onAllerChangement} onVu={p.onVu} />
        <Pilules<SousVue>
          etiquette="Voir"
          actif={sous}
          onChange={onSous}
          valeurs={[
            ['questions', `Questions · ${c.restantes}`],
            ['agents', `Agents · ${c.chezAgents + c.opportunitesAgents}`],
            ['idees', `Idées · ${c.nbIdees}`],
            ['opportunites', `Opportunités · ${c.nbOpp}`],
            ['repondu', `Répondu · ${c.repondues}`],
          ]}
        />

        <div className="mt-5" aria-live="polite">
          {sous === 'questions' && (
            <>
              {!vide ? (
                <h1 className="mb-4 text-[26px] font-extrabold leading-tight">
                  J’ai besoin de toi pour {c.restantes} chose{c.restantes > 1 ? 's' : ''}
                </h1>
              ) : etat === 'ok' || etat === 'charge' ? (
                <div className={`${carte} flex items-center gap-4`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--brand)', color: 'var(--on-brand)' }}>
                    <Check size={32} strokeWidth={2.5} aria-hidden />
                  </span>
                  <div>
                    <h1 className="text-[24px] font-extrabold leading-tight">Rien à décider aujourd’hui</h1>
                    <p className="mt-1 text-[16px]" style={{ color: 'var(--ink-2)' }}>Je te le dis ici dès qu’une question t’attend.</p>
                  </div>
                </div>
              ) : (
                <h1 className="mb-2 text-[22px] font-extrabold leading-tight">Je ne peux pas lire tes questions pour l’instant</h1>
              )}
              {c.chezAgents > 0 && (
                <button type="button" onClick={() => onSous('agents')} className={`${touche} mb-2 mt-1 flex min-h-[48px] items-center gap-1.5 px-1 text-[16px] underline underline-offset-4`} style={{ color: 'var(--ink-2)' }}>
                  <ArrowDown size={16} aria-hidden /> et {pluriel(c.chezAgents, 'question', 'questions')} chez les agents
                </button>
              )}
              <div className="mt-3 flex flex-col gap-3">
                {c.cartes.map((k) => (
                  <Anime key={k.id} id={`carte-${k.id}`} sort={sortantes.includes(k.id)}>
                    {k.type === 'decision' ? (
                      <CarteDecision dec={k.dec} marque={marque === `carte-${k.id}`} onRepondre={(l) => p.onRepondre(k.dec, l)} onLibre={(l, t) => p.onLibre(k.dec, l, t)} />
                    ) : (
                      <CarteChantier ch={k.ch} marque={marque === `carte-${k.id}`} onRepondre={(l) => p.onChantier(k.ch, l)} />
                    )}
                  </Anime>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 lg:hidden">
                <NuitEtRobots d={d} demo={demo} onVoir={p.onVoir} replie />
              </div>
            </>
          )}
          {sous === 'agents' && (
            <AgentsSection d={d} ouverts={p.ouverts} onBascule={p.onBascule} sortantes={sortantes} marque={marque} onRepondre={p.onRepondre} onIdee={p.onIdeeCartes} />
          )}
          {sous === 'idees' && <Idees liste={d.idees} onTrancher={p.onIdee} />}
          {sous === 'opportunites' && <Opportunites liste={d.opportunites} onStatut={p.onStatutOpp} onAjouter={p.onAjouterOpp} />}
          {sous === 'repondu' && <Repondu d={d} onRepondre={p.onRepondreChange} onChantier={p.onChantierChange} />}
        </div>
      </div>

      {/* Ordinateur : la nuit et les robots restent ouverts à droite. */}
      <aside className="sticky top-4 hidden max-h-[calc(100dvh-110px)] min-w-0 flex-col gap-4 overflow-y-auto pb-6 lg:flex" aria-label="La nuit et les robots">
        <NuitEtRobots d={d} demo={demo} onVoir={p.onVoir} />
      </aside>
    </div>
  )
}

/* ---------------------------------------------------------------- Cette nuit et Robots */

function Repliable({
  Icone, titre, resume, alerte, ouvert, onBascule, children, id,
}: { Icone: typeof Moon; titre: string; resume: React.ReactNode; alerte?: boolean; ouvert: boolean; onBascule: () => void; children: React.ReactNode; id: string }) {
  return (
    <section className={`${carte} !p-0`} aria-labelledby={`${id}-titre`}>
      <button type="button" onClick={onBascule} aria-expanded={ouvert} aria-controls={`${id}-corps`} className={`${touche} flex min-h-[64px] w-full items-start gap-3 rounded-[var(--radius)] p-4 text-left`}>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--g-100)', color: alerte ? '#9A5B00' : 'var(--brand)' }}>
          <Icone size={22} strokeWidth={1.5} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span id={`${id}-titre`} className="block text-[18px] font-extrabold leading-snug">{titre}</span>
          {!ouvert && <span className="mt-0.5 block text-[15px] leading-snug" style={{ color: 'var(--ink-2)' }}>{resume}</span>}
        </span>
        <ChevronDown size={22} aria-hidden className={`mt-2 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${ouvert ? 'rotate-180' : ''}`} />
      </button>
      {ouvert && <div id={`${id}-corps`} className="flex flex-col gap-3 px-4 pb-4">{children}</div>}
    </section>
  )
}

function NuitEtRobots({ d, demo, onVoir, replie }: { d: Donnees; demo: boolean; onVoir: (id: string) => void; replie?: boolean }) {
  const [nuitOuverte, setNuitOuverte] = useState(false)
  const [robotsOuverts, setRobotsOuverts] = useState(false)
  const [ouvertureMs] = useState(() => Date.now())
  const bilan = d.bilanNuit && d.bilanNuit.lignes.length ? d.bilanNuit : null
  const perime = !!bilan && !demo && !!bilan.maj && ouvertureMs - new Date(bilan.maj).getTime() > 40 * 3600 * 1000
  const robots = d.robots ?? []
  const lecture = robots.map((r) => {
    const jours = r.date && !demo ? Math.floor((ouvertureMs - new Date(r.date).getTime()) / 86_400_000) : 0
    const e = r.etat === 'rouge' ? 'rouge' : r.etat === 'orange' || jours >= 3 ? 'orange' : 'vert'
    return { r, e }
  })
  const aSurveiller = lecture.filter((x) => x.e !== 'vert')
  const ouvertN = replie ? nuitOuverte : true
  const ouvertR = replie ? robotsOuverts : true

  return (
    <>
      <Repliable
        id={replie ? 'nuit' : 'nuit-droite'}
        Icone={Moon}
        titre="Cette nuit"
        ouvert={ouvertN}
        onBascule={() => setNuitOuverte((o) => !o)}
        resume={bilan && !perime ? <span className="line-clamp-2">{nettoyer(bilan.lignes[0])}</span> : 'Rien cette nuit.'}
      >
        {bilan && !perime ? (
          <ul className="space-y-3">
            {bilan.lignes.slice(0, 5).map((l, i) => (
              <li key={i} className="flex gap-3 text-[17px] leading-snug">
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: 'var(--brand)' }} aria-hidden />
                <span>{nettoyer(l)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[16px]">
            Rien cette nuit.
            {perime && bilan?.maj && <span className="mt-1 block text-[14px]" style={{ color: 'var(--ink-2)' }}>Dernier bilan : {dateCourte(bilan.maj)}</span>}
          </p>
        )}
        <div className="border-t pt-3" style={{ borderColor: 'var(--g-100)' }}>
          <h3 className="mb-2 text-[15px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>Prévu pour la nuit</h3>
          {!d.nuit.length && <p className="text-[16px]" style={{ color: 'var(--ink-2)' }}>Rien de prévu.</p>}
          <ul className="flex flex-col">
            {[...d.nuit].reverse().map((n) => (
              <li key={n.id} className="flex items-start gap-3 border-t py-2.5 first:border-t-0" style={{ borderColor: 'var(--line)' }}>
                {n.fait ? <Check size={20} className="mt-0.5 shrink-0" style={{ color: 'var(--brand)' }} aria-label="Fait" /> : <Moon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-label="À faire" />}
                <span className="flex-1 text-[16px]" style={{ color: n.fait ? 'var(--ink-2)' : 'var(--ink)' }}>{n.tache}</span>
                <span className="shrink-0 text-[14px] font-bold" style={{ color: n.fait ? 'var(--brand)' : 'var(--ink-2)' }}>{n.fait ? 'Fait' : 'À faire'}</span>
              </li>
            ))}
          </ul>
        </div>
      </Repliable>

      <Repliable
        id={replie ? 'robots' : 'robots-droite'}
        Icone={Bot}
        titre="Robots"
        alerte={aSurveiller.length > 0}
        ouvert={ouvertR}
        onBascule={() => setRobotsOuverts((o) => !o)}
        resume={
          !robots.length ? (
            'Aucun passage pour l’instant.'
          ) : aSurveiller.length ? (
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {aSurveiller.map(({ r, e }) => (
                <span key={r.slug} className="inline-flex items-center gap-1.5 font-bold" style={{ color: e === 'rouge' ? 'var(--alerte)' : '#9A5B00' }}>
                  <CircleAlert size={15} aria-hidden /> {r.client} : {e === 'rouge' ? 'au-dessus du budget' : 'à surveiller'}
                </span>
              ))}
            </span>
          ) : (
            `${pluriel(robots.length, 'robot', 'robots')}, tout va bien`
          )
        }
      >
        {!robots.length ? (
          <p className="text-[16px]" style={{ color: 'var(--ink-2)' }}>Chaque robot écrit ici après son passage du matin.</p>
        ) : (
          lecture.map(({ r }) => <CarteRobotPlate key={r.slug} r={r} decisions={d.decisions} demo={demo} onVoir={onVoir} />)
        )}
      </Repliable>
    </>
  )
}

/* La carte du robot dans un cadre déjà blanc : on enlève l'ombre pour ne pas empiler deux cartes. */
function CarteRobotPlate({ r, decisions, demo, onVoir }: { r: NonNullable<Donnees['robots']>[number]; decisions: Decision[]; demo: boolean; onVoir: (id: string) => void}) {
  return (
    <div className="rounded-[var(--radius-ctrl)] [&>article]:!rounded-[16px] [&>article]:!p-4 [&>article]:!shadow-none [&>article]:border [&>article]:[border-color:var(--g-200)]">
      <CarteRobot r={r} decisions={decisions} demo={demo} onVoir={onVoir} />
    </div>
  )
}

