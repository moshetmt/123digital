import type { Metadata, Viewport } from 'next'
import { Rethink_Sans } from 'next/font/google'
import { BandeauCookies } from '@/components/layout/BandeauCookies'
import Script from 'next/script'
import './globals.css'
import { JsonLd } from '@/components/seo/JsonLd'
import { ClarityApresConsentement } from '@/components/analytics/ClarityApresConsentement'
import { LeadSource } from '@/components/analytics/LeadSource'
import {
  BASE_URL,
  personSchema,
  localBusinessSchema,
  webSiteSchema,
} from '@/lib/schema'

// ─── Fonts ────────────────────────────────────────────────────────────────────
// Rethink Sans, seule police du site depuis la charte v2 (07/09) : corps, nav,
// boutons, formulaires ET titres. Police variable (axe wght 400 à 800) : le
// mot-cle 'variable' charge la plage complete au lieu d'un tableau de graisses
// fixes, syntaxe reservee aux polices non variables.

const rethink = Rethink_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-rethink',
  display: 'swap',
})

// ─── Global metadata ─────────────────────────────────────────────────────────

export const metadata: Metadata = {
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

export const viewport: Viewport = {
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

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={rethink.variable}
      suppressHydrationWarning
    >
      <head>
        <JsonLd schema={[personSchema(), localBusinessSchema(), webSiteSchema()]} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        {children}
        {/* Provenance des leads (gclid, utm) memorisee des la premiere page vue */}
        <LeadSource />
        <BandeauCookies />
        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-96F0VT9FDY" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          // Mode consentement v2 (25/10) : refus par défaut, levé par BandeauCookies.
          var ok = null; try { ok = localStorage.getItem('consentement-cookies') } catch (e) {}
          var etat = ok === 'oui' ? 'granted' : 'denied';
          gtag('consent', 'default', { ad_storage: etat, ad_user_data: etat, ad_personalization: etat, analytics_storage: etat, wait_for_update: 500 });
          gtag('set', 'ads_data_redaction', true);
          gtag('js', new Date());
          // L'Espace privé de Moshé (/espace/<clé>/) n'est jamais mesuré : la clé partirait chez Google (02/11).
          if (location.pathname.indexOf('/espace/') !== 0) gtag('config', 'G-96F0VT9FDY');
        `}</Script>
        {/* Microsoft Clarity : retiré le 25/10 (2,2 s de JavaScript sur téléphone, données jamais
            lues), remis le 24/12 pour les cartes de chaleur, mais seulement après l'accord aux
            cookies, après `load` et un moment calme du navigateur, jamais sur /espace/ ni /audit/.
            Voir components/analytics/ClarityApresConsentement.tsx. À retirer de nouveau si les
            cartes ne sont pas lues. */}
        <ClarityApresConsentement />
      </body>
    </html>
  )
}
