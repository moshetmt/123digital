import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Download, Mail, Phone, Star } from 'lucide-react'
import { cvContent, type CvLocale } from '@/data/cv'
import { AVIS_GOOGLE } from '@/lib/avis-google'
import { CvAvatar } from './CvAvatar'
import { CvParcours } from './CvParcours'
import { CvApplis } from './CvApplis'
import { CvCampagnes } from './CvCampagnes'
import { CvSites } from './CvSites'
import { CvStories } from './CvStories'

/**
 * lucide-react 1.x ne fournit plus les logos de marque, d'ou ce glyphe local.
 * Trace officiel du logo LinkedIn : le carre plein avec le « in » evide.
 */
function LinkedinGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

// Charte 123digital, version nuit : fond 950 (encre), texte clair, vert 400 en
// accent, filets 200 en transparence. Le vert 600 #00713D ne sert qu'au fond
// des boutons (en texte sur l'encre, il ne passe pas le contraste).
const C = {
  fond: '#131814',
  titre: '#F2F7F4',
  texte: '#C9D6CE',
  discret: '#8FA497',
  accent: '#6FB791',
  filet: 'rgba(205, 230, 216, 0.14)',
  bouton: '#00713D',
  carte: '#1A211C',
}

const SECTION_TITRE = {
  fontSize: '0.8rem',
  fontWeight: 800,
  letterSpacing: '0.12em',
  textTransform: 'uppercase' as const,
  color: C.titre,
}

/**
 * Page /portfolio (FR) et /en/portfolio (EN), gabarit valide le 26/10/2026 :
 * colonne de gauche fixe sur ordinateur (photo, nom, titre, navigation par
 * ancres, liens), colonne de droite qui defile. Sur telephone, tout s'empile,
 * photo en premier.
 */
