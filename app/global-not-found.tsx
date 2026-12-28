import type { Metadata } from 'next'
import FrLayout from './(fr)/layout'
import { PageIntrouvable } from '@/components/sections/PageIntrouvable'

export const metadata: Metadata = {
  title: 'Page introuvable | 123 Digital',
  robots: { index: false, follow: false },
}

export default function GlobalNotFound() {
  return (
    <FrLayout>
      <PageIntrouvable />
    </FrLayout>
  )
}
