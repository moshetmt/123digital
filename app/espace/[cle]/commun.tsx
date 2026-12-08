'use client'

import { ArrowLeft, CircleAlert, GitBranch, Hammer, ListChecks, Hourglass, Moon, Newspaper, PackageX, Sparkles, Telescope, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Chantier, Decision, Donnees, Idee } from '@/lib/espace'

export const CACHE = 'espace-123digital'
export const BROUILLON = 'espace-123digital-brouillon'

export const carte = 'rounded-[var(--radius)] bg-white p-5 shadow-[var(--ombre-carte)]'
export const choix = 'btn-sans-fleche justify-center !text-[1rem] min-h-[48px] !px-5'
export const action = '!text-[1rem] min-h-[48px] !px-6'
export const reponse = 'btn-sans-fleche !w-full !whitespace-normal !justify-center !text-[1.05rem] min-h-[52px] !px-5 text-center'

export function dateCourte(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || '')
  if (!m) return ''
  return `${m[3]}/${m[2]}${m[4] ? ` à ${m[4]} h ${m[5]}` : ''}`
}
/* Date et heure de Paris au format du script Google (yyyy-MM-ddTHH:mm). */
export function parisIso(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(d).map((x) => [x.type, x.value]),
  )
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`
}
/* Répondu, sauf « Plus tard » daté d'un autre jour de Paris : la carte revient le lendemain (décisions et chantiers). */
export function aRepondu(x: { reponse?: string; reponduLe?: string; repondu_le?: string }) {
  if (!x.reponse) return false
  if (x.reponse !== 'plus-tard') return true
  const quand = (x.reponduLe || x.repondu_le || '').slice(0, 10)
  return !quand || quand === parisIso(new Date()).slice(0, 10)
}
export const euros = (n: number) => n.toLocaleString('fr-FR') + ' €'
export const QUAND: Record<string, string> = { semaine: 'Cette semaine', mois: 'Ce mois-ci', 'plus-tard': 'Plus tard' }
export const nettoyer = (t: string) => t.replace(/\*\*|`/g, '').trim()

/* Les agents et veilles (09/11) : une décision leur appartient quand sa « Source : » les nomme, une idée
   quand la colonne « veille » du journal des trouvailles les nomme. Le pilote budget a sa place dans Robots. */
