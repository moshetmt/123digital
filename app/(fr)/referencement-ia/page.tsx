import type { Metadata } from 'next'
import Image from 'next/image'
import { partage } from '@/lib/seo'
import Link from 'next/link'
import { Bot, Check, ChevronDown, MapPin, MessageSquareText, Search } from 'lucide-react'
import { NoteGoogle } from '@/components/sections/NoteGoogle'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'
import { consultationParSlug, formatPrix, APPEL_OFFERT } from '@/data/consultations'

// Page « référencement IA / GEO » demandée par l'opérateur le 25/10/2026 (« consultant SEO IA,
// on doit créer une page et être l'expert »). Page nationale, pas géographique (règle du 12/10).
// Demande (Keyword Planner, France, 25/10) : geo seo 2 900, agence geo 1 600, seo ia 480,
// référencement ia 390, consultant geo 210, référencement chatgpt 170, « consultant seo ia » : 0.
// SERP du 25/10 : « geo seo » = Generative Engine Optimization (pas le SEO local).
// Ne cannibalise pas /consultant-ia-lyon (projets IA, automatisation, formation).
// 22/12/2026 (oui de l'opérateur) : page d'achat « Consultant GEO », audit = l'heure de conseil
// à 150 €. Preuve client ANONYME : ne jamais nommer le client ni son secteur (décision du 20/08),
// le portfolio public suffirait à le reconnaître. Source : GA4, 23/09 au 21/12/2026, taux de
// SESSIONS avec prise de contact (15 sur 53 contre 7,1 % de 365), pas le nombre d'événements.
// Chiffres d'études = sources visibles en bas de page.

