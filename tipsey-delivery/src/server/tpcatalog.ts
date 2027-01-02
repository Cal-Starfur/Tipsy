/** Server-side mirror of game/index.html's TP_SKINS / TP_TROPHIES tables
 *  (search that file for "single source of truth for Trophy Case + Store
 *  + missions"). This file exists because game-logic.js/game/index.html
 *  aren't part of the TS build pipeline db.ts/server.ts use — so price
 *  and eligibility checks the server must never trust the client for
 *  need their own copy here. Known duplication cost, not fixed by this
 *  change: if a skin price or trophy rule changes client-side, this
 *  file has to be updated in the same commit or the two will drift.
 *
 *  Only the fields the server actually needs to validate are mirrored
 *  (price + unlockType for skins; reward + eligibility for trophies) --
 *  not display strings, filters, or descriptions, which stay purely a
 *  client rendering concern. */

export type TsSkinDef = {
  priceCents: number
  unlockType: 'free' | 'purchase' | 'achievement'
}

/** Must match TP_SKINS in game/index.html skin-for-skin. 'classic' is
 *  listed here (priceCents 0, unlockType 'free') for completeness even
 *  though db.ts never persists a Redis field for it -- see tpOwnedKey's
 *  comment. Achievement-type skins are listed too, purely so
 *  dbPurchaseSkin can reject a PurchaseSkin call against them with a
 *  clear error instead of silently letting someone buy a trophy skin
 *  for cash. */
