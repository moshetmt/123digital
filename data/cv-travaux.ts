import type { CvLocale } from '@/data/cv'

/**
 * Travaux montres sur /portfolio et /en/portfolio (page v3 du 07/12/2026) :
 * sites, campagnes Google Ads, applis. Aucun chiffre client, aucun montant :
 * decision du 26/10 et consigne du 07/12. Les designs et reels vivent dans
 * `data/telephone.ts`.
 */

type Texte = Record<CvLocale, string>

export interface CvSite {
  id: string
  nom: string
  secteur: Texte
  role: Texte
  href: string
  /** Capture telephone du 07/12/2026, 600 px de large */
  src: string
  alt: Texte
}

export const sites: CvSite[] = [
  {
    id: 'mishpacha-tours',
    nom: 'Mishpacha Tours',
    secteur: { fr: 'Tourisme · Lyon', en: 'Tourism · Lyon' },
    role: { fr: 'Nom, logo et site en quatre langues.', en: 'Name, logo and a four-language website.' },
    href: 'https://mishpachatours.com',
    src: '/images/realisations/telephone/mishpacha-tours.webp',
    alt: { fr: 'Page d’accueil de Mishpacha Tours sur téléphone : séjours casher dans les Alpes', en: 'Mishpacha Tours home page on a phone: kosher holidays in the Alps' },
  },
  {
    id: 'clim69',
    nom: 'Clim69',
    secteur: { fr: 'Climatisation · Villeurbanne', en: 'Air conditioning · Villeurbanne' },
    role: { fr: 'Site refait, 19 pages locales, appels et devis suivis.', en: 'Site rebuilt, 19 local pages, calls and quotes tracked.' },
    href: 'https://clim69.fr',
    src: '/images/realisations/telephone/clim69.webp',
    alt: { fr: 'Page d’accueil de Clim69 sur téléphone : climatisation à Lyon et dans le Rhône', en: 'Clim69 home page on a phone: air conditioning in Lyon and the Rhône' },
  },
  {
    id: 'sad',
    nom: 'SAD',
    secteur: { fr: 'Serrurier et vitrier · Villeurbanne et Lyon', en: 'Locksmith and glazier · Villeurbanne and Lyon' },
    role: { fr: 'Logo, charte et site d’un artisan, pensés pour le téléphone.', en: 'Logo, brand guidelines and website for a tradesman, designed for the phone.' },
    href: 'https://sad-lyon.fr',
    src: '/images/realisations/telephone/sad.webp',
    alt: { fr: 'Page d’accueil de SAD sur téléphone : serrurier et vitrier à Villeurbanne et Lyon', en: 'SAD home page on a phone: locksmith and glazier in Villeurbanne and Lyon' },
  },
  {
    id: 'aplus-audition',
    nom: 'A+ Audition',
    secteur: { fr: 'Audioprothèse · Cannes', en: 'Hearing aids · Cannes' },
    role: { fr: 'Site refait et référencement local pour un cabinet d’audioprothèse.', en: 'Site rebuilt and local SEO for a hearing aid practice.' },
    href: 'https://aplusaudition.fr',
    src: '/images/realisations/telephone/aplus-audition.webp',
    alt: { fr: 'Page d’accueil d’A+ Audition sur téléphone : audioprothésiste à Cannes', en: 'A+ Audition home page on a phone: hearing aid specialist in Cannes' },
  },
]

export interface CvCampagne {
  id: string
  client: string
  type: Texte
  texte: Texte
  href: string
}

export const campagnes: CvCampagne[] = [
  {
    id: 'clim69',
    client: 'Clim69',
    type: { fr: 'Climatisation, Villeurbanne', en: 'Air conditioning, Villeurbanne' },
    texte: {
      fr: 'Compte monté de zéro. Deux campagnes de recherche, dépannage et installation, autour de Villeurbanne. Chaque appel et chaque demande de devis est compté.',
      en: 'Account built from scratch. Two search campaigns, repairs and installation, around Villeurbanne. Every call and every quote request is counted.',
    },
    href: '/realisations/clim69',
  },
  {
    id: 'mishpacha-tours',
    client: 'Mishpacha Tours',
    type: { fr: 'Séjours casher dans les Alpes', en: 'Kosher holidays in the Alps' },
    texte: {
      fr: 'Campagnes de recherche écrites en hébreu et en anglais, pour des familles qui réservent depuis l’étranger.',
      en: 'Search campaigns written in Hebrew and English, for families who book from abroad.',
    },
    href: '/realisations/mishpacha-tours',
  },
]

export const campagnesIntro: Texte = {
  fr: 'Je monte les comptes, je branche la mesure des appels et des formulaires, puis je pilote semaine après semaine. Les chiffres des clients restent chez eux.',
  en: 'I build the accounts, set up call and form tracking, then manage them week after week. Client figures stay with the clients.',
}

export const lireLeCas: Texte = { fr: 'Lire le cas', en: 'Read the case' }

export interface CvAppli {
  id: string
  nom: string
  texte: Texte
  /** Captures de la demo, defilement horizontal */
  captures?: { src: string; alt: Texte }[]
  legende?: Texte
  /** Image unique (outil sans demo) */
  image?: { src: string; alt: Texte }
  /** Lien interne seulement */
  href?: string
  lien?: Texte
}

export const applis: CvAppli[] = [
  {
    id: 'mivtsaim',
    nom: 'Mivtsaïm',
    texte: {
      fr: 'Appli de tournées de porte-à-porte pour les Beth Habad : carte, itinéraire à pied, suivi de chaque porte. Appli web, installable sur téléphone.',
      en: 'Door-to-door outreach app for Beth Habad centers: map, walking route, tracking of every door. Web app, installable on a phone.',
    },
    captures: [
      { src: '/images/realisations/mivtsaim/accueil.webp', alt: { fr: 'Mivtsaïm, écran d’accueil de la démo : choix d’un prénom', en: 'Mivtsaïm demo home screen: choose a first name' } },
      { src: '/images/realisations/mivtsaim/carte.webp', alt: { fr: 'Mivtsaïm, carte de la tournée avec la fiche d’une adresse', en: 'Mivtsaïm tour map with an address card' } },
      { src: '/images/realisations/mivtsaim/route.webp', alt: { fr: 'Mivtsaïm, route de dix adresses à parcourir à pied', en: 'Mivtsaïm, a walking route of ten addresses' } },
    ],
    legende: { fr: 'Captures de la démo, adresses inventées.', en: 'Demo screenshots, invented addresses.' },
  },
  {
    id: 'cours-anglais-esthetique',
    nom: 'Cours 2.0',
    texte: {
      fr: 'Un outil qui fabrique les fiches d’anglais d’une enseignante pour quatre filières d’esthétique : fiche élève, document professeur et test, prêts à photocopier en niveaux de gris.',
      en: 'A tool that produces a teacher’s English worksheets for four beauty-care classes: student sheet, teacher notes and test, ready to photocopy in grayscale.',
    },
    image: {
      src: '/images/realisations/cours-anglais-esthetique-maquette.webp',
      alt: { fr: 'Aperçu de Cours 2.0 : une fiche d’anglais générée', en: 'Cours 2.0 preview: a generated English worksheet' },
    },
    href: '/realisations/cours-anglais-esthetique',
    lien: { fr: 'Voir l’étude de cas', en: 'Read the case study' },
  },
]
