import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEMO, journalDemo, lireEtude } from '../lib/espace.ts'

// Données de démonstration de l'Espace : de quoi voir chaque onglet plein, long, avec image.

test('démo : assez d’études lisibles, de chantiers et de décisions', () => {
  const etudes = (DEMO.etudes ?? []).map(lireEtude).filter(Boolean)
  assert.ok(etudes.length >= 12, `études : ${etudes.length}`)
  assert.ok((DEMO.pilotage?.chantiers.length ?? 0) >= 25)
  assert.ok(DEMO.decisions.filter((d) => !d.reponse).length >= 3)
  assert.ok(DEMO.decisions.some((d) => d.options.some((o) => (o.vues?.length ?? 0) > 0 || o.image)), 'une décision porte une image')
})

test('démo : ids uniques', () => {
  const ids = (DEMO.etudes ?? []).map((e) => e.id)
  assert.equal(new Set(ids).size, ids.length)
  const ch = (DEMO.pilotage?.chantiers ?? []).map((c) => c.id)
  assert.equal(new Set(ch).size, ch.length)
})

test('journal démo : une page de 7 jours', () => {
  const r = journalDemo(7, 0)
  assert.equal(r.ok, true)
  assert.ok(r.entrees.length > 0)
})