const PATH = '/referencement-ia'
const CONSEIL = consultationParSlug('heure-de-conseil')
const PLAN = consultationParSlug('plan-90-jours')
const TITLE = `Consultant GEO et référencement IA, dès ${formatPrix(CONSEIL.prix)} | 123 Digital`
const DESCRIPTION = `Consultant GEO indépendant : je mesure si ChatGPT, Gemini, Claude et Perplexity citent votre entreprise, puis je corrige ce qui l’en écarte. Audit de citation à ${formatPrix(CONSEIL.prix)}.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: TITLE, description: DESCRIPTION, path: PATH }),
}

const SOURCES = [
  { label: 'Ahrefs, « 1 mois d’AI Overviews en France et déjà −23,1 % de taux de clics », 2026', href: 'https://ahrefs.com/fr/blog/baisse-clics-ai-overviews-france/' },
  { label: 'Zarla, « AI Visibility Index », août 2026 (1 851 entreprises locales)', href: 'https://www.zarla.com/guides/ai-visibility-index' },
  { label: 'LYVIA, « Baromètre 2026 : 37,7 % des PME françaises sont invisibles pour l’IA », août 2026', href: 'https://lyv-ia.com/articles/barometre-visibilite-ia-pme-2026' },
  { label: 'Leptidigital, étude Similarweb sur les marques citées par ChatGPT', href: 'https://www.leptidigital.fr/webmarketing/seo/etude-geo-marques-citees-chatgpt-plus-de-visites-90829/' },
  { label: 'Journal du Net, « GEO : comment suivre et optimiser sa visibilité IA »', href: 'https://www.journaldunet.com/seo/1555503-geo-comment-suivre-et-optimiser-sa-visibilite-ia/' },
]

const faqs = [
  {
    q: 'Combien coûte un consultant GEO ?',
    a: `L’audit de citation coûte ${formatPrix(CONSEIL.prix)} : le relevé sur quatre IA, une heure d’échange et un compte rendu d’une page. Pour une feuille de route complète sur 90 jours, comptez ${formatPrix(PLAN.prix)}. Les ${formatPrix(CONSEIL.prix)} sont déduits si vous commandez le plan sous 30 jours.`,
  },
  {
    q: 'Qu’est-ce que le référencement IA, ou GEO ?',
    a: 'Le GEO (Generative Engine Optimization) est le travail qui fait citer votre entreprise dans les réponses de ChatGPT, Gemini, Perplexity et des réponses IA de Google. Le SEO vise une place dans la liste des résultats ; le GEO vise une place dans la réponse écrite par l’IA.',
  },
  {
    q: 'Le GEO remplace-t-il le SEO ?',
    a: 'Non. ChatGPT et les réponses IA de Google cherchent sur le web avant de répondre, et s’appuient sur les pages que les moteurs connaissent. Un site absent de Google a peu de chances d’être lu. Et même bien placé, rien n’est acquis : dans l’étude Zarla d’août 2026, moins de la moitié des entreprises déjà dans les 20 premiers résultats Google étaient citées par une IA.',
  },
  {
    q: 'Peut-on payer pour être recommandé par ChatGPT ?',
    a: 'Non, il n’existe pas d’emplacement payant dans une réponse de ChatGPT à une question comme « quel est le meilleur consultant à Lyon ». Ce qui fait la différence : votre place sur Google, vos avis, les sites tiers qui parlent de vous et des pages qui répondent exactement à la question posée.',
  },
  {
    q: 'Comment savoir si ChatGPT parle de mon entreprise ?',
    a: 'On pose les questions de vos clients, toujours les mêmes, à plusieurs IA, plusieurs fois, et on note qui est cité et sur quelles sources. Une seule réponse ne prouve rien : les IA changent de réponse d’un jour à l’autre, il faut répéter le relevé sur plusieurs semaines.',
  },
  {
    q: 'Combien de temps pour être cité par une IA ?',
    a: 'Il faut d’abord que Google vous classe et que d’autres sites parlent de vous, ce qui prend plusieurs mois. Les corrections techniques, comme laisser les robots des IA lire votre site, se font en un jour. Je ne garantis aucune citation : je mesure et je vous montre l’évolution.',
  },
]

// Mise en page à survoler (retour de l'opérateur du 22/12 : « mur de mots, pas scannable »),
// sur le modèle de la page copropriété de clim69.fr : une idée par ligne, un chiffre ou un gras
// en tête, fonds alternés. Pas de « lire la suite ». Les réponses de la FAQ restent dans le HTML.

const AUDIT = [
  { titre: 'Cinq questions de vos clients', texte: 'posées à ChatGPT, Gemini, Claude et Perplexity.' },
  { titre: 'Qui est cité à votre place', texte: 'et sur quels sites l’IA l’a trouvé.' },
  { titre: 'Une heure ensemble', texte: 'en visio ou au téléphone.' },
  { titre: 'Un compte rendu d’une page', texte: 'sous 48 h, avec vos trois priorités.' },
]

const CRITERES = [
  { icone: Search, titre: 'Être déjà sur Google', chiffre: '43,65 %', texte: 'des entreprises du top 20 Google sont citées par au moins une IA.' },
  { icone: MessageSquareText, titre: 'Avoir beaucoup d’avis', chiffre: '444 avis', texte: 'en médiane chez les entreprises citées, contre 192 chez les autres.' },
  { icone: Bot, titre: 'Exister sur plusieurs IA', chiffre: '9,8 %', texte: 'seulement sont citées par ChatGPT et par Google à la fois.' },
  { icone: MapPin, titre: 'Avoir un nom clair', chiffre: '2,5 fois', texte: 'plus de chances d’être visité quand ChatGPT vous cite, souvent en cherchant votre nom.' },
]

const BAISSES = [
  { chiffre: '−8,8 %', texte: 'de clics, tous sites' },
  { chiffre: '−12,3 %', texte: 'de clics, sites en .fr' },
  { chiffre: '−23,1 %', texte: 'de taux de clic, sites les plus exposés' },
]

const RELEVE = [
  { ia: 'ChatGPT', resultat: 'Cité, 3e nom', cite: true },
  { ia: 'Claude', resultat: 'Pas encore', cite: false },
  { ia: 'Gemini', resultat: 'Pas encore', cite: false },
  { ia: 'Perplexity', resultat: 'Pas encore', cite: false },
]

const ETAPES = [
  { titre: 'Mesurer', texte: 'Les mêmes questions, posées à plusieurs IA. Je note qui est cité et d’où vient l’information.' },
  { titre: 'Ouvrir votre site aux IA', texte: 'Robots autorisés, pages connues de Google, données cohérentes avec votre fiche.' },
  { titre: 'Répondre avec les mots du client', texte: 'Une page par question qui compte, la réponse dans les deux premières phrases.' },
  { titre: 'Faire parler de vous ailleurs', texte: 'Avis réguliers, annuaires que les IA lisent, classements, partenaires.' },
  { titre: 'Suivre dans le temps', texte: 'Je repose les mêmes questions et je vous montre ce qui a bougé.' },
]

// Vrais sites en ligne. Mishpacha n'y figure pas : la preuve ChatGPT de cette page est anonyme.
const SITES = [
  { nom: 'Clim69', slug: 'clim69' },
  { nom: 'A+ Audition', slug: 'aplus-audition', image: 'aplusaudition' },
]

const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.12 }
const pStyle = { color: 'var(--ink-2)', lineHeight: 1.55 }
const carte = { backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }
const vert = { color: 'var(--brand)' }
const chiffreStyle = { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--brand-strong)' }

function Bloc({ id, pale, children }: { id?: string; pale?: boolean; children: React.ReactNode }) {
  return (
    <section
      id={id}
      className={pale ? undefined : 'bg-background'}
      style={{ backgroundColor: pale ? 'var(--surface-3)' : undefined, padding: 'clamp(2.75rem, 7vw, 4.5rem) 1.5rem', scrollMarginTop: '4rem' }}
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

export default function ReferencementIaPage() {
  const jsonLd = [
    {
      ...serviceSchema({
        name: 'Référencement IA (GEO)',
        description:
          'Visibilité d’une entreprise dans les réponses de ChatGPT, Gemini, Perplexity et des réponses IA de Google : mesure, technique, contenu, avis et mentions tierces.',
        path: PATH,
      }),
      offers: {
        '@type': 'Offer',
        name: 'Audit de citation IA',
        price: String(CONSEIL.prix),
        priceCurrency: 'EUR',
        url: `${BASE_URL}${PATH}#audit`,
        availability: 'https://schema.org/InStock',
      },
    },
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Référencement IA', path: PATH },
    ]),
    faqPageSchema(faqs.map(({ q, a }) => ({ question: q, answer: a }))),
  ]

  return (
    <>
      <JsonLd schema={jsonLd} />

      <PageBanner
        icone="search"
        title="Consultant GEO et référencement IA : soyez cité par ChatGPT"
        highlight="soyez cité par ChatGPT"
        sub="Vos clients demandent à une IA avant d’ouvrir un site. Je fais entrer votre entreprise dans la réponse."
        points={['Mesure sur 4 IA', 'Compte rendu sous 48 h', `Prix fixe : ${formatPrix(CONSEIL.prix)}`]}
        actions={
          <>
            <BannerCta href="/audit-gratuit">{APPEL_OFFERT}</BannerCta>
            <BannerCtaLine href="#audit">Voir l’audit</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <div className="sm:flex sm:items-center sm:gap-12">
          <Image
            src="/images/maurice-timsit-portrait.jpg"
            alt="Maurice Timsit, consultant GEO et SEO à Lyon"
            width={1000}
            height={1250}
            sizes="(min-width: 640px) 320px, 100vw"
            className="w-full sm:w-80 h-auto mb-7 sm:mb-0 shrink-0"
            style={{ borderRadius: 'var(--radius)' }}
          />
          <div>
            <Titre debut="Vous me parlez" fin="à moi" />
            <p style={pStyle}>
              <strong style={{ color: 'var(--ink)' }}>Maurice Timsit</strong>, consultant indépendant à Lyon depuis 2017.
            </p>
            <p className="mt-3 mb-5" style={pStyle}>Je pose les questions aux IA, je lis les réponses et je vous dis quoi corriger.</p>
            <NoteGoogle />
          </div>
        </div>
      </Bloc>

      <Bloc>
        <Titre debut="ChatGPT amène des clients." fin="Je l’ai mesuré." />
        <p className="mb-6" style={pStyle}>Visites qui finissent par une prise de contact, sur un site que j’ai construit :</p>
        <dl className="p-6 sm:p-8 flex flex-col gap-6" style={carte}>
          {[
            { source: 'Venues de ChatGPT', taux: 28, detail: '15 contacts sur 53 visites', plein: true },
            { source: 'Venues de Google', taux: 7, detail: 'sur 365 visites', plein: false },
          ].map((l) => (
            <div key={l.source}>
              <dt style={{ fontWeight: 700, color: 'var(--ink)' }}>{l.source}</dt>
              <dd>
                <span className="flex items-center gap-3 my-2">
                  <span aria-hidden className="h-5 rounded-full" style={{ width: `${l.taux * 2.4}%`, backgroundColor: l.plein ? 'var(--brand)' : 'var(--brand-line)' }} />
                  <span style={{ ...chiffreStyle, fontSize: '1.9rem' }}>{l.taux} %</span>
                </span>
                <span className="text-sm" style={pStyle}>{l.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5" style={{ ...pStyle, color: 'var(--ink)', fontWeight: 700 }}>
          Quatre fois plus de contacts par visite.
        </p>
        <p className="mt-1 text-sm" style={pStyle}>
          Un seul site, peu de visites : un constat, pas une promesse. Google Analytics, du 23 septembre au 21 décembre
          2026, visiteurs ayant accepté la mesure.
        </p>
      </Bloc>

      <Bloc id="audit" pale>
        <Titre debut="L’audit de citation," fin={formatPrix(CONSEIL.prix)} />
        <p className="mb-6" style={pStyle}>Une heure de conseil sur une seule question : les IA parlent-elles de vous ?</p>
        <AvecImage src="/images/illustrations/etape-1-appel.webp">
        <ul className="flex flex-col gap-5 mb-7">
          {AUDIT.map((l) => (
            <li key={l.titre} className="flex gap-3.5">
              <Check size={22} strokeWidth={3} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 1 }} />
              <span style={pStyle}>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>{l.titre}</strong>
                {l.texte}
              </span>
            </li>
          ))}
        </ul>
        <Link href="/consultation#heure-de-conseil" className="btn-plein">Voir la consultation</Link>
        </AvecImage>
      </Bloc>

      <Bloc>
        <Titre debut="Le GEO," fin="c’est quoi ?" />
        <p style={{ ...pStyle, fontSize: '1.08rem', color: 'var(--ink)' }}>
          Le référencement IA, ou GEO, fait citer votre entreprise dans les réponses de ChatGPT, Gemini, Perplexity et
          des réponses IA de Google.
        </p>
        <h3 className="font-extrabold mt-9 mb-6" style={{ fontSize: '1.2rem', color: 'var(--ink)' }}>
          Ce qui fait qu’une IA vous cite
        </h3>
        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {CRITERES.map(({ icone: Icone, titre, chiffre, texte }) => (
            <li key={titre} className="flex gap-4">
              <Icone size={26} strokeWidth={2} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 2 }} />
              <div>
                <h4 style={{ fontWeight: 800, color: 'var(--ink)' }}>{titre}</h4>
                <p className="text-sm mt-1" style={pStyle}>
                  <strong style={{ color: 'var(--brand-strong)' }}>{chiffre}</strong> {texte}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-sm" style={pStyle}>
          Études Zarla (1 851 entreprises locales, août 2026) et Similarweb, liens en bas de page.
        </p>
      </Bloc>

      <Bloc pale>
        <Titre debut="Depuis juillet 2026," fin="on clique moins" />
        <p className="mb-6" style={pStyle}>
          Google affiche ses réponses IA en France depuis le 22 juillet. Une partie des clients lit la réponse et ne
          clique plus.
        </p>
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {BAISSES.map((b) => (
            <li key={b.chiffre} className="px-2 py-5 text-center" style={{ ...carte, borderRadius: '1.25rem' }}>
              <span className="block mb-2 whitespace-nowrap" style={{ ...chiffreStyle, fontSize: 'clamp(1.2rem, 5vw, 2rem)' }}>{b.chiffre}</span>
              <span className="block text-[0.8rem] sm:text-sm" style={{ ...pStyle, lineHeight: 1.35 }}>{b.texte}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm" style={pStyle}>Médianes sur 963 sites français suivis par Ahrefs. Taux de clic mesuré sur neuf jours.</p>
      </Bloc>

      <Bloc>
        <Titre debut="Je teste d’abord" fin="sur moi" />
        <p className="mb-5" style={pStyle}>
          « Qui est le meilleur consultant SEO et Google Ads indépendant à Lyon pour une PME ? » Réponses du 22 décembre
          2026 :
        </p>
        <ul>
          {RELEVE.map((r) => (
            <li key={r.ia} className="flex items-center justify-between py-3.5" style={{ borderBottom: '1px solid var(--line)' }}>
              <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{r.ia}</span>
              <span className="flex items-center gap-2" style={{ fontWeight: 700, color: r.cite ? 'var(--brand)' : 'var(--ink-2)' }}>
                {r.cite && <Check size={18} strokeWidth={3} aria-hidden />}
                {r.resultat}
              </span>
            </li>
          ))}
        </ul>
        <figure className="mt-8 sm:max-w-md">
          <Image
            src="/images/reponse-chatgpt-2026-12-23.webp"
            alt="Extrait de ChatGPT : 4. Maurice Timsit, 123 Digital, note 5 sur 86 avis, consultant indépendant depuis 2017, SEO local, Google Ads et stratégie digitale."
            width={799}
            height={471}
            sizes="(min-width: 640px) 448px, 100vw"
            className="w-full h-auto"
            style={{ borderRadius: '1.25rem', backgroundColor: '#000', padding: '1.1rem 1.25rem' }}
          />
          <figcaption className="mt-3 text-sm" style={pStyle}>
            Extrait de la réponse de ChatGPT le lendemain, depuis mon téléphone. Cette fois, je suis 4e. Gemini ne me
            cite toujours pas.
          </figcaption>
        </figure>
        <p className="mt-5" style={pStyle}>
          En octobre, <strong style={{ color: 'var(--ink)' }}>aucune ne me citait</strong> sur ce type de question. Sur la
          question nationale du consultant GEO, je suis encore absent des quatre.
        </p>
      </Bloc>

      <Bloc pale>
        <Titre debut="Ma méthode," fin="en cinq étapes" />
        <AvecImage src="/images/illustrations/etape-3-mise-en-oeuvre.webp">
        <ol className="flex flex-col gap-6">
          {ETAPES.map((e, i) => (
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
      </Bloc>

      <Bloc>
        <Titre debut="Et après" fin="l’audit ?" />
        <p className="mb-5" style={pStyle}>Vous corrigez seul, avec votre prestataire ou avec moi.</p>
        <ul className="flex flex-col gap-4">
          {[
            <><Link href="/consultation#plan-90-jours" className="underline font-bold">Plan digital 90 jours</Link> : {formatPrix(PLAN.prix)}, moins les {formatPrix(CONSEIL.prix)} de l’audit sous 30 jours.</>,
            <><Link href="/services/seo" className="underline font-bold">SEO et référencement</Link> : la base du GEO.</>,
            <><Link href="/consultant-ia-lyon" className="underline font-bold">Consultant IA à Lyon</Link> : automatiser ou former vos équipes.</>,
          ].map((ligne, i) => (
            <li key={i} className="flex gap-3.5" style={pStyle}>
              <Check size={20} strokeWidth={3} aria-hidden style={{ ...vert, flexShrink: 0, marginTop: 3 }} />
              <span>{ligne}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8" style={pStyle}>
          <strong style={{ color: 'var(--ink)' }}>Je ne garantis aucune citation.</strong> Personne ne contrôle la réponse
          d’une IA. Je mesure, je corrige, je vous montre.
        </p>
        <h3 className="font-extrabold mt-10 mb-5" style={{ fontSize: '1.2rem', color: 'var(--ink)' }}>
          Des sites que j’ai construits
        </h3>
        <ul className="grid sm:grid-cols-2 gap-6">
          {SITES.map((s) => (
            <li key={s.slug}>
              <Link href={`/realisations/${s.slug}`} className="block">
                <Image
                  src={`/images/realisations/${s.image ?? s.slug}-maquette.webp`}
                  alt={`Site ${s.nom} sur ordinateur et téléphone`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 640px) 372px, 100vw"
                  className="w-full h-auto"
                  style={{ borderRadius: '1.25rem' }}
                />
                <span className="block mt-2.5 underline font-bold" style={{ color: 'var(--ink)' }}>{s.nom}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>

      <Bloc pale>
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
        <h2 className="font-extrabold mt-12 mb-3" style={{ fontSize: '1rem', color: 'var(--ink)' }}>Sources</h2>
        <ul className="flex flex-col gap-2 text-sm" style={pStyle}>
          {SOURCES.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener" className="underline">{s.label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm" style={pStyle}>
          Par Maurice Timsit, <Link href="/lyon" className="underline">consultant SEO à Lyon</Link>. Mis à jour le 22 décembre 2026.
        </p>
      </Bloc>

      <CTA />
    </>
  )
}
