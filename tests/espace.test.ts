import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DEMO, journalDemo, lireEtude } from '../lib/espace.ts'
import type { Donnees } from '../lib/espace.ts'
import {
  ajouterALaFile, changements, compterRetards, empreinteDe, jourParis, lireEcheance, nomCourt, peutEtreMiseEnFile, resumeFile, retirerDeLaFile, trierParEcheance, vueLegendee,
} from '../lib/espace-logique.ts'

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

// Échéances

test('échéance : libellés, retard, aujourd’hui, absent', () => {
  const t = '2026-12-08'
  assert.equal(lireEcheance('2026-12-11', t)?.libelle, 'dans 3 j')
  assert.equal(lireEcheance('2026-12-09', t)?.libelle, 'demain')
  assert.equal(lireEcheance('2026-12-08', t)?.libelle, 'aujourd’hui')
  assert.equal(lireEcheance('2026-12-06', t)?.libelle, 'en retard de 2 j')
  assert.equal(lireEcheance('2026-12-07', t)?.libelle, 'en retard de 1 j')
  assert.equal(lireEcheance('2026-12-06', t)?.retard, true)
  assert.equal(lireEcheance('2026-12-08', t)?.retard, false)
  assert.equal(lireEcheance('', t), null)
  assert.equal(lireEcheance(undefined, t), null)
  assert.equal(lireEcheance('pas une date', t), null)
  assert.equal(lireEcheance('2027-01-02', '2026-12-31')?.jours, 2) // passage d’année
})

test('tri par échéance : retards, proches, lointaines, sans date, ordre stable', () => {
  const t = '2026-12-08'
  const l = [{ id: 'sans1' }, { id: 'loin', echeance: '2027-02-01' }, { id: 'retard2', echeance: '2026-12-06' }, { id: 'sans2' }, { id: 'demain', echeance: '2026-12-09' }, { id: 'retard5', echeance: '2026-12-03' }]
  assert.deepEqual(trierParEcheance(l, t).map((x) => x.id), ['retard5', 'retard2', 'demain', 'loin', 'sans1', 'sans2'])
  assert.equal(compterRetards(l, t), 2)
  assert.equal(compterRetards([{ id: 'a' }], t), 0)
})

test('démo : des échéances variées, et des chantiers sans échéance', () => {
  const ch = DEMO.pilotage?.chantiers ?? []
  const avec = ch.filter((c) => c.echeance)
  assert.ok(avec.length >= 6 && avec.length < ch.length)
  assert.ok(compterRetards(ch, jourParis()) >= 2)
  assert.ok(avec.some((c) => lireEcheance(c.echeance)?.aujourdhui))
  assert.ok(avec.some((c) => (lireEcheance(c.echeance)?.jours ?? 0) > 20))
})

// Depuis ta dernière visite

const base = (): Donnees => structuredClone(DEMO)

test('changements : première visite ou rien de nouveau = rien à afficher', () => {
  const d = base()
  assert.deepEqual(changements(null, d), [])
  assert.deepEqual(changements(empreinteDe(d), d), [])
})

test('changements : nouvelle question, étude, chantier, état changé, réponse appliquée', () => {
  const d = base()
  const avant = empreinteDe(d)
  d.decisions.push({ id: 'dN', gravite: 'utile', question: 'Nouvelle question ?', options: [], source: '', reponse: '', reponduLe: '' })
  d.etudes = [...(d.etudes ?? []), { id: 'eN', date: '2026-12-08', client: 'X', titre: 'Étude neuve', json: '{}' }]
  const premier = d.pilotage!.chantiers[0]
  const ancien = premier.etat
  premier.etat = ancien === 'bloque' ? 'avance' : 'bloque'
  d.pilotage!.chantiers.push({ ...premier, id: 'pN', titre: 'Chantier neuf', etat: 'avance' })
  const ouverte = d.decisions.find((x) => !x.reponse && x.id !== 'dN')!
  ouverte.reponse = 'A'
  const types = changements(avant, d).map((c) => `${c.type}:${c.id}`)
  assert.ok(types.includes('question:dN'))
  assert.ok(types.includes('etude:eN'))
  assert.ok(types.includes(`chantier:${premier.id}`))
  assert.ok(types.includes('chantier:pN'))
  assert.ok(types.includes(`reponse:${ouverte.id}`))
})