export const AGENTS: { cle: string; nom: string; Icone: LucideIcon; source: RegExp }[] = [
  { cle: 'veille-metiers', nom: 'Veille métiers', Icone: Newspaper, source: /veille-metiers/i },
  { cle: 'veille-ia', nom: 'Veille IA', Icone: Sparkles, source: /veille-ia/i },
  { cle: 'github-quotidien', nom: 'GitHub', Icone: GitBranch, source: /github/i },
  { cle: 'concurrents', nom: 'Concurrents', Icone: Telescope, source: /concurren/i },
  { cle: 'ruptures', nom: 'Ruptures', Icone: PackageX, source: /rupture/i },
  { cle: 'bras-droit', nom: 'Bras droit', Icone: ListChecks, source: /bras[- ]droit/i },
]
export const estPilote = (x: Decision) => /^pilote-/.test(x.id) || /\/pilote\//.test(x.source)
/* Une décision GRAVE reste toujours dans « J'ai besoin de toi », quelle que soit sa source. */
export const agentDecision = (x: Decision) => (estPilote(x) || x.gravite === 'grave' ? null : (AGENTS.find((a) => a.source.test(x.source))?.cle ?? null))
export const agentIdee = (i: Idee) => AGENTS.find((a) => a.cle === i.veille)?.cle ?? AGENTS.find((a) => a.source.test(i.source))?.cle ?? null
export const ETAT_ROBOT: Record<string, { libelle: string; couleur: string }> = {
  vert: { libelle: 'Dans les clous', couleur: 'var(--brand)' },
  orange: { libelle: 'À surveiller', couleur: '#9A5B00' },
  rouge: { libelle: 'Au-dessus du budget', couleur: 'var(--alerte)' },
}
export const nombre = (t: string) => parseFloat((t || '').replace(',', '.')) || 0
export const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`
export type Carte =
  | { type: 'decision'; id: string; dec: Decision }
  | { type: 'chantier'; id: string; ch: Chantier }
export type Autre = 'idees' | 'opportunites' | 'chantiers' | 'repondu'
export type Reponse = Donnees & { ok: boolean; error?: string; enFile?: boolean }
/* Enveloppe d'une carte-question : se replie (hauteur, opacité) quand on y répond. */
export function Anime({ id, sort, children }: { id?: string; sort: boolean; children: React.ReactNode }) {
  return (
    <div
      id={id}
      className={`grid scroll-mt-4 transition-[grid-template-rows,opacity,transform] duration-[250ms] ease-out motion-reduce:transition-none ${sort ? 'pointer-events-none grid-rows-[0fr] scale-95 opacity-0' : 'grid-rows-[1fr] opacity-100'}`}
    >
      <div className="-mx-3 -mb-6 -mt-2 min-h-0 overflow-hidden px-3 pb-6 pt-2">{children}</div>
    </div>
  )
}
export const reperage = (marque?: boolean) => ({ outline: `3px solid ${marque ? 'var(--brand)' : 'transparent'}`, transition: 'outline-color 200ms ease-out' })

/* Image d'une question : chemin relatif à /espace/etudes/ ou adresse https. */
export const srcImage = (chemin: string) => (/^https?:\/\//.test(chemin) ? chemin : `/espace/etudes/${chemin.replace(/^\/+/, '')}`)
/* Choix exclusifs en pilules, sur une ligne qui glisse si elle déborde (jamais de liste déroulante). */
export function Onglets<T extends string>({ valeurs, actif, onChange }: { valeurs: [T, string][]; actif: T; onChange: (v: T) => void }) {
  return (
    <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {valeurs.map(([v, libelle]) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={actif === v}
          className={`${actif === v ? 'btn-plein' : 'btn-contour'} ${choix} shrink-0`}
          style={actif === v ? undefined : { backgroundColor: 'white' }}
        >
          {libelle}
        </button>
      ))}
    </div>
  )
}

export function Vide({ texte }: { texte: string }) {
  return <p className={`${carte} text-[17px]`} style={{ color: 'var(--ink-2)' }}>{texte}</p>
}

export function Titre({ icone, texte }: { icone: React.ReactNode; texte: string }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-[22px] font-extrabold">
      {icone} {texte}
    </h2>
  )
}
export const ETATS_PILOTAGE: { cle: string; libelle: string; Icone: LucideIcon; couleur: string }[] = [
  { cle: 'attend-go', libelle: 'Attend ton go', Icone: Hammer, couleur: '#9A5B00' },
  { cle: 'bloque', libelle: 'Bloqué', Icone: CircleAlert, couleur: 'var(--alerte)' },
  { cle: 'attend-autre', libelle: 'Attend quelqu’un', Icone: Hourglass, couleur: 'var(--ink)' },
  { cle: 'avance', libelle: 'Avance', Icone: TrendingUp, couleur: 'var(--brand)' },
  { cle: 'dort', libelle: 'Dort', Icone: Moon, couleur: 'var(--ink-2)' },
]
export const QUI: Record<string, string> = { moshe: 'Toi', claude: 'Claude', partenaire: 'Partenaire', client: 'Le client', personne: 'Personne' }
export const ARGENT: Record<string, string> = { 'à facturer': 'À facturer', facturé: 'Facturé', interne: 'Interne', inconnu: 'Pas chiffré' }
export const PLIE = 5
export const touche = 'transition-transform active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100'

export function joursDepuis(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '')
  const t = /^(\d{4})-(\d{2})-(\d{2})/.exec(parisIso(new Date()))
  if (!m || !t) return null
  return Math.round((Date.UTC(+t[1], +t[2] - 1, +t[3]) - Date.UTC(+m[1], +m[2] - 1, +m[3])) / 86_400_000)
}
export function ilYa(iso: string) {
  const n = joursDepuis(iso)
  return n === null ? '' : n <= 0 ? 'aujourd’hui' : n === 1 ? 'hier' : `il y a ${n} j`
}

/* Âge du tableau en minutes, d'après « genere » (heure de Paris, sans fuseau). */
export function minutesDepuis(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || '')
  const t = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(parisIso(new Date()))
  if (!m || !t) return null
  const v = (x: RegExpExecArray) => Date.UTC(+x[1], +x[2] - 1, +x[3], +x[4], +x[5])
  return Math.max(0, Math.round((v(t) - v(m)) / 60_000))
}
export function fraicheur(n: number) {
  return n < 1 ? 'à l’instant' : n < 60 ? `il y a ${n} min` : n < 1440 ? `il y a ${Math.floor(n / 60)} h` : `il y a ${Math.floor(n / 1440)} j`
}

export function Pastille({ nom }: { nom: string }) {
  return (
    <span className="inline-block max-w-full truncate rounded-full px-3 py-1 text-[14px] font-bold leading-none" style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>
      {nom}
    </span>
  )
}
export function Champ({ libelle, ...props }: { libelle: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-[15px] font-bold">{libelle}</span>
      <input
        {...props}
        className="w-full rounded-[var(--radius-ctrl)] border bg-white px-4 py-3 text-[17px]"
        style={{ borderColor: 'var(--g-500)', color: 'var(--ink)' }}
      />
    </label>
  )
}
export function Panne({ etat }: { etat: string }) {
  const textes: Record<string, string> = {
    cle: 'Ce lien n’ouvre plus l’Espace. Demande le nouveau lien à Claude.',
    branchement: 'La feuille n’est pas encore branchée. Il reste à autoriser le script Google une fois.',
    reseau: 'Pas de réseau ou Google ne répond pas. Ce qui est affiché peut dater : touche Actualiser.',
  }
  return (
    <p className="flex items-start gap-2 text-[16px]" role="alert">
      <CircleAlert size={20} className="mt-0.5 shrink-0" style={{ color: 'var(--alerte)' }} aria-hidden />
      {textes[etat] ?? textes.reseau}
    </p>
  )
}

/* ---------------------------------------------------------------- refonte du 08/12 : briques communes */

/* Sans accents ni majuscules, pour la recherche. */
export const normaliser = (t: string) => (t || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/* Pilules de filtre : une ligne qui glisse si elle déborde, cibles de 44 px. */
export function Pilules<T extends string>({
  valeurs, actif, onChange, etiquette, vertical,
}: { valeurs: [T, string][]; actif: T; onChange: (v: T) => void; etiquette: string; vertical?: boolean }) {
  return (
    <div
      role="group"
      aria-label={etiquette}
      className={vertical ? 'flex flex-col gap-1.5' : '-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden'}
    >
      {valeurs.map(([v, libelle]) => {
        const on = actif === v
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            aria-pressed={on}
            className={`${touche} flex min-h-[44px] shrink-0 items-center rounded-full px-4 text-left text-[15px] font-bold ${vertical ? 'w-full' : ''}`}
            style={on ? { backgroundColor: 'var(--g-950)', color: 'white' } : { backgroundColor: 'white', color: 'var(--ink-2)' }}
          >
            {libelle}
          </button>
        )
      })}
    </div>
  )
}

/* Haut d'une fiche plein écran : « Retour » toujours visible (une appli d'écran d'accueil n'a pas de bouton retour). */
export function EnTeteFiche({ onRetour, children }: { onRetour: () => void; children?: React.ReactNode }) {
  return (
    <div className="sticky top-0 z-10 -mx-4 mb-4 flex min-h-[64px] items-center gap-3 px-4 lg:hidden" style={{ backgroundColor: 'var(--surface-3)', paddingTop: 'env(safe-area-inset-top)' }}>
      <button
        type="button"
        onClick={onRetour}
        className={`${touche} flex min-h-[48px] items-center gap-2 rounded-full bg-white pl-3 pr-5 text-[16px] font-bold shadow-[var(--ombre-carte)]`}
      >
        <ArrowLeft size={20} aria-hidden /> Retour
      </button>
      {children}
    </div>
  )
}

/* Rond coloré d'un état de chantier, pour repérer sans lire. */
export function PuceEtat({ etat, taille = 40 }: { etat: string; taille?: number }) {
  const e = ETATS_PILOTAGE.find((x) => x.cle === etat) ?? ETATS_PILOTAGE[3]
  const Icone = e.Icone
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full" style={{ width: taille, height: taille, backgroundColor: 'var(--g-100)', color: e.couleur }} aria-hidden>
      <Icone size={Math.round(taille * 0.5)} strokeWidth={1.75} />
    </span>
  )
}

/* Jour d'une date ISO, « Hier », « il y a 3 j » : repris de ilYa, avec majuscule. */
export const quandCourt = (iso: string) => ilYa(iso).replace(/^./, (c) => c.toUpperCase())
