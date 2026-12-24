import type { Metadata } from 'next'
import Link from 'next/link'
import { partage } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { AvecImage, Bloc, Etapes, Points, Portrait, PourQui, Questions, Titre, carte, pStyle, vert } from '@/components/sections/PageOffre'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Offre « gestion de site » demandée par l'opérateur le 24/12/2026. Recherches par mois en France (Keyword Planner) :
// « maintenance wordpress » 480, « maintenance site web » 320, « webmaster freelance » 260, « webmaster lyon » 70.
// Aucun prix (décision du 24/12/2026), aucune astreinte promise.

const PATH = '/maintenance-site-web-lyon'
const TITLE = 'Gestion et maintenance de site web à Lyon | 123 Digital'
const DESCRIPTION =
  'Je tiens votre site à jour, je vérifie qu’il marche et je fais vos changements. WordPress ou sur mesure, à Lyon et autour. Appel de 15 min offert.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: 'Gestion et maintenance de site web à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
}

const bilan = [
  { sujet: 'Vos demandes', texte: 'Horaires d’août changés, deux photos de chantier ajoutées.' },
  { sujet: 'Le formulaire', texte: 'Testé chaque semaine. Les messages arrivent bien.' },
  { sujet: 'La sécurité', texte: 'Mises à jour faites, copie du site gardée à part.' },
  { sujet: 'À décider', texte: 'La page « Dépannage » est lente sur téléphone. Je propose d’alléger ses photos.' },
]

const taches = [
  { titre: 'Vos changements', texte: 'Un horaire, une photo, un nouveau service : vous m’écrivez, je le fais.' },
  { titre: 'Les pannes', texte: 'Je teste le site et le formulaire, pour repérer un problème avant vos clients.' },
  { titre: 'La sécurité', texte: 'Mises à jour et copies de secours, pour pouvoir revenir en arrière.' },
  { titre: 'Votre place sur Google', texte: 'Je regarde si vos pages sont trouvées, et je vous dis quoi améliorer.' },
]

const pourQui = [
  { titre: 'Confiez-le-moi', points: ['Votre site n’a pas bougé depuis un an.', 'Celui qui l’a fait ne répond plus.', 'Vous n’osez pas y toucher.'] },
  { titre: 'Gardez la main', non: true, points: ['Vous le mettez à jour sans difficulté.', 'Votre prestataire répond et fait le travail.', 'Il vous faut quelqu’un jour et nuit.'] },
]

const etapes = [
  { repere: 'Étape 1', titre: 'Appel de 15 minutes, offert', texte: 'Vous me donnez l’adresse du site et ce qui vous gêne.' },
  { repere: 'Étape 2', titre: 'État des lieux', texte: 'Je regarde comment il est fait, ce qui est en retard, et à quel nom sont les accès.' },
  { repere: 'Étape 3', titre: 'Un accord écrit', texte: 'Ce qui est compris, ce qui ne l’est pas, le délai et le prix. Vous signez si cela vous va.' },
  { repere: 'Étape 4', titre: 'Je m’en occupe', texte: 'Vous m’écrivez quand quelque chose change. Chaque mois, vous recevez une page de bilan.' },
]

const faqs = [
  { question: 'Qui peut s’occuper de mon site internet à Lyon ?', answer: 'Maurice Timsit, de 123 Digital à Lyon, gère les sites d’artisans et de PME : changements de textes et de photos, mises à jour, tests du formulaire et bilan mensuel. Vous parlez toujours à la même personne.' },
  { question: 'Prenez-vous un site fait par quelqu’un d’autre ?', answer: 'Oui, après un état des lieux. Si le site est en trop mauvais état pour être entretenu, je vous le dis avant que vous signiez.' },
  { question: 'Vous occupez-vous des sites WordPress ?', answer: 'Oui. WordPress et ses extensions demandent des mises à jour régulières. Je fais une copie du site avant d’y toucher.' },
  { question: 'Mon site reste-t-il à moi ?', answer: 'Oui. Le nom de domaine, l’hébergement et les accès sont à votre nom. Si vous arrêtez, vous gardez tout.' },
  { question: 'Combien coûte la maintenance d’un site ?', answer: 'Cela dépend du site et du nombre de changements par mois. Le prix est écrit après l’état des lieux, avant tout engagement. Le premier appel de 15 minutes est offert.' },
  { question: 'Et si le site tombe en panne la nuit ?', answer: 'Je ne propose pas de permanence jour et nuit. Le délai d’intervention est écrit dans notre accord.' },
]

export default function MaintenanceSiteWebLyonPage() {
  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({ name: 'Gestion et maintenance de site web à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Maintenance de site web Lyon', path: PATH }]),
          faqPageSchema(faqs),
        ]}
      />

      <PageBanner
        title="Gestion et maintenance de votre site web à Lyon"
        highlight="votre site web"
        sub="Un horaire à changer, une photo à ajouter, une panne : vous m’écrivez, je m’en occupe."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="#utile">Est-ce utile pour moi ?</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <Titre debut="Chaque mois," fin="une page claire" />
        <figure>
          <div className="mt-6 p-6 sm:p-8" style={{ ...carte, borderRadius: '1.5rem' }}>
            <h3 className="pb-4" style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--ink)' }}>Votre site en juillet</h3>
            <dl>
              {bilan.map((b) => (
                <div key={b.sujet} className="py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6" style={{ borderTop: '1px solid var(--line)' }}>
                  <dt style={{ ...vert, fontWeight: 800, fontSize: '1.0625rem' }}>{b.sujet}</dt>
                  <dd style={pStyle}>{b.texte}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figcaption className="mt-3 text-sm" style={{ color: 'var(--ink-2)' }}>Exemple inventé.</figcaption>
        </figure>
      </Bloc>

      <Bloc>
        <Titre debut="Ce dont" fin="je m’occupe" />
        <AvecImage src="/images/illustrations/service-creation-site-web.webp">
          <Points liste={taches} />
        </AvecImage>
      </Bloc>

      <Bloc pale>
        <Portrait alt="Maurice Timsit, qui gère les sites de PME à Lyon" debut="Une seule personne," fin="toujours la même">
          <p>
            Je m’occupe déjà des sites d’un climaticien et d’une agence de voyages.{' '}
            <Link href="/realisations" className="underline font-bold">Voir les réalisations</Link>
          </p>
        </Portrait>
      </Bloc>

      <Bloc>
        <div id="utile" style={{ scrollMarginTop: '6rem' }}>
          <Titre debut="En avez-vous" fin="vraiment besoin ?" />
          <PourQui cartes={pourQui} />
        </div>
      </Bloc>

      <Bloc pale>
        <Titre debut="Comment" fin="on démarre" />
        <Etapes liste={etapes} />
        <p className="mt-8" style={pStyle}>
          Votre site est à refaire ?{' '}
          <Link href="/services/creation-site-web" className="underline font-bold">Création de site web</Link>.
        </p>
      </Bloc>

      <Bloc><Questions faqs={faqs} /></Bloc>

      <CTA />
    </>
  )
}
