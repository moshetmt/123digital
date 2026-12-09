/* Service worker de l'Espace 123digital (passe 2, 08/12/2026) : ouvrir l'Espace sans réseau.
   Portée /espace/ seulement (enregistré depuis la page de l'Espace, nulle part ailleurs sur 123digital.fr).

   Ce qu'il garde : la page de l'Espace, ses fichiers statiques (/_next/static/, polices, icônes, images d'études).
   Ce qu'il ne touche jamais : /api/ (les données et les écritures passent par le réseau, puis par le cache localStorage
   et la file d'envoi de la page), le manifest, tout ce qui n'est pas de la même origine.

   Clé d'Espace : la page contient la clé (elle est dans son adresse). Aucune adresse contenant la clé n'est écrite dans le
   cache : la page est rangée sous /espace/__page/<empreinte SHA-256 du chemin>. Une clé ne peut donc jamais recevoir la page
   d'une autre clé, et le nom des entrées ne la révèle pas. Le contenu de la page reste sur le téléphone, comme le cache
   localStorage qui contient déjà les données. Changer VERSION vide tous les caches à l'activation.

   v2 (08/12/2026) : notifications push. Le push affiche toujours une notification (iOS retire la permission sinon). Le corps
   vient du PC fixe ; la clé d'Espace n'y figure jamais. Au toucher, le chemin de l'Espace est relu dans IndexedDB
   (« espace-notif », écrit par la page), jamais dans une adresse ni dans le cache. */

const VERSION = 'v2'
const CACHE_STATIQUE = `espace-statique-${VERSION}`
const CACHE_PAGES = `espace-pages-${VERSION}`
const PAGES_MAX = 4
const STATIQUE_MAX = 250
const ATTENTE_RESEAU_MS = 5000

const A_LA_INSTALLATION = ['/espace/icone-180.png', '/espace/icone-192.png', '/logo/logotype.svg']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_STATIQUE)
      .then((c) => c.addAll(A_LA_INSTALLATION))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith('espace-') && n !== CACHE_STATIQUE && n !== CACHE_PAGES).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

const empreinte = async (texte) => {
  const octets = new TextEncoder().encode(texte)
  const h = await crypto.subtle.digest('SHA-256', octets)
  return Array.from(new Uint8Array(h)).map((b) => b.toString(16).padStart(2, '0')).join('')
}
const clePage = async (chemin) => new Request(`${self.location.origin}/espace/__page/${await empreinte(chemin)}`)

async function elaguer(nom, max) {
  const c = await caches.open(nom)
  const cles = await c.keys()
  for (let i = 0; i < cles.length - max; i++) await c.delete(cles[i])
}

/* Page : le réseau d'abord (toujours la dernière version), le cache si le réseau échoue ou tarde trop. */
async function page(request) {
  const chemin = new URL(request.url).pathname
  const cle = await clePage(chemin)
  const cache = await caches.open(CACHE_PAGES)
  const reseau = fetch(request).then(async (r) => {
    if (r.ok && (r.headers.get('content-type') || '').includes('text/html')) {
      await cache.put(cle, r.clone())
      await elaguer(CACHE_PAGES, PAGES_MAX)
    }
    return r
  })
  reseau.catch(() => {}) // le rejet est traité plus bas ; évite un rejet non géré quand le cache répond avant le réseau
  const delai = new Promise((resolve) => setTimeout(() => resolve(null), ATTENTE_RESEAU_MS))
  try {
    const r = await Promise.race([reseau, delai])
    if (r) return r
    return (await cache.match(cle)) || reseau
  } catch {
    const gardee = await cache.match(cle)
    if (gardee) return gardee
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Espace 123digital</title><body style="font:18px system-ui;padding:32px"><p>Pas de réseau, et cette page n’a pas encore été gardée. Ouvre l’Espace une fois avec du réseau.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  }
}

/* Fichiers statiques : ceux de /_next/static/ portent un hash dans leur nom (cache d'abord) ; les autres, en
   « garde et rafraîchis » (on sert la copie, on la met à jour derrière). */
async function statique(request, immuable) {
  const cache = await caches.open(CACHE_STATIQUE)
  const gardee = await cache.match(request)
  const maj = fetch(request)
    .then(async (r) => {
      if (r.ok && r.type === 'basic') {
        await cache.put(request, r.clone())
        await elaguer(CACHE_STATIQUE, STATIQUE_MAX)
      }
      return r
    })
    .catch(() => null)
  if (gardee) {
    if (!immuable) void maj
    return gardee
  }
  return (await maj) || Response.error()
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  const chemin = url.pathname
  if (chemin.startsWith('/api/') || chemin === '/espace/sw.js' || chemin.endsWith('/manifest')) return
  if (request.mode === 'navigate') {
    if (chemin.startsWith('/espace/')) event.respondWith(page(request))
    return
  }
  if (chemin.startsWith('/_next/static/')) return void event.respondWith(statique(request, true))
  if (chemin.startsWith('/espace/') || chemin.startsWith('/logo/') || chemin.startsWith('/fonts/')) return void event.respondWith(statique(request, false))
})

/* La page demande d'oublier sa copie quand la clé est refusée. */
self.addEventListener('message', (event) => {
  const m = event.data
  if (m && m.type === 'oublier' && typeof m.chemin === 'string' && m.chemin.startsWith('/espace/')) {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE_PAGES)
        await cache.delete(await clePage(m.chemin))
      })(),
    )
  }
})

/* ---------------------------------------------------------------- notifications push */

function lireChemin() {
  return new Promise((resolve) => {
    try {
      const r = indexedDB.open('espace-notif', 1)
      r.onupgradeneeded = () => r.result.createObjectStore('kv')
      r.onerror = () => resolve(null)
      r.onsuccess = () => {
        const db = r.result
        const q = db.transaction('kv', 'readonly').objectStore('kv').get('chemin')
        q.onsuccess = () => { db.close(); resolve(typeof q.result === 'string' ? q.result : null) }
        q.onerror = () => { db.close(); resolve(null) }
      }
    } catch {
      resolve(null)
    }
  })
}

/* Même règle que urlClic (lib/espace-notif.ts) : seul un chemin /espace/<clé> est ouvert, toujours sur À décider. */
const cibleClic = (chemin) =>
  typeof chemin === 'string' && /^\/espace\/[A-Za-z0-9_-]+\/?(#.*)?$/.test(chemin) ? chemin.replace(/#.*$/, '').replace(/\/$/, '') + '#decider' : null

self.addEventListener('push', (event) => {
  let m = {}
  try {
    m = event.data ? event.data.json() : {}
  } catch {}
  const texte = (v, defaut, max) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : defaut)
  event.waitUntil(
    self.registration.showNotification(texte(m.titre, 'Espace 123digital', 60), {
      body: texte(m.corps, 'Une question t’attend.', 140),
      tag: texte(m.tag, 'espace', 80),
      icon: '/espace/icone-192.png',
      lang: 'fr',
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    (async () => {
      const url = cibleClic(await lireChemin())
      if (!url) return
      const fenetres = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      const ouverte = fenetres.find((c) => new URL(c.url).pathname.startsWith('/espace/'))
      if (ouverte) {
        await ouverte.focus().catch(() => {})
        ouverte.postMessage({ type: 'aller', onglet: 'decider' })
        return
      }
      await self.clients.openWindow(url)
    })(),
  )
})
