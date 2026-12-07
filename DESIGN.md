---
name: 123digital
description: "Un consultant, un écran, un clic. Site vitrine de Maurice Timsit, consultant digital à Lyon, en blanc et en une seule teinte verte."
colors:
  white: "oklch(1 0 0)"
  green-50: "oklch(0.985 0.006 155)"
  green-100: "oklch(0.960 0.012 155)"
  green-200: "oklch(0.900 0.040 155)"
  green-300: "oklch(0.820 0.060 155)"
  green-400: "oklch(0.720 0.090 155)"
  green-500: "oklch(0.600 0.120 155)"
  green-600: "oklch(0.485 0.128 155)"
  green-700: "oklch(0.420 0.115 155)"
  green-800: "oklch(0.320 0.080 155)"
  green-900: "oklch(0.240 0.040 155)"
  green-950: "oklch(0.195 0.006 155)"
  alert: "#C9401C"
  destructive: "oklch(0.505 0.190 27)"
typography:
  display:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 4.2vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.8rem, 3.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 4vw, 2.1rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.02rem, 3.9vw, 1.3rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-card:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "clamp(0.85rem, 2.9vw, 0.98rem)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0em"
  label:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.08em"
  button:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  chip:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  control: "0.5rem"
  media: "1.375rem"
  faq: "1.5rem"
  card: "2rem"
  pill: "9999px"
spacing:
  section-x: "1.5rem"
  section-y: "4.5rem"
  card-padding: "1.6rem"
  container: "1280px"
  field-height: "44px"
  header-height: "4rem"
  call-button: "52px"
components:
  button-primary:
    backgroundColor: "{colors.green-600}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.green-700}"
    textColor: "{colors.white}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.green-700}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
  button-outline-hover:
    backgroundColor: "{colors.green-50}"
    textColor: "{colors.green-700}"
  button-on-green:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-950}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  section-tint:
    backgroundColor: "{colors.green-100}"
    textColor: "{colors.green-800}"
    padding: "{spacing.section-y} {spacing.section-x}"
  chip:
    backgroundColor: "{colors.green-100}"
    textColor: "{colors.green-700}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.6rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-950}"
    rounded: "{rounded.card}"
    padding: "0.75rem 0.9rem"
    height: "{spacing.field-height}"
  header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-950}"
    height: "{spacing.header-height}"
  footer:
    backgroundColor: "{colors.green-950}"
    textColor: "{colors.white}"
  call-button:
    backgroundColor: "{colors.green-600}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "{spacing.call-button}"
---

# Design System: 123digital

## Overview

**Creative North Star: "Un consultant, un écran, un clic"**

123digital montre à une PME ce que son client voit quand il la cherche : un résultat Google, une fiche Maps, une annonce, un formulaire. Le curseur du logo clique dessus. La marque reste sobre parce que le sujet du site est l'écran du client, jamais 123digital. La personnalité est celle d'un artisan du web qui parle en « je », montre avant d'expliquer et ne vend pas de jargon. La cible est le dirigeant de TPE ou PME et l'artisan d'Auvergne-Rhône-Alpes, de 35 à 60 ans, qui juge un site en trois secondes sur téléphone.

Le système tient en une teinte, le vert du logo (teinte oklch 155), déclinée du blanc à l'encre. Le fond est blanc. Les encarts sont des cartes blanches ombrées posées sur des sections vert 100 (« bento lisible », coins à 32 px). Les boutons sont des pilules terminées par un rond fléché. Une seule police, Rethink Sans, sert tout le site. Le registre visé est celui d'un cabinet de conseil.

**Key Characteristics:**
- Blanc comme fond de page, une seule famille de couleur (le vert du logo) du blanc à l'encre, plus une alerte réservée aux audits.
- Aucun gris neutre, aucun noir pur : chaque neutre est une nuance du vert.
- Rethink Sans en graisse 800 pour les titres, 400 pour le corps, aucune seconde police.
- Encarts blancs à coins de 32 px avec une ombre verte très douce, sur sections vert 100.
- Boutons en pilule avec un rond fléché qui tourne de 45° au survol.
- Tout aligné à gauche, une seule zone sombre par page (le pied de page en vert 950).
- Anti-références nommées par la charte : le look « agence digitale » (dégradés, verre dépoli, mascottes), le look « site généré », le crème et le beige, la SaaS américaine.

