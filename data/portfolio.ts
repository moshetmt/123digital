export interface PortfolioProject {
  id: string
  title: string
  category: string
  sector: string
  description: string
  results: string
  /** Version courte du resultat, pour les emplacements etroits (carte de
   *  preuve du hero). Decouper `results` automatiquement amputait la
   *  punchline la plus forte. */
  metric?: string
  tags: string[]
  featured: boolean
  screenshot?: string
  url?: string
}

// Seuls les cas vérifiables (site en ligne) sont présentés.
// Décision opérateur du 31/07 : les 3 cas illustratifs ont été retirés
// (audit concurrence 2026-07-29, implication n°1). Ne pas en réinventer.
export const projects: PortfolioProject[] = [
  {
    id: 'mishpacha-tours',
    title: 'Mishpacha Tours',
    category: 'Création web + SEO + Logo',
    sector: 'Tourisme · Lyon',
    description:
      'Nom, logo et site en quatre langues pour une guide qui fait visiter le Lyon juif à des familles venues de l’étranger.',
    results: 'Une première demande de séjour venue de Google le lendemain de la mise en ligne, sans publicité',
    metric: 'Demande dès le lendemain',
    tags: ['Création web', 'SEO', 'Logo', 'Lyon'],
    featured: true,
    url: 'https://mishpachatours.com',
    screenshot: '/images/realisations/mishpacha-tours-2026-12-maquette.webp',
  },
  {
    id: 'clim69',
    title: 'Clim69',
    category: 'SEA + Refonte web',
    sector: 'Climatisation · Villeurbanne',
    description:
      'Compte Google Ads monté de zéro, refonte du site, 19 pages locales, suivi des appels et devis.',
    // Le client ne veut pas que ses montants soient publics. Le resultat est
    // donc decrit sans montant ni rapport : « chaque euro en rapporte plusieurs »
    // a ete retire le 22/12, faute de preuve verifiable par le visiteur.
    results: 'Appels et demandes de devis suivis chaque jour, campagnes réglées sur ces demandes',
    metric: 'Appels et devis suivis',
    tags: ['Google Ads', 'Refonte web', 'SEO local', 'Villeurbanne'],
    featured: true,
    url: 'https://clim69.fr',
    screenshot: '/images/realisations/clim69-2026-12-maquette.webp',
  },
  // Rhône Déconstruction retiré le 06/10 (décision opérateur) : le site du client
  // est en erreur 500 chez son hébergeur. Entrée et étude de cas dans l'historique git.
  {
    id: 'appli-mivtsaim',
    title: 'Appli Mivtsaïm',
    category: 'Application web sur mesure',
    sector: 'Association · Lyon',
    description:
      'Une appli de tournées à pied pour les bénévoles d’une association : carte, itinéraire, résultat noté à chaque porte. Elle s’installe sur le téléphone sans passer par un magasin d’applis.',
    results: 'Une route de dix adresses dans l’ordre de marche, partagée en un message',
    metric: 'Dix adresses, une route',
    tags: ['Application web', 'Outil sur mesure', 'Carte', 'Lyon'],
    featured: true,
    screenshot: '/images/realisations/appli-tournees-maquette.webp',
  },
  {
    id: 'aplus-audition',
    title: 'A+ Audition',
    category: 'Création web + SEO local',
    sector: 'Santé & Audioprothèse',
    description:
      "Refonte du site et optimisation SEO local pour un cabinet d'audioprothèse à Cannes, avec mise en avant des aides auditives remboursées et des services de bilan auditif.",
    // Décision opérateur du 20/08 : aucun chiffre client nommé sur le site.
    results: 'Site refondu, structure SEO locale déployée pour les recherches audioprothèse à Cannes.',
    tags: ['SEO local', 'Création web', 'Santé', 'Cannes'],
    featured: true,
    url: 'https://aplusaudition.fr',
    screenshot: '/images/realisations/aplusaudition-maquette.webp',
  },
  {
    id: 'habad-etudiants-lyon',
    title: 'Habad Étudiants Lyon',
    category: 'Réseaux sociaux + Charte',
    sector: 'Association étudiante · Lyon',
    description:
      'Charte graphique, carrousels et stories Instagram, statuts WhatsApp, formulaires d\'inscription aux événements et suivi des inscrits.',
    results: 'Une identité reconnaissable, des posts chaque semaine, des inscriptions suivies',
    metric: 'Posts chaque semaine',
    tags: ['Instagram', 'Charte graphique', 'Inscriptions', 'Lyon'],
    featured: true,
    url: 'https://www.instagram.com/chabadoncampuslyon/',
    screenshot: '/images/realisations/habad-etudiants-lyon-maquette.webp',
  },
  {
    id: 'mdj17',
    title: 'Maison des Jeunes 17',
    category: 'Charte graphique + Réseaux sociaux',
    sector: 'Association jeunesse · Paris 17e',
    description:
      'Logo où le 17 se cache dans une menorah, typographie latin et hébreu, couleurs, flamme tracée au compas, stories et présentation de la charte.',
    results: 'Un kit d’identité qu’un graphiste peut lire et défendre, et des stories reconnaissables au premier coup d’œil',
    metric: 'Une identité à elle',
    tags: ['Charte graphique', 'Logo', 'Instagram', 'Paris 17e'],
    featured: true,
    url: 'https://www.instagram.com/maisondesjeunes17/',
    screenshot: '/images/realisations/mdj17-maquette.webp',
  },
  {
    id: 'reels-habad-etudiants-lyon',
    title: 'Reels Habad Étudiants Lyon',
    category: 'Vidéo + Réseaux sociaux',
    sector: 'Association étudiante · Lyon',
    description:
      'Tournage, montage, sous-titres, sons et cadrage des reels Instagram d’une association étudiante : BBQ de rentrée et micro-trottoir de Soukkot.',
    results: 'Un reel de 75 secondes à 10 000 vues pour un compte d’environ 1 000 abonnés, sans publicité',
    metric: '10 000 vues, zéro euro de pub',
    tags: ['Reels', 'Instagram', 'Montage', 'Lyon'],
    featured: true,
    url: 'https://www.instagram.com/reel/DdpAOO8MDSF/',
    screenshot: '/images/realisations/reels-habad-etudiants-lyon-maquette.webp',
  },
  {
    id: 'cours-anglais-esthetique',
    title: 'Cours 2.0',
    category: 'Outil sur mesure + Supports pédagogiques',
    sector: 'Enseignement · Lycée professionnel',
    description:
      'Un outil qui fabrique les fiches d’anglais d’une enseignante pour quatre filières d’esthétique : fiche élève, document professeur et test, prêts à photocopier en niveaux de gris.',
    results: 'Un support demandé en une phrase, un PDF prêt pour la photocopieuse du lycée',
    metric: 'Une phrase, un PDF',
    tags: ['Outil sur mesure', 'Supports de cours', 'Anglais', 'Esthétique'],
    featured: true,
    screenshot: '/images/realisations/cours-anglais-esthetique-maquette.webp',
  },
]
