import {once} from 'node:events'
import type {IncomingMessage, ServerResponse} from 'node:http'
import {context, reddit} from '@devvit/web/server'
import type {
  PartialJsonValue,
  TriggerResponse,
  UiResponse,
} from '@devvit/web/shared'
import {
  type AccountDeleteEvent,
  type ArcadeReq,
  type ArcadeRsp,
  type BuildCrewRsp,
  type ClaimCrewTipReq,
  type ClaimCrewTipRsp,
  type BuyStationReq,
  type BuyStationRsp,
  type ClaimDogRescueReq,
  type ClaimDogRescueRsp,
  type ClaimGiftTipReq,
  type ClaimGiftTipRsp,
  type ClaimLostReturnReq,
  type ClaimLostReturnRsp,
  type ClaimSlalomTipReq,
  type ClaimSlalomTipRsp,
  type ClaimTrophyRewardReq,
  type ClaimTrophyRewardRsp,
  type CompleteMissionReq,
  type CompleteMissionRsp,
  type CountPlayRsp,
  type TowReq,
  type TowRsp,
  Endpoint,
  EndpointMethod,
  type EquipSkinReq,
  type EquipSkinRsp,
  type ErrorRsp,
  type GetDailyBestRsp,
  type GetHistoryRsp,
  type PurchaseHoodReq,
  type PurchaseHoodRsp,
  type RecordLostReq,
  type RecordLostRsp,
  type TicketReq,
  type TicketRsp,
  type RecordShelterReq,
  type RecordShelterRsp,
  type PurchaseSkinReq,
  type PurchaseSkinRsp,
  type SubmitDailyBestReq,
  type SubmitDailyBestRsp,
  type SubmitReplayReq,
  type SubmitReplayRsp,
  type TpProfileRsp,
} from '../shared/api.ts'
import {KIT_RACES} from '../shared/api.ts'
import {
  dbArcade,
  dbBuildCrew,
  dbClaimCrewTip,
  dbBuyStation,
  dbClaimDogRescue,
  dbClaimGiftTip,
  dbClaimLostReturn,
  dbClaimSlalomTip,
  dbTow,
  dbClaimTrophyReward,
  dbEquipSkin,
  dbGetAllTimeBest,
  dbGetAllTimeTop,
  dbGetDailyBest,
  dbGetHistory,
  dbGetPlays,
  dbGetStickyCommentId,
  dbGetTop,
  dbGetTpProfile,
  dbIncrPlays,
  dbMarkAnnounced,
  dbPurchaseHood,
  dbRecordLost,
  dbTicket,
  dbRecordShelter,
  dbPurchaseSkin,
  dbRecordMission,
  dbRemoveUser,
  dbSetStickyCommentId,
  dbShouldRunWeeklySweep,
  dbSubmitReplayScore,
  dbSubmitScore,
  dbSweepDeletedUsers,
  todayUTC,
} from './db.ts'
import {TS_HOODS, TS_SKINS} from './tpcatalog.ts'

type AnyRsp =
  | GetDailyBestRsp
  | SubmitDailyBestRsp
  | GetHistoryRsp
  | SubmitReplayRsp
  | TpProfileRsp
  | PurchaseSkinRsp
  | PurchaseHoodRsp
  | EquipSkinRsp
  | ClaimTrophyRewardRsp
  | CountPlayRsp
  | CompleteMissionRsp
  | ClaimSlalomTipRsp
  | ClaimGiftTipRsp
  | ClaimDogRescueRsp
  | ClaimLostReturnRsp
  | TicketRsp
  | UiResponse
  | TriggerResponse
  | ErrorRsp

export async function onReq(
  reqMsg: IncomingMessage,
  rspMsg: ServerResponse,
): Promise<void> {
  try {
    await route(reqMsg, rspMsg)
  } catch (err) {
    const msg = `server error; ${err instanceof Error ? err.stack : err}`
    console.error(msg)
    writeJson<ErrorRsp>(500, {error: msg, status: 500}, rspMsg)
  }
}

