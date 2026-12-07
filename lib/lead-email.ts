/**
 * Notification email envoyée à chaque lead.
 *
 * Même gabarit que celui de Clim69 (bandeau, lignes label/valeur, bloc
 * d'action, pied de page technique), aux couleurs de 123digital. Tables et
 * styles en ligne : Gmail et Outlook ignorent les feuilles de style et une
 * bonne partie du CSS moderne.
 */

/** Échelle verte de la charte v2 (Gmail/Outlook n'appliquent pas les
 *  variables CSS : les valeurs sont recopiées ici en dur depuis
 *  charte-graphique.md section 2). Deux gris seulement (charte section 3,
 *  « pas de troisième gris ») : INK_SOFT et INK_LABEL partagent la teinte de
 *  INK, la hiérarchie se fait par la graisse, pas par une nuance en plus. */
const BRAND = '#00713D'
const BRAND_DEEP = '#005C31'
const BRAND_TINT = '#EAF3EE'
const SURFACE = '#F6FAF7'
const LINE = '#CDE6D8'
const HAIRLINE = '#EAF3EE'
const INK = '#123F27'
const INK_SOFT = '#123F27'
const INK_LABEL = '#123F27'
const ON_BRAND = '#FFFFFF'

const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1_bPq_JAZq9qRPZFQNqzys4oCV2Po3u111y3Yn1Jd46M/edit'

export interface LeadEmail {
  prenom: string
  nom: string
  email: string
  tel: string
  site: string
  besoinLabel: string
  message: string
  page: string
  landing: string
  source: string
}

/** Un message de lead peut contenir du HTML : les spammeurs en envoient. */
function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function recuLe(): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

function ligne(label: string, valeurHtml: string): string {
  return `<tr><td style="background:${BRAND_TINT};border-left:4px solid ${BRAND};padding:8px 14px;color:${BRAND_DEEP};font-size:13px;font-weight:bold;">${esc(label)}</td></tr>
<tr><td style="background:#ffffff;border-left:4px solid ${BRAND};border-bottom:1px solid ${HAIRLINE};padding:9px 14px 12px 26px;color:${INK};font-size:14px;line-height:20px;">${valeurHtml}</td></tr>`
}

function bouton(href: string, texte: string, plein: boolean): string {
  const fond = plein ? BRAND : '#ffffff'
  const couleur = plein ? ON_BRAND : BRAND
  return `<a href="${esc(href)}" style="display:inline-block;background:${fond};color:${couleur};border:1px solid ${BRAND};text-decoration:none;font-size:14px;font-weight:bold;padding:11px 20px;border-radius:4px;margin:0 8px 8px 0;">${esc(texte)}</a>`
}

function pied(label: string, valeur: string): string {
  return `<div style="color:${INK_SOFT};font-size:12px;line-height:18px;word-break:break-all;"><span style="color:${INK_LABEL};font-weight:bold;">${esc(label)} :</span> ${esc(valeur)}</div>`
}

/** Prenom seul si nom absent : evite un espace bancal en fin de chaine. */
function nomComplet(lead: LeadEmail): string {
  return lead.nom ? `${lead.prenom} ${lead.nom}` : lead.prenom
}

export function leadEmailSubject(lead: LeadEmail): string {
  return `Lead 123digital : ${lead.besoinLabel}, ${nomComplet(lead)}`
}

export function leadEmailHtml(lead: LeadEmail): string {
  const telHtml = lead.tel
    ? `<a href="tel:${esc(lead.tel.replace(/\s/g, ''))}" style="color:${BRAND};text-decoration:none;font-weight:bold;">${esc(lead.tel)}</a>`
    : `<span style="color:${INK_SOFT};">non renseigné</span>`
  const siteHtml = lead.site
    ? `<a href="${esc(lead.site)}" style="color:${BRAND};text-decoration:none;font-weight:bold;">${esc(lead.site)}</a>`
    : `<span style="color:${INK_SOFT};">non renseigné</span>`
  const messageHtml = lead.message
    ? esc(lead.message).replace(/\n/g, '<br>')
    : `<span style="color:${INK_SOFT};">vide</span>`

  const sujetReponse = encodeURIComponent(`Votre demande sur 123digital.fr`)
  const boutons = [
    lead.tel ? bouton(`tel:${lead.tel.replace(/\s/g, '')}`, `Appeler ${lead.prenom}`, true) : '',
    lead.email ? bouton(`mailto:${lead.email}?subject=${sujetReponse}`, 'Répondre par email', !lead.tel) : '',
  ].join('')

  // Le telephone est le canal de rappel : quand il est renseigné, sa ligne
  // passe en tete plutot que d'attendre son tour derriere Nom et Email.
  const ligneTel = ligne('Téléphone', telHtml)
  const ligneNom = ligne('Nom', esc(nomComplet(lead)))
  const ligneEmail = lead.email
    ? ligne('Email', `<a href="mailto:${esc(lead.email)}" style="color:${BRAND};text-decoration:none;font-weight:bold;">${esc(lead.email)}</a>`)
    : ''
  const lignesContact = lead.tel
    ? [ligneTel, ligneNom, ligneEmail]
    : [ligneNom, ligneEmail, ligneTel]

  return `<div style="margin:0;padding:24px 12px;background:${SURFACE};font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid ${LINE};border-radius:4px;">
<tr><td style="background:${BRAND};padding:22px 24px;text-align:center;border-radius:4px 4px 0 0;">
<div style="color:${ON_BRAND};font-size:19px;font-weight:bold;letter-spacing:1px;">NOUVEAU LEAD</div>
<div style="color:${ON_BRAND};font-size:13px;padding-top:5px;">Nouvelle demande depuis 123digital.fr</div>
</td></tr>
<tr><td style="padding:20px 24px 8px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
${lignesContact.join('\n')}
${ligne('Site web', siteHtml)}
${ligne('Besoin', esc(lead.besoinLabel))}
${ligne('Message', messageHtml)}
</table>
</td></tr>
<tr><td style="padding:12px 24px 4px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:${SURFACE};border:1px solid ${LINE};border-radius:4px;">
<tr><td style="padding:16px 18px;">
<div style="color:${BRAND_DEEP};font-size:14px;font-weight:bold;letter-spacing:.5px;">RAPPELER SOUS 24 H</div>
<div style="color:${INK};font-size:13px;line-height:19px;padding:7px 0 12px;">C'est la promesse affichée sur le site. Passé ce délai, le prospect a déjà appelé quelqu'un d'autre.</div>
${boutons}
</td></tr></table>
</td></tr>
<tr><td style="padding:16px 24px 22px;">
<div style="border-top:1px solid ${LINE};padding-top:12px;">
${pied('Page', lead.page)}
${lead.landing ? pied('Arrivée', lead.landing) : ''}
${pied('Source', lead.source)}
${pied('Reçu le', recuLe())}
<div style="padding-top:10px;"><a href="${SHEET_URL}" style="color:${BRAND};font-size:12px;font-weight:bold;text-decoration:none;">Ouvrir le tableau des leads</a></div>
</div>
</td></tr>
</table>
</div>`
}

