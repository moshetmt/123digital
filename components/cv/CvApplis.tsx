import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { applis } from '@/data/cv-travaux'
import type { CvLocale } from '@/data/cv'
import { CvRangee } from './CvRangee'

/** Applis et outils : demo en captures qui defilent, ou image seule et lien interne. */
export function CvApplis({ locale }: { locale: CvLocale }) {
  return (
    <div className="flex flex-col" style={{ gap: '2.5rem' }}>
      {applis.map((a) => (
        <article key={a.id} className="min-w-0">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#F2F7F4', lineHeight: 1.25 }}>{a.nom}</h3>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#C9D6CE', margin: '0.45rem 0 1rem' }}>{a.texte[locale]}</p>
          {a.captures && (
            <>
              <CvRangee label={`${a.nom}, ${locale === 'fr' ? 'captures de la démo' : 'demo screenshots'}`}>
                {a.captures.map((c) => (
                  <div key={c.src} className="relative w-[46%] shrink-0 snap-start overflow-hidden" style={{ aspectRatio: '9 / 16', borderRadius: '1.375rem', border: '1px solid rgba(205, 230, 216, 0.16)', backgroundColor: '#1A211C' }}>
                    <Image src={c.src} alt={c.alt[locale]} fill sizes="(min-width: 640px) 180px, 46vw" className="object-cover object-top" />
                  </div>
                ))}
              </CvRangee>
              {a.legende && <p style={{ fontSize: '0.78rem', color: '#8FA497', marginTop: '0.5rem' }}>{a.legende[locale]}</p>}
            </>
          )}
          {a.image && (
            <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 10', borderRadius: '1.375rem', border: '1px solid rgba(205, 230, 216, 0.16)', backgroundColor: '#1A211C' }}>
              <Image src={a.image.src} alt={a.image.alt[locale]} fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover object-top" />
            </div>
          )}
          {a.href && a.lien && (
            <Link
              href={a.href}
              className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
              style={{ fontSize: '0.86rem', fontWeight: 700, color: '#6FB791', textDecorationColor: 'rgba(111, 183, 145, 0.5)', marginTop: '0.4rem' }}
            >
              {a.lien[locale]}
              <span className="sr-only"> : {a.nom}</span>
              <ArrowUpRight size={14} aria-hidden />
            </Link>
          )}
        </article>
      ))}
    </div>
  )
}
