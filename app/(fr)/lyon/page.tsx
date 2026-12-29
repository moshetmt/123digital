import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import Link from 'next/link'
import Image from 'next/image'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqListe } from '@/components/sections/FaqListe'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { GrilleCartes } from '@/components/sections/Grilles'
import { NoteGoogle } from '@/components/sections/NoteGoogle'
import { ProchainCreneau } from '@/components/sections/ProchainCreneau'
import { Consultations } from '@/components/sections/Consultations'
import { CTA } from '@/components/sections/CTA'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { villesARA, villeInsights } from '@/data/villes'
import { estIndexable } from '@/data/indexation'
import { services } from '@/data/services'
import { secteurs } from '@/data/secteurs'

// Fusion Lyon du 07/12/2026 (décision de Moshé, rapport ads-os 06-reports/2026-12-02-search-console-cannibalisation.md).
// /lyon est la page que Google montre sur « consultant seo lyon » (17e place) : elle devient LA page
// « Consultant SEO à Lyon ». Elle reprend le portrait, le créneau, la note Google et la FAQ de
// l'ancienne page SEO (301 vers ici) et garde ses liens vers services, secteurs et villes.
// Route statique : elle prend le pas sur app/(fr)/[ville]/page.tsx, qui sert les autres villes.
// Mot « agence » repris le 29/12/2026 (réponse de Moshé du 28/12) : retiré du titre le 07/12, la page a perdu
// les recherches « agence … lyon » (rapport ads-os 06-reports/2026-12-26-baisse-affichages-google.md).
// Toujours dire que l'agence tient en une personne.
// Aucun montant (28/12/2026) : le prix se donne à l’appel. Aucun chiffre client, « depuis 2017 » parle de la personne.
// Le localBusiness est déjà posé par le layout racine : pas de doublon ici.

const PATH = '/lyon'
const TITLE = 'Consultant SEO et agence digitale à Lyon | 123 Digital'
const DESCRIPTION =
  '123 Digital, agence digitale d’une seule personne à Lyon : SEO, site web, Google Ads. Vous parlez à Maurice Timsit, qui fait le travail. Appel de 15 min offert.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: TITLE, description: DESCRIPTION, path: PATH }),
}

const faqs = [
  {
    q: 'Pourquoi un consultant SEO plutôt qu’une agence à Lyon ?',
    a: 'Avec un consultant, la personne qui vous répond au téléphone est celle qui travaille sur votre site. Une agence ajoute un chef de projet entre vous et le travail, ce qui se justifie pour un gros site e-commerce ou plusieurs marques. Pour un artisan, un commerce ou une PME lyonnaise, un consultant suffit dans la grande majorité des cas.',
  },
  {
    q: 'Combien coûte un consultant SEO à Lyon ?',
    a: 'Le premier appel de 15 minutes est offert. Le prix de l’heure de conseil, de l’audit SEO ou de l’accompagnement mensuel (engagement de 3 mois) se donne pendant cet appel, avant tout engagement. Les formules sont sur la page du service SEO.',
  },
  {
    q: 'En combien de temps mon entreprise apparaît-elle sur Google à Lyon ?',
    a: 'Comptez 3 à 6 mois selon la concurrence sur votre métier et votre quartier. La fiche Google bouge souvent plus tôt que le site. Je ne garantis aucune position : je vous montre chaque mois l’évolution dans Search Console.',
  },
  {
    q: 'Faut-il une page par arrondissement ou par commune de la Métropole ?',
    a: 'Seulement là où vous travaillez vraiment et où vous avez quelque chose à raconter : des chantiers, des clients, des photos. Des pages identiques où seul le nom du quartier change sont traitées comme des doublons par Google.',
  },
  {
    q: 'Le référencement sur Google suffit-il, maintenant que les gens demandent à ChatGPT ?',
    a: 'C’est la base : ChatGPT et les réponses IA de Google cherchent sur le web avant de répondre, et un site absent de Google a peu de chances d’être cité. Le travail pour être cité dans ChatGPT, Gemini et les réponses IA de Google s’ajoute ensuite, il est détaillé sur la page référencement IA.',
  },
  {
    q: 'Intervenez-vous uniquement à Lyon ?',
    a: 'Je suis basé à Lyon et j’accompagne d’abord les entreprises de la Métropole et de la région Auvergne-Rhône-Alpes. Je travaille à distance, donc aussi dans toute la France.',
  },
  {
    q: 'Quels secteurs accompagnez-vous à Lyon ?',
    a: 'Restaurants, artisans du bâtiment, commerces de proximité, cabinets médicaux et juridiques, agences immobilières, garages, salons de beauté, experts-comptables, transport. Chaque secteur a ses requêtes et ses concurrents : la liste des pages est plus bas.',
  },
]

