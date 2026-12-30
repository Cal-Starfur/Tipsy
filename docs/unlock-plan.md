# How the city unlocks, and the build order that follows it (2026-12-23)

Sir, 2026-12-23: "Let's put together a game plan for how this map will unlock and based on that that's how we will organize building it out."
Decided by Sir 2026-12-23 (below). The build queue is organised by it: one group per season, built in unlock order.

Maps: `docs/city-plan/unlock-now.png` (what unlocks today, drawn over the street plan) and `docs/city-plan/unlock-plan.png` (the proposal).

## What unlocks today
- **The Flats** are open from the start (`HOOD_LOCK.owned` = {0}). Everything past them is locked.
- The city past the Flats opens **one slice at a time**: a square 3 x 3 old-grid blocks, a ninth of a hood (`SLICES`, `sliceSync`). The
  slice grid is 12 x 9 over the 4 x 3 hoods. Each slice is opened by a **follow-up mission**, offered after a Season One story is done.
  It is open while that follow-up runs, and for good once it is done. No hood is sold in the store (Sir, 2026-12-16).
- **Season One opens 15 slices**: 8 of Sugar Hill's 9 (the hood east of the Flats, on the north edge), 6 of University's 9 (south of the Flats), and
  Warehouse W (the Caldwells' Yard, the season's last beat and the door to the next).
- A story or race whose start is in a hood he has none of stays hidden until that hood opens (`SEASON_HOOD_OF`). Letters on the Hill and
  the Foothill Scramble are Sugar Hill's; the Boardwalk Dash is University's.

## What the street plan changed
- The hoods are still the 4 x 3 district squares (`hoodAtWorld`) and the slices still cut on them, so the lock still works. But the
  streets are now curved, so a square slice cuts through blocks and streets at odd places. The lock's roadblocks stand where a street
  crosses the square's edge, not at a block's edge.
- Past the Flats the plan's blocks are **bare ground**: no houses, shops, porches or lots, and junctions have no signals or giving way.
  Opening a slice today opens empty blocks.
- The **Boardwalk** follow-ups (Pier Fry, Pier Light, Tide Pool Rescue, Carousel Lights...) are seaside stories, but their slices are
  in the hood east of the Flats, now named **Sugar Hill** (Sir, 2026-12-26); the Boardwalk name moves to the coast.

## The proposal: seasons open outward from the Flats, and building follows the seasons
| Season | Hoods it opens | What already stands there |
|---|---|---|
| 1 | Sugar Hill (north), University: the 15 follow-up slices, then the rest of both | Sun Deck Airfield east half, Crate Yard |
| 2 | Warehouse Dist., Old Town | Kickstand Works, Gantry Cemetery |
| 3 | Sunset Terrace, Meridian Hts., Market Dist. | Driftwood Elementary (sited, not built) |
| 4 | Scooter Row (downtown), The Bluffs | |
| 5 | Little Harbor, Palm Gardens | |

Each season borders what is already open, so the city grows as one piece with no islands, and a season's stories stay inside its hoods.

**The build order is the unlock order.** Before a season ships, its hoods are built out in this order: 1. houses, shops, corner buildings and
lots along every block's frontages (streets.md stage 6); 2. junction signals and giving way; 3. the hood's school, fire, police and post office
from the city plan map; 4. its landmarks and walk-ins; 5. its stories, follow-ups and races. Inside a season, slices are built in the order
their follow-ups unlock, so whatever a player can reach is finished first. Nothing in a later season is built before an earlier season is done,
except what Sir asks for by name.

The build queue gets one group per season ("Season 2: Warehouse Dist. and Old Town"), its items in that order.

## Decided (Sir, 2026-12-23)
1. **Slices snapped to whole plan blocks**: a block belongs to the slice its middle is in, so every lock line runs along a street
   (queue `ul-snap`; **in the game 2026-12-28**: `sliceCellAt` / `sliceBlocks`, set by `spCarve`. In a block or on its pavement it is that block's slice;
   on a street, an open slice's if any block fronting it there is open, so the line is the far kerb; a roundabout is one place; a follow-up's own
   place is taken from its own slice's blocks, `fuPlanEdge`; the map's fog follows the same blocks, `sliceFogMap`).
