'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Microsoft Clarity (cartes de chaleur), chargé SEULEMENT après l'accord du visiteur (24/12).
 *
 * Historique : Clarity avait été retiré le 25/10 (2,2 s de JavaScript sur téléphone, données
 * jamais lues). Il revient parce qu'une lecture est prévue (cartes de chaleur des pages
 * services), avec trois garde-fous :
 *  1. rien ne part sans `localStorage['consentement-cookies'] === 'oui'` (le bandeau cookies) ;
 *  2. après l'accord, le script attend la fin du chargement de la page (`load`) puis un moment
 *     calme du navigateur (requestIdleCallback, sinon un délai) : il ne rivalise jamais avec le
 *     LCP ni avec l'interactivité ;
 *  3. jamais sur /espace/, /audit/ ni /en/audit/ (pages à clé privée ou propres à un prospect).
 * Verrouillé sur le domaine réel : ni les aperçus Vercel ni le local ne polluent les données.
 *
 * Retrait de l'accord : le bandeau (rouvert par le lien « Cookies ») émet `cookies:choix`.
 * Sur « Refuser » après chargement, on efface les cookies de Clarity (`consent`, false), on
 * lui signale le refus (`consentv2`) puis on recharge la page pour que l'enregistrement s'arrête
 * réellement (Clarity continue sinon, sans cookie, en mode limité).
 * Projet Clarity `xu0d6yenai`, partagé avec clim69.fr : filtrer par domaine dans le tableau de bord.
 */
const PROJET_CLARITY = 'xu0d6yenai'
const HOTES = ['123digital.fr', 'www.123digital.fr']
const SANS_MESURE = ['/espace/', '/audit/', '/en/audit/']
const CLE = 'consentement-cookies'
const EVENEMENT = 'cookies:choix'

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] }
type FenetreClarity = Window & { clarity?: Clarity }

function exclu(chemin: string) {
  const c = chemin.endsWith('/') ? chemin : chemin + '/'
  return SANS_MESURE.some((p) => c.startsWith(p))
}

function accepte() {
  try {
    return localStorage.getItem(CLE) === 'oui'
  } catch {
    return false
  }
}

function charger() {
  const w = window as FenetreClarity
  if (w.clarity) return
  const c: Clarity = function (...args: unknown[]) {
    ;(c.q = c.q || []).push(args)
  }
  w.clarity = c
  // Mesure d'audience seulement : le stockage publicitaire reste refusé.
  c('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://www.clarity.ms/tag/' + PROJET_CLARITY
  document.head.appendChild(s)
}

function momentCalme(fn: () => void) {
  const apresLoad = () => {
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => void })
      .requestIdleCallback
    if (ric) ric(fn, { timeout: 6000 })
    else setTimeout(fn, 4000)
  }
  if (document.readyState === 'complete') apresLoad()
  else window.addEventListener('load', apresLoad, { once: true })
}

export function ClarityApresConsentement() {
  const chemin = usePathname()

  useEffect(() => {
    if (!PROJET_CLARITY || !HOTES.includes(location.hostname)) return
    const w = window as FenetreClarity
    const bloque = exclu(chemin || '/')

    // Navigation interne vers une page privée alors que Clarity enregistre déjà : on recharge.
    if (bloque) {
      if (w.clarity && accepte()) location.reload()
      return
    }

    let annule = false
    const lancer = () => {
      if (!annule && accepte()) charger()
    }
    if (accepte()) momentCalme(lancer)

    const surChoix = () => {
      if (accepte()) {
        momentCalme(lancer)
      } else if (w.clarity) {
        w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
        w.clarity('consent', false)
        location.reload()
      }
    }
    window.addEventListener(EVENEMENT, surChoix)
    return () => {
      annule = true
      window.removeEventListener(EVENEMENT, surChoix)
    }
  }, [chemin])

  return null
}
