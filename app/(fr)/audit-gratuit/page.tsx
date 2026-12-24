import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import Link from 'next/link'
import { Phone, Check, ArrowRight } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqListe } from '@/components/sections/FaqListe'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { AuditSimulator } from '@/components/sections/AuditSimulator'
import { CTA } from '@/components/sections/CTA'
import { BASE_URL, breadcrumbSchema, auditPageSchema } from '@/lib/schema'
import { languesPour } from '@/data/hreflang'

export const metadata: Metadata = {
  title: 'Appel de 15 min offert, consultant digital à Lyon | 123 Digital',
  description:
    'Un appel de 15 min offert avec Maurice Timsit pour comprendre votre besoin et savoir quelle consultation à prix fixe convient : heure de conseil, audit Google Ads ou plan 90 jours.',
  alternates: { canonical: `${BASE_URL}/audit-gratuit`, ...languesPour('/audit-gratuit') },
  ...partage({ title: 'Appel de 15 min offert | 123 Digital', description: 'Un appel de 15 min offert, sans engagement, pour choisir la bonne consultation.', path: `/audit-gratuit` }),
}

const ceQueJanalysee = [
  {
    titre: 'Votre situation',
    points: [
      'Votre activité, votre zone, vos clients',
      'Ce qui existe déjà : site, fiche Google, publicité',
      'Ce qui vous inquiète ou ne marche pas',
    ],
  },
  {
    titre: 'Votre question',
    points: [
      'Refaire le site, Google Ads ou SEO ?',
      'Pourquoi le téléphone ne sonne pas ?',
      'Un doute sur le travail de votre prestataire',
    ],
  },
  {
    titre: 'La bonne formule',
    points: [
      'L’heure de conseil, 150 €',
      'L’audit Google Ads, 450 €',
      'Le plan digital 90 jours, 790 €',
    ],
  },
  {
    titre: 'Et si aucune ne convient',
    points: [
      'Je vous le dis, sans vous vendre autre chose',
      'Aucun conseil de fond pendant cet appel',
      'Aucun engagement',
    ],
  },
]

const etapes = [
  {
    num: '01',
    titre: 'Vous laissez vos coordonnées',
    desc: 'Laissez votre prénom et un moyen de vous joindre dans le formulaire en haut de cette page. Je vous rappelle sous 24 h.',
  },
  {
    num: '02',
    titre: 'On se parle',
    desc: 'Quinze minutes pour comprendre votre besoin. Vous n’avez rien à préparer.',
  },
  {
    num: '03',
    titre: 'Je vous dis quelle formule',
    desc: 'L’heure de conseil, l’audit Google Ads, le plan 90 jours, ou aucune. Je ne donne pas de conseil de fond pendant cet appel.',
  },
  {
    num: '04',
    titre: 'Proposition écrite sous 24 h',
    desc: 'Vous recevez la formule, ce que vous recevez et le prix. Le paiement réserve la date.',
  },
]

const faqs = [
  {
    q: 'Comment se passe la prise de contact ?',
    a: 'Il n’y a pas d’agenda à remplir. Vous laissez votre prénom et un email ou un téléphone dans le formulaire, je vous rappelle sous 24 h et on fixe ensemble le moment de l’appel.',
  },
  {
    q: 'L’appel de 15 minutes est-il vraiment offert et sans engagement ?',
    a: 'Oui. Pas de carte bancaire, pas de relance insistante. L’appel sert à comprendre votre besoin et à vous dire quelle consultation convient, ou aucune.',
  },
  {
    q: 'Pourquoi 15 minutes et pas un audit complet offert ?',
    a: 'Un audit offert sert en général à vendre une gestion. Mes consultations sont payantes, à prix fixe, et elles me permettent de vous dire aussi quand ne rien acheter. L’appel de 15 minutes sert uniquement à choisir la bonne.',
  },
  {
    q: 'Dois-je préparer quelque chose avant l’appel ?',
    a: 'Rien de spécial. Si vous avez l’adresse de votre site et de votre fiche Google, c’est utile mais pas obligatoire.',
  },
  {
    q: 'Quelle zone géographique ?',
    a: 'J’accompagne principalement les entreprises d’Auvergne-Rhône-Alpes (Lyon, Grenoble, Saint-Étienne, Annecy), et j’interviens sur toute la France en visio ou au téléphone.',
  },
  {
    q: 'Que se passe-t-il après l’appel ?',
    a: 'Je vous envoie sous 24 h une proposition écrite avec la formule et son prix. Le paiement réserve la date de la consultation. Les 150 € de l’heure de conseil sont déduits si vous commandez une autre formule sous 30 jours.',
  },
]

