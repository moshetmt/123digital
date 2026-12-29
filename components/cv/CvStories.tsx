'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, Play, X } from 'lucide-react'
import { designs } from '@/data/telephone'

const DUREE_IMAGE = 5 // secondes par story fixe

/**
 * Designs et reels Habad de /portfolio, facon stories Instagram (choix de
 * Moshe du 27/10) : une grille de vignettes, un toucher ouvre le lecteur plein
 * ecran avec les barres de progression. Toucher a droite = suivant, a gauche =
 * precedent ; fleches du clavier et Echap sur ordinateur.
 */
export function CvStories({ intro, voir, fermer }: { intro: string; voir: string; fermer: string }) {
  const [ouvert, setOuvert] = useState<number | null>(null)
  const [duree, setDuree] = useState(DUREE_IMAGE)

  const aller = useCallback((i: number) => {
    if (i < 0) return setOuvert(0)
    if (i >= designs.length) return setOuvert(null)
    setDuree(DUREE_IMAGE)
    setOuvert(i)
  }, [])

  useEffect(() => {
    if (ouvert === null) return
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOuvert(null)
      if (e.key === 'ArrowRight') aller(ouvert + 1)
      if (e.key === 'ArrowLeft') aller(ouvert - 1)
    }
    document.addEventListener('keydown', touche)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', touche)
      document.body.style.overflow = ''
    }
  }, [ouvert, aller])

  const d = ouvert === null ? null : designs[ouvert]

  return (
    <>
      <p style={{ fontSize: '0.92rem', color: '#8FA497', marginBottom: '1rem' }}>{intro}</p>
      <ul className="grid grid-cols-3" style={{ listStyle: 'none', padding: 0, margin: 0, gap: '0.5rem' }}>
        {designs.map((e, i) => (
          <li key={e.id}>
            <button
              type="button"
              onClick={() => aller(i)}
              aria-label={e.titre}
              aria-haspopup="dialog"
              className="relative block w-full overflow-hidden transition-transform duration-150 active:scale-95"
              style={{ aspectRatio: '4 / 5', borderRadius: '0.9rem', backgroundColor: '#1A211C', border: '1px solid rgba(205, 230, 216, 0.14)' }}
            >
              <Image src={e.src} alt="" fill sizes="(min-width: 640px) 190px, 30vw" className="object-cover" style={{ objectPosition: '50% 0%' }} />
              {e.video && (
                <span aria-hidden className="absolute bottom-1.5 right-1.5 flex items-center justify-center rounded-full" style={{ width: '1.75rem', height: '1.75rem', backgroundColor: 'rgba(5,6,5,0.72)', color: '#FFFFFF' }}>
                  <Play size={13} fill="currentColor" />
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {d && ouvert !== null && (
        <div role="dialog" aria-modal="true" aria-label={d.titre} className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: '#050605' }}>
          <div className="relative h-full w-full overflow-hidden sm:h-[min(92vh,52rem)] sm:w-auto sm:rounded-[1.5rem]" style={{ aspectRatio: '9 / 16', maxWidth: '100vw' }}>
            {d.video ? (
              <video
                key={d.id}
                src={d.video}
                poster={d.src}
                autoPlay
                muted
                playsInline
                onLoadedMetadata={(e) => setDuree(e.currentTarget.duration || DUREE_IMAGE)}
                className="absolute inset-0 h-full w-full object-contain"
              />
            ) : (
              <Image key={d.id} src={d.src} alt={d.titre} fill sizes="(min-width: 640px) 480px, 100vw" className="object-contain" priority />
            )}

            {/* Barres de progression : la barre active se remplit, sa fin passe a la suivante. */}
            <div className="absolute inset-x-0 top-0 z-10 flex gap-1 px-3 pt-3" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.45), transparent)' }}>
              {designs.map((e, i) => (
                <span key={e.id} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.35)' }}>
                  <span
                    key={i === ouvert ? `${d.id}-${duree}` : e.id}
                    className="block h-full origin-left bg-white"
                    style={
                      i < ouvert
                        ? undefined
                        : i === ouvert
                          ? { animation: `cv-barre ${duree}s linear forwards` }
                          : { transform: 'scaleX(0)' }
                    }
                    onAnimationEnd={i === ouvert ? () => aller(ouvert + 1) : undefined}
                  />
                </span>
              ))}
            </div>
            <div className="absolute inset-x-0 top-6 z-10 flex items-center justify-between px-4">
              <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#FFFFFF', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{d.titre}</span>
              <button type="button" onClick={() => setOuvert(null)} aria-label={fermer} className="flex items-center justify-center rounded-full" style={{ width: '2.5rem', height: '2.5rem', color: '#FFFFFF' }}>
                <X size={24} aria-hidden />
              </button>
            </div>

            {/* Zones de toucher : gauche = precedent, droite = suivant. */}
            <button type="button" aria-label="Précédent" onClick={() => aller(ouvert - 1)} className="absolute bottom-24 left-0 top-20 z-[5] w-1/3" />
            <button type="button" aria-label="Suivant" onClick={() => aller(ouvert + 1)} className="absolute bottom-24 right-0 top-20 z-[5] w-2/3" />

            <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pb-6 pt-10" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.55), transparent)' }}>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-transform duration-150 active:scale-95"
                style={{ backgroundColor: '#FFFFFF', color: '#131814', fontSize: '0.92rem', fontWeight: 700, borderRadius: '9999px', padding: '0.75rem 1.3rem' }}
              >
                {voir}
                <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