2. **The Boardwalk follow-ups move to the coast**: the inland hood east of the Flats is renamed, and the seaside follow-ups (Pier Fry,
   Prize Counter, Pro-Am, Pier Light, Saltbox Soundings, Tide Pool Rescue, Carousel Lights, Honeymoon Suite) open slices on the coast
   that borders open ground: the Strand down the west coast below the Flats (University's coastal column) and on toward Pier Plaza
   (queue `ul-boardwalk`; which slice each takes is settled on the city map first).
   **The rename is in the game (2026-12-28)**: `HOODS[1]` is Sugar Hill (`was: "Boardwalk"` keeps its lost dogs, courtyards and leased depots as
   saved), the slices are Sugar Hill 1-8. **Sir, 2026-12-28**: "sugar hill should open with other missions that work into it with slices" -- its own missions, queue
   `ul-sugar-missions`, which come before the move. Why it was asked: the west coast below the Flats has three Season 1 slices (0,3) (0,4) (0,5),
   already opened by University A, D and F, so eight do not fit in whole slices; and if the eight open coast instead, nothing opens Sugar
   Hill, where Letters on the Hill, the Foothill Scramble and the kart track are.
3. **The season order** as in the table above.

## The Season 1 mission tree (Sir, 2026-12-30; planned, not built)
Sir: "the flats is opening to much on its own the missions that unlock adjacent slices should be in that slice so the map opens organically"; "We should
probably slice up the flats too"; "give the opening multiple directions it can happen and overlap with missions in a sort of mission tree"; the harbor and
Sierra Vista in it too; "that will give us a tighter boundaries when the game first launches which I think is good".
Picture: `docs/city-plan/mission-tree.png`. The Flats is nine slices (3 x 3 blocks each, numbered as on the picture); Pelican Harbor and Sierra Vista are
slices of their own. The game opens with Flats 1 alone. A slice is opened by a mission that starts in a slice beside it; any one of the missions listed does it.

| Slice | Opened by (from) |
|---|---|
| Flats 1 (home) | open at launch |
| Pelican Harbor | Catch of the Day (Flats 1) |
| Sierra Vista | The Lighthouse Run or Harbour Survey (Pelican Harbor); Gus's Anniversary (Flats 2) |
| Flats 2 | The Cake Run (Flats 1) |
| Flats 3 | Adoption Day (Flats 1) |
| Flats 4 | Fourth Place (Flats 3); Kerb Climb (Flats 2) |
| Flats 5 | The Heart Run or High Tide's Door (Flats 2) |
| Flats 7 | Sunset Session or Minding the Shop (Flats 3) |
| Flats 6 | Sunset Salute (Flats 4); NEW STORY (Flats 5) |
| Flats 8 | Open House (Flats 7); NEW STORY (Flats 4) |
| Flats 9 | Request Line (Flats 8); NEW STORY (Flats 6) |
| Sugar Hill 1 | Volcano Day (Flats 5) |
| Sugar Hill 2 | Honeymoon Suite (Flats 6) |
| Sugar Hill 3 | The Getaway (Flats 9) |
| University A | Feeding Time or Dorm Drill (Flats 7) |
| University B | Campus Radio (Flats 8) |
| Warehouse W | The Caldwells' Yard (Flats 9; Ray asks, in Sierra Vista) |

Past that ring, proposed and not yet agreed: Sugar Hill 1 opens 4, 4 opens 7, 2 opens 5, 5 opens 8, 3 opens 6; University A opens D, D opens F, B opens C and E --
each by a mission inside the slice before it.
Drone missions open nothing: each waits for its slice to be open and the drone mission before it to be won (queue `hl-*`).

To settle before it is built: the three new stories; the outer nine's missions; the stories that drive through slices still shut (a `lane` open while they
run, or a new route); enough shops and customers for orders in Flats 1 alone; saves already under way keep the whole Flats.
