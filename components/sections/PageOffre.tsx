import type { ReactNode } from 'react'
import Image from 'next/image'
import { Check, ChevronDown, X } from 'lucide-react'
import { NoteGoogle } from '@/components/sections/NoteGoogle'

// Blocs communs aux trois pages d'offres IA du 24/12/2026 (/formation-claude-lyon, /agent-ia-lyon,
// /atelier-ia-seniors-lyon), repris de /expert-claude-lyon. Lecteurs de 55 ans et plus : corps à 17 px au moins.
// Aucun prix sur ces pages (décision de l'opérateur du 24/12/2026).

export const h2Style = { fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.12 }
export const pStyle = { color: 'var(--ink-2)', lineHeight: 1.55, fontSize: '1.0625rem' }
export const carte = { backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--ombre-carte)' }
export const vert = { color: 'var(--brand)' }
const fort = { fontWeight: 800, color: 'var(--ink)', fontSize: '1.125rem', lineHeight: 1.3 }

export function Bloc({ pale, children }: { pale?: boolean; children: ReactNode }) {
  return (
    <section
      className={pale ? undefined : 'bg-background'}
      style={{ backgroundColor: pale ? 'var(--surface-3)' : undefined, padding: 'clamp(2.75rem, 7vw, 4.5rem) 1.5rem' }}
    >
      <div className="mx-auto max-w-3xl">{children}</div>
    </section>
  )
}

export function Titre({ debut, fin }: { debut: string; fin: string }) {
  return (
    <h2 className="font-display font-extrabold mb-4" style={h2Style}>
      {debut} <span style={vert}>{fin}</span>
    </h2>
  )
}

/** Illustration de la charte : à droite du texte sur ordinateur, sous le titre sur téléphone. */
export function AvecImage({ src, children }: { src: string; children: ReactNode }) {
  return (
    <div className="sm:flex sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-10">
      <Image src={src} alt="" width={260} height={260} className="w-40 sm:w-64 h-auto mb-6 sm:mb-0 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

export function Points({ liste, non }: { liste: { titre?: string; texte: string }[]; non?: boolean }) {
  const Signe = non ? X : Check
  return (
    <ul className="flex flex-col gap-5">
      {liste.map((l) => (
        <li key={l.titre ?? l.texte} className="flex gap-3.5" style={pStyle}>
          <Signe size={22} strokeWidth={3} aria-hidden style={{ color: non ? 'var(--ink-3)' : 'var(--brand)', flexShrink: 0, marginTop: 2 }} />
          <div>
            {l.titre && <h3 style={fort}>{l.titre}</h3>}
            <p>{l.texte}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Deux cartes côte à côte : pour qui c'est utile, pour qui ça ne l'est pas. */
export function PourQui({ cartes }: { cartes: { titre: string; points: string[]; non?: boolean }[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-4 mt-6">
      {cartes.map((c) => (
        <li key={c.titre} className="p-6" style={{ ...carte, borderRadius: '1.5rem' }}>
          <h3 className="mb-4" style={fort}>{c.titre}</h3>
          <Points non={c.non} liste={c.points.map((texte) => ({ texte }))} />
        </li>
      ))}
    </ul>
  )
}

export function Etapes({ liste }: { liste: { repere: string; titre: string; texte: string }[] }) {
  return (
    <ol className="flex flex-col gap-6">
      {liste.map((e) => (
        <li key={e.titre}>
          <p style={{ ...vert, fontWeight: 800, fontSize: '1.0625rem' }}>{e.repere}</p>
          <h3 className="mt-0.5" style={fort}>{e.titre}</h3>
          <p className="mt-0.5" style={pStyle}>{e.texte}</p>
        </li>
      ))}
    </ol>
  )
}

export function Portrait({ alt, debut, fin, children }: { alt: string; debut: string; fin: string; children: ReactNode }) {
  return (
    <>
      <div className="flex items-end gap-4 sm:gap-8 overflow-hidden pl-3 pr-5 sm:pl-8 sm:pr-8" style={carte}>
        <Image
          src="/images/maurice-timsit-portrait-couleur.webp"
          alt={alt}
          width={800}
          height={809}
          sizes="(min-width: 640px) 240px, 128px"
          className="w-32 sm:w-60 h-auto shrink-0 mt-5"
        />
        <div className="self-center py-5">
          <h2 className="font-display font-extrabold" style={{ ...h2Style, fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
            {debut} <span style={vert}>{fin}</span>
          </h2>
          <div className="mt-2" style={pStyle}>{children}</div>
        </div>
      </div>
      <div className="mt-8"><NoteGoogle /></div>
    </>
  )
}

export function Questions({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <>
      <Titre debut="Questions" fin="fréquentes" />
      <div className="flex flex-col gap-2.5 mt-6">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group" style={{ ...carte, borderRadius: '1.5rem' }}>
            <summary
              className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
              style={{ padding: '1.05rem 1.25rem' }}
            >
              <h3 style={{ ...fort, fontSize: '1.0625rem', fontWeight: 700 }}>{question}</h3>
              <ChevronDown size={18} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" style={vert} />
            </summary>
            <p style={{ ...pStyle, padding: '0 1.25rem 1.25rem' }}>{answer}</p>
          </details>
        ))}
      </div>
    </>
  )
}
