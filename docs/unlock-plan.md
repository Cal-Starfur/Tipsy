# How the city unlocks, and the build order that follows it (draft, 2026-12-23)

Sir, 2026-12-23: "Let's put together a game plan for how this map will unlock and based on that that's how we will organize building it out."
DRAFT: the decisions at the bottom are Sir's to make; nothing in the game changes until they are made.

Maps: `docs/city-plan/unlock-now.png` (what unlocks today, drawn over the street plan) and `docs/city-plan/unlock-plan.png` (the proposal).

## What unlocks today
- **The Flats** are open from the start (`HOOD_LOCK.owned` = {0}). Everything past them is locked.
- The city past the Flats opens **one slice at a time**: a square 3 x 3 old-grid blocks, a ninth of a hood (`SLICES`, `sliceSync`). The
  slice grid is 12 x 9 over the 4 x 3 hoods. Each slice is opened by a **follow-up mission**, offered after a Season One story is done.
  It is open while that follow-up runs, and for good once it is done. No hood is sold in the store (Sir, 2026-12-16).
- **Season One opens 15 slices**: all 8 of Boardwalk (the hood east of the Flats, on the north edge), 6 of University's 9 (south of the Flats), and
  Warehouse W (the Caldwells' Yard, the season's last beat and the door to the next).
- A story or race whose start is in a hood he has none of stays hidden until that hood opens (`SEASON_HOOD_OF`). Letters on the Hill and
  the Foothill Scramble are Boardwalk's; the Boardwalk Dash is University's.

## What the street plan changed
- The hoods are still the 4 x 3 district squares (`hoodAtWorld`) and the slices still cut on them, so the lock still works. But the
  streets are now curved, so a square slice cuts through blocks and streets at odd places. The lock's roadblocks stand where a street
  crosses the square's edge, not at a block's edge.
- Past the Flats the plan's blocks are **bare ground**: no houses, shops, porches or lots, and junctions have no signals or giving way.
  Opening a slice today opens empty blocks.
- The **Boardwalk** follow-ups (Pier Fry, Pier Light, Tide Pool Rescue, Carousel Lights...) are seaside stories, but their slices are
  in the hood east of the Flats, which the city plan calls "the north hood, to be renamed -- Boardwalk moves to the coast".

## The proposal: seasons open outward from the Flats, and building follows the seasons
| Season | Hoods it opens | What already stands there |
|---|---|---|
| 1 | Boardwalk (north), University: the 15 follow-up slices, then the rest of both | Sun Deck Airfield east half, Crate Yard |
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

## Decisions for Sir
1. **The unit that unlocks.** (a) Keep the squares (works today; edges cut through blocks), (b) **snap each slice to whole plan blocks**: a
   block is in the slice its middle is in, so the lock line runs along streets *(recommended: small change, every edge reads as a street)*,
   or (c) whole hoods, one at a time.
2. **The Boardwalk name.** The Boardwalk stories are seaside, their slices inland. Rename the north hood and move the Boardwalk follow-ups'
   slices to a coastal hood, or keep them where they are.
3. **The season order** in the table above, or another.
