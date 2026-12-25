import { Rethink_Sans } from 'next/font/google'
import Script from 'next/script'
import '@/app/globals.css'
import { BandeauCookies } from '@/components/layout/BandeauCookies'
import { JsonLd } from '@/components/seo/JsonLd'
import { ClarityApresConsentement } from '@/components/analytics/ClarityApresConsentement'
import { LeadSource } from '@/components/analytics/LeadSource'
import { personSchema, localBusinessSchema, webSiteSchema } from '@/lib/schema'

// Coquille <html> commune. Il n'y a plus de app/layout.tsx : un gabarit racine unique
// déclarait `lang="fr"` sur les pages anglaises. Chaque groupe de pages monte celle-ci
// avec sa langue. Lire la langue dans les en-têtes aurait rendu tout le site dynamique.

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

// ─── Layout ───────────────────────────────────────────────────────────────────

export function Racine({ lang, children }: { lang: 'fr' | 'en'; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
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
