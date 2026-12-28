'use client'

import { useCallback, useSyncExternalStore } from 'react'

/* Navigation de l'Espace : l'onglet et la fiche ouverte vivent dans le hash de l'adresse
   (#chantiers/p3). Le retour arrière, le rechargement et un lien copié retombent donc au même endroit.
   Le hash reste côté client : la clé, elle, est déjà dans le chemin. */

export type Onglet = 'decider' | 'chantiers' | 'etudes' | 'journal'
export const ONGLETS: Onglet[] = ['decider', 'chantiers', 'etudes', 'journal']

const abonner = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  window.addEventListener('popstate', cb)
  return () => {
    window.removeEventListener('hashchange', cb)
    window.removeEventListener('popstate', cb)
  }
}

export function useRoute() {
  const hash = useSyncExternalStore(abonner, () => window.location.hash, () => '')
  const [premier, ...reste] = hash.replace(/^#\/?/, '').split('/')
  const onglet: Onglet = (ONGLETS as string[]).includes(premier) ? (premier as Onglet) : 'decider'
  let detail: string | null = null
  try {
    detail = reste.length ? decodeURIComponent(reste.join('/')) : null
  } catch {
    detail = null
  }

  const aller = useCallback((vers: Onglet, fiche?: string | null, remplacer = false) => {
    const h = `#${vers}${fiche ? '/' + encodeURIComponent(fiche) : ''}`
    if (h === window.location.hash) return
    const url = window.location.pathname + window.location.search + h
    if (remplacer) window.history.replaceState({ espace: true }, '', url)
    else window.history.pushState({ espace: true }, '', url)
    window.dispatchEvent(new Event('hashchange'))
  }, [])

  /* Retour : l'entrée précédente si c'est nous qui l'avons posée, sinon la liste de l'onglet. */
  const retour = useCallback(() => {
    const h = window.location.hash.split('/')[0] || '#decider'
    const vers = (ONGLETS as string[]).includes(h.slice(1)) ? (h.slice(1) as Onglet) : 'decider'
    if (window.history.state?.espace && window.history.length > 1) window.history.back()
    else aller(vers, null, true)
  }, [aller])

  return { onglet, detail, aller, retour }
}
