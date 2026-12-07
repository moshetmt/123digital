/**
 * Les trois consultations à prix fixe de 123 Digital (décision du 01/12/2026).
 * Source unique : tout prix affiché sur le site (bloc, page /consultation,
 * schéma JSON-LD, llms.txt) vient d'ici. Prix nets, sans mention de TVA.
 * Fiche de référence : ads-os/clients/123digital/06-reports/2026-12-01-decision-offre-consultation.md
 */

export interface Consultation {
  slug: 'heure-de-conseil' | 'audit-google-ads' | 'plan-90-jours'
  nom: string
  /** Prix en euros, nombre entier. */
  prix: number
  /** Une ligne, pour l'encart. */
  pourQuiCourt: string
  pourQui: string
  duree: string
  deroule: string[]
  /** 4 lignes : servent dans l'encart et dans la fiche détaillée. */
  livrables: string[]
  delai: string
  condition: string
  suite: string
}

export const consultations: Consultation[] = [
  {
    slug: 'heure-de-conseil',
    nom: 'L’heure de conseil',
    prix: 150,
    pourQuiCourt: 'Vous hésitez : refaire le site, Google Ads ou SEO, téléphone qui ne sonne pas.',
    pourQui:
      'Un patron de PME ou un artisan qui hésite : refaire le site, choisir entre Google Ads et SEO, comprendre pourquoi le téléphone ne sonne pas.',
    duree: '1 h en visio ou au téléphone',
    deroule: [
      'Vous répondez à 5 questions par écrit avant le rendez-vous.',
      'Je regarde votre site et votre fiche Google avant l’appel.',
      'Une heure d’échange, en visio ou au téléphone.',
      'Le compte rendu part sous 48 h.',
    ],
    livrables: [
      '1 h en visio ou au téléphone',
      'Compte rendu d’une page sous 48 h',
      'Vos 3 priorités, dans l’ordre',
      'Ce que vous pouvez faire seul, ce qui demande un professionnel',
    ],
    delai: 'Compte rendu sous 48 h après l’appel.',
    condition: 'Les 150 € sont déduits si vous commandez une autre formule sous 30 jours.',
    suite: 'L’audit Google Ads ou le plan digital 90 jours, avec les 150 € déduits.',
  },
  {
    slug: 'audit-google-ads',
    nom: 'L’audit Google Ads',
    prix: 450,
    pourQuiCourt: 'Votre compte dépense au moins 500 € par mois et vous doutez du résultat.',
    pourQui:
      'Une entreprise qui dépense déjà sur Google Ads et doute du résultat, ou qui veut savoir si son prestataire fait le travail. Le compte doit dépenser au moins 500 € par mois.',
    duree: 'Document écrit puis restitution de 45 min en visio',
    deroule: [
      'Vous m’ouvrez un accès en lecture seule au compte.',
      'J’analyse la structure, les requêtes payées pour rien, le suivi des conversions et la page d’arrivée.',
      'Je rédige le document, classé par argent perdu.',
      'Restitution de 45 min en visio.',
    ],
    livrables: [
      'Accès en lecture seule : je ne modifie rien dans votre compte',
      'Document écrit, classé par argent perdu',
      'Liste des changements, dans l’ordre',
      'Restitution de 45 min en visio',
    ],
    delai: 'Livré sous 5 jours ouvrés.',
    condition:
      'Pour un compte qui dépense au moins 500 € par mois. En dessous, l’heure de conseil suffit. Les 450 € sont déduits si vous me confiez la gestion sous 30 jours.',
    suite:
      'Vous appliquez les recommandations vous-même, avec votre prestataire, ou avec moi. Si vous me confiez la gestion, les 450 € sont déduits.',
  },
  {
    slug: 'plan-90-jours',
    nom: 'Le plan digital 90 jours',
    prix: 790,
    pourQuiCourt: 'Vous voulez une feuille de route entière avant d’engager un budget.',
    pourQui:
      'Une PME qui veut une feuille de route complète avant d’engager un budget : site, fiche Google, SEO, publicité.',
    duree: 'Appel de cadrage de 45 min, restitution d’1 h',
    deroule: [
      'Appel de cadrage de 45 min pour fixer l’objectif et le budget.',
      'Diagnostic écrit : site, fiche Google, positions, concurrents, publicité si vous en faites.',
      'Plan semaine par semaine sur 90 jours, avec un budget.',
      'Restitution d’1 h en visio.',
    ],
    livrables: [
      'Appel de cadrage de 45 min',
      'Diagnostic écrit : site, fiche Google, positions, concurrents, publicité',
      'Plan semaine par semaine sur 90 jours, avec un budget',
      'Restitution d’1 h en visio',
    ],
    delai: 'Livré sous 10 jours ouvrés.',
    condition: 'Si vous avez pris l’heure de conseil dans les 30 jours, ses 150 € sont déduits.',
    suite: 'Un accompagnement ou l’exécution du plan, chiffrés au cas par cas.',
  },
]

/** « 150 € » avec espace insécable. */
export function formatPrix(prix: number): string {
  return `${prix} €`
}

export function consultationParSlug(slug: Consultation['slug']): Consultation {
  const c = consultations.find((x) => x.slug === slug)
  if (!c) throw new Error(`Consultation inconnue : ${slug}`)
  return c
}

/** Règles communes aux trois formules. */
export const reglesCommunes = [
  'Le paiement avant le rendez-vous réserve la date.',
  'Les 150 € de l’heure de conseil sont déduits si vous commandez une autre formule sous 30 jours.',
  'Un appel de 15 min offert avant, pour choisir la bonne formule.',
]

export const APPEL_OFFERT = 'Appel de 15 min offert'
export const APPEL_OFFERT_PHRASE =
  'Pas sûr de la formule ? Un appel de 15 min offert sert à comprendre votre besoin et à vous dire laquelle convient.'