export function CvPage({ locale }: { locale: CvLocale }) {
  const c = cvContent[locale]
  const { identity } = c

  const [metier] = identity.role.split(' · ')

  // Sommaire en pastilles : une ancre par section, dans l'ordre de la page.
  const sections = locale === 'fr'
    ? { sites: 'Sites', ads: 'Google Ads', applis: 'Applis', designs: 'Design et vidéo' }
    : { sites: 'Websites', ads: 'Google Ads', applis: 'Apps', designs: 'Design & video' }
  const pastilles = [
    { href: '#sites', label: sections.sites },
    { href: '#google-ads', label: sections.ads },
    { href: '#applis', label: sections.applis },
    { href: '#designs', label: sections.designs },
  ]

  const avis = { unite: locale === 'fr' ? `${AVIS_GOOGLE.nombre} avis` : `${AVIS_GOOGLE.nombre} reviews` }

  const lignes = [
    { href: `mailto:${identity.email}`, libelle: 'Email', valeur: identity.email, icon: <Mail size={17} aria-hidden />, externe: false },
    { href: identity.phoneHref, libelle: locale === 'fr' ? 'Téléphone' : 'Phone', valeur: identity.phone, icon: <Phone size={17} aria-hidden />, externe: false },
    { href: identity.linkedin, libelle: 'LinkedIn', valeur: identity.name, icon: <LinkedinGlyph size={16} />, externe: true },
  ]

  const rond = { width: '2.6rem', height: '2.6rem', borderRadius: '9999px', backgroundColor: 'rgba(0,0,0,0.22)' }
  const rondProfil = { width: '2.75rem', height: '2.75rem', borderRadius: '9999px', backgroundColor: 'rgba(205, 230, 216, 0.1)', border: `1px solid ${C.filet}`, color: C.titre }

  // Titre de section : collant en haut sur telephone (comme le gabarit de
  // reference), simple intertitre sur ordinateur.
  const titreSection = (texte: string) => (
    <div
      className="sticky top-0 z-20 mb-2 bg-[rgba(19,24,20,0.92)] backdrop-blur-sm lg:static lg:mb-4 lg:bg-transparent lg:backdrop-blur-none"
      style={{ padding: '1.1rem 0' }}
    >
      <h2 style={SECTION_TITRE}>{texte}</h2>
    </div>
  )

  return (
    <div style={{ backgroundColor: C.fond, color: C.texte, minHeight: '100vh', overflowX: 'clip' }}>
      {/* Sous-ensemble de Noto Color Emoji (7 emoji, quelques Ko) pour les drapeaux sur Windows. */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&text=%F0%9F%92%BB%F0%9F%94%8E%F0%9F%93%88%F0%9F%A4%96%F0%9F%87%AB%F0%9F%87%B7%F0%9F%87%AC%F0%9F%87%A7%F0%9F%87%AE%F0%9F%87%B1&display=swap" precedence="default" />
      <div
        className="mx-auto"
        style={{ maxWidth: '38rem', padding: '0 clamp(1rem, 5vw, 2rem)' }}
      >
        {/* En-tete : logo, carte de profil resserree (tient dans le premier ecran d'un iPhone). */}
        <header style={{ paddingTop: 'clamp(1rem, 3vh, 2rem)', paddingBottom: '1.5rem' }}>
          <div className="flex justify-center" style={{ marginBottom: '1rem' }}>
            <Link href={c.nav.backHref} aria-label={c.nav.backToSite} className="transition-opacity hover:opacity-80">
              <Image src="/images/logo-nuit.svg" alt="123digital" width={273} height={56} unoptimized priority style={{ width: 130, height: 'auto' }} />
            </Link>
          </div>
          <div
            className="flex flex-col items-center text-center"
            style={{ backgroundColor: '#0B0F0C', borderRadius: '2rem', padding: '1.25rem clamp(0.9rem, 3vw, 1.25rem) 1rem' }}
          >
            <CvAvatar alt={identity.portraitAlt} fermer={locale === 'fr' ? 'Fermer' : 'Close'} />
            <h1 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.3rem)', fontWeight: 800, color: C.titre, lineHeight: 1.05, letterSpacing: '-0.025em', marginTop: '0.8rem' }}>
              {identity.name}
            </h1>
            <p style={{ fontSize: '0.88rem', color: C.discret, lineHeight: 1.35, marginTop: '0.3rem' }}>
              {metier} · {identity.location}
            </p>
            <p style={{ fontSize: '0.92rem', color: C.texte, lineHeight: 1.45, marginTop: '0.6rem' }}>{identity.pitch}</p>

            {/* Sommaire : une ligne qui glisse au doigt si elle deborde, sans boucle. */}
            <nav aria-label={c.nav.menuLabel} className="w-full">
              <ul className="flex overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ listStyle: 'none', padding: '0.1rem 0', margin: '0.8rem 0 0', gap: '0.4rem' }}>
                {pastilles.map((p) => (
                  <li key={p.href} className="shrink-0">
                    <a
                      href={p.href}
                      className="inline-flex min-h-11 items-center whitespace-nowrap transition-[transform,background-color] duration-150 hover:bg-[rgba(111,183,145,0.25)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
                      style={{ fontSize: '0.86rem', fontWeight: 600, color: C.titre, backgroundColor: 'rgba(205, 230, 216, 0.1)', border: `1px solid ${C.filet}`, borderRadius: '9999px', padding: '0 1rem' }}
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Une rangee : note Google, trois contacts, CV en PDF, langue (passe a la ligne sur petit ecran). */}
            <div className="flex flex-wrap items-center justify-center" style={{ gap: '0.45rem', marginTop: '0.7rem' }}>
              <a
                href={AVIS_GOOGLE.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${locale === 'fr' ? 'Avis Google' : 'Google reviews'} : ${AVIS_GOOGLE.note}, ${avis.unite}`}
                className="inline-flex min-h-11 items-center gap-1.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
                style={{ ...rondProfil, width: 'auto', padding: '0 0.85rem', fontSize: '0.86rem', fontWeight: 700 }}
              >
                <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden style={{ color: C.accent }} />
                {AVIS_GOOGLE.note}
                <span style={{ fontWeight: 500, color: C.discret }}>· {avis.unite}</span>
              </a>
              {lignes.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  aria-label={`${l.libelle} : ${l.valeur}`}
                  {...(l.externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center justify-center transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
                  style={rondProfil}
                >
                  {l.icon}
                </a>
              ))}
              <a
                href={identity.cvFile}
                download
                className="inline-flex min-h-11 items-center gap-1.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
                style={{ ...rondProfil, width: 'auto', padding: '0 0.95rem', fontSize: '0.86rem', fontWeight: 700 }}
              >
                <Download size={15} aria-hidden />
                {locale === 'fr' ? 'CV en PDF' : 'PDF résumé'}
              </a>
              <Link
                href={c.nav.switchHref}
                aria-label={c.nav.switchAria}
                className="flex items-center justify-center transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
                style={{ ...rondProfil, fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.06em' }}
              >
                {c.nav.switchLabel}
              </Link>
            </div>
          </div>
        </header>


        {/* Colonne unique : sites, Google Ads, applis, design, a propos, parcours, contact. */}
        <div style={{ paddingBottom: '4rem' }}>
          <section id="sites" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }}>
            {titreSection(sections.sites)}
            <CvSites locale={locale} label={sections.sites} voir={c.work.openSite} />
          </section>

          <section id="google-ads" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }}>
            {titreSection(sections.ads)}
            <CvCampagnes locale={locale} />
          </section>

          <section id="applis" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }}>
            {titreSection(sections.applis)}
            <CvApplis locale={locale} />
          </section>

          <section id="designs" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }}>
            {titreSection(sections.designs)}
            <CvStories
              intro={locale === 'fr' ? 'Affiches, stories et reels faits pour Habad Étudiants Lyon. Touchez une image.' : 'Posters, stories and reels made for Habad Étudiants Lyon. Tap an image.'}
              voir={c.work.openInstagram}
              fermer={locale === 'fr' ? 'Fermer' : 'Close'}
            />
          </section>

          <section id="a-propos" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }} aria-label={c.nav.about}>
            {titreSection(c.nav.about)}
            <p style={{ fontSize: '1rem', lineHeight: 1.75, color: C.texte }}>{c.intro.body}</p>

            {/* Personnalite : le profil vient d'un test passe chez un editeur,
                la source est affichee avec lui. */}
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.discret, marginBottom: '0.45rem' }}>
                {c.intro.traitsLabel}
              </p>
              <p style={{ fontSize: '0.92rem', color: C.texte }}>
                <span style={{ fontWeight: 700, color: C.accent }}>{c.intro.traitsProfile}</span>
                {c.intro.traits.length > 0 && ' · '}
                {c.intro.traits.join(' · ')}
              </p>
              <p style={{ fontSize: '0.78rem', color: C.discret, marginTop: '0.45rem' }}>
                {c.intro.traitsSourceUrl ? (
                  <a href={c.intro.traitsSourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1" style={{ color: C.accent, fontWeight: 600 }}>
                    {c.intro.traitsSource} <ArrowUpRight size={12} aria-hidden />
                  </a>
                ) : (
                  c.intro.traitsSource
                )}
              </p>
            </div>
          </section>

          <section id="parcours" className="scroll-mt-16" style={{ marginBottom: 'clamp(4rem, 10vh, 6rem)' }}>
            {titreSection(c.experience.heading)}
            <CvParcours c={c} sep={locale === 'fr' ? ' :' : ':'} />
          </section>

          <section id="contact" className="scroll-mt-16">
            {titreSection(c.nav.contact)}
            <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: C.titre, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              {c.contact.heading}
            </p>
            <p style={{ fontSize: '1rem', color: C.texte, lineHeight: 1.65, marginTop: '0.7rem' }}>{c.contact.body}</p>

            {/* Panneau des contacts : bord haut en vague qui monte vers la droite, une
                ligne par contact (pastille, libelle, valeur, fleche ronde). */}
            <div className="relative" style={{ marginTop: '1.5rem' }}>
              <svg viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden className="block w-full" style={{ height: '2.75rem' }}>
                <path d="M0 44V40Q0 18 22 18H170C205 18 210 0 245 0H372Q400 0 400 28V44Z" fill={C.bouton} />
              </svg>
              <span aria-hidden className="absolute" style={{ left: 'calc(42% - 3rem)', top: '1.55rem', width: '2.2rem', height: '0.22rem', borderRadius: '9999px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
              <div style={{ marginTop: '-1px', background: `linear-gradient(180deg, ${C.bouton} 0%, #0A4A2A 100%)`, borderRadius: '0 0 1.9rem 1.9rem', padding: '0.4rem 1.1rem 1.1rem' }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', margin: '0 0 0.6rem 0.2rem' }}>
                  {locale === 'fr' ? 'Coordonnées' : 'Contact details'}
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {lignes.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...(l.externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="flex items-center gap-3 transition-opacity hover:opacity-80"
                        style={{ padding: '0.5rem 0', color: '#FFFFFF' }}
                      >
                        <span className="flex shrink-0 items-center justify-center" style={rond}>{l.icon}</span>
                        <span className="flex min-w-0 flex-1 flex-col text-left">
                          <span style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.7)' }}>{l.libelle}</span>
                          <span className="truncate" style={{ fontSize: '0.95rem', fontWeight: 600 }}>{l.valeur}</span>
                        </span>
                        <span className="flex shrink-0 items-center justify-center" style={rond}><ArrowUpRight size={17} aria-hidden /></span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between" style={{ marginTop: '0.8rem' }}>
                  <Link href={c.nav.backHref} aria-label={c.nav.backToSite} className="flex items-center" style={{ backgroundColor: 'rgba(0,0,0,0.22)', borderRadius: '9999px', padding: '0.7rem 1.1rem' }}>
                    <Image src="/images/logo-nuit.svg" alt="123digital" width={273} height={56} unoptimized style={{ width: 104, height: 'auto' }} />
                  </Link>
                  <a
                    href={identity.cvFile}
                    download
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
                    style={{ backgroundColor: 'rgba(0,0,0,0.22)', borderRadius: '9999px', padding: '0.75rem 1.1rem', fontSize: '0.86rem', fontWeight: 700, color: '#FFFFFF' }}
                  >
                    <Download size={17} aria-hidden />
                    {locale === 'fr' ? 'CV en PDF' : 'PDF résumé'}
                  </a>
                </div>
              </div>
            </div>

            <p style={{ marginTop: '2.5rem', fontSize: '0.85rem' }}>
              <Link href={c.nav.backHref} className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4" style={{ color: C.accent, fontWeight: 700 }}>
                {c.nav.backToSite} <ArrowUpRight size={14} aria-hidden />
              </Link>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
