import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import Link from 'next/link'
import sitemap from '@/app/sitemap'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { BASE_URL, breadcrumbSchema } from '@/lib/schema'
import { allVilles } from '@/data/villes'
import { services } from '@/data/services'
import { secteurs } from '@/data/secteurs'
import { articles } from '@/data/blog'
import { etudesDeCas } from '@/data/etudes-de-cas'
import { problemes } from '@/data/problemes'

// Plan du site (23/12/2026). La liste des adresses vient de `sitemap()` : une page
// ajoutée au sitemap apparaît ici sans rien faire. Seuls les libellés sont écrits.

const TITLE = 'Plan du site · 123 Digital'
const DESCRIPTION = 'Toutes les pages de 123digital.fr sur une seule page : services, problèmes fréquents, réalisations, secteurs, villes et articles.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...partage({ title: TITLE, description: DESCRIPTION, path: '/plan-du-site' }),
  alternates: { canonical: `${BASE_URL}/plan-du-site` },
}

const LIBELLES: Record<string, string> = {
  '/': 'Accueil',
  '/a-propos': 'À propos',
  '/consultation': 'Consultations à prix fixe',
  '/audit-gratuit': 'Appel de 15 min offert',
  '/contact': 'Contact',
  '/realisations': 'Toutes les réalisations',
  '/consultant-digital-lyon': 'Consultant digital à Lyon',
  '/consultant-seo-bourg-en-bresse': 'Consultant SEO à Bourg-en-Bresse',
  '/referencement-ia': 'Référencement IA',
  '/consultant-ia-lyon': 'Consultant IA à Lyon',
  '/expert-claude-lyon': 'Expert Claude à Lyon',
  '/assistant-whatsapp-lyon': 'Assistant WhatsApp à Lyon',
  '/formation-claude-lyon': 'Formation Claude à Lyon',
  '/agent-ia-lyon': 'Agent IA pour PME à Lyon',
  '/atelier-ia-seniors-lyon': 'Atelier IA seniors à Lyon',
  '/maintenance-site-web-lyon': 'Maintenance de site web à Lyon',
  '/services': 'Tous les services',
  '/blog': 'Tous les articles',
  '/problemes': 'Tous les problèmes fréquents',
  '/secteurs': 'Tous les secteurs',
  '/en': 'Home',
  '/en/about': 'About',
  '/en/audit': 'Free 15-minute call',
  '/en/contact': 'Contact',
  '/en/realisations': 'Work',
  '/en/services': 'Services',
}
for (const s of services) LIBELLES[`/services/${s.id}`] = s.title
for (const p of problemes) LIBELLES[`/problemes/${p.slug}`] = p.titre
for (const e of etudesDeCas) LIBELLES[`/realisations/${e.slug}`] = e.titre
for (const s of secteurs) LIBELLES[`/secteurs/${s.slug}`] = s.nom
for (const a of articles) LIBELLES[`/blog/${a.slug}`] = a.titre
for (const v of allVilles) {
  LIBELLES[`/${v.slug}`] = v.slug === 'lyon' ? 'Consultant SEO à Lyon' : v.nom
  for (const s of services) LIBELLES[`/${v.slug}/${s.id}`] = `${s.title}, ${v.nom}`
}

const villes = new Set(allVilles.map((v) => v.slug))

const GROUPES = ['Pages principales', 'Services', 'Problèmes fréquents', 'Réalisations', 'Secteurs', 'Villes', 'Blog', 'English'] as const

function groupe(chemin: string): (typeof GROUPES)[number] {
  const racine = chemin.split('/')[1]
  if (racine === 'en') return 'English'
  if (racine === 'services') return 'Services'
  if (racine === 'problemes') return 'Problèmes fréquents'
  if (racine === 'realisations') return 'Réalisations'
  if (racine === 'secteurs') return 'Secteurs'
  if (racine === 'blog') return 'Blog'
  if (villes.has(racine)) return 'Villes'
  return 'Pages principales'
}

export default function PlanDuSitePage() {
  const chemins = sitemap()
    .map((p) => p.url.slice(BASE_URL.length) || '/')
    .filter((c) => c !== '/plan-du-site')

  const schemas = [
    breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Plan du site', path: '/plan-du-site' },
    ]),
  ]

  return (
    <>
      <JsonLd schema={schemas} />
      <section className="bg-background" style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem clamp(2.25rem, 6vw, 4rem)' }}>
        <div className="mx-auto max-w-3xl">
          <div className="mb-6">
            <Breadcrumb items={[{ label: 'Accueil', href: '/' }, { label: 'Plan du site' }]} />
          </div>

          <h1
            className="font-display font-extrabold mb-12"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--ink)', lineHeight: 1.1 }}
          >
            Plan du site
          </h1>

          <div className="space-y-10">
            {GROUPES.map((g) => {
              const pages = chemins.filter((c) => groupe(c) === g)
              if (pages.length === 0) return null
              return (
                <section key={g} lang={g === 'English' ? 'en' : undefined}>
                  <h2 className="font-display font-extrabold mb-4" style={{ fontSize: '1.3rem', color: 'var(--ink)' }}>{g}</h2>
                  <ul className="grid sm:grid-cols-2 gap-x-8">
                    {pages.map((c) => (
                      <li key={c}>
                        <Link
                          href={c}
                          className="inline-flex items-center py-2 hover:underline"
                          style={{ color: 'var(--brand)', fontSize: '0.95rem', lineHeight: 1.4, minHeight: 44 }}
                        >
                          {LIBELLES[c] ?? c.slice(1).replace(/[-/]/g, ' ')}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
