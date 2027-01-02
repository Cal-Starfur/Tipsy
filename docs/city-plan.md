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
  Built 2027-01-01 (`PZ`, the section PIER PLAZA in `game/index.html`, x -1720 to -736, y 37718 to 43634, outside only): the square with its blue
  waves, compass rose, pelican fountain, arch, gelato stand and busker; Seafoam Tea Bar, Pier End Taffy and Dos Olas Cantina north of it, Windlass
  Oysters, Sunbrim Hats and Bella Riva Pizzeria south; each row fronts south onto its patio, which opens on the boardwalk; a car park behind each
  row off the coast street (mouths at y 38750 and 42600). The way from the street to the pier (y 40664, 320 each side) is kept clear.
- **The south boardwalk**: the same walk along the city's south street, x 0 to the east edge, from Meridian Hts. to Palm Gardens.
  Built 2027-01-01 (`SC`, the section THE SOUTH COAST in `game/index.html`). The deck, sand, sea, dune, Strand houses, lagoon and marsh were already
  there and are kept; added: the rail, lamps, benches, bins, kiosks, palms and planters, platforms over the sand (cafe, gym, shade, hide,
  lookout), a ramp or steps down to the sand every 1,564, rinse showers, and on the sand parasols, towels, volleyball, lifeguard towers,
  boards, castles and cabanas. Each hood has its own look (`SC_HOODS`): Meridian Hts. glass and steel, Market Dist. teal pipe and strings of
  bulbs, Little Harbor rope and driftwood with lookouts on the marsh, Palm Gardens white balusters, tile and palms. People by day.
- **The harbour at the river's mouth, Little Harbor**: built 2027-01-01 (`HB`, in THE SOUTH COAST, x 57900 to 65500, y 83518 to 92000), below the
  boardwalk. The basin (59300..62146, 84480..86400) is open to the channel, its water sunk to the river's own level; stone quays round it with
  Harbour Road along the north one, down from the south street by two lanes that cross the boardwalk (x 58210, 65210) and over the channel on the
  swing bridge (its deck still: it does not turn). Floating docks with nine boats, three boathouses on their slips (west), a derrick (south),
  the fish market's two sheds (east), three chandlers on the dune, two breakwaters he can drive to their lights, and lifting towers on the
  south street's canal bridge (they do not lift). The sand, the marsh's shallows and the lagoon round it are kept.
  Not built, for Sir to decide: the inner basin further up the canal, which would take homes and streets that stand there.
- **High-end shops**: the block behind Pier Plaza on University's side. Its fronts are one continuous row of boutiques with gold
  awnings, and a courtyard sits in the middle.
  Built: the 33 boutiques are `PLAN_SHOPS.luxe`; Goldleaf Row (2027-01-01, `pzRowBuild`, `pzAwning`) gave every front without one a gold awning,
  clipped trees at the doors and the courtyard its fountain, benches and trees. The row is closed all round, so the courtyard is seen over the roofs
  and not entered.
- **Sierra Vista**: drawn from `sierraGeo()`: four grass shelves with retaining walls, the one switchback drive up them, the 15 homes
  (stars), their garages, the Brenta Palladian Estate, the tennis court and the gate round. Its road runs down from the gate to the
  Flats' top street. Map-only: the homes are drawn at the city's house size (1.3); in the game they stay at 1.6, fitted to their
  walk-ins.
- **Pelican Harbor**: drawn at 0.55 of its game size on the map only, so it sits in scale with the blocks. The basin is the sea's own
  shallows colour, and Harbor Road runs into the Flats' top street at its corner.
- **Driftwood Elementary** (Sir, 2026-12-23): re-sited to Market Dist.'s school block (labelled) and built there (2027-01-01, below).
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
  gates), Gantry Cemetery, the Fairgrounds with Carousel Lights and the Ferris wheel, the plan's two test buildings, the four overpasses (deck dark, ramps grey),
  the Cone Slalom and Foothill Scramble courses (dashed), and on each hood's own map its parks by name. All read from the game's own plans.
- **Civic landmarks, built** (2027-01-01, `CV_SITES`, the section THE CIVIC LANDMARKS; outside only, doors shut): each on its own plan block, pinned by the
  block's key and already held clear of houses and shops by the `keep` lists of `PLAN_HOMES` and `PLAN_SHOPS`.
  - **City Hall**, block `plb82249,9706` (416, Old Town, by the downtown roundabout), fronting its south-east street: the portico and its ramp, the clock tower,
    the square with its fountain and the founder's bronze.
  - **General Hospital**, block `plb27644,70744` (51, Market Dist.), fronting its south street: the ward tower, the drop-off loop, EMERGENCY and its ambulances'
    lane on the east side, the car park in from the east street, the patients' garden to the west.