export const TS_SKINS: Record<string, TsSkinDef> = {
  classic: {priceCents: 0, unlockType: 'free'},
  'sunset-cruiser': {priceCents: 1500, unlockType: 'purchase'},
  'neon-courier': {priceCents: 2500, unlockType: 'purchase'},
  'chrome-plate': {priceCents: 4500, unlockType: 'purchase'},
  'palm-camo': {priceCents: 0, unlockType: 'achievement'},
  'gold-rush': {priceCents: 0, unlockType: 'achievement'},
  'fire-chief': {priceCents: 0, unlockType: 'achievement'},
  'cone-dodger': {priceCents: 0, unlockType: 'achievement'},
  medic: {priceCents: 0, unlockType: 'achievement'},
  /* Luna's uniform's reward (the One of Us trophy, 'luna-favour') */
  goth: {priceCents: 0, unlockType: 'achievement'},
  /* Catch of the Day's reward (the Catch of the Day trophy, 'catch-of-the-day') */
  fishmonger: {priceCents: 0, unlockType: 'achievement'},
  /* Adoption Day's reward (the Adoption Day trophy, 'adoption-day') */
  pawprint: {priceCents: 0, unlockType: 'achievement'},
  /* Goodwill's reward (the Good Neighbour trophy, 'good-neighbour': TS_GOODWILL_TROPHIES) */
  neighbourly: {priceCents: 0, unlockType: 'achievement'},
  /* The Getaway's reward (the Wheels Up trophy, 'wheels-up') */
  'just-married': {priceCents: 0, unlockType: 'achievement'},
  /* Number 4 Builds a Winner's reward (the Pit Crew trophy, 'pit-crew') */
  'racing-stripe': {priceCents: 0, unlockType: 'achievement'},
  /* Sunset Session's reward (the Sunset Session trophy, 'sunset-session') */
  'board-shorts': {priceCents: 0, unlockType: 'achievement'},
  /* Open House's reward (the Open House trophy, 'open-house') */
  'engine-red': {priceCents: 0, unlockType: 'achievement'},
  /* Letters on the Hill's reward (the Letters on the Hill trophy, 'letters-on-hill') */
  'costa-palma': {priceCents: 0, unlockType: 'achievement'},
  /* the Foothill Scramble's reward (the Trail Boss trophy, 'trail-boss') */
  trailblazer: {priceCents: 0, unlockType: 'achievement'},
  /* PINK SLIPS: the rivals' own rides, won with the races' trophies (alsoSkinIds) */
  sprocket: {priceCents: 0, unlockType: 'achievement'},
  atlas: {priceCents: 0, unlockType: 'achievement'},
  /* the Boardwalk Dash's reward (the Pier Pressure trophy, 'pier-pressure') and Dash's own ride */
  'surf-racer': {priceCents: 0, unlockType: 'achievement'},
  /* the Harbor Quay Sprint's reward (the Quay to Win trophy) and Barnacle's own ride */
  'quay-runner': {priceCents: 0, unlockType: 'achievement'},
  'barnacle': {priceCents: 0, unlockType: 'achievement'},
  /* the Runway Drag's reward (the Green Light trophy) and Torque's own ride */
  'quarter-mile': {priceCents: 0, unlockType: 'achievement'},
  'torque': {priceCents: 0, unlockType: 'achievement'},
  /* the Dune Scramble's reward (the Dune Topper trophy) and Sandy's own ride */
  'dune-hopper': {priceCents: 0, unlockType: 'achievement'},
  'sandy': {priceCents: 0, unlockType: 'achievement'},
  /* the Flats Street Circuit's reward (the Night Lap trophy) and Neon's own ride */
  'after-dark': {priceCents: 0, unlockType: 'achievement'},
  'neon': {priceCents: 0, unlockType: 'achievement'},
  /* the Delivery Duel's reward (the First to the Door trophy) and Sprocket's own ride */
  'same-day': {priceCents: 0, unlockType: 'achievement'},
  'express': {priceCents: 0, unlockType: 'achievement'},
  /* Picnic Park's reward (its trophy) and Axle's own ride */
  'pit-lane': {priceCents: 0, unlockType: 'achievement'},
  'axle': {priceCents: 0, unlockType: 'achievement'},
  /* The Flats' Own's reward (Special Delivery) */
  sterling: {priceCents: 0, unlockType: 'achievement'},
  dash: {priceCents: 0, unlockType: 'achievement'},
  /* the Stunt Jump Challenge's reward (the Stunt Jump Master trophy, 'stunt-jump') */
  daredevil: {priceCents: 0, unlockType: 'achievement'},
  /* the robotaxi's own, a free one (game/index.html TP_SKINS 'yellow-cab', fleet: worn only as the robotaxi) */
  'yellow-cab': {priceCents: 0, unlockType: 'free'},
  'tokyo-taxi': {priceCents: 0, unlockType: 'free'},
  'airport-shuttle': {priceCents: 0, unlockType: 'free'},
  /* the planes' own (game/index.html TP_SKINS, fleet ['uavplane', 'uavcargo']: worn only as a delivery plane), fourteen free looks */
  'tiger-shark': {priceCents: 0, unlockType: 'free'},
  'invasion-stripes': {priceCents: 0, unlockType: 'free'},
  'nose-art': {priceCents: 0, unlockType: 'free'},
  'air-mail': {priceCents: 0, unlockType: 'free'},
  'barnstormer': {priceCents: 0, unlockType: 'free'},
  'clipper': {priceCents: 0, unlockType: 'free'},
  'airliner-57': {priceCents: 0, unlockType: 'free'},
  'bush-pilot': {priceCents: 0, unlockType: 'free'},
  'bumblebee': {priceCents: 0, unlockType: 'free'},
  'polar-flight': {priceCents: 0, unlockType: 'free'},
  'dazzle': {priceCents: 0, unlockType: 'free'},
  'tipsy-express': {priceCents: 0, unlockType: 'free'},
  'sun-deck-gull': {priceCents: 0, unlockType: 'free'},
  'night-mail': {priceCents: 0, unlockType: 'free'},
  /* the garbage truck's own (game/index.html TP_SKINS, fleet 'avgarbage': worn only as the Robo garbage truck), six free hauler liveries */
  'green-machine': {priceCents: 0, unlockType: 'free'},
  'blue-republic': {priceCents: 0, unlockType: 'free'},
  'city-sanitation': {priceCents: 0, unlockType: 'free'},
  'recycle-run': {priceCents: 0, unlockType: 'free'},
  'dumpster-fire': {priceCents: 0, unlockType: 'free'},
  'trash-panda': {priceCents: 0, unlockType: 'free'},
  /* the big rig's own (game/index.html TP_SKINS, fleet 'avsemi': worn only as the autonomous semi), six free homages */
  'prime-mover': {priceCents: 0, unlockType: 'free'},
  'rubber-duck': {priceCents: 0, unlockType: 'free'},
  'bandit-run': {priceCents: 0, unlockType: 'free'},
  'wasteland-rig': {priceCents: 0, unlockType: 'free'},
  'scanner': {priceCents: 0, unlockType: 'free'},
  'the-duel': {priceCents: 0, unlockType: 'free'},
  /* Night Watch's three, the patrol robot's own skins (TP_SKINS' fleet: worn only as the patrol robot), one trophy each */
  police: {priceCents: 0, unlockType: 'achievement'},
  sheriff: {priceCents: 0, unlockType: 'achievement'},
  security: {priceCents: 0, unlockType: 'achievement'},
}

export type TsHistoryEntry = {dateStr: string; tip: number; ms: number}

/** Side missions the server keeps a record for. `best` is a monotonic
 *  high-water counter, not a boolean, because the one shipped mission
 *  is scored by how far you got: the Hydrant Challenge banks every
 *  cleared jump, and hydrant-hop's trophy card reads that same number
 *  as progress (0-10) rather than a done flag. A pass/fail mission just
 *  sets bestMax and completeAt to 1 and uses it as a boolean.
 *
 *  bestMax is the clamp. The count is self-reported -- the server can't
 *  re-run the jump physics -- so this bounds what a forged report can
 *  claim to exactly what a real clear could have earned. It does not
 *  make the number trustworthy; see dbRecordMission's note. */
