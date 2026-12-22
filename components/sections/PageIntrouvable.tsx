import Link from 'next/link'

export function PageIntrouvable() {
  return (
    <section className="bg-background" style={{ padding: 'clamp(4rem, 14vw, 9rem) 1.5rem' }}>
      <div className="mx-auto max-w-2xl text-center">
        <h1
          className="font-display font-extrabold mb-4"
          style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.75rem)', color: 'var(--ink)', letterSpacing: '-0.025em' }}
        >
          Cette page n’existe pas
        </h1>
        <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--ink-2)' }}>
          L’adresse a changé ou contient une erreur. Vous pouvez repartir de l’accueil ou voir mes services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-plein">Retour à l’accueil</Link>
          <Link href="/services" className="btn-contour">Voir les services</Link>
        </div>
      </div>
    </section>
  )
}
