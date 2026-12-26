# The city plan map: where everything is built

Sir, 2026-12-21: "this map is going to be our source of building going forward."

**`docs/city-plan/city-map.png` is the source for where things go.** Before you build anything that takes up ground, look it up on the map:
a building, shop, house row, landmark, street, lot, park or plaza. Build it where the map puts it, at the size and kind the map shows.
If a build needs the layout to change, change the map first (`docs/city-plan/render.js`), re-render it, show Sir, and commit the new map
with the build.

| File | What it shows |
|---|---|
| `docs/city-plan/city-map.png` | The whole city: the Flats as built, the planned hoods, the coast, Sierra Vista and Pelican Harbor |
| `docs/city-plan/northwest.png` | The north-west corner close up: Pelican Harbor, Sierra Vista, the north row's landmarks |
| `docs/city-plan/flats.png` | The Flats as built: every house, shop and landmark, with the named shops on their block edges |

Re-render (several minutes; it boots the built game headless and draws from the game's own geometry):
`node docs/city-plan/run.js`. Files are written to `docs/city-plan/out/`; copy the three above over the committed ones.
The hood close-ups (`plan_<Hood>.png`) come out with them.

## What the map settles (decisions made on it)

- **The Flats as built**: the streets are drawn from the game's own `grid.edges`. Merged parks and landmarks swallow the streets between
  them, so Veterans Memorial Park (with its trail), Marina General Hospital, Costa Palma Animal Shelter, Ferris Taylor Cottages,
  Sun Deck Airfield and Cove Grove each read as one piece. The Flats' outer streets join the hoods' streets round it. The Flats' west
  coast row of beach houses is a block with its sidewalk edge.
- **The planned hoods** (University, Meridian Hts., Market Dist., Little Harbor, Palm Gardens, Warehouse Dist., Sunset Terrace,
  Old Town, Scooter Row, The Bluffs, Sugar Hill (the north hood)): their curved streets, roundabouts, blocks, house and shop rows,
  services (fire, police, post), schools and landmarks, as drawn.
- **The hoods' streets dead-end at the coast** (Sir: "that's kind of how it is" in the South Bay), with no edge road.
- **The Strand**: rows of beach houses all down the west coast below the Flats and along the south coast. They back onto the sand and
  front the boardwalk, each row a block with its sidewalk edge. Each hood's stretch has its own coastal look:
  - University: surf shacks (small, bright)
  - Meridian Hts.: glass beach houses (wide, modern)
  - Market Dist.: boardwalk shop-houses (a tight terrace)
  - Little Harbor: shingle cottages (grey, narrow)
  - Palm Gardens: mission villas (pink stucco, red tile)

  The hoods' dead-end streets run into a back alley on the street side of each row, and every house has a driveway from its garage to
  that alley. There is a walkway gap to the sand at each street end, and open breaks at the pier, the river mouth and the harbour.
- **Pier Plaza**: where the pier lands, the Strand gives way to a plaza at the pier's foot, lined with restaurants (patios on the
  boardwalk) and shops, with two parking lots behind them reached from the hoods' street ends.
- **High-end shops**: the block behind Pier Plaza on University's side. Its fronts are one continuous row of boutiques with gold
  awnings, and a courtyard sits in the middle.
- **Sierra Vista**: drawn from `sierraGeo()`: four grass shelves with retaining walls, the one switchback drive up them, the 15 homes
  (stars), their garages, the Brenta Palladian Estate, the tennis court and the gate round. Its road runs down from the gate to the
  Flats' top street. Map-only: the homes are drawn at the city's house size (1.3); in the game they stay at 1.6, fitted to their
  walk-ins.
- **Pelican Harbor**: drawn at 0.55 of its game size on the map only, so it sits in scale with the blocks. The basin is the sea's own
  shallows colour, and Harbor Road runs into the Flats' top street at its corner.
- **Driftwood Elementary** (Sir, 2026-12-23): re-sited to Market Dist.'s school block (labelled), not built yet.
- **The north row** (Pelican Fish Market, Palmline Tower, Maritime Mall Parking, Maritime Mall, Tide Pool Elementary): lots drawn as
  landmarks, the mall at 0.6 on the map.
- **Tipsey Fleet Heavy Yard** (Sir, 2026-12-21): the heavy fleet hall (`FLEET_HALL_F4`, 840 x 1656, drive-through, four heavy bays)
  takes the whole Warehouse District block plb34512,32144, between the Crate Yard and Kickstand Works. It runs the block's long way
  beside its east street, its doors at the south-west and north ends, a concrete yard from each door to its street. The map draws the
  hall (blue) and its yards from the game's own frame (`fleetHalls()`). It replaces the old Fuel Farm site at 8,8, which has no hall.

The north hood is **Sugar Hill** (Sir, 2026-12-26: "Sugar hill"); the Boardwalk name goes to the coast strip.
- **Fleet depots** (2026-12-22): the map marks every fleet site the game builds: the Drone Hangar (`FLEET_HALL_F8`, Flats block 0,7) and
  the Heavy Yard in blue, and every charging depot (`depotsOf`) as a numbered badge: gold the one he starts with (The Flats Charging 1), magenta every one for lease.
