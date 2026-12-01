import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Filtre anti-spam des formulaires (/api/contact, /api/rdv). Tout se décide
 * côté serveur : le navigateur ne fait que fournir le jeton et le champ piège.
 *
 * Règle d'or : un vrai lead ne se perd jamais. Un envoi suspect n'est donc
 * jamais jeté, il part en quarantaine (ligne « SPAM PROBABLE » dans le Sheet,
 * aucun mail, aucun événement d'agenda, aucune conversion GA4).
 *
 * Fichier sans dépendance à Next : testé directement par tests/antispam.test.ts.
 */

export const DELAI_MIN_MS = 3000
export const JETON_VALIDE_MS = 24 * 60 * 60 * 1000
export const LIMITE_PAR_IP = 3
export const FENETRE_IP_MS = 10 * 60 * 1000

export const BESOINS_CONNUS = ['visibilite', 'site', 'ads', 'autre'] as const

// ── Jeton horodaté signé ──────────────────────────────────────────────────────

/** Secret de signature : variable dédiée, sinon un secret déjà posé sur Vercel. */
export function secretAntispam(): string {
  return process.env.ANTISPAM_SECRET || process.env.SHEETS_WEBHOOK_SECRET || process.env.RESEND_API_KEY || ''
}

function signer(t: number, secret: string): string {
  return createHmac('sha256', secret).update(`antispam:${t}`).digest('hex').slice(0, 32)
}

export function creerJeton(secret: string, now: number): string {
  return `${now}.${signer(now, secret)}`
}

export type EtatJeton = 'ok' | 'absent' | 'invalide' | 'trop_rapide' | 'expire' | 'non_verifie'

/** Sans secret côté serveur, rien ne peut être vérifié : on n'accuse personne. */
export function verifierJeton(jeton: unknown, secret: string, now: number): EtatJeton {
  if (!secret) return 'non_verifie'
  if (typeof jeton !== 'string' || !jeton) return 'absent'
  const [brut, sig] = jeton.split('.')
  const t = Number(brut)
  if (!Number.isFinite(t) || !sig) return 'invalide'
  const attendu = signer(t, secret)
  const a = Buffer.from(sig)
  const b = Buffer.from(attendu)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return 'invalide'
  const age = now - t
  if (age < 0) return 'invalide'
  if (age < DELAI_MIN_MS) return 'trop_rapide'
  if (age > JETON_VALIDE_MS) return 'expire'
  return 'ok'
}

// ── Limite par IP (mémoire d'une instance : filet léger, pas un pare-feu) ─────

const compteurs = new Map<string, number[]>()

export function depasseLimiteIp(ip: string, now: number): boolean {
  if (!ip) return false
  const recents = (compteurs.get(ip) ?? []).filter((t) => now - t < FENETRE_IP_MS)
  recents.push(now)
  compteurs.set(ip, recents)
  if (compteurs.size > 5000) {
    for (const [cle, ts] of compteurs) if (!ts.some((t) => now - t < FENETRE_IP_MS)) compteurs.delete(cle)
  }
  return recents.length > LIMITE_PAR_IP
}

export function reinitialiserLimites(): void {
  compteurs.clear()
}

export function ipDeLaRequete(req: Request): string {
  const brut = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || ''
  return brut.split(',')[0].trim()
}

// ── Signaux sur le contenu ────────────────────────────────────────────────────

const LIEN = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|xyz|top|info|biz|io|co|shop|online|site|link|click)\b)/gi

// Un vrai prospect d'une agence SEO écrit « SEO », « ranking », « traffic », « réputation » :
// ces mots ne sont pas des signaux. Seul le vocabulaire que seul un démarcheur emploie reste.
const MOTS_DEMARCHAGE =
  /\b(backlinks?|guest ?post|first page|page ?one|crypto|bitcoin|casino|viagra|cialis|forex|escort|porn|link ?building|click here|buy now|free money|whatsapp me|reputaboost)\b/i

// Fragments longs et sans ambiguïté seulement : « rank » attrapait « franck », « boost » et « agency » de vraies entreprises.
const FRAGMENTS_EMAIL = ['backlink', 'reputaboost', 'seoagency', 'seoexpert', 'guestpost', 'linkbuilding', 'crypto', 'casino', 'bitcoin', 'forex']

const EMAILS_JETABLES = [
  'mailinator.com', 'yopmail.com', 'guerrillamail.com', 'tempmail.com', '10minutemail.com',
  'trashmail.com', 'sharklasers.com', 'getnada.com', 'dispostable.com', 'maildrop.cc',
]

/** Indicatifs acceptés sans question (France, voisins, pays où vit la clientèle). */
const INDICATIFS_ACCEPTES = ['33', '32', '41', '352', '377', '212', '213', '216', '972', '1', '44', '34', '39', '49', '351', '31']