export default function AuditGratuitPage() {
  const schemas = [
    auditPageSchema(),
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Appel de 15 min offert', path: '/audit-gratuit' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]

  return (
    <>
      <JsonLd schema={schemas} />

      <PageBanner
        icone="search"
        breadcrumb={
          <Breadcrumb
            tone="vert"
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'Appel de 15 min offert' },
            ]}
          />
        }
        title="Un appel de 15 min offert."
        highlight="offert."
        sub="Un appel pour comprendre votre besoin et vous dire quelle consultation convient : heure de conseil, audit Google Ads ou plan 90 jours."
        actions={<BannerCtaLine href="/consultation">Voir les trois consultations à prix fixe</BannerCtaLine>}
      />

      {/* Formulaire d'audit — P0-2 de l'audit UX : la page vers laquelle tous
          les CTA convergent doit permettre d'agir sans téléphoner */}
      <CTA compact />

      {/* Ce que j'analyse */}
      <section
        className="bg-[var(--surface-3)]"
        style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)', borderTop: '1px solid var(--line)' }}
      >
        <div className="mx-auto max-w-5xl">
          <div
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-2)',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}
          >
            Pendant l’appel
          </div>
          <h2
            className="font-display font-extrabold mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Comprendre votre besoin<br />
            <span style={{ color: 'var(--brand)' }}>en 15 minutes.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
            {ceQueJanalysee.map((bloc) => (
              <div
                key={bloc.titre}
                className="rounded"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)', padding: 'clamp(1rem, 3vw, 1.6rem)' }}
              >
                <h3
                  className="font-display font-extrabold mb-4"
                  style={{ fontSize: '1.1rem', color: 'var(--brand)' }}
                >
                  {bloc.titre}
                </h3>
                <ul className="space-y-2">
                  {bloc.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: 'var(--ink-3)', flexShrink: 0, marginTop: '0.1rem' }}>•</span>
                      <span style={{ fontSize: '0.87rem', color: 'var(--ink-2)', lineHeight: 1.5 }}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulateur interactif */}
      <section
        className="bg-background"
        style={{ padding: 'clamp(2.25rem, 6vw, 4.5rem) 1.5rem', borderTop: '1px solid var(--line)' }}
      >
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-2)',
                  fontWeight: 700,
                  marginBottom: '1.5rem',
                }}
              >
                Pas encore prêt à être rappelé ?
              </div>
              <h2
                className="font-display font-extrabold mb-4"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--ink)', lineHeight: 1.1 }}
              >
                Trouvez votre stratégie<br />en 3 questions.
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-2)', lineHeight: 1.7 }}>
                Répondez à 3 questions rapides sur votre situation. Vous obtiendrez une recommandation personnalisée avant même de me parler.
              </p>
            </div>
            <div>
              <AuditSimulator />
            </div>
          </div>
        </div>
      </section>

      {/* Les 4 étapes */}
      <section
        className="bg-[var(--surface-3)]"
        style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)', borderTop: '1px solid var(--line)' }}
      >
        <div className="mx-auto max-w-5xl">
          <div
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-2)',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}
          >
            Comment ça se passe
          </div>
          <h2
            className="font-display font-extrabold mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Du formulaire<br />
            <span style={{ color: 'var(--brand)' }}>à la proposition.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
            {etapes.map((etape) => (
              <div
                key={etape.num}
                className="rounded"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)', padding: 'clamp(1rem, 3vw, 1.6rem)' }}
              >
                <div
                  style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    color: 'var(--ink-3)',
                    fontWeight: 700,
                    marginBottom: '1rem',
                  }}
                >
                  {etape.num}
                </div>
                <h3
                  className="font-display font-extrabold mb-3"
                  style={{ fontSize: '1.1rem', color: 'var(--ink)' }}
                >
                  {etape.titre}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-2)', lineHeight: 1.65 }}>
                  {etape.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="bg-background"
        style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)', borderTop: '1px solid var(--line)' }}
      >
        <div className="mx-auto max-w-3xl">
          <div
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-2)',
              fontWeight: 700,
              marginBottom: '1.5rem',
            }}
          >
            Questions fréquentes
          </div>
          <h2
            className="font-display font-extrabold mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Tout ce que vous voulez savoir<br />sur l&apos;appel de 15 min
          </h2>
          {/* Accordeon natif : la liste depliee pesait environ 1000 px sur
              telephone. Le schema FAQPage de la page reste inchange. */}
          <FaqListe items={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
        </div>
      </section>

      {/* CTA final */}
      <section
        className="bg-background"
        style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)', borderTop: '1px solid var(--line)' }}
      >
        <div className="mx-auto max-w-2xl">
          <h2
            className="font-display font-extrabold mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Prêt à savoir quelle consultation<br />vous convient ?
          </h2>
          <p style={{ color: 'var(--ink-2)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            15 minutes. Offert. Sans jargon. Vous savez ensuite quelle formule choisir, ou qu&apos;aucune ne s&apos;impose.
          </p>
          <a
            href="tel:+33652092301"
            className="hover:opacity-85 transition-opacity"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--brand)',
              color: 'var(--on-brand)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: '1rem',
              padding: '14px 28px',
              borderRadius: 9999,
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            <Phone size={17} aria-hidden />
              Appeler maintenant
          </a>
        </div>
      </section>
    </>
  )
}
