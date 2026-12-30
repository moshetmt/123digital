import type { Metadata } from 'next'
import Link from 'next/link'
import { partage } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { AvecImage, Bloc, Etapes, Points, Portrait, PourQui, Questions, Titre, carte, pStyle, vert } from '@/components/sections/PageOffre'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Offre 2 de l'étude du 24/12/2026 : devis et mails préparés, le patron valide. « agent ia » 9 900 recherches par mois
// (surtout pour apprendre), « agence ia lyon » 260. Le canal WhatsApp a sa page : /assistant-whatsapp-lyon.
// Preuves citées : l'assistant de l'agence de voyages et l'organisation de 123 Digital, déjà publiées sur /expert-claude-lyon.

const PATH = '/agent-ia-lyon'
const TITLE = 'Agent IA pour PME à Lyon : devis et mails | 123 Digital'
const DESCRIPTION =
  'Un agent IA lit vos demandes, prépare vos devis et vos réponses. Vous relisez, vous envoyez. Installé à Lyon par Maurice Timsit. Appel de 15 min offert.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: 'Agent IA pour PME à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
}

const trajet = [
  { qui: 'Votre client écrit', texte: '« Bonjour, il me faudrait refaire la peinture d’un bureau de 40 m² à Bron, avant fin mars. »' },
  { qui: 'L’agent prépare', texte: 'Un devis au brouillon avec vos tarifs, et une réponse qui demande la seule information absente : l’état des murs.' },
  { qui: 'Vous décidez', texte: 'Vous relisez, vous corrigez, vous envoyez. Rien ne part sans vous.' },
]

const taches = [
  { titre: 'Les devis', texte: 'Préparés avec vos modèles et vos tarifs.' },
  { titre: 'Les mails', texte: 'Triés, avec un brouillon de réponse pour ceux qui comptent.' },
  { titre: 'Les relances', texte: 'Il vous signale le devis resté sans réponse et propose le message.' },
  { titre: 'Le point du matin', texte: 'Une page : ce qui est arrivé, ce qui vous attend.' },
]

const pourQui = [
  { titre: 'Un agent vaut le coup', points: ['La même tâche revient plusieurs fois par semaine.', 'Vous savez expliquer comment vous la faites.', 'Des demandes attendent faute de temps.'] },
  { titre: 'Gardez votre méthode', non: true, points: ['Chaque dossier est unique.', 'Votre logiciel de devis le fait déjà.', 'Vous recevez deux demandes par mois.'] },
]

const etapes = [
  { repere: 'Étape 1', titre: 'Appel de 15 minutes, offert', texte: 'Vous me décrivez la tâche. Je vous dis si un agent est utile, ou si un réglage gratuit suffit.' },
  { repere: 'Étape 2', titre: 'Une seule tâche', texte: 'On commence par celle qui vous prend vos soirées. Le prix est écrit avant de démarrer.' },
  { repere: 'Étape 3', titre: 'Essai sur d’anciens dossiers', texte: 'On compare ce que l’agent prépare avec ce que vous aviez envoyé, et on corrige.' },
  { repere: 'Étape 4', titre: 'Mise en service', texte: 'Les comptes sont à votre nom. Vous pouvez tout arrêter quand vous voulez.' },
]

const faqs = [
  { question: 'Qui peut installer un agent IA dans une PME à Lyon ?', answer: 'Maurice Timsit, consultant de 123 Digital à Lyon, installe des agents IA pour les artisans et les PME : préparation des devis, tri des mails, relances. Il a construit l’assistant d’une agence de voyages, qui pose les questions manquantes et prépare le devis avant validation par l’équipe.' },
  { question: 'Qu’est-ce qu’un agent IA, en clair ?', answer: 'Un programme à qui on confie une tâche entière. Il lit la demande, cherche dans vos documents, prépare le résultat et s’arrête pour vous demander votre accord.' },
  { question: 'L’agent peut-il envoyer un devis tout seul ?', answer: 'Non, je ne l’installe pas comme ça. Un prix vous engage : l’agent prépare, une personne relit et envoie.' },
  { question: 'Combien coûte un agent IA ?', answer: 'Deux choses se paient : l’installation et l’usage de l’IA chaque mois. Les deux sont estimées par écrit avant de commencer, selon vos volumes. Le premier appel de 15 minutes est offert.' },
  { question: 'Est-ce que ça marche avec mon logiciel de devis ?', answer: 'Cela dépend du logiciel. On le vérifie avant tout engagement. Sinon, l’agent prépare un document que vous recopiez ou importez.' },
  { question: 'Et la facture électronique ?', answer: 'L’agent n’émet pas vos factures. Elles restent dans votre logiciel de facturation ou chez votre comptable.' },
]

export default function AgentIaLyonPage() {
  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({ name: 'Agent IA pour PME à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Agent IA Lyon', path: PATH }]),
          faqPageSchema(faqs),
        ]}
      />

      <PageBanner
        title="Agent IA pour PME à Lyon : vos devis et vos mails préparés"
        highlight="vos devis et vos mails"
        sub="Il lit la demande, prépare la réponse et le devis. Vous relisez, vous envoyez."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="#utile">Est-ce utile pour moi ?</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <Titre debut="Une demande arrive." fin="Le devis est prêt à relire." />
        <figure>
          <ol className="grid sm:grid-cols-3 gap-4 mt-6">
            {trajet.map((t, i) => (
              <li key={t.qui} className="p-6" style={{ ...carte, borderRadius: '1.5rem' }}>
                <span aria-hidden className="block mb-3" style={{ ...vert, fontWeight: 800, fontSize: '1.9rem', lineHeight: 1 }}>{i + 1}</span>
                <h3 className="mb-1.5" style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--ink)' }}>{t.qui}</h3>
                <p style={pStyle}>{t.texte}</p>
              </li>
            ))}
          </ol>
          <figcaption className="mt-3 text-sm" style={{ color: 'var(--ink-2)' }}>Exemple inventé.</figcaption>
        </figure>
      </Bloc>

      <Bloc>
        <Titre debut="Ce qu’on peut" fin="lui confier" />
        <AvecImage src="/images/illustrations/service-automatisation-marketing.webp">
          <Points liste={taches} />
        </AvecImage>
        <p className="mt-8" style={pStyle}>
          Vos clients écrivent surtout sur WhatsApp ? Voyez l’
          <Link href="/assistant-whatsapp-lyon" className="underline font-bold">assistant WhatsApp</Link>.
        </p>
      </Bloc>

      <Bloc pale>
        <Portrait alt="Maurice Timsit, consultant en agents IA à Lyon" debut="Je m’en sers" fin="tous les jours">
          <p>
            Des agents préparent les rapports et les contrôles de ma propre agence. J’ai aussi construit celui d’une agence de voyages.{' '}
            <Link href="/expert-claude-lyon" className="underline font-bold">Voir les exemples</Link>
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
          Vous voulez d’abord apprendre vous-même ?{' '}
          <Link href="/formation-claude-lyon" className="underline font-bold">Formation Claude pour dirigeants</Link>.
        </p>
      </Bloc>

      <Bloc><Questions faqs={faqs} /></Bloc>

      <CTA />
    </>
  )
}
