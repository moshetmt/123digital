'use client'

import { useSyncExternalStore } from 'react'

const abonner = () => () => {}

/**
 * Adresse de contact illisible pour les robots qui aspirent les mails : le HTML servi ne contient
 * ni l'adresse ni « mailto: ». Le navigateur l'assemble après l'affichage. Sert aux pages où la loi
 * demande une adresse (mentions légales, confidentialité) ; ailleurs, le formulaire.
 */
export function MailMasque({ style }: { style?: React.CSSProperties }) {
  const dansLeNavigateur = useSyncExternalStore(abonner, () => true, () => false)
  if (!dansLeNavigateur) return <span>contact (arobase) 123digital.fr</span>
  const adresse = ['contact', ['123digital', 'fr'].join('.')].join('@')
  return <a href={`mailto:${adresse}`} style={style}>{adresse}</a>
}
