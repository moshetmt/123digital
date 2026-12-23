import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { BASE_URL, serviceSchema, breadcrumbSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'
import { AVIS_GOOGLE } from '@/lib/avis-google'

// Chiffres de la section « Preuves » relevés le 23/12/2026 dans ads-os : 24 agents, 236 scripts Python,
// 11 tâches Windows « Routine-* ». Ne rien écrire qui laisse croire à un lien officiel avec Anthropic.

export const metadata: Metadata = {
  title: 'Expert Claude à Lyon pour artisans et PME | 123 Digital',
  description:
    'Maurice Timsit installe Claude dans votre entreprise à Lyon : réglage sur vos dossiers, tâches automatisées, prise en main de l’équipe. Appel de 15 min offert.',
  alternates: { canonical: `${BASE_URL}/expert-claude-lyon` },
  openGraph: {
    title: 'Expert Claude à Lyon · 123 Digital',
    description: 'Installer Claude, automatiser vos tâches et former votre équipe sur vos vrais dossiers.',
    url: `${BASE_URL}/expert-claude-lyon`,
  },
}

const besoins = [
  {
    num: '01',
    title: 'Installer Claude chez vous',
    desc: 'On choisit la formule adaptée, je règle Claude sur votre métier : vos tarifs, vos modèles de devis, votre façon d’écrire. On décide aussi ensemble quelles données il peut lire et lesquelles restent dehors.',
  },
  {
    num: '02',
    title: 'Automatiser avec Claude Code',
    desc: 'Claude Code écrit et fait tourner des programmes. Je m’en sers pour construire l’outil qui vous manque : tri des demandes, préparation des réponses, rapports, fiches à imprimer.',
  },
  {
    num: '03',
    title: 'Former votre équipe',
    desc: 'Une prise en main sur vos dossiers du moment. Chacun repart avec ses consignes prêtes et sait repérer une réponse fausse.',
  },
]

const preuves = [
  {
    titre: 'Mon agence tourne avec Claude Code',
    desc: '24 agents spécialisés, plus de 200 scripts et 11 tâches programmées : contrôle des sites chaque jour, analyse des comptes Google Ads, suivi du référencement. Je relis et je décide, Claude exécute.',
    href: '/realisations',
    label: 'Voir les réalisations',
  },
  {
    titre: 'Un climatiseur de la métropole lyonnaise',
    desc: 'Chaque demande de devis du site arrive dans une feuille que le gérant lit sur son téléphone, avec un filtre qui écarte les envois suspects.',
    href: '/realisations/clim69',
    label: 'Voir le chantier Clim69',
  },
  {
    titre: 'Une association étudiante à Lyon',
    desc: 'Le formulaire gère les places aux repas et se ferme avant les fêtes. Les messages d’anniversaire sont préparés par un outil, puis envoyés par un humain.',
    href: '/realisations/habad-etudiants-lyon',
    label: 'Voir le chantier Habad Étudiants Lyon',
  },
  {
    titre: 'Des cours d’anglais pour esthéticiennes',
    desc: 'Un script produit les fiches de cours en PDF, prêtes à imprimer. L’enseignante change le contenu, la mise en page se refait seule.',
    href: '/realisations/cours-anglais-esthetique',
    label: 'Voir le chantier Cours 2.0',
  },
]

const etapes = [
  { num: '1', title: 'Appel de 15 minutes, offert', desc: 'Vous me racontez les tâches qui vous prennent vos soirées. Je vous dis si Claude peut les faire.' },
  { num: '2', title: 'Une tâche pour commencer', desc: 'On prend celle qui vous coûte le plus de temps. Le prix est écrit avant de démarrer.' },
  { num: '3', title: 'Réglage sur vos dossiers', desc: 'J’installe, vous testez sur de vrais cas, on corrige. Les comptes sont à votre nom.' },
  { num: '4', title: 'Prise en main', desc: 'Une séance avec l’équipe, un mode d’emploi court, et je reste joignable ensuite.' },
]

const faqs = [
  {
    q: 'Qui peut installer Claude dans une PME à Lyon ?',
    a: 'Maurice Timsit, consultant de 123 Digital, peut installer Claude chez les artisans et PME de Lyon : choix de la formule, réglage sur les documents de l’entreprise, automatisation d’une première tâche et prise en main par l’équipe. Il utilise Claude Code tous les jours pour faire tourner sa propre agence.',
  },
  {
    q: 'Combien coûte un expert Claude à Lyon ?',
    a: 'Le premier appel de 15 minutes est offert. L’heure de conseil coûte 150 €, déduits si vous commandez une autre formule sous 30 jours. Une installation ou une automatisation est chiffrée par écrit avant de commencer. L’abonnement à Claude se paie à part, directement à Anthropic.',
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
        sub="J’installe Claude dans votre entreprise, je le règle sur vos dossiers et je montre à votre équipe comment s’en servir. Un seul interlocuteur, Maurice Timsit."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="/realisations">Voir les réalisations</BannerCtaLine>
          </>
        }
      />

      {/* Réponse directe */}
      <section className="bg-background" style={{ backgroundColor: 'var(--surface-3)',  padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)' }}>
        <div className="mx-auto max-w-5xl">
          <h2
            className="font-display font-extrabold mb-6"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }}
          >
            Que fait un expert Claude<br />
            <span style={{ color: 'var(--brand)' }}>pour une PME à Lyon ?</span>
          </h2>
          <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: 'var(--ink-2)' }}>
            Il installe Claude, l&apos;intelligence artificielle d&apos;Anthropic, et le règle pour qu&apos;il travaille sur vos
            dossiers. Je suis Maurice Timsit, consultant digital à Lyon depuis 2017, et je fais tourner ma propre agence avec
            Claude Code tous les jours. Ma fiche Google affiche {AVIS_GOOGLE.note} sur{' '}
            <a href={AVIS_GOOGLE.url} target="_blank" rel="noopener noreferrer" className="underline">{AVIS_GOOGLE.nombre} avis</a>,
            tous services confondus. Pour un projet avec d&apos;autres outils, voyez la page{' '}
            <Link href="/consultant-ia-lyon" className="underline">consultant IA à Lyon</Link>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {besoins.map((item) => (
              <div
                key={item.num}
                className="rounded p-7"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }}
              >
                <div className="text-xs font-bold mb-4" style={{ color: 'var(--ink-3)', letterSpacing: '0.1em' }}>{item.num}</div>
                <h3 className="font-display font-extrabold text-base mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.01em' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preuves */}
      <section className="bg-background" style={{ backgroundColor: 'var(--surface-3)',  padding: '0 1.5rem 6rem' }}>
        <div className="mx-auto max-w-5xl">
          <h2
            className="font-display font-extrabold mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }}
          >
            Ce que j&apos;ai déjà construit<br />
            <span style={{ color: 'var(--brand)' }}>pour mon agence et pour mes clients</span>
          </h2>
          <p className="text-sm mb-10 max-w-3xl" style={{ color: 'var(--ink-2)' }}>
            Chaque chantier est raconté en détail dans les réalisations, avec ce qui a été construit, ce qui a cassé et ce qui a été refait.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {preuves.map((p) => (
              <div
                key={p.href + p.titre}
                className="flex flex-col rounded p-6"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }}
              >
                <h3 className="font-display font-extrabold text-base mb-2" style={{ color: 'var(--ink)', letterSpacing: '-0.01em' }}>{p.titre}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--ink-2)' }}>{p.desc}</p>
                <Link href={p.href} className="btn-contour mt-auto self-start">{p.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="bg-background" style={{ backgroundColor: 'var(--surface-3)',  padding: '0 1.5rem 6rem' }}>
        <div className="mx-auto max-w-5xl">
          <h2
            className="font-display font-extrabold mb-10"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }}
          >
            Comment se passe l&apos;installation de Claude ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {etapes.map((e) => (
              <div
                key={e.num}
                className="rounded p-6"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }}
              >
                <div className="text-xs font-bold mb-4" style={{ color: 'var(--ink-3)', letterSpacing: '0.1em' }}>ÉTAPE {e.num}</div>
                <h3 className="font-display font-extrabold text-base mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.01em' }}>{e.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{e.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services/automatisation-marketing" className="btn-contour">Automatisation marketing</Link>
            <Link href="/consultant-digital-lyon" className="btn-contour">Consultant digital à Lyon</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background" style={{ backgroundColor: 'var(--surface-3)',  padding: '0 1.5rem 8rem' }}>
        <div className="mx-auto max-w-3xl">
          <h2
            className="font-display font-extrabold mb-10"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }}
          >
            Questions fréquentes sur Claude en entreprise
          </h2>
          <div className="flex flex-col gap-4">
            {faqs.map(({ q, a }) => (
              <div
                key={q}
                className="rounded p-6"
                style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }}
              >
                <h3 className="font-display font-extrabold text-base mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.01em' }}>{q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
