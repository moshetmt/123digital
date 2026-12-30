import type { Metadata } from 'next'
import { BASE_URL } from './schema'

interface PageSeoParams {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

export function generatePageMetadata({
  title,
  description,
  path,
  image = '/images/og-image.png',
  type = 'website',
  noIndex = false,
}: PageSeoParams): Metadata {
  const url = `${BASE_URL}${path}`

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      type,
      url,
      title,
      description,
      locale: 'fr_FR',
      siteName: '123 Digital',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

/**
 * openGraph + twitter d'une page. Dans Next, l'objet openGraph d'une page REMPLACE
 * celui du layout : sans image ni type, la page perd sa vignette de partage, et sans
 * openGraph propre elle annonce l'URL et le titre de l'accueil. Locale en_US sous /en.
 */
export function partage({
  title,
  description,
  path,
  image = '/images/og-image.png',
}: {
  title: string
  description: string
  path: string
  image?: string
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type: 'website',
      url: `${BASE_URL}${path}`,
      title,
      description,
      locale: path.startsWith('/en') ? 'en_US' : 'fr_FR',
      siteName: '123 Digital',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
