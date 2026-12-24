import type { Metadata } from 'next'
import Link from 'next/link'
import { partage } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageBanner, BannerCta, BannerCtaLine } from '@/components/sections/PageBanner'
import { AvecImage, Bloc, Etapes, Points, Portrait, Questions, Titre, carte, pStyle } from '@/components/sections/PageOffre'
import { BASE_URL, serviceSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'

// Offre 3 de l'étude du 24/12/2026. Presque personne ne cherche cet atelier sur Google : la page sert à être envoyée
// à une résidence, une mutuelle ou une association. Déroulé : ads-os clients/123digital/08-atelier-ia.
// L'atelier n'a pas encore été animé : la page le dit. Retirer la question de la FAQ après la première séance.

const PATH = '/atelier-ia-seniors-lyon'
const TITLE = 'Atelier IA et arnaques pour seniors à Lyon | 123 Digital'
const DESCRIPTION =
  'Un atelier de 1 h 30 dans votre résidence, mutuelle ou association à Lyon : reconnaître une arnaque et utiliser l’IA sans risque. Appel de 15 min offert.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}${PATH}` },
  ...partage({ title: 'Atelier IA pour seniors à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
}

const indices = [
  { titre: 'On vous presse', texte: '« Avant ce soir » sert à vous empêcher de réfléchir.' },
  { titre: 'On demande une petite somme', texte: 'Le but est d’obtenir votre numéro de carte.' },
  { titre: 'Le lien n’est pas celui du transporteur', texte: 'On ne clique pas. On va soi-même sur le site officiel.' },
]

const programme = [
  { repere: '30 minutes', titre: 'Reconnaître une arnaque', texte: 'Faux colis, faux conseiller bancaire, fausse photo, voix imitée. On joue à « vrai ou faux ».' },
  { repere: '40 minutes', titre: 'Essayer l’IA avec son téléphone', texte: 'Un message d’anniversaire, un courrier expliqué en mots simples, une recette. Par deux.' },
  { repere: '20 minutes', titre: 'Ce qu’on ne lui confie jamais', texte: 'Codes, papiers, dossier médical. Et comment vérifier une réponse.' },
]

const promesses = [
  { titre: 'Rien n’est vendu sur place', texte: 'Ni abonnement, ni logiciel, ni rendez-vous.' },
  { titre: 'Aucun compte bancaire, aucun mot de passe', texte: 'On travaille avec des exemples inventés.' },
  { titre: 'Une fiche en gros caractères', texte: 'Une page à garder près du téléphone.' },
]

const faqs = [
  { question: 'Qui anime un atelier IA pour seniors à Lyon ?', answer: 'Maurice Timsit, consultant de 123 Digital à Lyon, se déplace dans les résidences seniors, les mutuelles, les associations et les mairies de la métropole pour un atelier de 1 h 30 sur les arnaques et l’usage simple de l’intelligence artificielle.' },
  { question: 'Combien de participants ?', answer: 'Entre 6 et 12 pour que chacun essaie. Au-delà, on passe en conférence avec démonstration sur grand écran.' },
  { question: 'Que faut-il prévoir ?', answer: 'Une salle avec des tables, un écran ou une télévision, et le wifi. Les participants viennent avec leur téléphone s’ils en ont un.' },
  { question: 'Avez-vous déjà animé cet atelier ?', answer: 'C’est un atelier nouveau, je préfère vous le dire. Le déroulé et la fiche sont prêts, et je vous les envoie avant que vous décidiez.' },
  { question: 'Quel est le tarif ?', answer: 'Il dépend du nombre de participants et du lieu. Vous le recevez par écrit après un premier appel de 15 minutes offert.' },
  { question: 'Faites-vous des cours à domicile ?', answer: 'Non, je travaille avec des groupes et avec des dirigeants. Pour un cours chez vous, votre mairie ou un conseiller numérique peut vous orienter.' },
]

export default function AtelierIaSeniorsLyonPage() {
  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({ name: 'Atelier IA pour seniors à Lyon · 123 Digital', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Atelier IA seniors Lyon', path: PATH }]),
          faqPageSchema(faqs),
        ]}
      />

      <PageBanner
        title="Atelier à Lyon : l’IA sans se faire avoir, pour vos seniors"
        highlight="sans se faire avoir"
        sub="1 h 30 dans votre résidence, votre mutuelle ou votre association. On repère les arnaques, puis on essaie l’IA ensemble."
        actions={
          <>
            <BannerCta href="/audit-gratuit">Appel de 15 min offert</BannerCta>
            <BannerCtaLine href="#programme">Voir le programme</BannerCtaLine>
          </>
        }
      />

      <Bloc pale>
        <Titre debut="Vrai message" fin="ou arnaque ?" />
        <div className="sm:flex sm:items-center sm:gap-10">
          <figure className="sm:w-1/2 shrink-0">
            <div className="p-4 sm:p-5" style={carte}>
              <p className="text-sm font-bold mb-2" style={{ color: 'var(--ink-2)' }}>SMS, 14 h 07</p>
              <p className="px-4 py-3" style={{ borderRadius: '1.1rem', lineHeight: 1.5, fontSize: '1.125rem', backgroundColor: 'var(--surface-3)', color: 'var(--ink)' }}>
                Votre colis est retenu. Réglez 1,99 € avant ce soir pour le recevoir : <span className="font-bold">livraison-colis-suivi</span>
              </p>
            </div>
            <figcaption className="mt-3 text-sm" style={{ color: 'var(--ink-2)' }}>Exemple inventé. C’est une arnaque.</figcaption>
          </figure>
          <div className="mt-7 sm:mt-0"><Points liste={indices} /></div>
        </div>
      </Bloc>

      <Bloc>
        <div id="programme" style={{ scrollMarginTop: '6rem' }}>
          <Titre debut="Le programme," fin="1 h 30" />
          <AvecImage src="/images/illustrations/faq.webp">
            <Etapes liste={programme} />
          </AvecImage>
        </div>
      </Bloc>

      <Bloc pale>
        <Titre debut="Ce que je promets" fin="à vos résidents" />
        <Points liste={promesses} />
      </Bloc>

      <Bloc>
        <Portrait alt="Maurice Timsit, animateur de l’atelier IA à Lyon" debut="Je viens" fin="chez vous">
          <p><strong style={{ color: 'var(--ink)' }}>Maurice Timsit</strong>, consultant à Lyon depuis 2017. J’explique l’IA sans mots compliqués.</p>
        </Portrait>
        <p className="mt-8" style={pStyle}>
          Vous dirigez une entreprise ? Voyez la{' '}
          <Link href="/formation-claude-lyon" className="underline font-bold">formation Claude pour dirigeants</Link>.
        </p>
      </Bloc>

      <Bloc pale><Questions faqs={faqs} /></Bloc>

      <CTA />
    </>
  )
}
