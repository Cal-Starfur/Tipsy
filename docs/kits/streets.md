# Kit: The street plan -- a real street graph for the city as it opens (contract v0, new)

**What this covers:** THE STREET PLAN in `game/index.html` (`STREETPLAN`, `streetPlan()`, `spMapPaint`). The lattice (`grid.nodes`,
`grid.edges`, `conn[4]`, `blockByIJ`) stays where the city is already open; everywhere else the streets come from one plan laid on the
land, as a real graph: any angle, roundabouts, blocks of any shape.

**Evidence:** Sir, 2026-12-16: "Our map needs to not all be a grid we need angles streets and round about too"; the hood-by-hood designs
were rejected ("dont follow anything cohesive ... or follow the lay of the land at all"); the terrain plan was taken ("lets use this idea
to make the city more real when it expands"), as a real street graph rather than a warped lattice. Proposal page: the artifact
"Angled streets and roundabouts".

## The plan's rules (one set for the whole city, never per hood)

| ID | Rule |
|---|---|
| SP1 | **The open city keeps its lattice.** The Flats and every slice in `SP_LATTICE` (the slices open or opening through missions on 2026-12-16) are untouched. Everything else is the plan's. A slice added later is built on the plan, never on the lattice. |
| SP2 | **One field, read from the land.** The streets follow a direction field: the grid's axes on flat ground and near the lattice (so streets carry on from it), along the contours of `topoZ` on slopes, along the Palma near its banks, and round two old centres (Founders Square at the river bend, the harbour at its mouth). |
| SP3 | **Avenues first, on the broad land** (heavier smoothed height), about five blocks apart; streets fill between at about a block, fewer straight up a slope the steeper it is. |
| SP4 | **The river is crossed only by avenues** (a bridge each); a street stops at the bank. |
| SP5 | **A roundabout where two avenues cross** at a real angle (not a glancing one), at least 4.5 blocks from the next. |
| SP6 | **Fixed to the world.** The plan is a pure function of `topoZ`, `RIVER_NODES` and `SP_LATTICE`: never time, never the save. Change one of those and the plan moves -- check the map. |

## Stages (each ships on its own, behind `?streets=1` until stage 6)

1. **The plan in the game** -- generated from the terrain, a planar graph (nodes at every crossing, edges as polylines), drawn on the map. *(2026-12-16)*
2. **Ground** -- asphalt, kerbs, sidewalks and crossings of the plan's edges in the ground cache (bend: through `W`, laid in lengths, BD1/BD4); roundabout islands. *(2026-12-16: `spCarve` takes the lattice out of the plan's cells, `spGroundPaint` lays walks, kerbs, asphalt and rings after the lattice's; the rim is a street only where the lattice still has one; every arm runs through its ring's walk)*
   **The Flats' street, along curves (2026-12-16, Sir: "it should feel the same as the flats but just with curves")** -- every piece
   of the Flats' street kit, the same drawers, bent along the plan (`plKit`, `spGroundPaint`):
   - **Kerb lines** (`plFaces` -> `plKerbLoop`): each block's middle line offset to its paving edge, mitred, a dead end rounded, a
     turn over 0.3 rad filleted (`PL_KERB_R`); where a side is shorter than the street is wide the offset folds, and where the
     block pinches it splits: `plUnfold` cuts each loop at its crossings, keeps the loops wound as the block, drops the folds and
     any spike. The stone is `kerbPath` (joints every T2), laid in short near-straight pieces (its top is one fill a piece: a long
     sweep in one piece fans across the bend).
   - **Asphalt and its wear** (`roadAsphaltPaint` through `plCurveS`, a scene bent along the street; `roadJunctionPaint`,
     `roadRoundPaint`), the **gutter** (pan, grime, lip, joints), **centre dashes**, **bike lanes** (BIKE_LANE), **zebras and stop
     lines** a set-back past each junction's corners on every arm (none inside another junction's box), **ramps** (the city's
     `sidewalkend`, at any facing: `drawProp`'s `cont`), cut kerbs with **flares**, ring **islands** (stone, raised lawn).
   - **Collision**: `planSurface` (the stone a wall, the ramp mouths open: `plRampMouth` in `owAtRampMouth`).
   - **Street furniture** (`plFurniture`): the Flats' kerb row and strides -- lamps (arm over the walk), palms or the hood's street
     trees half a stride off them, hydrants (55%, 35% burst), a bin now and then -- off the pads and the junction corners; served by
     `cityFurnitureNear` (drawn, hit, harvested as the city's) and drawn by `queuePlanFurniture` through the blocks' own per-prop pass.
   - `spCarve` takes every lattice street out of the plan, a park-swallowed one too (from `_allEdges`: `worldgenReconcile` gave
     those back).
3. **Routing and GPS** -- `generateRoute`/`segs` and the GPS walk run on the graph's edges (polylines, not axis runs); addresses on plan edges. *(2026-12-16, the GPS: `gpsPlanNet` -- a corner in every angle of a junction, both walks of every street, crossings over every arm, the ring's walk round a roundabout -- hooked to the lattice where they meet; A* straight-line when the plan is on. Routes and addresses still to come.)*
4. **Driving and collision** -- `surfaceAt`/`classify` read the plan's road and kerb polygons; Tipsey's lane offsets along a polyline. *(2026-12-16: `planSurface` -- road, kerb stone, curb band, walk, a ring's island 'park' -- in `surfaceK` and `grid.classify`.)*
5. **Traffic, signals and crossings** -- cars on the graph (roundabouts give way, no signals there), people on its sidewalks. *(2026-12-16, the cars: `spTrafficWalks` drives every block round on its right (a face of the graph, its middle line offset TRAF_LANE right, corners Chaikin-rounded, dead ends U-turned, rings driven anticlockwise on the map), as "pline" segments at any heading, at `outerSpacing`. The junctions, 2027-01-01: signals, giving way and people over the crossings, SP21.)*
6. **Lots and buildings** -- blocks are the graph's faces; lots cut along each face's street edges, buildings placed square to their own street. Then the flag comes off and a slice that opens is laid on the plan. *(2026-12-16, the blocks: `plBlocks` -- each face inside its kerbs, set back the walk's width (as a lattice block is its cell less road and walk), simplified to straight FRONTAGES (`{ox,oy,dv,rv,len,m0,m1}`, as `blockEdgesOf`'s, with corner margins), rolled housing / park / commercial by thirds (a pocket too small for a house row a park); a face the river or sea runs through is left the quay's paving (`plWet`). Their ground is an unbuilt lattice block's -- a housing yard's lawn, a shop yard's pavers or brick (never the service yard: its apron saws on a slanting side), a park's mown lawn with up to four walks from its longest sides to a plaza -- through the same fills, clipped to the outline a triangle at a time (`plTriangles`, `planBlockGround`). `surfaceK` reads them as the lattice's (`plBlockAt`: building or park). Still to come: their props (benches, picnic tables, parked cars), then houses and shops on the frontages once the hoods are authored.)*

**Check (stage 1):** boot with `?streets=1`: no page errors, the map shows the plan over the closed slices, the lattice where open; with no
flag the map is as it was.

## The curved river (Sir, 2026-12-16)
With `?streets=1` the Palma River follows `RIVER_COURSE` (traced off Sir's line on the city map) instead of the lattice's `RIVER_NODES`:
a `river` line of the plan's graph (blocks front its quays; the traffic and the GPS skip it), the valley's floor (`riverValleyD`), and
drawn by `rcRuns` / `rcPieces`: straight mitred reaches, the water laid over the channel's opening with the far wall over it (so no bank
is re-laid over sunk water), and every street over it a bridge -- a parallelogram deck along the street, parapets on its edges, its kerb
straight across (`plKit().bridgeKerbs`). A street that only reaches the river is trimmed back to a round end at the quay; near the hills'
and the mouth's ends streets stop at the bank (their bridges are the lattice's).

## SP7: blocks evened out (Sir, 2026-12-16)
"we have some shapes that are divisible in the new map and some of the roads seem really wider then they should be". After tracing, the
graph is cleaned: a face over 1.9 block² gets a street cut across its long way from its deepest point (on the grain where the grain runs
near that way; rebuilt, up to 6 rounds); a face under 0.3 block² (two streets close together -- the paving between reads as one too-wide
road) loses its shortest plain street side (never an avenue, the river, the rim or a cut), and short loose stubs go. Only the Flats keeps
the lattice (SP_LATTICE); Boardwalk and University are laid from the plan.

Then (Sir, 2026-12-16: "i want the blocks to still be closer in size"): the target is a Flats block, 1 block² between street middles.
A face over 1.4 block² is cut (up to 10 rounds); a face under 0.55 block² joins the neighbour that makes the smallest block, and only
across a street joined at both ends (never one that leaves a street hanging); any street left hanging inside a block goes, whatever
its length (it hooks the block round it). Median block 0.94 block², 80% between 0.62 and 1.32 (was 0.51 to 1.61).

## SP8: bike lanes round a bend (Sir, 2026-12-16)
"we need a helper for the bike paths so they dont cross over in the near corner and disconnect in the far corner". `plBikeBend(KT, st, end)`:
where a street bends at a node between two streets (no junction), each side's bike lane goes round as one piece -- both streets' lanes
cut back by the same length and a corner piece (green and both white lines) laid along the bend's mitre (offset t, left of the way
through, meets the other street's at node + m*t). No piece for a hairpin, a bend too short to hold its cut, or a bend inside a junction's
box (`KT.junctions`).
`plBikeClear(KT, st, skip)` (Sir, same day: "we need more bike lane helpers here too"): a lane is laid only in the runs that stay off
every other street's road (a shallow fork, a knot of close junctions), each run at least BIKE_LANE.min; a corner piece only where the
lane reaches it and it stays clear. Any new lane-like paint on the plan's streets (a stripe, a band) goes round a bend with its `piece(ta, tb, cut)`.