- **Schools, built** (2027-01-01, the section THE SCHOOLS, straight below the civic one: `SCH_SITES`, added to `CV_SITES`; outside only, doors shut, children in
  the yards 8 to 5): all eleven of the map's school blocks, each its own building and yard.
  - **Driftwood Elementary** `plb37434,70583` (57, Market Dist.): red brick, slate hips and the bellcote. **Amberlight Elementary** `plb66674,39186` (532, Sunset
    Terrace): mid-century, one storey, covered walks. **Cable Hill Elementary** `plb9392,67192` (684, Meridian Hts.): three floors of colored panels.
    **Kitewind Elementary** `plb92207,41326` (92, The Bluffs): a grey shingled schoolhouse, its kite weathervane.
  - **Halyard Middle School** `plb70799,65566` (128, Little Harbor): white clapboard, signal mast, gym, kitchen garden. **Copperwheel Middle School**
    `plb98391,8128` (527, Scooter Row): four floors of buff brick, the wind wheel on its roof. **Lanterngate School** `plb72715,14071` (23, Old Town): oxblood
    brick, the lantern tower.
  - **Tuberosa High School** `plb96421,66775` (146, Palm Gardens): mission front, arcade, gym, running track. **Quillstone High School** `plb20353,38325` (430,
    University): three floors, gym, running track and bleachers. **Girderworks Technical High** `plb47438,45900` (487, Warehouse Dist.): saw-toothed workshops.
  - Cable Hill and Lanterngate front a canal, so their drive runs across the block from one side street to the other.
  - **Gingerbell Elementary** `plb38634,10098` (494, Sugar Hill; built 2027-01-02, Sir: "Build both, 3 homes go": the three homes and their garages that stood there are
    gone, the block in the houses' `keep`): red brick and white cut-wood under slate roofs (2027-01-02, Sir: "Any institutions need to be exempt" from the hoods' colours), the bell in an open belfry over the door; no library, pitch or court (Sir, 2027-01-02: "Cut the library and the soccer field", "Get rid of the basketball court then expand the school"): a classroom wing runs back where the court was; its floors are 200 high, to scale with its 184 doors and a 124 person (Sir: "The school to scale yet?"). Its section is
    SUGAR HILL'S SCHOOL AND ITS MID-RISE (`SUG_SITES`), straight below the civic blocks.
- **Scooter Row's downtown, built** (2027-01-01, the section DOWNTOWN, straight below the schools: `DT_SITES`, added to `CV_SITES`; outside only, doors shut,
  the rooms seen through the glass): the map's tallest, tower, parking-garage and Scooter Row mid-rise blocks.
  - **Lodestar Square** `plb87812,4381` (414, tallest): Lodestar Tower, limestone stepped back to a copper spire, the highest thing in the city; Argosy Tower, blue
    glass cut off at a slant, a glazed bridge between them; Tamarisk House, white and eight-sided; the square with its fountain.
  - **Northlight Plaza** `plb90082,8496` (164, tallest): Northlight Tower, green glass with a helipad; Ledger House, a concrete grid. **The Prow** `plb86796,7308`
    (160, tallest): terracotta, run to a point. **Quarterdeck Towers** `plb84629,8773` (159, tallest): twin round
    towers, bronze fins, a ring for a crown each, a glass bridge between them, on a round-cornered base that fills the block: shops, car park, a roof pool and gardens; the Signal Flag cafe's patio and a flower bed on the block's point.
  - **The Brightwater** `plb93123,1272` (651, tower): the hotel, a copper mansard and a carriage drive.
  - **Riverside Garage and Heron Court** `plb77804,4775` (35, parking garage): five levels and a spiral ramp; two blocks of balconied flats and their garden.
    **Bramley Garage** `plb79972,10964` (417, parking garage): brick, over a row of shops.
  - **Copperline Lofts** `plb104474,5018` (mid-rise), with Cinnabar House behind it. **Harrier Terrace** `plb105411,12814` (mid-rise), with Ashlar House beside it.
  - **Windlass Tower** `plb93138,3520` (652, tallest): a twisting oval tower, white floors and blue glass under a sweeping glass crown, on a round-cornered podium with a
    roof pool; the podium's south-east corner is the charge depot that stood there first (Scooter Row Charging 2), its door and room unchanged, the upper floors over it.