async function route(
  reqMsg: IncomingMessage,
  rspMsg: ServerResponse,
): Promise<void> {
  const endpoint = reqMsg.url?.slice(1) as Endpoint
  const method = EndpointMethod[endpoint]

  let rsp: AnyRsp
  if (method !== reqMsg.method) {
    rsp = {error: 'not found', status: 404}
  } else {
    switch (endpoint) {
      case Endpoint.GetDailyBest:
        rsp = await routeGetDailyBest()
        break
      case Endpoint.SubmitDailyBest:
        rsp = await routeSubmitDailyBest(reqMsg)
        break
      case Endpoint.GetHistory:
        rsp = await routeGetHistory()
        break
      case Endpoint.SubmitReplay:
        rsp = await routeSubmitReplay(reqMsg)
        break
      case Endpoint.GetTpProfile:
        rsp = await routeGetTpProfile()
        break
      case Endpoint.PurchaseSkin:
        rsp = await routePurchaseSkin(reqMsg)
        break
      case Endpoint.PurchaseHood:
        rsp = await routePurchaseHood(reqMsg)
        break
      case Endpoint.RecordLost:
        rsp = await routeRecordLost(reqMsg)
        break
      case Endpoint.Ticket:
        rsp = await routeTicket(reqMsg)
        break
      case Endpoint.EquipSkin:
        rsp = await routeEquipSkin(reqMsg)
        break
      case Endpoint.ClaimTrophyReward:
        rsp = await routeClaimTrophyReward(reqMsg)
        break
      case Endpoint.CompleteMission:
        rsp = await routeCompleteMission(reqMsg)
        break
      case Endpoint.ClaimSlalomTip:
        rsp = await routeClaimSlalomTip(reqMsg)
        break
      case Endpoint.ClaimGiftTip:
        rsp = await routeClaimGiftTip(reqMsg)
        break
      case Endpoint.ClaimDogRescue:
        rsp = await routeClaimDogRescue(reqMsg)
        break
      case Endpoint.ClaimLostReturn:
        rsp = await routeClaimLostReturn(reqMsg)
        break
      case Endpoint.RecordShelter:
        rsp = await routeRecordShelter(reqMsg)
        break
      case Endpoint.Arcade:
        rsp = await routeArcade(reqMsg)
        break
      case Endpoint.BuildCrew:
        rsp = await routeBuildCrew()
        break
      case Endpoint.ClaimCrewTip:
        rsp = await routeClaimCrewTip(reqMsg)
        break
      case Endpoint.BuyStation:
        rsp = await routeBuyStation(reqMsg)
        break
      case Endpoint.CountPlay:
        rsp = await routeCountPlay()
        break
      case Endpoint.Tow:
        rsp = await routeTow(reqMsg)
        break
      case Endpoint.OnMenuNewPost:
        rsp = await routeMenuNewPost()
        break
      case Endpoint.OnAccountDelete:
        rsp = await routeAccountDelete(reqMsg)
        break
      case Endpoint.OnSchedulerDeletedUserSweep:
        rsp = await routeSchedulerDeletedUserSweep()
        break
      default:
        endpoint satisfies never
        rsp = {error: 'not found', status: 404}
        break
    }
  }

  writeJson<PartialJsonValue>('status' in rsp ? rsp.status : 200, rsp, rspMsg)
}

/** reddit.getCurrentUser() has been observed failing intermittently in
 *  ways we've never been able to see, since it was previously wrapped
 *  in a bare `.catch(() => null)` that swallowed the actual error —
 *  confirmed on-device: a real player's submitted score landed under
 *  'anonymous' instead of their username. Retries a couple of times
 *  before giving up (cheap insurance against a transient failure,
 *  whatever the cause), and actually logs it now so `devvit logs`
 *  shows a real error next time instead of nothing. */
