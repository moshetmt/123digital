import Link from 'next/link'
import { Check } from 'lucide-react'
import { consultations, formatPrix, APPEL_OFFERT_PHRASE } from '@/data/consultations'

// Bloc « Trois consultations à prix fixe » (décision du 01/12/2026). Mêmes encarts que Services.tsx
// (blanc ombré, coins --radius sur fond --surface-3), mêmes boutons (.btn-plein). Prix directement
// sous le nom : visible sans défiler dans l'encart sur téléphone. Les textes viennent de
// data/consultations.ts, jamais écrits ici.

interface Props {
  titre?: string
  /** Niveau du titre du bloc ; les titres d'encarts prennent le niveau suivant. */
  niveau?: 'h2' | 'h3'
  /** Ancre HTML du bloc (un seul bloc par page, sinon id en double). */
  id?: string
  intro?: string
}

export function Consultations({
  titre = 'Trois consultations à prix fixe',
  niveau = 'h2',
  id = 'consultations',
  intro = 'Vous savez ce que vous payez avant de réserver : un prix net, un livrable écrit, un rendez-vous daté.',
}: Props) {
  const Titre = niveau
  const TitreCarte = niveau === 'h2' ? 'h3' : 'h4'

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titre`}
      style={{ backgroundColor: 'var(--surface-3)', padding: 'clamp(1.6rem, 5vw, 4.5rem) 1.5rem' }}
    >
      <div className="mx-auto max-w-6xl">
        <Titre
          id={`${id}-titre`}
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 3.2vw, 2.15rem)',
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
            color: 'var(--ink)',
            marginBottom: '0.5rem',
          }}
        >
          {titre}
        </Titre>
        <p style={{ color: 'var(--ink-2)', maxWidth: '60ch', marginBottom: 'clamp(1.1rem, 4vw, 2.5rem)' }}>{intro}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {consultations.map((c) => (
            <article
              key={c.slug}
              aria-labelledby={`${id}-${c.slug}`}
              className="flex flex-col"
              style={{
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--ombre-carte)',
                padding: 'clamp(1.1rem, 3.5vw, 1.6rem)',
              }}
            >
              <TitreCarte
                id={`${id}-${c.slug}`}
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 'clamp(1.1rem, 3.9vw, 1.3rem)', color: 'var(--ink)', lineHeight: 1.15, letterSpacing: '-0.01em' }}
              >
                {c.nom}
              </TitreCarte>
              <p
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 'clamp(2rem, 7vw, 2.6rem)', lineHeight: 1.05, color: 'var(--brand-strong)', margin: '0.5rem 0 0.75rem' }}
              >
                <span className="sr-only">Prix : </span>
                {formatPrix(c.prix)}
              </p>
              <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--ink-2)', lineHeight: 1.4, marginBottom: '0.9rem' }}>
                {c.pourQuiCourt}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {c.livrables.map((l) => (
                  <li key={l} className="flex gap-2" style={{ fontSize: '0.92rem', color: 'var(--ink)', lineHeight: 1.35 }}>
                    <Check size={16} strokeWidth={2.4} aria-hidden style={{ flexShrink: 0, marginTop: '0.18rem', color: 'var(--brand)' }} />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/consultation#${c.slug}`}
                aria-label={`Voir ${c.nom.toLowerCase()}, ${formatPrix(c.prix)}`}
                className="btn-plein"
                style={{ marginTop: '1.1rem' }}
              >
                Voir le détail
              </Link>
            </article>
          ))}
        </div>

        <p style={{ marginTop: '1.25rem', color: 'var(--ink-2)', fontSize: '0.95rem', maxWidth: '70ch' }}>
          {APPEL_OFFERT_PHRASE}{' '}
          <Link href="/audit-gratuit" className="underline" style={{ color: 'var(--brand-strong)', fontWeight: 700 }}>
            Réserver l’appel de 15 min offert
          </Link>
        </p>
      </div>
    </section>
  )
}
