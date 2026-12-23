'use client'

import { LazyMotion } from 'framer-motion'

const charger = () => import('@/lib/animations').then((r) => r.default)

/** Le moteur d'animation se charge après l'affichage (23/12). Dans les composants : `m.div`, jamais `motion.div`. */
export function Mouvement({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={charger} strict>{children}</LazyMotion>
}
