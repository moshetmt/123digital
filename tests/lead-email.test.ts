// Lancer : node --test tests/lead-email.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { construireAccuse, emailValide, type FormuleAccuse } from '../lib/lead-email.ts'

const FORMULES: FormuleAccuse[] = [
  { nom: 'L’heure de conseil' },
  { nom: 'L’audit Google Ads' },
  { nom: 'Le plan digital 90 jours' },
]

test('emailValide accepte une adresse correcte et refuse le reste', () => {
  assert.equal(emailValide('jerome.martin@entreprise.fr'), true)
  assert.equal(emailValide(''), false)
  assert.equal(emailValide('pas-un-email'), false)
  assert.equal(emailValide('a@b'), false)
  assert.equal(emailValide('a b@c.fr'), false)
})

test('l’accusé contient le lien vers /consultation et la réservation de 15 min', () => {
  const a = construireAccuse({ prenom: 'Jérôme', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(a)
  for (const champ of [a.texte, a.html]) {
    assert.ok(champ.includes('https://123digital.fr/consultation'))
    assert.ok(champ.includes('15 min'))
  }
  assert.match(a.texte, /Je vous réponds sous 24 h/)
})

test('l’accusé reprend le prénom s’il est donné et reste correct sans', () => {
  const avec = construireAccuse({ prenom: 'Jérôme', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(avec?.texte.startsWith('Bonjour Jérôme,'))
  assert.ok(avec?.html.includes('Bonjour Jérôme,'))
  const sans = construireAccuse({ prenom: '', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(sans?.texte.startsWith('Bonjour,'))
})

test('l’accusé affiche les trois formules sans aucun montant, signé Maurice Timsit', () => {
  const a = construireAccuse({ prenom: 'Jérôme', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(a)
  for (const { nom } of FORMULES) assert.ok(a.texte.includes(nom))
  for (const champ of [a.texte, a.html]) assert.doesNotMatch(champ, /€|\b(150|450|790)\b(?!px)/)
  assert.match(a.texte, /Maurice Timsit/)
})

test('aucun tiret cadratin dans l’accusé', () => {
  const a = construireAccuse({ prenom: 'Jérôme', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(a)
  for (const champ of [a.sujet, a.texte, a.html]) assert.ok(!champ.includes('—'))
})

test('un prénom contenant du HTML est neutralisé dans la version HTML', () => {
  const a = construireAccuse({ prenom: '<script>x</script>', email: 'jerome@entreprise.fr' }, FORMULES)
  assert.ok(a)
  assert.ok(!a.html.includes('<script>'))
})

test('pas d’accusé sans email valide', () => {
  assert.equal(construireAccuse({ prenom: 'Jérôme', email: '' }, FORMULES), null)
  assert.equal(construireAccuse({ prenom: 'Jérôme', email: 'pas-un-email' }, FORMULES), null)
})
