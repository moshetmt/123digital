import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { campagnes, campagnesIntro, lireLeCas } from '@/data/cv-travaux'
import type { CvLocale } from '@/data/cv'

/** Campagnes Google Ads : texte seul, aucun chiffre ni montant client. */
export function CvCampagnes({ locale }: { locale: CvLocale }) {
  return (
    <>
      <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#C9D6CE' }}>{campagnesIntro[locale]}</p>
      <ul className="flex flex-col" style={{ listStyle: 'none', padding: 0, margin: '1.1rem 0 0', gap: '0.7rem' }}>
        {campagnes.map((c) => (
          <li key={c.id} style={{ backgroundColor: '#1A211C', borderRadius: '1.4rem', border: '1px solid rgba(205, 230, 216, 0.14)', padding: '1.1rem 1.1rem 0.4rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F2F7F4', lineHeight: 1.3 }}>{c.client}</h3>
            <p className="inline-block" style={{ fontSize: '0.76rem', fontWeight: 600, color: '#F2F7F4', backgroundColor: 'rgba(205, 230, 216, 0.1)', border: '1px solid rgba(205, 230, 216, 0.14)', borderRadius: '9999px', padding: '0.25rem 0.7rem', marginTop: '0.5rem' }}>
              {c.type[locale]}
            </p>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#C9D6CE', marginTop: '0.7rem' }}>{c.texte[locale]}</p>
            <Link
              href={c.href}
              className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791]"
              style={{ fontSize: '0.86rem', fontWeight: 700, color: '#6FB791', textDecorationColor: 'rgba(111, 183, 145, 0.5)', marginTop: '0.2rem' }}
            >
              {lireLeCas[locale]}
              <span className="sr-only"> : {c.client}</span>
              <ArrowUpRight size={14} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