export type TsMissionDef = {
  bestMax: number
  completeAt: number
}

/** Must match TP_SIDE_MISSIONS in game/index.html by id. Only missions
 *  that are actually PLAYABLE belong here: a mission the shipped UI
 *  can't trigger has nothing to record, and listing it would let a
 *  hand-made request bank progress on a course that doesn't exist yet.
 *  cone-slalom is listed because its trophy is already wired to it and
 *  the mission is marked 'available' client-side; new-sweater-city,
 *  stunt-jump and challenge-1 are 'comingSoon' and deliberately absent.
 *
 *  completeAt for jump-hydrant is 10, matching HJ_CHIEF_AT in
 *  game/index.html -- all ten or nothing, since the Chief was
 *  deliberately moved off jump 8 to be the prize for the whole run. */
export const TS_MISSIONS: Record<string, TsMissionDef> = {
  'jump-hydrant': {bestMax: 10, completeAt: 10},
  'cone-slalom': {bestMax: 1, completeAt: 1},
  /* the Foothill Scramble: beat Atlas over the foothill trails, pass/fail */
  'foothill-scramble': {bestMax: 1, completeAt: 1},
  /* the Boardwalk Dash: beat Dash along the Boardwalk and out the pier, pass/fail */
  'boardwalk-dash': {bestMax: 1, completeAt: 1},
  /* the Kart Track Race: out of the game (2026-12-29), its row kept for the saves that hold it */
  'kart-race': {bestMax: 1, completeAt: 1},
  'picnic-park': {bestMax: 1, completeAt: 1},
  /* the Midnight Racing Club's eleven and the kart championship's five, pass/fail */
  'club-sugar': {bestMax: 1, completeAt: 1},
  'club-oldtown': {bestMax: 1, completeAt: 1},
  'club-scooter': {bestMax: 1, completeAt: 1},
  'club-univ': {bestMax: 1, completeAt: 1},
  'club-ware': {bestMax: 1, completeAt: 1},
  'club-sunset': {bestMax: 1, completeAt: 1},
  'club-bluffs': {bestMax: 1, completeAt: 1},
  'club-meridian': {bestMax: 1, completeAt: 1},
  'club-market': {bestMax: 1, completeAt: 1},
  'club-harbor': {bestMax: 1, completeAt: 1},
  'club-palm': {bestMax: 1, completeAt: 1},
  'cup-cove': {bestMax: 1, completeAt: 1},
  'cup-crate': {bestMax: 1, completeAt: 1},
  'cup-breakfast': {bestMax: 1, completeAt: 1},
  'cup-moon': {bestMax: 1, completeAt: 1},
  'cup-prism': {bestMax: 1, completeAt: 1},
  /* the Delivery Duel: beat Sprocket, pass/fail */
  'delivery-duel': {bestMax: 1, completeAt: 1},
  /* the Flats Street Circuit: beat Neon, pass/fail */
  'street-circuit': {bestMax: 1, completeAt: 1},
  /* the Dune Scramble: beat Sandy, pass/fail */
  'dune-scramble': {bestMax: 1, completeAt: 1},
  /* the Runway Drag: beat Torque, pass/fail */
  'runway-drag': {bestMax: 1, completeAt: 1},
  /* the Harbor Quay Sprint: beat Barnacle, pass/fail */
  'quay-sprint': {bestMax: 1, completeAt: 1},
  /* SEASON ONE: the Stunt Jump Challenge's entry goes here */
  'stunt-jump': {bestMax: 1, completeAt: 1},

  /* (-- spacer --) */

  /* SEASON ONE: Balloon Pop's entry goes here */
  'balloon-pop': {bestMax: 1, completeAt: 1},

  /* (-- spacer --) */

  /* SEASON ONE: the boats' entries (harbour-survey, feeding-time, boat-race) go here */
  /* Harbour Survey: the four soundings and the boat home, pass/fail */
  'harbour-survey': {bestMax: 1, completeAt: 1},
  /* Feeding Time: the seals' fish from the trawler to the pier, pass/fail */
  'feeding-time': {bestMax: 1, completeAt: 1},
  /* the Boat Race: beat Riptide round the buoy in Pelican Harbor, pass/fail */
  'boat-race': {bestMax: 1, completeAt: 1},

  /* the heart run at Marina General: pass/fail, reported once the donor
     heart is on the ER's mat */
  'heart-run': {bestMax: 1, completeAt: 1},
  /* THE STORY MISSIONS (game/index.html MISSIONS, docs/kits/missions.md;
     LOOK_RULES 10, R10: what a mission gives is the server's). Each is
     pass/fail and played once; the client reports it with best 1 when its
     giver thanks Tipsey (missionComplete), and rebuilds what it gave from
     this record on every requestTpProfile:
       cake-run       the Gala Pass (a key item) and the bakery's orders
       mall-password  Gus's password: the mall's front doors
       goth-uniform   Luna's favour: the One of Us trophy (the Goth skin)
                      and her $100 (GIFT_TIP_IDS 'luna', paid once)
       arcade-card    High Tide's game card (its credits: dbArcade)
       fourth-place   the First Delivery trophy given to number 4
       lighthouse-run the first mission flown in a fleet vehicle (the
                      delivery drone, lent at the Fleet Station): Ines's
                      brass key (a key item), $50 once (GIFT_TIP_IDS
                      'lighthouse'), and the drone it keeps (FLEET unlock)
       catch-of-the-day  Nell's three kitchens in the Pelican Fish Market's
                      delivery pod: the Catch of the Day trophy (the
                      Fishmonger skin) and $50 once (GIFT_TIP_IDS 'fishmkt')
       adoption-day   Paw Point Dog Park's adoption day: the banner, the
                      treats, and Biscuit walked over by the fleet's humanoid
                      (lent for the run only; Minding the Shop keeps him); the Adoption Day
                      trophy (the Paw Print skin) and the Dog Rescuer's gold
                      tag (a key item, rebuilt from this record). Offered once
                      five strays are sheltered (dbShelterDog's count)
       minding-the-shop  Gideon's antenna at Brew & Bolt: Tipsey minds the
                      shop while Gideon (the fleet's humanoid, lent) fetches
                      the parts from Breakwater Hardware and mends the mast.
                      Its reward is Gideon himself, playable (the humanoid's
                      FLEET unlock, now this mission's alone): no trophy, skin or cash
       the-getaway    the Holloways' passports, Sun Deck Motor Lodge to the
                      airfield's terminal: the Wheels Up trophy (the Just
                      Married skin), $50 once (GIFT_TIP_IDS 'getaway'), the
                      robotaxi (FLEET unlock); it spends the Gala Pass
       kart-winner    Number 4 Builds a Winner (after fourth-place): number
                      4's race bib (a key item, rebuilt from this record:
                      kwBibMigrate) and the Pit Crew trophy, whose claim
                      grants the Racing Stripe skin
       night-watch    Night Watch at the Vista Ridge Security Post, after
                      dark: Ray's night shift sat at the console, the
                      patrol robot kept (FLEET unlock 'patrolbot'), $40 once
                      (GIFT_TIP_IDS 'nightwatch') and the spare gate fob (a
                      key item, rebuilt from this record: nwFobMigrate)
       sunset-salute  Sunset Salute (at dusk, the Veterans Memorial): Walt's
                      challenge coin (a key item, rebuilt from this record:
                      ssCoinMigrate) and the autonomous shuttle (FLEET unlock)
       sunset-session Sunset Session (at dusk, Sunset Shore Surf School): six
                      foam boards down the sand in the lent cargo bot; the
                      Sunset Session trophy (its claim grants the Board Shorts
                      skin) and $50 once (GIFT_TIP_IDS 'surfschool')
       request-line   Request Line (KTDE 98.1 The Tide): Ollie's song for Maya
                      on the request show; $40 once (GIFT_TIP_IDS
                      'requestline') and the station's sticker (a key item,
                      rebuilt from this record: rlStickerMigrate)
       open-house     Open House (in the daytime, the Flats Fire Training
                      Yard): Tipsey's Fire helmet keepsake given to a junior
                      firefighter after a lap of the hose drill; the Open
                      House trophy (its claim grants the Engine Red skin) and
                      $40 once (GIFT_TIP_IDS 'openhouse')
       letters-on-hill Letters on the Hill (by day, the Costa Palma hillside
                      letters): the new A flown up on the Fleet's heavy-lift
                      drone; the Letters on the Hill trophy (its claim grants
                      the Costa Palma skin) and $50 once (GIFT_TIP_IDS
                      'letters') */
  'cake-run': {bestMax: 1, completeAt: 1},
  'mall-password': {bestMax: 1, completeAt: 1},
  'goth-uniform': {bestMax: 1, completeAt: 1},
  'arcade-card': {bestMax: 1, completeAt: 1},
  'fourth-place': {bestMax: 1, completeAt: 1},
  'lighthouse-run': {bestMax: 1, completeAt: 1},
  'catch-of-the-day': {bestMax: 1, completeAt: 1},
  /* SEASON ONE FOLLOW-UPS (hood slices): each opens its slice (TS_SLICE_HOOD_OF) */
  'pier-fry': {bestMax: 1, completeAt: 1},
  'prize-counter': {bestMax: 1, completeAt: 1},
  'pro-am': {bestMax: 1, completeAt: 1},
  'pier-light': {bestMax: 1, completeAt: 1},
  'saltbox-soundings': {bestMax: 1, completeAt: 1},
  'tide-pool-rescue': {bestMax: 1, completeAt: 1},
  'carousel-lights': {bestMax: 1, completeAt: 1},
  'campus-radio': {bestMax: 1, completeAt: 1},
  'teaching-hospital': {bestMax: 1, completeAt: 1},
  'campus-grand-prix': {bestMax: 1, completeAt: 1},
  'the-fence': {bestMax: 1, completeAt: 1},
  'caldwells-yard': {bestMax: 1, completeAt: 1},
  'honeymoon-suite': {bestMax: 1, completeAt: 1},
  'center-ring': {bestMax: 1, completeAt: 1},
  thunderhead: {bestMax: 1, completeAt: 1},
  whiteout: {bestMax: 1, completeAt: 1},
  'old-flume': {bestMax: 1, completeAt: 1},
  saltline: {bestMax: 1, completeAt: 1},
  'knife-edge': {bestMax: 1, completeAt: 1},
  sky: {bestMax: 1, completeAt: 1},
  'haunted': {bestMax: 1, completeAt: 1},
  temple: {bestMax: 1, completeAt: 1},
  toyroom: {bestMax: 1, completeAt: 1},
  monsoon: {bestMax: 1, completeAt: 1},
  dinosaur: {bestMax: 1, completeAt: 1},
  volcano: {bestMax: 1, completeAt: 1},
  'dead-air': {bestMax: 1, completeAt: 1},
  'space-cats': {bestMax: 1, completeAt: 1},
  'dorm-drill': {bestMax: 1, completeAt: 1},
  'vet-school': {bestMax: 1, completeAt: 1},
  'showtime': {bestMax: 1, completeAt: 1},
  'loose-pony': {bestMax: 1, completeAt: 1},
  'adoption-day': {bestMax: 1, completeAt: 1},
  'the-getaway': {bestMax: 1, completeAt: 1},
  'kart-winner': {bestMax: 1, completeAt: 1},
  'night-watch': {bestMax: 1, completeAt: 1},
  'sunset-salute': {bestMax: 1, completeAt: 1},
  'special-delivery': {bestMax: 1, completeAt: 1},   // Season One's finale (game/index.html SD)
  'sunset-session': {bestMax: 1, completeAt: 1},
  'request-line': {bestMax: 1, completeAt: 1},
  'open-house': {bestMax: 1, completeAt: 1},
  'letters-on-hill': {bestMax: 1, completeAt: 1},
  'minding-the-shop': {bestMax: 1, completeAt: 1},
  /* tweaker-snatch: Tweaker Trouble -- the Tweakers take Tipsey off the street in their van; Gideon follows his SOS and gets him back (after minding-the-shop). No reward of its own */
  'tweaker-snatch': {bestMax: 1, completeAt: 1},
  /* volcano-day: Volcano Day -- Tide Pool Elementary's science fair: baking soda from Seabreeze Grocer for Mia's volcano (game/index.html VD). Mia's drawing, a key item rebuilt from the record */
  'volcano-day': {bestMax: 1, completeAt: 1},
  /* svl-run1: Silverline run 1, First Bump -- a party box from Sandpiper Bakery to Sandcastle Toys past Silverline's robot (game/index.html SVR). Tips once; The Flats Charging 4 up for lease */
  'svl-run1': {bestMax: 1, completeAt: 1},
  /* svl-run2..5: Two on One, Ambush, Rush Hour, The Gauntlet (game/index.html SVR_RUNS). Tips once each */
  'svl-run2': {bestMax: 1, completeAt: 1},
  'svl-run3': {bestMax: 1, completeAt: 1},
  'svl-run4': {bestMax: 1, completeAt: 1},
  'svl-run5': {bestMax: 1, completeAt: 1},
  /* sterling-joins: Sterling asked onto the Street Crew after Special Delivery (game/index.html STJ); his tips are robot TS_CREW.max + 1's (dbClaimCrewTip) */
  'sterling-joins': {bestMax: 1, completeAt: 1},
}