async function getCurrentUserRetrying() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const user = await reddit.getCurrentUser()
      if (user) return user
    } catch (err) {
      console.error(`getCurrentUser() attempt ${attempt} failed:`, err)
    }
    if (attempt < 3) await new Promise(r => setTimeout(r, 150 * attempt))
  }
  console.error(
    'getCurrentUser() failed after 3 attempts -- falling back to anonymous',
  )
  return null
}

async function routeGetDailyBest(): Promise<GetDailyBestRsp> {
  const dateStr = todayUTC()
  const [best, top, allTimeBest, allTimeTop, user, plays] = await Promise.all([
    dbGetDailyBest(dateStr),
    dbGetTop(dateStr, 10),
    dbGetAllTimeBest(),
    dbGetAllTimeTop(10),
    getCurrentUserRetrying(),
    dbGetPlays(dateStr),
  ])
  return {
    dateStr,
    best,
    viewerUsername: user?.username ?? null,
    top,
    allTime: {best: allTimeBest, top: allTimeTop},
    plays,
  }
}

async function routeSubmitDailyBest(
  reqMsg: IncomingMessage,
): Promise<SubmitDailyBestRsp> {
  const dateStr = todayUTC()
  const req = await readJson<SubmitDailyBestReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const {daily, allTime} = await dbSubmitScore(
    dateStr,
    req.tip,
    req.ms,
    username,
  )
  const first = daily[0]
  const best = first
    ? {tip: first.tip, ms: first.ms, username: first.username}
    : null
  const allTimeFirst = allTime[0]
  const allTimeBest = allTimeFirst
    ? {
        tip: allTimeFirst.tip,
        ms: allTimeFirst.ms,
        username: allTimeFirst.username,
      }
    : null
  return {dateStr, best, top: daily, allTime: {best: allTimeBest, top: allTime}}
}

async function routeGetHistory(): Promise<GetHistoryRsp> {
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return dbGetHistory(username)
}

async function routeSubmitReplay(
  reqMsg: IncomingMessage,
): Promise<SubmitReplayRsp | ErrorRsp> {
  const req = await readJson<SubmitReplayReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  try {
    const result = await dbSubmitReplayScore(
      req.dateStr,
      req.tip,
      req.ms,
      username,
    )
    return {dateStr: req.dateStr, ...result}
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error(`routeSubmitReplay: ${msg}`)
    return {error: msg, status: 400}
  }
}

async function routeGetTpProfile(): Promise<TpProfileRsp> {
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return dbGetTpProfile(username)
}

async function routePurchaseSkin(
  reqMsg: IncomingMessage,
): Promise<PurchaseSkinRsp | ErrorRsp> {
  const req = await readJson<PurchaseSkinReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const result = await dbPurchaseSkin(username, req.skinId)
  if (!result.ok) {
    console.error(
      `routePurchaseSkin: ${username} -> ${req.skinId}: ${result.error}`,
    )
    return {error: result.error, status: 400}
  }
  const price = TS_SKINS[req.skinId]?.priceCents ?? 0
  await announceMilestone(
    username,
    `skin:${req.skinId}`,
    `🛻 **u/${username}** kitted out — bought the **${skinLabel(req.skinId)}** paint job` +
      `${price ? ` for $${(price / 100).toFixed(2)}` : ''}.`,
  )
  return result.profile
}

async function routePurchaseHood(
  reqMsg: IncomingMessage,
): Promise<PurchaseHoodRsp | ErrorRsp> {
  const req = await readJson<PurchaseHoodReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const result = await dbPurchaseHood(username, req?.hoodIndex)
  if (!result.ok) {
    console.error(`routePurchaseHood: ${username} -> ${req?.hoodIndex}: ${result.error}`)
    return {error: result.error, status: 400}
  }
  const h = TS_HOODS[req.hoodIndex]
  if (h) {
    await announceMilestone(
      username,
      `hood:${req.hoodIndex}`,
      `🏙️ **u/${username}** expanded the route — bought **${h.name}** for $${(h.priceCents / 100).toFixed(2)}.`,
    )
  }
  return result.profile
}

