import assert from 'node:assert/strict'
import {beforeEach, test} from 'node:test'
import {redis} from '@devvit/web/server'
import {dbBuildCrew, dbGetTpProfile} from './db.ts'
import {TS_CREW} from './tpcatalog.ts'

/* in-memory hashes: just the Redis calls the crew path touches */
const H = new Map<string, Map<string, string>>()
const h = (k: string) => {
  let m = H.get(k)
  if (!m) {
    m = new Map()
    H.set(k, m)
  }
  return m
}
const r = redis as unknown as Record<string, unknown>
r.hGetAll = async (k: string) => Object.fromEntries(h(k))
r.hGet = async (k: string, f: string) => h(k).get(f)
r.hSetNX = async (k: string, f: string, v: string) => {
  if (h(k).has(f)) return 0
  h(k).set(f, v)
  return 1
}
r.hIncrBy = async (k: string, f: string, n: number) => {
  const v = (Number.parseInt(h(k).get(f) ?? '0', 10) || 0) + n
  h(k).set(f, String(v))
  return v
}
r.get = async () => undefined
beforeEach(() => H.clear())

const P = 'tipsy:global:tpprofile:u'

test('a crew robot costs the server price and counts on the profile', async () => {
  h(P).set('walletCents', String(TS_CREW.priceCents + 150))
  const res = await dbBuildCrew('u')
  assert.deepEqual(res, {ok: true, crew: 1, walletCents: 150})
  assert.equal((await dbGetTpProfile('u')).crew, 1)
})

test('short of tips: refunded, no robot', async () => {
  h(P).set('walletCents', String(TS_CREW.priceCents - 1))
  const res = await dbBuildCrew('u')
  assert.deepEqual(res, {
    ok: false,
    crew: 0,
    walletCents: TS_CREW.priceCents - 1,
  })
})

test('a full crew is refused before any charge', async () => {
  h(P).set('walletCents', '999999')
  h(P).set('crew', String(TS_CREW.max))
  const res = await dbBuildCrew('u')
  assert.deepEqual(res, {ok: false, crew: TS_CREW.max, walletCents: 999999})
})
