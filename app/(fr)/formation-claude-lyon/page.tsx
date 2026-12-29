import type { Metadata } from 'next'
import Link from 'next/link'
import { partage } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { AvecImage, Bloc, Etapes, Points, Portrait, PourQui, Questions, Titre, carte, pStyle } from '@/components/sections/PageOffre'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Offre 1 de l'étude du 24/12/2026. « formation claude » : 20 recherches par mois il y a un an, 2 900 au dernier
// relevé (Keyword Planner, France). Se distingue de /expert-claude-lyon : ici le dirigeant apprend, là-bas on installe
// et on construit. Ne jamais écrire CPF, OPCO finançable, certifié ni « organisme de formation ».

const PATH = '/formation-claude-lyon'
const TITLE = 'Formation Claude à Lyon pour dirigeants | 123 Digital'
const DESCRIPTION =
  'Apprenez à utiliser Claude à votre bureau, seul à seul, sur vos propres devis et mails. À Lyon avec Maurice Timsit. Appel de 15 min offert.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: 'Formation Claude à Lyon pour dirigeants · 123 Digital', description: DESCRIPTION, path: PATH }),
}

const seance = [
  { repere: 'La première heure', titre: 'On installe, sur votre ordinateur', texte: 'Le compte est à votre nom. On règle la confidentialité et on écrit ce que Claude doit savoir de votre métier.' },
  { repere: 'La deuxième heure', titre: 'Vos vrais dossiers', texte: 'Un devis, un mail délicat, un avis Google à répondre. C’est vous qui tenez la souris.' },
  { repere: 'La troisième heure', titre: 'Vos limites, vos habitudes', texte: 'Ce qu’on ne lui confie jamais, comment vérifier une réponse, et les trois demandes que vous referez chaque semaine.' },
]

const apres = [
  { titre: 'Répondre à un mail difficile', texte: 'Vous dites l’idée à voix haute, Claude l’écrit, vous corrigez.' },
  { titre: 'Comprendre un long document', texte: 'Un contrat ou un appel d’offres résumé, avec les points à vérifier.' },
  { titre: 'Préparer un devis plus vite', texte: 'Il part de vos anciens devis. Les prix restent les vôtres.' },
]

const pourQui = [
  { titre: 'C’est pour vous si', points: ['Vous dirigez une petite entreprise.', 'Vous voulez comprendre par vous-même.', 'Vous n’avez pas envie d’apprendre devant votre équipe.'] },
  { titre: 'Ce n’est pas pour vous si', non: true, points: ['Vous cherchez une formation payée par le CPF.', 'Vous voulez un diplôme ou un certificat.', 'Vous voulez que tout se fasse sans vous.'] },
]

const faqs = [
  { question: 'Qui propose une formation Claude individuelle à Lyon pour un dirigeant ?', answer: 'Maurice Timsit, consultant de 123 Digital, vient à votre bureau à Lyon et dans la métropole. Il installe Claude sur votre ordinateur et vous apprend à vous en servir sur vos propres devis, mails et documents, seul à seul, en trois heures.' },
  { question: 'Je ne suis pas à l’aise avec l’informatique. Est-ce un problème ?', answer: 'Non. Si vous savez écrire un mail, vous savez parler à Claude. On avance à votre rythme, sans mot technique, et vous gardez une fiche d’une page avec vos demandes favorites.' },
  { question: 'Est-ce finançable par le CPF ou un OPCO ?', answer: 'Non. Je suis consultant indépendant : je ne suis pas certifié Qualiopi et je ne délivre pas de diplôme. Si le financement est votre premier critère, choisissez un organisme certifié.' },
  { question: 'Combien ça coûte ?', answer: 'Le prix dépend du temps et du nombre de séances. Il est écrit avant de commencer, après un premier appel de 15 minutes offert. L’abonnement à Claude se paie à part, directement à Anthropic.' },
  { question: 'Pourquoi Claude et pas ChatGPT ?', answer: 'Je travaille avec Claude tous les jours, c’est ce que je connais le mieux. Si ChatGPT ou un autre outil convient mieux à ce que vous faites, je vous le dis pendant l’appel. Je n’ai aucun lien commercial avec Anthropic, l’éditeur de Claude.' },
  { question: 'Mes documents sont-ils en sécurité ?', answer: 'On règle la confidentialité dans la première heure. Tant que ce n’est pas clair pour vous, on travaille sur des exemples sans nom ni montant.' },
]

