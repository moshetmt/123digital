// Designs, stories et reels faits pour Habad Etudiants Lyon, montres dans la
// section « Design et video » de /portfolio (demande de Moshe du 27/10, puis
// page v3 du 07/12/2026 : l'affiche Lunch and Learn passe en premier). Les
// sites ont quitte ce fichier : ils vivent dans `data/cv-travaux.ts`.
export type Ecran = {
  id: string
  titre: string
  secteur: string
  src: string
  video?: string
  href: string
  lien: 'instagram'
  court?: string
}

const INSTA = 'https://www.instagram.com/chabadoncampuslyon/'
const H = '/images/realisations/habad/'
const HABAD: Omit<Ecran, 'href' | 'lien'>[] = [
  { id: 'habad-lunch-and-learn', court: 'Lunch and Learn', titre: 'Affiche · Lunch and Learn', secteur: 'Habad Étudiants Lyon', src: `${H}lunch-and-learn.webp` },
  { id: 'habad-cours-lundi', court: 'Cours lundi', titre: 'Story · Cours du lundi', secteur: 'Habad Étudiants Lyon', src: `${H}cours-lundi.webp` },
  { id: 'habad-reel-critique', court: 'Reel resto', titre: 'Reel · Critique gastronomique', secteur: 'Habad Étudiants Lyon', src: `${H}critique.jpg`, video: `${H}critique.mp4` },
  { id: 'habad-farbrengen', court: 'Farbrengen', titre: 'Story · Farbrengen', secteur: 'Habad Étudiants Lyon', src: `${H}farbrengen.webp` },
  { id: 'habad-bbq', court: 'BBQ', titre: 'Story · BBQ de rentrée', secteur: 'Habad Étudiants Lyon', src: `${H}bbq.webp` },
  { id: 'habad-roch-hachana', court: 'Roch Hachana', titre: 'Story · Roch Hachana', secteur: 'Habad Étudiants Lyon', src: `${H}roch-hachana.webp` },
  { id: 'habad-reel-soukka', court: 'Reel soukka', titre: 'Reel · Soirée soukka', secteur: 'Habad Étudiants Lyon', src: `${H}soukka-reel.jpg`, video: `${H}soukka-reel.mp4` },
  { id: 'habad-lausanne', court: 'Lausanne', titre: 'Story · Shabbat à Lausanne', secteur: 'Habad Étudiants Lyon', src: `${H}lausanne.webp` },
  { id: 'habad-tsedaka', court: 'Tsedaka', titre: 'Story · Tsedaka', secteur: 'Habad Étudiants Lyon', src: `${H}tsedaka.webp` },
  { id: 'habad-soukka', court: 'Soukka', titre: 'Story · Soukka complet', secteur: 'Habad Étudiants Lyon', src: `${H}soukka.webp` },
  { id: 'habad-ohel', court: 'Chez le Rabbi', titre: 'Story · Chez le Rabbi', secteur: 'Habad Étudiants Lyon', src: `${H}ohel.webp` },
]

export const designs: Ecran[] = HABAD.map((e) => ({ ...e, href: INSTA, lien: 'instagram' as const }))