/** Orders lost to a tip-over -- see dbRecordLost. Quiet: no milestone,
 *  no comment; it only moves the success % the hood store reads. */
async function routeRecordLost(
  reqMsg: IncomingMessage,
): Promise<RecordLostRsp> {
  const req = await readJson<RecordLostReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return {lost: await dbRecordLost(username, req?.count)}
}

/** A police ticket -- see dbTicket. */
async function routeTicket(reqMsg: IncomingMessage): Promise<TicketRsp> {
  const req = await readJson<TicketReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbTicket(username, req?.why)
}

async function routeEquipSkin(
  reqMsg: IncomingMessage,
): Promise<EquipSkinRsp | ErrorRsp> {
  const req = await readJson<EquipSkinReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const result = await dbEquipSkin(username, req.skinId)
  if (!result.ok) {
    console.error(
      `routeEquipSkin: ${username} -> ${req.skinId}: ${result.error}`,
    )
    return {error: result.error, status: 400}
  }
  return {equipped: result.equipped}
}

async function routeClaimTrophyReward(
  reqMsg: IncomingMessage,
): Promise<ClaimTrophyRewardRsp | ErrorRsp> {
  const req = await readJson<ClaimTrophyRewardReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const result = await dbClaimTrophyReward(username, req.trophyId)
  if (!result.ok) {
    console.error(
      `routeClaimTrophyReward: ${username} -> ${req.trophyId}: ${result.error}`,
    )
    return {error: result.error, status: 400}
  }
  const feat = TROPHY_FEAT[req.trophyId]
  await announceMilestone(
    username,
    `trophy:${req.trophyId}`,
    `🏆 **u/${username}** unlocked the **${skinLabel(result.skinId)}** skin` +
      `${feat ? ` — ${feat}` : ''}.`,
  )
  return {owned: result.profile.owned, skinId: result.skinId}
}

/** Records side-mission progress. Fires the announce comment only on
 *  firstCompletion, so the Hydrant Challenge -- which reports after
 *  every one of its ten jumps -- comments once, on the run that clears
 *  the last one, rather than ten times on the way down the street.
 *  A rejected id or count is a 400 with the reason: unlike the fail
 *  report, the client acts on this response (it corrects its local
 *  best from it), so failing silently would leave the two disagreeing. */
async function routeCompleteMission(
  reqMsg: IncomingMessage,
): Promise<CompleteMissionRsp | ErrorRsp> {
  const req = await readJson<CompleteMissionReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const result = await dbRecordMission(username, req.missionId, req.best)
  if (!result.ok) {
    console.error(
      `routeCompleteMission: ${username} -> ${req.missionId}: ${result.error}`,
    )
    return {error: result.error, status: 400}
  }
  if (result.firstCompletion) {
    const label = MISSION_LABELS[req.missionId] ?? req.missionId
    await announceMilestone(
      username,
      `mission:${req.missionId}`,
      `🧨 **u/${username}** cleared the **${label}**.`,
    )
  }
  return {
    missionId: req.missionId,
    best: result.best,
    completed: result.completed,
    firstCompletion: result.firstCompletion,
  }
}

/** Pays the slalom tip into the wallet. The date is the SERVER's
 *  todayUTC(), same rule routeSubmitDailyBest states: a client-supplied
 *  date would let any webview pad an arbitrary day's high-water.
 *  Amount validation, the daily cap and the improvement-only delta all
 *  live in dbClaimSlalomTip; a repeat run that didn't beat the day's
 *  payout comes back credited: 0 with the unchanged balance, which is a
 *  success, not an error -- the client renders it as "already paid". */