- **The civic blocks, built** (2027-01-01, the section THE CIVIC BLOCKS, straight below DOWNTOWN: `CB_SITES`, added to `CV_SITES`; outside only, doors shut, the rooms
  seen through the glass, people about by day, windows and lamps lit at night): the first of what the map still had planned on ordinary blocks.
  - **Tollgate Market** `plb40343,70612` (market hall, Market): a brick arcade with a trader behind each arch, a glazed clerestory under a zinc roof, the clock over the
    way in, a square of stalls and a fountain before it.
  - **Bellwether College** (campus, University): the quad and its bell tower on `plb14032,41719`; **Hawthorn Library**, the Linnet Science Centre and the students'
    union on `plb13927,37858`.
  - **Saddlers Yard** `plb78296,21686` (mid-rise, Old Town): flats over shops, an iron arch, the garden court, the workshops behind.
    **Cablehouse Court** `plb16003,68699` (apartments, Meridian): white balconied flats round a pool court.
  - **Sugar Hill Fire Station** `plb37283,13582`, **University Police Station** `plb11098,45061` (both whole blocks, no housing garden planted on a civic site's block),
    **Meridian Post Office**, a plot (12289,67226) among `plb12173,66780`'s shops.
  - **The rest of the college** (University): **Larkspur Theatre** and its art studios `plb9104,41458` (a round glass foyer, a boarded fly tower, an open-air stage);
    **Fernhollow Botanic Garden** `plb11376,42478` (a glass dome between two glass ranges, palms and cactus seen through them, lily ponds, a rose walk);
    **Ironwright Hall** `plb13802,44448` (engineering: a saw-tooth workshop, a gantry crane in the yard, a great cog); **Harefield Sports Hall** `plb16939,42371`
    (a barrel roof, the playing field and its benches). Halls of residence: **Thistledown Hall** `plb8322,37217` (stepped gables round a garden court),
    **Kestrel House** `plb16315,45041` (a round tower, its court), **Juniper Row** `plb16902,39316` (five boarded houses, vegetable plots).
  - **Mid-rises**, a manner to each hood. Sunset Terrace: **Paloma Arms** `plb55852,38047` (a deco block, its corner in round glass, a palm court and kiosk),
    **Casa Limonero** `plb74997,44292` (three white steps under clay tile, an arcade, a lemon court). Market: **Cooperage Lofts** `plb34946,70620` (the old barrel works,
    its saw-roofed taphouse and yard). Little Harbor: **Mizzen Row** `plb64633,59966` (three gabled clapboard houses, a signal mast, a dinghy), **The Packet**
    `plb76835,68608` (flats in the shape of a steam packet). Old Town: **The Almoners** `plb56861,18602` (pale stone, a slate mansard, a round corner turret).
    University: **Prisma** `plb25204,46251` (coloured boxes set one over another), **Copperbeech** `plb10946,30095` (three six-sided towers round a pond). Meridian:
    **Semaphore House** `plb3460,64268` (a slab cut by an open garden floor), **Switchback Terrace** `plb7321,71255` (six houses going up like steps). The Bluffs:
    **Cormorant House** `plb97221,35004` (cedar flats under a row of shallow vaults, a fire ring).
  - **Meridian Heights' apartments**: **The Breakers** `plb12056,72021` (a long white front with four drum bays of sea-green glass, a ball court), **The Heronry** `plb22154,66822`
    (five coloured houses on white legs, a boarded walk, two reed ponds), **The Gateway** `plb15675,64979` (two stone wings joined over an arch three floors high, a fountain
    court through it), **Orchard Square** `plb18555,74717` (cream and brick flats round a square of fruit trees, an orchard, raised beds up the long strip), **Terracine**
    `plb4989,60404` (two hillsides of set-back planted floors facing over a pool), **The Pebbles** `plb18730,78598` (three ovals, raked gravel, a court and play yard behind),
    **The Car Barn** `plb6390,63818` (the old cable car sheds, five gables, car 12 on its turntable).
  - **Police**: **Harbor Police** `plb67332,62056` (Little Harbor: white clapboard, a glazed lookout tower), **Meridian Heights Police** `plb15536,71611` (blue glass over
    pale stone), **Warehouse District Police**, a plot (37957,41102) on `plb38194,41113`'s open green, its two homes as they were (brick, a saw-tooth garage).
  - **The hoods' stations** (2027-01-02, the section THE HOODS' STATIONS, after PLAN_SHOPS: `STN`; Sir: "Take a shop's place"): the fire stations, police stations and post offices
    still wanting, so every hood now has all three. Each stands in a shop row in the place of one or two shops, wall to wall with its neighbours, in its hood's own manner
    (`STN_LOOK`); a fire station or a police garage has its drive over the walk and its kerb dropped. Outside only. No homes went. Another: add a row to `STN`. `back`: one grown into the yard behind it (Scooter Row's police, circled by Sir 2027-01-02).
    - Sugar Hill: police `plb41204,21855` (was Plum Playthings); post `plb51754,18632` (was Saltbox Retro).
    - University: fire `plb24253,34724` (was Laurel Wheels and Quad Puzzles); post `plb4636,33783` (was Mascot Pinball).
    - Little Harbor: fire `plb67688,70736` (was Starboard Chandlery and Spindrift Cleaners); post `plb67688,70736` (was Net Loft Photo).
    - Market Dist.: fire `plb32196,67714` (was Harvest Carpets and Weighbridge Gems); police `plb50538,65094` (was Harvest Lunch); post `plb50584,62574` (was Haggler's Bread).
    - Meridian Hts.: fire `plb7039,57205` (was Parapet Bookshop and Cogwheel Suds).
    - Old Town: fire `plb66047,19751` (was Cornerstone Bird Seed and Tannery Chambers); police `plb72628,18986` (was Cobble Playthings); post `plb68662,9953` (was Cobble Tours).
    - Palm Gardens: fire `plb89362,68478` (was Lagarto Boxing); police `plb97051,80220` (was Bromeliad Shoes); post `plb97906,63324` (was Plantain Chambers).
    - Scooter Row: fire `plb98814,11618` (was Turbo Needle and Torque Bento); police `plb98814,11618` (was Clutch Playthings); post `plb102542,7057` (was Moped Vintage).
    - Sunset Terrace: fire `plb65451,41608` (was Sundial Aquatics and Ember Maki); police `plb73157,35680` (was Afterglow Arcade and Amber Retro); post `plb69766,40668` (was Sundial Games).
    - The Bluffs: fire `plb91770,44195` (was Raven Trains and Basalt Portraits); police `plb98110,28674` (was Summerset Photo and Cairn Vintage); post `plb93510,49019` (was Ladder Discs).
    - Warehouse Dist.: fire `plb34299,36805` (was Pallet Inn); post `plb34299,36805` (was Gantry Lofts).
  - **Sweetbay House** `plb46510,9062` (Sugar Hill's mid-rise, built 2027-01-02, `SUG_SITES`): a painted house grown to five floors, lilac boards behind white verandahs, a
    round turret under a witch's hat, a blue wing over the Sugar Bowl tea room and a lower green one; the long garden behind with its summerhouse. Outside only.
  - **Built round the charge depot that stood there first** (Sir, 2027-01-01: "Build round the depot"; the section ROUND THE CHARGE DEPOTS, `CD_SITES`; the depot's door, sign and
  - **A charge depot among shops IS its corner** (Sir, 2027-01-02, a line drawn round one from shop to shop: "Boost the depot to fill the area"; the section THE DEPOT CORNERS, `dcrOf`). One depot from
    the wall of the shop on one side to the corner of the shop on the other and back to what stands behind it, its roof up to theirs (324 to 480), its doorway, sign, room and mat where they were.
    The ground is worked out when it is asked for, from what stands there (shops, wings, fills, stations), so a re-planned row still meets it; nothing is laid by hand. Kept clear: 130 before every shop's front (a shop whose door is right behind the lot: the depot goes no deeper than its lot).
    Not: a house block's depot, one with no neighbour within 500, one a whole building is built round.
    room unchanged, the building over and round it as at Windlass Tower): **Pennyweight Market** `plb28972,67823` (Market's second hall: a round white and cobalt hall under tiers of
    green copper, gilt scales on top, a square of stalls and a fountain, a range of shops out to its gatehouse over the depot); **Flamboyan Court** `plb93648,68628` (Palm Gardens:
    coral flats with thin white balconies, a stair tower of pierced blocks under a butterfly roof, a pool, red flamboyant trees); **The Dyeworks** `plb50583,67952` (Market: a
    whitewashed mill, coloured cloth in its drying loft, a banded chimney, vats of indigo, weld and madder); **Frangipani House** `plb96658,70372` (Palm Gardens: three painted timber
    houses, a verandah to every floor, a garden with a thatched round house and hammocks); **Skerry Light** `plb92088,35376` (The Bluffs: slate-blue boards over fieldstone, a banded
    light tower over the depot whose beam turns at night, a compass in the garden).
  - **Built round the lone depots** (Sir, 2027-01-02, nine of the eleven lease depots that stood by themselves on an empty block; the section THE LONE DEPOTS, `CD_LONE`; each block laid
    and planted to its edge, the depot unchanged). Warehouse Dist., five works: **Hawser Row** `plb44986,52186` (ropemakers: a plum-brick store with hoists, a dock, a long tarred ropewalk);
    **Frostline Cold Store** `plb32560,47477` (glass and ash offices, a store banded in ice blues, reefer trucks at six sealed doors); **The Barleycorn** `plb31428,41733` (a maltings: buff brick,
    a hoist tower, silos, cowled kilns, hops); **Heartwood Timber** `plb41667,33659` (black boards and honey timber, a saw mill, a racked yard, three vaulted sheds); **Tallboy** `plb46058,48509`
    (a furniture store in cream fluted concrete, lock-ups with coloured doors, removal vans). University: **Almagest Court** `plb18912,45417` (honey limestone and slate round a garden, a copper
    observatory dome over the depot, a sundial). Little Harbor: **Windrush Yard** `plb60875,57930` (boatbuilders: silver shingle, an oxide-red shed with a hull in frame, boats ashore, a hoist) and
    **The Silver Darling** `plb60526,73340` (a smokehouse: whitewashed brick, tarred boards, pantiles, smoke vents, fish on racks). Scooter Row: **Turkey Trot Lanes** `plb105818,22700` (a 1950s
    bowling alley, a giant pin over the depot, a car park, crazy golf with a windmill). `plb36847,33545` and `plb32037,75449` stay empty for the truck fleet.
  - **The Flats' depots the same** (Sir, 2027-01-02: "Look over all the for lease depots and see if this could help them"; `dcrFlat`): blocks 2,8, 7,4, 8,1, 4,7 and 1,6 run from the
    shop on their left to the one behind them on the side street; the fenced slot and its alley gate are gone (`commercialEdgeGatesOf`), and the crew who fetch Tipsey out of the yard go in by
    the block's open neck (`dcrNecks`). Left as they were: 2,0, his own garage, and 1,4, whose yard is the Kart Works' practice loop.
- **Mountain trails, planned** (Sir, 2026-12-22: "lets plan for more trails in the mountains surrounding the city in a few key spots"):
  on the map dashed green with their trailheads (`MTN_PLAN` in render.js), the built ones solid brown. Not built yet:
  - **Vista Summit Trail** (built 2026-12-26): off Sierra Vista's turning circle across the top terrace's garden, out over the hills' lower shelves on a timber trestle (MT_TRESTLE) level with the terrace, then switchbacks up the top two risers to a lookout on the plateau's lip above the estate.
  - **High Plateau Traverse**: off the Ridge Run's east end up onto the plateau, round the west tarn, along Lake Palma's north shore,
    round the east tarn, to a lookout over Scooter Row.
  - **Ferris Climb** (built 2026-12-28): from Sugar Hill's top street (x 53176) up the five risers in switchbacks between x 50200 and 53400, then north across the plateau to meet the Traverse short of the west tarn.
  - **Palma Reservoir Loop** (built 2026-12-26): from Old Town's top street (x 77418) up the river's east bank in switchbacks, north to the dam, over the dam's top on a railed walk, round Lake Palma; a spur north to the Traverse.
  - **Mirador Lake Loop** (built 2026-12-28): from Scooter Row's east edge street (y 19081) east across the foothill band to Mirador Lake's west shore, then all the way round it clear of the stony shore.
  - **Range Lakes Trail** (built 2026-12-28): from The Bluffs' east edge street (y 44400) over the east band's trail to the range's middle lake and round it, south to the third and round that, down to a lookout over Palm Gardens (118900, 76300).
  The whole-city map now runs to x 42.2 and y -8.4 blocks, so the range's lakes and the plateau show.

- **Bike runs, planned** (2027-01-01): five more downhill runs like THUNDERHEAD, one to each hood by the mountains: `docs/bike-runs-plan.md`, map `docs/city-plan/bike-runs.jpg`.

- **Hill neighbourhoods on the north range** (`HILL_ROADS`, built 2026-12-31): Golden Steps (x 57000-71500, in at x 60600), Mirador Heights (x 99000-113100, in at x 100096), Orchard Rise (x 108800-127300, in at x 108800), and (2027-01-01) Timberline (x 81000-93300, in at x 90200): log cabins and A-frames in the pines, south of Mirador Creek, its lane running west first and east along the top to just short of the Old Seam Mine; and Skyline Terraces (x 35700-48900, in at x 48900 between the scout camp and the Ferris Climb trailhead): glass and concrete, a pool on every terrace, over Sugar Hill. The stables, vineyard and amphitheatre lawns stay south of y -2000 there and leave the road at x 60390-60810 open.

## Hill and remote places (Sir, 2027-01-01)

Eight more places up on the hills ("some can even be remote also they can include fire watch stations and ranches"), in build order; each is a node in `build_queue.json` (`hills-*`):
- **Built**: Fire watch stations: four lookout towers along the high plateau, each in sight of the next, each with a ranger's cabin, water tank and helipad, a dirt track in off the trails.
- **Built**: High Plateau Ranch: a big ranch house, a red barn, a windmill, corrals, cattle and horses on open grass.
- **Built**: Timberline: a hill neighbourhood (20 or more houses, a road up) on the north range between the Palma and Mirador trails: log cabins and A-frames in pine woods, gravel lanes, stone chimneys.
- **Built** as Skyline Terraces: a hill neighbourhood (22 houses) of low glass and concrete homes with pools. Planned as Bluffs Terraces on the east foothills above The Bluffs; those are flat, so it is on the north range.
- **Built** as Fold Farm: a stone farmhouse, drystone walls, a shearing shed, the flock on the plateau.
- **Built**: Tarn cabins: six off-grid cabins round the west tarn, docks, canoes, solar panels.
- **Built** as Seam Town: a miners' ghost town a block and a half north-west of the Old Seam Mine's west entrance: a leaning saloon, an assay office, one house still lived in.
- **Built**: Hilltop monastery: a bell tower, a cloister garden, beehives.

## The edge lands (Sir, 2026-12-26)

The grass between the city's outer streets and the hills is not park (it was the map's default edge fill). Sir: "this is an opportunity for us to
add things that are missing and would be in these spaces"; "we need more add those and plan for more"; "give them boundaries not just names";
"You don't integrate them into the maps existing space".
Each site is built INTO the city's edge, not as a box beside it:
- It takes its edge block(s) of the plan (the row along the top street, the column along the east edge street; block numbers are
  `plBlocks(P).list` indices) and the lawn behind them; the stretch of top/edge street between them is closed through the site, as Kickstand
  Works' streets are (SP20), and the side streets meeting it are its gates. Parks on the edge (blocks 229, 403, 657, 366, 679, 640) stay parks.
- The lawn part: north from y -760 (the top street's pavement ends at -700), flat to the hills' toe at about y -2100, deeper parts notching the
  hills (`hillNotchToe`, as Tide Pool Elementary), never past y -5160; east from x 110260 into the foothill band (to 114640).
- The trailheads sit where the trails leave the street (Ferris Climb x 53176, Palma Reservoir x 77418, Mirador y 19081, Range Lakes y 44418);
  the water tower, observatory and the two east trailheads take lawn only (no edge block in front of them). Nothing on the stream (x 74700-75400).
- Every site takes ALL the open land in its stretch out to the street pavements (Sir, 2026-12-26: "Why are you not including the land that
  is part of the map ?"; "So the same for all the edge builds"): its lot is its blocks, the lawn and the verges between, traced from the plan
  (streets and their pavements, blocks); the outlines are in docs/city-plan/render.js (EDGE_LANDS).
- **Built (2026-12-28), the ground of the Season 1 ones:** `EDGE_SITES` in `game/index.html` (fence, gates, the hills notched behind, `edgeLand`,
  `edgeNotchToe`, `edgeCutStreets`). The nursery (block 206) and the Ferris Climb trailhead (block 224) close the top street between their block and
  their lawn, a swinging gate at each end and a wicket in each pavement; the water tower, the observatory and the scout camp take their lawn only
  and the street past them stays open (the camp's block across the street is Pier's End, a park, and edge parks stay parks). The fence stands at
  y -930, behind the pavement's paving. The drive-in is its block alone (`own` in EDGE_SITES: no lawn, its
  streets open, a gate and driveway each side: `diDrives`), so the Foothill Scramble keeps its start and finish on the lawn over the street.
- **Built (2027-01-01), the east edge's kit:** `EDGE_EAST` in `game/index.html` ("THE EAST EDGE", after `edgeCutStreets`; the builders are in "THE EAST EDGE SITES"). Lawn lots behind the
  east edge street, which stays open to traffic; no plan block is taken. A new one is an entry and a builder:
  - The entry: `{ id, name, icon, x0: EE.x0, x1, y0, y1, doors: [[ya, yb, opts]] }`. `EE.x0` (110420) is the fence's line behind the pavement's paving. A door is an opening in the west
    fence, its kerb dropped and its drive laid over the pavement; `{ trail: 1 }` is a trail's own mouth (its drive stops where the dirt begins). `back`, `north`, `south` are openings in those fences (a trail's way on).
  - The builder: `ED_BUILD[id] = (k, E) => {}`, the north sites' own kit (`k.put`, `k.box`, `k.round`, `k.live`, `k.folk`, `k.paint`, the `ed*` helpers), with `k.people(scene, t, keyQueue, layerFor)`
    for people who move and `k.water = { in(x, y), z }` for water sunk z below its rim (a kerb to him at a crawl, in with a splash at speed, as the range's lakes).
  - Done for it: fence, solids, map pin, the fog's opening, its map slice (the block's across the street), the scattered planting kept out (`eastPlantBlocked`).
  - The ground: all of the foothill band is flat to drive and draw on; its hills are shading alone (`eastLandGeo`'s z). A lot lays that shading flat and eases it back in over 700 past its fence
    (`edgeEastFlat`), so any depth to x 114640 will do; keep off the band's own trail (from y 31280 south, x about 112700-112860: give the lot `north` and `south` openings on it, or stop short).
  - The east is in FRONT of its street on the screen: nothing within about 1.1 times its height of the pavement (x 110220); low trees along the fence, big things toward the back.
  - Shared pieces: `eeArch` (the name over a door), `eeStalls`, `eeGravel` / `eePaths` (rects or paths that run together under one edge), `eeTree`, `eeRock`, `eeBench`, `eeTable`, `eeBoard` (a
    trail's map), `eePrivy`, `eeFence`, `eeHerd` (beasts wandering a pen), `eeBarn`, `eePeople` (who is there and its hours; they change only while it is off the screen).
- **The Fairgrounds** (Sir, 2026-12-31: "Let's build it"; the drawing docs/city-plan/fairgrounds.png; `FAIR` in `game/index.html`): Sugar Hill's blocks
  224-228 and the streets between them are one walled ground (`fairMark`), no pavement round it, four gates (main south, north, east, deliveries west), its
  own paths; the carousel stands where it did; the Ferris wheel (`FW`) in the middle of the midway. The rides and stands (`FAIR_RIDES`): the roller coaster west, the swings north-west, the bumper cars west of the carousel, the games row and food court east, the show barn north-east, two toilet blocks. Parking: block 304 and block 667 with the triangle beside it
  (the short street between them closed). Every other block keeps its number: `b.num`, no longer its place in `plBlocks(P).list`. The top street between
  224 and the Ferris Climb trailhead is open again. The rides still to build are on the queue (`fair-*`). The mid-rise and the shops planned on 224-227 are off them;
  the depot for lease on 224 moved to the hood's next free corner (`depotPlanLots`).
- Gaps stay grass and trees. The golf course takes the old range, lookout, campground, storage and works yard lots (Sir, 2026-12-26); then the bike park, solar farm and gas station lots too;
  the gas station and diner go into the city (site to choose), the campground and storage to the east edge's south end; the bike park and solar
  farm go up in the east hills (Sir's sites), the works yard waits for a new site. The north-east corner and the east edge down to the orchard are
  homes (Sir, 2026-12-26: "Lets make this homes"), the radio mast moved to block 616.
- The gas station and diner went into the city (Sir, 2026-12-26): Scooter Row's plan block 171, its corner on the main avenue between the
  crossing (94166,11927) and the overpass's west end (block 170 opposite holds the police station).
  **Not built, the site is taken** (checked 2027-01-01): that block (centre 95112,15519, numbered 167 today) now has seven houses with their garages and
  yards on it and the overpass through its middle; the block numbered 171 today (centre 96902,19007) is a thin wedge with a house on it. It needs another
  site, or those houses taken off (`PLAN_HOMES`' `keep`).

| Place | Hood | Edge | Season | Blocks | Lawn | What |
|---|---|---|---|---|---|---|
| Drive-in cinema | Sugar Hill | north | 1 | 404 | - | **built 2026-12-28**, on block 404 only (Sir, 2026-12-28: "lets go with 404 only for the drive in"), its streets open: the screen at the west end, 40 stalls on arcs facing it, snack bar with the projection booth on its roof, ticket booth, marquee; in off the south street, out to the north one; alive at night |
| Plant nursery and tree farm | Sugar Hill | north | 1 | 206 | x 34700-37800, y -2760--760 | rows of potted trees and shrubs, poly tunnels, a sales shed |
| Water tower and reservoir | Sugar Hill | north | 1 | - | x 38200-41400, y -3360--760 | the town's tank on legs and a fenced reservoir with a pump house |
| Observatory | Sugar Hill | north | 1 | - | x 41800-44000, y -3360--760 | a white dome on the slope, a small car park; night visits |
| Scout camp | Sugar Hill | north | 1 | 402, 223 | x 44381-48400, y -3560--760 | cabins, a campfire ring, a flagpole and a canoe rack |
| Ferris Climb trailhead | Sugar Hill | north | 1 | 224 | x 49398-54200, y -2060--760 | car park, trail map board, fountain and snack hut where the Ferris Climb leaves the top street (x 53176) |
| Riding stables | Old Town | north | 2 | - | x 54461-60390, y -1760--930 | **built 2027-01-01**, lawn only (the block across is houses), its street open: a yard with boxes on two sides, horses looking out over their doors, hay barn, muck trailer, horseboxes and cars; a white-railed ring with jumps and two riders by day; two paddocks of five horses; a north way out under the hill, its path running west to the Ferris Climb |
| Vineyard and winery | Old Town | north | 2 | - | x 60810-64100, y -1760--930 | **built 2027-01-01**, lawn only, its street open: eleven vine rows, a tasting room with a terrace (pergola, tables, strings of bulbs), the crush shed with its barrels, basket press and steel tanks, cars |
| Amphitheatre | Old Town | north | 2 | - | x 64448-68300, y -1760--930 | **built 2027-01-01**, lawn only, its street open: a bandshell and five curved banks of stone and grass facing it, light masts, ticket and drinks booths, cars; the band rehearses 10-17, and from 18.5, once it is dark, plays to full banks under stage lights |
| Golf course | Scooter Row | north | 4 | - | x 68660-106960, y -1770--930 | **built 2027-01-01**, lawn only, its street open: nine holes, par 37 (the strip is 840 deep, one real hole wide, and the houses behind stand on the first shelf, so eighteen would not fit), in six pieces between what crosses it, every crossing open: x 68660-74300 (holes 8 and 9), 76110-77230 (the ninth's green), 77640-89960 (car park, clubhouse, pro shop, putting green, driving range, holes 1 and 2), 90440-95210 (3, over a pond, and 4), 95660-99880 (5), 100340-106960 (6, with a pond, and 7); the stream is the ninth's water, the one cart path over it on a footbridge (y -950); the Palma Reservoir Loop starts beside the clubhouse car park (x 77418) (Sir, 2026-12-26: "Lets merge all of these to make a golf course") |
| Edge homes | Scooter Row | east | 4 | - | x 110440-114000, y -2200-10880 and the corner west to x 107000 | **built 2027-01-01** (`EDH`, THE EDGE HOMES; the hill behind the north side is Orchard Rise's): a lane (centre x 110850, 260 wide) in off the edge street at y 900 and y 7800, from an arm along the north side (y -1000, x 109340-112880) down to a turning circle at y 10250 by the orchard; eight houses on its east side with their backs to the hill, three on the north side facing south, one more on the top street west of Orchard Rise's road (x 107120-108400); each with a garage, a drive, a car, a post box and a front path; the eight east gardens climb a hill 150 high (patio, stepping stones, a feature at the top, beds, fruit trees, sheds, things to play on) to their back fences at x 113050, a meadow bank beyond; nine lamps, residents 8-19.5, some windows lit after dark. Outside only, no walk-ins |
| Orchard and farm stand | Scooter Row | east | 4 | - (652 left alone) | x 110420-113060, y 10943-14400 | **built 2027-01-01** (`orchard`): eleven rows of apples and citrus with a farm track up through them, a red farm stand heaped with crates, cider barrels, pumpkins, ladders and picking crates, a wagon of bins, a small car park; in at y 13500-13800 |
| Old quarry swimming hole | Scooter Row | east | 4 | - (650 left alone) | x 110420-113460, y 15637-18600 | **built 2027-01-01** (`quarry`): the pit flooded 70 down, cut benches behind it, ledges, steps, slabs with sunbathers, an old derrick with a rope a swimmer swings out on, lets go of and swims back round to; car park in at y 18040-18340 |
| Mirador Lake trailhead | Scooter Row | east | 4 | - | x 110420-111560, y 18800-20400 | **built 2027-01-01** (`miradorhead`): car park in at y 19700-20000, map board, bench, fountain, bike racks, privy, where the Mirador Lake Loop leaves the edge street (y 19081), open through the lot |
| Petting farm | Scooter Row | east | 4 | - (648 left alone) | x 110420-113060, y 21161-24639 | **built 2027-01-01** (`pettingfarm`): a red gambrel barn, goats with a spool to climb, sheep, hens and their house, ponies and a calf, pigs, a feed stand, children feeding them; a car park with the school bus in it, in at y 23560-23900 |
| Hang-glider launch | The Bluffs | east | 4 | 646 | x 110420-112460, y 26053-29755 | **built 2027-01-01** (`hanggliding`): a 250 high bluff with a grass bank up it, a timber launch ramp, a windsock, a glider always on its round (runs off, soars, lands in the circle, walks back up), gliders on a rack, parked and being rigged, the club hut, a car park in at y 29070-29370 |
| Water treatment works | The Bluffs | east | 4 | 644 | x 110420-112120, y 32300-35345 | **built 2027-01-01** (`waterworks`): four round settling tanks with turning arms, five filter beds, pump house, two silos, control building, pipes and valves, a yard with pipe stock, all in chain link; a sliding gate at y 34780-35060. Starts at 32300, clear of the trailhead pad there, and stops short of the hill trail |
| Wind turbines | The Bluffs | east | 4 | 633 | x 110420-112480, y 36843-41800 | **built 2027-01-01** (`windfarm`): five turbines 1080 to the hub along the back with a service track, a fenced substation, a spare blade on cradles, a sheep pen, map board and picnic table; car park in at y 39180-39480. Stops short of the hill trail |
| Range Lakes trailhead | The Bluffs | east | 4 | - | x 110420-111560, y 43200-45400 | **built 2027-01-01** (`rangehead`): car park in at y 43640-43940, map board of the three lakes, a timber shelter over tables, a fire ring, where the Range Lakes Trail leaves the edge street (y 44400), open through the lot |
| Wildflower meadow and apiary | The Bluffs | east | 4 | 109, 111 | x 110420-112600, y 45800-53765 | **built 2027-01-01** (`apiary`): two looped meadow paths through drifts of flowers, fifteen stands of three hives, beekeepers in veils, a honey shed and stall, an insect house; car park in at y 49620-49920. Stops short of the hill trail |
| Sports park | Palm Gardens | east | 5 | 112, 705, 557 | x 110420-112540, y 55669-64536 | **built 2027-01-01** (`sportspark`): three fenced tennis courts with games on, a clubhouse with tables, a baseball diamond (backstop, dugouts, stands, scoreboard, a game by day), a full soccer pitch with a match, two car parks, floodlights; in at y 57520-57780 and 63470-63730. Stops short of the hill trail |
| Hilltop spa hotel | Palm Gardens | east | 5 | 615, 430 | x 110420-112560, y 65569-70339 | **built 2027-01-01** (`spahotel`): the Hilltop Spa, stepped blocks of two to seven floors with balconies, a reception canopy and drop-off round a fountain, two pools with sunbeds, cabanas and a thatched bar, guest parking, a spa pavilion with hot pools and a yoga deck; lit at night; in at y 66660-66940 and 68840-69100. Stops short of the hill trail |
| Campground and RV park | Palm Gardens | east | 5 | - | x 110420-112460, y 77300-81000 | **built 2027-01-01** (`campground`): Pine Camp, seven trailers and motorhomes on gravel pitches round a loop, tents and bell tents, fire rings (one big one with a guitar), a camp store, wash house, map board; in at y 79960-80260. Stops short of the hill trail |
| Self-storage | Palm Gardens | east | 5 | - | x 110420-111560, y 81200-83000 | **built 2027-01-01** (`storage`): an office and keypad at a sliding gate, three rows of eight numbered roll-up units (one open, being filled), trailers and a boat laid up; in at y 81460-81740 |
| Radio mast | Palm Gardens | east | 5 | 616 | x 110420-112060, y 73645-77050 | **built 2027-01-01** (`radiomast`): KTDE 98.1's guyed mast, 1060 high, red and white with red lamps (the top one flashing), in a fenced pen; the relay hut, two big dishes, a generator, the station's van; in at y 76360-76640 |
| Solar farm | The Bluffs | east hills | 4 | - | x 116300-127051, y 30521-42546 | **built 2027-01-01, made the whole site the same day** (`EH_SITES` `solarfarm`): a hill of its own, five terraces up to z 550 (650 on the east side) behind earth banks either side of a middle lane, a meadow field below them; 264 tables (240 fixed, tipped south, and 24 on twelve tracker rows turned east), with gaps where the rock comes through; a lane up the west side and one up the middle with a way onto each terrace; the yard by the gate (inverter house, transformers, batteries, site hut, trucks), STATION 2 on the top terrace with six battery containers, a substation at x 124900-126300, y 38040-38800 whose line runs off south on three pylons to a cable post, a floor to look out from at 119200, 32230, a weather mast, three flocks of sheep; chain link all round, the gate on the west (y 38090-38430). In by the Solar Farm Track (a row in `mtTrails`) from the edge street at y 36100, between the water works and the wind farm |
| Mountain bike park | Scooter Row | east hills | 4 | - | x 117832-133307, y 16871-29221 (round Mirador Lake, its loop and the way in, which are left as they were) | **built 2027-01-01, made the whole site the same day** (`EH_SITES` `bikepark`): a mountain of its own, the lookout at z 780 over the lake, the summit at z 1,225 north-east of it. Lines (`EHB_LINES`, about 216,000 units): THUNDERHEAD (the signature run, 30,400, start tower on the summit to the arena at the south-east foot: ramp, ridge, drops, canyon gap at 130300, 25050, plank walls, rocks, woods, the big jump before the stands, finish arch at 129180, 28300), EASY DOES IT (green, 25,700), LOST PINES (21,400, in the woods), RIBBON (18,400, flow), KNUCKLES (12,600, rocks and decks), KNIFE EDGE (10,300, the ridge), BIG AIR (9,500, jumps), SLOPESTYLE (3,800), CROSS COUNTRY right round it (58,700), and LAKE CLIMB, EAST CLIMB and SKYLINE up (SKYLINE over EASY DOES IT by a timber bridge at 128705, 24025). Hub at the way in: hire hut, racks, repair stand, wash, pump track, skills ground. In by the Bike Park Trail (`mtTrails`). A challenge reads a run with `mbRun('thunder')`. Still to build: the race on it |
| SALTLINE (bike run) | The Flats | north plateau | 4 | - | x 12000-27240, y -23420 to -10820 | **built 2027-01-01** (`EH_SITES` `saltline`, THE BIKE HILLS): sandstone bluffs 1,800 over the plateau (z 3,040), a shelf to each leg and banded rock faces between, sea stacks, palms, a cove with its own surf at the foot of the big jump; the run 45,200 long (`mbRun('saltline')`), start tower at 22600,-20700, over the cliff by the cove at 19000,-15600, three chutes, the arena along y -11600 with the finish at x 18800; CLIFF CLIMB up the east side; in by Saltline Track off the High Plateau Traverse at 33000,-8400 |
| WHITEOUT (bike run) | Sugar Hill | north plateau | 4 | - | x 48220-58300, y -28420 to -17220 | **built 2027-01-01** (`EH_SITES` `whiteout`, THE BIKE HILLS): the one snowy peak, 1,850 over the plateau (z 3,090), snowed pines, falling snow; the run 28,700 long (`mbRun('whiteout')`), start tower at 54300,-25500, through an ice cave at x 51560-52640 on y -22900 and straight over a gap at its mouth, ice patches, two chutes, the arena along y -18480 with the finish at x 50200; SNOWCAT ROAD up the east side; in by Whiteout Track off the High Plateau Traverse at 52700,-16200 |
| THE OLD FLUME (bike run) | Old Town | north plateau | 4 | - | x 58440-74260, y -28000 to -16940 | **built 2027-01-01** (`EH_SITES` `flume`, THE BIKE HILLS): a wooded hill 1,500 over the plateau (z 2,740), pines and gold birches; the run 31,300 long (`mbRun('flume')`), start tower with its winding wheel at 60700,-25700, plank chutes, three trestles and THE BROKEN TRESTLE over its ravine at 62200,-19040, the old flume's trough on its bents down both sides, a winding house and frames, two chutes, the arena along y -17900 with the finish at x 72000; MULE ROAD up the east side; in by Flume Track off the High Plateau Traverse at 71000,-16300 |
| MONSOON (bike run) | Palm Gardens | east hills | 5 | - | x 116200-132160, y 76030-88490 (but the Range Lakes Lookout's corner, left as it was) | **built 2027-01-01** (`EH_SITES` `monsoon`, THE BIKE HILLS): a green hill up to z 1,350 in its own warm rain, palms, ferns, mud; the run 42,300 long (`mbRun('monsoon')`), start tower at 129700,77700, through the waterfall off a rock arch at 126600,81955, two rope bridges over the stream at 125200,84090 and 121340,85724, a pool, two chutes, the arena along y 87640 with the finish at x 118700; UMBRELLA ROAD up the east side; in by Monsoon Track off the Range Lakes Lookout at 119600,75000 |
| KNIFE EDGE (bike run) | The Bluffs | east hills | 4 | - | x 127150-133170, y 29260-46480 | **built 2027-01-01** (`EH_SITES` `knife`, THE BIKE HILLS): a bare slate ridge up to z 1,100 with a drop down both sides, fins and cairns; the run 21,900 long with no banks (`mbRun('knife')`), start tower at 130600,31100, the three notches one after another at 130370,41606, 129700,42130 and 129030,42700 under their masts and cable, two short cuts, the arena along y 45900 with the finish at x 129150; CAIRN PATH up the east side; in by Knife Edge Track off the Range Lakes Trail's ring at 127000,48500 |
