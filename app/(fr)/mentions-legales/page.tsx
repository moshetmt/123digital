import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { BASE_URL, breadcrumbSchema } from '@/lib/schema'
import { MailMasque } from '@/components/ui/MailMasque'

export const metadata: Metadata = {
  title: 'Mentions légales · 123 Digital',
  description: 'Mentions légales, politique de confidentialité et informations légales du site 123digital.fr.',
  alternates: { canonical: `${BASE_URL}/mentions-legales` },
  robots: { index: false, follow: true },
}

export default function MentionsLegalesPage() {
  const schemas = [
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Mentions légales', path: '/mentions-legales' },
    ]),
  ]

  return (
    <>
      <JsonLd schema={schemas} />

      <section className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)' }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-6">
            <Breadcrumb
              items={[
                { label: 'Accueil', href: '/' },
                { label: 'Mentions légales' },
              ]}
            />
          </div>

          <h1
            className="font-display font-extrabold mb-12"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Mentions légales
          </h1>

          <div className="space-y-10" style={{ color: 'var(--ink-2)', lineHeight: 1.8, fontSize: '0.92rem' }}>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Éditeur du site
              </h2>
              <p>
                Le site 123digital.fr est édité par :<br />
                <strong style={{ color: 'var(--ink)' }}>Maurice Timsit</strong><br />
                Consultant en croissance digitale, Entrepreneur individuel<br />
                Siège social : Lyon (69), France<br />
                Email : <MailMasque style={{ color: 'var(--brand)' }} /><br />
                SIRET : en cours d&apos;immatriculation
              </p>
            </section>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Hébergement
              </h2>
              <p>
                Ce site est hébergé par :<br />
                <strong style={{ color: 'var(--ink)' }}>Vercel Inc.</strong><br />
                340 Pine Street, Suite 701<br />
                San Francisco, CA 94104, États-Unis<br />
                <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)' }}>vercel.com</a>
              </p>
            </section>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, illustrations, design) est la propriété exclusive de Maurice Timsit, sauf mention contraire. Toute reproduction, totale ou partielle, est interdite sans autorisation écrite préalable.
              </p>
            </section>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Données personnelles & RGPD
              </h2>
              <p>
                Les données collectées via les formulaires de contact (nom, email) sont utilisées uniquement pour répondre à vos demandes. Elles ne sont ni vendues ni transmises à des tiers. Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données.
              </p>
              <p style={{ marginTop: '0.75rem' }}>
                Pour exercer ces droits : <MailMasque style={{ color: 'var(--brand)' }} />. Le détail est dans la <Link href="/confidentialite" style={{ color: 'var(--brand)' }}>politique de confidentialité</Link>.
              </p>
            </section>

            <section id="cookies">
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Cookies
              </h2>
              <p>
                Ce site dépose des cookies de mesure d&apos;audience (Google Analytics) et de mesure publicitaire (Google Ads) seulement si vous les acceptez dans le bandeau. Sans accord, Google ne reçoit que des signaux anonymes, sans cookie. Vous pouvez changer d&apos;avis à tout moment avec le lien « Cookies » en bas de chaque page.
              </p>
              <p style={{ marginTop: '0.75rem' }}>
                Avec ce même accord, le site charge aussi Microsoft Clarity (Microsoft, États-Unis), qui montre où les visiteurs cliquent et jusqu&apos;où ils font défiler une page, pour améliorer le site. Il dépose les cookies _clck et _clsk. Les enregistrements de visite sont gardés 30 jours, les données de clics agrégées 9 mois. Les champs de formulaire sont masqués. Rien n&apos;est chargé sur l&apos;Espace privé ni sur les pages d&apos;audit. Pour retirer votre accord : lien « Cookies » en bas de page, puis « Refuser » ; la page se recharge et les cookies de Clarity sont effacés.
              </p>
            </section>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Responsabilité
              </h2>
              <p>
                Maurice Timsit s&apos;efforce de maintenir les informations de ce site à jour mais ne peut garantir leur exactitude à tout moment. La responsabilité du site ne saurait être engagée pour tout dommage direct ou indirect résultant de l&apos;utilisation de ces informations.
              </p>
            </section>

            <section>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: '1.3rem', color: 'var(--ink)' }}
              >
                Droit applicable
              </h2>
              <p>
                Ce site est soumis au droit français. Tout litige relatif à son utilisation relève de la compétence exclusive des tribunaux français.
              </p>
            </section>

            <p style={{ fontSize: '0.8rem', color: 'var(--ink-3)', marginTop: '3rem', borderTop: '1px solid var(--line)', paddingTop: '1.5rem' }}>
              Dernière mise à jour : mai 2026
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