export default function FormationClaudeLyonPage() {
  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({ name: 'Formation Claude individuelle à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Formation Claude Lyon', path: PATH }]),
          faqPageSchema(faqs),
        ]}
      />

      <PageBanner
        title="Formation Claude à Lyon, seul à seul, pour dirigeants"
        highlight="seul à seul"
        sub="Je viens à votre bureau. En trois heures, vous savez faire travailler l’IA sur vos devis, vos mails et vos documents."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="#seance">Voir la séance</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <Titre debut="Vous parlez normalement." fin="Claude écrit." />
        <div className="sm:flex sm:items-center sm:gap-10">
          <figure className="sm:w-1/2 shrink-0">
            <div className="flex flex-col gap-3 p-4 sm:p-5" style={carte}>
              <p className="self-end px-4 py-3" style={{ borderRadius: '1.1rem', lineHeight: 1.45, backgroundColor: 'var(--brand)', color: 'var(--on-brand)' }}>
                <span className="block text-sm font-bold mb-0.5">Vous</span>
                Dis à M. Morel que le chantier prend une semaine de retard. Je passe le voir jeudi. Reste aimable, il est inquiet.
              </p>
              <p className="self-start px-4 py-3" style={{ borderRadius: '1.1rem', lineHeight: 1.45, backgroundColor: 'var(--surface-3)', color: 'var(--ink)' }}>
                <span className="block text-sm font-bold mb-0.5">Claude</span>
                Bonjour Monsieur Morel, je préfère vous prévenir moi-même : le chantier finira une semaine plus tard que prévu.
                Je passe jeudi pour vous montrer où nous en sommes. À quelle heure êtes-vous disponible ?
              </p>
            </div>
            <figcaption className="mt-3 text-sm" style={{ color: 'var(--ink-2)' }}>Exemple inventé.</figcaption>
          </figure>
          <div className="mt-7 sm:mt-0">
            <h3 className="mb-5" style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--ink)' }}>Après la séance, vous savez</h3>
            <Points liste={apres} />
          </div>
        </div>
      </Bloc>

      <Bloc>
        <div id="seance" style={{ scrollMarginTop: '6rem' }}>
          <Titre debut="Trois heures," fin="à votre bureau" />
          <AvecImage src="/images/illustrations/etape-1-appel.webp">
            <Etapes liste={seance} />
          </AvecImage>
          <p className="mt-7" style={pStyle}>Si vous préférez, on coupe en deux rendez-vous.</p>
        </div>
      </Bloc>

      <Bloc pale>
        <Portrait alt="Maurice Timsit, consultant Claude à Lyon" debut="C’est moi qui viens," fin="pas un stagiaire">
          <p><strong style={{ color: 'var(--ink)' }}>Maurice Timsit</strong>, consultant à Lyon depuis 2017. Je me sers de Claude chaque jour pour faire tourner mon agence.</p>
        </Portrait>
      </Bloc>

      <Bloc>
        <Titre debut="Est-ce" fin="pour vous ?" />
        <PourQui cartes={pourQui} />
        <p className="mt-8" style={pStyle}>
          Vous préférez que je construise l’outil à votre place ? Voyez{' '}
          <Link href="/expert-claude-lyon" className="underline font-bold">expert Claude à Lyon</Link> ou{' '}
          <Link href="/agent-ia-lyon" className="underline font-bold">agent IA pour PME</Link>. Pour un groupe de seniors, en résidence ou
          en association, voyez l&apos;<Link href="/atelier-ia-seniors-lyon" className="underline font-bold">atelier IA pour seniors</Link>.
        </p>
      </Bloc>

      <Bloc pale><Questions faqs={faqs} /></Bloc>

      <CTA />
    </>
  )
}