## Colors

Une palette monochrome : onze nuances d'une même teinte verte (oklch hue 155) du blanc à l'encre, plus une alerte hors teinte. La charte le formule ainsi : aucun gris neutre, aucun noir pur.

### Primary
- **Vert du logo** (`green-600`, oklch(0.485 0.128 155), #00713D dans la charte) : boutons pleins, liens, icône d'état actif, le mot mis en valeur d'un titre. Il est rare : un bouton principal par écran. Au-delà de 10 % de la surface d'un écran, il y en a trop. Texte blanc dessus : 6:1 environ.
- **Vert foncé de survol** (`green-700`, oklch(0.420 0.115 155)) : survol et état pressé du 600, texte des boutons contour.

### Secondary
- **Vert moyen** (`green-500`, oklch(0.600 0.120 155)) : éléments décoratifs non lus (barres de graphique, progression) et bordure des champs de formulaire (3,7:1 sur blanc, seuil WCAG 1.4.11). Jamais du texte sur blanc.

### Tertiary
- **Alerte** (`alert`, #C9401C) : « ce qui ne va pas » dans les audits envoyés aux prospects et les posts d'alerte. Jamais en décoration, jamais en bouton, jamais sur le site vitrine hors tableau d'audit. Sur fond blanc seulement en dessous de 18 px (4,4:1 sur un aplat 100, insuffisant pour un label).
- **Erreur de formulaire** (`destructive`, oklch(0.505 0.190 27)) : bordure d'un champ en erreur.

### Neutral
- **Blanc** (`white`) : fond de page, fond des encarts, texte sur bouton plein et sur pied de page.
- **Vert 50** (`green-50`) : fond des cartes posées sur le blanc, survol d'un bouton contour.
- **Vert 100** (`green-100`) : aplat des sections alternées (une sur deux au maximum, jamais deux consécutives), fond des pastilles, sélection de texte.
- **Vert 200** (`green-200`) : filets, bordures, séparateurs.
- **Vert 300** (`green-300`) : texte secondaire sur le pied de page.
- **Vert 400** (`green-400`) : liens et titres du pied de page, anneau de focus sur fond sombre.
- **Vert 800** (`green-800`) : corps de texte sur fond clair.
- **Vert 900** (`green-900`) : fond des cartes posées sur le 950.
- **Encre** (`green-950`) : titres, texte fort, fond du pied de page, seule zone sombre.

### Named Rules
**The One Hue Rule.** Toute couleur du site est une nuance de la teinte 155 ou l'alerte. Une couleur étrangère (orange, bleu, vert WhatsApp) n'entre pas.

**The Rare Green Rule.** Le vert 600 porte l'action et le mot clé. Si un écran a plus de 10 % de sa surface en 600, il faut retirer du vert.

**The Dark Footer Rule.** Une seule zone sombre par page : le pied de page en 950. Sur ce fond, texte en blanc, secondaire en 300, liens et titres en 400. Jamais 500 ni 600 (3:1 et moins).

**The Two Greys Rule.** Sur blanc, titre en 950, corps en 800, légende en 800 à 14 px. Il n'existe pas de troisième gris.

## Typography

**Display Font:** Rethink Sans (avec ui-sans-serif, system-ui, Segoe UI, Helvetica, Arial)
**Body Font:** Rethink Sans (même famille)
**Label/Mono Font:** aucune. Le code n'a pas de police mono dans l'interface.

**Character:** une sans-serif géométrique et ronde, dessinée par Hans Thiessen, variable de 400 à 800, chargée par next/font (Google). Elle garde la rondeur de la famille Google Sans, passe le test des accents sur capitales (Î, Ï, Ê, Â en 800) et n'est pas une police de gabarit. Les titres, les alias `heading`, `display` et `serif` pointent tous dessus.

### Hierarchy
- **Display** (800, clamp(1.9rem, 4.2vw, 3.25rem), 1,05) : titre de la bannière d'accueil, interlettrage -0,03 em.
- **Headline** (800, clamp(1.8rem, 3.6vw, 2.75rem), 1,05) : h1 des pages intérieures, -0,025 em.
- **Title** (800, clamp(1.4rem, 4vw, 2.1rem), 1,1) : h2 de section, -0,02 em.
- **Subtitle** (800, clamp(1.02rem, 3.9vw, 1.3rem), 1,15) : h3 des cartes, -0,01 em.
- **Body** (400, 1rem, 1,55) : texte courant. Le corps de texte prend la couleur 800. Largeur de lecture de 58 caractères dans les bannières, 65 dans les sections.
- **Body card** (500, clamp(0.85rem, 2.9vw, 0.98rem), 1,35) : description dans une carte.
- **Label** (800, 0.72rem, +0,08 em, capitales) : titres de colonnes du pied de page, surtitres de cartes.
- **Button** (700, 0.85rem, 1,2) : libellé des boutons.

### Named Rules
**The One Family Rule.** Rethink Sans seule. Aucune seconde police, aucune italique de titre (les `<em>` des titres restent droits), aucune police d'écriture. Instrument Serif est exclue sur tous les visuels.

**The Accent Line Rule.** Les titres ne descendent jamais sous un interligne de 1,05, pour que les accents des capitales ne touchent pas la ligne du dessus. Un seul mot par titre peut passer en vert 600, jamais deux, jamais une phrase.

## Layout

Une colonne sur téléphone, avec des sections condensées (accordéon pour les listes de plus de quatre éléments, jamais une pile de cartes). Sur ordinateur, grille de 12 colonnes dans un conteneur de 1280 px au plus (en-tête `max-w-7xl`, pied de page 1280 px), gouttière de 24 px. Les sections ont 1,5 rem de marge latérale et un padding vertical fluide qui monte à 4,5 rem (`clamp(1.6rem, 5vw, 4.5rem)`). Les bannières d'accueil et de pages se partagent en deux colonnes (1,15 fr et 0,85 fr) dès 1024 px quand une illustration les accompagne.

Le rythme alterne fond blanc et sections vert 100, jamais deux sections 100 d'affilée. Tout est aligné à gauche, titres compris, selon la charte. Le seul bloc centré autorisé est un bouton d'appel à l'action isolé en fin de page. Points de rupture réellement utilisés : 480 px (boutons resserrés), 640 px (feuille de réservation, bandeau cookies), 1024 px (menu complet, deux colonnes), 1280 px (numéro de téléphone affiché en toutes lettres).

Sur téléphone, deux boutons ronds fixes (WhatsApp et appel) restent en bas à droite. Le bandeau cookies se place au-dessus d'eux et ne recouvre jamais le titre ni le bouton du premier écran.

## Elevation & Depth

La profondeur vient d'un mélange de couches tonales et d'une seule ombre. Le fond blanc porte des sections vert 100, et les cartes blanches se détachent par leur ombre verte diffuse. Rien d'autre ne projette d'ombre : les boutons, l'en-tête (filet 200 en bas) et les champs restent plats.

### Shadow Vocabulary
- **Ombre de carte** (`box-shadow: 0 1px 2px oklch(0.30 0.06 155 / 6%), 0 8px 24px oklch(0.30 0.06 155 / 9%)`, variable `--ombre-carte`) : toutes les cartes blanches, y compris les questions de FAQ, les tuiles de villes et la pastille d'information de la section Zones.

### Named Rules
**The One Shadow Rule.** Une seule ombre sur le site, teintée de vert et très douce. Elle sert à séparer une carte blanche de son fond vert 100, pas à décorer. Un premier essai de carte vert 50 sur blanc sans ombre a été refusé : « on ne distingue pas les cases du fond ».

**The No Halo Rule.** Aucun halo lumineux autour d'un texte, d'une carte ou d'une capture.

## Shapes

Le langage de forme repose sur deux familles de coins. Les surfaces (cartes, images emboîtées, cadres) ont des coins très généreux : 32 px pour les encarts, 24 px pour les cartes de FAQ et les tuiles photo, 22 px pour une image ou capture posée dans un encart. Les éléments d'action sont des pilules (9999 px). Les champs de formulaire visent 8 px selon la charte (voir l'écart ouvert dans Components).

La variable CSS `--radius` vaut 2 rem et les paliers `lg` à `3xl` de Tailwind lui sont alignés. L'utilitaire `rounded` seul est redéfini à la même valeur, donc tout `rounded` nu rend 32 px.

Les icônes sont en trait (Lucide, 1,5 px, coins arrondis, grille 24 px), jamais pleines, jamais dans un cercle coloré. Les filets (1 px, vert 200) séparent deux sections ou tracent un tableau. Aucun rail d'accent sur le côté d'une carte, aucune bulle, aucun cercle décoratif.

## Components

### Buttons
- **Shape:** pilule (9999 px), jamais un bouton carré. Chaque bouton d'action est terminé par un rond fléché : un disque de 1,75 rem de la couleur du texte, avec une flèche ↗ évidée qui laisse voir le fond du bouton.
- **Primary** (`.btn-plein`) : fond vert 600, texte blanc, bordure 1 px de la même couleur, padding 0.6rem 1.15rem, graisse 700 à 0,85 rem. Une seule action principale par écran.
- **Hover / Focus:** le fond passe en vert 700 en 150 ms, la flèche tourne de 45° en 200 ms. Au toucher, le bouton rétrécit à `scale(0.97)`. L'anneau de focus attendu est de 2 px décalé de 2 px, en vert 600 sur fond clair et en vert 400 sur fond 950.
- **Secondary** (`.btn-contour`) : fond transparent, filet 1 px et texte en vert 700. Au survol, fond vert 50.
- **On green** (`.btn-contour-inverse`) : sur bannière verte, texte blanc, filet blanc à 70 %, fond blanc à 12 % au survol. Le bouton d'appel de la bannière d'accueil est blanc plein avec texte vert 700.
- **Choix sans flèche** (`.btn-sans-fleche`) : retire le rond, pour les créneaux de rendez-vous.
- **Round** : les boutons flottants Appeler et WhatsApp sont des disques de 52 px. Le sélecteur de langue et le numéro de l'en-tête sont des pilules sans rond.

### Cards / Containers
- **Corner Style:** 32 px (`--radius`).
- **Background:** blanc, posé sur une section vert 100. Pas de filet.
- **Shadow Strategy:** l'ombre de carte, voir Elevation & Depth.
- **Border:** aucune sur les encarts. Une carte vert 50 avec filet 200 (`.card-light`) existe pour les blocs posés sur blanc.
- **Internal Padding:** fluide, jusqu'à 1,6 rem (`clamp(1rem, 3.5vw, 1.6rem)`).
- **Titre de carte:** h3 de 800 en 950, description en 500 couleur 800. Les cartes de services portent une illustration de service et un texte court.

### Chips
- **Style:** fond vert 100, texte vert 700, pilule, 0,72 rem en 600, padding 0.2rem 0.6rem.
- **Rule:** une seule ligne, jamais empilées. Si elles débordent, la ligne défile avec un fondu à droite. Décision de Moshé du 27/10 : ses mémoires du 19 et 20/10 sur Mishpacha interdisent les pastilles de mise en page, et la charte 123digital les a réadmises sur une ligne. Les deux règles sont à arbitrer par lui.

### Inputs / Fields
- **Style:** fond blanc, bordure 1 px en vert 500 (3,7:1, jamais 100 ni 200 qui rendent le champ vide invisible), hauteur minimale de 44 px, padding 0.75rem 0.9rem, texte 0,92 rem en 950.
- **Focus:** la bordure passe en vert 600 et un anneau de 2 px décalé de 2 px s'affiche au clavier.
- **Error:** bordure `destructive`. Les messages disent quoi faire : « Il manque votre email ou votre téléphone », jamais « Une erreur est survenue ».
- **Écart ouvert:** la charte donne 8 px aux champs (`--radius-ctrl`), le code leur applique `--radius`, soit 32 px.
- **Formulaire:** trois lignes (prénom, email ou téléphone, besoin).

### Navigation
- **Style:** en-tête collant de 4 rem de haut, fond blanc, filet 200 en bas, logotype seul à gauche (le logo prend toute la hauteur que la barre permet), liens en 700 et 0,875 rem en 950.
- **States:** lien actif en vert 600 sur fond vert 100. Survol en 150 ms, couleur seulement.
- **Mobile:** numéro de téléphone en pilule verte plus un menu ouvert dans une feuille (`Sheet`).
- **Pied de page:** fond 950 uni, logotype version nuit, titres de colonnes en capitales vert 400, liens vert 400 qui passent au blanc au survol.

### Bannière (composant signature)
Bande verte d'ouverture de l'accueil et des pages, avec le décor Pong animé (`PongCanvas`) derrière un texte blanc. Le titre est en blanc 800, le sous-titre en blanc à 86 %, les boutons en blanc plein et contour blanc. Le décor Pong est un élément choisi par Moshé : il ne se retire que sur son mot explicite. Cette bannière est la seule exception aux règles « pas de dégradé » et « tout à gauche » : son fond est un dégradé vert que Pong laisse voir et son titre est centré (`Hero.tsx`, `PageBanner.tsx`). La charte écrite ne mentionne pas cette exception ; un audit la signale comme un écart à faire confirmer par Moshé, pas comme une faute à corriger.

### Bandeau cookies
Bandeau discret avec deux choix (Refuser, Accepter), en bas à gauche sur ordinateur et au-dessus des boutons d'appel sur téléphone.

## Do's and Don'ts

### Do:
- **Do** garder le blanc comme fond de page et alterner avec des sections vert 100, une sur deux au maximum.
- **Do** utiliser le vert 600 (oklch(0.485 0.128 155)) pour une seule action principale par écran, les liens et un mot par titre.
- **Do** poser les encarts en blanc, coins 32 px, avec l'ombre de carte, sur fond vert 100.
- **Do** faire de tout lien d'action un bouton pilule avec rond fléché, visible comme cliquable sans le toucher (flèche, soulignement ou forme de bouton).
- **Do** mesurer le contraste de toute nouvelle paire avant de l'utiliser : texte courant à 4,5:1 au minimum, composants à 3:1.
- **Do** afficher le logo à la taille maximale que la place permet et vérifier que sa signature se lit sur une capture téléphone.
- **Do** écrire « 123digital.fr » dans les textes et rendre chaque logo cliquable vers https://123digital.fr.
- **Do** écrire à la première personne (« je »), en phrases courtes, avec des boutons qui disent ce qui se passe (« Recevoir mon audit »).
- **Do** vérifier sur téléphone puis sur ordinateur, avec le bandeau cookies affiché.

### Don't:
- **Don't** utiliser Instrument Serif, ni aucune seconde police, ni une italique de titre.
- **Don't** ajouter de glow ni de halo lumineux sur un texte, un encart ou une capture.
- **Don't** réintroduire un fond crème, ivoire ou beige, ni un gris neutre, ni un noir pur.
- **Don't** couvrir le titre ni le bouton du premier écran avec le bandeau cookies sur téléphone.
- **Don't** colorer le logo WhatsApp en vert WhatsApp : il prend la couleur du texte ou de la marque.
- **Don't** utiliser l'alerte `#C9401C` ailleurs que pour désigner un problème réel dans un audit.
- **Don't** poser du vert 500 ou 600 en texte sur le pied de page 950 (3:1 et moins).
- **Don't** mettre une icône dans un cercle coloré, un emoji en puce, un rail d'accent sur une carte ou un cercle décoratif.
- **Don't** utiliser de dégradé, de verre dépoli, de fondu d'apparition au défilement, ni de compteur animé de chiffres (seule exception : le fond de la bannière Pong).
- **Don't** centrer un titre ou un paragraphe, hors du bouton d'appel isolé en fin de page et de la bannière Pong.
- **Don't** dire « nous », « notre équipe » ou « notre agence ».
- **Don't** empiler les pastilles sur plusieurs lignes ni afficher une capture d'écran brute : un écran se montre redessiné aux couleurs de la charte.
- **Don't** retirer le décor Pong des bannières ni rebrancher `EcranReconstruit.tsx` sans un mot explicite de Moshé.
- **Don't** utiliser un tiret comme ornement : ni tiret cadratin en tête de légende ou de date, ni trait dessiné avant un mot.
