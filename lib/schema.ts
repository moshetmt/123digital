export const BASE_URL = 'https://123digital.fr'

// ─── Primitive union for strict JSON-LD typing ──────────────────────────────

type JsonLdPrimitive = string | number | boolean | null
type JsonLdValue = JsonLdPrimitive | JsonLdObject | JsonLdValue[]
type JsonLdObject = { [key: string]: JsonLdValue }

// ─── Shared domain types ─────────────────────────────────────────────────────

export interface FAQ {
  question: string
  answer: string
}

export interface BreadcrumbItem {
  name: string
  /** Relative path, e.g. "/services/seo" */
  path: string
}

export interface ServiceSchemaParams {
  name: string
  description: string
  /** Relative path, e.g. "/services/seo" */
  path: string
}

export interface CreativeWorkParams {
  name: string
  description: string
  /** Relative path */
  path: string
  image?: string
  dateCreated?: string
  keywords?: string[]
}

export interface ArticleParams {
  title: string
  description: string
  /** Relative path */
  path: string
  datePublished: string
  dateModified?: string
  image?: string
}

// ─── Profils publics ─────────────────────────────────────────────────────────
// Ouverts un par un le 22/12/2026, sans connexion. Codeur.com n'y est pas : le
// profil y renvoie vers la liste des consultants tant qu'il n'est pas public.

const PROFIL_LINKEDIN = 'https://www.linkedin.com/in/mauricetimsit/'

const PROFILS_PERSONNE = [
  PROFIL_LINKEDIN,
  'https://www.lesbonsfreelances.com/freelance/mauricet',
]

const PROFILS_ENTREPRISE = [
  PROFIL_LINKEDIN,
  'https://www.google.com/maps?cid=16644184183429277275',
  'https://www.sortlist.fr/agency/123-digital',
  'https://www.jesuisnumerique.fr/profil/35248',
]

// ─── Person ──────────────────────────────────────────────────────────────────

export function personSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'Maurice Timsit',
    alternateName: 'Moshé Timsit',
    url: `${BASE_URL}/a-propos`,
    image: `${BASE_URL}/images/maurice-timsit-portrait.jpg`,
    jobTitle: 'Consultant digital indépendant',
    description:
      'Consultant digital indépendant à Lyon : site web, référencement, Google Ads et fiche Google pour artisans, commerçants et PME.',
    // Une seule entité entreprise : on pointe vers #business, on ne la redéclare pas.
    worksFor: { '@id': `${BASE_URL}/#business` },
    homeLocation: { '@type': 'City', name: 'Lyon' },
    knowsAbout: [
      'Référencement naturel',
      'Création de sites web',
      'Google Ads',
      'Fiche Google et SEO local',
      'Meta Ads',
      'Automatisation marketing',
    ],
    sameAs: PROFILS_PERSONNE,
  }
}

// ─── LocalBusiness ───────────────────────────────────────────────────────────

export function localBusinessSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BASE_URL}/#business`,
    name: '123 Digital',
    alternateName: ['123digital', '123digital.fr', '123Digital'],
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.svg`,
    image: `${BASE_URL}/images/og-image.png`,
    description:
      'Consultant digital indépendant à Lyon pour artisans, commerçants et PME : site web, référencement, Google Ads, fiche Google. Un seul interlocuteur.',
    disambiguatingDescription: 'Consultant digital indépendant à Lyon, Maurice Timsit',
    founder: { '@id': `${BASE_URL}/#person` },
    foundingDate: '2017',
    telephone: '+33652092301',
    // Pas de rue ni de code postal : adresse non confirmée sur la fiche Google.
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lyon',
      addressRegion: 'Auvergne-Rhône-Alpes',
      addressCountry: 'FR',
    },
    sameAs: PROFILS_ENTREPRISE,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 45.7640,
      longitude: 4.8357,
    },
    areaServed: [
      { '@type': 'City', name: 'Lyon' },
      { '@type': 'City', name: 'Villeurbanne' },
      { '@type': 'City', name: 'Caluire-et-Cuire' },
      { '@type': 'City', name: 'Bron' },
      { '@type': 'State', name: 'Auvergne-Rhône-Alpes' },
      { '@type': 'Country', name: 'France' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services de croissance digitale',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Création de site web' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO : Référencement naturel' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Publicité en ligne' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding & identité visuelle' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Community Management' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automatisation marketing' } },
      ],
    },
    priceRange: '€€',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+33652092301',
      availableLanguage: 'French',
      url: `${BASE_URL}/contact`,
    },
  }
}

// ─── WebSite ─────────────────────────────────────────────────────────────────
// SearchAction retiré : la page /blog n'a pas de recherche (paramètre ?q= ignoré).

