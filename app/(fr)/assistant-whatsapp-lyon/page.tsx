import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ChevronDown, Mic, Star } from 'lucide-react'
import { NoteGoogle } from '@/components/sections/NoteGoogle'
import { AVIS_GOOGLE } from '@/lib/avis-google'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { BASE_URL, serviceSchema, breadcrumbSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Page née de l'étude du 24/12/2026 : ChatGPT cite déjà 123 Digital sur cette question.
// Facturation Meta : developers.facebook.com, « Pricing updates for service messages », lue le 24/12/2026.
// Prix de départ fixé par l'opérateur le 24/12/2026. Aucun délai d'installation tant qu'il ne l'a pas fixé.
const PRIX_INSTALLATION = 500

export const metadata: Metadata = {
  title: 'Assistant IA WhatsApp pour artisans à Lyon | 123 Digital',
  description:
    `Un assistant IA répond à vos clients sur WhatsApp et prend leur demande. Installation à Lyon à partir de ${PRIX_INSTALLATION} €. Appel de 15 min offert.`,
  alternates: { canonical: `${BASE_URL}/assistant-whatsapp-lyon` },
  openGraph: {
    title: 'Assistant IA WhatsApp pour artisans et PME à Lyon · 123 Digital',
    description: 'Il répond à vos clients pendant que vous travaillez, et vous prévient quand c’est à vous de décider.',
    url: `${BASE_URL}/assistant-whatsapp-lyon`,
  },
}

// Conversation inventée, annoncée comme telle sous l'image. Jamais de vrai message de client ici.
const messages = [
  { client: true, texte: 'Bonsoir, j’ai une fuite sous l’évier à Villeurbanne.' },
  { client: false, texte: 'Bonsoir ! Est-ce que l’eau coule encore, robinet d’arrêt fermé ?' },
  { client: true, vocal: true, texte: 'Message vocal, 0:09' },
  { client: false, texte: 'C’est noté : fuite arrêtée, 3e étage, disponible demain matin. Je transmets, on vous confirme l’heure.' },
]

const taches = [
  { titre: 'Il prend la demande', texte: 'Le besoin, l’adresse, la photo, le bon moment pour rappeler.' },
  { titre: 'Il répond aux questions simples', texte: 'Vos horaires, votre zone, vos services, avec vos mots.' },
  { titre: 'Il vous passe la main', texte: 'Un prix, une urgence, un client mécontent : c’est vous qui répondez.' },
]

const choix = [
  {
    titre: 'Le message automatique suffit',
    points: ['Vous recevez peu de messages par jour.', 'Vous rappelez tout le monde le soir même.', 'C’est gratuit dans l’appli WhatsApp Business.'],
  },
  {
    titre: 'L’assistant IA vaut le coup',
    points: ['Des clients écrivent pendant vos chantiers.', 'Vous reposez toujours les mêmes questions.', 'Des demandes se perdent entre deux conversations.'],
  },
]

const etapes = [
  { titre: 'Appel de 15 minutes, offert', texte: 'On regarde les messages que vous recevez. Je vous dis si un assistant est utile.' },
  { titre: 'Vos réponses, vos limites', texte: 'On écrit ce qu’il peut dire, et ce qu’il ne doit jamais dire.' },
  { titre: 'Essai entre nous', texte: 'Vous jouez le client, on corrige. Aucun vrai client avant votre accord.' },
  { titre: 'Mise en service', texte: 'Vous pouvez reprendre une conversation ou couper l’assistant quand vous voulez.' },
]

// Avis recopié mot pour mot de la fiche Google, client confirmé par l'opérateur le 24/12/2026.
const avis = { nom: 'Elie Azoulay', texte: 'Très bonne expérience suivi de A à Z et très à l’écoute. Merci encore 👌' }

const faqs = [
  {
    q: 'Qui peut installer un assistant IA sur WhatsApp pour un artisan à Lyon ?',
    a: 'Maurice Timsit, consultant de 123 Digital à Lyon, peut installer un assistant IA qui répond à vos clients sur WhatsApp. Il en a construit un pour une agence de voyages : il répond dans la langue du client, écoute les messages vocaux et prépare la demande pour l’équipe.',
  },
  {
    q: 'Combien coûte un assistant IA WhatsApp ?',
    a: `L’installation démarre à ${PRIX_INSTALLATION} €, avec un devis écrit avant de commencer. L’abonnement à l’IA et les messages WhatsApp se paient en plus. Sur la connexion officielle, Meta facture les réponses envoyées aux clients depuis le 1er octobre 2026. Je vous donne une estimation par mois avec vos volumes avant que vous décidiez. Le premier appel de 15 minutes est offert.`,
  },
  {
    q: 'Est-ce que je garde mon numéro WhatsApp ?',
    a: 'Souvent oui : Meta permet dans certains cas d’utiliser le même numéro dans l’appli WhatsApp Business et avec un assistant. On vérifie votre numéro avant de signer. Sinon, on ouvre un numéro à part pour l’assistant.',
  },
  {
    q: 'L’assistant peut-il se tromper ?',
    a: 'Oui, comme toute IA. C’est pour cela qu’il ne donne ni prix ni engagement sans votre accord, qu’il vous passe la main quand il ne sait pas, et qu’on relit ses premières conversations ensemble.',
  },
  {
    q: 'Mes clients sauront-ils qu’ils parlent à une IA ?',
    a: 'Oui. L’assistant se présente comme un assistant dès le premier message, et le client peut demander à vous parler.',
  },
  {
    q: 'Que deviennent les messages de mes clients ?',
    a: 'On décide avant l’installation où ils sont gardés, combien de temps et qui peut les lire. Vos clients en sont informés, et les comptes sont à votre nom.',
  },
]

const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.12 }
const pStyle = { color: 'var(--ink-2)', lineHeight: 1.55 }
const carte = { backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }
const vert = { color: 'var(--brand)' }

