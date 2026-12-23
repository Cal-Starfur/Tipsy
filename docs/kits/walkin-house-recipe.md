# Recipe: a house walk-in, bigger inside, its garage a building of its own (walk-in kit W31-W37, H1-H12)

The pattern every house walk-in follows (Sir, 2026-11-28: "lets build a kit for houses with our bigger size that includes all of the rules
and adds our garage door kit to it"). A house is not a shop: it has a garage, a yard, and room to sprawl -- so the room is **bigger** than a
shop's and grows **to its block's edge**. Everything the shop recipe (`docs/kits/walkin-shop-recipe.md`) says still holds unless a rule
here says otherwise. **The Tweakers' house is the exemplar** (`TW_WING`, `TW_IN`, `TW_PLAN`, the LIB entry 'Tweakers House Interior').

> **NO EXTERIOR IN THE INTERIOR (Sir, 2026-12-23: "get rid of the interior from having an exterior, so if you go out of either the house or the
> garage you are back outside").** A house walk-in is the inside of the house and the inside of its garage, **two rooms, nothing between them**:
> no room yard, no hall across one, no neighbours' lots ghosted under it. Every door either building has on the street is a real way out
> (and in), at the very place the street draws it; out of any of them he is in the street's yard (H1's yard kit), and crosses it to the
> other building. H2, H5 and H6 below are written for this ("HOUSE APART"). **The Mensahs' chattel house is its exemplar** (`MNS_IN`,
> `MNG_IN`, the LIB entries 'Mensah House Interior' and 'Mensah Garage Interior'). The rooms not yet rebuilt this way still carry the old
> wing (H5-old, H6-old at the end): rebuild them by this one, house by house, never by adding a yard back.

## H1. The exterior keeps its face; its yard carries the family's signature pieces -- the yard lives OUTSIDE only
- The house's street face, roof, colours and kit props stay as the house kit draws them (shop recipe 1). Its lot may carry the family's
  yard (Sir, 2026-12-22, the house yard kit, replacing "the exterior never changes"; 2026-12-23, "let's make it as close as we can"): as
  many of the pieces its own room's yard has as the lot holds, taken from the yard kit (`HOUSE_YARD`, one table line a household,
  `yardKitPiece` the drawer the room and the street share), each cached at its own place, on the side the street sees, clear of the house,
  its fence, back gate, steps, drive and the pavement, the ground worn to earth in the room's own tone with the block's grass left between,
  a mat or stepping stones, all in the ground pass (never a grass plate: NO HOUSE LAWNS). **The room's layout is never copied outside at
  its size** -- the room is bigger than the lot (H2) and its yard stands over the neighbours' lots -- but its ARRANGEMENT is kept: each
  piece on the same side of the house, garage and its neighbours as the room has it, closed up to fit the lot. `houseYardAudit(scene)` lists a
  piece that clashes with its kit. **The yard lives outside only** (Sir, 2026-12-23): a HOUSE APART room has no yard; the yard kit's pieces
  are the family's yard, and they keep the way open from each back or side door to the other building's (he walks it). Its own entry (a clone of its house
  kit entry, `see: true`, its doorway a `HOLE` with `vol.opens`) so the room hides this one house and no other of its kind.
- Its garage is its own entry too (`hides` lists both), so the room can hide it.