/** missionId -> best count recorded for this player. */
export type TsMissionState = Record<string, number>

export function tsMissionComplete(
  missions: TsMissionState,
  missionId: string,
): boolean {
  const def = TS_MISSIONS[missionId]
  if (!def) return false
  return (missions[missionId] ?? 0) >= def.completeAt
}

/** Ported verbatim from tpLongestStreak in game/index.html -- longest
 *  run of consecutive calendar days (UTC) this player has a history
 *  entry for. */
function tsLongestStreak(history: readonly TsHistoryEntry[]): number {
  if (!history.length) return 0
  const days = [...new Set(history.map(h => h.dateStr))].sort()
  let best = 1
  let run = 1
  for (let i = 1; i < days.length; i++) {
    const prev = new Date(`${days[i - 1]}T00:00:00Z`).getTime()
    const cur = new Date(`${days[i]}T00:00:00Z`).getTime()
    if (cur - prev === 86_400_000) {
      run++
      best = Math.max(best, run)
    } else {
      run = 1
    }
  }
  return best
}

/** Only the trophies whose eligibility is fully derivable from
 *  dbGetHistory's own data (history + allTimeTotal) belong here.
 *  hydrant-hop and slalom-master WERE excluded here for want of a
 *  server-side mission record; CompleteMission and dbRecordMission now
 *  provide one, so they are listed below with the honest caveat that
 *  their evidence is weaker than the other two's. dbClaimTrophyReward
 *  still rejects any trophyId absent from this table -- stunt-jump
 *  stays out, since its challenge does not exist to complete.
 *  first-run, regular,
 *  bigtip, and speedrun are also absent -- not because they're
 *  unverifiable, but because they have no reward (reward: null in
 *  TP_TROPHIES), so there's nothing for this endpoint to grant. */