- **Charging depots across the city** (Sir, 2026-12-22: "they need to all be in the city"; "i dont think 33 is enough"): past the
  Flats the plan sites them itself (`depotPlanLots`): as thick on the ground as the Flats' seven to its blocks' area (`DEPOT_PLAN.dense`),
  never under 3 a hood, on the corner of a shop block (a house block only once a hood's shop blocks are used), the near corner in street
  view or the far one in rear view, as the lattice's. 54 on the plan, 61 in all. More or fewer: change `DEPOT_PLAN.dense`.
- **Built, now on the map** (Sir, 2026-12-22: "lets get all of these on our map"): the Flats' Driftwood Skate Park, Fire Training Yard,
  Paw Point Dog Park and Community Garden; the Letters' Park and Vista Ridge Security Post; Kickstand Works (its yards, buildings and
  gates), Gantry Cemetery, Carousel Lights at Ferris Field, the plan's two test buildings, the four overpasses (deck dark, ramps grey),
  the Cone Slalom and Foothill Scramble courses (dashed), and on each hood's own map its parks by name. All read from the game's own plans.
- **Mountain trails, planned** (Sir, 2026-12-22: "lets plan for more trails in the mountains surrounding the city in a few key spots"):
  on the map dashed green with their trailheads (`MTN_PLAN` in render.js), the built ones solid brown. Not built yet:
  - **Vista Summit Trail**: off Sierra Vista's turning circle up to a lookout over the estate.
  - **High Plateau Traverse**: off the Ridge Run's east end up onto the plateau, round the west tarn, along Lake Palma's north shore,
    round the east tarn, to a lookout over Scooter Row.
  - **Ferris Climb**: from Sugar Hill's top street up to the west tarn (it meets the Traverse).
  - **Palma Reservoir Loop**: from Old Town's top street up the river's east bank to the dam, round Lake Palma.
  - **Mirador Lake Loop**: from Scooter Row's east edge out to Mirador Lake, round it.
  - **Range Lakes Trail**: from The Bluffs' east edge up to the range's middle lake, south to its third, down to a lookout over Palm Gardens.
  The whole-city map now runs to x 42.2 and y -8.4 blocks, so the range's lakes and the plateau show.

## The edge lands (Sir, 2026-12-26)

The grass between the city's outer streets and the hills is not park (it was the map's default edge fill). Sir: "this is an opportunity for us to
add things that are missing and would be in these spaces"; "we need more add those and plan for more". The north lawn under the hills
(x 28000-111000, about 4400 deep) and the east foothill band (y 0-83000) take the town's missing out-of-town places, grass and trees left between
them. Each opens with its hood's season (queue group "Edge lands"; `edge-ground` first). Kept to add to: anything else the town lacks that sits at a
town's edge.

| Place | Hood | Where | Season | What |
|---|---|---|---|---|
| Drive-in cinema | Sugar Hill | north x 31000 | 1 | a big screen, cars in rows facing it, a projection hut and snack bar; alive at night |
| Plant nursery and tree farm | Sugar Hill | north x 36000 | 1 | rows of potted trees and shrubs, poly tunnels, a sales shed |
| Water tower and reservoir | Sugar Hill | north x 41000 | 1 | the town's tank on legs and a fenced reservoir with a pump house |
| Observatory | Sugar Hill | north x 46000 | 1 | a white dome on the slope, a small car park; night visits |
| Scout camp | Sugar Hill | north x 50000 | 1 | cabins, a campfire ring, a flagpole and a canoe rack |
| Ferris Climb trailhead | Sugar Hill | north x 53500 | 1 | car park, trail map board, fountain and snack hut where the Ferris Climb leaves the top street |
| Riding stables | Old Town | north x 58000 | 2 | barn, paddocks and horses, a riding ring; rides onto the trail |
| Vineyard and winery | Old Town | north x 63000 | 2 | vine rows on the slope, a tasting room and crush shed |
| Amphitheatre | Old Town | north x 68000 | 2 | a bandshell and grass terraces cut into the hill; concerts |
| Driving range and mini golf | Old Town | north x 73000 | 2 | range nets, a tee shed, a little course |
| Lookout and picnic grounds | Old Town | north x 80500 (east of the stream) | 2 | coin telescopes over the town, picnic tables and grills |
| Campground and RV park | Scooter Row | north x 84000 | 4 | campers and tents on pitches, a camp store and wash house |
| Self-storage | Scooter Row | north x 89000 | 4 | rows of roll-up units behind a gate and keypad |
| City works yard and recycling centre | Scooter Row | north x 94000 | 4 | street sweepers, salt and gravel heaps, drop-off skips |
| Mountain bike park | Scooter Row | north x 99000 | 4 | pump track, jumps and berms; a race on it |
| Solar farm | Scooter Row | north x 104500 | 4 | panel rows on the slope, an inverter shed |
| Gas station and diner | Scooter Row | north x 109000 | 4 | the town's first gas station and a roadside diner where the road leaves town |
| Radio mast | Scooter Row | east y 8000 | 4 | KTDE's transmitter mast and relay hut |
| Orchard and farm stand | Scooter Row | east y 15000 | 4 | fruit tree rows and a roadside stand |
| Old quarry swimming hole | Scooter Row | east y 22000 | 4 | a flooded quarry, rope swing, rocks to sit on |
| Hang-glider launch | The Bluffs | east y 30000 | 4 | a launch ramp off the bluff and a windsock |
| Petting farm | The Bluffs | east y 37000 | 4 | goats, sheep and a barn; school trips |
| Water treatment works | The Bluffs | east y 44000 | 4 | settling tanks and a pump house, fenced |
| Wind turbines | The Bluffs | east y 52000 | 4 | a row of turbines turning on the ridge |
| Wildflower meadow and apiary | Palm Gardens | east y 60000 | 5 | meadow paths and hive rows, a honey shed |
| Sports park | Palm Gardens | east y 68000 | 5 | ball fields, tennis courts and a clubhouse |
| Hilltop spa hotel | Palm Gardens | east y 76000 | 5 | a resort hotel with pools on the hill above Palm Gardens |
