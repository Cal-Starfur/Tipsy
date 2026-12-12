# The work queue

What is agreed and waiting, in order. Add to the end; take from the top unless Sir says otherwise. Each line: what, why, where it
stands.

## 1. Upgrade the older rooms to the walk-in standard (Sir, 2026-11-20: "we need to upgrade the ball room and all the older rooms")

The rooms built before the walk-in kit are POCKETS without `walkin`: they never went through the walk-in recipe
(`docs/kits/walkin-shop-recipe.md`), W37's draw-order checks or the furniture standards. `tools/review/w37.js` and
`tools/review/consistency.js` now look at them too (2026-11-20). Each is brought to what a walk-in is held to: the recipe's checks,
W37 clean, the heights in `docs/kits/library.md` (counters 65..75, chairs 38 / a child's 28, tables one sits at 60..66, bar stools 48,
benches 40), the people kit's rules for who is in it.

| Room | W37 flags (2026-11-20) | Notes |
|---|---|---|
| Seabreeze Ballroom Interior | 0 | Done 2026-11-20: W37 clean; the banquet tables 66 and chairs 38, the bar 75 and its stools 48, the coat counter 75, the lounge's seats 38. Left: the walk-in recipe's people checks. |
| Seabreeze Ballroom Basement | 0 (fixed 2026-11-20) | Done 2026-11-21: the ovens and the island at a kitchen counter's 75 (were 96, 92), what stands on them with them, the chopper's knife hand to the board; the cake table left at 76 (a display table, as the hall's). Left: the recipe's people checks. |
| Maritime Mall Interior | 0 (the sweep, 2026-11-22; 1 corner left: a shop fixture against a party wall) | Heights 2026-11-23: counters 70..75 (the food court's, the kiosks', the shops' tills and food counters, the pizza and ticket counters, the department store's tills), tables one sits at 66 (the bistros, the stool tables, the cantina, the showroom's dining table) and their chairs and stools 38 and whoever sits in them, the kitchen island 75 and its bar stools 48, the showroom's sofa and armchairs 38, its bed 50 and the bench at its foot 40, the party benches a child's 28. Left: the recipe's people checks. |
| Marina General Interior | 0 (the sweep, 2026-11-22) | Done 2026-11-23: W37 clean (the sweep), its cabinets' panels one piece; chairs 38 and whoever sits in them, desks 66 (the monitors with them), the station's worktop 62 and its rim 75, the pharmacy counter 75 (the till and goods with it); the lab benches left (workbenches), the beds already 50. Left: the recipe's people checks. |
| Palmline Tower Floors | 4 (the doorways' light: drawn last on purpose) | Done 2026-11-21: W37; the sofas rebuilt; chairs 38, dining tables and the desk 66, the kitchen counter, island and bar 75, their stools 48, the armchairs 38. Left: the recipe's people checks. |
| Brew & Bolt Roof | 0 (fixed 2026-11-22) | Done 2026-11-22: the shaft's ladder painted west rail, rungs rail to rail, east rail (the rungs ran into the west rail, drawn after them).  The west cap moved out onto the shell's west edge (a -31), the north run with it to meet it, and south to the front fascia's inner edge (b 847). No furniture to measure (the mast, a vent, the AC unit). |

Sizes: the full-block rooms (the ballroom, the mall, the hospital) keep their size and stay on the street's lines (POCKET_VIEW). Moving
them off the map to grow them was tried and dropped (Sir, 2026-11-21: "lets just leave the full block rooms alone for now this is going to
be a tone of extra work for very little reason"). Upgrade them in place; don't grow or move them.

Order: the small ones first (the Basement's heights, Brew & Bolt Roof's one flag), then Marina General, then the Mall. Each room is its
own commit to `main`, with before/after sheets shown to Sir before any height change lands.

Run per room: `node tools/review/w37.js "<room>" --png <dir>` and `node tools/review/consistency.js "<room>" --kind <kind>`.

The recipe's people checks (2026-11-23): `node tools/review/room_people.js "<room>"` -- he stands at spots over the whole room, the
world drawn 12 frames at each, every piece judged part by part against every person drawn before it (over) and anyone outside behind
the room drawn over it (outsider). Ballroom, Basement (its ovens fixed: runPiece), Brew & Bolt Roof clean. Looked at (2026-11-23):
Marina General's "main doors" were the person drawer's own x-ray rays (not drawing: now left out), 60 close frames at the doors clean;
the Mall's gallery pair is its x-ray (the floor below seen through on purpose: now left out); people at the Mall's west door are coming in.
Left, small and passing: the ambulance gurney and the reception desk's west end at a passer-by's edge (150..1000 sq, not seen in shots). Palmline Tower Floors drew no one (its floors' people not reached).
Not done: seated people against the new seat heights.

## 2. Waiting on Sir's decision

- W37 everywhere (2026-11-22, closed 2026-11-23): `w37.js --every` 1096 -> 8 open (the gate's baseline). The checker now knows the
  game's turns (tools/review/orient.js -> orient.json: mirrored, b turned, back() from behind), clips (a part seen through an opening),
  pieces placed by their own depth, and sorts BETWEEN pieces (`sort`). Left, Sir's OK to keep for now: Surfside Fitness's rear
  clerestory sills across its fire door (a layout clash), Marina Parking's low wall over the booth desk's back edge (3 px), the Mall's
  goth rose-window panel over its sign, the Saltwater bench inside its planter (no pixel).
- People: long sleeves for suits (and which uniforms)?
- People: the hands-forward pose seen from behind -- the hands show as stubs at the shoulders; change it or leave it?
- Shelves: check none taller than its room's walls pokes past them.
- Driftwood Chapel and Palmline Nursery take no deliveries yet (2026-12-11): neither has floor 140 across off its aisle for the drop mat
  and SHOP_DROP_CLEAR round it (the chapel's aisle is 96 between pews and side benches; the nursery is 280 x 220 with its counter across).
  Rearrange the room, or let these two hand over in the aisle / at the door?

## 3. Every Flats landmark a walk-in (Sir, 2026-12-11: "lets get the rest of the landmarks on the queue for builds. I want all the buildings in the game to be in play")

Every Flats shop (92, Brew & Bolt East counted with Brew & Bolt) and house (94) is a walk-in, and every shop takes pickups; every shop
but the two above takes drops. Seabreeze Ballroom and Marina General (Hospital, Tower, ER, Parking) stay as they are for now (Sir). The
Flats landmarks with no room yet, each built by the walk-in recipe (`docs/kits/walkin-shop-recipe.md`; W31-W38), its own commit:

| Landmark | Block | Notes |
|---|---|---|
| Marina Parking | 0,6 | the booth's attendant and the deck's lift lobby |
| Cove Grove North Tower | 1,7 | the lobby and its lifts, as Cove Grove West Tower's |
| Cove Grove Plaza | 1,8 | |
| Sun Deck Airfield Fuel Farm | 8,8 | the office by the drive-through hall (Fleet base F4 stands across it) |

Once each has its room and a keyholder, it joins SHOP_DROP_SHOPS and the pickups (hoodExtraPickups takes it at its walk-in door).

### 3b. Every Sierra Vista home a walk-in (Sir, 2026-12-11: "yes")

Only the Brenta Palladian Estate is a walk-in so far. The other fifteen homes each get a room by the house recipe
(`docs/kits/walkin-house-recipe.md`, H1-H12; the Tweakers' house the exemplar), its garage a wing of its own (the garage wing kit),
each its own commit. They stand on Sierra Vista's shelves (`sierraGeo().lots`, `SIERRA_HOUSE_SC`): a room runs back into its shelf,
never toward the drive, and sits at its lot's own height (`lot.z`).

| Home | Count |
|---|---|
| San Gabriel Mission Revival | 2 |
| Rancho Hacienda | 2 |
| Belvedere Italianate | 2 |
| Marrakech Riad | 2 |
| Montalcino Tuscan Villa | 2 |
| Terrazza Split-Level | 4 |
| Palmline Casita | 1 |


## 4. Season One: The Flats (Sir, 2026-12-11: "lets build the place holders put them on the build queue")

The plan is the Season One doc (https://claude.ai/artifact/1n7FdMS3foaRZJftf4YH2e). Sir's calls on 2026-12-11 (New Sweater City taken off the side missions: "a totally different city ... to big of a move for now"):
- Anything outside The Flats goes to the season for the hood it sits in. That means Letters on the Hill and the Foothill
  Scramble go to Boardwalk's season, and the Boardwalk Dash to University's.
- The stories play in one fixed order, and a story-colour map marker keeps the player moving through it.
- Every story gives a trophy.

### Build order (Sir, 2026-12-11)

Build these one after another; the rows below give each item's detail.

1. Fixes: Letters on the Hill, the Foothill Scramble and the Boardwalk Dash hidden behind the hood lock, and the vehicle unlocks cut to Season One's four. **Done 2026-12-11** (`SEASON_HOOD_OF` / `seasonHeld`, `SEASON_ONE_FLEET` / `F.later`).
2. Story order and the violet story marker.
3. Trophies for the 10 stories.
4. Street Crew step 1: build a robot for tips from the menu (no crew bay); it rolls out of the nearest owned station.
5. Buying The Flats Charging 2 and 3 with tips (Season One starts owning 1 and 4).
6. Street Crew step 2: crew robots take deliveries from the shops they pass and charge at stations Tipsey owns.
7. Street Crew step 3: Silverline robots on the streets, and the share meter.
8. The missing content: Stunt Jump Challenge, Balloon Pop, both boat stories, the boat race.
9. Special Delivery, the finale, opened by the share meter.
10. Timed playthrough.

Permits and territory wait for Season Two: The Flats needs no permit.

Fleet unlocks are spaced over the seasons (Sir, 2026-12-11: "i dont think we need to unlock them to play them as missions or have them help tipsy so lets cut it down"; "i dont think we need to unlock the warehouse robot until we get into the warehouse distric"). Season One unlocks four: Gideon (Minding the Shop), the delivery drone (The Lighthouse Run), the first boat (Harbour Survey) and the security patrol robot (Night Watch). The rest unlock in their hood's season: the warehouse robot with the Warehouse District; the robotaxi (The Getaway), shuttle and sweeper (Sunset Salute) and second boat (Feeding Time) later. Those stories still use their vehicles and give their trophy and tips instead. Number 4 Builds a Winner gives no vehicle. Contest Day is out of Season One (21 stories).

Items:

| Item | What | Where it stands |
|---|---|---|
| Story order + story marker | One fixed order of 21 stories in 5 chapters (the doc's table). Only the next story's start shows, with its beacon, map pin and mission board row in the Tipsy story colour, violet #8a4fe0 (today the stories' beacons are the red `flag`, 0xd8352a, the same red as the `sos` icon). Violet is already Gideon's story ping (`STORY_GIVER_PING`); no pickup, delivery, challenge or race marker is that bright violet (the nearest are the arcade's muted 0x6a3f8a and the Vista fob's 0x7a4ab8). Open House points at a Hydrant Jump run first, and Adoption Day at the lost dogs. Fourth Place and Tweaker Trouble get a marker spot (the judges' tent, the snatch). | Built 2026-12-11 (`SEASON_ONE`, `storyNext`, `storyOrderHides`, `storyNextPoint`, the `story` beacon) |
| Trophies for 10 stories | The Cake Run, Gus's Anniversary, High Tide's Door, The Lighthouse Run, Request Line, Sunset Salute, Fourth Place, Minding the Shop, Tweaker Trouble, Night Watch: a trophy each (TP_TROPHIES and the server's reward) | Built 2026-12-11 (Night Watch keeps its three; Sunset Salute also pays $40, `salute`) |
| Warehouse robot unlock | `FLEET.amr.unlock` is `number-4-builds`, not a mission id. Not Season One: fix it with the Warehouse District season, which unlocks the warehouse robot (Sir, 2026-12-11) | Moved to the Warehouse District season |
| Stunt Jump Challenge (placeholder) | A stunt-jump course in The Flats that earns Stunt Jump Master and the Daredevil skin (both defined, neither earnable). Venue found on the map first (races kit RK0) | Built 2026-12-11 (sj*, Tidewater Green's derby course; Stunt Jump Master and the Daredevil) |
| ??? (placeholder) | The first fleet challenge: Balloon Pop, flown in the delivery drone over Pelican Harbor's basin (docs/challenges-plan.md, C0) | Built 2026-12-11 (bp*, the harbour plaza rug; medals 20/50/90) |
| Out-of-Flats content behind the hood lock | Letters on the Hill, the Foothill Scramble and the Boardwalk Dash hidden until their hood is owned | Built 2026-12-11 (`seasonHeld`, `SEASON_ONE_FLEET`) |
| Contest Day | Out of Season One (Sir, 2026-12-11): it only unlocked the robo garbage truck, which waits for a later season | Cut from Season One |
| Special Delivery (finale) | The season finale against Silverline Couriers, the Caldwells' front (SK_SILVERLINE); opens once the Street Crew does enough of the Flats' deliveries. Design the owed Tweaker skins separately | Built 2026-12-11 (SD, MISSIONS 'special-delivery', The Flats' Own trophy; the gate is crewShareOk at CREW.goal 60%) |
| Street Crew step 1 | No crew bay (Sir, 2026-12-11): build a Tipsey-model robot for tips from the menu; it rolls out of the nearest owned charging station (tips only, every robot the same price), with a fleet number on its side (#01..) and a name; it roams the Flats in his red stripe. Step 2: crew robots are free couriers, never tied to a shop (Tipsey keeps every shop): they take deliveries from whatever shop they pass while he plays, their tips go to his pot, and they charge at the nearest station Tipsey owns when low. Season One starts owning The Flats Charging 1 and 4; Charging 2 and 3 are bought with tips. Step 3: Silverline robots do the same, a meter shows the crew's share of the Flats' deliveries against Silverline's, and the finale opens at enough of it | Built 2026-12-11 (CREW, crewTick, the garage's STREET CREW panel, #crewMeter; server api/tipsy/crew, TS_CREW: $150 to deploy a robot, $300 a station, $3-$12 a delivery, capped $100 a robot a day) |
| Both boat stories | Harbour Survey (Pelican Harbor) and Feeding Time (Sunset Pier), chapter 4, after fleet phase P5 (sailing) | Built 2026-12-11 (MISSIONS harbour-survey and feeding-time; Feeding Time starts on the Flats' beach and opens the sea for its run: ftSeaOpen) |
| A boat race | A race against a rival boat on the water in The Flats (the harbour basin and the coast off the pier), built by the races kit (RK0: the course found on the map first); after P5 | Built 2026-12-11 (Riptide off the east quay; Wake Rider trophy and his tips; his skin and ride not yet prizes) |
| Timed playthrough | Time each story from start to finish | Timer built 2026-12-11 (STORY_CLOCK: each story timed on the device; storyTimes() in the console). Needs a real play-through |
