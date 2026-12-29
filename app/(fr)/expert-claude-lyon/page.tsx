import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ChevronDown, Mic, Star } from 'lucide-react'
import { NoteGoogle } from '@/components/sections/NoteGoogle'
import { AVIS_GOOGLE } from '@/lib/avis-google'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { BASE_URL, serviceSchema, breadcrumbSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Chiffres de la section « Preuves » relevés le 23/12/2026 dans ads-os : 24 agents, 236 scripts Python,
// 11 tâches Windows « Routine-* ». Mise en page reprise de /referencement-ia (retour de l'opérateur du
// 23/12 : « il n'y a vraiment aucune image »). Ne rien écrire qui laisse croire à un lien officiel avec Anthropic.

export const metadata: Metadata = {
  title: 'Expert Claude à Lyon pour artisans et PME | 123 Digital',
  description:
    'Maurice Timsit installe Claude dans votre entreprise à Lyon : réglage sur vos dossiers, tâches automatisées, prise en main de l’équipe. Appel de 15 min offert.',
  alternates: { canonical: `${BASE_URL}/expert-claude-lyon` },
  ...partage({
    title: 'Expert Claude à Lyon · 123 Digital',
    description: 'Installer Claude, automatiser vos tâches et former votre équipe sur vos vrais dossiers.',
    path: '/expert-claude-lyon',
  }),
}

const gains = [
  { titre: 'Vos clients ont une réponse, même le soir', texte: 'Un assistant répond sur WhatsApp et vous prévient quand c’est à vous de décider.' },
  { titre: 'Vos devis sont prêts à relire', texte: 'Claude les prépare avec vos tarifs et vos modèles. Vous corrigez, vous envoyez.' },
  { titre: 'Vos demandes arrivent triées', texte: 'Tout au même endroit, sur votre téléphone, sans les envois suspects.' },
  { titre: 'Votre équipe sait s’en servir', texte: 'Une prise en main sur vos vrais dossiers, sans jargon.' },
]

const chiffres = [
  { chiffre: '24', texte: 'agents spécialisés' },
  { chiffre: '200+', texte: 'scripts' },
  { chiffre: '11', texte: 'tâches programmées' },
]

const chantiers = [
  {
    nom: 'Une appli de tournées à pied',
    href: '/realisations/appli-mivtsaim',
    image: '/images/realisations/appli-tournees-maquette.webp',
    alt: 'L’appli Mivtsaïm sur deux téléphones : choix du prénom et route de dix adresses inventées',
    texte: 'Dix adresses dans l’ordre de marche, l’itinéraire en un bouton, le résultat noté à chaque porte.',
  },
  {
    nom: 'Clim69, climatisation',
    href: '/realisations/clim69',
    image: '/images/realisations/clim69-2026-12-maquette.webp',
    alt: 'Site Clim69 sur ordinateur et téléphone',
    texte: 'Chaque demande de devis arrive dans une feuille que le gérant lit sur son téléphone.',
  },
]

// Conversation reconstituée, annoncée comme telle sous l'image. Jamais de vrai message de client ici.
const messages = [
  { client: true, texte: 'Bonjour, on cherche un chalet pour 8 personnes en février.' },
  { client: false, texte: 'Bonjour ! Pour quelles dates exactement, et quel budget avez-vous en tête ?' },
  { client: true, vocal: true, texte: 'Message vocal, 0:12' },
  { client: false, texte: 'C’est noté : 8 personnes, du 14 au 21 février. Je prépare votre devis, l’équipe le relit et vous répond.' },
]

// Avis recopiés mot pour mot de la fiche Google (relevé du 01/12/2026). Seulement des avis écrits par la
// personne elle-même : ne jamais citer ici un avis repris d'un modèle envoyé par WhatsApp.
const avis = [
  { nom: 'Heni Shaikewitz', texte: 'À Lyon, Maurice de 123digital s’occupe de nos affiches et de nos stories. Il comprend tout de suite ce qu’on recherche, même avec une simple explication par message, et le résultat arrive toujours rapidement. Un travail soigné, créatif et professionnel. Je recommande vivement !' },
  { nom: 'Elie Azoulay', texte: 'Très bonne expérience suivi de A à Z et très à l’écoute. Merci encore 👌' },
]

const etapes = [
  { titre: 'Appel de 15 minutes, offert', texte: 'Vous me racontez les tâches qui prennent vos soirées. Je vous dis si Claude peut les faire.' },
  { titre: 'Une tâche pour commencer', texte: 'Celle qui vous coûte le plus de temps. Le prix est écrit avant de démarrer.' },
  { titre: 'Réglage sur vos dossiers', texte: 'Vous testez sur de vrais cas, on corrige. Les comptes sont à votre nom.' },
  { titre: 'Prise en main', texte: 'Une séance avec l’équipe et un mode d’emploi court.' },
]

const faqs = [
  {
    q: 'Qui peut installer Claude dans une PME à Lyon ?',
    a: 'Maurice Timsit, consultant de 123 Digital, peut installer Claude chez les artisans et PME de Lyon : choix de la formule, réglage sur les documents de l’entreprise, automatisation d’une première tâche et prise en main par l’équipe. Il utilise Claude Code tous les jours pour faire tourner sa propre agence.',
  },
  {
    q: 'Combien coûte un expert Claude à Lyon ?',
    a: 'Le premier appel de 15 minutes est offert. L’heure de conseil est à prix fixe, annoncé pendant cet appel, et déduite si vous commandez une autre formule sous 30 jours. Une installation ou une automatisation est chiffrée par écrit avant de commencer. L’abonnement à Claude se paie à part, directement à Anthropic.',
  },
  {
    q: 'Claude ou ChatGPT pour mon entreprise ?',
    a: 'Cela dépend de la tâche et des outils que vous avez déjà. J’utilise surtout Claude pour les longs documents, la rédaction et les programmes. Le plus sûr est d’essayer les deux sur un de vos vrais dossiers avant de payer un abonnement à toute l’équipe.',
  },
  {
    q: 'Qu’est-ce que Claude Code, et est-ce utile si je ne suis pas informaticien ?',
    a: 'Claude Code est l’outil d’Anthropic qui écrit et lance des programmes à partir d’une consigne en français. Vous n’avez pas à l’utiliser vous-même : je construis l’outil avec, et vous recevez quelque chose de simple, comme une feuille, un formulaire ou un message prêt à envoyer.',
  },
  {
    q: 'Êtes-vous partenaire officiel d’Anthropic ?',
    a: 'Non. Je suis un consultant indépendant, sans lien avec Anthropic, l’éditeur de Claude. Je ne suis pas non plus un organisme certifié Qualiopi : la prise en main fait partie d’une mission et n’est pas finançable par un OPCO.',
  },
  {
    q: 'Mes données restent-elles confidentielles ?',
    a: 'On le règle avant de commencer : quelle formule, quels réglages de confidentialité, quels documents Claude peut lire. Les dossiers sensibles restent dehors tant que ce point n’est pas tranché par écrit.',
  },
]

const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.12 }
const pStyle = { color: 'var(--ink-2)', lineHeight: 1.55 }
const carte = { backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }
const vert = { color: 'var(--brand)' }
const chiffreStyle = { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--brand-strong)' }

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