export function leadEmailText(lead: LeadEmail): string {
  const ligneNom = `Nom : ${nomComplet(lead)}`
  const ligneEmail = lead.email ? `Email : ${lead.email}` : ''
  const ligneTel = `Téléphone : ${lead.tel || 'non renseigné'}`
  const lignesContact = lead.tel
    ? [ligneTel, ligneNom, ligneEmail]
    : [ligneNom, ligneEmail, ligneTel]

  return [
    'Nouvelle demande depuis 123digital.fr',
    '-------------------------------------',
    ...lignesContact,
    `Site web : ${lead.site || 'non renseigné'}`,
    `Besoin : ${lead.besoinLabel}`,
    `Message : ${lead.message || 'vide'}`,
    '',
    `Page : ${lead.page}`,
    lead.landing ? `Arrivée : ${lead.landing}` : '',
    `Source : ${lead.source}`,
    `Reçu le : ${recuLe()}`,
    '',
    `Tableau des leads : ${SHEET_URL}`,
  ]
    .filter(Boolean)
    .join('\n')
}

// ── Accusé de réception au visiteur (décision du 01/12/2026) ──────────────────
// Fonction pure : aucun accès réseau. Les formules et leurs prix sont passés en
// paramètre (data/consultations.ts) pour qu'il n'existe qu'une source de prix.

export interface FormuleAccuse {
  nom: string
  prix: number
}

export interface AccuseReception {
  sujet: string
  texte: string
  html: string
}

const URL_CONSULTATION = 'https://123digital.fr/consultation'
const URL_APPEL = 'https://123digital.fr/audit-gratuit'

export function emailValide(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/** Construit l'accusé, ou null si le visiteur n'a pas laissé un email valide. */
export function construireAccuse(
  visiteur: { prenom: string; email: string },
  formules: FormuleAccuse[],
): AccuseReception | null {
  if (!emailValide(visiteur.email)) return null

  const prenom = visiteur.prenom.trim()
  const bonjour = prenom ? `Bonjour ${prenom},` : 'Bonjour,'
  const prix = (n: number) => `${n} €`
  const lignesFormules = formules.map((f) => `${f.nom} : ${prix(f.prix)}`)

  const paragraphes = [
    bonjour,
    'Bien reçu. Je vous réponds sous 24 h.',
    'En attendant, voici comment je travaille : trois consultations à prix fixe, un livrable écrit à chaque fois.',
    ...(lignesFormules.length ? [lignesFormules.join('\n')] : []),
    `Le détail est ici : ${URL_CONSULTATION}`,
    `Vous pouvez aussi réserver 15 min offertes pour choisir la bonne formule : ${URL_APPEL}`,
    'Maurice Timsit\n123digital, Lyon',
  ]

  const texte = paragraphes.join('\n\n')

  const p = (contenu: string) =>
    `<p style="margin:0 0 14px;color:${INK};font-size:15px;line-height:22px;">${contenu}</p>`
  const lien = (href: string, label: string) =>
    `<a href="${esc(href)}" style="color:${BRAND};font-weight:bold;">${esc(label)}</a>`
  const html = `<div style="padding:24px 12px;background:${SURFACE};font-family:Arial,Helvetica,sans-serif;"><div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid ${LINE};border-radius:4px;padding:24px;">
${p(esc(bonjour))}
${p('Bien reçu. Je vous réponds sous 24 h.')}
${p('En attendant, voici comment je travaille : trois consultations à prix fixe, un livrable écrit à chaque fois.')}
${lignesFormules.length ? p(lignesFormules.map(esc).join('<br>')) : ''}
${p(`${lien(URL_CONSULTATION, 'Voir les trois consultations')}`)}
${p(`Vous pouvez aussi ${lien(URL_APPEL, 'réserver 15 min offertes')} pour choisir la bonne formule.`)}
${p('Maurice Timsit<br>123digital, Lyon')}
</div></div>`

  return { sujet: 'Bien reçu, je vous réponds sous 24 h', texte, html }
}