const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em' }
const pClass = 'text-base leading-relaxed mb-4'
const pStyle = { color: 'var(--ink-2)' }
const etiquette = {
  fontSize: '0.65rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase' as const,
  color: 'var(--ink-2)',
  fontWeight: 700,
  marginBottom: '1.5rem',
}
const sectionLigne = { padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)', borderTop: '1px solid var(--line)' }

export default function LyonPage() {
  const insight = villeInsights.lyon
  const voisines = villesARA.filter((v) => v.slug !== 'lyon' && estIndexable(`/${v.slug}`))

  const jsonLd = [
    {
      ...serviceSchema({
        name: 'Consultant SEO à Lyon',
        description:
          'Référencement naturel et SEO local pour les artisans, commerces et PME de Lyon et de la Métropole, par un consultant indépendant.',
        path: PATH,
      }),
      areaServed: [
        { '@type': 'City', name: 'Lyon' },
        { '@type': 'AdministrativeArea', name: 'Métropole de Lyon' },
      ],
    },
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Consultant SEO à Lyon', path: PATH },
    ]),
    faqPageSchema(faqs.map(({ q, a }) => ({ question: q, answer: a }))),
  ]

  return (
    <>
      <JsonLd schema={jsonLd} />

      <PageBanner
        icone="search"
        title="Consultant SEO et agence digitale à Lyon"
        highlight="à Lyon"
        // Visage, note Google et créneau daté au premier écran (étude concurrents du 25/10,
        // validée par l'opérateur). Photo entière en vignette 4:5, jamais recadrée.
        breadcrumb={
          <div className="inline-flex items-center gap-3" style={{ textAlign: 'left' }}>
            <Image
              src="/images/maurice-timsit-portrait.jpg"
              alt="Maurice Timsit, consultant SEO à Lyon"
              width={48}
              height={60}
              priority
              style={{ width: 48, height: 60, borderRadius: 6, border: '2px solid var(--on-brand)' }}
            />
            <span style={{ fontSize: '0.9rem', lineHeight: 1.35 }}>
              <strong>Maurice Timsit</strong>
              <br />
              Consultant SEO à Lyon depuis 2017
            </span>
          </div>
        }
        sub="Maurice Timsit, consultant SEO indépendant à Lyon. J’aide les artisans, commerces et PME de la Métropole à être trouvés sur Google, et je fais le travail moi-même."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="/services/seo">Les formules SEO</BannerCtaLine>
          </>
        }
      >
        <div className="mt-4 flex flex-col items-center gap-2">
          <ProchainCreneau />
          <NoteGoogle tone="vert" />
        </div>
      </PageBanner>

      <section className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem 3rem' }}>
        <div className="mx-auto max-w-3xl">
          <p className={pClass} style={{ ...pStyle, color: 'var(--ink)', fontWeight: 600 }}>
            Je suis Maurice Timsit, consultant SEO indépendant à Lyon, et j’accompagne les PME depuis 2017. Quand un client tape votre
            métier et son quartier sur Google, mon travail est que votre entreprise apparaisse, sur la carte et dans
            les résultats. Vous parlez à la personne qui fait le travail, du premier appel au rapport mensuel.
          </p>
          <p className={pClass} style={pStyle}>
            Cette page parle du référencement. Pour une stratégie plus large, un site neuf ou de la publicité, voir ma page{' '}
            <Link href="/consultant-digital-lyon" className="underline">consultant marketing digital à Lyon</Link>.
          </p>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Une agence digitale à Lyon, en une personne
          </h2>
          <p className={pClass} style={pStyle}>
            Vous cherchez une agence SEO, une agence web ou une agence de marketing digital à Lyon ? 123 Digital
            couvre ces trois besoins : référencement, création de site et publicité Google. Je suis seul à y
            travailler, sans chef de projet ni commercial entre nous.
          </p>
          <p className={pClass} style={pStyle}>
            Pour un gros site marchand ou plusieurs marques à gérer en même temps, prenez une agence avec une
            équipe. Le comparatif complet est dans l’article{' '}
            <Link href="/blog/consultant-digital-ou-agence-lyon" className="underline">consultant digital ou agence à Lyon</Link>.
          </p>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Comment vos clients vous cherchent à Lyon
          </h2>
          <p className={pClass} style={pStyle}>
            Un Lyonnais ne tape presque jamais « plombier Lyon » tout court. Il tape son arrondissement, sa commune
            ou « près de chez moi » : « plombier Lyon 7 », « électricien Villeurbanne », « garage Vénissieux ».
            La Métropole dépasse le million d’habitants et chaque secteur a ses propres concurrents. Je commence
            donc par la liste des requêtes réellement tapées sur votre métier, quartier par quartier, et par celles
            qui vous apportent déjà des affichages dans Search Console.
          </p>
          {insight && (
            <>
              <p className={pClass} style={pStyle}>{insight.marche}</p>
              <p className={pClass} style={pStyle}>{insight.angle}</p>
            </>
          )}

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Ce que je travaille, dans l’ordre
          </h2>
          <ol className="list-decimal pl-6 mb-4 space-y-3" style={pStyle}>
            <li>
              <strong>La fiche Google.</strong> C’est elle qui s’affiche sur la carte, au-dessus des sites.
              Catégories, zone de service, services, photos, avis et réponses aux avis. Si elle est suspendue ou
              absente de Maps, lisez{' '}
              <Link href="/problemes/fiche-google-suspendue-ou-invisible" className="underline">
                fiche Google suspendue ou invisible
              </Link>.
            </li>
            <li>
              <strong>Les pages du site.</strong> Une page par métier ou service qui compte, avec les mots que vos
              clients tapent, puis une page par secteur seulement quand vous y avez des chantiers à montrer.
            </li>
            <li>
              <strong>La technique.</strong> Pages indexées, vitesse sur téléphone, balises, sitemap. Je vérifie
              dans Search Console page par page, jamais à l’œil.
            </li>
            <li>
              <strong>Les liens et les mentions.</strong> Annuaires sérieux, partenaires, presse locale. Pas
              d’achat de liens en masse.
            </li>
          </ol>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Des sites réels, vérifiables
          </h2>
          <p className={pClass} style={pStyle}>
            Je ne publie que des projets en ligne que vous pouvez ouvrir. Par exemple le site et la fiche Google
            d’un spécialiste de la climatisation de la région lyonnaise, raconté étape par étape dans{' '}
            <Link href="/realisations/clim69" className="underline">l’étude de cas Clim69</Link>, ou la refonte
            d’un centre auditif dans{' '}
            <Link href="/realisations/aplus-audition" className="underline">l’étude de cas A+ Audition</Link>.
            Tous les projets sont sur la page{' '}
            <Link href="/realisations" className="underline">réalisations</Link>.
          </p>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Prix et engagement
          </h2>
          <p className={pClass} style={pStyle}>
            Le premier échange est un appel de 15 minutes, offert. Je vous y donne le prix d’un audit SEO complet
            ou de l’accompagnement mensuel, qui court sur 3 mois au minimum. Chaque
            mois vous recevez un rapport tiré de Search Console : positions, clics, demandes reçues, et ce que je
            fais le mois suivant. Les formules sont détaillées sur la page{' '}
            <Link href="/services/seo" className="underline">SEO et référencement</Link>.
          </p>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Ce que je ne promets pas
          </h2>
          <p className={pClass} style={pStyle}>
            Je ne garantis ni la première place ni un nombre de visites : personne ne peut le faire honnêtement.
            Je ne publie pas de pages en série et je n’achète pas de liens. Je vous dis, requête par requête, ce
            qui est jouable et en combien de temps.
          </p>

          <h2 className="font-display font-extrabold mt-10 mb-5" style={h2Style}>
            Et les réponses de ChatGPT ?
          </h2>
          <p className={pClass} style={pStyle}>
            Une partie de vos clients pose maintenant la question à ChatGPT ou lit la réponse IA en haut de Google.
            Ces réponses s’appuient sur ce que les moteurs trouvent sur le web : votre site, vos avis, les sites qui
            parlent de vous. Le SEO reste donc la base, et le travail pour être cité par les IA s’ajoute
            ensuite : voir{' '}
            <Link href="/referencement-ia" className="underline">référencement IA</Link>.
          </p>
        </div>
      </section>

      {/* Services : reprise de l'ancienne page /lyon. Les pages Lyon × service sont en noindex ou redirigées,
          les cartes mènent aux pages service générales. */}
      <section className="bg-background" style={sectionLigne}>
        <div className="mx-auto max-w-5xl">
          <div style={etiquette}>Services disponibles à Lyon</div>
          <h2
            className="font-display font-extrabold mb-5 sm:mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Ce que je fais pour votre<br />entreprise à Lyon
          </h2>
          <GrilleCartes
            items={services.map((service) => ({
              href: `/services/${service.id}`,
              titre: `${service.title} à Lyon`,
              texte: service.description,
            }))}
          />
        </div>
      </section>

      <Consultations niveau="h2" />

      <section className="bg-background" style={{ backgroundColor: 'var(--surface-3)', padding: '0 1.5rem 4rem', borderTop: '1px solid var(--line)' }}>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display font-extrabold pt-12 mb-10" style={h2Style}>
            Questions fréquentes
          </h2>
          {/* Accordéon natif : le schéma FAQPage de la page reste la liste complète ci-dessus. */}
          <FaqListe items={faqs.map(({ q, a }) => ({ question: q, answer: a }))} />
        </div>
      </section>

      <section className="bg-background" style={{ padding: '3rem 1.5rem 4rem', borderTop: '1px solid var(--line)' }}>
        <div className="mx-auto max-w-5xl">
          <p style={{ ...etiquette, fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-3)', marginBottom: '1rem' }}>
            Secteurs accompagnés à Lyon
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>
            {secteurs.map((s, i) => (
              <span key={s.slug}>
                <Link href={`/secteurs/${s.slug}`} className="hover:text-[var(--brand)] transition-colors" style={{ color: 'var(--ink-2)' }}>
                  {s.nom}
                </Link>
                {i < secteurs.length - 1 && ' · '}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="bg-background" style={{ padding: '3rem 1.5rem', borderTop: '1px solid var(--line)' }}>
        <div className="mx-auto max-w-5xl">
          <p style={{ ...etiquette, fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--ink-3)', marginBottom: '1rem' }}>
            Autres villes de la région
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-2)' }}>
            {voisines.slice(0, 8).map((v, i, liste) => (
              <span key={v.slug}>
                <Link href={`/${v.slug}`} className="hover:text-[var(--brand)] transition-colors" style={{ color: 'var(--ink-2)' }}>
                  {v.nom}
                </Link>
                {i < liste.length - 1 && ' · '}
              </span>
            ))}
          </p>
        </div>
      </section>

      <CTA />
    </>
  )
}