export const TS_CLAIMABLE_TROPHIES: Record<
  string,
  {
    rewardSkinId: string
    /** further skins the same claim grants (a race's rival's own ride) */
    alsoSkinIds?: string[]
    check: (
      history: readonly TsHistoryEntry[],
      allTimeTotal: number,
      missions: TsMissionState,
    ) => boolean
  }
> = {
  streak5: {rewardSkinId: 'palm-camo', check: history => tsLongestStreak(history) >= 5},
  highroller: {rewardSkinId: 'gold-rush', check: (_history, allTimeTotal) => allTimeTotal >= 500},
  /* Now claimable: the mission record these two read didn't exist when
     the note below was written. They are NOT verified the way streak5
     and highroller are -- those re-derive from server-owned score
     history, while these rest on a client-reported completion. What the
     record buys is that the claim is checked against something durable
     and server-side rather than against nothing at all. */
  'hydrant-hop': {
    rewardSkinId: 'fire-chief',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'jump-hydrant'),
  },
  'slalom-master': {
    rewardSkinId: 'cone-dodger',
    alsoSkinIds: ['sprocket'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'cone-slalom'),
  },
  /* the Foothill Scramble's trophy (Trail Boss), the same way */
  'trail-boss': {
    rewardSkinId: 'trailblazer',
    alsoSkinIds: ['atlas'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'foothill-scramble'),
  },
  /* the Boardwalk Dash's trophy (Pier Pressure), the same way */
  'pier-pressure': {
    rewardSkinId: 'surf-racer',
    alsoSkinIds: ['dash'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'boardwalk-dash'),
  },
  /* the Harbor Quay Sprint's trophy (Quay to Win), the same way */
  'quay-to-win': {
    rewardSkinId: 'quay-runner',
    alsoSkinIds: ['barnacle'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'quay-sprint'),
  },
  /* the Runway Drag's trophy (Green Light), the same way */
  'green-light': {
    rewardSkinId: 'quarter-mile',
    alsoSkinIds: ['torque'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'runway-drag'),
  },
  /* the Dune Scramble's trophy (Dune Topper), the same way */
  'dune-topper': {
    rewardSkinId: 'dune-hopper',
    alsoSkinIds: ['sandy'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'dune-scramble'),
  },
  /* the Flats Street Circuit's trophy (Night Lap), the same way */
  'night-lap': {
    rewardSkinId: 'after-dark',
    alsoSkinIds: ['neon'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'street-circuit'),
  },
  /* the Delivery Duel's trophy (First to the Door), the same way */
  'first-to-the-door': {
    rewardSkinId: 'same-day',
    alsoSkinIds: ['express'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'delivery-duel'),
  },
  /* Picnic Park's trophy, the same way */
  'picnic-park': {
    rewardSkinId: 'pit-lane',
    alsoSkinIds: ['axle'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'picnic-park'),
  },
  /* the Kart Track Race's trophy: out of the game (2026-12-29), its row kept for the saves that hold it */
  'pole-position': {
    rewardSkinId: 'pit-lane',
    alsoSkinIds: ['axle'],
    check: (_h, _t, missions) => tsMissionComplete(missions, 'kart-race'),
  },
  /* the Stunt Jump Challenge's trophy (Stunt Jump Master), the same way (the Daredevil skin) */
  'stunt-jump': {
    rewardSkinId: 'daredevil',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'stunt-jump'),
  },
  /* the heart run's trophy (Lifeline), on the same client-reported
     completion as the two above */
  'heart-hero': {
    rewardSkinId: 'medic',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'heart-run'),
  },
  /* Luna's uniform's trophy (One of Us), the same way */
  'luna-favour': {
    rewardSkinId: 'goth',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'goth-uniform'),
  },
  /* Catch of the Day's trophy, the same way (the Fishmonger skin) */
  'catch-of-the-day': {
    rewardSkinId: 'fishmonger',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'catch-of-the-day'),
  },
  /* Adoption Day's trophy, the same way (the Paw Print skin) */
  'adoption-day': {
    rewardSkinId: 'pawprint',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'adoption-day'),
  },
  /* The Getaway's trophy (Wheels Up), the same way */
  'wheels-up': {
    rewardSkinId: 'just-married',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'the-getaway'),
  },
  /* Special Delivery's trophy (The Flats' Own), the same way (the Sterling skin) */
  'flats-own': {
    rewardSkinId: 'sterling',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'special-delivery'),
  },
  /* Number 4 Builds a Winner's trophy (Pit Crew), the same way */
  'pit-crew': {
    rewardSkinId: 'racing-stripe',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'kart-winner'),
  },
  /* Sunset Session's trophy, the same way (the Board Shorts skin) */
  'sunset-session': {
    rewardSkinId: 'board-shorts',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'sunset-session'),
  },
  /* Open House's trophy, the same way (the Engine Red skin) */
  'open-house': {
    rewardSkinId: 'engine-red',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'open-house'),
  },
  /* Letters on the Hill's trophy, the same way (the Costa Palma skin) */
  'letters-on-hill': {
    rewardSkinId: 'costa-palma',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'letters-on-hill'),
  },
  /* Night Watch's three trophies, the same way (the Police, Sheriff and Security skins: the patrol robot's own) */
  'night-watch': {
    rewardSkinId: 'police',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'night-watch'),
  },
  'night-watch-sheriff': {
    rewardSkinId: 'sheriff',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'night-watch'),
  },
  'night-watch-security': {
    rewardSkinId: 'security',
    check: (_h, _t, missions) => tsMissionComplete(missions, 'night-watch'),
  },
}

