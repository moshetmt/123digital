import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estDemo } from '../lib/espace.ts'

// node --test tests/ (npm test)

test('estDemo : seule la clé demo ouvre la démo', () => {
  assert.equal(estDemo('abc', { NODE_ENV: 'development' }), false)
})

test('estDemo : ouverte en local et sur préversion Vercel', () => {
  assert.equal(estDemo('demo', { NODE_ENV: 'development' }), true)
  assert.equal(estDemo('demo', { NODE_ENV: 'production', VERCEL_ENV: 'preview' }), true)
})

test('estDemo : coupée en production Vercel et Cloudflare', () => {
  assert.equal(estDemo('demo', { NODE_ENV: 'production', VERCEL_ENV: 'production' }), false)
  assert.equal(estDemo('demo', { NODE_ENV: 'production' }), false)
})

test('estDemo : ESPACE_DEMO=1 ouvre explicitement hors Vercel', () => {
  assert.equal(estDemo('demo', { NODE_ENV: 'production', ESPACE_DEMO: '1' }), true)
  assert.equal(estDemo('demo', { NODE_ENV: 'production', ESPACE_DEMO: '0' }), false)
})
