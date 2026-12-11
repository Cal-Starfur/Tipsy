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

