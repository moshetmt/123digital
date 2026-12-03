import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { FaqListe } from '@/components/sections/FaqListe'
import { CTA } from '@/components/sections/CTA'
import { NoteGoogle } from '@/components/sections/NoteGoogle'
import { ProchainCreneau } from '@/components/sections/ProchainCreneau'
import { ReserverCreneau } from '@/components/sections/ReserverCreneau'
import { BASE_URL, consultationSchema, faqPageSchema } from '@/lib/schema'
import { consultations, formatPrix, reglesCommunes, APPEL_OFFERT } from '@/data/consultations'

// Page « Consultation » (décision du 01/12/2026) : trois formules à prix fixe, lues dans
// data/consultations.ts. Un seul cas réel anonyme (casReel), sans montant en euros ni garantie.
// Fil d'Ariane : le composant Breadcrumb émet déjà son BreadcrumbList, pas de doublon ici.

const PATH = '/consultation'
const TITLE = 'Consultation digitale à Lyon, prix fixe dès 150 € | 123 Digital'
const DESCRIPTION = `Consultation digitale à Lyon avec Maurice Timsit : l’heure de conseil (${formatPrix(consultations[0].prix)}), l’audit Google Ads (${formatPrix(consultations[1].prix)}) ou le plan digital 90 jours (${formatPrix(consultations[2].prix)}). Prix fixe, livrable écrit.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE_URL}${PATH}` },
}

const etapes = [
  { num: '01', titre: 'Appel de 15 min offert', desc: 'On parle de votre situation. Je vous dis quelle formule convient, ou aucune. Je ne donne pas de conseil de fond pendant cet appel.' },
  { num: '02', titre: 'Proposition écrite sous 24 h', desc: 'Vous recevez la formule, ce que vous recevez et le prix. Aucun prix négocié au téléphone.' },
  { num: '03', titre: 'Paiement qui réserve la date', desc: 'Le rendez-vous existe une fois le paiement fait. Je vous envoie ensuite 5 questions à remplir avant.' },
  { num: '04', titre: 'La consultation', desc: 'Visio ou téléphone, à la date réservée. Le document écrit de l’audit ou du plan est prêt avant la restitution.' },
  { num: '05', titre: 'Le compte rendu', desc: 'Pour l’heure de conseil, il arrive sous 48 h. L’audit et le plan arrivent dans le délai indiqué sur leur fiche.' },
]

const casReel = [
  { valeur: '57 demandes', texte: 'appels et formulaires comptés par Google Ads du 18 octobre au 17 novembre 2026, sur deux campagnes (dépannage et installation).' },
  { valeur: 'Position 1,1', texte: 'position moyenne sur Google, dans les résultats naturels, de la recherche « dépannage pompe à chaleur Lyon » du 4 novembre au 1er décembre 2026.' },
  { valeur: 'Position 6,6', texte: 'position moyenne de « installation climatisation Lyon », même période.' },
]

const faqs = [
  {
    q: 'Pourquoi payer un audit alors que d’autres l’offrent ?',
    a: 'Un audit gratuit sert en général à vendre une gestion : celui qui l’offre a intérêt à vous trouver du travail à faire. Le mien est payé par vous. Je n’ai donc rien à vous vendre en échange, et je vous dis aussi quand il ne faut rien acheter.',
  },
  {
    q: 'Qui applique les recommandations ?',
    a: 'Vous, votre prestataire actuel ou moi. Le document est écrit pour que l’un des trois puisse l’appliquer, et vous choisissez après l’avoir lu. Rien ne vous engage à me confier la suite.',
  },
  {
    q: 'Et si je veux ensuite vous confier la gestion de mon compte ?',
    a: 'C’est possible. Les 450 € de l’audit Google Ads sont déduits si vous me confiez la gestion sous 30 jours. Le prix de la gestion se fixe à part, avant tout engagement, à partir de ce que l’audit a trouvé.',
  },
  {
    q: 'Les consultations se font en visio ou sur place ?',
    a: 'En visio ou au téléphone, depuis Lyon, pour toute la France. Un rendez-vous sur place à Lyon se discute pendant l’appel de 15 min offert.',
  },
  {
    q: 'Comment se passe le paiement ?',
    a: 'Après l’appel de 15 min, je vous envoie une proposition écrite sous 24 h avec le prix et un lien de paiement. Le paiement réserve la date : sans paiement, pas de rendez-vous fixé. Les prix sont nets, sans mauvaise surprise.',
  },
  {
    q: 'Comment choisir entre les trois formules ?',
    a: 'Vous hésitez sur la marche à suivre : l’heure de conseil. Votre compte Google Ads dépense au moins 500 € par mois et vous doutez du résultat : l’audit. Vous voulez une feuille de route complète avant d’engager un budget : le plan 90 jours. Pas sûr : l’appel de 15 min offert sert à ça, et les 150 € de l’heure de conseil sont déduits d’une autre formule commandée sous 30 jours.',
  },
]

