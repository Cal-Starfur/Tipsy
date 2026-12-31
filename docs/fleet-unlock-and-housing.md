# The Fleet: how it is unlocked and where it is housed (plan, 2026-11-11)

Written for Sir after the fleet polish (mission counts updated 2026-12-31): every vehicle is drawn, wears his paint and has its own hit box (boats now have their own water dynamics too). What is left is the game around them. This does not replace `docs/fleet-redesign.md` (sections 3 to 5 stand: bays, the unlock ladder, the fleet in the world); it says where each of those stands today, what has moved since, and what to build and decide next. Nothing here is built.

## 1. Where it stands

**Unlocks.** `FLEET_TESTING` is on, so every vehicle is open. With it off, the ladder in section 4 of the redesign decides. The game now has 49 missions (`MISSIONS`); 16 of them are the ladder's unlocking ids (`FLEET.<kind>.unlock`). Counted again 2026-12-31 from `FLEET_MISSIONS` and `MISSIONS`: **8 of the 16 are built and 7 are not; the 16th (`number-4-builds`) is built under another id.**

| Built (8) | Unlocks |
|---|---|
| Lighthouse Run | delivery drone |
| Minding the Shop | Gideon |
| Night Watch (after dark) | patrol robot |
| The Getaway | robotaxi |
| Sunset Salute (dusk) | shuttle, street sweeper |
| Letters on the Hill (daytime now) | heavy-lift drone |
| Harbour Survey (new since the first count) | survey boat |
| Feeding Time (new since the first count) | water taxi |

| Not built (7 ids, 8 vehicles) | Unlocks |
|---|---|
| Beach Fest | delivery pod |
| Contest Day | garbage truck |
| Topping Out | dump truck, forklift |
| Moving Day | semi |
| Air mail to Mirador | delivery plane |
| Fire Watch | air taxi |
| Three lookout supply runs | cargo drone |

**An id mismatch to fix:** the warehouse robot's unlock is `number-4-builds` (`FLEET.amr.unlock` and `FLEET_MISSIONS`), but the mission that exists is Number 4 Builds a Winner under the id `kart-winner` (`MISSIONS`, `TS_MISSIONS`). With the lock flipped the robot could never be earned. Sir already decided (2026-12-11) it is fixed with the Warehouse District's season: queue item `so-warehouse-unlock`.

The cargo bot and courier bot are open from the start. Saves: unlocks derive from `missionsCompleted`; each unlocking mission id must be in `TS_MISSIONS` (`tpcatalog.ts`) to reach the Reddit build. The eight built ones are there (and `kart-winner`).