export function webSiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: '123 Digital',
    alternateName: '123digital.fr',
    url: BASE_URL,
    description:
      'Site de Maurice Timsit, consultant digital indépendant à Lyon : site web, référencement, Google Ads et fiche Google pour artisans, commerçants et PME.',
    inLanguage: 'fr-FR',
    publisher: { '@id': `${BASE_URL}/#business` },
    author: { '@id': `${BASE_URL}/#person` },
  }
}

// ─── Service page ─────────────────────────────────────────────────────────────

export function serviceSchema({ name, description, path }: ServiceSchemaParams): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${BASE_URL}${path}`,
    provider: {
      '@id': `${BASE_URL}/#business`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'France',
    },
    inLanguage: 'fr-FR',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${BASE_URL}${path}`,
    },
  }
}

// ─── Consultations à prix fixe (page /consultation) ───────────────────────────
// Un Service, trois Offer. Prix nets en euros, lus dans data/consultations.ts.

export interface OffreConsultation {
  slug: string
  nom: string
  description: string
  prix: number
}

export function consultationSchema(offres: OffreConsultation[]): JsonLdObject {
  const url = `${BASE_URL}/consultation`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Consultation digitale à Lyon',
    serviceType: 'Conseil en marketing digital',
    description:
      'Trois consultations à prix fixe par Maurice Timsit : une heure de conseil, un audit Google Ads avec restitution, un plan digital sur 90 jours.',
    url,
    provider: [{ '@id': `${BASE_URL}/#business` }, { '@id': `${BASE_URL}/#person` }],
    areaServed: [
      { '@type': 'City', name: 'Lyon' },
      { '@type': 'Country', name: 'France' },
    ],
    inLanguage: 'fr-FR',
    offers: offres.map((o) => ({
      '@type': 'Offer',
      name: o.nom,
      description: o.description,
      url: `${url}#${o.slug}`,
      price: String(o.prix),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      seller: { '@id': `${BASE_URL}/#business` },
    })),
  }
}

// ─── FAQPage ─────────────────────────────────────────────────────────────────

export function faqPageSchema(faqs: FAQ[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }
}

// ─── BreadcrumbList ──────────────────────────────────────────────────────────

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: `${BASE_URL}${path}`,
    })),
  }
}

// ─── CreativeWork (portfolio project) ────────────────────────────────────────

export function creativeWorkSchema({
  name,
  description,
  path,
  image,
  dateCreated,
  keywords,
}: CreativeWorkParams): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name,
    description,
    url: `${BASE_URL}${path}`,
    ...(image && { image: `${BASE_URL}${image}` }),
    ...(dateCreated && { dateCreated }),
    ...(keywords && { keywords: keywords.join(', ') }),
    creator: { '@id': `${BASE_URL}/#person` },
    inLanguage: 'fr-FR',
  }
}

// ─── ContactPage ─────────────────────────────────────────────────────────────

export function contactPageSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact · 123 Digital',
    url: `${BASE_URL}/contact`,
    description:
      'Contactez Maurice Timsit pour discuter de votre projet digital. Réponse sous 24h.',
    mainEntity: {
      '@id': `${BASE_URL}/#business`,
    },
    inLanguage: 'fr-FR',
  }
}

// ─── Article (blog) ──────────────────────────────────────────────────────────

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  image,
}: ArticleParams): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `${BASE_URL}${path}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    ...(image && { image: `${BASE_URL}${image}` }),
    author: {
      '@type': 'Person',
      '@id': `${BASE_URL}/#person`,
      name: 'Maurice Timsit',
      url: `${BASE_URL}/a-propos`,
    },
    publisher: { '@id': `${BASE_URL}/#business` },
    inLanguage: 'fr-FR',
  }
}

// ─── Audit page (standalone offer) ───────────────────────────────────────────

export function auditPageSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Appel de 15 min offert',
    url: `${BASE_URL}/audit-gratuit`,
    description:
      'Appel de 15 minutes offert pour comprendre votre besoin et dire quelle consultation à prix fixe convient : heure de conseil, audit Google Ads ou plan digital 90 jours.',
    provider: {
      '@id': `${BASE_URL}/#business`,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
    areaServed: {
      '@type': 'Country',
      name: 'France',
    },
  }
}

// ─── AboutPage (remplace le doublon Person de /a-propos) ─────────────────────

export function aboutPageSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${BASE_URL}/a-propos#page`,
    url: `${BASE_URL}/a-propos`,
    name: 'À propos de Maurice Timsit, consultant digital à Lyon',
    inLanguage: 'fr-FR',
    mainEntity: { '@id': `${BASE_URL}/#person` },
    about: { '@id': `${BASE_URL}/#business` },
  }
}