const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }
const h3Style = { fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '1rem', color: 'var(--ink)', marginBottom: '0.5rem' } as const
const pStyle = { fontSize: '1rem', color: 'var(--ink-2)', lineHeight: 1.6 } as const

export default function ConsultationPage() {
  const jsonLd = [
    consultationSchema(
      consultations.map((c) => ({ slug: c.slug, nom: c.nom, description: c.pourQui, prix: c.prix })),
    ),
    faqPageSchema(faqs.map(({ q, a }) => ({ question: q, answer: a }))),
  ]

  return (
    <>
      <JsonLd schema={jsonLd} />

      <PageBanner
        icone="search"
        breadcrumb={
          <Breadcrumb
            tone="vert"
            items={[
              { label: 'Accueil', href: '/' },
              { label: 'Consultation' },
            ]}
          />
        }
        title="Consultation digitale à Lyon : un avis clair, un prix fixe"
        highlight="un prix fixe"
        sub="Maurice Timsit, consultant digital indépendant. Trois formules, un prix net affiché, un livrable écrit. Vous parlez à la personne qui vous répond ensuite."
        actions={
          <>
            <BannerCta href="/audit-gratuit">{APPEL_OFFERT}</BannerCta>
            <BannerCtaLine href="#formules">Voir les trois formules</BannerCtaLine>
          </>
        }
      >
        <div className="mt-4 flex flex-col items-center gap-2">
          <ProchainCreneau />
          <NoteGoogle tone="vert" />
        </div>
      </PageBanner>

      <section id="formules" className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem 1.5rem' }}>
        <div className="mx-auto max-w-3xl">
          <p style={{ ...pStyle, color: 'var(--ink)', fontWeight: 600 }}>
            Je suis Maurice Timsit, consultant digital à Lyon depuis 2017. Quand vous hésitez sur un site, sur Google
            Ads ou sur le SEO, je vous donne un avis écrit, classé par ordre d’importance, au prix affiché ci-dessous.
            Vous décidez ensuite si vous appliquez seul, avec un autre prestataire ou avec moi.
          </p>
        </div>
      </section>

      {consultations.map((c, i) => (
        <section
          key={c.slug}
          id={c.slug}
          aria-labelledby={`${c.slug}-titre`}
          style={{
            backgroundColor: i % 2 === 0 ? 'var(--surface-3)' : 'var(--background)',
            padding: 'clamp(1.6rem, 5vw, 3rem) 1.5rem',
            scrollMarginTop: '5rem',
          }}
        >
          <div className="mx-auto max-w-3xl">
            <div
              style={{
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--ombre-carte)',
                padding: 'clamp(1.2rem, 4vw, 2rem)',
              }}
            >
              <h2 id={`${c.slug}-titre`} className="font-display font-extrabold" style={{ ...h2Style, marginBottom: '0.25rem' }}>
                {c.nom}
              </h2>
              <p
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 'clamp(2.2rem, 8vw, 3rem)', lineHeight: 1.05, color: 'var(--brand-strong)', margin: '0.25rem 0 0.25rem' }}
              >
                <span className="sr-only">Prix : </span>
                {formatPrix(c.prix)}
              </p>
              <p style={{ ...pStyle, fontSize: '0.9rem', marginBottom: '1.25rem' }}>{c.duree}</p>

              <h3 style={h3Style}>Pour qui</h3>
              <p style={{ ...pStyle, marginBottom: '1.25rem' }}>{c.pourQui}</p>

              <h3 style={h3Style}>Comment ça se passe</h3>
              <ol className="list-decimal pl-6 space-y-1.5" style={{ ...pStyle, marginBottom: '1.25rem' }}>
                {c.deroule.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ol>

              <h3 style={h3Style}>Vous repartez avec</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {c.livrables.map((l) => (
                  <li key={l} className="flex gap-2" style={{ ...pStyle, color: 'var(--ink)' }}>
                    <Check size={18} strokeWidth={2.4} aria-hidden style={{ flexShrink: 0, marginTop: '0.22rem', color: 'var(--brand)' }} />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>

              <h3 style={h3Style}>Délai</h3>
              <p style={{ ...pStyle, marginBottom: '1.25rem' }}>{c.delai}</p>

              <h3 style={h3Style}>Condition</h3>
              <p style={{ ...pStyle, marginBottom: '1.25rem' }}>{c.condition}</p>

              <h3 style={h3Style}>Ensuite</h3>
              <p style={{ ...pStyle, marginBottom: '1.5rem' }}>{c.suite}</p>

              <ReserverCreneau className="btn-plein">Réserver l’appel de 15 min offert</ReserverCreneau>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem' }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display font-extrabold mb-5" style={h2Style}>
            Les règles, pour les trois formules
          </h2>
          <ul className="list-disc pl-6 space-y-2" style={pStyle}>
            {reglesCommunes.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--surface-3)', padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem' }}>
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display font-extrabold mb-8" style={h2Style}>
            Comment ça se passe
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {etapes.map((e) => (
              <li
                key={e.num}
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)', padding: 'clamp(1rem, 3vw, 1.6rem)' }}
              >
                <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--ink-3)', fontWeight: 700, marginBottom: '0.6rem' }}>{e.num}</div>
                <h3 className="font-display font-extrabold mb-2" style={{ fontSize: '1.1rem', color: 'var(--ink)' }}>{e.titre}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-2)', lineHeight: 1.55 }}>{e.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="cas-reel-titre" className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem 0' }}>
        <div className="mx-auto max-w-3xl">
          <div
            style={{
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--ombre-carte)',
              padding: 'clamp(1.2rem, 4vw, 2rem)',
            }}
          >
            <h2 id="cas-reel-titre" className="font-display font-extrabold" style={{ ...h2Style, marginBottom: '0.75rem' }}>
              Un cas réel
            </h2>
            <p style={{ ...pStyle, marginBottom: '1.25rem' }}>
              Un installateur de climatisation lyonnais m’a confié sa publicité sur Google. Il a accepté que son cas soit montré, sans être nommé.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {casReel.map((c) => (
                <li key={c.valeur + c.texte}>
                  <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 'clamp(2rem, 7vw, 2.6rem)', lineHeight: 1.05, color: 'var(--brand-strong)' }}>
                    {c.valeur}
                  </p>
                  <p style={pStyle}>{c.texte}</p>
                </li>
              ))}
            </ul>
            <p style={{ ...pStyle, fontSize: '0.9rem' }}>
              Les positions portent sur des recherches peu nombreuses (9 et 12 affichages sur la période). Chiffres relevés dans
              Google Ads et la Search Console du client, avec son accord. Résultat propre à ce client : il ne vaut pas promesse pour le vôtre.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem' }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display font-extrabold mb-8" style={h2Style}>
            Questions fréquentes
          </h2>
          <FaqListe items={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
          <p style={{ ...pStyle, marginTop: '1.5rem' }}>
            Vous cherchez plutôt une prestation suivie (site, SEO, publicité) ? Voir les{' '}
            <Link href="/services" className="underline">services</Link>.
          </p>
        </div>
      </section>

      <CTA compact />
    </>
  )
}
