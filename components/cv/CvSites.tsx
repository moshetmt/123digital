import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { sites } from '@/data/cv-travaux'
import type { CvLocale } from '@/data/cv'
import { CvRangee } from './CvRangee'

/**
 * Sites livres : cartes d'environ 46 % de la colonne (deux visibles et l'amorce
 * de la troisieme), capture telephone en 9/16 aux coins arrondis. L'image est
 * seule dans la carte, aucun coin emboite a calculer.
 */
export function CvSites({ locale, label, voir }: { locale: CvLocale; label: string; voir: string }) {
  return (
    <CvRangee label={label}>
      {sites.map((s) => (
        <article key={s.id} className="w-[46%] shrink-0 snap-start">
          <div className="relative overflow-hidden" style={{ aspectRatio: '9 / 16', borderRadius: '1.375rem', border: '1px solid rgba(205, 230, 216, 0.16)', backgroundColor: '#1A211C' }}>
            <Image src={s.src} alt={s.alt[locale]} fill sizes="(min-width: 640px) 180px, 46vw" className="object-cover object-top" />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F2F7F4', lineHeight: 1.25, marginTop: '0.7rem' }}>{s.nom}</h3>
          <p style={{ fontSize: '0.78rem', color: '#8FA497', fontWeight: 600, lineHeight: 1.35, marginTop: '0.15rem' }}>{s.secteur[locale]}</p>
          <p style={{ fontSize: '0.86rem', color: '#C9D6CE', lineHeight: 1.45, marginTop: '0.4rem' }}>{s.role[locale]}</p>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
            style={{ fontSize: '0.86rem', fontWeight: 700, color: '#6FB791', textDecorationColor: 'rgba(111, 183, 145, 0.5)' }}
          >
            {voir}
            <span className="sr-only"> : {s.nom}</span>
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </article>
      ))}
    </CvRangee>
  )
}