async function routeClaimSlalomTip(
  reqMsg: IncomingMessage,
): Promise<ClaimSlalomTipRsp | ErrorRsp> {
  const req = await readJson<ClaimSlalomTipReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const cents = typeof req.cents === 'number' ? req.cents : 0
  const race =
    req.race === 'scramble' || req.race === 'boardwalk' || req.race === 'hydrant' || req.race === 'boat' ||
    (KIT_RACES as readonly unknown[]).includes(req.race)
      ? req.race
      : 'slalom'
  return await dbClaimSlalomTip(username, todayUTC(), cents, race)
}

/** Pays one hospital tip envelope. The amount is the server's
 *  (GIFT_TIP_CENTS), never the client's; the id must be one of
 *  GIFT_TIP_IDS and each pays once per user (dbClaimGiftTip), or a world
 *  envelope's 'w<hood>.<slot>', once per slot per server day. A repeat
 *  or unknown id comes back credited: 0 with the balance, not an error. */
async function routeClaimGiftTip(
  reqMsg: IncomingMessage,
): Promise<ClaimGiftTipRsp | ErrorRsp> {
  const req = await readJson<ClaimGiftTipReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const id = typeof req.id === 'string' ? req.id : ''
  return await dbClaimGiftTip(username, id, todayUTC())
}

/** Pays a lost dog's rescue tip (db.ts dbClaimDogRescue). The amount
 *  and the day's cap are the server's; the date is the server's todayUTC()
 *  so a webview cannot pick a fresh day to pad. No request body. */
async function routeClaimDogRescue(
  reqMsg: IncomingMessage,
): Promise<ClaimDogRescueRsp> {
  let key: string | undefined
  try {
    const req = await readJson<ClaimDogRescueReq>(reqMsg)
    key = typeof req?.key === 'string' ? req.key : undefined
  } catch {
    key = undefined
  }
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbClaimDogRescue(username, todayUTC(), key)
}

/** Pays a lost thing's return (db.ts dbClaimLostReturn): the amount, the
 *  once-per-item claim and the day window are the server's, against the
 *  server's todayUTC(). A repeat or a bad id comes back credited: 0. */
async function routeClaimLostReturn(
  reqMsg: IncomingMessage,
): Promise<ClaimLostReturnRsp> {
  const req = await readJson<ClaimLostReturnReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const id = typeof req?.id === 'string' ? req.id : ''
  return await dbClaimLostReturn(username, id, todayUTC())
}

/** A stray taken to the shelter: its city key kept server-side (db.ts
 *  dbRecordShelter), so it never walks the street again after a storage
 *  loss. Pays nothing. */
async function routeRecordShelter(
  reqMsg: IncomingMessage,
): Promise<RecordShelterRsp> {
  const req = await readJson<RecordShelterReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbRecordShelter(
    username,
    typeof req.key === 'string' ? req.key : '',
  )
}

/** Harbour towing's fares (db.ts dbTow): capped a day by the server. */
async function routeTow(reqMsg: IncomingMessage): Promise<TowRsp> {
  const req = await readJson<TowReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbTow(username, Number(req?.cents))
}

/** High Tide's game card (db.ts dbArcade): the credits and the top-up's
 *  price are the server's; the request names only the op. */
async function routeArcade(reqMsg: IncomingMessage): Promise<ArcadeRsp> {
  const req = await readJson<ArcadeReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbArcade(username, req.op === 'grant' ? 'grant' : 'spend')
}

/** The Street Crew (db.ts dbBuildCrew): one more crew robot at the
 *  server's price; the request carries nothing. */
async function routeBuildCrew(): Promise<BuildCrewRsp> {
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  return await dbBuildCrew(username)
}

/** A crew robot's delivery tip (db.ts dbClaimCrewTip): the request names
 *  the robot and the cents; the caps and the hour are the server's. */
async function routeClaimCrewTip(
  reqMsg: IncomingMessage,
): Promise<ClaimCrewTipRsp> {
  const req = await readJson<ClaimCrewTipReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const robot = typeof req?.robot === 'number' ? req.robot : 0
  const cents = typeof req?.cents === 'number' ? req.cents : 0
  return await dbClaimCrewTip(username, robot, cents)
}