## SP9: overpasses (Sir, 2026-12-16)
"some of our round about can be overpasses we need to introduce roads that go over other roads overpass style" -- a plain flyover, no
slip ramps, 7 of them. `OVERPASS`, chosen in `streetPlan`: a square four-way avenue crossing (sin > 0.8) with room for both ramps
inside the plan (1.2 blocks clear) and off the river's valley, no other roundabout on its span, 6 blocks from the next; the straighter
avenue goes over. Its height along the avenue is `overpassZ(d)`: the deck's road 390 up (330 clear) over the road below and its
pavements, down a 12% ramp each side. A street meeting the avenue where the ramp is under the clearance is cut, junction to junction
(never left hanging at the wall); one meeting it higher, and the avenue below, pass under: those crossings stay nodes of the plan
(its blocks are faces) marked `node.over`. `P.overs`: each one's span in world units, for its deck.
Stages: 1 the plan (this); 2 the structure drawn (deck, ramps, walls, shadow; the crossing no junction); 3 Tipsey, the cars and the
GPS on and under it.

## SP10: the Flats as part of the map (Sir, 2026-12-16: "The new map makes the flats look silly like it's not part of this map")
Nothing in the Flats moves; the plan round it meets it as a real city would.
- **Map style.** The Flats are drawn as the plan is: streets as road-wide lines along the lattice, blocks coloured by what they hold
  (houses, shops, park), the same sidewalk rim. No grey "built" plate.
- **A street ending on a rim street (2026-12-31; "end of road cuts into the side walk")**: the plan's asphalt (street strips, the disc at each node, rings) is laid AFTER the lattice's gutters and kerbs, and past
  the rim those are never laid again, so every piece of it goes through `spOffLattice`: cut back to the gutter's lip of whatever the lattice keeps (`spLatticeHold`: its cells and the ground off the map). Lay new plan asphalt with `road(pts)`, never a bare quad.
- **Where streets run together** (Sir, 2026-12-31: "This interaction is off fix it and then find other places with this issue"): two streets meeting at a sliver,
  or running nearly side by side, fold a face's kerb out over the road. `plKerbOff` finds such a face (its kerb anywhere in the union of the roads, along its lines and
  not only at its corners), and `plKerbTrace` traces the real edge of the asphalt instead; a piece too small to stand on is paved (`P._fills`). A block whose lawn
  folded out the same way takes a traced outline (`plBlockOutline`), or goes if it is all sidewalk. It takes seconds, so it is baked: after any change to the
  streets run `node tools/bake_homes.js` (twice if it says so); `--check` fails if any kerb is worked out live. Signs, lights and crossings there need pavement
  under them (`planPosts`, `planCrossings`, `X.ok`).
- **Round a roundabout, never over it** (Sir, 2027-01-01, cars over the grass by Quarterdeck: "Yes fix it"): a traffic loop is cut by the ring's own circle (`spRingRound`), every time it comes inside it, never by the ring's middle
  point: a loop may pass one ring twice, and a street may fork inside it. After any change to the streets or the traffic `node tools/review/traffic_roads.js` must PASS.
- **No sharp kerb corners** (Sir, 2027-01-01, Quarterdeck's point at the roundabout: "This steet edge is funky what going on can we find more like it and fix them"): a kerb corner is always a curve. `plKerbNose` rolls a
  circle into each: on the block's side for a block's own point (`PL_KERB_R`; the tip past it is road), on the road's side (the street's half width) for the outside of a bend, so the kerb goes round with the asphalt and
  leaves no dead pocket. What is left with no road over it and no kerb round it is paved as road (`plKerbGaps`, baked: `PLAN_GAP_BAKE`, by `node tools/bake_homes.js`). Only the stone's line: blocks are laid from
  `plKerbLoop`. After any change to the streets `node tools/review/kerb_corners.js` must PASS.
- **The seam.** Every Flats street carries on out into the plan: each lattice street end on the Flats' rim seeds a street square to the
  rim (`flatsRun`, spaced as the Flats are). The field squares up by the Flats and eases to the land's grain over `STREETPLAN.ease`
  (2.6 blocks); hills turn it only past that. The rim counts as a street of the family running along it, and other plan streets keep
  0.8 block off the Flats, so nothing hugs it. An avenue never runs alongside the Flats: it ends 0.8 short and is never joined round
  along them. Within 1.5 blocks of the Flats no face is split (the carried-on streets make the blocks there), and a carried-on street
  is never the side a small face loses. A loose end joined to a street goes a hair past it, so the two truly cross.
- **Avenues through the Flats (paint only).** `streetPlan().aveFlats`: one avenue across and one down are carried through the Flats
  along their own streets (inside, never the border) -- the carried-on street that reaches an avenue is marked `ave` and the lattice
  street right across is the avenue's line on the minimap. In the street the Flats are unchanged.
- **Overpasses** are picked to keep the most of them: of the crossings that can go over, the one crowding out the fewest others first.

## SP11: bike routes, not every street (Sir, 2026-12-16: "we want to cut bike lanes to only specifc bike routs it doesnt have to be every street in the city")
The green lanes (BIKE_LANE) are painted on the routes only (`BIKE_ROUTE`): on the grid, every third street each way (lattice lines at
`at` mod `every`: in the Flats lines 1, 4 and 7); in the street plan the avenues, and each grid route carried on out of the Flats until
it meets one (`e.bike` in `streetPlan`). A corner piece round a bend is laid only where both streets are routes.

## SP12: no dead-end stubs (Sir, 2026-12-17: "i dont like these dead end stubs on our streets")
Two lines laid over the same stretch (a join along a street, a split laid twice) made two edges between the same two nodes: one street to
the eye, but a dead end behind it was no longer deg 1, so the stub clearing missed it and it stood in the block as a knob. `graphOf` keeps
one edge per pair of nodes (a second as long, or either under 0.3 block, is dropped), and a line folded back on itself (its ends under
0.3 block apart and under 1/2.5 of its length) is no street. The only loose ends left are at the river's quays and the city's edge.

## SP13: no stacked streets, no lost blocks (Sir, 2026-12-17: "make sure that places like this where the streets stack up arnt an issue")
- A face narrower than `THIN_W` (0.32 block: twice its area over its rim) is a strip between streets laid side by side: it loses its
  longest street side, whatever kind of street that is (an avenue, the river and the rim stay), and the stubs left are cleared.
- The kerb: only a real turn back (over ~166 degrees), or a sharp corner turning into the block, is rounded as a dead end; a sharp corner of
  a block is mitred. Before, any corner under 53 degrees was rounded and turned the block inside out, losing it.
- A kerb loop must lie inside its own face: a piece a sharp mitre folded out over the street is no block (it drew lawn across the road).
- Faces left without a block went from 193 to 87; no block outline crosses itself.

## SP14 The plan's parks (Sir, 2026-12-17: "yes put them in the game")
Each hood of the plan has `PLAN_PARKS.per` (8) dedicated parks, as the Flats do (`plParks`, run at the end of `plBlocks`): whole blocks
that are deep (2.5 house depths across and more) and compact (4πA/P² > 0.3), spread farthest apart across the hood with its two landmark
blocks counted as taken. Each is named from the hood's `parks` list (Little Harbor adds Breakwater Green and Net Loft Park); a name a
lattice park outside the plan holds, a landmark park's name, or a `PARK_LANDMARKS` name is skipped. Only they are parks: every other
block the roll made a park is housing. They take the park ground (mown lawn, walks, plaza), green on the minimap with a pin and name
(the lattice's plain park pins under the plan are left out), and a search row each. The site map reads `b.park`.

Each is dressed (THE PLAN'S PARKS, DRESSED: `pkOf(b)`, one seeded layout a park, kept on the block). A centrepiece on the plaza by its name
(`PK_NAMED`) or its hood (`PK_HOODS`: theme, palms, greens, blooms, centrepieces, places); one to six places on the lawn by its size, each with
a path from the nearest walk; then benches, lamps, bins, beds, trees and shrubs on what is left. The plaza takes its size from the centrepiece
with 92 clear round it (`PK_CLR`). A walk ends only where there is pavement outside it. Where the block's middle is off the lawn or hard on
its edge, the park's middle is the deepest place in it. Nothing tall stands just in front of a centrepiece or a place. Solid: `pkSolidAt`.
Gantry Cemetery, the gaps, the edge lands and the fairgrounds are not dressed here. A mission put in a park clears its own ground: leave
`pkOf` null for that block, or drop the pieces it stands on.
- **Swings and water in every park (Sir, 2027-01-01: "address the parks with trees and what not. Swing sets in some fountains in some")**. Before its other lawn places each park gets a swing set (`swings`, or the smaller `swingsmall`: children on it 8 to 20, the seats live, on wood chips) or water (`fount`, a stone fountain in a gravel round; `splash`, a splash pad, first choice in Scooter Row, Warehouse, Little Harbor and Sugar Hill), turn about by the park's number so every hood has both; a big one has both itself. Trees and shrubs stand about a third thicker. A park too small for either keeps its centrepiece.
- **The empty lots** (`PK_LOTS`, `pkLot`): a plan block kept for something not built yet is planted meanwhile -- lawn, trees round its edge and in clumps, shrubs in flower, two benches facing the street, clear of a unit for lease. Building on one: take its name out of `PK_LOTS`.
- **Veterans Memorial Park, in the Flats** (`PK_VET`, `pkVet`): a fountain on the island of each turnaround, swing sets on three lawns. Its spots were measured clear of the walk, the planting and everything solid: measure a new one the same way.

## SP15 The river's branch (Sir, 2026-12-17: "can we add another branch to the river here?")
`RIVER_BRANCH`, traced off his line on the site map: from one of the river's own points, (19.99, 14.15) -- the confluence -- south-west
across Warehouse Dist. and Meridian Hts. to the city's west edge at (0, 22.4), leaving straight along its row. `riverCourses()` is every
curved course (the river, then the branch); the valley, the plan's field, its graph (the river is cut at the confluence: its node the
branch's first), the stopping of streets at the bank, `rcCourseSegs` / `rcCourseDist` and the reaches (`rcRuns`: each course's own,
marked `ci`) all take every course. At the confluence (`rcOtherD`, `rcOpen`) the river's bank -- wall, coping, railing, quay furniture --
opens for the branch, and the branch's banks start at the river's. A dead end left reaching into a channel is drawn back to its quay,
and a stub left over the water is gone first. THE WEST MOUTH is the south mouth turned west: the west street bridges it, then through
the rim's verge (the promenade crosses on a footbridge, `grid._riverFootW`, the verge's lawn cut round it), under the boardwalk on a
timber bridge and through the sand to the sea (laid west to east: `west`, the sand run `seaAt0`); the dunes keep off its cut.

