'use client'

import { ChevronDown, CircleAlert, Radar } from 'lucide-react'
import type { Decision, Donnees, Idee } from '@/lib/espace'
import { carte, aRepondu, AGENTS, agentDecision, agentIdee, pluriel, Anime } from './commun'
import { CarteDecision, CarteOpportuniteAgent } from './CartesDecision'

export function AgentsSection({
  d, ouverts, onBascule, sortantes, marque, onRepondre, onIdee,
}: {
  d: Donnees
  ouverts: string[]
  onBascule: (cle: string) => void
  sortantes: string[]
  marque: string
  onRepondre: (dec: Decision, lettre: string) => void
  onIdee: (i: Idee, c: boolean | 'plus-tard') => void
}) {
  const blocs = AGENTS.map((a) => {
    const questions = d.decisions.filter((x) => agentDecision(x) === a.cle && !aRepondu(x))
    const idees = d.idees.filter((i) => agentIdee(i) === a.cle)
    const opportunites = idees.filter((i) => i.statut === 'à essayer' && !aRepondu(i))
    // Seules les réponses de Moshé comptent, pas le tri automatique (a-ne-pas-mettre).
    const gardees = idees.filter((i) => i.reponse === 'oui').length
    const jetees = idees.filter((i) => i.reponse === 'non').length
    return { a, questions, opportunites, gardees, jetees }
  }).filter((b) => b.questions.length + b.opportunites.length + b.gardees + b.jetees > 0)
  return (
    <section id="section-agents" className="mt-8 scroll-mt-4" aria-labelledby="titre-agents">
      <h2 id="titre-agents" className="mb-3 flex items-center gap-2 text-[22px] font-extrabold">
        <Radar size={24} strokeWidth={1.5} aria-hidden /> Agents
      </h2>
      {!blocs.length && <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Aucun agent n’a de question pour l’instant.</p>}
      <div className="flex flex-col gap-3">
        {blocs.map(({ a, questions, opportunites, gardees, jetees }) => {
          const ouvert = ouverts.includes(a.cle)
          const q = questions.filter((x) => !sortantes.includes(x.id)).length
          const o = opportunites.filter((x) => !sortantes.includes(x.id)).length
          const grave = questions.some((x) => x.gravite === 'grave' && !sortantes.includes(x.id))
          const Icone = a.Icone
          return (
            <div key={a.cle}>
              <button
                type="button"
                onClick={() => onBascule(a.cle)}
                aria-expanded={ouvert}
                aria-controls={`agent-${a.cle}`}
                className={`${carte} flex min-h-[72px] w-full items-center gap-3 !py-4 text-left`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>
                  <Icone size={22} strokeWidth={1.5} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[18px] font-bold leading-snug">{a.nom}</span>
                  <span className="block text-[15px]" style={{ color: 'var(--ink-2)' }}>
                    {pluriel(q, 'question', 'questions')} · {pluriel(o, 'opportunité', 'opportunités')}
                  </span>
                </span>
                {grave && <CircleAlert size={20} className="shrink-0" style={{ color: 'var(--alerte)' }} aria-label="Une question grave attend" />}
                <ChevronDown size={20} aria-hidden className={`shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none ${ouvert ? 'rotate-180' : ''}`} />
              </button>
              <div
                id={`agent-${a.cle}`}
                inert={!ouvert}
                className={`grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out motion-reduce:transition-none ${ouvert ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="-mx-3 -mb-6 min-h-0 overflow-hidden px-3 pb-6">
                  <div className="flex flex-col gap-3 pt-3">
                    {questions.map((dec) => (
                      <Anime key={dec.id} id={`carte-${dec.id}`} sort={sortantes.includes(dec.id)}>
                        <CarteDecision dec={dec} marque={marque === `carte-${dec.id}`} onRepondre={(l) => onRepondre(dec, l)} />
                      </Anime>
                    ))}
                    {opportunites.map((i) => (
                      <Anime key={i.id} sort={sortantes.includes(i.id)}>
                        <CarteOpportuniteAgent idee={i} onChoix={(c) => onIdee(i, c)} />
                      </Anime>
                    ))}
                    {!questions.length && !opportunites.length && (
                      <p className="px-1 text-[16px]" style={{ color: 'var(--ink-2)' }}>Rien en attente de ta réponse.</p>
                    )}
                    {(gardees > 0 || jetees > 0) && (
                      <p className="px-1 text-[14px]" style={{ color: 'var(--ink-2)' }}>
                        Déjà tranché : {pluriel(gardees, 'gardée', 'gardées')}, {pluriel(jetees, 'jetée', 'jetées')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
