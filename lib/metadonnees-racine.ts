import type { Metadata, Viewport } from 'next'
import { BASE_URL } from '@/lib/schema'

// Métadonnées communes, sorties de app/layout.tsx le 22/12/2026 : chaque langue a son
// gabarit racine (voir components/layout/Racine.tsx) et reprend cette base.

export const metadonneesRacine: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: 'Consultant SEO et Google Ads à Lyon | 123 Digital',
    // 🔴 PAS DE SUFFIXE ICI. Mesure du 19/08 sur les 212 pages fabriquees :
    // 199 portaient « 123 Digital » DEUX fois et 204 depassaient 60 caracteres
    // (mediane 76, maximum 125), parce que chaque page finit deja par
    // « | 123 Digital » et que ce gabarit rajoutait « | 123 Digital Lyon »
    // par-dessus. Google coupe vers 60 : ce qui etait tronque en resultat de
    // recherche, c'etait la marque repetee.
    // ⛔ Ne pas y remettre de suffixe. La marque se met dans le title de la
    // page, une seule fois, ou nulle part.
    template: '%s',
  },

  description:
    'Maurice Timsit, consultant digital à Lyon : SEO, création de site web, publicité en ligne et automatisation pour PME. Consultations à prix fixe, appel de 15 min offert.',

  keywords: [
    'consultant digital Lyon',
    'expert digital PME Lyon',
    'SEO Lyon PME',
    'création site web Lyon',
    'agence marketing digital Lyon',
    'consultant growth marketing Lyon',
    'croissance digitale',
    'Maurice Timsit',
    '123 Digital',
    'publicité en ligne Lyon',
    'automatisation marketing Lyon',
    'agence digitale',
    'référencement naturel',
  ],

  authors: [{ name: 'Maurice Timsit', url: BASE_URL }],
  creator: 'Maurice Timsit',
  publisher: '123 Digital',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: BASE_URL,
    siteName: '123 Digital',
    title: 'Consultant SEO et Google Ads à Lyon | 123 Digital',
    description:
      'Maurice Timsit vous aide à développer votre PME en ligne : SEO, création de site, publicité, branding. Appel de 15 min offert.',
    images: [
      {
        url: '/images/og-image.png',
        // PNG et non SVG : aucun reseau social ne lit le SVG, et la vignette
        // restait vide sur tout lien partage. Constate le 20/08.
        type: 'image/png',
        width: 1200,
        height: 630,
        alt: '123 Digital · Expert en croissance digitale pour PME françaises',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Consultant SEO et Google Ads à Lyon | 123 Digital',
    description:
      'Maurice Timsit vous aide à développer votre PME en ligne : SEO, création de site, publicité, branding.',
    images: ['/images/og-image.png'],
    creator: '@123digital',
  },

  alternates: {
    canonical: BASE_URL,
    // 🔴 PAS de `languages` ici. Ce qui s'y trouvait, `{ 'fr-FR': BASE_URL }`,
    // causait deux defauts a lui seul (constates le 19/08 dans le HTML fabrique) :
    //   1. il FUITAIT sur toute page qui ne redefinit pas `alternates`, si bien
    //      que /portfolio annonçait que sa version francaise etait la page
    //      d'accueil. C'est faux, et une declaration fausse vaut moins que rien.
    //   2. il utilisait le code `fr-FR` pour https://123digital.fr, alors que les
    //      pages /en declarent `fr` pour cette MEME URL. Deux codes differents
    //      pour une meme page suffisent a faire jeter tout le groupe par Google.
    // Le hreflang se declare page par page, via `languesPour` de data/hreflang.ts,
    // qui derive les deux cotes de la meme table et garantit la reciprocite.
  },

  manifest: '/site.webmanifest',
  // Pas de app/favicon.ico : celui de public/ (charte v2) est le seul servi.
  icons: {
    icon: [{ url: '/images/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '48x48' }],
    apple: '/apple-touch-icon.png',
  },
  // Pas de 'theme-color' ici : viewport.themeColor plus bas emet deja la balise,
  // et les deux ensemble en produisaient deux, identiques.
}

export const viewportRacine: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Couleur de la barre du navigateur sur mobile : celle du bandeau tout en
  // haut de la page, --dark, et non un noir approximatif.
  themeColor: '#0A0A0A',
  // Le site est clair, --surface vaut #F4F6F2. La valeur 'dark' venait du
  // gabarit de depart et n a jamais ete corrigee : elle faisait rendre au
  // navigateur ses champs de formulaire, ses listes deroulantes et ses barres
  // de defilement en sombre par-dessus une page ivoire.
  colorScheme: 'light',
}
