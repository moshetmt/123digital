import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import nextConfig from '../next.config.mjs'
import { estIndexable } from '../data/indexation.ts'

// Fusion Lyon du 07/12/2026 : /lyon devient la page « Consultant SEO à Lyon ».
// /consultant-seo-lyon redirige en 301, sort du sitemap et de l'indexation, et plus aucun lien interne ne la vise.

const redirections = await nextConfig.redirects()
const cible = (source: string) => redirections.find((r: { source: string }) => r.source === source)

test('/consultant-seo-lyon redirige en 301 vers /lyon', () => {
  const r = cible('/consultant-seo-lyon')
  assert.ok(r, 'redirection absente')
  assert.equal(r.destination, '/lyon')
  assert.equal(r.statusCode, 301)
})

test('/lyon/branding redirige en 301 vers /services/branding', () => {
  const r = cible('/lyon/branding')
  assert.ok(r, 'redirection absente')
  assert.equal(r.destination, '/services/branding')
  assert.equal(r.statusCode, 301)
  assert.equal(estIndexable('/lyon/branding'), false)
})

test('/lyon reste indexable, les pages redirigées ne le sont plus', () => {
  assert.equal(estIndexable('/lyon'), true)
  assert.equal(estIndexable('/consultant-seo-lyon'), false)
})

test('le sitemap ne liste pas /consultant-seo-lyon', () => {
  const sitemap = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8')
  assert.doesNotMatch(sitemap, /consultant-seo-lyon/)
})

function fichiers(dossier: string): string[] {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom)
    return statSync(chemin).isDirectory() ? fichiers(chemin) : [chemin]
  })
}

test('aucun lien interne ne vise /consultant-seo-lyon', () => {
  const racine = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
  const restes: string[] = []
  for (const dossier of ['app', 'components', 'data', 'lib']) {
    for (const f of fichiers(join(racine, dossier))) {
      if (!/\.(tsx?|json)$/.test(f)) continue
      const texte = readFileSync(f, 'utf8')
      if (/consultant-seo-lyon/.test(texte)) restes.push(f)
    }
  }
  assert.deepEqual(restes, [])
})
