/* Espace 123digital : logique pure (sans écran, sans réseau), testée dans tests/espace.test.ts.
   Passe 2 du 08/12/2026 : échéances, « depuis ta dernière visite », file d'envoi hors ligne. */
import type { Donnees } from './espace'

/* ---------------------------------------------------------------- échéances */

/* Jour de Paris au format AAAA-MM-JJ (« aujourd'hui » d'une date donnée). */
export function jourParis(d: Date = new Date()): string {
  return d.toLocaleString('sv-SE', { timeZone: 'Europe/Paris' }).slice(0, 10)
}
const ISO_JOUR = /^(\d{4})-(\d{2})-(\d{2})/
const utc = (iso: string) => {
  const m = ISO_JOUR.exec(iso || '')
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null
}

export type Echeance = { jours: number; libelle: string; retard: boolean; aujourdhui: boolean; proche: boolean }
/* jours > 0 : dans N jours ; 0 : aujourd'hui ; < 0 : en retard de N jours. Date absente ou illisible : null. */
export function lireEcheance(echeance: string | undefined | null, aujourdhui: string = jourParis()): Echeance | null {
  const e = utc(echeance ?? '')
  const t = utc(aujourdhui)
  if (e === null || t === null) return null
  const jours = Math.round((e - t) / 86_400_000)
  const libelle =
    jours === 0 ? 'aujourd’hui' : jours === 1 ? 'demain' : jours > 1 ? `dans ${jours} j` : jours === -1 ? 'en retard de 1 j' : `en retard de ${-jours} j`
  return { jours, libelle, retard: jours < 0, aujourdhui: jours === 0, proche: jours >= 0 && jours <= 3 }
}

/* Ordre « Par échéance » : retards d'abord (le plus ancien en tête), puis dates proches, puis sans date.
   Égalité : l'ordre d'arrivée est gardé (tri stable). */
export function trierParEcheance<T extends { echeance?: string }>(liste: T[], aujourdhui: string = jourParis()): T[] {
  const rang = (c: T) => {
    const e = lireEcheance(c.echeance, aujourdhui)
    return e ? e.jours : Number.POSITIVE_INFINITY
  }
  return liste
    .map((c, i) => ({ c, i, r: rang(c) }))
    .sort((a, b) => (a.r === b.r ? a.i - b.i : a.r < b.r ? -1 : 1))
    .map((x) => x.c)
}
export function compterRetards<T extends { echeance?: string }>(liste: T[], aujourdhui: string = jourParis()): number {
  return liste.filter((c) => lireEcheance(c.echeance, aujourdhui)?.retard).length
}

/* ---------------------------------------------------------------- depuis ta dernière visite */

/* Empreinte légère de ce que Moshé a vu : des identifiants, jamais de texte. */
export type Empreinte = {
  connues: string[] // toutes les questions vues
  ouvertes: string[] // questions sans réponse au moment du « Vu »
  etudes: string[]
  chantiers: Record<string, string> // id -> état
}
export type Changement = { type: 'question' | 'etude' | 'chantier' | 'reponse'; id: string; texte: string }

export function empreinteDe(d: Donnees): Empreinte {
  const chantiers: Record<string, string> = {}
  for (const c of d.pilotage?.chantiers ?? []) chantiers[c.id] = c.etat
  for (const c of d.chantiers) chantiers['s-' + c.id] = c.etat
  return {
    connues: d.decisions.map((x) => x.id),
    ouvertes: d.decisions.filter((x) => !x.reponse).map((x) => x.id),
    etudes: (d.etudes ?? []).map((e) => e.id),
    chantiers,
  }
}

const ETATS: Record<string, string> = {
  'attend-go': 'attend ton go', bloque: 'est bloqué', 'attend-autre': 'attend quelqu’un', avance: 'avance', dort: 'dort',
}
const court = (t: string, n = 90) => (t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t)

/* Ce qui a changé entre l'empreinte gardée et les données reçues. « exclure » : réponses données depuis ce téléphone
   (Moshé n'a pas besoin qu'on lui dise qu'il a répondu). Rien à dire = liste vide. */