/** The charging stations for sale (db.ts dbBuyStation): the request names
 *  the depot; the price and what is for sale are the server's. */
async function routeBuyStation(
  reqMsg: IncomingMessage,
): Promise<BuyStationRsp> {
  const req = await readJson<BuyStationReq>(reqMsg)
  const user = await getCurrentUserRetrying()
  const username = user?.username ?? 'anonymous'
  const name = typeof req?.name === 'string' ? req.name : ''
  return await dbBuyStation(username, name)
}

/** The date comes from the SERVER's todayUTC(), not the client: the
 *  counter sits next to today's board and must be keyed the same way it
 *  is, and a client-supplied date would let any webview pad an
 *  arbitrary day's tally. */
async function routeCountPlay(): Promise<CountPlayRsp> {
  return {plays: await dbIncrPlays(todayUTC())}
}

/** The one top-level comment the app account still leaves: the anchor
 *  every automated score/milestone reply threads under. Server-owned
 *  text: nothing a webview sends ends up in it. */
const SCORE_ANCHOR_TEXT =
  '📬 **Tipsey delivery log** -- trophies and ' +
  'milestones from the game land as replies here.'

/** Posts the anchor comment as the app account, stickies it
 *  (best-effort -- distinguish needs the app account's mod bit, and a
 *  failure there still leaves a perfectly good thread parent), and
 *  records its id so replies can find it. Returns null only when the
 *  comment itself couldn't be created. */
async function createScoreAnchor(
  postId: `t3_${string}`,
): Promise<string | null> {
  try {
    const comment = await reddit.submitComment({
      id: postId,
      text: SCORE_ANCHOR_TEXT,
    })
    try {
      await comment.distinguish(true)
    } catch (err) {
      console.error('createScoreAnchor: distinguish/sticky failed', err)
    }
    await dbSetStickyCommentId(postId, comment.id)
    return comment.id
  } catch (err) {
    console.error('createScoreAnchor: submitComment failed', err)
    return null
  }
}

/** Every automated score/milestone comment goes through here. Per
 *  r/Devvit's app-review requirement, these post as the PLAYER
 *  (runAs USER -- declared in devvit.json's asUser permission) in reply
 *  to the post's pinned anchor, never as top-level app-account
 *  comments. The anchor is created lazily so posts that predate this
 *  change (or whose creation-time anchor failed) still get one on the
 *  first reply. postId is absent outside a post context, which is an
 *  ordinary condition rather than an error. A throw is logged and
 *  swallowed on purpose: the caller is always mid-gameplay (crashing,
 *  buying, claiming), and a toast about Reddit's rate limiter would
 *  interrupt something the player cares about to report something
 *  they don't. */
async function postScoreComment(text: string): Promise<boolean> {
  const postId = context.postId
  if (!postId) return false
  try {
    let anchorId = await dbGetStickyCommentId(postId)
    if (!anchorId) anchorId = await createScoreAnchor(postId as `t3_${string}`)
    if (!anchorId) return false
    await reddit.submitComment({
      id: anchorId as `t1_${string}`,
      text,
      runAs: 'USER',
    })
    return true
  } catch (err) {
    console.error('postScoreComment: submitComment failed', err)
    return false
  }
}

/** Display names for the milestone comments. The server owns every word
 *  it posts (same rule as FAIL_CAUSE_COPY), so it needs its own copy of
 *  these strings -- tpcatalog.ts deliberately mirrors only what the
 *  server must VALIDATE, not display text. Same drift cost its header
 *  already flags: rename a skin client-side and this table has to move
 *  in the same commit. */