export function compterLiens(texte: string): number {
  return (texte.match(LIEN) ?? []).length
}

/** Vrai pour un numéro dont l'indicatif n'est pas dans la liste acceptée. */
export function telEtranger(tel: string): boolean {
  const chiffres = tel.replace(/\D/g, '')
  if (!chiffres) return false
  const international = /^\s*(\+|00)/.test(tel)
  let nu = chiffres
  if (chiffres.startsWith('00')) nu = chiffres.slice(2)
  else if (!international) {
    // National français : 10 chiffres commençant par 0 (ou 9 sans le 0).
    if (chiffres.startsWith('0') && chiffres.length === 10) return false
    // Format international saisi sans le plus : 11 chiffres ou plus.
    if (chiffres.length < 11) return false
  }
  return !INDICATIFS_ACCEPTES.some((i) => nu.startsWith(i))
}

export interface ChampsLead {
  prenom: string
  email: string
  tel: string
  besoin: string
  message?: string
  site?: string
}

export interface Verdict {
  verdict: 'ok' | 'quarantaine'
  raisons: string[]
}

export interface EntreeFiltre {
  champs: ChampsLead
  /** Valeur du champ piège (doit rester vide). */
  hp?: string
  jeton?: unknown
  secret: string
  now: number
  ip?: string
  /** undefined = Turnstile désactivé ; false = échec de la vérification. */
  turnstileOk?: boolean
  /** Le formulaire de rendez-vous n'a pas de champ besoin. */
  sansBesoin?: boolean
}

export function evaluer(entree: EntreeFiltre): Verdict {
  const { champs, hp, jeton, secret, now, ip, turnstileOk, sansBesoin } = entree
  const raisons: string[] = []

  if (hp && hp.trim()) raisons.push('champ piège rempli')

  const etat = verifierJeton(jeton, secret, now)
  if (etat === 'absent') raisons.push('sans jeton')
  else if (etat === 'invalide') raisons.push('jeton falsifié')
  else if (etat === 'trop_rapide') raisons.push('envoi en moins de 3 s')
  else if (etat === 'expire') raisons.push('jeton de plus de 24 h')

  if (turnstileOk === false) raisons.push('Turnstile refusé')

  const { prenom, email, tel, besoin } = champs
  const message = champs.message ?? ''
  const site = champs.site ?? ''

  if (/\d/.test(prenom) || !/^[\p{Script=Latin}\p{M}\s'’.\-]*$/u.test(prenom) || prenom.length > 40) {
    raisons.push('prénom invalide (chiffres, alphabet non latin ou trop long)')
  }
  if (compterLiens(prenom) > 0) raisons.push('lien dans le prénom')
  // Le champ « site » est fait pour recevoir une adresse : seuls les liens du message comptent.
  const sansLeSite = site ? message.split(site.replace(/^https?:\/\//i, '').replace(/^www\./i, '')).join('') : message
  if (compterLiens(sansLeSite) >= 2) raisons.push('plusieurs liens')
  if (MOTS_DEMARCHAGE.test(`${prenom} ${message} ${site}`)) raisons.push('vocabulaire de démarchage')

  const emailMin = email.toLowerCase()
  if (emailMin) {
    const [local, domaine = ''] = emailMin.split('@')
    if (FRAGMENTS_EMAIL.some((f) => local.includes(f))) raisons.push('adresse e-mail de démarchage')
    if (EMAILS_JETABLES.includes(domaine)) raisons.push('adresse e-mail jetable')
  }

  if (tel && telEtranger(tel)) raisons.push('téléphone hors pays habituels')

  if (!sansBesoin && besoin && !(BESOINS_CONNUS as readonly string[]).includes(besoin)) {
    raisons.push('besoin hors liste')
  }

  if (ip && depasseLimiteIp(ip, now)) raisons.push('trop d’envois depuis la même IP')

  return { verdict: raisons.length ? 'quarantaine' : 'ok', raisons }
}

/** Libellé écrit dans la colonne « Besoin » du Sheet pour une quarantaine. */
export function libelleQuarantaine(raisons: string[]): string {
  return `SPAM PROBABLE : ${raisons.join(', ')}`
}

// ── Cloudflare Turnstile (désactivé tant que TURNSTILE_SECRET_KEY est absente) ─

export function turnstileActif(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY)
}

/** undefined si Turnstile est désactivé. Une panne de Cloudflare ne bloque pas : mieux vaut un spam qu'un lead perdu. */
export async function verifierTurnstile(reponse: unknown, ip: string): Promise<boolean | undefined> {
  const cle = process.env.TURNSTILE_SECRET_KEY
  if (!cle) return undefined
  if (typeof reponse !== 'string' || !reponse) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: cle, response: reponse, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(5000),
    })
    const data = (await res.json()) as { success?: boolean }
    return Boolean(data.success)
  } catch {
    return undefined
  }
}