/** GOODWILL (game/index.html GOODWILL): trophies earned by the owners
 *  he has taken things home to -- the lost things the server paid
 *  (profile 'lostReturned', counted by dbClaimLostReturn) and the dogs it
 *  paid ('dogsRescued'). Each return makes one friend in the game, so
 *  the two together are at least the friends it shows. Claimed through
 *  the same endpoint as TS_CLAIMABLE_TROPHIES (dbClaimTrophyReward).
 *  Keep need in step with GOODWILL.skinAt. */
export const TS_GOODWILL_TROPHIES: Record<
  string,
  {rewardSkinId: string; need: number}
> = {
  'good-neighbour': {rewardSkinId: 'neighbourly', need: 6},
}

/** HIGH TIDE'S GAME CARD (game/index.html TIX): the credits Marisol puts on
 *  it once (grant, once per user, ever, after 'arcade-card' is recorded),
 *  and the top-up PLAY sells when it is empty -- the price and the count
 *  are the server's, never the client's. Keep in step with TIX_CREDITS
 *  and TIX_TOPUP in game/index.html. */
export const TS_ARCADE = {grantCredits: 30, topupCredits: 10, topupCents: 500}

/** The police's fines, by what the ticket is for. Keep in step with
 *  POLICE_CALL.cost.fineCents in game/index.html. */
