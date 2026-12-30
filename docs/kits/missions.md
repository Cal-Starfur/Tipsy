# Kit 10: Missions (contract v1)

**What this covers:** the story missions (the heart run, the Cake Run, Gus's anniversary, Luna's uniform, High Tide's door, Fourth Place) and anything that becomes one: who asks, where it starts, when it is offered, what is carried, how it ends, and what it gives.

**Evidence:** the mission audit (`docs/state/mission_audit.md`, 2026-10-30): 7 missions, 11 cross-mission faults (X1-X11), the rules R1-R16 Sir approved the same day ("fix them to the rules"; R7: "i think we need the beacons ... keeps it consistent with the pick ups in the game").

**Status codes:** **K** the kit enforces it. **C** each mission has to remember it (a kit flaw).

## The shared pieces (all in `game/index.html`, "THE MISSIONS KIT", beside the meet kit)

| Piece | What it does |
|---|---|
| `MISSIONS` | The registry (R9). One record per story: `name`, `giver`, `window`, `needs`, `places`, `steps`, `reward` (`cents` + `payId`, `trophy`, `skin`, `wear`, `item`, `credits`), and four functions: `busy()`, `item()` (what is carried now and its tip rule), `next()` (the next step, in words), `start(scene)` (where it begins). The mission board (`tpRenderMissions`, "Stories") reads it through `missionState(id)`. |
| `missionBusy(except)` | One story at a time (R3). Every start asks it; the lost dogs' spawn and the shelter pickup wait while it is true. |
| `MISSION_WINDOWS`, `missionWindowOpen(id)`, `missionWindowSay` | The real clock (R4), `NIGHT_CLOCK.time` when set: `any`, `day` 7-17, `evening` 17-20 ("comes at dusk"), `night` 19-5 ("after dark"), `shops` 9-16 ("in shop hours": a story whose places are shops that shut at 6), `dusk` 18:30-19:30 ("comes at dusk": the sky's own fade, `NIGHT_CLOCK.from` +- `fade/2`; Sunset Salute, the Surf School next; started, the sky is held at its level by `NIGHT_HOLD` and eased back at the end). Offered only in its window; a started story keeps its time. `missionDayPart()` / `missionMeal()` for lines that name the time. |
| `missionComplete(id)` | What it gives is the server's (R10): `tpCompleteMission(id, 1)` (local, and on Devvit `api/tipsy/mission/complete`, the id in `TS_MISSIONS`), the money once through the server (`missionPay` → `api/tipsy/gift/tip` by `payId`; db.ts `ONCE_TIP_CENTS`), the trophy's claim (`TS_CLAIMABLE_TROPHIES` grants the skin) and the skin worn when `reward.wear`. Prints the console seed line. |
| `missionTipOver(scene)` | A tip-over with a mission's item aboard (R5): `spill` runs the item's `drop` (the heart, the cake), `crewReturns` is handed back by the crew as they lift him ("Dropped this, buddy."), `keep` stays. Called by `owDispatchTipFail`; a crew pass keeps everything. |
| `missionSay` | The one speech card (`hospSayCard`): orange answer, no loop, a grey second answer (R8, R15). |
| `meetAhead` | **The rule** (CLAUDE.md, People who talk to Tipsey): in front of him the way he already faces, clear and seen, never past him, never on someone with him. `meetWalk`, `fmMeetWalk`, `cakeMeet`, `meetSpot` all ask it first. |
| `meetSpot` | The fallback when nothing in front of him is clear (R14): both arcs barred, least turn for him, short walk, clear (`owSpotClear`), not hidden by what is drawn (`meetCoverAt`: the x-ray's building heights on the street; the gallery and the front row's shopfronts in the mall), the street's poles and palms a mild cost. `cakeMeet` is its meeting. |
| `meetApproach` + `meetStand` | Someone already standing (a crew, a judge): where he stops so both faces show, and the meeting with no walk (eased turns both ways). |
| `meetWalk` / `meetTick` / `hospWalkAt` | Over to him at a jog (`MEET_JOG`), back at `PEOPLE_WALK_V`, eased ends, eased turn on arrival **and on leaving** (the 158° snap is gone). |
| `walkPathAt(P, now)` | The one path walker: polylines (escalators ridden: `ride`), one pace, rounded corners, eased turns at the start (`th0`), the end (`faceTh`) and on the way back (`leave`). TIX, Fourth Place, Luna's walks and the ER doctor use it. |
| `gothDrive` / `gothAutoTick` | The autopilot. Never sets his position: stuck, it steps round (twice, each side), then hands the beat on where he is. |
| `storyFocus` / `dogFocus` / `tipseyFocus` / `orderAboard` / `deliveryHidden` / `storiesHidden` / `dogsLocked` / `deliveryRefused` / `focusTick` | Focus (R17): one thing at a time, only deliveries stack. A story under way hides the deliveries (`tpPickupOffers` and `getMissionMats` empty, no search rows, the card the story's, a pickup GPS leg dropped; `tpRouteToPickup`, `tpPickupHere` refuse: "Finish <story> first."), every other story and the challenges (`storiesHidden`: each story's start bay, beacon and offer, the board's rows, the challenges' mats, map pins and search rows), and no dog can be taken on (`dogsLocked`). An order aboard, or a dog being taken home, hides the stories and challenges only: orders still stack, and one dog can be rescued with orders aboard. It ends quietly: everything back as it was, no toast. |
| `drawPickupBayCached` | A mission's bay through the building cache (R16); its ring and beacon live. |
| `SHOP_STEP` / `shopStepGo` | A story's step INSIDE a shop (R22): the GPS to its door (no flag there), the mat on its drop (or `SHOP_STEP_AT`), its own person over with the item (`STORY_HOLDS`), the card, back again; `SHOP_STEP.offers` for a story offered inside (the Cake Run). |

## The contract (what a mission must do)

| ID | Rule | Status | Check |
|---|---|---|---|
| R1 | Never delete a person: abort, tip, reset and finish walk people off (`leave`); extras exist before and after (Luna's crew). | C | appear/vanish census; a tip mid-meeting |
| R2 | Every beat starts on a drawn, armed bay or mat, re-armed only once he has left it. | C (copied per mission) | headless: stop on it |
| R3 | `missionBusy(id)` before every start. | K (registry) / C (the call) | start two at once: the second waits |
| R4 | A window from `MISSION_WINDOWS`; its places open then (TP_PLACE_COPY hours); time words from the clock. | K / C | `NIGHT_CLOCK.time = 12` and `= 18` |
| R5 | `item()` names the carried thing and its `tip`. | K | tip at each carried step |
| R6 | One item per step, shown in the giver's hand. | C | eye |
| R7 | A beacon over where it sends him, as a pickup's; the GPS into the place. | C | eye |
| R8 | Ask (Accept / Not now), thanks face to face, one completion card (`storyEndCard`, `#heartWin`: the cream sheet), its item popping in over it the first time (every mission gives one, never a cup: `docs/kits/trophies.md`; `KEEPSAKES`: mission -> item; a race, challenge or count gives its own by its trophy, `AWARDS`; no trophy is a cup; a `KEY_ITEMS` row and a `SHOP_ICONS` icon; `missionComplete` leaves it due, the card pops it; the shelf draws the same icon, `stashIcon`). | C | eye |
| R9 | A `MISSIONS` record. | K | the board |
| R10 | `missionComplete(id)`; the id in `TS_MISSIONS`; money, skins, trophies, key items, lists and credits on the server. | K | Devvit: reload with cleared storage |
| R11 | The giver is the place's own person, out of a door that opens. | C | eye; `householdOf` |
| R12 | No fade, cut, zoom snap or teleport; the autopilot never sets his place. | K (autopilot) / C | frame-to-frame jump < 40 |
| R13 | What it leaves behind holds till out of sight (`hospCrashUp`, `FOURTH.hold`). | C | tip beside the crash |
| R14 | Every speaker through the meet kit; every walk through `hospWalkAt` / `walkPathAt`. Nobody walks through anything: `meetWalk` finds its way round what stands there (`streetWay`); a walk with its own points goes through `streetWalkPts`. | K | pace ≤ 0.075 (over to him ≤ 0.16), turn ≤ π per 450 ms |
| R15 | Orange answers, no emoji, no loop. | K (CSS) | eye |
| R16 | Still props cached; ring, lights, people live. | C | building cache `live` steady |
| R17 | Focus: one thing at a time; only deliveries stack. A story hides deliveries, other stories, challenges and dog rescues; an order aboard or a dog under way hides stories and challenges; deliveries and one dog mix. Back quietly. | K (`deliveryHidden`, `storiesHidden`, `dogsLocked`) | heart run: no rugs, pins, pickup GPS, other stories' bays or board rows, challenge pins; a lost dog stays put. Order aboard: no story shows, a dog can be rescued. After: all back, no toast |
| R18 | **Built from what exists** (Sir, 2026-11-01): the mission's vehicles are the fleet's and the vehicle art's (`gameCar` kinds), its people the kits' looks and uniforms, its props the kits'; new art only for what doesn't exist. | C | grep before drawing |
| R19 | **Its workers face their work** (Sir, 2026-11-01, KTDE): a giver or clerk at a desk, console or counter stands on its working side facing it (walk-in kit W19); the meeting then turns them to Tipsey. | C | still, zoomed, shell faded |
| R20 | **Its suppliers are near** (the Kart Works re-route, 14 min to 6.5): measure the GPS legs; target 5 min total, swap to a nearer shop of the same kind when one is far. | C | GPS route lengths in the report |
| R21 | **Mission talk is short** (Sir, 2026-11-12, the Lighthouse Run: "the long winded chattyness didnt feel right for pacing"): a line or two a bubble, one beat each; no backstory, mechanics or recap; the staging tells the rest (she fetches it, walks off with it, goes inside). Cut dialogue first when a mission drags. Nor does a line ever give away what is coming (Sir, 2026-12-25: Isla had warned him of Vernon at the hall): no one names or hints at a surprise before it happens. | C | eye: every card of every mission **The idea is Tipsey's** (Sir, 2026-12-25: "This idea should come from tipsey not from the person if at all"): a person says only what is wrong, never what he could do about it, what he owns that would fix it, or what will become of it. Captain Brennan: "The prize helmet never came."; Tipsey's answer button: "They can have mine!". It is his answer, or his idea over his head (Fourth Place), or it goes unsaid and the route shows it. Trophy and skin text the same: what to go and do, never how it ends. **Who Tipsey is** (Sir, 2026-12-25: "really friendly and nice and somewhat naive"): his answers and ideas are warm, eager and kind; he takes people at their word, never sees trouble coming, is never sarcastic, tough or suspicious, and helps because someone needs it, not for the reward |
| R22 | **A shop step happens inside, face to face** (Sir, 2026-12-16: "have this personal exchange for all story missions it helps build the relationships with the shop owners"; the Volcano Day grocer is the exemplar): a story's pickup, handover or ask at a shop with a walk-in is never a bay on its pavement or a clerk out of its door. The GPS to its door, never a flag at a door (Sir, 2026-12-23: a step that happens inside has its flag inside only; a mission's start icon may float over the shop it is offered in); he drives in; the mat on its delivery drop (`shopDropSpot`); the shop's own person (its keeper, or the one the story names: `by`) comes over from where they are with the item in their hands, face to face (`meetTick`); one short, warm line from them, his answer the button; they walk back and the GPS moves on. All of it is `SHOP_STEP` (`shopStepGo(scene, { shop, by, has, say, btn, no, done, live, nav, navClear, here })`; an offer that starts inside, as the Cake Run's: `SHOP_STEP.offers`). The mat is `shopStepSpot`'s: the delivery drop if it serves, else the nearest open floor that does by the drop's rules (its clear zone, off the door's lane, away from the till) -- it serves when the mat is SEEN from the camera (no fixture in front as tall as it stands: Tidewater & Co.'s mannequins) and there is a clear, seen spot for the keeper beside it ACROSS THE SCREEN (never over him: the Veterans Hall); an ask's mat (`offer`) is its own, apart from the drop. While it has the room, or an ask is on there, the room's knock-out rule stands down and the room stays open; its ground -- the mat and the keeper's spot -- is kept (`shopStepZone`): no one else stops on it or walks across it, and one standing there moves on. A shop with no clear drop (Palmline Nursery) is the one exception till its floor is cleared. | K (`SHOP_STEP`) / C (the call) | headless: the meeting inside, both turned to each other |

## What each mission gives, and where it is kept

| Mission (`MISSIONS` id) | Window | Gives | Server (Devvit) |
|---|---|---|---|
| The Heart Run (`heart-run`) | any | Lifeline trophy, Medic skin, $100 once | `TS_MISSIONS`, `heart-hero`, gift/tip `heart` |
| The Cake Run (`cake-run`) | evening | Gala Pass (key item), the bakery's orders | `TS_MISSIONS`; the pass rebuilt from it (`galaPassMigrate`) |
| Gus's Anniversary (`mall-password`) | evening | the mall's front doors | `TS_MISSIONS` |
| Luna's Uniform (`goth-uniform`) | any, after `mall-password` | One of Us trophy, Goth skin (worn), $100 once | `TS_MISSIONS`, `luna-favour` → `goth` (`TS_SKINS`), gift/tip `luna` |
| High Tide's Door (`arcade-card`) | any | the game card, 30 credits | `TS_MISSIONS`; credits and top-ups `api/tipsy/arcade` (db.ts `dbArcade`, `TS_ARCADE`) |
| Fourth Place (`fourth-place`) | any | the First Delivery trophy given away | `TS_MISSIONS` |
| Number 4 Builds a Winner (`kart-winner`, after `fourth-place`) | shops | number 4's race bib (key item `bib4`), the Pit Crew trophy, the Racing Stripe skin (worn) | `TS_MISSIONS`, `pit-crew` in `TS_CLAIMABLE_TROPHIES` → `racing-stripe` in `TS_SKINS`; the bib rebuilt from the record (`kwBibMigrate`) |
| The Lighthouse Run (`lighthouse-run`) | any | $50 once, Ines's brass key (key item), the delivery drone (fleet unlock) | `TS_MISSIONS`, gift/tip `lighthouse`; the key rebuilt from the record (`lhKeyMigrate`) |
| Catch of the Day (`catch-of-the-day`) | any | $50 once, the Catch of the Day trophy, the Fishmonger skin (worn), the market's delivery pod lent for the run | `TS_MISSIONS`, `catch-of-the-day` -> `fishmonger` (`TS_SKINS`), gift/tip `fishmkt` |
| Adoption Day (`adoption-day`) | shops (9-16), after 5 dogs sheltered (`lock`) | the Adoption Day trophy, the Paw Print skin (worn), the Dog Rescuer's gold tag (key item; the Dog Rescuer trophy shows gold), the humanoid lent for the run only (kept by Minding the Shop) | `TS_MISSIONS`, `adoption-day` -> `pawprint` (`TS_SKINS`); the tag rebuilt from the record (`adTagMigrate`) |
| Volcano Day (`volcano-day`) | shops (9-16) | Mia's volcano drawing (key item `vddrawing`): no trophy, skin or cash | `TS_MISSIONS` only; the drawing rebuilt from the record (`vdDrawingMigrate`) |
| Minding the Shop (`minding-the-shop`) | day | Gideon himself, playable (the humanoid's fleet unlock, `FLEET.humanoid.unlock`; lent for the run): no trophy, skin or cash | `TS_MISSIONS` only |
| Tweaker Trouble (`tweaker-snatch`, after `minding-the-shop`) | any: not offered, it happens -- a beat-up van lurks in each district (as William's frontage); Tipsey himself within 650 of one and its gang pop out to grab him (15 s before a van he outran sees him again; 3 min after a rescue) | The Tweaker skins for Tipsey and Gideon -- owed, not designed yet (`reward.skinsLater`); the garage's pick put back as it was | `TS_MISSIONS` only (the skins to come) |
| Sunset Session (`sunset-session`) | dusk | $50 once, the Sunset Session trophy, the Board Shorts skin (worn); the fleet's cargo bot lent for the run | `TS_MISSIONS`, `sunset-session` -> `board-shorts` (`TS_CLAIMABLE_TROPHIES`, `TS_SKINS`), gift/tip `surfschool` (db.ts `SURF_TIP_ID`) |
| The Getaway (`the-getaway`) | day, after `cake-run` | $50 once, Wheels Up trophy, Just Married skin (tin cans), the robotaxi (fleet unlock) | `TS_MISSIONS`, gift/tip `getaway`, `wheels-up` -> `just-married` (`TS_CLAIMABLE_TROPHIES`, `TS_SKINS`); the pass is never rebuilt once spent (`galaPassMigrate` asks `tpCollect.used` and the record) |
| Night Watch (`night-watch`) | night (19-6, "after dark") | $40 once, the post's spare gate fob (key item `vistafob`, meant to open Sierra Vista's side gate for later errands), the security patrol robot (fleet unlock) | `TS_MISSIONS`, gift/tip `nightwatch` (db.ts `NIGHTWATCH_TIP_ID`); the fob rebuilt from the record (`nwFobMigrate`); the shift itself is the security shift kit (`docs/kits/security-shift.md`) |
| Sunset Salute (`sunset-salute`) | dusk | Walt's lucky coin (key item `coin`), the autonomous shuttle (fleet unlock) | `TS_MISSIONS`; the coin rebuilt from the record (`ssCoinMigrate`) |
| Request Line (`request-line`) | any | $40 once, KTDE's sticker (key item `ktdesticker`); a 3:00 song clock in the timer pill | `TS_MISSIONS`, gift/tip `requestline` (db.ts `REQUEST_TIP_ID`); the sticker rebuilt from the record (`rlStickerMigrate`) |
| First Bump (`svl-run1`, Silverline run 1: its own kind, in Silverline silver #b8c2cc -- the chrome badge `svlbadge` on Sandpiper Bakery's ask mat, a silver map pin; out from svlStage 1) | shops (9-16) | $20 once in tips, The Flats Charging 4 up for lease (`SVL_LOT_RUN`); no trophy. Hugh hands a party box for Sandcastle Toys and a smoke puff; one of Silverline's robots shadows him (SILVERLINE HUNTS, `h.run`: never gives up, `svrCatchUp`); a marble bag and a taser bumper on the way; a tip-over without a crew pass fails it (Try again) | `TS_MISSIONS`, gift/tip `svlrun1` (db.ts `SVLRUN1_TIP_ID`) |
| Two on One (`svl-run2`, silver, after First Bump and Minding the Shop: svlStage 2) | shops (9-16) | $25 once, The Flats Charging 5 up for lease; no trophy. Gideon's two parcels from Brew & Bolt (Dune Home & Garden, Surfside Diner); two of Silverline's robots, one up each side of him (`box`, `h.flank`); he hands him marbles | `TS_MISSIONS`, gift/tip `svlrun2` (db.ts `SVLRUN_TIPS`) |
| Ambush (`svl-run3`, silver, after Two on One and the Tweaker Snatch: svlStage 3) | shops (9-16) | $30 once, opens the showdown for The Flats Charging 6 (`SVL_SHOW_RUN`); no trophy. Marisol comes out of the mall (`svrMallBay`) with a broken arcade screen for Breakwater Hardware; they wait round corners ahead of him and burst out (`svrTrap`); a taser bumper from her | `TS_MISSIONS`, `svlrun3` |
| Rush Hour (`svl-run4`, silver, after Ambush) | shops (9-16) | $40 once, opens the showdown for The Flats Charging 7; no trophy. Three orders from the mall (Lagoon Coffee Roasters, Pelican Pets, Saltwater Brewing) in 4:30 (`clockMs`, the #lhTimer pill), their whole crew out, two on him at once; late fails it | `TS_MISSIONS`, `svlrun4` |
| The Gauntlet (`svl-run5`, silver, after Rush Hour) | night (19-6) | $60 once, opens Special Delivery (its lock: this won and half the Flats' deliveries); no trophy. Margot outside the Seabreeze Ballroom, the gala's money to The Flats Fire Station; three on him at once, Sterling leading (`boss`: a crew humanoid, rights himself, his own lines `SVR_STERLING`) | `TS_MISSIONS`, `svlrun5` |
| Sterling joins (`sterling-joins`: not a mission, a scene after Special Delivery -- STJ) | any, out in the Flats on foot | Sterling on the Street Crew for good (`CREW_STERLING`, number `STERLING_N`, free, tips as they do); his skin comes with The Flats' Own | `TS_MISSIONS`; crew/tip robot `TS_CREW.max + 1`; `flats-own` -> skin `sterling` |
| Open House (`open-house`, once he has the Fire helmet keepsake: `lock`) | day (7-17) | $40 once, the Open House trophy, the Engine Red skin (worn); spends Tipsey's Fire helmet keepsake (key item `firehelmet`, on the shelf after his first cleared Hydrant Jump: `ohHelmetMigrate`) | `TS_MISSIONS`, `open-house` -> `engine-red` (`TS_CLAIMABLE_TROPHIES`, `TS_SKINS`), gift/tip `openhouse` (db.ts `OPENHOUSE_TIP_ID`); the helmet never rebuilt once spent (`tpCollect.used`, the record) |
| Letters on the Hill (`letters-on-hill`) | day (keeps its daylight once started; the last letter bolted on brings the dusk down, as Night Watch's last pirate jumps its clock to six; no way to fail it: Sir, 2026-12-29) | $50 once, the Letters on the Hill trophy, the Costa Palma skin (worn); the Fleet's heavy-lift drone lent for the run, called in by Tipsey and flown by the player from over the bay (its fleet unlock); the hillside letters all up and floodlit every night after (before: COSTA's S and PALMA's two A's off, the floods dark) | `TS_MISSIONS`, `letters-on-hill` -> `costa-palma` (`TS_CLAIMABLE_TROPHIES`, `TS_SKINS`), gift/tip `letters` (db.ts `LETTERS_TIP_ID`); the letters' state is the record (`cplDone`) |
| Campus Grand Prix (`campus-grand-prix`, after `kart-winner`) | shops (9-16) | opens University E. Number 4 asks by his bale at the derby; on campus his kart and the engineering club's are towed once round by Tipsey and the club's robot, Sigma (races kit: `gpPlan`, `rivalDrive`, `raceBump`; no skin or tips) | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| The Fence (`the-fence`, after `tweaker-snatch`) | day | opens University F. Gideon asks inside Brew & Bolt (R22, `SHOP_STEP.offers`); his stolen espresso machine is on a pawnbroker's table by campus; back to him inside with it (`crewReturns`) | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| The Caldwells' Yard (`caldwells-yard`, after `special-delivery`) | night (19-6) | opens Warehouse W: the season's last beat. Ray, at the Vista Ridge post, has the ledger's last address; the Caldwells are clearing the yard, have their say and are driven off | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| Honeymoon Suite (`honeymoon-suite`, after `the-getaway`) | day | opens Sugar Hill 8 (no cash). The Holloways' luggage towed on a bell cart from Sun Deck Motor Lodge to their hotel's van at Sun Deck Terrace | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| Dorm Drill (`dorm-drill`, after `open-house`) | day | opens University C (no cash). The fire crew's hose cart towed to the engine at the halls, then the drill: three flags and the burn barrel in 60 s (`DD.limitMs`, the timer pill); too slow, again from the engine | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| Vet School (`vet-school`, after `adoption-day`) | shops | opens University D (no cash). Waffles the corgi in the shelter's wagon to the campus pet clinic's van, her check-up, and home to Maeve | `TS_MISSIONS`, `TS_SLICE_HOOD_OF` |
| Lost dogs, the shelter (free roam) | any | $20 a dog (capped a day), the homed and sheltered lists | `api/tipsy/dog/rescue` `{key}`, `api/tipsy/dog/shelter` `{key}`; the profile's `dogsHomed`, `shelteredDogs` |

**Console seed lines** (the artifact boots with empty storage):
- `tpProfile.missionsCompleted.add('mall-password'); tpSaveProfile()` (the mall's doors; Luna's story on entering)
- `tpProfile.missionsCompleted.add('cake-run'); tpSaveProfile()` (the Gala Pass, rebuilt on the next frame; the bakery's orders)
- `tpProfile.missionsCompleted.add('goth-uniform'); tpSaveProfile()` (Luna at Onda)
- `tpProfile.missionsCompleted.add('arcade-card'); tpSaveProfile()` (the arcade card; credits: `localStorage.setItem('tipsyArcade', JSON.stringify({pass:true, credits:30}))`)
- `tpProfile.missionsCompleted.add('fourth-place'); tpSaveProfile()` (the derby gone)
- `tpProfile.missionsCompleted.add('heart-run'); tpSaveProfile()` (Lifeline; claim the Medic in the Trophy Case)
- `tpProfile.missionsCompleted.add('lighthouse-run'); tpSaveProfile()` (the breakwater light on, Ines's brass key, the drone kept)
- `tpProfile.missionsCompleted.add('catch-of-the-day'); tpSaveProfile()` (the Pelican Fish Market's bay gone; claim the Fishmonger in the Trophy Case)
- `tpProfile.dogsSheltered = 5; tpSaveProfile()` (Adoption Day offered at the animal shelter's bay, in shop hours: `NIGHT_CLOCK.time = 11`)
- `tpProfile.missionsCompleted.add('minding-the-shop'); tpSaveProfile()` (Brew & Bolt's mast straight and its order screen lit; the humanoid unlocked in the garage)
- `tpProfile.missionsCompleted.add('adoption-day'); tpSaveProfile()` (the banner hung at Paw Point, the Dog Rescuer's gold tag on the shelf, the Dog Rescuer trophy gold; claim the Paw Print in the Trophy Case)
- `tpProfile.missionsCompleted.add('cake-run'); tpSaveProfile(); galaPassMigrate(); NIGHT_CLOCK.time = 10` (The Getaway offered: daytime; stop on the bay east of Sun Deck Airfield's terminal doors)
- `tpProfile.missionsCompleted.add('the-getaway'); tpSaveProfile()` (done: Wheels Up to claim, the robotaxi at Sun Deck Motor Lodge)
- `tpProfile.missionsCompleted.add('fourth-place'); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Number 4 Builds a Winner offered: number 4 by his bale at the derby's course, 9 to 4)
- `tpProfile.missionsCompleted.add('kart-winner'); tpSaveProfile()` (done: number 4's bib in the stash, the Pit Crew trophy to claim, his red kart by his bale)
- `NIGHT_CLOCK.time = 22` (Night Watch offered: stop on the bay on the Vista Ridge Security Post's forecourt; Ray asks him to sit his shift; in at the door, onto the bay before the console: the shift)
- Playtest link: `game.html?test=night-watch` (or `#night-watch` on the artifact preview): 10 PM, the story open, him by the forecourt; nothing saved.
- `tpProfile.missionsCompleted.add('night-watch'); tpSaveProfile()` (done: the spare gate fob on the shelf, the patrol robot kept, the post's robot charged green)
- `NIGHT_CLOCK.time = 19` (real dusk, 18:30-19:30: Sunset Salute offered; stop on the bay by Walt's bench at the Veterans Memorial, the middle of Veterans Memorial Park, cell 5,5; outside the window Walt says "Come back at dusk, son.")
- `tpProfile.missionsCompleted.add('sunset-salute'); tpSaveProfile()` (done: Eddie Navarro's brass plate and the wreath on the wall, Walt's coin in the stash, the shuttle kept; Walt waves as Tipsey passes)
- `NIGHT_CLOCK.time = 19` (real dusk: Sunset Session offered; Mele walks up to the top of the surf school's walk off Sunset Shore's boardwalk, y 12000, and the bay on the boardwalk beside it (x -1960, y 11800) gets its beacon; at other hours the bay alone and "Sunset Session: comes at dusk.")
- `tpProfile.missionsCompleted.add('sunset-session'); tpSaveProfile()` (done: the bay gone; claim the Board Shorts in the Trophy Case)
- Request Line needs no seed: Ollie waits on the pavement east of Tidewater & Co.'s door (block 4,7's south front, about x 14830, y 24470), any time; stop on the bay by him
- `tpProfile.missionsCompleted.add('request-line'); tpSaveProfile()` (done: Ollie gone home, the KTDE sticker on the shelf)
- `tpProfile.missionsCompleted.add('request-line'); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Silverline in the Flats: First Bump, svl-run1, offered on the silver-badged mat inside Sandpiper Bakery; Hugh's party box to Sandcastle Toys with one of Silverline's robots on him)
- `svrSeed(2); NIGHT_CLOCK.time = 11` (Silverline run 2, Two on One, in Brew & Bolt; `svrSeed(3)` Ambush and `svrSeed(4)` Rush Hour, both on the mat outside Maritime Mall)
- `svrSeed(5); NIGHT_CLOCK.time = 21` (The Gauntlet: the mat outside the Seabreeze Ballroom)
- `tpProfile.missionsCompleted.add('special-delivery'); tpSaveProfile()` (Sterling walks up and asks to join once Tipsey stands on a Flats pavement for a few seconds; the Sterling skin's trophy is `flats-own`)
- `tpProfile.hjBest = 1; tpSaveProfile(); NIGHT_CLOCK.time = 11` (Open House offered: the Fire helmet on the depot's shelf; stop on the bay on The Flats Fire Station's pavement, x 5650, y 20420, and Captain Brennan comes out of its door; grab the helmet from the garage at The Flats Charging 4)
- `tpProfile.missionsCompleted.add('open-house'); tpSaveProfile()` (done: the helmet spent, the captain back at her timing post in the training yard; claim the Engine Red in the Trophy Case)
- `NIGHT_CLOCK.time = 15` (daytime: Letters on the Hill offered; Hollis Vance, the sign contractor, and Wren Ochoa, the rigger, on the letters' park's pavement east of Tide Pool Elementary, the hillside crew on the shelves (latched in only while unseen; the first semiflat drives in from off camera as he stops on the bay, Hollis and Wren in its cab: neither is on the street before it parks, then they get out by its pavement door, Hollis over to him, Wren to the trailer -- `cplCrewOut`) -- and the bay is on the park's pavement, x 28900, y -620; before it the second A of PALMA is off and the floods are dark)
- `tpProfile.missionsCompleted.add('letters-on-hill'); tpSaveProfile(); NIGHT_CLOCK.time = 22` (done: COSTA PALMA all up and floodlit; claim the Costa Palma skin in the Trophy Case)
- `tpProfile.missionsCompleted.add('minding-the-shop'); tpSaveProfile(); twkSummon()` (Tweaker Trouble now: the nearest van's gang pop out; stay put and they grab him, drive off and they give up)
- `NIGHT_CLOCK.time = 11` (Volcano Day offered: stop on the bay on Tide Pool Elementary's pavement east of its main gate, about x 23638, y -546; Bruce comes out through the gate; the baking soda is fetched INSIDE Seabreeze Grocer, on the mat on its open floor (its delivery drop), Samir bringing it round. Jump link `?go=school&vd=1`)
- `tpProfile.missionsCompleted.add('volcano-day'); tpSaveProfile()` (done: Mia's drawing on the shelf, the bay gone)
- `tpProfile.missionsCompleted.add('cake-run'); tpProfile.missionsCompleted.add('the-getaway'); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Honeymoon Suite offered: the bay on the pavement before Sun Deck Motor Lodge's office, the bell cart by it)
- `tpProfile.missionsCompleted.add('open-house'); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Dorm Drill offered: the bay outside The Flats Fire Station, x 5650, y 20420)
- `tpProfile.missionsCompleted.add('adoption-day'); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Vet School offered: the bay outside the Costa Palma Animal Shelter, x 8010, y 8830)
- `NIGHT_CLOCK.time = 18` (dusk: the Cake Run and Gus's favour are offered; the Cake Run's beacon is over Sandpiper Bakery's door and Hugh asks inside, on the mat on its floor), `NIGHT_CLOCK.time = null` (the real clock)
- `['fourth-place','kart-winner'].forEach(id => tpProfile.missionsCompleted.add(id)); tpSaveProfile(); NIGHT_CLOCK.time = 11` (Campus Grand Prix offered: number 4 by his kart at the derby's course; the line is in the University, about x 13850, y 42660)
- `['minding-the-shop','tweaker-snatch'].forEach(id => tpProfile.missionsCompleted.add(id)); tpSaveProfile(); NIGHT_CLOCK.time = 11` (The Fence offered: the mat inside Brew & Bolt; the pawn van in the University, about x 7950, y 52790)
- `['goth-uniform','night-watch','special-delivery'].forEach(id => tpProfile.missionsCompleted.add(id)); tpSaveProfile(); NIGHT_CLOCK.time = 22` (The Caldwells' Yard offered: Ray, on the Vista Ridge post's forecourt; the yard in the Warehouse District, about x 35250, y 32780)
- `['campus-grand-prix','the-fence','caldwells-yard'].forEach(id => tpProfile.missionsCompleted.add(id)); tpSaveProfile(); sliceSync()` (all three done: their slices open)
- A shop step straight away (R22, SHOP_STEP), each from its story's accept: `ANNIV.stage='flowers'; annivShopStep(scn(),'flowers')` (Gus's roses), `ADOPT.stage='press'; adShopStep(scn(),'press')` (Adoption Day's banner), `RL.stage='ask'; rlAccept()` (Request Line's record), `NIGHT_CLOCK.time = 19; SS.stage='ask'; ssAccept()` (Sunset Salute's brass plate at the Veterans Hall), `KW.stage='nursery'; kwGotWheels()` (Number 4's racing red), `VD.stage='ask'; vdAccept()` (Volcano Day's baking soda); then the GPS to the shop's door

## A cart behind him (the follow-ups' `cart`)
- A follow-up that is towed, not carried: `cart: { kind: 'bell' | 'hose' | 'wagon', spot, dog }` on its def; `fuCartHitch(id)` in `navStart`, `fuCartSide` for the side his meeting comes to, and `towed: true` on its item (so it is not drawn in his lid).
- A follow-up of more than one hand-over: `handOk` (in place of `fuFinish`), `stageTick` (its own stages), `bayNow` (their bays), `people` (others standing by).

## Checks (headless, `tools/review/harness.js`)
- Play each mission start to finish; `h.errs` is `[]`.
- A screenshot at every card: both faces show (the speaker in one of the two side arcs, nothing drawn over either).
- A photo of every walk (arrivals, leaves, Luna's escalator, the ER doctor).
- A tip-over at each carried step: `spill` fails it with the spill drawn, `crewReturns` says the line and keeps the step.
- Quit (leave the mall, drive off) and reload: nothing of a run in progress is kept; everything earned is.
- Devvit: `python3 tools/build_devvit.py`, `cd tipsey-delivery && npx tsc --build && npm run test:unit` (the 3 `server.test.ts` failures predate this kit: they need a live Redis).

**A locker handover** (Catch of the Day): the pod's upper locker k opens as the person stands at its seen side (`fmPodSide`: the flank toward the eye), what goes in or out changes at the door's widest (`fmLockerOpen`, `fmPodData` read by drawAvPod), and it shuts before they leave.
**A clock in the story's own words** (The Getaway): the heart run's way -- a start time (`GETAWAY.t0`, at the ask), a limit (`GW_RUN.limitMs`, the bride's six minutes), the time and par on the one card (`#heartWin`); the pill is the Lighthouse Run's `#lhTimer` (whoever's clock runs owns it: `gwClockOn`); extra time gifts add to it (`giftClockRunning`). A story that ends with a departure eases the camera toward it (`gwCamLook`: the follow's own ease toward a point, never a cut) while he stays where it is watched from.

**A mission lock of its own** (Adoption Day): a record's `lock()` returns the board's line while it is not offered ("After 5 dogs at the shelter (3 so far)"), or null; `missionState` reads it after `needs`.

**A walked escort** (Adoption Day): the humanoid lent (`FLEET_LOAN 'humanoid'`, Tipsey parked still and cached, the camera kept across the swap so it eases: no snap), the dog on a lead from his hand (`ppLeash`), LOST_DOG's rules for pace: over `AD_RUN.fastV` for `fastMs` and she slips it and bolts along the pavement; back with LOST_DOG's slow approach and hold. The loan ends beside Tipsey and the humanoid walks off past the view's edge.

**A mission that lends a fleet vehicle** (The Lighthouse Run): `FLEET_LOAN` names the kind (`fleetCur` reads it first; never saved), Tipsey parks still on a visitor bay (cached), the vehicle launches from its own bay as Play does (`flyOnPlay`), and the loan ends with it back in its bay, door down, and him where he parked. Whoever meets a drone stands off its rotors (`lhMeetWalk`'s gap).

## Known kit flaws (open)
1. `missionNav` is still the per-mission copies (`cakeNav`, `annivNav`, `gothNav`, `tixNav`, `fourthNav`, `hospNav`); with `missionBusy` they no longer fight, but the GPS owner is not enforced.
2. `meetCoverAt` knows the street's buildings and the mall's gallery and front row; other interiors (the ballroom, the hospital, a walk-in) are not yet asked.
3. R2's bay arming is copied in each mission (`R.armed` + `matHighlightState`).
4. The Costa Palma Animal Shelter's door is painted (the worker comes out of a door that does not open): the shelter's entry needs a live door piece (doors.md), out of this kit's reach.
5. ~~R6 on Tipsey himself~~ (done: what a mission has him carry is drawn in his cargo cavity, seen when the lid opens, `drawMissionCarried`; an item with no art of its own rides as a plain parcel).

**A clerk who waits at a post** (Number 4 Builds a Winner: Palmline Nursery's, out of the potting hut through the front
gate; Dune Home & Garden's, out of the slide doors into the forecourt): he walks out of his door along a path to a post
by the story's bay (`KW_RUN.nur` / `KW_RUN.dune`: path, face, bay; `kwPostAt`, set off as Tipsey comes within 7000; the
bay arms only once the clerk is at his post), so the meeting shows both faces, even where the door itself faces away or
sits back behind a gate; afterwards he walks back the same way and in. Keep a story's shops within a couple of blocks:
Number 4 Builds a Winner went from about 112k units of road (Palmline Bikes, Breakwater Hardware) to about 35k.
**A story at real dusk** (Sunset Salute): `window: 'dusk'` (`MISSION_WINDOWS.dusk`, the sky's 18:30-19:30 fade); outside it
the bay is drawn without its beacon and the giver says when to come back. Once accepted the sky keeps its dusk to the end
(`NIGHT_HOLD.v` held, eased back over 2.5 s at the end) and a set piece waits on the story's own clock (`SS.salT`,
`SS.tapsT`), never on the sky. Shops a story needs after their hours stay open for it (`missionLatePlace`: the place card
reads "Open late tonight"). One pickup (Sir, 2026-12-24: "just want
the run to the veterans center to get the brass plate all the other stuff can go"), far on purpose: the Veterans Hall, block 8,1, about 26k,
two minutes flat out, so the drive back is the mission.
**Adversity on the drive back** (Sunset Salute's VERNON, `VRN` in `game/index.html`): the sky really goes dark as he drives (`ssSkyTick`: the
held dusk raised over `SS_RUN.sky.ms`; light only, nothing is lost by coming late), and a man of the story's own hunts him as a William does. He is
laid out at fractions of the way (`VRN_RUN.at`: first on the pavement, then his camp, then cut off near the park), each time just ahead of
Tipsey and out of sight on the route he is really on (`vrnPlace`), so a detour still meets him. Hooks to copy: `vrnHot` in `defChased`, `vrnDef` /
`vrnMarbles` in `defFire` / `defTick`, `defTaserFire` at the boot, `scene._huntedT` for the running-for-it boost, `vrnTick` beside
`updateWilliamIdle` (it must run while Tipsey is over). His tip is a
struggle, not a kick (`VRN_HEAVE`, `vrnGrab` / `vrnHeaveTick`): hands on, dragged to a stop, two heaves that rock Tipsey up and drop him, the third
over (about three seconds, the defence buttons up all through it, the roll handed on to the fall by `tipStartRoll`). Whoever comes from in front needs
his marbles thrown at him (`vrnSpill`), and a mission that sends a hunter hands over something to stop him with (`vrnArm`, at the hall). He is never after the parcel, and the story ends it kindly: Walt waves him in to salute with
the crew. Console: `vrnNow()`.
**A giver who sits** (Walt): seated on the city's bench (`pose.sit`), he rises over `SS_RUN.riseMs` (sitting, leaning
forward, then standing with `pose.drop` easing out), walks round the bench's end (`walkPathAt`), and only then the meet kit
takes him (`meetWalk` from the bench's end; `meetTick` waits for `M.t0`); afterwards back round the end and down again.
**A story with a set piece on a slope** (its test run down the derby's ramp): the bay up on the start platform takes the
deck's height (`drawPickupBay`'s `bz`, the beacon's `dz`), and the autopilot can take him at his full pace
(`GOTH.auto.max`).

**A shift at a post** (Night Watch): he stands in for the guard -- the security shift kit (`docs/kits/security-shift.md`, SS1-SS9):
the bay before the console inside the post (`inPk`), the shift over the world asleep, the guard away for it.
**A fleet loan on the sand, two trips** (Sunset Session): the cargo bot called in from past the view's edge to a bay beside
Tipsey (`FLEET_LOAN 'cargobot'`, Tipsey parked and cached, the camera kept), its lid opened on the story's own clock for a
bulky load (`surfLid`, `SSN.lid`: open, the load in or out at the widest, back to resting) and resting open on what it carries
(`surfBotData` -> the cargobot art's `data.boards`); whoever loads it walks round to its seen flank (`surfWalkToBot`). Keep
the supplier within a couple of thousand of the bay when there are two trips: Palmline Surf Co.'s shop is 15.4k of road
from the school each way (two trips about 14 minutes), so its beach stand up the sand supplies it (legs 1,220 by the GPS).


**A song on the clock** (Request Line): the story's set piece runs on a timer the player can see (`#lhTimer`, whoever's clock runs owns it: `rlClockOn`, as `gwClockOn`); the errand races it, and running out starts the story over at its giver, nothing kept. Extra time gifts add to it (`giftClockRunning`). Its shops were swapped for the nearest of each kind (Cove Creamery and Low Tide Records, block 3,1, are ~28k of road from KTDE): Tidewater & Co.'s pavement for the kid, Low Tide Music (4,7, its door away from the camera: the clerk walks round the corner to a post on the east pavement, `rlClerkPath`).

**KTDE on its whole block** (Sir, 2026-11-01): the station fills block 5,8 and its walk-in the whole ground floor (`KTDE_ROOM`, 1516 x 1516, wall to wall with the shell, its rounded corner a curved wall): the Request Line's bays are `KTDE_ROOM.lobbyBay` (in front of the reception desk, where the receptionist shows at zoom 1) and `studioBay` (across the screen from the DJ: a + b the same as his post). Its GPS legs re-measured: 1.7k + 6.6k + 4.8k + 2.9k (ETA about 3.5 min).
**A drill against the clock** (Open House): Cone Slalom's gates (a pair of cones across a lane, cached while the drill runs, solid; the beacon alone over the next, reached within `GATE_W/2`) and a stopwatch counting up in the timer pill (`#lhTimer`, `ohClockOn`; the Lighthouse Run's pill steps aside for it), the record on the captain's card. A keepsake spent by a story (Fourth Place's trophy, The Getaway's pass, Open House's helmet) stays in the bag until the story ends, so a reload mid-run never loses it.

**A set piece in a lent flyer, several times over** (Letters on the Hill, Sir's round of 2026-11-02): the giver is the one in charge of the job -- Hollis Vance, the sign contractor, stood up by the air-lift company -- and on Accept Tipsey, where he stands, calls the fleet vehicle in (a line over his head), it flies in from past the view's edge and stops by him, and the player is it from right there (`cplAccept`, `cplCallTick`, stage `call`: FLEET_LOAN at the swap, no cut and no flight across town, the camera only easing from him to it -- Sir, 2026-12-30: "i want tipsy to call it in and he shows up then we switch to him"; Tipsey parked where he stood, cached). The GPS runs the whole flight, straight through the air (`cplNavTo`): the truck, each letter's gap, back for the next; off while the winch is worked. The heavy-lift drone's ceiling (2150) is over the city's tallest tower (1998): it climbs over whatever is ahead. The first truck is at the kerb within about 5 s of the trigger (`kerb.first`), Hollis and Wren jog over to Tipsey together and stop in front of him the way he already faces, never past him (`meetAhead`), and one stop on the bay is enough: rolled off it, they still come to him. The loads come on a convoy: three of the vehicle art's `semiflat` (an 18-wheeler with an open flatbed trailer), one letter each on an A-frame, parked in turn at the kerb; the player works the winch by hand (Sir, 2026-12-28; `CPL_RUN.winch`, `cplVerb`, `#winchBtn`, pressed and held): Lower rig over the trailer -- the letters come bare; the bar and its two clamps are the drone's, folded up under its belly when empty (Sir, 2026-12-28: "the rigging should come from the drone not already be on the letters"; `cplRigAt`) -- the rigger (Wren Ochoa) walks out, takes its guide line and hauls it true over the letter till the clamps take hold, Raise letter, and at the gap Lower letter while steering slowly -- an outline on the pegs, white, green once the letter hangs true over it; out of true it stops short of them, never a fail; the load hangs as a crane's (THE RIGGING, `CPL_RIG`, `cplDrawRig`: hook block, ring, two slings, spreader bar, chains to clamps on the letter's top, a tag line from each foot the crew take), upright, swinging from how the drone flies (`cplSwingTick`), and lets go to be winched up once it is bolted; once it is up, the empty truck pulls away along the street past the view's edge and the next pulls up in its place (eased, never popping). Each letter's beacon is its own gap's; a wrong gap is a crew line, never a fail; the hillside crew (Pilar Quintero, Lowell Duarte) walk to the gap as the letter lifts, catch it, bolt it, facing it. Timing (headless runs slow, below 25 fps, and owStep takes at most 40 ms a frame, so the flights are timed in the physics' own clock -- the frames' capped steps summed -- and the walks, cards, lift, set piece and lights in game time): his walk and card 5 s, the call and the drone in about 5 s (before 2026-12-30 it was flown up from the hangar: 104 s more), each hook-up 5 s and lift 2.3 s (before the winch: now about 9 s and 3 s, and the lowering 5 s and his lining up), kerb to gap 12-19 s, each set piece 7-16 s (the S's 34 s: the crew walk down to the first shelf), back to the kerb 13-17 s, the lights 7 s: about 2:50 at a straight stick on a 60 fps device, plus reading the cards. Par 4:20. Lining a load up (Sir, 2026-12-30: "i want the player to have to align not only the target properly but also the height of the drone"): higher and farther back look the same on the screen, so the mark shows the two apart and never moves with him (`cplAim`, `cplAligned`): ACROSS, a disc on the place and a line straight down from the load to a dot at the disc's own height; HEIGHT, a ring at the rotors' height (and the load's outline), the same height in green on the height bar, the button that gets him there pulsing. By the place the height is his alone (`fl.work` with `lo` / `hi`), the stick slows, and the button to lower comes up only when both are true. The craft's shadow falls on what is under it (the truck's deck, between it and the letter), never on the road painted over the truck.
**A story that happens to him** (Tweaker Trouble): no bay to start it -- a van lurks in each district (`twkLurks`, the kerb nearest the eye so its slide door is to the pavement) and its gang pop out when he comes within `TWK_CFG.see` (`twkPop`); caught, he is held by `twkHoldTick` (owStep's hook: carried, aboard, at the hideout), the van drives `rescueRoute` to the hideout -- a house in the Flats (`twkHideout`: the Flats house ~6,500 from Brew & Bolt), carried up the path and in at its front door (it opens for them: `twkDoorWho` in `houseDoorsOpen`) -- and the garage opens on Gideon's pad with Tipsey's card taken (`twkTaken`). Play: the SOS mat in the back room, its cut scene (red rings off Gideon, the SOS card), the GPS to the house; the mat at its gate; the lead Tweaker meets him (`meetWalk`), they scatter, Tipsey comes out of the door and down the path to him, and the player is Tipsey there (`twkRelease`). **The clock** (`twkClockText`, in the gps strip in the ETA's place): from the SOS, the longer of `TWK_CFG.rescueMs` (4 min) and 1.5x the nav's ETA to reach the gang's gate; it shows before another errand's own if Gideon goes off on one. Run out (`twkTooLate`), at the first safe moment (`twkLateSafe`: Gideon out on the street, no other story's scene or card up) the screen dissolves to the hideout's drive (`twkScrapStart`, `twkCamLook`): the door rolls up on the van, two of the gang carry Tipsey out and set him down, and his flag, lid and wheels come off and his eyes go X (`twkScrapTip`: `drawTipseyParked` with a strip); the card, then back to Gideon, Tipsey rebuilt and handed back, the mission not done. A reload mid-run puts the pick back (`TWK_PREV_KEY`).

## Tweaker Trouble: the cut scenes (Sir, 2026-11-30)
1. **The standoff** (`twkStandoff`, stage 'standoff'): in time on the front walk -- the clock stops, bars, the camera comes in close (`twkCutK`) on the four of
   them, held at the screen's middle as drawn (`twkCamLook`: the bend and the town's rise move where a point is drawn). The lead walks up face to face
   (meetWalk); the other two take his other side, one each way, the driller the nearer. "Ooh. This one's got a bigger brain." /
   "Give me Tipsey." -- the driller pulls the drill off his belt and revs it: "Come and take him." / "Fight!" -> `twkBrawl` (the brawl, below).
2. **Gideon loses** (`twkLose`, stage 'lost'; Sir: "Gideon is drug inside and hung on a rack his head is cracked open and his memory is taken then a
   different message shows. The player has to start over from the save point"): he goes down on the walk (knockdown, on his back), "Big brain's ours.";
   two carry him to the door -- one at his hands walking backward, one at his feet (Sir: "one should get the hands one gets the feet"), the third ahead to the door -- the camera with him; the frame dissolves into the room: he hangs on the rack's
   middle hook (its wreck hidden, `hideIf`; `twkHungDraw` through the room item's `liveFn`), the top of his head off (`twkDrawHarvested`), a Tweaker
   before him (his own ghost item, sorted at his place) draws the memory core up out of the skull, "Jackpot.", his eyes go X; then the message
   (`twkLostCard`) and **Start over**: back to the save point (`TWK.save`, where he took the SOS), Tipsey still held, the clock fresh (`twkRestart`).
   Out of the brawl (`twkLose(fell)`) he is already down where he fell: the 'down' phase starts from him lying there, and any of them down get up
   first (getup) before they carry him.
3. **Gideon wins** (`twkWin`, stage 'won'; out of the brawl, all three down): they lie where they fell (no throw back for those already down --
   TWK_WIN.throwBack only for anyone still up), the scene starting at the groan; "Okay, okay! Take your toaster."; Gideon walks to the garage, lifts its door and it rolls up on their van (`twkVanAt` in the
   garage: parked where its drive in ended), walks in to its tail and pulls its doors open (Tipsey sat in the bay), steps aside (the player put by meanwhile, `W.g`, `twkGidDraw`), and Tipsey rolls out of the garage's mouth, down the drive and round
   anyone lying in his way to Gideon's clearer side (meetWalk) -- the thanks as before (`twkFinish`); the player picks who to play on as (Tipsey, or
   Gideon with Tipsey rolling home); then the police take the three away (`twkCopsCall`, TWK_COPS: a cruiser by the police call's own drive in,
   two officers walking each up from where they lie to its back door, hands behind them, and in; not a cut: it plays out while the player plays on). The camera between Gideon and the garage (`twkCamLook`).

## Tweaker Trouble: the brawl (Sir, 2026-11-30: "a 3-on-1 brawl in the game's own iso view, like an old arcade brawler")
Stage 'brawl', between the standoff and the endings, in front of the house where the standoff ends. All in `game/index.html` by `twkBrawl`.
- **Gideon is the player all through.** The stick walks him at a fighter's pace (`twkBrawlStep`, hooked in `owStep` after `twkHoldTick`): held off
  each of them (TWK_BRAWL.push), kept within an arena round where it began (TWK_BRAWL.arena), still while he throws or takes a blow, blocks or is
  held. His pose is `ow.fightPose`, drawn by his own draw (`drawFleetAvatarAt`'s humanoid branch), so he sorts as the player always does.
- **Controls** (`twkFightUi`, `#twkFight`): Punch / Kick / Block, 96 px round buttons on the right for the iPad (J K L on a keyboard); Gideon's
  health and each Tweaker's along the top. Punch twice quickly is punch then hook. A blow turns him to the nearest of them in reach first.
- **Blows** land at the move's `hit`, on the nearest in reach (TWK_BRAWL.me / .foe: [reach, damage]) and in front of the thrower: the one hit
  plays 'hit' and is knocked back a little; at no health 'knockdown', then 'down' where they fell. Block (held, facing it) takes a fifth; the
  tackle and the drill go through it.
- **Them** (`twkBrawlTick`): not afraid of him -- they circle in guard on a slowly turning ring (TWK_BRAWL.ring), one at a time coming in
  (punch, hook, kick, tackle), a beat between turns (turnMs). Held apart from each other and off him.
- **The hug and the drill**: from hugAt, then every hugGap, the nearest of them who is not the driller comes in and grabs ('grab', then 'hug';
  Gideon 'held', queued with `fightQueueHug`). The three stand in a line ACROSS the screen -- grabber, Gideon, driller -- Gideon turned away from
  the grabber (phi -PI/4 or 3PI/4): lined up toward the eye, the driller stood between him and the camera and hid it all. The driller walks
  round in front (TWK_BRAWL.DD, so the bit bites at his face; the others give way to him), 'draw', 'drill' (drillDps; sparks), 'stow' when it ends.
  **Held, Punch is a back elbow** (FIGHT_MOVES.elbow; the button reads "Elbow"; Sir: "if im being held i need the punch to turn to elbow so i can
  knock him off of my back"): landed, the grabber is thrown off ('hit', freeHurt) and the driller stows. Otherwise it lets go after drillMaxMs.
- **Grab, carry, throw** (Sir, 2026-12-01: "its grab then once he has some hoen he gna carry them then press again to throw so he can aim his throw"):
  four buttons in a diamond -- Grab on top, Block left, Punch right, Kick below (keys I, L, J, K). Grab takes the nearest in reach (grabR) up over
  his head ('gLift', FIGHT_CARRY; the one held FIGHT_CARRIED, laid across the screen whatever his facing, kicking, keyed just after Gideon); he
  walks slower (carryV) and the way he faces is the aim (no marker on the ground: Sir, "we dont need the yellow aiming thing at all"); the throw stops short of any prop
  in the way. Grab again (it reads "Throw") throws him ('gThrow'): he flies an arc (`twkHoistTick`), lands hard (throwDmg; on the floor floorMs,
  then 'getup'), and bowls over any of the others in his line (`twkBowl`, bowlDmg).
  Thrown into something -- the bins, the cart, the sofa, a wall (Sir: "we need all these to have colision") -- he flies flat at it, hits it high
  (crashDmg, a louder thump, "Oof!") and drops down its face; he lands laid across as he was held where all of him is clear, else head first into
  it with his feet back along the throw, else brought in till he is clear -- never on or in a prop.
  What he hits moves (Sir: "they need to move too like our bin or cone colision with tipsy"): the front yard's bins, cart, sofa, mattress and bike
  wheel (TWK_JUNK_MOVE, `twkJunkPunt`/`twkJunkTick`) slide and spin by their weight, knock each other on, stop at walls; a bin hit hard goes over
  on its side (tipped about its foot through the vehicle kit's xf). Tipsey or Gideon walking into them nudges them. Live while they move, cached
  where they come to rest. Hit while he carries one, he drops him. No hug while he carries.
- **Falls clear of props**: every fall (`twkFallPick`) is thrown back no further than is clear and turned as he goes over till all of him lands clear
  of the yard's things, and at least 40 degrees off the screen's up-down line (`twkFallTh`). Gideon goes down on his side (FIGHT_DOWN_SIDE).
- **Draw order**: a Tweaker lying down is keyed at his nearest end (his head when it points toward the eye), so anyone stood behind him is under
  him; the sparks are keyed where the bit is (just off Gideon's face), so the driller nearer the eye or Gideon's head turned away covers them
  (the bit's last place, `m.tip`, kept for when they sort before the driller). Checked from all 8 facings: punch, kick, hug and drill, lying bodies.
- **The end**: all three down -> after TWK_BRAWL.winAt, `twkWin`; Gideon down ('knockdown', then lying) -> after loseAt, `twkLose({ x, y, th })`.
  `twkBrawlEnd` puts away the buttons and his pose (also on `twkRestart` and `twkAbort`).
- **Test**: the harness (tools/review/harness.js) with `tpProfile.missionsCompleted.add('minding-the-shop'); NIGHT_CLOCK.time = 12; TWK.next = 0`,
  Tipsey near a lurk (`twkLurks(scn())`), then the garage, the SOS bay (`twkSosBay()`), #docReply, the house bay (`twkHouseBay()`), the cards;
  frame-step with `game.loop.sleep(); game.step(T += 33.3, 33.3)` and drive him with `ow.keyv` and `twkFightBtn(k, down)`.
- **The house's three are brought out** (Sir, 2026-12-01: "they need to be brought out by the police. it can be all of them to 1 police"): one officer
  (the cruiser's) walks up the path and in at the door (`twkHouseRun`), a few seconds inside, then leads them out in a line to the wagon's open back,
  hands behind their backs, himself behind the last; then he tapes the yard. The room is empty from when he goes in (twkJailed 'house').
