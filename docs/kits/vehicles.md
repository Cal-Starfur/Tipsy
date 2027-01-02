# Kit 6: Vehicles (contract v2)

**What this covers:** `vehKit`, the vehicle drawers called from `drawProp`, collision, wheels, shadows, and the rule that every vehicle is one of ours.

**Evidence:** 122 past corrections.

**Checker:** `--kit vehicles`.

**Every vehicle is one of ours** (Sir, 2026-11-01, the training yard's hand-drawn 1950s pumper: "this is not our fire truck. you need to build but use things that exist if we already have them"): a parked, displayed, retired or story vehicle anywhere (a plinth, a showroom, a lot, a yard) is drawn with the game's own vehicle art, `gameCar(a, b, z, fdir, seed, kind)` with one of the existing kinds (the Fleet list in `index.html`: firetruck, laddertruck, boxtruck, ...); never a one-off look-alike. If no kind fits, add a kind to the vehicle art so the street can use it too.

| ID | Rule | Ev | Status | Check |
|---|---|---|---|---|
| V1 | **No vehicle pops.** Layout decides what exists, before any culling. | 4 | part | ✅ (the traffic list rules out parked/moving switches) |
| V2 | **No vehicle fades.** | — | C (`hospAmbVanAt` fades) | ✅ |
| V3 | **Collision is the full footprint** (length × width × facing) from one `vehicleSolid(kind, x, y, dir)`. | 4 | C (the ±48 × ±112 box is hand-copied at 5 sites) | ☐ parked-car hitbox |
| V4 | **Our vehicles only:** every vehicle is a `vehKit` body with livery, and every Tipsey-style robot is `drawBotBody`. | 19 | C | ☐ static |
| V5 | **Faces, near wheels and bumpers come from normals.** The shadow is the footprint, turned with the vehicle. Added parts sort far to near. | 18 | part | ☐ pose sweep |
| V6 | **Vehicles never overlap anything.** Moving bodies yield hull to hull. A moving lane clears parked bodies by ≥ 84. No vehicle stops on a person, a zebra, the pavement or a drive mouth. | 18 | C | ✅ overlap census |
| V7 | **Wheels sit flush outside the body or inside an arch.** | 7 | C | ☐ |
| V8 | **Size from constants:** `CARC` 225 × 90, `BOAT_SC` 2, bays 120 × 260. | 11 | C | static |
| V9 | **Heading and pose are continuous.** A cached sprite is used only at its exact heading. | 4 | part | ☐ |
| V10 | **The kit chamfers every prism** above `CHAMFER.min` (18). | 5 | K | — |
| V11 | **Wells and cockpits are openings with far walls**, and occupants sit inside them. | 7 | C | eye |
| V12 | **Looks are seeded from identity**, never from position or time. | 2 | C | ☐ |
| V13 | **Hatches and doors are shut while moving**, and the service hatch is on the kerb side. | 3 | C | eye |
| V14 | **The autonomous fleet** has Tipsey's face at the front only. | 8 | C | eye |
| V15 | **Wheel phase advances from distance travelled.** | 3 | C | eye |
| V16 | **Vehicle art reads its frame's handedness.** | 2 | C | static |

**Approved values:**
- `CARC` 225 × 90 (chassis 42 + cabin 48, wheel radius 24).
- Flatbed and beer truck: 280 long.
- The 18-wheeler with an open flatbed trailer, `semiflat` (Sir, 2026-11-02, Letters on the Hill: "it should be an 18 wheeler with a flat bed open trailer"): `RIGS.semiflat`, the semi's tractor and running gear (780 long, 104 wide) with the box swapped for an open deck (`body: "flatdeck"`: planks on the frame, a headboard toward the tractor, stake pockets and a rub rail, landing gear, tail lights, the underride bar). Its deck's span and height for a load: `rigDeck('semiflat')` = a -388 (rear) .. 106 (headboard), h 64, in the rig's frame (a along its heading from its middle). In the vehicle picker as "Semi with flatbed trailer"; the street can use it as any RIGS kind.
- Every truck with a trailer bends at its hitch (Sir, 2026-12-28: "lets fix that globally so all the big trucks with trailers have that"): `semi`, `semiflat`, `carcarrier` (and the driverless `avsemi`). Whatever drives one down a way uses `rigOnWay(kind, pts, s)`: the cab's axles on the way, the trailer rolling after its kingpin (`rigJoint`, `rigTrailStep`). Draw it with `drawProp(..., { trail, steer, load })`: `trail` the trailer's own heading in quarter turns; `load(g, x, y, fdir)` draws what rides on it, on the trailer's own pose. Never move one as a straight 780-long piece.
- Gap from a moving lane to parked bodies: 84; between opposing cars: 150.
- Bays 120 × 260, aisles 240 (`PARK_LOT_BAY`): two rows parked back to back stand a bay (260) apart, centre to centre -- a pickup draws 124 behind its middle (Sir, 2026-12-22: Marina General's middle rows were 240 apart and Marina Parking's roof's 225, tailgates in each other).
- Kerb parking keeps clear of the kerb row's hydrants (90, bumper to hydrant) and tree grates (the grate's half: no body alongside its frame): `KERB_PARK.clear`, read off the frontage's own furniture (`kerbClearOf`); a slot beside one is never parked in or pulled into.
- The street plan's kerbs have parked cars by the same rules (`PLAN_PARK`, `planKerbCars`: streets.md SP25).
- Drawn body sizes (h 2-45, measured off `drawProp`): car 230 × 92 (102 with mirrors), truck (pickup) 240 (its tailgate 124 behind the middle; `vehLen` says 225), crewcab 287 (272), towtruck 354 (300), fueltruck 422 × 122.
- Exemplars:
  - the crew van giving way (126927d);
  - flush tyres (7fea604, 5c87e06);
  - truck tyres in arches (ffc65a0).

## Known kit flaws
1. **No `vehicleSolid`.** The parked-car box is hand-copied 5 times and ignores kind and facing.
2. **No shared yield service.** Traffic, the crew van, the rescue van and the riders each avoid on their own.
3. **No flush-or-arch guarantee for wheels.**
4. **`drawBotBody` draws into `this.g`.** The ambulance van fades.
