// Lancer : node --test tests/antispam.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  creerJeton, verifierJeton, evaluer, telEtranger, compterLiens, reinitialiserLimites,
  type EntreeFiltre,
} from '../lib/antispam.ts'

const SECRET = 'secret-de-test'
const T0 = 1_800_000_000_000

const humain = { prenom: 'Jérôme', email: 'jerome.martin@entreprise.fr', tel: '06 12 34 56 78', besoin: 'site' }

function entree(sur: Partial<EntreeFiltre> = {}): EntreeFiltre {
  return {
    champs: humain,
    jeton: creerJeton(SECRET, T0),
    secret: SECRET,
    now: T0 + 12_000,
    ...sur,
  }
}

test('un envoi humain passe', () => {
  reinitialiserLimites()
  const v = evaluer(entree({ ip: '1.1.1.1' }))
  assert.deepEqual(v, { verdict: 'ok', raisons: [] })
})

test('un robot rapide (moins de 3 s) est mis en quarantaine', () => {
  const v = evaluer(entree({ now: T0 + 800 }))
  assert.equal(v.verdict, 'quarantaine')
  assert.ok(v.raisons.includes('envoi en moins de 3 s'))
})

test('le champ piège rempli est mis en quarantaine', () => {
  const v = evaluer(entree({ hp: 'http://spam.ru' }))
  assert.equal(v.verdict, 'quarantaine')
  assert.ok(v.raisons.includes('champ piège rempli'))
})

test('un envoi sans jeton ou avec un jeton falsifié est mis en quarantaine', () => {
  assert.ok(evaluer(entree({ jeton: undefined })).raisons.includes('sans jeton'))
  assert.ok(evaluer(entree({ jeton: `${T0 - 60000}.${'0'.repeat(32)}` })).raisons.includes('jeton falsifié'))
})

test('un jeton de plus de 24 h est mis en quarantaine', () => {
  const v = evaluer(entree({ now: T0 + 25 * 3600 * 1000 }))
  assert.ok(v.raisons.includes('jeton de plus de 24 h'))
})

test('sans secret serveur, le jeton n est pas vérifié (aucun lead perdu)', () => {
  assert.equal(verifierJeton(undefined, '', T0), 'non_verifie')
  assert.equal(evaluer(entree({ secret: '', jeton: undefined })).verdict, 'ok')
})

test('un message à plusieurs liens est mis en quarantaine, un seul lien passe', () => {
  const deux = evaluer(entree({ champs: { ...humain, message: 'voir http://a.com et www.b.net' } }))
  assert.ok(deux.raisons.includes('plusieurs liens'))
  const un = evaluer(entree({ champs: { ...humain, message: 'mon site : https://exemple.fr' } }))
  assert.equal(un.verdict, 'ok')
})

test('le cas réel du Sheet (Bangladesh, agence de réputation) est mis en quarantaine', () => {
  const v = evaluer(entree({
    champs: { prenom: 'Jérôme', email: 'wwwreputaboostagency@gmail.com', tel: '8801954598815', besoin: 'visibilite' },
  }))
  assert.equal(v.verdict, 'quarantaine')
  assert.ok(v.raisons.includes('adresse e-mail de démarchage'))
  assert.ok(v.raisons.includes('téléphone hors pays habituels'))
})

test('prénom cyrillique, chiffré ou avec lien : quarantaine', () => {
  for (const prenom of ['Иван', 'bob123', 'visitez spam.com']) {
    assert.equal(evaluer(entree({ champs: { ...humain, prenom } })).verdict, 'quarantaine', prenom)
  }
})

test('prénoms français légitimes passent', () => {
  for (const prenom of ['Jean-Pierre', "D'Artagnan", 'Zoë', 'Anne Sophie', 'Élodie']) {
    assert.equal(evaluer(entree({ champs: { ...humain, prenom } })).verdict, 'ok', prenom)
  }
})

test('numéros : France, Belgique, Israël passent ; Bangladesh non', () => {
  assert.equal(telEtranger('06 12 34 56 78'), false)
  assert.equal(telEtranger('+33 6 12 34 56 78'), false)
  assert.equal(telEtranger('+32 470 12 34 56'), false)
  assert.equal(telEtranger('+972 50 123 4567'), false)
  assert.equal(telEtranger('0612345678'), false)
  assert.equal(telEtranger('8801760272899'), true)
  assert.equal(telEtranger('+880 1760 272899'), true)
})

test('plus de 3 envois depuis la même IP en 10 minutes : quarantaine', () => {
  reinitialiserLimites()
  const res = [1, 2, 3, 4].map((i) => evaluer(entree({ ip: '9.9.9.9', now: T0 + 12_000 + i * 1000 })))
  assert.equal(res[2].verdict, 'ok')
  assert.equal(res[3].verdict, 'quarantaine')
})

test('besoin hors liste : quarantaine', () => {
  assert.ok(evaluer(entree({ champs: { ...humain, besoin: 'casino' } })).raisons.includes('besoin hors liste'))
})

test('vrais prospects qui ressemblent à du spam : passent', () => {
  const cas = [
    { ...humain, email: 'franck.dupont@gmail.com' },
    { ...humain, email: 'contact@agency-lyon.fr' },
    { ...humain, email: 'boostimmo.lyon@gmail.com' },
    { ...humain, message: "J'ai besoin d'aide en SEO, mon ranking baisse et je veux plus de traffic. Ma e-reputation aussi." },
    { ...humain, site: 'www.monsite.fr', message: 'Mon site actuel : https://monsite.fr' },
  ]
  for (const champs of cas) {
    assert.deepEqual(evaluer(entree({ champs })), { verdict: 'ok', raisons: [] }, JSON.stringify(champs))
  }
})

test('démarchage net : quarantaine', () => {
  for (const message of ['We sell backlinks and guest post', 'Get on the first page with our link building']) {
    assert.equal(evaluer(entree({ champs: { ...humain, message } })).verdict, 'quarantaine', message)
  }
})

test('compterLiens', () => {
  assert.equal(compterLiens('bonjour'), 0)
  assert.equal(compterLiens('http://a.fr www.b.fr'), 2)
})