const SKIN_LABELS: {[skinId: string]: string} = {
  'sunset-cruiser': 'Sunset Cruiser',
  'neon-courier': 'Neon Courier',
  'chrome-plate': 'Chrome Plate',
  'palm-camo': 'Palm Camo',
  'gold-rush': 'Gold Rush',
  'fire-chief': 'Fire Chief',
  'cone-dodger': 'Downhill Racer',
  trailblazer: 'Trailblazer',
  sprocket: 'Sprocket',
  atlas: 'Atlas',
  'surf-racer': 'Surf Racer',
  dash: 'Dash',
  'pit-lane': 'Pit Lane',
  'axle': 'Axle',
  'same-day': 'Same Day',
  'express': 'Sprocket Express',
  'after-dark': 'After Dark',
  'neon': 'Neon',
  'dune-hopper': 'Dune Hopper',
  'sandy': 'Sandy',
  'quarter-mile': 'Quarter Mile',
  'torque': 'Torque',
  'quay-runner': 'Quay Runner',
  'barnacle': 'Barnacle',
  'porch-pirate': 'Porch Pirate',
  medic: 'Medic',
  neighbourly: 'Neighbourly',
  sterling: 'Sterling',
}

/** What the player actually DID to earn each trophy, in words. Keyed by
 *  trophyId and kept alongside TS_CLAIMABLE_TROPHIES's own list -- a
 *  trophy with no line here still grants its skin, it just announces
 *  itself plainly rather than with a wrong description. */
const MISSION_LABELS: {[missionId: string]: string} = {
  'jump-hydrant': 'Hydrant Challenge',
  'cone-slalom': 'Cone Slalom Challenge',
  'foothill-scramble': 'Foothill Scramble',
  'boardwalk-dash': 'Boardwalk Dash',
  'kart-race': 'Kart Track Race',
  'picnic-park': 'Picnic Park',
  'club-sugar': 'Sugar Switchback',
  'club-oldtown': 'Cobble River',
  'club-scooter': 'Kickstand Cross',
  'club-univ': 'Roundabout Run',
  'club-ware': 'Freight Line',
  'club-sunset': 'Golden Eight',
  'club-bluffs': 'Cliffside Climb',
  'club-meridian': 'Summit Bridges',
  'club-market': 'Grocer Gauntlet',
  'club-harbor': 'Harbor Hop',
  'club-palm': 'Palm Flyover',
  'cup-cove': 'Tidepool Cove',
  'cup-crate': 'Crate Rush',
  'cup-breakfast': 'Breakfast Run',
  'cup-moon': 'Moon Rover',
  'cup-prism': 'Prism Skyway',
  'delivery-duel': 'Delivery Duel',
  'street-circuit': 'Flats Street Circuit',
  'dune-scramble': 'Dune Scramble',
  'runway-drag': 'Runway Drag',
  'quay-sprint': 'Harbor Quay Sprint',
  'heart-run': 'Heart Run',
  'cake-run': 'The Cake Run',
  'mall-password': "Gus's Anniversary",
  'goth-uniform': "Luna's Uniform",
  'arcade-card': "High Tide's Door",
  'fourth-place': 'Fourth Place',
  'pier-fry': 'Pier Fry',
  'prize-counter': 'Prize Counter',
  'pro-am': 'Pro-Am',
  'pier-light': 'Pier Light',
  'saltbox-soundings': 'Saltbox Soundings',
  'tide-pool-rescue': 'Tide Pool Rescue',
  'carousel-lights': 'Carousel Lights',
  'campus-radio': 'Campus Radio',
  'honeymoon-suite': 'Honeymoon Suite',
  'center-ring': 'Center Ring',
  thunderhead: 'THUNDERHEAD',
  whiteout: 'WHITEOUT',
  'old-flume': 'THE OLD FLUME',
  saltline: 'SALTLINE',
  'knife-edge': 'KNIFE EDGE',
  sky: 'CLOUDBREAK',
  'haunted': 'MIDNIGHT MANOR',
  temple: 'THE LOST STEPS',
  toyroom: 'TOP BUNK',
  monsoon: 'MONSOON',
  dinosaur: 'BONEYARD',
  volcano: 'CALDERA',
  'dead-air': 'Dead Air',
  'space-cats': 'SPACE CATS',
  'dorm-drill': 'Dorm Drill',
  'vet-school': 'Vet School',
  'showtime': 'Showtime',
  'loose-pony': 'Loose Pony',
  'teaching-hospital': 'Teaching Hospital',
  'svl-run1': 'First Bump',
  'svl-run2': 'Two on One',
  'svl-run3': 'Ambush',
  'svl-run4': 'Rush Hour',
  'svl-run5': 'The Gauntlet',
  'sterling-joins': 'Sterling joins the crew',
  'campus-grand-prix': 'Campus Grand Prix',
  'the-fence': 'The Fence',
  'caldwells-yard': "The Caldwells' Yard",
}