**Housing.** Two halls are on (2026-12-31): the **Drone Hangar** (`FLEET_HALL_F8`, Flats block 0,7, the delivery drone's lane) and the **Heavy Yard** (`FLEET_HALL_F4`, the Warehouse District plan block between the Crate Yard and Kickstand Works: semi, garbage truck, dump truck, sweeper). The city plan map marks exactly those two (blue) and every charging depot (numbered badges); nothing else. Still off (`FLEET_BAYS_BUILT = false`, Sir 2026-11-05: "placed very poorly"), and so not on the map: the boathouse (F2b, harbor basin), the Marina road bays (F3: shuttle, robotaxi, pod), the site shed (F5: forklift), the airfield hangar (F7h: air taxi, heavy-lift drone). The planes have no hall and no kit at all (`planeHangar` is named in `FLEET` but not in `BAY_SPEC`), and no flight controller (P9). With no bay a vehicle starts at a charging station; boats are put on the harbor basin off the boathouse's front instead (`fleetBoatLaunchAt`).

**Seasons (already in the game).** `SEASON_ONE_FLEET` = Gideon, the delivery drone, the survey boat and the patrol robot; every other vehicle is held as "a later season's" (`F.later`; the Fleet tab shows "Comes in a later season"), the warehouse robot as "the Warehouse District's season". The Getaway, Sunset Salute and Feeding Time still run, but lend or only bring the vehicle rather than hand it over. `so-contest-day` (the garbage truck's mission) is dropped from the queue.

**Fit.** The polish changed sizes since the halls were drawn. Checked against the defined lanes:

| Vehicle | Size (long x wide) | Lane today | Fits? |
|---|---|---|---|
| Air taxi | 392 x 392, 230 tall | hangar lane 440 | yes |
| Delivery drone, heavy-lift | 240, 328 | hangar lanes 360, 480 | yes |
| Survey boat | 560 x 202 | boathouse lane 300 | yes |
| Water taxi | 880 x 317 | boathouse lane 400, hall 1008 deep | yes |
| Semi, garbage, dump, sweeper | 780, 410, 420, 300 long, 108 wide | heavy hall, 210 per lane, 1656 deep | yes |
| Shuttle, robotaxi, pod | 380 / 214 / 196 long | Marina road bays | to re-check against the first deck's 150 clear (the shuttle is 176 tall) |
| Delivery plane | 392 x 660 span | none | needs a lane of 700+ |
| Cargo drone | 568 x 840 span | none | needs a lane of 900+ |

**Ambient fleet.** Section 5 of the redesign (unlocked vehicles working in town) is not built: the `ambient` field on each `FLEET` entry is data only.

## 2. Housing follows the unlock (Sir, 2026-12-31)

The rule: the mission that unlocks a vehicle is in the hood/slice that will house it. Checked against what is built and what is planned (the hood of a mission not yet built is where its named place stands):

| Vehicle | Unlock mission, where | Home today / planned | Match |
|---|---|---|---|
| Delivery drone | Lighthouse Run, Pelican Harbor (Flats, Season 1) | Drone Hangar, Flats 0,7 (built, on the map) | yes |
| Survey boat | Harbour Survey, Pelican Harbor (Season 1) | boathouse, harbor basin (off, not on the map) | yes, not built |
| Gideon, patrol robot | Brew & Bolt; Vista Ridge post (Season 1) | charging depots (on the map) | yes |
| Robotaxi, shuttle | The Getaway, Sun Deck; Sunset Salute, Veterans Memorial (Flats) | Marina Parking road bays, Flats (off) | same hood, not built |
| Water taxi | Feeding Time, Sunset Pier (Flats) | boathouse (off) | yes, not built |
| Heavy-lift drone | Letters on the Hill (Flats) | airfield hangar (off, not on the map) | same hood, not built |
| Sweeper | Sunset Salute, Veterans Memorial (Flats) | Heavy Yard, **Warehouse District** | **no** |
| Garbage truck | Contest Day (dropped from the queue) | Heavy Yard, Warehouse District | **no mission** |
| Dump truck, semi | Topping Out, Moving Day, Mirador Heights (the redesign put it in The Bluffs) | Heavy Yard, Warehouse District | **no** |
| Forklift | Topping Out, Mirador Heights | shed at Lagoon Market Hall, Flats (off) | **no** |
| Warehouse robot | Warehouse District's season (Sir, 2026-12-11) | no depot marked there | planned yes |
| Air taxi | Fire Watch, Sierra Palma lookout (foothills) | airfield hangar (off) | **no** |
| Delivery plane, cargo drone | Air Mail (Mirador Heights), Lookout Supply (Sierra Palma lookout) | no plane hangar exists | **no** |
| Delivery pod | Beach Fest, Driftwood Beach Club | Marina Parking (off) | to check |

So only the Season One four and the boats line up. The Heavy Yard is the one that breaks it: it is built in Season 2's hood but its four vehicles unlock in the Flats and at Mirador Heights. To follow the rule each hall is sited in (or each mission moved to) the hood of the vehicles it holds, and every planned hall goes on the city plan map as soon as it is sited, built or not (queue item `fleet-housing-by-slice`).

## 3. The plan

**Principle: housing and unlocking are one thing.** A vehicle's bay stands in the world from the start, shuttered and dark; finishing its mission lights the lane, rolls its door up for the first time and the vehicle pulls out. That is the "town fills with your fleet" idea: you can see what is still to earn.

**Phase A: re-site and switch on the bays, few at a time.** Not all six at once (that is what went wrong on 2026-11-05).
1. **Boathouse (F2b)**, since boats now live on the water: it gives the water taxi and survey boat their slipway start, and the dynamics already work from there. Also removes today's "launch spot in the basin".
2. **Sun Deck Airfield Fleet Yard**: F7h hangar (air taxi, drones) plus F4 heavy hall and a new plane lane set. One compound, one gate, the airfield already being the fleet's air home.
3. **Marina road bays (F3)** for the robotaxi, pod and shuttle, after the height check.
4. **Site shed (F5)** last; it is the forklift's only home.
Each: one kit change at a time, a screenshot in the world, and a perf pass (cached halls, only the doors and the vehicle live).

**Phase B: the planes' hangar.** A `planeHangar` kit (lanes 700 and 900 wide, big doors) beside F7h, and a taxi route to the field. Held until the planes have a flight controller (P9); until then the two planes stay parked in their lanes, door shut, unlocked but not drivable.

**Phase C: the unlock ladder, mission by mission.** Turn `FLEET_TESTING` off once three missions that unlock something are playable (the redesign suggests Lighthouse Run, The Getaway, Night Watch: all three are built, and five more since, so the lock can flip now). Locked cards read "Coming with <mission>" for the eight vehicles whose missions are not built (after the amr id is fixed). Build the unbuilt missions in the order of what they hand over and what is ready:
1. ~~Harbour survey and Feeding Time~~ built (survey boat, water taxi).
2. Fire Watch (air taxi; the door and rider drawing exist, the riders are not wired).
3. Air mail to Mirador, Three lookout supply runs (planes; after P9).
4. Number 4, Beach Fest, Contest Day, Topping Out, Moving Day (the ground vehicles).
Each mission id goes into `TS_MISSIONS` with it.

**Phase D: the ambient fleet** (redesign section 5), per class as each unlocks, always the vehicle he drives replacing one of its kind. Water first (the taxi crossing the harbor, the survey boat in the basin), then air corridors, then road schedules.

## 4. Decisions for Sir

1. **Flip the lock now?** Eight unlocking missions are built; eight vehicles would show "Coming with ...". Or stay unlocked a while longer.
2. **One Fleet Yard at the airfield, or a base per hood?** The redesign spreads bases over every hood; only the Flats exists. This plan builds the Flats' four only.
3. **Boats: build the boathouse next** (Phase A.1), or keep launching from the basin?
4. **Mission order** in Phase C (the boats' missions are built now): Fire Watch and the air taxi's riders first, or a ground-vehicle mission (Beach Fest, Contest Day, Topping Out, Moving Day)?