## SP16 No bare paving round the roundabouts or along the Flats (Sir, 2026-12-17)
"i dont like the grey circle around the rotarys .. and there is a grey boarder from the flats into the rest of the map"
- A face's kerb loop takes its winding from the face itself (`plKerbLoop` hands `plUnfold` the face's sign): round a roundabout the raw
  offset folds back over itself so far that its own sum turned over, and the block was thrown away as a fold.
- A face too narrow for its kerbs (its deepest point nearer than `THIN_R` 0.3 block to a street middle) is a strip as SP13's are and
  loses its longest street side.
- A rim with no lattice street on it (`spCarve`) still closes the plan's blocks: kept in `P.rimGone` for `plFaces`, its half width
  `-SIDEWALK_W`, so the block runs to the cell's edge.

## SP17: overpass stage 2, the structure (Sir, 2026-12-17: "lets do the overpass decks in game")
Each overpass in `P.overs` is drawn along its avenue in its own frame (s along from a ramp's foot, t across): `spOverGeo`.
- **Ramps** are a walled embankment from the ground to the road (`overpassZ`): retaining walls with joints every `OVP_LOOK.joint`,
  a concrete barrier each side (`OVP_LOOK.bh` high, `.bt` thick), its ends capped at the ramps' feet.
- **Each ramp starts clear of the junction it leaves** (`spOverFeet`): past its corners' kerbs, its crossing and stop line, and
  `OVERPASS_FOOT.pad` of plain road on, the ramp a little steeper to make its height (`spOverZ`; `fA` / `fB` in from the span's ends).
- **The span** is a slab `OVERPASS.deck` thick on two abutments. It covers the crossing and its pavements and runs on over every other
  street that passes under it (a node marked `over`) with its pavements, met at a slant reaching further along, so no street runs into a
  ramp's wall (`fLo` / `fHi`). It opens no further up a ramp than 270 stays clear under the slab (`spOverReach`); a street that would need
  more (a slant, far up a ramp) is cut in the plan, junction to junction, as a low one is.
- **Slices, not one piece.** Laid in slices `OVP_LOOK.cell` along, each the whole cross-section (far barrier, road, near barrier, in that
  order), cached (`bcDraw`, key `ovp|id|slice`), keyed in the world queue at the far corner of its near barrier (S3b): a tree or lamp at
  the near wall's foot sorts after it, and the deck's road before its own wall.
- **The deck's road is the street's own art**, never a look of its own: the asphalt's wear (`roadAsphaltPaint`, up the ramp by `zf`), the
  gutter at each barrier's foot as at a kerb's, the plan's centre dashes, and a bike route's lanes on up over it (`plBikeLaneRuns`,
  `plBikeStencils`, shared with the ground);
  on the ground under it the avenue's own paint is kept off (`spOverIn`), its bike lanes running right to the ramp's foot with no stub.
  Two overpasses on one avenue: each of its streets belongs to the nearer (`overLine`).
- **Nothing at its walls.** The plan's street furniture (lamps, trees, hydrants) keeps `OVP_LOOK.clearSide` off an overpass's footprint:
  a lamp's arm or a tree's crown would stand in the wall.
- **No ground road under it.** The avenue going over is taken off the ground from `OVERPASS_GROUND.in` up each ramp to the other
  (its ends dead ends under the ramp, `ovEnd`): the blocks either side meet under it as one, and the street below runs straight
  through on its own kerbs.
- **The crossing is no junction** (`plKit`: no zebras, ramps or box paint at a node marked `over`).
- **Its shadow** (`spOverShadow`, last in the plan's ground pass): the footprint swept away from the light by each edge's height,
  one outline so nothing overlaps and darkens.
Stage 3 (Tipsey, the cars and the GPS on and under it) is still to come; until then they keep to the ground.

- **No seam at the foot** (Sir, 2026-12-17): the deck's barrier stands on the kerb stone's road face (`Wr = ROAD_HALF - KERB_STONE.w`), so its gutter runs on from the ground's; the ground street's end under a ramp (`ovEnd`) is no dead end -- its bike lanes run to the foot, cut where the deck's take over to a unit; the shadow starts 30 in from each foot (laid at 3.6, its end would peep out as a dark line).
- **Two pieces a slice** (Sir, 2026-12-17: Tipsey half under the deck at a foot): the far barrier and the road keyed at the road's far corner (whoever stands on it is painted after it), the near barrier on its own at its far corner (a tree at its foot after the wall).

## On by default (Sir, 2026-12-17: "ok lets get it in the game")
The street plan and the curved river load in every game; `?streets=0` brings back the old grid. Overpasses are drawn but not yet driven (stage 3).

## SP17 stage 3: on the deck (Sir, 2026-12-17: "lets do stage 3 so we can drive on the overpass")
- **A state, not a height**: the open span's ground has two levels, so being on the deck is `ow.ovp` (ovpRideTick, each frame before he
  moves): taken only up a ramp from its foot (|t| < Wr where the ramp is off the ground and not open), dropped at either foot. On it his
  height is the deck's (`ow.ovpZ`, a term of botZ), its barriers stop him (|t| past Wr - R) and nothing on the ground below does
  (blockAt0 asks ovpBlocks alone); off it the ramps' embankment is solid to him but for its foot's road, and the span is open under its slab.
- **Its frame is the curve** (`spOverST`): the lines bow up to ~700 off their chords, so (s, t) is measured along the curve, run straight on
  past its ends. spOverIn uses it too.
- **Draw order**: a slice's road (part 0) over the open span is keyed a hair before its near barrier (part 1), so whoever is under the slab
  is painted before it; on a ramp it keys at the road's far corner. A rider on the deck (Tipsey, a car) takes `ovpRideDepth`: after
  part 0 and before part 1 of every slice round him.
- **Cars** (spTrafficWalks): each deck is an edge of the traffic's graph between the avenue's two ends under its ramps (`ovEnd`), so the
  faces run over it; a seg up a deck carries `ovp` and the walk's `zAt(x, y, s)` gives the deck's height by where the car is along its walk.
  A car on the deck and Tipsey under it (or the reverse) never meet (`ovpApart`).
- **GPS** (gpsPlanNet): a walk along each deck's middle from the corners at one end to the other's.

## SP17: an overpass asked for (Sir, 2027-01-01, the Sugar Hill race's bridge: "If not let's place one in the real city there")
`OVERPASS.sites` lists the ones put up besides the plan's own choosing: `{ at, feet }`, a street up over the avenue it crosses (the first at [35353, 3136], by the drive-in).
  `{ at, dir, flat }` (Sir, 2027-01-01, the night races' bridges: Old Town, the University, Sunset, Meridian, the Market, the Harbor): `dir` the heading of the street that goes over (any street or avenue), `flat` how long its
  deck is level, its ramps as steep as they need be (1300 long at the least, `OVERPASS_FOOT.short`) so the junctions either side stay open. The cut in its street never moves a block (`split`, `plFaces`).
- **Nothing else moves.** It goes up over the finished plan (`spOverSite`): choosing it in `streetPlan` merged the drive-in's and the nursery's blocks and re-rolled shops and homes across the hood. The
  street stays in the graph under its ramps, cut at points it already has and marked `under` (no traffic, no paint); check the blocks and homes before and after: 0 gone, 0 new.
- Its crossing is `over`; a side street that met it at a ramp is `ovT`: only one too near for the ramp to come down short of it (`flat` sites), and it ends as any dead end does, never run into the wall (Sir, 2027-01-01): cut back to a round, kerbed end with the pavement across in front of the ramp (`ovWallEnds`, once the blocks are dealt, as the fairgrounds' streets are).
- `feet`: how far in from each end of its span the ramps start, to clear a bend (a barrier goes jagged round a tight one) or a driveway.
- Cars: where the deck lies only on the loop round the whole town (left out), the shortest way round over it, each way, is a loop of its own (`ovDeckLoop`).

## SP18: kept sites (Sir, 2026-12-18: "lets go one at a time and place them")
A landmark that stood on lattice blocks past the Flats keeps them: its cells go in `SP_KEEP` (i,j), and `spLatticeCell` counts them as
lattice, so `spCarve` keeps their blocks, nodes and inner streets and the landmark is placed as before. The plan is TRACED without them
(`_spKeepOff`), so the rest of the city is the same plan; only after its cleanup does `spKeepCut` cut the site in: every plan street within
0.45 of the site is cut back and run straight onto its rim (ends kept 0.4 off its corners and 0.6 apart, the shorter dropped; an end may be moved along the side at most 0.2 to
keep off a corner -- further, the street is dropped back to its junction: slid far, it left slivers and pinched blocks), the rim is
laid round the site (`kind "rim"`) split at those ends, stubs left hanging are pruned and a roundabout on it removed. A plan street's end on the rim (`keepT`) gets no junction disc or junction
wear of the plan's: the kept site's own lattice street is painted whole across its mouth (the disc spilled over its kerbs): the street runs on from its cut to the
rim in one smooth curve (a cubic: on along its own way, round to arrive square -- never a straight jog to where its end was slid,
which folded its paint into points) and its asphalt is clipped at that street's edge (`ROAD_HALF` off the rim), never laid over it. A border street a
plan park had swallowed comes back in `spCarve`. Check: the plan's edges more than 2.5 blocks from the site unchanged (dump before and
after), the follow-up van sites unchanged, each side's junctions screenshotted in game, and `?streets=0` boots.

## SP19: one edge -- the one that is drawn (Sir, 2026-12-18, Ferris Field: "can we study what was causing all of these issues")
A plan block has several outlines a few dozen apart: its `poly` (the kerb loop simplified, up to 24 off it), the unsimplified kerb loop,
its frontages `fr`, and what `planSurface` answers. Its ground (lawn, yard) is laid through `poly`'s triangles, so `poly` is the edge
the eye sees. Anything that meets that edge -- a fence round a park, a walk running out to the sidewalk, a hedge, a kerb of its own --
takes its line from `b.poly`, never a near relative. And nothing is "hidden under" a layer without checking the paint order: the
plan's paving (`spGroundPaint`) is laid BEFORE the blocks' ground, so a walk run 40 past the edge lay on the sidewalk, not under it.
Before nudging an offset, measure: draw dots through `W` at the line in question (a temporary world-queue item into `scene.g`) and
screenshot them against the edge. The fence was moved four times (-6, -44, the kerb loop) before a measurement showed the lawn itself
was off (BD9).

## SP20: industrial complexes (Sir, 2026-12-18: "take over all these blocks to create a large industrial complex we can keep the roads but they should be closed to regular traffic and industrially gated")
A works that needs more ground than one plan block takes over a group of them: `IND_SITES` lists each by name and an outline (block
units) drawn round its blocks; `indMark` (run in `spCarve`, kept on `P._ind`) takes every plan face whose middle is inside.
- **Its streets stay**, as the plan drew them. A street with the complex on both sides is closed (`e.indClosed`): no traffic walks
  (`spTrafficWalks`), no crossings or kerb ramps at its junctions (`plKit`), no bike lane. One with the complex on one side is its frontage
  (`e.indSide`) and stays public.
- **The fence** runs along each block's own outline (`b.poly`, the edge its yard is drawn by: SP19, in 14) wherever its nearest street is public; along a closed street
  there is none (its sidewalks are the complex's). Its runs' ends are noted with the closed street they stop at.
- **A gate** shuts each closed street where it meets a public one, run straight between the fence's two ends either side, so it never
  stands on a public sidewalk. At a slanting mouth it is set skew, and on a short street its fence may stop past the street's far junction.
  Its road crossing is where the line cuts the street, the fixed palisade over the closed sidewalks either side, the leaf over the road,
  running back on the longer side, behind the line, toward the yard (`indLeaf`), and its motor box there. It eases open when he is within
  640 or in the gap, never while he is airborne (`indTick`), and is solid while shut (`indSolidAt`, with the fence).
- **Lots joined**: a site's `drop` names closed streets to take out (a point on each, block units), gone from the plan before its faces
  are found, so the lots either side are one block (Kickstand Works: the east lots, for the fulfilment centre and its truck yard; the two west triangles, Sir: "lets merge these lots too").
  A lot's fence asks which street it fronts from out where that street's middle is, so an inside corner goes by the street round it.
- **The ground** of its blocks is concrete yard with joints along each block's longest frontage (`indYardPaint`, from `planBlockGround`):
  no lawn. The yards swallow the sidewalks inside the complex (Sir, 2026-12-18): a lot's yard runs out to the road's edge along a closed
  street and to its lot line along a public one (`indMark`'s `yards`, `indYardOf`); the closed streets keep no kerb, gutter or street
  furniture (`indKerbGone`, asked by `plKit`'s kerb `mine`).
- **Its buildings are cut from its lots** (Sir, 2026-12-18: "use its shape to make the building not just rectangles"; Kickstand Works:
  `KWB`, `kwbLayout`): each a band across a lot (`kwbBand`), square to that lot's own street, clipped to the lot's `b.poly` inset by
  `KWB.inset`, so its walls follow the fence; on a closed street the lot runs out over the swallowed sidewalk to `KWB.insetRoad` from
  the road (Sir, 2026-12-19: "lets take that space up for the buildings and the lots": `kwbInsetE`, an edge's own inset), a building's end toward the
  closed streets is squared to its own frame in steps (Sir, 2026-12-19: "these buildings are angled strange again lets square them off":
  `kwbSquareSteps`, strips about `KWB.step` wide, each as far as all of it can come), only its docked steps (the `docks.strips` with the most room) stood back `KWB.dockClear`, the rest `KWB.endClear` from the lot
  (Sir: "i think we are wasting alot of space now"), so the
  trucks at its docks stand wholly in its yard, never in the road (Sir: "we dont want the trailers hanging into the road"); docks on each
  step face. Logistics lead the layout: parts in at the Hall's end by the gate, a covered link to
  Fulfilment, its docks on the closed avenue (`kwbEdgeNear`: the wall nearest the complex's closed streets), across to Dispatch's docks,
  the fleet's charge canopy, staff parking; trailers wait in the drop lot. A building is drawn as tiles of ~360 in its own frame, each
  keyed at its own middle and cached (`kw|<name>|i,j`), its walls only where they turn to the eye (asked of W), its roof a touch over its
  neighbours' (no seams); a sign goes on the longest wall that shows and is not looking at a neighbour, read left to right on screen.
  Staff parking (Sir, 2026-12-18: "we need to improve the employe parking"): a lot that is a long triangle takes its rows along its
  longest side, each row shorter toward the far corner, its aisles opening onto the drive under the canopy; stalls 120 x 240 with side
  lines, head lines and wheel stops, two accessible bays and their hatched aisle at the head of the double row nearest the building, a
  lamp on the double row's head line, about seven in ten taken (`drawCar`, mixed kinds); a row end too short for a car is a scooter
  corral boxed in yellow (the game's own scooter, `drawScooterRider` with no rider).
  Solid via `kwbSolidAt`; the parking, drop lot and canopy paving via `kwbGroundPaint`.
  The Hall's walk-in (`FAC_HALL_IN` on the plan, 2026-12-23): the factory room whole (2320 x 1870), a TURNED ROOM (PK_TURN, as Gantry
  Chapel's) laid straight about the open roller door in the Hall's east end and turned there by the Hall's angle (`kwbHallFrame`). The room
  runs back west and south over the link and Fulfilment's north end and must stay in the yard (W31): its north-west corner against the
  closed street's edge, its south against the south road. So the Hall is deep enough that the door (`KWB.hallIn`: N + 455 from its north
  wall) is in its east end, and that end stands `KWB.hallIn.east` nearer the fence than the lot's line (the way to the door ~110 wide: the
  biggest model's 88 fits). Seen from the street the room shows through the door (`walkinThrough`, called after the shell is queued;
  `bodyClips` in place of the old exterior's foot); inside, whatever the room covers or stands in front over it goes whole (`kwbUnderRoom`,
  `inFrontOverRoom`), the Hall's shell fades (`kwbHallShell`, drawn straight while the room is turned). The security dog walks the Hall's
  south wall to the corner short of the door (`kwbDogQueue`); the room's own view of the old dog is off on the plan (under the room).
- Check: the plan dumped from above (faces, closed streets, fence, gates: every fence end meets a gate post, no gate on a public sidewalk),
  each gate screenshotted shut from outside, a clip of one opening as he drives up, no cars on the closed streets, `?streets=0` boots.

## SP23: the junctions (2027-01-01): lights, giving way, people over the crossings
Every junction of the plan, in every hood (walkers only in Sugar Hill and University). Code: "THE PLAN'S JUNCTIONS" (`PLJ`), just above
`buildWorldCurbRamps`; read off `plKit` and the plan as they are at boot, never written down, so a kerb or block moved takes its posts along.
- **A junction** (`plJunctions`) is a node with three streets or more, or two and more so close that a car could not stand between
  (`PLJ.room`): one box, taken at one go. Its key is "i,j" like the lattice's, i from `PLJ.base` up. Each arm's box edge is as far behind
  its stop line as a Flats box's, so the Flats' `STOP_LINE_D` serves both.
- **Lights** where avenues cross, and by the Flats' own rule where the shops are (`stopNodePick`). The Flats' mast arm and the Flats' clock
  (`signalPhaseAt`): one an approach, at any angle, square to its own street, on clear pavement off the ramps, furniture, drives and
  buildings (`plSignals`). The two arms most in line share a green.
- **Giving way** at the rest: the street that runs through goes, the side street waits at its line for a gap; past `PLJ.patience` at the
  line it gets its turn. No sign says so (the city has none); the stop line does.
- **A roundabout is a yield at every way in** (Sir, 2027-01-02: "No signals at a round about no stop sign it should be a yield"), its own and
  those of any junction merged with it: no signal, no clock, no stop sign, no stop line.
  - *Painted* (`plYields`): a row of white triangles pointing at the driver, across the lane coming in, where the stop line would be (behind the
    zebra, which stays; at the ring's mouth on a short leg; where streets run together at the ring, as near as their lane is clear road). In
    `spGroundPaint` with the other paint. A zebra on a way out of it has no line; bike lanes begin behind the line (`yu`).
  - *Driven*: every car eases to `PLJ.ease` of its cruise from `easeFrom` short of the line, asks for a gap all the way up and rolls in on it: ahead of what
    is coming, or in behind what has gone by (`plJnGap`'s merge). It stands only when something is about to pass. It is not asked for room at its
    way out (elsewhere a car is) while what is on the ring moves: held for that it stood at a clear ring. With someone standing on the ring it is
    asked again, or the ring fills till nobody can leave it. Its turn come (`due`), one standing on the ring off its way does not hold it.
  - *Beside one*: the first junction out of a ring, where a second car at its light would stand back into the ring's box (`PLJ.ringBy`, `ringNear`), has no
    light: it gives way, its side streets with yield lines too (`J.byRing`). Lights further off stay. On the lattice's leftover streets that
    nothing crosses, a stop sign within `PLJ.ringLat` of a ring is not put up (`RING_NODES`).
- **The cars are the Flats'** (`updateSignalHolds`, `updateTrafficSpacing`): a plan loop's boxes are worked out once along it (`plJnSpans`),
  and only where its next box is and whether it may take it (`_plJnGo`) are asked differently. Never a second traffic system.
- **Cars cross** (`plJnDeal`): driven round its blocks every loop only ever turned right, so nothing met. At a share of the junctions the
  ways through are dealt again (straight on, or left at a T), one lane in to one lane out, no loop over `PLJ.loopMax` blocks.
- **No car is left standing in a box, and nobody waits for good** (from a sim of 42 junctions; a new rule here is run through one the same way):
  - a loop that is nearly all one junction's box (`plJnPent`) gets no cars: they would have the box for good;
  - boxes with no room for the car to stand between (`plLink`, by its own length) are taken together or not at all, and a link asks whose turn it is as
    the first does (`due`); a turn holds back only those whose way crosses it (`plJnCross`), and passes on when its car cannot go;
  - it goes in only (but at a roundabout) with its whole length clear past the box, and room before the next line behind all who are bound there;
  - a way that comes round over itself is entered only once the one ahead is past the last place it does (`plJnSelf`; where it comes back out over its own way
    in, two at most: `fit`); a loop through one junction twice is two ways (`plJnSame`);
  - a light asks a car whether it can be out of that one box in time, not out of the ones it takes with it as well (a long truck stood at one for good);
    and one that took a box along with the one before it never holds back the cars ahead of it there;
  - what a car had is dropped once it has been away from Tipsey (`jnSeen`): far cars drive ungated.
- **Walkers** (`plJnFolk`, `PLJ_FOLK`): up one pavement, over the zebra on the same clock (`pedPlan`), along the other side and back. Where
  there is no light the cars wait for them, as at an all-way stop.
- A plan street that ends on the Flats' border joins that junction: its light, or its all-way stop, with the post its other approaches have.
- **All-way stops at the seams** (Sir, 2027-01-02: "Add stop signs"; `J.mode` "stop"). Most streets of the plan come onto the Flats' border street a little way along
  from the lattice's own corner, where nothing of the lattice crosses any more and its stop sign stood in mid street. Within `PLJ.seam` of such a corner the stop is
  the junction's, in full: the Flats' sign on every approach (the border street's too), a stop line on each (its zebra's, or `KT.sl` where there is none), and the
  cars stopping and taking turns by the Flats' rule (`STOP_NODES` has its key). The old corner is no junction (`RING_NODES`).
  - Never by a roundabout (`byRing` stays a yield), nor in a knot of more than three nodes. Where the plan's node is on the lattice's corner (40) it is the corner's stop, as before.
  - A sign keeps off ramps, drives and their flares, and a door's way out (`PLJ.door`); the left kerb by the line comes before the right one far back.
- **No stop where nothing meets** (Sir, 2027-01-02: "Kill the stop signs that have no purpose"; `deadStops`): two streets end to end are one street. Straight on, the corner is
  nothing at all (`RING_NODES`); round a bend (`BEND_NODES`, the Flats' own corners too) there is no sign, no stop line and no turns, but its zebras stay, and cars, riders and
  rigs wait for anyone walking over them (`stopWalkers`). With the plan it is asked last, once the seams have their stops; with `?streets=0` in `buildWorldSignals`.
  A sign of the lattice's own that fell on a house's drive goes back along its street to clear pavement (`plSignals`).
- **A car stood at its stop line is not in the box**, in the Flats as on the plan: counted in, its nose a little over, two or more at one stop waited for each other for good.

## Lost to the plan (audit, 2026-12-18)
With the plan on, `spCarve` drops every lattice block past the Flats (910 blocks to 81), so whatever was sited on a lattice block, node
or edge there is no longer drawn. Found by booting with no flag and with `?streets=0` and comparing (each screenshotted both ways):
- **Kickstand Scooter Co.** (Cratewell Works, 13,11 / 14,11 / 13,12 / 14,12): its blocks are now **Kickstand Works** (SP20), the plan's blocks
  over the old site gated as one complex; its buildings are laid (2026-12-18: the Hall, Fulfilment and its link, Dispatch, the water tower,
  the charge canopy, staff parking, the trailer drop lot, `kwbLayout`); the Hall's walk-in (`FAC_HALL_IN`) and the security dog
  re-sited 2026-12-23 (the Hall deepened for the room, Fulfilment shallower: SP20).
  PINNED (Sir, 2026-12-23: "Everything as far as doors needs a rework ... it's good enough for now"): Kickstand Works' doors (the Hall's
  roller door and its narrow way along the east end, the docks, the gates) are to be reworked together later. (A kept square, SP18, was tried first and taken out:
  Sir, "not sure if i like that we forced this shape into the map".)
- ~~**Sun Deck Airfield, east half**~~ (**restored 2026-12-18** as a kept site, SP18) -- Cargo 9,6, East 10,6, Fire Station 10,5, Hangars 9,7 (Hangar 2), South Apron 9,8 (Boardwalk). The
  terminal side in the Flats (7,6, 8,6, 8,8) stands, its fence ending at bare paving. `AIR`'s runway, cargo, spur, tie-down, fire apron,
  radar, planes, tugs, windsocks and `AF_CREW` (baggage handler, cargo loader, ramp marshaller) are laid at world points past x 28152.
  Heart Run, The Getaway and Letters on the Hill use the airfield (Hangar 1 and the Fleet are in the Flats).
- ~~**Crate Yard Building Site**~~ -- 8,10 (University), the off-road plant's home (`OFF_ROAD`): **restored 2026-12-18** as a kept site (SP18).
- ~~**Gantry Cemetery**~~ **rebuilt on the plan 2026-12-19** (`PLAN_GROUNDS`: the plan block where it stood made its ground, named
  for it; railing on `b.poly` open at the walks, a lych gate on the walk toward the eye, the chapel on the middle, Italian cypress and
  rows of headstones square to the chapel: `gcPlan` / `gcQueue` / `gcSolidAt`). With `?streets=0` the Undertaker stands as before.
- **Gantry Cemetery** (`PARK_LANDMARKS` "Gantry Commons", the Undertaker, at 13,14) and **Driftwood Elementary** ("Peddlers Square", the
  School, at 10,18): the plan names its own parks, so these names are never found and the landmarks never placed (`parkLandmarkIndexOf`).
  Driftwood Elementary RE-SITED, and BUILT 2027-01-01 (`schDriftwood`, THE SCHOOLS) (Sir, 2026-12-23: "re site it on the new map for now but not build it"): Market Dist.'s school
  block on the city plan map (about 37434, 70583; labelled on the map; queue `driftwood-school`), square to its own
  streets, not on the old 10,18 footprint.
- **The two leftover gaps** (found 2026-12-26): cutting the airfield's east half and Crate Yard into the plan (SP18) left two areas with no
  plan block and no lattice block -- bare paving: ~3.7M east of the airfield, ~3.0M between Crate Yard and Fleet Heavy. Sir, 2026-12-26:
  a go-kart track (and a kart race) in the top one, a car wash in the bottom one (queue `gap-ground`, `gap-karts`, `gap-kart-race`, `gap-carwash`). **Built 2026-12-28**: both are plan blocks
  (`PLAN_GAPS`, `planGap(grid, name)`; the kept sites' missing rim is laid again in `spKeepCut`), last in `plBlocks(P).list` so no block's number moved; the track
  is `KG`, the car wash `CW`.
- **Fixed already:** the follow-ups' van sites (`fuPlanEdge`, 2026-12-17). Gifts still survey the plan's hoods.
- **Built (2026-12-31): the houses of Sugar Hill and University** (`PLAN_HOMES`, `planHomes`). Fitted to each block's shape, in this order: rows
  square to the frontages that bend gently; cottages (the same kit houses at scale 1.0, doors true size) where a full lot does not fit; corner houses facing
  out of a corner or bend; shared gardens in what is left. A garage takes only its own depth. Each hood has its own houses and its own paint,
  never the Flats' colours; a new hood is a line in `PLAN_HOMES.hoods`. Blocks the city plan map gives to a school, campus or dorms are in `keep`.
- **Everyday colours (2027-01-02; Sir: "I think the color themes are to strict")** (`PLAN_MIX`, `planMixPaint`). About half of a hood's houses and shops keep its own six paints;
  the rest take everyday ones (cream, brick, grey, sand, sage, slate blue), each the one of four furthest from the walls near it. A hood whose own paints run dark takes only the light
  ones. Dealt after the lots, so no baked lot moves. Pier Plaza, the edge homes and Josie Bellamy's cottage keep their own.
  **Institutions are exempt (2027-01-02; Sir, Sugar Hill's pink bank circled: "Any institutions need to be exempt")** (`PLAN_CIVIC`, `STN_LOOK`): banks are stone; police, fire and post stations, schools,
  the hospital, City Hall and libraries are brick, stone or plain render wherever they stand, never a hood's theme colours. A new one follows this.
  **To scale (2027-01-02; Sir: "Go through and find any builds that don't match scale and fix them"):** a person is 124 and a door 184. A floor with a door in it is 200 at least (shops and offices 280-320 with their sign); a school's or hospital's
  upper floors 180-200, a flat's or office's over a tall ground floor 106-150. A canopy clears 170, a garage door is 210. A bench's seat is 36 up and its back 69 (`BENCH_ART`). Look at a new build beside a person and its own door before it lands.
- **Kin (2026-12-31; Sir: "clustered in groups not all identical on a block but similar")** (`PLAN_HOMES.hoods[..].kin`, `planKin`). A block's houses are all of one kin, never all one
  style, and a kin's blocks lie together: Sugar Hill Victorian, Southern and country; University New England, Craftsman and old world. All 19 traditional styles are used; the
  other 39 (modern, beach, Spanish and Mediterranean, desert, tropical, mid-century) are kept for the later hoods.
- **Yards (2026-12-31; Sir: "certain houses have a yard and others don't and the ones that do will have it fenced in"; "you'll have to adjust the kit these lots are all irregular")** (`PLAN_HOMES.yard`,
  `planYards`). A house with free ground behind it may have a yard, run back as far as the block lets it, its back line slanted where the ground is; one fence runs round the
  whole lot, open only at the front path (`LIB.planFence`: the kit's picket, iron, hedge and wall along any line). Every other house has no fence at all: the kit's own are
  never drawn on the plan (`LIB.setOpenLot`), nor solid (`planHomeVol`).
- **Order on lots at any angle** (`planFront`, `planOrder`): never by middles. A line along a side of either thing with the two on either side of it says which is in front, and the
  keys are moved until every pair that can cover each other is in order; each frame he, too, is measured against what is near him the same way. A kit house on a turned lot also
  needs its overhangs' undersides, its brackets before its hoods, and nothing of its far side in `fore()`.
- **Every hood's houses (2026-12-31; Sir: "pinpoint thematically what house colors for the rest of the hoods and if we need more house styles draft them")** (`PLAN_HOMES.hoods`: a hood's
  `kin`, `paint`, `trim`, `yard`, `gap` -- how far apart its houses stand -- `keep`, the blocks the city plan gives to something else (school, hospital, apartments, warehouses, docks), and
  `hold`, the ground of its fire and police stations). New styles: THE HOODS' OWN HOUSES (`hoodHouses`, library.md). A house body that is not under `wall` takes its paint by `PLAN_HOME_BODY`.
  No house stands on a street or its walk, on a dead end run into its block (`paved`), or within `PLAN_HOMES.flyover` of an overpass; no drive leads to a kerb with no road past it (a quay: `planDriveOf`).
- **The lots are baked** (`PLAN_HOME_BAKE`, `tools/bake_homes.js`): run `node tools/bake_homes.js` after any change to `PLAN_HOMES`, the plan's blocks or what stands in them, then build; `--check` says
  whether it is current. A block whose ground no longer fits its baked lots is laid out live (slower to boot, never wrong). Yards, gardens and draw order are made when he first comes near a block (`rec.dress`).
- **The Strand's beach rows (2026-12-31)** (`planStrand`, `STRAND`): the beachfront verge's west strip below the Flats and its south strip, each stretch between the ways down to the sand taken as a block
  of one frontage on the coast street and laid out with the hoods' houses (`PLAN_HOMES.hoods["Strand: <hood>"]`: surf shacks, glass beach houses, boardwalk shop-houses, shingle cottages, mission villas). Clear of the
  access and cross walks, the pier's plaza, the river mouths and the harbour. Its drives cut the lattice's own kerb (`strandDriveOf`), clear of crossing ramps. Where a row stands the promenade, its lamps and
  benches give way, and no planting stands on a house (`strandTrim`). Baked with the rest.
- **Built (2026-12-31): the shops of the eleven hoods past the Flats** (`PLAN_SHOPS`, `planShops`, in `planHomes`' list, so they draw, block, sort and map as the houses do; the
  whole list is `docs/plan-shops.md`). 1,145 on the shop blocks: a shop facing out over each corner, then rows square to the frontages. 81 kits, each with the hood's own name on
  its board (`shopNameBoard`, never mirrored) and the hood's own paint over its walls and trim (`planShopTint`, `LIB.setTint`): a trade may repeat across the city, never a name.
  A new trade is a line in `PLAN_SHOPS.kits`; a hood's names, favourite trades and paints are its line in `PLAN_SHOPS.hoods`. The boutique block behind Pier Plaza is `luxe`.
  Blocks the city plan map gives to anything else are in `keep`, its fire, police and post fronts in `svc`. No rooms. Sugar Hill's and University's give orders and have staff (PLAN LIFE, `docs/plan-shops.md`); the other hoods' are fronts until they are listed in `PLAN_LIFE.hoods`.
- **The corner kit (2026-12-31; Sir, a corner shop's blank sides circled: "a special kit that gives them the ability to fill the blank corner space on either side of them")**
  (`PLAN_WING`, `planCornerWings`, `planWingDraw`). A shop facing out over a corner fills the wedge each side of it with a wing of its own building, cut to the gap: its front on the
  street line to its neighbour's, its walls against theirs, in its paint, cornice, band and board, its trade on the board. ONE BUILDING (Sir: "the roof of the new pieces don't match the original piece ... it should [be] unifying with the original build"): the wing takes the kit's own roof (`PLAN_SHOPS.roof`: height, deck colour, cornice), at its full height with floors of sashes over a tall one, and no coping where the two roofs meet (`ROOF_JOIN`). Three looks (striped awning,
  lamps, painted panel). Where there is no wedge its bare side is dressed as a shopfront (`skin`). Wings are solid, x-rayed, mapped and ordered with the shops (`h.wings`).
- **The fill kit (2026-12-31; Sir, a bare block end beside a sushi bar circled: "This shop should fill this space"; two corner shops jammed into one end: "a jumble mess")**
  (`PLAN_FILL`, `planShopFills`). A shop with bare ground beside or behind it grows to fill it, whatever its shape: a wedge's tip, a narrow block's whole end, right through to the
  street behind. The ground is cut by the block's edge, then by each neighbour's wall; every edge on a street is a shopfront, a sharp corner between two is cut off for a door, the roof
  is the shop's own. Never over a lot kept for something else, the kerb, or the ground before another shop's front (`walk`). Two corner shops at one end: the gap between them is filled
  out to the street, one straight front with a door at each corner. `node tools/review/shop_gaps.js` counts what is still bare.
- **Elbows (2027-01-02; Sir, an inside corner circled: "we gotta figure out how to make these shops make more sense")**: where a street turns into its block, the
  shop at the bend comes out to the street line both ways as one building (`planElbows`, `PLAN_ELBOW`): its front follows the bend with a door on the side that is
  seen, a back room fills the pocket behind, one roof over it all. Its old front is indoors (`h.elbow`: no forecourt, no orders). A bend
  with no room for that (a wall past the block's edge, a front under 60, or a shop already turned round a point there) keeps what it had. No shop front stands deep in a yard.
- **Shops run through (2027-01-02; Sir, a roof cut to the scrap behind a row circled: "I see these shapes and think they can't be correct?"; "The buildings could extend to fill
  that")**: ground between the backs of a row and the other street is never a building of its own shape: each shop runs straight on to that street in its own walls, height and
  roof, split on lines square to its front halfway to its neighbours (`planThrough`); its deck is laid over its old back's coping (`planThroughSeam`). At a bend the shop on the
  inside corner keeps both fronts of it under one roof ("This should be one shop on the interior corner"); the row runs through from the next shop on.
- **Whose piece is it (2027-01-02; Sir: "use how we fixed this to improve the city's shops")**: a fill that touches no wall of its own shop goes to the shop it shares most wall with, asked
  again after the rows have run through; a sliver narrower than `PLAN_THROUGH.spire` never goes up as a tower, the low shop beside it has it; "on the street" allows a curve
  (`PLAN_THROUGH.near`). A side wall slanting across open ground is built square to its shop, same street front, as deep as the shop
  (Sir, a florist's askew side and back circled: "I'm still seein a bad angle"); one with a neighbour along any of it keeps its line. All in `planThrough`.
- **The end of a long row under one roof (2027-01-02; Sir, five roofs and the wedges between them circled by the flat iron: "This still looks sloppy")** (`PLAN_STRIP.ends`). A row too long
  for a strip (`most`) keeps its own roofs, but the shops that wrap its end can be named here and share one, the ground shut in between their backs built over (`fill`, pieces with no inward
  corner: one tears the roof). A thin spur left past a neighbour's corner is cut off square everywhere (`planSpurs`).
- **Where every shop stands (2027-01-02)** (`PLAN_SEATS`): the deal is written down, block by block, so a street moved in one place never changes a shop in another (three
  straightened kerbs had re-dealt twelve blocks: shops on four stations, the flat iron and the courtyard gone). `planShops` seats these; on a changed outline each that still fits stays and only
  the ground left over is dealt; a block not listed is dealt from its own sequence. `was`: a block whose shops face ground the kerb has since taken back keeps the outline they were built to.
- **Gates between the shops (2027-01-02; Sir: "in each hood the gates would look different")**: every gap of 16 to 330 left along a shop block's street is shut by a gate
  (`planShopGates`, `PLAN_GATES`, `planGateDraw`), flush with the front that stands further back, solid, each hood's own look: a new hood with shops needs its entry in `looks`.
- **Strips (2026-12-31; Sir, a filled block end circled: "This should be a strip mall right it's filling every thing so it should share a roof let's put that in for this and little strips")**
  (`PLAN_STRIP`, `planStrips`, `planStripRoof`). Two to six low shops that touch, themselves or through their fills, are one strip mall: one flat roof over all of it at one height, one deck,
  one band along its streets in the anchor's trim; each keeps its own front, paint and sign under it. The thin slots between them are closed and a small well shut in by them is roofed over.
  A tall shop, or one with something standing on its roof, is never in one; a longer row stays separate shops.
- **Shop courtyards (2027-01-01; Sir, of blank spot 1: "1 looks like it should be a courtyard?")** (`PLAN_SHOP_YARDS`, `planShopYards`, `planShopYardPaint`). An open neck of a block with shop doors at
  both ends is paved as one place out to its street edges: a border, rings of setts round a small still fountain (`planCourtDraw`'s `fountain`), a planter or two, the doors' lanes clear, no benches.
  It replaces the forecourt of the shop it starts at; a fill that would hide it from the street is given up (`open`). First: Little Harbor, Mooring Garment to Fathom Seafood (spots 1 and 3).
- **No rounded ends that lead nowhere (2027-01-01; Sir, of two by the flat iron: "let's take the round ness out of it")** (`ovWallEnds`, `planStraighten`, `PLAN_STRAIGHT`). A side street an overpass's ramp cuts to under 620 off a
  junction goes whole, the kerb straight across its mouth; a hairpin that swings out and straight back is taken out and the street joined. Both after the blocks are dealt, so no lot moves; the ground is paved.
- **The flat iron (2027-01-01; Sir, of blank spot 2: "this can be our flat iron building with shops on the lowest level")** (`PLAN_IRON`, `planFlatIron`, `planIronDraw`). Little Harbor's wedge, Oyster Bed Guitars to Mooring
  Garment: the shops and their strip band are its ground floor, the point's fill rounded out, one limestone tower over the whole. It is drawn in five slices, each with the piece it stands on (`roof.tower`), so it keeps
  that piece's place in the order; slices lap 1.5 so no seam shows. `strip.top` is its real height (culls, x-ray).
- **The paving round the corner piece (2027-01-01; Sir, of blank spot 4: "another tiny miss from the patio")** (`planCourtWrap`, `planInset`). A corner shop's forecourt follows the face of the fill beside it out to the
  block's edge, one outline and one border (206 of 261 forecourts). `planInset` cuts the loops a drawn-in line makes at sharp points.
- **The house fit kit (2027-01-01; Sir: "alignments because of the shapes ... building kits to adapt the houses like we've don[e] the shops")** (`PLAN_HOMES.fit`, `planFits`,
  `planFitPt`, `planHomeWorld`). Where a square, full-depth house does not fit, one is fitted: `h.fit = [dL, dR, lL, lR]`, the depth kept at each end and each side's lean. The front never changes. A square
  house cut shorter is taken first, a lean only when nothing square fits, never past .35 (at .66 roofs looked folded). Drawing, collision, x-ray, map and order all go through the one mapping. Yards are kept
  first; tips too narrow for a house get shrubs. After any change to lots: `node tools/bake_homes.js` (twice if it asks), then `node tools/review/house_lots.js` must PASS (over, paved, inside, order, door).
- **A fence without a yard** (`PLAN_HOMES.fenced`, block keys; Sir, 2027-01-01: "I want these to have fences"). A row one lot deep has no ground behind for a yard; its houses are fenced in the house's own style, the fence on the block's own outline and the end houses taking in the ground out to the block's ends (`planLotRing`).
- **A yard takes in all its ground** (`planYardGrow`; Sir, 2027-01-02: "These fences should give these houses the rest of the available yard"; "You're missing the garage here"). Each fenced yard starts as far as it may go and is cut back by one straight line for each thing in its way (the lawn's edge, a house, a walk or drive, another yard, a flyover's ramp), always the line that leaves it the most. Its own garage and the lawn round it are inside, the fence open across the drive only (`gap`), unless a neighbour or the kerb stands between house and garage. The gate is where the front path crosses (`planYardGate`).
- **No grass slivers** (`plLawnTrim`, baked with the lawns). A lawn that runs out between two pavements as a strip under 110 wide for more than 420 ends there, square across. After a change run `node tools/bake_homes.js` until it no longer says the outlines changed.
- **No paving loose in the road** (the pockets in `plKerbTrace`; corners: `plKerbGaps`). A pocket by the coast that is in no face is road (`P._fills`); `planPosts` lays the fills before it asks where a sign may stand.
- **No spikes (2027-01-01; Sir, a round bite out of a straight kerb: "This indentation on the block shouldn't be here")** (`SP_SPIKE`, `spUnspike`). A street left running out and straight back where the plan Two that ran a long way out beside another street are named in `SP_SPIKE.long` by where they turned (55755,57272 and 67448,70718); a general longer reach also took real streets, so add a place there, not length.
  was cut and joined put its round end through the kerb across the way: it now goes straight, in the plan itself. A block it reshapes keeps its old name and middle (`SP_BLOCK_WAS`), which its kind, houses
  and sites are dealt by: add to it whenever a street moves. `node tools/review/kerb_dents.js` must PASS.
- **The corner's forecourt (2026-12-31; Sir, the bare triangle before the door circled: "Each should also work out a way to do something with the corner that is showing")**
  (`PLAN_COURT`, `planCourt`, `planCourtPaint`, `planCourtDraw`). The triangle between a corner shop's front and its block's edges is the shop's own paving (border in its board's colour,
  courses fanning from its door), furnished by trade: `cafe` tables and a parasol, `stand` its goods, or `green` a tree in a ring seat, `clock`; tubs and a board besides, only where they stand well apart. Never crammed, no bench (Sir: "to much crammed into the space lose the bench"). The
  door's lane stays clear; pieces are solid and ordered with the shops (`h.court`). A street that only bends (under 60 deep) has none.
- **Not built yet on the plan (stage 6):** the corner buildings, porches, lots and civic blocks are still to come
  (the junctions' signals and giving way: SP23).
- ~~**Tools**~~ the perf spots re-set on the plan 2026-12-23, each on a pavement or an island (in a lane a car tips him and the rescue
  measures the Flats): `round` (Old Town's roundabout), `otriv` (a bridge over the Palma River), `ovpass` (an overpass), `kworks` (Kickstand
  Works); the check opens a spot's slice for its run (the lock turned him back to the Flats otherwise).
- **Ground with no pavement (the Fairgrounds, 2026-12-31):** a ground over several blocks and the streets between them is made after the blocks are dealt (`fairMark`,
  from `indMark`): the streets out by a point on each (`plDropStreets`), the merged face read again, the other blocks and kerbs keeping their numbers (`b.num`, `K.li`:
  street furniture is rolled by its kerb's, so a merge must never renumber them). Inside it `planSurface` is null to the kerb. Copy it for another such ground.
  A yard need not be one plain shape: `planYardGrow` joins further pieces on (round a neighbour's corner, down a bend of the block, its garage with someone close
  behind it) and the fence runs round the whole. Left out on purpose: ground nearer an unfenced house, a shop or a station (that is theirs), and strips under 130
  wide. The fence stops at the garage's own walls and is open across its drive. 210 of 218 garages are inside; the other 8 have another building between.

## SP24: every street has its own name (Sir, 2027-01-02: "Name them all")
Every street gets its own name in its hood's theme, shown on the signs and in addresses. All of it is one section, THE STREETS' NAMES (`PL_NAMES`, `plStreetNames`):
- **A street** is the plan's pieces end to end. At a junction it runs on into the piece most nearly straight ahead (0.6 rad off at most; an avenue into an avenue before a
  street); round a bend it always does. It keeps its name over a hood line, the river and an overpass, and has the hood most of it lies in.
- **A roundabout has no name.** A street that leaves it straight across is the one that came in; a door on a ring takes the street nearest it.
- **The name is tied to a place**: each line of `PL_NAMES` is `Name@u,v` (blocks), and the street nearest that place has it. So houses, shops and blocks laid again never
  rename a street. When the plan itself changes, a street with no line takes one of its hood's `spare` names, and the check fails until it has a line of its own.
- **One first word, one street**, in the whole city (the blade drops St and Ave), the Flats' names, the plan's sites and the rivals' names left alone; nine letters at most: it
  reads at view 1, and at view 2 the blade still has its letters, not strokes. Plain words from the hood's own shops and trade; no person, no brand, nothing that hints at a mission.
- **The edge** of the plan is lattice streets (`rim`): they keep the names the map and the Flats' blades had (`streetRowName`, `streetColName`: Pier Ave, Founders St, Campus Loop,
  10th St, 36th St), save one: the row at the kept blocks that was a second Pier Ave is Taffy St. The Flats is as it was, its three names repeating.
- **Numbers** (`plAddressBook`) go up from the end nearest the Flats, a hundred a block of length, odd on the left and even on the right, by how far along the door is. The street
  is the first road straight out from the door. Two doors at one place along (one set back behind another): the nearer has the number, the other the next free on its side.
- **Who asks**: an order's address, a shop's or place's card (`tpPlaceAddress`), a house on the plan (`lostDogAddress`), a light's blade (`signalStreetName` -> `plBladeName`: the street
  its arm reaches over, asked once a post), the map's labels close in (`plStreetLabels`) and its search (`plStreetRows`). Never read `HOODS[].streets` for a place past the Flats.
- **Check**: `node tools/review/street_names.js` must PASS after any change to the plan, its houses or the names (`--list`, `--addr`, `--map <png>` for the whole plan with its names on).

## SP25: cars parked along the plan's kerbs (2027-01-02)

The Flats' parked cars (`KERB_PARK`: the same cars, pickups and vans, home at night, solid, cached) stand down the plan's streets too: about 2,400, all in `PLAN_PARK`, `planKerbCars`.
- **Turned to its own street**: each faces its stretch of kerb, curves included, the kerb on its right, `KERB_CAR_OUT` off it, its kerb stone laid back over it (`drawPlanKerbOver`) where the stone is on the eye's side.
- **Never a solid row**: how full a stretch is goes by what it runs past (shops most, then homes, then the rest) times a roll of its own every 900 to 2,400 of kerb, and spaces are 290 to 430 apart.
- **Kept clear**: every dropped kerb (ramps, drives, gates: `K.cuts`), crossings and stop lines, junctions, roundabouts, dead ends, sharp bends, hydrants, trees, overpasses, the river's bridges, industrial
  complexes' own streets, the fairgrounds, charge depots, in front of a shop's door or a house's path, every mission's place and van, and the races' courses (`planKerbPlaces`: it asks `MISSIONS`, `FU_DEFS`, `KGL_CLUB`
  and `RK_RACES`, so a new one is kept clear by itself; a place none of those know goes in there by hand).
- **The traffic goes by**: a space is left out where the longest car (290), turning with its lane, would come nearer than `PLAN_PARK.gap` (48).
- **Used as the Flats' are**: people come to a shop or a house by car and drive off in it, a passing car pulls into a free space by a shop, food trucks post up and have customers.
- Each has an edge of its own (`e`, `al`) for `edgePt`; `ei`, `pal` are the block's frontage it is by and how far along that.

## SP26: what stands out on the shops' walks (2027-01-02)

Benches, planters, cafe tables, goods stands, chalk boards, tubs and bike racks outside the plan's shops (`PLAN_WALK`, `planWalkLay`, drawn by `queuePlanWalk`), all the game's own pieces. Laid once, straight after the parked cars.
- **Two bands, the walk between them open**: at the front, within about 75 of a shop's wall; at the kerb, in the lamps' row. At least 200 of clear paving is left between, where the passers-by (130 to 290 out) and he go.
- **At the front, by the shop's trade**: tables for the `PLAN_COURT.cafe` trades, goods on a stand for `PLAN_COURT.stand`, a bench for some of the rest, then a chalk board and tubs in the shop's colours on rolls of their own. Some shops have nothing.
  Only fronts the eye sees; never a corner shop with its own forecourt, nor a shop whose kit already stands things on the walk (`PLAN_WALK.own`: add a new kit that does).
- **At the kerb**: a bench alone or with a bin or a planter, a pair of planters or tubs, a bike rack with a bike or two. Every hood has them all and only leans one way (`PLAN_WALK.lean`): never one look a hood.
- **Kept clear**: every door and the way out from it (the pickup mat), a house's path, whatever the kerb props and the parked cars keep off (ramps, crossings, junctions, drives, depots, mission places, race courses), lamps,
  trees, hydrants, a parked car's whole length, and the line the passers-by take round a bend or a sharp corner (`ways`).
- **Parking**: a free space whose people would have to climb over a piece is not a space any more (`given`).
- They are solid to him (`planWalkSolidAt`); the bins and planters are the city's own (`plFurniture`'s list), so they tip.

## SP21: a monument on every roundabout (Sir, 2027-01-02: "For reach round about we should be using that central spot for a monument of some type")

A roundabout's island is never bare lawn: a monument stands on it, a thing of its hood's (`MONU_AT`: where, which, its name; `MONU_ART`: how it is drawn), 650 to 1130 high so it can be steered by, on a round stone foot in a
paved court, six beds of the hood's flowers round it with walks out between them, three floodlights in the paving.

They are kinetic sculptures, not big objects (Sir, 2027-01-02: "I want them to be more artistic and maybe kinetic as well"): a thing of the hood's taken apart into slats, slabs, hoops or ribbons, and moved by the wind.

| Roundabout | Sculpture |
|---|---|
| Scooter Row, by Quarterdeck | Freewheel: two wheels of curved blades turning against each other |
| Scooter Row, by Spoke & Wheel Green | Switchback: three ribbons of road that climb for ever |
| Old Town | The Turning Stone: a needle of slabs, a twist running up it |
| Old Town, by Chapel Yard | The Bell Wave: eleven bells under a bow, in step, then a wave |
| Sunset Terrace | Golden Hour: the sun in louvres, turning over from gold to dusk |
| Market Dist. | The Golden Pear: slices that lean out and come home |
| The Bluffs | Updraft: nine white needles, each rocking at its own pace |
| Little Harbor | The Fluke: a whale's tail in strakes, lifting and falling over its pool |
| Palm Gardens | The Hibiscus: petals that open, turn and fold |
| University, by Scholars Grove | Required Reading: a book whose pages fly up out of it |
| University | The Atom: three tumbling hoops, a spark round each |
| Sugar Hill | The Big Scoop: a swirl that never stops being poured, in a lath cone |
| Meridian Hts. | The Meridian: a see-through globe and its gold meridian, turning opposite ways |

- `MONU_ART[id]` is `base(f, M)`, what stands still (cached with the foot), and `move(f, M, t)`, what moves (live, `t` in seconds): slow, smooth, endless, sines and steady turns of `t` alone. About a millisecond a frame at most, one in sight at a time.
- A new one is real surfaces (`monuMesh`: `lathe`, `loft`, `box`, `tube`, `sweep`, `ball`, `sheet` with a `back` color, `monuRibbon`; then `flush`), each part flushed before what stands in front of it. Its `mass` (rounds with a height) is
  what shows Tipsey through it from behind; one he is seen through has none. Nothing of it reaches past the foot (`MONU_R`) at the ground. A street race has it as a solid, moving there too (`monuSolidTo`, `monuRace`), so an
  art asks `M.all` before leaving out a far side by hand.

## SP22: kinetic art in the parks (Sir, 2027-01-02: "We need more art like this in the game"; "Look at parks that already have art too")

70 of the plan's 87 dressed parks have a kinetic sculpture on the plaza, where the same few still centrepieces stood again and again. Two a hood, turn about park by park (`PK_KIN`), each park's in its own colors and its own time.

| Hood | Sculptures |
|---|---|
| Old Town | `clock` Clockwork: brass wheels in mesh; `lantern` Festival of Lanterns (lit after dark) |
| Scooter Row | `whirl` Whirligig: a mast of little wheels; `flip` Flip Dot: a board of discs turning over in a wave |
| University | `mobius` One Side: a band with one side, a ball for ever on its way round; `abacus` The Long Sum |
| Warehouse Dist. | `beams` Counterweight: beams hung one from another; `pistons` Night Shift: steel posts going up and down |
| Sunset Terrace | `rays` Daybreak (lit after dark); `mirage` Heat Haze: laths that shimmer |
| The Bluffs | `flock` On the Updraft: gulls round a column of air; `reeds` Tall Grass |
| Sugar Hill | `pinwheel` Pinwheels; `gumball` Gumball Run |
| Market Dist. | `peel` In One Piece: an orange and its peel; `fruit` A Fair Weight |
| Little Harbor | `shoal` The Shoal; `wave` Ninth Wave |
| Palm Gardens | `butterfly` Painted Ladies; `fern` Fiddleheads |
| Meridian Hts. | `orrery` The Orrery; `moon` A Month of Moons (both lit after dark) |

- Made as SP21's are: `PK_MOVE[id]` is `{ h, base(f, M), move(f, M, t, m), lights?, mass? }`, `m.v` its color set; drawn by `monuMove`, in a street race by `monuSolidTo` and `monuRace`.
- The fountains, lighthouses, anchors, the bell, the cable car (`PK_STAY`) and the founder's and the provost's statues stay.
- A plaza is still laid from the room its old centrepiece took (`PK_ART` keeps that as a bare `{ r, h }`), so changing a park's art never moves its walks, benches or trees. `pkCpOf` reads that roll without laying the park.
- `lights(t)` is what shines after dark: `[u, v, z, radius, color]`, moving with the piece.

## SP23: kinetic art in the Flats (Sir, 2027-01-02: "What about in the flats?")

The Flats is the lattice, so its art is a list of its own (`flatArts`), made and drawn as SP22's (`FLAT_MOVE`, `monuMove`), with `z` the ground it stands on.

- The five lawn islands the Veterans Memorial Park's trail turns round at (`FLAT_TRAIL`, by the island's middle; they stood empty): `surf` Set Coming In (surfboards, a swell through them), `kites` Tug of War, `colors` Homecoming
  (red, white and blue hoops round a mast), `pelican` The Long Glide, `palm` Trade Wind. An island is 100 round, so a foot is 84 at most. Solid: `flatSolidAt`.
- Cove Grove's plaza: its eight still sculptures (`COVE.sculptures`) each made again to move, on the same spot, footprint and color (`cg_arc`, `cg_cubes`, `cg_ring`, `cg_twist`, `cg_sphere`, `cg_spire`, `cg_fins`, `cg_stones`), up on
  the podium. They are drawn in the world, not by the landmark's entry; they stay the landmark's own solids.
- Carousel Square: `gallop` Full Gallop, in place of the equestrian bronze (Sir, 2027-01-02: "Replace it", then "let's keep it a horse"): one horse at full stretch in open ribbons of bronze, mane and tail streaming, on three curls
  of wind strung with lights after dark. 900 high on a foot 226 round (its people stand from 257 out). A merry-go-round stood here for an hour ("We have a carousel": Sugar Hill's). Before a new sculpture, look for
  its subject elsewhere in the game and among the other sculptures: never the same one twice.
- Left as they are: the Veterans Memorial, and the parks given over to a yard, a landmark or a race.