const TROPHY_FEAT: {[trophyId: string]: string} = {
  streak5: 'five days delivered in a row',
  highroller: '$500 banked all-time',
  'good-neighbour': 'six friends made in town',
}

function skinLabel(skinId: string): string {
  return SKIN_LABELS[skinId] ?? skinId
}

/** Posts once per user per milestone, ever. dbMarkAnnounced is the
 *  guard, and it's checked BEFORE the comment goes out so a Reddit-side
 *  failure doesn't leave the event unmarked and re-announceable on the
 *  next call -- one missed comment beats a loop of duplicates. */
async function announceMilestone(
  username: string,
  event: string,
  text: string,
): Promise<void> {
  if (username === 'anonymous') return
  if (!(await dbMarkAnnounced(username, event))) return
  await postScoreComment(text)
}

async function routeMenuNewPost(): Promise<UiResponse> {
  const post = await reddit.submitCustomPost({title: context.appSlug})
  await createScoreAnchor(post.id)
  return {
    showToast: {text: `Post ${post.id} created.`, appearance: 'success'},
    navigateTo: post.url,
  }
}

async function routeAccountDelete(
  reqMsg: IncomingMessage,
): Promise<TriggerResponse> {
  const event = await readJson<AccountDeleteEvent>(reqMsg)
  const username = event.user?.username
  // Devvit marks `user` as optional on this event — without a username
  // there's nothing to key our Redis entries on, so just no-op rather
  // than guess. (userId alone can't help here: boards are keyed by
  // username, not t2_id.)
  if (username) await dbRemoveUser(username)
  return {}
}

/** Fires roughly weekly (see devvit.json's cron; dbShouldRunWeeklySweep
 *  is defensive insurance against a duplicate firing, not the actual
 *  cadence). This is the real substitute for the AccountDelete trigger
 *  this app can't register (unsupported in this Devvit generation,
 *  confirmed against the actual schema) — instead of reacting to a
 *  deletion event, this actively checks every username currently
 *  stored against Reddit and purges anyone who no longer resolves.
 *  reddit.getUserByUsername returns undefined for a deleted or
 *  suspended account. */
async function routeSchedulerDeletedUserSweep(): Promise<TriggerResponse> {
  const shouldRun = await dbShouldRunWeeklySweep()
  if (!shouldRun) return {}

  const {checked, removed} = await dbSweepDeletedUsers(async username => {
    const user = await reddit.getUserByUsername(username)
    return user !== undefined
  })
  console.log(
    `routeSchedulerDeletedUserSweep: checked ${checked}, removed ${removed}`,
  )
  return {}
}

async function readJson<T>(reqMsg: IncomingMessage): Promise<T> {
  const chunks: Uint8Array[] = []
  reqMsg.on('data', chunk => chunks.push(chunk))
  await once(reqMsg, 'end')
  return JSON.parse(`${Buffer.concat(chunks)}`)
}

function writeJson<T extends PartialJsonValue>(
  status: number,
  json: Readonly<T>,
  rsp: ServerResponse,
): void {
  const body = JSON.stringify(json)
  const len = Buffer.byteLength(body)
  rsp.writeHead(status, {
    'Content-Length': len,
    'Content-Type': 'application/json',
  })
  rsp.end(body)
}