test('changements : une réponse donnée sur ce téléphone, ou « plus tard », ne revient pas', () => {
  const d = base()
  const avant = empreinteDe(d)
  const [a, b] = d.decisions.filter((x) => !x.reponse)
  a.reponse = 'A'
  b.reponse = 'plus-tard'
  const c = changements(avant, d, [a.id]).filter((x) => x.type === 'reponse')
  assert.equal(c.length, 0)
})

test('changements : une question déjà répondue avant n’est pas « nouvelle »', () => {
  const d = base()
  const avant = empreinteDe(d)
  assert.ok(avant.connues.length > avant.ouvertes.length)
  assert.equal(changements(avant, d).filter((x) => x.type === 'question').length, 0)
})

// File d’envoi hors ligne

test('file : ordre gardé, doublon remplacé, retrait, résumé', () => {
  let f = ajouterALaFile([], { action: 'repondre', id: 'd1', choix: 'A' })
  f = ajouterALaFile(f, { action: 'message', id: 'm1', texte: 'bonjour' })
  f = ajouterALaFile(f, { action: 'repondre', id: 'd2', choix: 'B' })
  assert.deepEqual(f.map((e) => String(e.corps.id)), ['d1', 'm1', 'd2'])
  f = ajouterALaFile(f, { action: 'repondre', id: 'd1', choix: 'B' }) // même question : la dernière réponse remplace
  assert.deepEqual(f.map((e) => String(e.corps.id)), ['m1', 'd2', 'd1'])
  assert.equal(f.filter((e) => e.corps.id === 'd1').length, 1)
  assert.equal(resumeFile(f), '2 réponses et 1 message en attente d’envoi')
  assert.equal(resumeFile(f.slice(0, 1)), '1 message en attente d’envoi')
  assert.equal(resumeFile([]), '')
  const sans = retirerDeLaFile(f, f[0].id)
  assert.equal(sans.length, 2)
  assert.equal(new Set(f.map((e) => e.id)).size, f.length)
})

test('file : quoi mettre en attente', () => {
  assert.equal(peutEtreMiseEnFile('donnees', true, true), false) // une lecture ne se rejoue pas plus tard
  assert.equal(peutEtreMiseEnFile('journal', true, true), false)
  assert.equal(peutEtreMiseEnFile('repondre', true, false), true) // hors ligne : oui
  assert.equal(peutEtreMiseEnFile('repondre', false, true), true) // erreur réseau en ligne, rejouable
  assert.equal(peutEtreMiseEnFile('repondre', false, false), false) // autre erreur : on le dit à Moshé
  assert.equal(peutEtreMiseEnFile('opp_ajout', false, true), false) // pas rejouable sans risque de doublon
  assert.equal(peutEtreMiseEnFile('opp_ajout', true, true), true) // hors ligne : la requête n'est jamais partie
})

test('nom court : stable, différent d’une clé à l’autre, ne contient pas la clé', () => {
  const k1 = 'a'.repeat(48)
  const k2 = 'b'.repeat(48)
  assert.equal(nomCourt(k1), nomCourt(k1))
  assert.notEqual(nomCourt(k1), nomCourt(k2))
  assert.ok(nomCourt(k1).length < 10 && !nomCourt(k1).includes('aaaa'))
})

test('image d’une question : légende écrite, déduite du nom, sinon numérotée', () => {
  assert.deepEqual(vueLegendee('etude/a.jpg (Avant)', 0, 2), { chemin: 'etude/a.jpg', legende: 'Avant' })
  assert.deepEqual(vueLegendee('etude/accueil-apres.png', 1, 2), { chemin: 'etude/accueil-apres.png', legende: 'Après' })
  assert.deepEqual(vueLegendee('etude/b.jpg', 1, 2), { chemin: 'etude/b.jpg', legende: 'Image 2 sur 2' })
  assert.equal(vueLegendee('etude/seule.jpg', 0, 1).legende, '')
})