## H2. Its own footprint (HOUSE APART; Sir, 2026-12-23)
- Each room stands **on its own building's footprint**: its walls over the street's walls, so every door inside sits where the street draws
  it (the walls a wall's width, 30, inside the street's faces; a garage's side walls may stand a hair outside them to keep its big door whole).
  Measure the footprint through the lab frame (`landmarkLabWorld`) and the street's doors before drawing anything; put the numbers in the
  room's header comment.
- **Too small for its furniture**: a footprint inset by its walls is small (the Mensahs' chattel house: 252 x 317, the lane from front to
  back door alone 104 across). Then it grows **back or sideways into its own lot only** (W31), every wall that carries a door kept on the
  street's -- the Mensahs' grows 85 west (367.5 x 317), its front, back and east walls the street's. Never toward the street, never over a
  neighbour's lot, never under the garage, and the doors never move. Say so with the numbers.
- `displace: true`, `ghosts: []` (it covers nothing but its own building), `hides` its own entry.
- Cut what does not fit rather than squeeze it: a house keeps its front room and kitchen; beds and a second room only if the floor is there.

## H2-old. Bigger inside: to the block's edge (the rooms not yet rebuilt HOUSE APART)
- A house's room runs **back into the block and sideways along it**, never toward the street (W31) -- as far as the block's edge: the
  street furniture's line on the pavement (planters, robots, lamps -- measure it: they stand about 25 in from the kerb) plus a wall's
  width. **Never onto the pavement**: a room there draws the street's props inside it. The Tweakers' house, on a corner, is 1460 x 1360.
- Past the screen is fine: at view 2 the camera fits it (`roomFitK`; `roomCover` stops at 1200 deep) and follows him.
- `displace: true`; `ghosts` lists every house and garage it covers.
- Resizing an existing room: move what is in it with the frame -- the `moved(it, oa, ob)` pattern (AOFF/BOFF on its draw, its `a`, `b`,
  `solids` and a run's `fpLab` shifted), so the numbers stay as drawn. Keep each group against its own wall (the west group with the west
  wall, the rest with the door's lane, the front room with the front).

## H3. The front door is the door kit's (D0, D12, D13)
- Shop recipe 2: `shopDoor` / `houseDoorway`, each leaf its own piece, from inside a **half door** cut to the front wall's height.
- `door.glass` about -14 (W32): taken in once he is in the doorway.

## H4. The front wall inside matches the outside (W4)
- The low front wall in the house's own colours; its windows cut in at their real sill (`winS`), boarded where the outside is boarded.

## H5. The garage is a room of its own (HOUSE APART; Sir, 2026-12-23)
- The garage is a **walk-in of its own** (`walkinDefine`, its own pocket a block of pocket space from the house's), on its own footprint (H2),
  its big door at the street's (`door` side 'n', `half` the opening's), a far wall's door from inside (rolled up under its head, the drive
  beyond) -- or, when the big door faces the near side, `rollDoorHalf` (H7).
- On the pocket: `houseOf: <the house's room>` (the garage keeps the home's lock: `houseLockedTo` asks the house), `place` its name for the
  toasts; on the house's pocket `houseApart: { garage: <the garage's room> }`. Its own people (`walkinStaff`, `walkinLife`).
- **Every door is a real door** (W32): a back or side door on either building is `apartBack: { a, b, half }` on its pocket, in its exterior's
  lab frame (the street's `rearDoor`, 32 half-width kit), and `houseApartDoors` makes it a door of the room: taken in once he is in the
  doorway (glass -14), let out over its sill facing out, at the street's door. Where the garage's street entry has no such door (a Street
  Garage has none), `houseApartExteriors` gives it one on its back face, the house's `rearDoor` -- **an exterior addition: say so**.
- From the street the doorways stand open, a hole onto the room (W11): `houseApartExteriors` (called once after the HOUSE_WALKINS clones)
  opens the clones' walls (`vol.opens`), sets the garage's `see` (the big door rolled up) and `rearOpen` (rearDoor lays its frame and the hole,
  its leaf the room's, swung in).
- **Out of either into the yard, back in by either**: let out of a home's back door or its garage (`scene._homeYard`), he may go back in by
  any of its doors while he is within 900 of where he came out; otherwise the home's lock holds (front door shows in, H13; the back doors
  and the garage's only say "Only by invitation").
- Residents keep to their own building: their posts inside, none in a yard (the yard is the street's).
- Attached (S7) is still one room: where the street shows the garage against the house wall to wall, the room's garage shares the house's
  wall and its side door opens into the house.

## H5-old. The garage is a building of its own (the garage wing; the rooms not yet rebuilt HOUSE APART)
Sir, 2026-11-28: "the garage should be separate with a breeze way connecting them"; "you still have the garage nested in the layout of the
house"; "can we make both of them bigger with out haveing the house wrapp behind the garage?"
- The garage on the room's west, the house east of it, **side by side** -- the house never wraps behind the garage.
- The garage is longer than it is wide, its **big door at the front** (on the street side).
- Between them and behind the garage: **the yard, open to the sky** (crossed by a hall only where the street shows them joined: H6) -- dirt and dead grass (`grass` patches), no roof, no wall across it;
  its front open between the garage and the house too ("lets put the gap back in here"), with an invisible edge so he cannot walk out.
- The room's **tall far walls stand only over each building**: the north wall from the house's west wall (`n0`), the west wall from the
  garage's back (`w0`); the garage has its own full-height back wall. The room's dim follows them (`houseWingDim` on the pocket:
  `n0`, `w0`, `tall`).
- The house's own west wall stands **full height** along the open yard behind the garage (`westTall`: to the garage's back line -- "this should be a
  full wall"), low from there to its side door (and the hall, where there is one): a tall wall any nearer would stand in front of the garage.
- Built with the kit, never by hand: a spec `{ GA1, GB0, GW, GDR, HA0, westTall }` (garage a 0..GA1 x b GB0..D, walls GW, side doors b GDR, the house
  from HA0), then in the room's draw:
  - `G.linked = houseWingLinked(room)` (H6: the hall only where the street shows them joined), then
  - `houseWingFloor(G)` with the room's floor (the garage's concrete, the yard, the hall's floor or the two sills),
  - `houseWingItems(items, G)` with its pieces (the walls, the hall where joined, the big door, the yard's edges, the backing),
  - `...houseWingWR(G, [DA0, DA1])` into walkinRoom's spec (the front's gaps, `n0`, `w0`);
  - and on the pocket `...houseWingDim(spec)`.
- **Attached** (Sir, 2026-12-11, the Bouchards' Sierra Vista house: "the garge is attached to the house so this space should be part of the
  interior of the house"): where the street shows the garage against the house, the room's garage shares the house's wall and its side door opens
  straight into the house; no yard or hall between. The spec takes `attached: true` with `HA0` = `GA1`: one shared wall (low, the side door `GDR`
  in it), the house's floor from `GA1 + GW`, no yard, hall, edges or `westTall` (the garage's full-height back wall stands over the shared wall's end).

- **Its front lines up with the room** (Sir, 2026-11-29: "can we get the walk way and the drive way to line up with our upsized house and
  garage"): while he is in it, the driveway from the room's big door (its full width) and the front path from its door run out to the pavement
  (spec `front`: the lot past the room's front). They are the street's pieces, not the room's (a room's image stops at its walls): queued in
  the world through the room's view, cached, keyed at their far corners (`houseWalkinFrontQueue`, for any pocket with `houseWing`: its wing spec). Outside, the house's own front stands.

## H6. The way between them: the street's yard (HOUSE APART)
- Apart, there is no way between them inside: he goes out one building's door and in at the other's, across the street's yard. The yard
  kit's line for the family (`HOUSE_YARD`) keeps that way open (no piece on it; the Mensahs' tank, bins, coconuts and second hibiscus moved
  off it). Check it by walking it.
- Joined (`ownGarage`, or masses touching) or attached: as H5's last point -- one room, the side door straight into the garage; no hall
  across a yard (there is no yard in a room).

## H6-old. The way between them: a hall only where the street shows them joined (the rooms not yet rebuilt HOUSE APART)
Sir, 2026-12-23 (Mensah's yellow half walls ran from the house to the garage while the street shows a garage on its own): "we need to adjust
the recipe so that it doesn't hook them all, unless they are from the exterior view". **Joined where the street shows them joined, apart where
it shows them apart** -- as S7 says for an attached garage.
- The garage's side door and the house's face each other, **120 across** ("wident the entry ... by doube").
- **Apart** (the street shows a garage of its own with yard between -- every Flats house with a Street Garage beside it today): each building
  keeps its own walls on its own footprint, the side doors open onto the yard, and the yard's earth runs on between them -- no hall, no hall
  floor; only a sill through each side door. He and the residents cross the yard from door to door.
- **Joined** (the street shows the garage in the house's own mass, under its roof or wing -- `ownGarage`: the Parks', Blackwoods', Novaks',
  Marchettis', Agarwals', Lindqvists' -- or a Street Garage whose mass touches the house's): a **hall of half walls** joins the two side doors
  across the yard ("connect the walls with a hall way half wall"), its floor through both doorways. Half walls, like every near wall: no posts,
  no roof over it. Where the street shows the garage against the house wall to wall, it is `attached` (H5, S7): one shared wall, no hall.
- **Never by hand, house by house**: the kit asks the street once a room (`houseWingLinked(room)`: its HOUSE_WALKINS line, the kit entry's
  `ownGarage`, else the house's and the garage's masses in their row, `houseEdgeUnits`, 2 or less apart). A kit room hands it on
  (`WG.linked = houseWingLinked(room)` before `houseWingFloor`); a room that lays its own wing lays its hall's walls and floor under
  `if(hallOn)` (`const hallOn = houseWingLinked(room)` at the top of its draw), a sill through each side door otherwise.

## H7. The garage door kit: a roll-up from inside is a half door
- The big door is `rollDoorHalf(items, a0, a1, b, h, col, solidsFor)` (doors kit D13): shut in the front's opening, cut to the near walls'
  height, its slats on the face the eye sees, a bottom rail -- runs, never one piece.
- **Nothing tall at the near side**: no tracks up the front corners, no drum over the opening, no breezeway legs or beams above the cut
  ("we dont need to see the tops of the garage door or breezeway legs"). Whatever stands at or near the room's near edges is cut to the
  dado (`LH`) as the near walls are.
- The garage's car is the game's own (`fx.car` with `prop: true` for a van), nose in, clear of the door and the workbench.

## H8. The backing behind the far walls
- A displacing room stands over the street, not the dark: where two cached wall pieces meet, a hairline showed the pavement through.
  The kit lays a plain backing behind each far wall, keyed just before its first piece (`houseWingItems` does it). The room walls also
  overlap a hair back into the piece before (walkinRoom).

## H9. Nothing from outside over the room (the kit does it -- check it)
- Passers-by and other rooms' people behind it are not drawn (`behindRoomSet`); street props behind its tall walls are hidden by them,
  never x-rayed over them (drawProp's x-ray skips `behindRoomSet`).

## H10. Furnishing a house
- Shop recipe 6 (zones, real volume, `runPiece` for anything long, W37 inside each piece), sized to a home: a kitchen run and appliances on
  the back wall, a living room by the front (a sofa facing a TV), beds, the garage's workbench under a pegboard, its bikes, cans, tyres.
- A big room is never bare: fill its middle with more of what the people living there leave about (copies of its own pieces, `moved`).
- The door's lane kept clear from the door to the back wall (`walkinLife` keep).

## H11. Its people
- Shop recipe 7 and 7b: the residents are its own people (`walkinStaff`, a `lookFn` off `streetLook`), posts at their stations; one
  knock-down and he is out (`ban`, `banBy`, `banSay` on the pocket, one short line).
- Everyone who lives or works in it has a name (`name` on each `walkinStaff` entry; shop recipe 7, Sir 2026-12-03): the Tweakers are Rusty,
  Skeeter and Vince, Brenta's are Vittoria, Alfredo and Rosa. Guests (`look: 'visitor'`, `look: 'kid'`, `guest: true`) have none. A worker
  without one is a page error at boot (`WALKIN_NAMES`).

## H12. The checks, every time
- HOUSE APART: a walk in at the front door, out the back door into the yard, across it to the garage, in, out by the big door (an MP4);
  screenshots inside the house, inside the garage, and outside at each door; every door's spot inside against the street's (print each
  door's `world()` beside the street's door); `room_people.js` for both rooms; the house pickup mat clear (`housePickSpot`).
- `node tools/review/w37.js '<room>'` exits 0; then the gates: `w37.js --every --gate`, `props_depth.js`, `stale_seg.js --rooms` (0 sites).
- Headless, inside at view 2 (a whole-room shot at a zoom that fits it): the garage beside the house with the yard open between and behind,
  the hall only where the street shows them joined (else the yard open between the two side doors, a street shot beside it to compare),
  the half door, nothing tall on the near side, no seam up a wall (zoom a crop), no teal ghost, no street prop inside.
- The shop recipe's checks (8): drive in at views 2 and 1 (in the doorway the frame before the switch), a 40-frame run inside, the street at
  view 3, `walkinCoverage` / `walkinNightCheck`, the door frame-stepped, a knock-down inside.
- Its neighbours displaced: nothing of a house it covers shows inside its outline.

## Sierra Vista homes (S1-S10; Sir, 2026-12-11, from the Bouchards' San Gabriel Mission Revival -- "lets take what weve learned from this build to make some rules for building the rest")
Every Sierra Vista home is built by H1-H12 and these. **The Bouchard House is the exemplar** (`BCH_WING`, `BCH_IN`, `BCH_PLAN`, the LIB
entry 'Bouchard House Interior'; its comment block lays out the room frame and the span check).
- **S1. Its line.** A `HOUSE_WALKINS` line names its lot, `{ sierra: <index in sierraGeo().lots>, lib, name, garage, room, car }`; the lot
  then draws its own clones (house and garage), so the room hides this one house and no other of its kind. Its family is the one
  `HOUSE_FAMILY` deals its door ('home sv <index>').
- **S2. Up on its shelf.** The room stands at its lot's height (`lot.z`) by walkinDefine's `rise`, as the Brenta Palladian Estate's does. It runs
  back into its shelf and along the terrace, never over the sidewalk in front, never past the shelf's back (its retaining wall) or down off it. It may
  stand right up to a neighbour (the Pachecos' runs to 28 short of the Rancho Hacienda's garage); where that neighbour stands in front and rises
  over the room on screen, S11 takes it off.
- **S3. The room covers the hill.** A bit of higher ground, a ramp's block or a retaining wall's corner inside the room's outline is covered by
  the room, never built round: the garage and the house keep their full depth (the Bouchards' garage first stopped at a ramp block, 300 x 332
  -- "why does the garage seem so shallow?").
- **S4. The garage runs the room's full depth**, longer than wide (H5): its big door at the front lined up with the street's, its own back
  wall on the room's back wall.
- **S5. Nothing on the car.** The car is nose in just inside the big door with clear floor all round it; the bench, racks, hoists and hobby
  pieces stand behind and beside it, never over or across it (H7; "everything is on top of the car"). Check its footprint against every
  fitting's solids before the shot.
- **S6. One of each car.** The garage's car is its line's `car`, and the drive out front never parks the same car or one that reads as it
  (`svDriveCars`: wagon, minivan, SUV and small SUV are one look) -- "they shouldnt have two of the same car".
- **S7. Attached garages.** Where the street shows the garage against the house, the wing spec is `attached: true` (H5): one shared wall,
  its side door straight into the house, the strip between the house's own floor -- no yard, no hall of half walls.
- **S8. Two storeys.** No bedrooms downstairs: a stair up to the unseen upper floor stands against a back or side wall (the Bouchards':
  terracotta treads, talavera risers, an iron rail), stopping at the wall top or a dark opening in the ceiling; the upper floor is never drawn.
  The ground floor is the kitchen, the living and dining rooms, a hobby or work corner -- "lets not put a bed room in these houses".
- **S9. The back garden stays.** What stands in the garden behind the room is hidden only where its foot lands on the room's outline
  (`behindRoomOn`); the rest of the garden is drawn (no shrubs over the walls, no bare hill).
- **S10. The checks.** H12's, plus the whole room in one shot: view 2 at zoom 0.32 (the room is wider than view 2), the garage, the stair and
  the shared wall each at view 2; the street at view 3 with the drive's car beside it. Sierra homes take no deliveries: no drop mat.
- **S11. A neighbour in front goes off** (Sir, 2026-12-12, the Rancho Hacienda's garage under the Pachecos' corner: "this looks wrong"). A building
  wholly east or south of the room -- in front of it -- whose silhouette overlaps the room on screen goes off while he is in: never under the room
  (its roof cut by the floor), never over it (him hidden behind it). The kit does it for every walk-in, Sierra or Flats (`frontGhostK`, asked by
  each lot and edge unit with its own footprint, keyed by where it stands -- never by its kit's name; `inFrontOverRoom` measures its projected box
  against the room's outline as the dim lays it). Nothing to write; check the overview with him by the corner.

## H13. Locked; the house pickup and its mat; the item table; a history with the family
Sir, 2026-12-11: "the houses will have pick ups and he can be shown inside for pick ups. other than that for now these houses should be locked
so players cant just go in"; "lets make sure deliveries to houses still work too and if tipsy has a history with the family they can be
friendly with him". All in `game/index.html`, "HOUSES ARE LOCKED; A PICKUP FROM A HOUSE" (after `shopDropAddress`).
- **Locked.** A home's room (every `HOUSE_WALKINS` line but the dives, `HOUSE_DIVES`: the Hanger and Bar Nikles keep a bar's hours) is shut
  to him: `houseLockedTo`, inside `walkinLocked`, so `walkinDoorBlock` holds him at the door, its leaves do not part (`walkinLibLocked`) and
  one line says why ("The Oseis' home. Only by invitation."). It opens only while one of the household is showing him in (`HOUSE_SHOWIN`),
  as he is let out (`scene._wkLetOut`), or while a story has the house (`HOUSE_STORY_OPEN`: Tweaker Trouble's house while the story runs).
  The door always lets him out; the residents come and go by it as ever (the room's day does not read the lock). A mission that needs him in
  a house adds its test to `HOUSE_STORY_OPEN` (Tweaker Trouble's loss stands him in the room directly, `twkPutAt`, and needs none).
- **Entered only when shown in for a pickup** (Sir, 2026-12-11: no spare key, no garage access -- "that's too much ... we won't need that").
  Nothing gives him a key, and a home's room has one way in, its front door (`doors[0]`): the garage's big door is art (`rollDoorHalf`), never
  a door that takes him in. A new house adds no second door to its room.
- **The house pickup** (`HOUSE_PICKUP = { share, reach, force, walkMs }`; `?housepick=1` every home, `?housepick=Osei%20House` one): a share
  of the homes offer an order each day and rung, near the day's shops (reach). Each home is a pickup in the board's own shape
  (`housePickupShops`: its block, the edge its walk-in door faces out of, its unit in its row, the street point before the door), so the
  route, its first leg along the frontage, the GPS and the par are any order's (+ `walkMs` for the walk in). From the street its beacon
  stands over the door's path; the GPS takes him in to the mat ("To the door").
- **Its mat is inside** (`housePickSpot`: `shopDropSpotBy` as a house -- no till, the most open floor off the door's lane, the nearer the
  door the better; the resident's place on its far side, over the bin as a shop's worker is; kept on the pocket, `_hpick`). Every home must
  have one: under automation a home without is a page error at boot (`housePickCheck`, a home at a time after boot so the boot is never held).
  Leave open floor near the door in a new house. The mat is the board's AR ring (`MAT_AR`), queued in the room's own queue
  (`queueHouseMat`, at the room's view offset: inside a room with a view the world is drawn at its building's place, `POCKET_VIEW`).
- **Shown in** (`houseShowInStart` / `houseShowInTick`): held at the door with its order on the board, the keyholder (else whoever is home)
  nearest the door comes out (a brisk step: a long wait reads as no one home) to stand beside him across the screen (meetWalk / meetTick; he backs a step out onto the path, their side the one out from the
  wall), says one line, and walks in ahead to beside the mat; he is carried after them, through the door and onto it. On the mat the board's
  trigger loads the order as a shop's (`tpPickupHere` / `tpCarryAdd`): the resident is the pickup's worker (`pickupWorker` ->
  `houseShowInWorker`, drawn in the room by `queueHousePickup`), from where they stand to the bin and back; then back to their post. He
  drives out; the door locks behind him. At a door that faces away from the eye (north, west) both are behind the house: the resident is
  ghosted as he is (`_ghostP`). The house is quiet (`addrQuiet`) while he is shown in and while it loads.
- **What is sent**: `HOUSE_PICKUP_ITEMS`, one line a home by its `HOUSE_WALKINS` name, from what the family is (Osei: a crate of her bowls;
  Kapoor: a wheel set; Fonseca: a box of records). A home missing its line is a page error at boot: a new house walk-in adds one.
- **A history with the family** (`HOME_HIST`, `homeHistAdd`): pickups from a home and deliveries to it (a delivery whose address unit is a
  walk-in home, `homeOfRoute`), kept in the collect save (`tpCollect.homes`, beside shop goodwill; not sent to the server -- no comparable
  record is). How they greet him, at the show-in and at a home delivery's handover (`homeSayLine`, `HOME_SAY`): first time polite and plain,
  a few times warm and by name, a regular (`regAt`) familiar, a wave at the door and `tipPct` more on the tip (the cut reads "the
  Oseis +2%"). Three lines a tier, picked by a seed off the home and its count, so the next visit says another. The handover's line is said
  over the win itself (its bubble flagged `won`: bubbles otherwise show only in play). Seed from the console:
  `homeHistSet('Osei House', 5)` (a regular), `homeHistSet('Osei House', 0)` (a stranger).
- **Checks**: drive at a home's door with no order (held, the line, not taken in); `?housepick=<name>` at a house, the meeting at the door
  (both faces), the lead in, the load at the mat; run the order through to its door; an ordinary delivery to a walk-in home still hands over.
