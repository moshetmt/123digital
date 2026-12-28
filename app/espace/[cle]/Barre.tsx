'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { BookOpen, ClipboardList, Hammer, Inbox, MessageCirclePlus, RefreshCw, Search, Undo2, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { touche } from './commun'
import type { Onglet } from './navigation'

/* Barre d'onglets : en bas de l'écran au téléphone (zone sûre iOS comprise), colonne à gauche à partir de 1024 px. */

const DEF: { cle: Onglet; libelle: string; Icone: LucideIcon }[] = [
  { cle: 'decider', libelle: 'À décider', Icone: Inbox },
  { cle: 'chantiers', libelle: 'Chantiers', Icone: Hammer },
  { cle: 'etudes', libelle: 'Études', Icone: ClipboardList },
  { cle: 'journal', libelle: 'Journal', Icone: BookOpen },
]

export type Compteurs = Partial<Record<Onglet, { n: number; alerte?: boolean }>>

export function BarreOnglets({
  onglet, onChoisir, compteurs, demo, onMessage, brouillon,
}: { onglet: Onglet; onChoisir: (o: Onglet) => void; compteurs: Compteurs; demo: boolean; onMessage: () => void; brouillon: boolean }) {
  return (
    <nav
      aria-label="Rubriques de l’Espace"
      className="fixed inset-x-0 bottom-0 z-40 bg-white lg:sticky lg:top-0 lg:z-auto lg:flex lg:h-dvh lg:w-[232px] lg:flex-col lg:border-r lg:py-6"
      style={{ boxShadow: '0 -6px 24px oklch(0.30 0.06 155 / 10%)', paddingBottom: 'env(safe-area-inset-bottom)', borderColor: 'var(--g-200)' }}
    >
      <div className="hidden px-6 pb-8 lg:block">
        <Image src="/logo/logotype.svg" alt="123digital" width={168} height={34} unoptimized style={{ height: 34, width: 'auto' }} priority />
        <p className="mt-2 text-[14px] font-bold" style={{ color: 'var(--ink-2)' }}>{demo ? 'Démonstration' : 'Espace'}</p>
      </div>
      <ul className="mx-auto flex max-w-[640px] px-2 lg:max-w-none lg:flex-col lg:gap-1 lg:px-3">
        {DEF.map(({ cle, libelle, Icone }) => {
          const actif = onglet === cle
          const c = compteurs[cle]
          return (
            <li key={cle} className="flex-1 lg:flex-none">
              <button
                type="button"
                onClick={() => onChoisir(cle)}
                aria-current={actif ? 'page' : undefined}
                className={`${touche} relative flex min-h-[60px] w-full flex-col items-center justify-center gap-1 rounded-[20px] px-1 py-2 lg:min-h-[52px] lg:flex-row lg:justify-start lg:gap-3 lg:rounded-full lg:px-5`}
                style={actif ? { color: 'var(--brand)', backgroundColor: 'var(--g-100)' } : { color: 'var(--ink-2)' }}
              >
                <span className="relative">
                  <Icone size={24} strokeWidth={actif ? 2.25 : 1.75} aria-hidden />
                  {!!c?.n && (
                    <span
                      className="absolute -right-3 -top-2 flex h-[20px] min-w-[20px] items-center justify-center rounded-full px-1.5 text-[12px] font-extrabold leading-none lg:hidden"
                      style={{ backgroundColor: c.alerte ? '#9A5B00' : 'var(--brand)', color: 'white' }}
                    >
                      {c.n}
                    </span>
                  )}
                </span>
                <span className="text-[13px] font-bold leading-none lg:text-[16px]">{libelle}</span>
                {!!c?.n && (
                  <span
                    className="ml-auto hidden min-w-[26px] items-center justify-center rounded-full px-2 py-0.5 text-[14px] font-extrabold lg:flex"
                    style={{ backgroundColor: c.alerte ? '#9A5B00' : 'var(--brand)', color: 'white' }}
                  >
                    {c.n}
                  </span>
                )}
              </button>
            </li>
          )
        })}
        <li className="flex-1 lg:hidden">
          <button
            type="button"
            onClick={onMessage}
            aria-label={brouillon ? 'Dire un truc à Claude (un brouillon est gardé)' : 'Dire un truc à Claude'}
            className={`${touche} relative flex min-h-[60px] w-full flex-col items-center justify-center gap-1 rounded-[20px] px-1 py-2`}
            style={{ color: 'var(--ink)' }}
          >
            <span className="relative -my-[2px] flex h-[28px] w-[28px] items-center justify-center rounded-full" style={{ backgroundColor: 'var(--brand)', color: 'var(--on-brand)' }}>
              <MessageCirclePlus size={18} aria-hidden />
              {brouillon && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white" style={{ backgroundColor: '#9A5B00' }} aria-hidden />}
            </span>
            <span className="text-[13px] font-bold leading-none">Dire</span>
          </button>
        </li>
      </ul>
      <div className="mt-auto hidden px-3 lg:block">
        <button
          type="button"
          onClick={onMessage}
          aria-label={brouillon ? 'Dire un truc à Claude (un brouillon est gardé)' : 'Dire un truc à Claude'}
          className="btn-plein btn-sans-fleche relative !w-full !whitespace-normal justify-center !text-[1rem] min-h-[52px] gap-2 !px-4"
        >
          <MessageCirclePlus size={22} aria-hidden /> Dire un truc à Claude
          {brouillon && <span className="absolute right-3 top-3 h-3 w-3 rounded-full border-2 border-white" style={{ backgroundColor: '#9A5B00' }} aria-hidden />}
        </button>
      </div>
    </nav>
  )
}

/* Bandeau au-dessus de la barre : « Annuler » pendant 6 secondes, sinon le petit message (Envoi…, Noté…). */
export function Bandeau({ texte, onAnnuler, duree }: { texte: string; onAnnuler?: () => void; duree: number }) {
  if (!texte) return null
  return (
    <div
      role="status"
      className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-4 z-[60] flex max-w-[calc(100vw-104px)] flex-col overflow-hidden rounded-[28px] text-white lg:bottom-8 lg:left-[260px] lg:max-w-[460px]"
      style={{ backgroundColor: 'var(--g-950)' }}
    >
      <style>{'@keyframes espace-decompte{from{transform:scaleX(1)}to{transform:scaleX(0)}}'}</style>
      <div className="flex min-h-[60px] items-center gap-2 pl-5 pr-2">
        <p className="min-w-0 flex-1 text-[16px] font-bold leading-snug">{texte}</p>
        {onAnnuler && (
          <button
            type="button"
            onClick={onAnnuler}
            className={`${touche} flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-[16px] font-extrabold`}
            style={{ backgroundColor: 'white', color: 'var(--g-950)' }}
          >
            <Undo2 size={18} aria-hidden /> Annuler
          </button>
        )}
      </div>
      {onAnnuler && (
        <span className="block h-1 origin-left motion-reduce:hidden" style={{ backgroundColor: 'var(--g-300)', animation: `espace-decompte ${duree}ms linear forwards` }} aria-hidden />
      )}
    </div>
  )
}

/* Haut de page : logo, recherche (loupe au téléphone, champ ouvert sur ordinateur), actualiser. */
export function EnTete({
  recherche, onRecherche, champOuvert, onChamp, onActualiser, charge, lent, demo,
}: {
  recherche: string; onRecherche: (t: string) => void; champOuvert: boolean; onChamp: (o: boolean) => void
  onActualiser: () => void; charge: boolean; lent?: boolean; demo: boolean
}) {
  const champ = useRef<HTMLInputElement>(null)
  return (
    <header className="relative bg-white lg:bg-transparent" style={{ paddingTop: 'env(safe-area-inset-top)', boxShadow: undefined }}>
      <div className="mx-auto flex h-[68px] max-w-[640px] items-center gap-2 px-4 lg:mx-0 lg:max-w-none lg:px-8">
        {!champOuvert && (
          <Image src="/logo/logotype.svg" alt="123digital" width={210} height={43} unoptimized className="lg:hidden" style={{ height: 36, width: 'auto' }} priority />
        )}
        <div className={`${champOuvert ? 'flex' : 'hidden'} min-w-0 flex-1 items-center gap-2 lg:flex lg:max-w-[560px]`}>
          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">Chercher dans l’Espace</span>
            <Search size={20} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--ink-2)' }} />
            <input
              ref={champ}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={recherche}
              onChange={(e) => onRecherche(e.target.value)}
              placeholder="Chercher dans l’Espace"
              className="h-[48px] w-full rounded-full border bg-white pl-11 pr-12 text-[16px]"
              style={{ borderColor: 'var(--g-300)', color: 'var(--ink)' }}
            />
            {recherche && (
              <button type="button" onClick={() => onRecherche('')} aria-label="Effacer la recherche" className="absolute right-1 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full">
                <X size={18} aria-hidden />
              </button>
            )}
          </label>
          {champOuvert && (
            <button type="button" onClick={() => { onRecherche(''); onChamp(false) }} className={`${touche} min-h-[44px] shrink-0 px-2 text-[16px] font-bold lg:hidden`} style={{ color: 'var(--brand-strong)' }}>
              Fermer
            </button>
          )}
        </div>
        {!champOuvert && (
          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <button
              type="button"
              onClick={() => { onChamp(true); window.setTimeout(() => champ.current?.focus(), 30) }}
              aria-label="Chercher"
              className={`${touche} flex h-[48px] w-[48px] items-center justify-center rounded-full lg:hidden`}
              style={{ color: 'var(--ink)' }}
            >
              <Search size={24} aria-hidden />
            </button>
            <button
              type="button"
              onClick={onActualiser}
              disabled={charge}
              aria-label={charge ? 'Je charge' : 'Actualiser'}
              className={`${touche} flex h-[48px] items-center justify-center gap-2 rounded-full px-3 text-[15px] font-bold disabled:opacity-60`}
              style={{ color: 'var(--ink)' }}
            >
              <RefreshCw size={22} aria-hidden className={charge ? 'animate-spin motion-reduce:animate-none' : ''} />
              <span className="hidden lg:inline">{charge ? 'Je charge…' : 'Actualiser'}</span>
            </button>
          </div>
        )}
      </div>
      {demo && <p className="mx-auto mb-2 max-w-[640px] px-4 text-center text-[13px] font-bold lg:mx-0 lg:max-w-none lg:px-8 lg:text-left" style={{ color: 'var(--ink-2)' }}>Démonstration, données fictives</p>}
      {charge && lent && (
        <p className="absolute inset-x-0 top-full z-30 bg-white px-4 py-1 text-center text-[13px]" style={{ color: 'var(--ink-2)' }} role="status">
          Google met du temps à répondre, j’attends encore.
        </p>
      )}
    </header>
  )
}
