// Designs, stories et reels faits pour Habad Etudiants Lyon, montres dans la
// section « Design et video » de /portfolio (demande de Moshe du 27/10, puis
// page v3 du 07/12/2026, selection refaite le 08/12 : travaux de novembre et decembre). Les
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
const HABAD: (Omit<Ecran, 'href' | 'lien' | 'secteur'> & { secteur?: string })[] = [
  { id: 'habad-lunch-and-learn', court: 'Lunch and Learn', titre: 'Affiche · Lunch and Learn', src: `${H}lunch-and-learn.webp` },
  { id: 'habad-appli-mivtsaim', court: 'Appli Mivtsaïm', titre: 'Vidéo · Appli Mivtsaïm', src: `${H}appli-mivtsaim.webp`, video: `${H}appli-mivtsaim.mp4` },
  { id: 'habad-salarie-ou-patron', court: 'Salarié ou patron', titre: 'Affiche · T’es salarié ou patron ?', src: `${H}salarie-ou-patron.webp` },
  { id: 'habad-hanouka-cadeau', court: 'Soirée Hanouka', titre: 'Affiche · La soirée des filles', src: `${H}hanouka-cadeau.webp` },
  { id: 'habad-reel-toldot', court: 'Reel Toldot', titre: 'Reel · Après ça, je ne serai plus le même', src: `${H}reel-toldot.webp`, video: `${H}reel-toldot.mp4` },
  { id: 'habad-yaakov-caisse', court: 'La caisse', titre: 'Story · Yaakov a caché sa fille dans une caisse', src: `${H}yaakov-caisse.webp` },
  { id: 'jewishu-affiche', court: 'JewishU', titre: 'Affiche · Étudie. Cumule. Profite.', secteur: 'JewishU Lyon', src: `${H}jewishu.webp` },
  { id: 'habad-reel-50-euros', court: 'Reel 50 euros', titre: 'Reel · Le billet de 50 euros', src: `${H}reel-50-euros.webp`, video: `${H}reel-50-euros.mp4` },
  { id: 'habad-faire-part', court: 'Faire-part', titre: 'Story · Le faire-part de Lavan', src: `${H}faire-part.webp` },
  { id: 'habad-chabbat-vayetse', court: 'Chabbat', titre: 'Story · Horaires de Chabbat', src: `${H}chabbat-vayetse.webp` },
  { id: 'habad-etui-bougies', court: 'Étui de bougies', titre: 'Emballage · Étui de bougies de Chabbat', src: `${H}etui-bougies.webp` },
  { id: 'habad-reel-vayetse', court: 'Reel Vayétsé', titre: 'Reel · Se sentir plus grand', src: `${H}reel-vayetse.webp`, video: `${H}reel-vayetse.mp4` },
  { id: 'habad-tu-te-prends-pour-qui', court: 'Pour qui ?', titre: 'Affiche · Tu te prends pour qui ?', src: `${H}tu-te-prends-pour-qui.webp` },
  { id: 'habad-cahier', court: 'Nouveau cours', titre: 'Story · Nouveau cours pour les filles', src: `${H}cahier-grange-blanche.webp` },
  { id: 'habad-ohel', court: 'Chez le Rabbi', titre: 'Story · Chez le Rabbi', src: `${H}ohel.webp` },
]

export const designs: Ecran[] = HABAD.map((e) => ({ secteur: 'Habad Étudiants Lyon', ...e, href: INSTA, lien: 'instagram' as const }))