/** Illustration de la charte : à droite du texte sur ordinateur, sous le titre sur téléphone. */
function AvecImage({ src, children }: { src: string; children: React.ReactNode }) {
  return (
    <div className="sm:flex sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-10">
      <Image src={src} alt="" width={260} height={260} className="w-40 sm:w-64 h-auto mb-6 sm:mb-0 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

function Titre({ debut, fin }: { debut: string; fin: string }) {
  return (
    <h2 className="font-display font-extrabold mb-4" style={h2Style}>
      {debut} <span style={vert}>{fin}</span>
    </h2>
  )
}

export default function ExpertClaudeLyonPage() {
  const jsonLd = [
    serviceSchema({
      name: 'Expert Claude Lyon · 123 Digital',
      description: 'Installation de Claude, automatisation avec Claude Code et prise en main par l’équipe, pour artisans et PME à Lyon.',
      path: '/expert-claude-lyon',
    }),
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Expert Claude Lyon', path: '/expert-claude-lyon' },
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
        title="Expert Claude à Lyon pour artisans et PME"
        highlight="Claude à Lyon"
        sub="Vos réponses aux clients, vos devis et vos rapports sont préparés pour vous. Vous gardez le dernier mot."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="/realisations">Voir les réalisations</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <div className="flex items-end gap-4 sm:gap-8 overflow-hidden pl-3 pr-5 sm:pl-8 sm:pr-8" style={carte}>
          <Image
            src="/images/maurice-timsit-portrait-couleur.webp"
            alt="Maurice Timsit, consultant Claude et IA à Lyon"
            width={800}
            height={809}
            sizes="(min-width: 640px) 240px, 128px"
            className="w-32 sm:w-60 h-auto shrink-0 mt-5"
          />
          <div className="self-center py-5">
            <h2 className="font-display font-extrabold" style={{ ...h2Style, fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
              Vous me parlez <span className="whitespace-nowrap" style={vert}>à moi</span>
            </h2>
            <p className="mt-2 text-[0.95rem] sm:text-base" style={pStyle}>
              <strong style={{ color: 'var(--ink)' }}>Maurice Timsit</strong>, consultant à Lyon depuis 2017. Mon agence
              tourne avec Claude Code.
            </p>
          </div>
        </div>
      </Bloc>

      <Bloc>
        <Titre debut="Vous relisez, vous validez." fin="Claude fait le reste." />
        <p className="mb-6" style={pStyle}>
          Un expert Claude installe l&apos;intelligence artificielle d&apos;Anthropic dans votre PME et la règle sur vos
          dossiers. Voici ce que vous y gagnez.
        </p>
        <AvecImage src="/images/illustrations/service-automatisation-marketing.webp">
          <ul className="flex flex-col gap-5">
            {gains.map((l) => (
              <li key={l.titre} className="flex gap-3.5">
                <Check size={22} strokeWidth={3} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 1 }} />
                <div style={pStyle}>
                  <h3 style={{ fontWeight: 800, color: 'var(--ink)' }}>{l.titre}</h3>
                  <p>{l.texte}</p>
                </div>
              </li>
            ))}
          </ul>
        </AvecImage>
      </Bloc>

      <Bloc pale>
        <Titre debut="Un assistant WhatsApp" fin="pour une agence de voyages" />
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
            <figcaption className="mt-3 text-sm" style={pStyle}>Exemple reconstitué, pas une vraie conversation.</figcaption>
          </figure>
          <ul className="flex flex-col gap-4 mt-7 sm:mt-0">
            {[
              'Il répond dans la langue du client.',
              'Il écoute les messages vocaux.',
              'Il pose les questions qui manquent et prépare le devis.',
              'L’équipe valide les messages importants avant l’envoi.',
            ].map((l) => (
              <li key={l} className="flex gap-3.5" style={{ ...pStyle, color: 'var(--ink)', fontWeight: 600 }}>
                <Check size={20} strokeWidth={3} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 3 }} />
                {l}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/assistant-whatsapp-lyon" className="btn-contour mt-7">Un assistant WhatsApp pour mon entreprise</Link>
        <p className="mt-6" style={pStyle}>
          Pour vos devis et vos mails, voyez{' '}
          <Link href="/agent-ia-lyon" className="underline font-bold">agent IA pour PME</Link>. Pour apprendre vous-même,{' '}
          <Link href="/formation-claude-lyon" className="underline font-bold">formation Claude pour dirigeants</Link>.
        </p>
      </Bloc>

      <Bloc>
        <Titre debut="Aussi construits" fin="avec Claude" />
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-9 mt-6">
          {chantiers.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="block">
                <Image
                  src={c.image}
                  alt={c.alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 640px) 372px, 100vw"
                  className="w-full h-auto"
                  style={{ borderRadius: '1.25rem' }}
                />
                <span className="block mt-3 underline font-bold" style={{ color: 'var(--ink)' }}>{c.nom}</span>
              </Link>
              <p className="mt-1" style={pStyle}>{c.texte}</p>
            </li>
          ))}
        </ul>
      </Bloc>

      <Bloc pale>
        <Titre debut="Mon agence" fin="tourne avec Claude Code" />
        <p className="mb-6" style={pStyle}>
          Contrôle des sites chaque jour, analyse Google Ads, suivi du référencement. Claude exécute, je relis et je décide.
        </p>
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {chiffres.map((c) => (
            <li key={c.texte} className="px-2 py-5 text-center" style={{ ...carte, borderRadius: '1.25rem' }}>
              <span className="block mb-2" style={{ ...chiffreStyle, fontSize: 'clamp(1.6rem, 6vw, 2.4rem)' }}>{c.chiffre}</span>
              <span className="block text-sm" style={pStyle}>{c.texte}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm" style={pStyle}>Relevé du 23 décembre 2026.</p>
      </Bloc>

      <Bloc>
        <Titre debut="Avis" fin="Google" />
        <NoteGoogle />
        <ul className="grid sm:grid-cols-2 gap-4 mt-6 items-start">
          {avis.map((a) => (
            <li key={a.nom} className="p-6" style={{ ...carte, borderRadius: '1.5rem' }}>
              <span className="flex gap-0.5 mb-3" role="img" aria-label="5 étoiles sur 5">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} style={vert} />)}
              </span>
              <blockquote style={{ ...pStyle, color: 'var(--ink)' }}>{a.texte}</blockquote>
              <p className="mt-3 text-sm" style={{ ...pStyle, fontWeight: 700 }}>{a.nom}</p>
            </li>
          ))}
        </ul>
        <a href={AVIS_GOOGLE.url} target="_blank" rel="noopener" className="btn-contour mt-6">Lire tous les avis sur Google</a>
      </Bloc>

      <Bloc pale>
        <Titre debut="L’installation," fin="en quatre étapes" />
        <AvecImage src="/images/illustrations/etape-3-mise-en-oeuvre.webp">
          <ol className="flex flex-col gap-6">
            {etapes.map((e, i) => (
              <li key={e.titre} className="flex gap-5">
                <span aria-hidden style={{ ...chiffreStyle, color: 'var(--brand)', fontSize: '1.9rem', width: '1.5rem', flexShrink: 0 }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontWeight: 800, color: 'var(--ink)' }}>{e.titre}</h3>
                  <p className="mt-0.5" style={pStyle}>{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </AvecImage>
        <p className="mt-8" style={pStyle}>
          Un projet avec d&apos;autres outils ? Voyez{' '}
          <Link href="/consultant-ia-lyon" className="underline font-bold">consultant IA à Lyon</Link> ou{' '}
          <Link href="/services/automatisation-marketing" className="underline font-bold">automatisation marketing</Link>.
        </p>
      </Bloc>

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
      </Bloc>

      <CTA />
    </>
  )
}