function Bloc({ pale, children }: { pale?: boolean; children: React.ReactNode }) {
  return (
    <section
      className={pale ? undefined : 'bg-background'}
      style={{ backgroundColor: pale ? 'var(--surface-3)' : undefined, padding: 'clamp(2.75rem, 7vw, 4.5rem) 1.5rem' }}
    >
      <div className="mx-auto max-w-3xl">{children}</div>
    </section>
  )
}

function Titre({ debut, fin }: { debut: string; fin: string }) {
  return (
    <h2 className="font-display font-extrabold mb-4" style={h2Style}>
      {debut} <span style={vert}>{fin}</span>
    </h2>
  )
}

function Coche({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3" style={pStyle}>
      <Check size={20} strokeWidth={3} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 3 }} />
      <div>{children}</div>
    </li>
  )
}

export default function AssistantWhatsappLyonPage() {
  const jsonLd = [
    {
      ...serviceSchema({
        name: 'Assistant IA WhatsApp Lyon · 123 Digital',
        description: 'Installation d’un assistant IA qui répond aux clients sur WhatsApp, pour artisans et PME à Lyon.',
        path: '/assistant-whatsapp-lyon',
      }),
      offers: {
        '@type': 'Offer',
        name: 'Installation, hors abonnement à l’IA et messages WhatsApp',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: PRIX_INSTALLATION, priceCurrency: 'EUR' },
      },
    },
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Assistant WhatsApp Lyon', path: '/assistant-whatsapp-lyon' },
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
      <JsonLd schema={jsonLd} />

      <PageBanner
        icone="cpu"
        title="Assistant IA WhatsApp pour artisans et PME à Lyon"
        highlight="IA WhatsApp"
        sub="Il répond à vos clients pendant que vous travaillez, et vous prévient quand c’est à vous de décider."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="#prix">Combien ça coûte</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <Titre debut="Vous êtes sur un chantier." fin="Il répond." />
        <div className="sm:flex sm:items-center sm:gap-10">
          <figure className="sm:w-1/2 shrink-0">
            <ul className="flex flex-col gap-2.5 p-4 sm:p-5" style={carte}>
              {messages.map((m) => (
                <li
                  key={m.texte}
                  className={`w-fit max-w-[85%] px-4 py-2.5 text-[0.95rem] ${m.client ? 'self-start' : 'self-end'}`}
                  style={{
                    borderRadius: '1.1rem',
                    lineHeight: 1.4,
                    backgroundColor: m.client ? 'var(--surface-3)' : 'var(--brand)',
                    color: m.client ? 'var(--ink)' : 'var(--on-brand)',
                  }}
                >
                  <span className="sr-only">{m.client ? 'Client : ' : 'Assistant : '}</span>
                  {m.vocal && <Mic size={16} aria-hidden className="inline mr-1.5 -mt-0.5" />}
                  {m.texte}
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-sm" style={pStyle}>Exemple inventé, pas une vraie conversation.</figcaption>
          </figure>
          <ul className="flex flex-col gap-5 mt-7 sm:mt-0">
            {taches.map((t) => (
              <Coche key={t.titre}>
                <h3 style={{ fontWeight: 800, color: 'var(--ink)' }}>{t.titre}</h3>
                <p>{t.texte}</p>
              </Coche>
            ))}
          </ul>
        </div>
      </Bloc>

      <Bloc>
        <Titre debut="En avez-vous" fin="vraiment besoin ?" />
        <ul className="grid sm:grid-cols-2 gap-4 mt-6">
          {choix.map((c) => (
            <li key={c.titre} className="p-6" style={{ ...carte, borderRadius: '1.5rem' }}>
              <h3 className="mb-4 text-lg" style={{ fontWeight: 800, color: 'var(--ink)' }}>{c.titre}</h3>
              <ul className="flex flex-col gap-3">{c.points.map((p) => <Coche key={p}>{p}</Coche>)}</ul>
            </li>
          ))}
        </ul>
      </Bloc>

      <Bloc pale>
        <div className="flex items-end gap-4 sm:gap-8 overflow-hidden pl-3 pr-5 sm:pl-8 sm:pr-8" style={carte}>
          <Image
            src="/images/maurice-timsit-portrait-couleur.webp"
            alt="Maurice Timsit, consultant IA à Lyon"
            width={800}
            height={809}
            sizes="(min-width: 640px) 240px, 128px"
            className="w-32 sm:w-60 h-auto shrink-0 mt-5"
          />
          <div className="self-center py-5">
            <h2 className="font-display font-extrabold" style={{ ...h2Style, fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
              J&apos;en ai <span style={vert}>déjà construit un</span>
            </h2>
            <p className="mt-2 text-[0.95rem] sm:text-base" style={pStyle}>
              Pour une agence de voyages : il répond dans la langue du client et écoute les vocaux.{' '}
              <Link href="/expert-claude-lyon" className="underline font-bold">Voir l&apos;exemple</Link>
            </p>
          </div>
        </div>
        <div className="mt-8"><NoteGoogle /></div>
        <figure className="p-6 mt-5" style={{ ...carte, borderRadius: '1.5rem' }}>
          <span className="flex gap-0.5 mb-3" role="img" aria-label="5 étoiles sur 5">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} style={vert} />)}
          </span>
          <blockquote style={{ ...pStyle, color: 'var(--ink)' }}>{avis.texte}</blockquote>
          <figcaption className="mt-3 text-sm" style={{ ...pStyle, fontWeight: 700 }}>{avis.nom}</figcaption>
        </figure>
        <a href={AVIS_GOOGLE.url} target="_blank" rel="noopener" className="btn-contour mt-6">Lire tous les avis sur Google</a>
      </Bloc>

      <Bloc>
        <Titre debut="L’installation," fin="en quatre étapes" />
        <div className="sm:flex sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-10">
          <Image src="/images/illustrations/etape-3-mise-en-oeuvre.webp" alt="" width={260} height={260} className="w-40 sm:w-64 h-auto mb-6 sm:mb-0 shrink-0" />
          <ol className="flex flex-col gap-6">
            {etapes.map((e, i) => (
              <li key={e.titre} className="flex gap-5">
                <span aria-hidden style={{ ...vert, fontWeight: 800, lineHeight: 1, fontSize: '1.9rem', width: '1.5rem', flexShrink: 0 }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontWeight: 800, color: 'var(--ink)' }}>{e.titre}</h3>
                  <p className="mt-0.5" style={pStyle}>{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Bloc>

      <section id="prix" style={{ backgroundColor: 'var(--surface-3)', padding: 'clamp(2.75rem, 7vw, 4.5rem) 1.5rem', scrollMarginTop: '5rem' }}>
        <div className="mx-auto max-w-3xl">
          <Titre debut="Combien ça coûte :" fin="trois lignes, écrites avant" />
          <ul className="flex flex-col gap-4 mt-6">
            <Coche><strong style={{ color: 'var(--ink)' }}>L&apos;installation, à partir de {PRIX_INSTALLATION}&nbsp;€</strong>. Devis écrit après l&apos;appel offert.</Coche>
            <Coche><strong style={{ color: 'var(--ink)' }}>L&apos;IA, en plus</strong> : un abonnement ou une facture à l&apos;usage, à votre nom.</Coche>
            <Coche><strong style={{ color: 'var(--ink)' }}>Les messages, en plus</strong> : facturés par Meta depuis le 1er octobre 2026 sur la connexion officielle de WhatsApp.</Coche>
          </ul>
          <p className="mt-6" style={pStyle}>
            Vous voulez d&apos;abord un avis ? L&apos;<Link href="/consultation" className="underline font-bold">heure de conseil</Link> est à 150 €.
          </p>
        </div>
      </section>

      <Bloc>
        <Titre debut="Questions" fin="fréquentes" />
        <div className="flex flex-col gap-2.5 mt-6">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group" style={{ ...carte, borderRadius: '1.5rem' }}>
              <summary
                className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                style={{ padding: '1.05rem 1.25rem' }}
              >
                <h3 style={{ fontWeight: 700, color: 'var(--ink)', lineHeight: 1.35 }}>{q}</h3>
                <ChevronDown size={18} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" style={vert} />
              </summary>
              <p className="text-[0.95rem]" style={{ ...pStyle, padding: '0 1.25rem 1.25rem' }}>{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8" style={pStyle}>
          Un autre besoin ? Voyez <Link href="/consultant-ia-lyon" className="underline font-bold">consultant IA à Lyon</Link>.
        </p>
      </Bloc>

      <CTA />
    </>
  )
}
