'use client'

import { useCallback, useRef, useState } from 'react'
import { ChevronDown, FileText, Globe, Check, MessageCircle, RefreshCw, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { EntreeJournal, ReponseJournal } from '@/lib/espace'
import { Pastille, Pilules, carte, joursDepuis, reponse, touche } from './commun'

/* Onglet « Journal » : chargé à la demande (jamais dans « donnees »), groupé par jour, filtre par client.
   L'état vit dans EspaceApp (useJournal) pour que la recherche lise ce qui est déjà chargé. */

const TYPES_JOURNAL: Record<string, { libelle: string; Icone: LucideIcon }> = {
  decision: { libelle: 'Décision', Icone: Check },
  'en-ligne': { libelle: 'Mise en ligne', Icone: Globe },
  livrable: { libelle: 'Livrable', Icone: FileText },
  compte: { libelle: 'Compte', Icone: Wallet },
  note: { libelle: 'Note', Icone: MessageCircle },
}
const CACHE_JOURNAL = 'espace-123digital-journal'
const JOURS_PAR_PAGE = 7

export function titreJour(iso: string) {
  const n = joursDepuis(iso)
  if (n === 0) return 'Aujourd’hui'
  if (n === 1) return 'Hier'
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return iso
  const j = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))).replace('.', '')
  return `${j.charAt(0).toUpperCase()}${j.slice(1)}. ${m[3]}/${m[2]}`
}

export function useJournal(appeler: (c: Record<string, unknown>) => Promise<unknown>, demo: boolean) {
  const [entrees, setEntrees] = useState<EntreeJournal[]>([])
  const [plus, setPlus] = useState(false)
  const [charge, setCharge] = useState(false)
  const [erreur, setErreur] = useState(false)
  const [jours, setJours] = useState(0)
  const [hors, setHors] = useState(false)
  const enCours = useRef(false)

  const charger = useCallback(
    async (debut: number) => {
      if (enCours.current) return
      enCours.current = true
      setCharge(true)
      setErreur(false)
      try {
        const r = (await appeler({ action: 'journal', jours: JOURS_PAR_PAGE, debut })) as ReponseJournal
        if (!r.ok || !Array.isArray(r.entrees)) throw new Error(r.error)
        setEntrees((e) => {
          const vues = new Set(e.map((x) => x.cle))
          const suite = [...e, ...r.entrees.filter((x) => !vues.has(x.cle))]
          if (debut === 0 && !demo) try { localStorage.setItem(CACHE_JOURNAL, JSON.stringify({ entrees: r.entrees, plus: r.plus })) } catch {}
          return suite
        })
        setPlus(!!r.plus)
        setJours(debut + JOURS_PAR_PAGE)
        setHors(false)
      } catch {
        // Hors ligne : la première page gardée sur le téléphone, sinon un message.
        if (debut === 0) {
          try {
            const c = JSON.parse(localStorage.getItem(CACHE_JOURNAL) || 'null')
            if (c && Array.isArray(c.entrees)) { setEntrees(c.entrees); setPlus(false); setJours(JOURS_PAR_PAGE); setHors(true); return }
          } catch {}
        }
        setErreur(true)
      } finally {
        enCours.current = false
        setCharge(false)
      }
    },
    [appeler, demo],
  )
  return { entrees, plus, charge, erreur, jours, hors, charger }
}
export type EtatJournal = ReturnType<typeof useJournal>

export function Journal({ j, client, onClient }: { j: EtatJournal; client: string; onClient: (c: string) => void }) {
  const { entrees, plus, charge, erreur, jours, hors, charger } = j
  const noms = Array.from(new Map(entrees.map((e) => [e.client, e.client_nom || e.client])).entries())
  const visibles = entrees.filter((e) => !client || e.client === client)
  const parJour: { date: string; liste: EntreeJournal[] }[] = []
  visibles.forEach((e) => {
    const g = parJour.find((x) => x.date === e.date)
    if (g) g.liste.push(e)
    else parJour.push({ date: e.date, liste: [e] })
  })
  parJour.sort((a, b) => (a.date < b.date ? 1 : -1))
  const valeurs = [['', 'Tous'], ...noms] as [string, string][]

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,680px)_minmax(220px,1fr)] lg:items-start lg:gap-8">
      <div className="min-w-0">
        <h1 className="mb-3 text-[26px] font-extrabold leading-tight">Journal</h1>
        {noms.length > 1 && (
          <div className="mb-4 lg:hidden">
            <Pilules etiquette="Filtrer par client" actif={client} onChange={onClient} valeurs={valeurs} />
          </div>
        )}
        {hors && <p className="mb-3 px-1 text-[15px]" style={{ color: 'var(--ink-2)' }}>Pas de connexion : voici ce que j’avais gardé.</p>}
        {parJour.map((g) => (
          <div key={g.date} className="mb-5">
            <h2 className="mb-2 px-1 text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{titreJour(g.date)}</h2>
            <ul className={`${carte} !p-2`}>
              {g.liste.map((e) => {
                const t = TYPES_JOURNAL[e.type] ?? TYPES_JOURNAL.note
                const Icone = t.Icone
                return (
                  <li key={e.cle} className="flex gap-3 border-b px-2 py-3 last:border-b-0" style={{ borderColor: 'var(--g-100)' }}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>
                      <Icone size={20} strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <Pastille nom={e.client_nom || e.client} />
                        <span className="text-[13px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>{t.libelle}{e.heure ? ` · ${e.heure}` : ''}</span>
                      </span>
                      <span className="mt-1.5 block text-[17px] leading-snug [overflow-wrap:anywhere]">{e.texte}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        {charge && (
          <p className="px-1 py-3 text-[16px]" role="status" style={{ color: 'var(--ink-2)' }}>
            <RefreshCw size={16} aria-hidden className="mr-2 inline animate-spin motion-reduce:animate-none" />Je charge…
          </p>
        )}
        {erreur && (
          <div className={carte}>
            <p className="mb-3 text-[17px]">Je n’arrive pas à lire le journal pour l’instant.</p>
            <button type="button" onClick={() => charger(jours)} className={`btn-contour ${reponse}`}>Réessayer</button>
          </div>
        )}
        {!charge && !erreur && entrees.length === 0 && jours > 0 && <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Rien dans le journal pour l’instant.</p>}
        {!charge && !erreur && entrees.length > 0 && visibles.length === 0 && <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>Rien pour ce client dans les jours chargés.</p>}
        {plus && !charge && !hors && !erreur && (
          <button type="button" onClick={() => charger(jours)} className={`${touche} btn-contour btn-sans-fleche !w-full justify-center gap-2 !text-[1rem] min-h-[48px]`} style={{ backgroundColor: 'white' }}>
            <ChevronDown size={18} aria-hidden /> Plus ancien
          </button>
        )}
      </div>

      <aside className="sticky top-4 hidden min-w-0 lg:block" aria-label="Filtres du journal">
        <p className="mb-3 text-[14px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-2)' }}>Client</p>
        <Pilules vertical etiquette="Filtrer par client" actif={client} onChange={onClient} valeurs={valeurs} />
        <p className="mt-6 px-1 text-[14px] leading-snug" style={{ color: 'var(--ink-2)' }}>{entrees.length} lignes chargées{plus ? ', il en reste de plus anciennes' : ''}.</p>
      </aside>
    </div>
  )
}
