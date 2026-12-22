import type { ReactNode } from 'react'

/**
 * Rangee a defilement horizontal de /portfolio : scroll-snap, sans JavaScript,
 * atteignable au clavier (region focalisable). `overscroll-x-contain` evite
 * que le bord de la rangee ne declenche un retour arriere de page ; le
 * defilement vertical passe a travers la rangee.
 */
export function CvRangee({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="relative -mx-4 flex min-w-0 max-w-[calc(100%+2rem)] snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6FB791] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      style={{ gap: '0.75rem' }}
    >
      {children}
    </div>
  )
}
