import { Racine } from '@/components/layout/Racine'

export { metadonneesRacine as metadata, viewportRacine as viewport } from '@/lib/metadonnees-racine'

// CV interactif : volontairement sans Header, Footer ni CallBar du site. Un recruteur
// n'a rien à faire dans un tunnel de vente, cette page n'a que sa propre barre.
export default function CvLayout({ children }: { children: React.ReactNode }) {
  return (
    <Racine lang="fr">
      <main style={{ backgroundColor: '#131814' }}>{children}</main>
    </Racine>
  )
}
