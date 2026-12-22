import assert from 'node:assert/strict'
import {beforeEach, test} from 'node:test'
import {redis} from '@devvit/web/server'
import {dbBuildCrew, dbClaimCrewTip, dbGetTpProfile} from './db.ts'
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
r.expire = async () => 1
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

/* so-crew2: a crew robot's delivery tip, capped a delivery and a robot an hour */
test('a crew tip pays into the wallet, capped a delivery', async () => {
  h(P).set('crew', '2')
  h(P).set('walletCents', '100')
  assert.deepEqual(await dbClaimCrewTip('u', 1, 120, '2026-12-12T10'), {
    credited: 120,
    walletCents: 220,
  })
  const big = await dbClaimCrewTip('u', 2, 99999, '2026-12-12T10')
  assert.equal(big.credited, TS_CREW.tipMaxCents)
})

test('a robot not built, or a bad claim, pays nothing', async () => {
  h(P).set('crew', '1')
  h(P).set('walletCents', '0')
  for (const [n, c] of [
    [2, 100],
    [0, 100],
    [1.5, 100],
    [1, -50],
    [1, Number.NaN],
  ] as const)
    assert.equal((await dbClaimCrewTip('u', n, c, '2026-12-12T10')).credited, 0)
  assert.equal(h(P).get('walletCents'), '0')
})

test('one robot pays at most the hour cap; the next hour pays again', async () => {
  h(P).set('crew', '2')
  h(P).set('walletCents', '0')
  let paid = 0
  for (let i = 0; i < 40; i++)
    paid += (await dbClaimCrewTip('u', 1, TS_CREW.tipMaxCents, '2026-12-12T10'))
      .credited
  assert.equal(paid, TS_CREW.hourCapCents)
  /* a second robot has its own cap; concurrent claims never pass it */
  const all = await Promise.all(
    Array.from({length: 30}, () =>
      dbClaimCrewTip('u', 2, TS_CREW.tipMaxCents, '2026-12-12T10'),
    ),
  )
  assert.equal(
    all.reduce((s, x) => s + x.credited, 0),
    TS_CREW.hourCapCents,
  )
  assert.equal(
    (await dbClaimCrewTip('u', 1, 100, '2026-12-12T11')).credited,
    100,
  )
  assert.equal(h(P).get('walletCents'), String(2 * TS_CREW.hourCapCents + 100))
})

test("Sterling's tips (robot max + 1) pay once he has joined, crew or none", async () => {
  h(P).set('walletCents', '0')
  const n = TS_CREW.max + 1
  assert.equal((await dbClaimCrewTip('u', n, 100, '2026-12-22T10')).credited, 0)
  h('tipsy:global:tpmissions:u').set('sterling-joins', '1')
  assert.equal(
    (await dbClaimCrewTip('u', n, 100, '2026-12-22T10')).credited,
    100,
  )
  assert.equal(
    (await dbClaimCrewTip('u', n + 1, 100, '2026-12-22T10')).credited,
    0,
  )
})
