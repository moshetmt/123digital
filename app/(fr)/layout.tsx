import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CallBar } from '@/components/layout/CallBar'
import { Racine } from '@/components/layout/Racine'

export { metadonneesRacine as metadata, viewportRacine as viewport } from '@/lib/metadonnees-racine'

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <Racine lang="fr">
      <Header lang="fr" />
      <main>{children}</main>
      <Footer lang="fr" />
      <CallBar lang="fr" />
    </Racine>
  )
}