export const TS_TICKET_FINES: Readonly<Record<string, number>> = {
  car: 500,
  rider: 500,
  pile: 1000,
}

/** THE STREET CREW (game/index.html CREW, Season One): one price for every
 *  crew robot, tips only, and the most he can run; what one delivery by a
 *  crew robot can pay (tipMaxCents) and the most one robot can pay in a UTC
 *  hour (hourCapCents: so-crew2, dbClaimCrewTip). Keep in step with
 *  CREW.priceCents, CREW.max, CREW.tipMax and CREW.hourCap in game/index.html. */
export const TS_CREW = {
  priceCents: 4000,
  max: 12,
  tipMaxCents: 120,
  hourCapCents: 900,
}

/** THE CHARGING STATIONS FOR SALE (game/index.html CHARGE_FOR_SALE,
 *  Season One: so-charging): the depots he can buy with tips, one price
 *  each. He starts owning The Flats Charging 1 alone (CHARGE_OWNED_START),
 *  which is never sold. Keep in step with CHARGE_FOR_SALE. */
export const TS_STATIONS = {
  priceCents: 8000,
  forSale: ['The Flats Charging 2', 'The Flats Charging 3', 'The Flats Charging 4', 'The Flats Charging 5', 'The Flats Charging 6', 'The Flats Charging 7'] as readonly string[],
  /** EVERY DEPOT IN THE CITY (2026-12-22): past The Flats the street plan
   *  sites each hood's own ("<hood> Charging <n>", game/index.html
   *  depotPlanLots), all for lease, each only in a hood the player has open
   *  (tsHoodOpen). The client knows how many a hood has; the server sells
   *  any number up to this, a name with no depot never being offered. */
  perHoodMax: 12,
}
/** A station saved under its hood's old name (Boardwalk, now Sugar Hill), by
 *  the name it has now -- the client's stationNameNow. */
