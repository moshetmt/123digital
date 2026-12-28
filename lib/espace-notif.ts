/* Notification iPhone de l'Espace (08/12/2026) : logique pure de l'abonnement Web Push.
   La clé publique d'envoi est publique par conception (elle sert à ouvrir l'abonnement) ; la clé privée vit sur le PC fixe
   et dans aucun dépôt. */

export const CLE_VAPID_PUBLIQUE = 'BNgGLTYifwflBeXckz9Sh95yERIMtmHcGLkP3iKt2OVaxCM1TOzS5eXoY0ngB1x-_FQVZFb8YIp7L0MZH6QnEPg'

/* Les seuls services de push que l'on accepte : celui d'Apple (iPhone), de Google (Chrome, Android), de Mozilla, de Windows.
   Le PC fixe poste vers l'adresse reçue : sans cette liste, l'action d'abonnement ouvrirait un envoi vers n'importe quel serveur. */
const SERVICES_PUSH = ['push.apple.com', 'fcm.googleapis.com', 'push.services.mozilla.com', 'notify.windows.com']
const B64URL = /^[A-Za-z0-9_-]{4,200}$/

export function endpointAutorise(endpoint: unknown): boolean {
  if (typeof endpoint !== 'string' || endpoint.length > 2000) return false
  let u: URL
  try {
    u = new URL(endpoint)
  } catch {
    return false
  }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return false
  return SERVICES_PUSH.some((s) => u.hostname === s || u.hostname.endsWith('.' + s))
}

export type Abonnement = { endpoint: string; keys: { p256dh: string; auth: string } }

export function abonnementValide(x: unknown): x is Abonnement {
  if (!x || typeof x !== 'object') return false
  const { endpoint, keys } = x as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } }
  if (!endpointAutorise(endpoint)) return false
  const p = keys?.p256dh
  const a = keys?.auth
  return typeof p === 'string' && typeof a === 'string' && B64URL.test(p) && B64URL.test(a)
}

/* applicationServerKey attend des octets, pas du texte base64url. */
export function cleVapidVersOctets(b64: string): Uint8Array<ArrayBuffer> {
  const rempli = (b64 + '='.repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/')
  const brut = atob(rempli)
  const octets = new Uint8Array(new ArrayBuffer(brut.length))
  for (let i = 0; i < brut.length; i++) octets[i] = brut.charCodeAt(i)
  return octets
}

export type EtatNotif = 'indisponible' | 'ajouter-ecran' | 'a-activer' | 'active' | 'refusee'
export type EnvNotif = {
  sw: boolean
  push: boolean
  notification: boolean
  ios: boolean
  standalone: boolean
  permission: 'default' | 'granted' | 'denied'
  abonne: boolean
}

/* Ce que l'écran propose. Sur iPhone, hors écran d'accueil, Safari n'offre pas le push du tout : on le dit avant tout. */
export function etatNotif(e: EnvNotif): EtatNotif {
  if (e.ios && !e.standalone) return 'ajouter-ecran'
  if (!e.sw || !e.push || !e.notification) return 'indisponible'
  if (e.permission === 'denied') return 'refusee'
  if (e.permission === 'granted' && e.abonne) return 'active'
  return 'a-activer'
}

/* Adresse ouverte au toucher de la notification : l'Espace, onglet À décider. Seul un chemin /espace/ est accepté. */
export function urlClic(chemin: unknown): string | null {
  if (typeof chemin !== 'string' || !/^\/espace\/[A-Za-z0-9_-]+\/?(#.*)?$/.test(chemin)) return null
  return chemin.replace(/#.*$/, '').replace(/\/$/, '') + '#decider'
}