export function changements(avant: Empreinte | null, d: Donnees, exclure: string[] = []): Changement[] {
  if (!avant) return []
  const out: Changement[] = []
  const connues = new Set(avant.connues)
  const ouvertesAvant = new Set(avant.ouvertes)
  for (const x of d.decisions) {
    if (!connues.has(x.id) && !x.reponse) out.push({ type: 'question', id: x.id, texte: `Nouvelle question : ${court(x.question)}` })
    else if (ouvertesAvant.has(x.id) && x.reponse && x.reponse !== 'plus-tard' && !exclure.includes(x.id))
      out.push({ type: 'reponse', id: x.id, texte: `Réponse appliquée : ${court(x.question)}` })
  }
  const etudes = new Set(avant.etudes)
  for (const e of d.etudes ?? []) if (!etudes.has(e.id)) out.push({ type: 'etude', id: e.id, texte: `Nouvelle étude : ${court(e.titre)}` })
  const apres = empreinteDe(d).chantiers
  const titres = new Map<string, string>([
    ...(d.pilotage?.chantiers ?? []).map((c): [string, string] => [c.id, c.titre]),
    ...d.chantiers.map((c): [string, string] => ['s-' + c.id, c.titre]),
  ])
  for (const [id, etat] of Object.entries(apres)) {
    const t = court(titres.get(id) ?? id, 70)
    if (!(id in avant.chantiers)) out.push({ type: 'chantier', id, texte: `Nouveau chantier : ${t}` })
    else if (avant.chantiers[id] !== etat) out.push({ type: 'chantier', id, texte: `${t} ${ETATS[etat] ?? 'a changé'}` })
  }
  return out
}

/* ---------------------------------------------------------------- file d'envoi hors ligne */

export type EnvoiEnFile = { id: string; corps: Record<string, unknown>; ajoute: string }
const idEnvoi = () => 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

/* Une écriture se met en file seulement si elle peut être rejouée sans dégât. Les lectures ne s'y mettent jamais. */
const REJOUABLES = ['repondre', 'idee', 'opp_statut', 'chantier', 'message']
const ECRITURES = [...REJOUABLES, 'opp_ajout', 'nuit_ajout']
export const estEcriture = (action: string) => ECRITURES.includes(action)
export function peutEtreMiseEnFile(action: string, horsLigne: boolean, erreurReseau: boolean): boolean {
  if (!ECRITURES.includes(action)) return false
  if (horsLigne) return true
  return erreurReseau && REJOUABLES.includes(action)
}
export function ajouterALaFile(file: EnvoiEnFile[], corps: Record<string, unknown>, maintenant = new Date().toISOString()): EnvoiEnFile[] {
  // Même message (même id) ou même réponse à la même question : le dernier gagne, on n'envoie pas deux fois.
  const garde = file.filter((e) => !(e.corps.action === corps.action && e.corps.id !== undefined && e.corps.id === corps.id))
  return [...garde, { id: idEnvoi(), corps, ajoute: maintenant }]
}
export function retirerDeLaFile(file: EnvoiEnFile[], id: string): EnvoiEnFile[] {
  return file.filter((e) => e.id !== id)
}
export function resumeFile(file: EnvoiEnFile[]): string {
  const messages = file.filter((e) => e.corps.action === 'message').length
  const reponses = file.length - messages
  const morceaux = [
    reponses ? `${reponses} ${reponses > 1 ? 'réponses' : 'réponse'}` : '',
    messages ? `${messages} ${messages > 1 ? 'messages' : 'message'}` : '',
  ].filter(Boolean)
  if (!morceaux.length) return ''
  return `${morceaux.join(' et ')} en attente d’envoi`
}
/* Nom court non réversible pour ranger des données par clé d'Espace sans écrire la clé dans le nom (FNV-1a, 32 bits). */
export function nomCourt(cle: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < cle.length; i++) {
    h ^= cle.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(36)
}

/* Image d'une question : « chemin (Légende) » dans la ligne Images du dépôt. Sans légende écrite, on la déduit du
   nom du fichier (avant, apres, before, after), sinon on numérote : Moshé doit toujours savoir laquelle est laquelle. */
export function vueLegendee(v: string, rang: number, total: number): { chemin: string; legende: string } {
  const m = v.match(/^(.*\S)\s*\(([^()]+)\)$/)
  if (m) return { chemin: m[1], legende: m[2].trim() }
  const nom = (v.split('/').pop() || '').toLowerCase()
  if (/(^|[^a-z])(avant|before)([^a-z]|$)/.test(nom)) return { chemin: v, legende: 'Avant' }
  if (/(^|[^a-z])(apres|après|after)([^a-z]|$)/.test(nom)) return { chemin: v, legende: 'Après' }
  return { chemin: v, legende: total > 1 ? `Image ${rang + 1} sur ${total}` : '' }
}