export function tsStationNow(name: string): string {
  return name.replace(/^Boardwalk Charging /, 'Sugar Hill Charging ')
}
/** The hood a station stands in (HOODS index), or null: not a station. */
export function tsStationHood(name: string): number | null {
  if (TS_STATIONS.forSale.includes(name)) return 0
  const m = /^(.+) Charging (\d+)$/.exec(name)
  if (!m) return null
  const n = Number.parseInt(m[2] ?? '', 10)
  if (!(n >= 1 && n <= TS_STATIONS.perHoodMax)) return null
  for (const [i, h] of Object.entries(TS_HOODS)) if (h.name === m[1]) return Number(i)
  return null
}

/** Server-side mirror of HOOD_TIERS / HOOD_TIER_OF in game/index.html
 *  (search "THE HOOD STORE"). Same doctrine as TS_SKINS: price AND the
 *  unlock requirement are never taken from the client. Hybrid unlock
 *  (Sir, 2026-09-16): a hood is buyable once the player's lifetime
 *  delivery count reaches its tier's `deliveries`, and owned once paid
 *  for from the wallet. Index = HOODS index. Hood 0 (The Flats) is the
 *  starting hood -- owned by everyone, never sold, never stored.
 *  Must change in the same commit as the client table.
 *
 *  minSuccess (Sir, 2026-10-06): a tier also needs the player's lifetime
 *  success -- orders delivered against orders lost to a tip-over -- at or
 *  above this percent (see tsSuccessPct). */
export type TsHoodDef = {name: string; tier: number; deliveries: number; minSuccess: number; priceCents: number}
const TS_HOOD_TIERS: Record<number, {deliveries: number; minSuccess: number; priceCents: number}> = {
  1: {deliveries: 10, minSuccess: 60, priceCents: 5000},
  2: {deliveries: 30, minSuccess: 70, priceCents: 15000},
  3: {deliveries: 60, minSuccess: 80, priceCents: 40000},
  4: {deliveries: 100, minSuccess: 85, priceCents: 90000},
}
/** Lifetime success, a whole percent rounded DOWN so a tier's bar is
 *  never met by rounding: delivered / (delivered + lost). No runs yet is
 *  100. Mirrors tpSuccessPct in game/index.html. */
export function tsSuccessPct(delivered: number, lost: number): number {
  const runs = delivered + lost
  return runs > 0 ? Math.floor((100 * delivered) / runs) : 100
}
const hood = (name: string, tier: number): TsHoodDef => {
  const t = TS_HOOD_TIERS[tier]
  if (!t) throw new Error(`TS_HOODS: no tier ${tier}`)
  return {name, tier, ...t}
}
/** HOOD SLICES (Sir, 2026-12-16: "let's remove hoods from store"): past The
 *  Flats the city opens a slice at a time, each by its follow-up mission
 *  (game/index.html SLICES). Mission id -> the hood its slice is in. A hood
 *  with any of these missions completed counts as open for that hood's
 *  world tips and lost items (tsHoodOpen in db.ts). Hoods are no longer
 *  sold: TS_HOODS stays for the ones bought before, and for the names. */
export const TS_SLICE_HOOD_OF: Record<string, number> = {
  'pier-fry': 1, 'prize-counter': 1, 'pro-am': 1, 'pier-light': 1,
  'saltbox-soundings': 1, 'tide-pool-rescue': 1, 'carousel-lights': 1, 'honeymoon-suite': 1,
  'campus-radio': 4, 'teaching-hospital': 4, 'dorm-drill': 4, 'vet-school': 4,
  'campus-grand-prix': 4, 'the-fence': 4,
  'caldwells-yard': 5,
}
export const TS_HOODS: Record<number, TsHoodDef> = {
  1: hood('Sugar Hill', 1), // was Boardwalk (tsStationNow)
  2: hood('Old Town', 1),
  3: hood('Scooter Row', 2),
  4: hood('University', 3),
  5: hood('Warehouse Dist.', 3),
  6: hood('Sunset Terrace', 3),
  7: hood('The Bluffs', 4),
  8: hood('Meridian Hts.', 4),
  9: hood('Market Dist.', 2),
  10: hood('Little Harbor', 2),
  11: hood('Palm Gardens', 1),
}

/** HARBOUR TOWING (game/index.html TOW; the Boat Race's first win, mission
 *  'boat-race'): the fleet's tows, capped a UTC day. Keep in step with
 *  TOW.dayCents in game/index.html. */
export const TS_TOW = {
  centsDay: 10000,
}
