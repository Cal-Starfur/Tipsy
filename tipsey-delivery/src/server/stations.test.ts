import assert from 'node:assert/strict'
import {beforeEach, test} from 'node:test'
import {redis} from '@devvit/web/server'
import {dbBuyStation} from './db.ts'
import {TS_STATIONS} from './tpcatalog.ts'

/* in-memory hashes: just the Redis calls the station path touches */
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
r.hDel = async (k: string, fs: string[]) => {
  let n = 0
  for (const f of fs) if (h(k).delete(f)) n++
  return n
}
beforeEach(() => H.clear())

const P = 'tipsy:global:tpprofile:u'
const TWO = 'The Flats Charging 2'

test('a station costs the server price and is owned after', async () => {
  h(P).set('walletCents', String(TS_STATIONS.priceCents + 150))
  const res = await dbBuyStation('u', TWO)
  assert.deepEqual(res, {ok: true, stationsOwned: [TWO], walletCents: 150})
})

test('owned already: refused, nothing charged', async () => {
  h(P).set('walletCents', String(TS_STATIONS.priceCents * 3))
  await dbBuyStation('u', TWO)
  const res = await dbBuyStation('u', TWO)
  assert.deepEqual(res, {
    ok: false,
    stationsOwned: [TWO],
    walletCents: TS_STATIONS.priceCents * 2,
  })
})

test('short of tips: refunded, the claim dropped', async () => {
  h(P).set('walletCents', String(TS_STATIONS.priceCents - 1))
  const res = await dbBuyStation('u', TWO)
  assert.deepEqual(res, {
    ok: false,
    stationsOwned: [],
    walletCents: TS_STATIONS.priceCents - 1,
  })
  assert.equal(h(P).has(`station:${TWO}`), false)
})

test('not for sale (the start pair, a hood not open, or any other name): refused', async () => {
  h(P).set('walletCents', '999999')
  for (const n of ['The Flats Charging 1', 'Sugar Hill Charging 1', '']) {
    const res = await dbBuyStation('u', n)
    assert.deepEqual(res, {ok: false, stationsOwned: [], walletCents: 999999})
  }
})

test('a depot past The Flats: for lease once its hood is open, any number up to the most', async () => {
  h(P).set('walletCents', String(TS_STATIONS.priceCents * 2))
  h('tipsy:global:tphoods:u').set('1', '1')
  const res = await dbBuyStation('u', 'Sugar Hill Charging 4')
  assert.deepEqual(res, {
    ok: true,
    stationsOwned: ['Sugar Hill Charging 4'],
    walletCents: TS_STATIONS.priceCents,
  })
  for (const n of [
    'Sugar Hill Charging 99',
    'Old Town Charging 1',
    'Nowhere Charging 1',
  ]) {
    const r2 = await dbBuyStation('u', n)
    assert.equal(r2.ok, false)
  }
})

test("a depot leased under the hood's old name (Boardwalk) reads as Sugar Hill's", async () => {
  h(P).set('station:Boardwalk Charging 3', '1')
  h(P).set('walletCents', '0')
  const res = await dbBuyStation('u', 'Sugar Hill Charging 2')
  assert.deepEqual(res.stationsOwned, ['Sugar Hill Charging 3'])
})
