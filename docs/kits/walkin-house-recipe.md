# Recipe: a house walk-in, bigger inside, its garage a building of its own (walk-in kit W31-W37, H1-H12)

The pattern every house walk-in follows (Sir, 2026-11-28: "lets build a kit for houses with our bigger size that includes all of the rules
and adds our garage door kit to it"). A house is not a shop: it has a garage, a yard, and room to sprawl -- so the room is **bigger** than a
shop's and grows **to its block's edge**. Everything the shop recipe (`docs/kits/walkin-shop-recipe.md`) says still holds unless a rule
here says otherwise. **The Tweakers' house is the exemplar** (`TW_WING`, `TW_IN`, `TW_PLAN`, the LIB entry 'Tweakers House Interior').

> **NO EXTERIOR IN THE INTERIOR (Sir, 2026-12-23: "get rid of the interior from having an exterior, so if you go out of either the house or the
> garage you are back outside"; "i didnt want you to shrink the house or the garage interior"; "we need to put in side doors where the garage hall
> was").** A house walk-in is two rooms -- the house, and its garage a room of its own -- each kept big (W31), with no yard, hall or neighbours' lots
> in either. Every door either room has is a street door: out of it he is outside at that street door, in the street's yard; in at a street door he
> is at its door inside. **The Mensahs' chattel house is the exemplar** (`MNS_IN`, `MNG_IN`, `apart` on their pockets, the LIB entries 'Mensah House
> Interior' and 'Mensah Garage Interior'; the helpers `houseApartDoor`, `houseApartExteriors`). Rooms not yet rebuilt this way still carry the
> garage wing and its yard (H5's last part, H6's last part): rebuild them by this, house by house.

## H1. The exterior keeps its face; its yard carries the family's signature pieces -- the yard lives OUTSIDE only
- **The yard lives outside only** (Sir, 2026-12-23): no room has a yard in it. The yard kit's pieces are the family's yard, on the street; they keep
  the way open from the house's side and back doors to the garage's (he walks it).
- **Rolling a house over to HOUSE APART, in this order** (Sir, 2026-12-23: the interior yard art is never just deleted):
  1. Every yard piece in the room goes into the street yard kit first -- its kind in `HOUSE_YARD_KIND` / `yardKitPiece` if new, its line in
     `HOUSE_YARD` -- as close to the room's arrangement as the real lot allows (Mensah, Weiss and Moreau are done this way). Screenshot it outside.
  2. Only once it stands outside, the room's yard comes out (H2), the house and garage made rooms apart (H5), their doors mapped (H5), the way
     between them the street's (H6).
- **A street yard is never bare dirt** (Sir, 2026-12-23: "I just don't like that the yards are all looking like bare dirt"): the block's own grass
  shows between the pieces. A piece that stands on something gets a small surface sized to it, in the ground pass (`houseYardGround`): `slabs`
  (`[a0, a1, b0, b1, size]`) under a grill, a table, a hive stand or a pad; `gravel` under bins or a water tank; sand (`dirt` in its tone) under
  beach things, only where they stand; stepping `stone`s along a path; a bed stays its own bed. Never one big worn patch (`earth`), never a lawn.
- The house's street face, roof, colours and kit props stay as the house kit draws them (shop recipe 1). Its lot may carry the family's
  yard (Sir, 2026-12-22, the house yard kit, replacing "the exterior never changes"; 2026-12-23, "let's make it as close as we can"): as
  many of the pieces its own room's yard has as the lot holds, taken from the yard kit (`HOUSE_YARD`, one table line a household,
  `yardKitPiece` the drawer the room and the street share), each cached at its own place, on the side the street sees, clear of the house,
  its fence, back gate, steps, drive and the pavement, the block's own grass round it (below: never bare dirt), a mat or stepping stones,
  all in the ground pass (never a grass plate: NO HOUSE LAWNS). **The room's layout is never copied outside at
  its size** -- the room is bigger than the lot (H2) and its yard stands over the neighbours' lots -- but its ARRANGEMENT is kept: each
  piece on the same side of the house, garage and its neighbours as the room has it, closed up to fit the lot. `houseYardAudit(scene)` lists a
  piece that clashes with its kit. (A room apart has no yard to copy: its family's yard is chosen for the lot alone, Mensah's the exemplar.) Its own entry (a clone of its house
  kit entry, `see: true`, its doorway a `HOLE` with `vol.opens`) so the room hides this one house and no other of its kind.
- Its garage is its own entry too, so a room can hide it: a room apart hides its own building only (the house room the house, the garage room the
  garage); an old-model room `hides` both.

## H2. Bigger inside -- each room on its own building, never a yard (W31)
- The house's room keeps its size: it runs back into the block (and sideways along the lot where it must), never toward the street, never onto the
  pavement; its front wall and front door are the street's (H3, H4). The garage's room the same from its own building: its big door on the street's line.
- **No yard inside.** A room is the inside of its building; what it covers of the lot and the neighbours is drawn under it, faint (`ghosts`), as W31.
- **No yard past the walls.** While he is in a room apart no house's yard is drawn round it -- not its earth, mat or stones (`houseYardGround`, the
  ground cache keyed for it) nor its pieces (`houseYardQueue`): `houseYardHidden`. Round the room only the plain dimmed world (Sir, 2026-12-23, "I don't
  love the way this looks": the Mensahs' yard read as a smudge past the east wall). From the street the yard is as ever.
- **In, view 1** (Sir, 2026-12-23: "Don't lock it just jump to it for all houses"): going into any house's room or its garage's the view jumps to 1;
  inside he may change it (1 and 2, as any displacing room); out again the view he had before he went in comes back, whatever he chose inside
  (`roomDimDraw`, `_zoomHouse`). Shops and other rooms as before (3 steps to 2).
- **Each door maps to its street door** (H5): one inside may stand far from its street door (the room is bigger) -- out of it he is at the street door.
- Past the screen is fine: at view 2 the camera fits it (`roomFitK`; `roomCover` stops at 1200 deep) and follows him.
- Resizing an existing room: move what is in it with the frame -- `roomMove(items, region, oa, ob)` (AOFF/BOFF on its draw, its `a`, `b`, `solids`,
  a run's `fpLab`, its `fx`), so the numbers stay as drawn.

## H3. The front door is the door kit's (D0, D12, D13)
- Shop recipe 2: `shopDoor` / `houseDoorway`, each leaf its own piece, from inside a **half door** cut to the front wall's height.
- `door.glass` about -14 (W32): taken in once he is in the doorway.

## H4. The front wall inside matches the outside (W4)
- The low front wall in the house's own colours; its windows cut in at their real sill (`winS`), boarded where the outside is boarded.

## H5a. Splitting an old one-room home: `houseSplit`, a table line (the rollout, 2026-12-28)
- A home built as one room (house, yard and garage in one frame, its `X_WING`) keeps that frame as **the builder's**: its draw is untouched but for its
  plan (`houseSplitPlan(X_PLAN)`) and its end (`houseSplitEnd(items, E)` in place of `walkinRoom` ... `depthSort`), and is run once for each PART --
  the house, the garage (each moved whole to its own room) and the yard. Under its `walkinLife` goes one line, `houseSplit({ IN, WING, south, bays,
  side, back, leaf, trim, staff, keep, head, tags, desc })` (its fields are listed over the function): the two pockets, the side and back doors and their
  street doors, who is in which room, the clear lanes and the garage's entry all come from it.
- **The yard first**: `HOUSE_YARD` lays the room's own pieces on the street with `{ r: [a0, a1, b0, b1], a, b, g }` -- everything the builder's yard has
  standing in that stretch, as one piece, put down at lab (a, b) of the house's lot (`g: 1`: the garage's).
- What the far walls had painted goes in as `E` (`gN`, `gW`, `wallW`); a painted roll-up door comes out of it, the kit lays the big door.
- **The big door from inside on a south row** (`rollDoorWay`): the half door rolls up as he comes up to it and is no solid -- as one it shut him in.
- A yard piece too big for the lot goes smaller, never left out: `s: 0.6` on its `HOUSE_YARD` piece draws it and its solids at that scale (a trampoline, a
  pool, a clothesline). A thing strung between posts is one `r` over both posts, or its line is lost.
- **A home joined on the street** (its garage or carport in the house's own mass, `ownGarage`: Palm Springs Modern, Sunset Ranch, Maple Split-Level)
  is `joined: true`: one room still, the yard and hall gone and the house slid over to the garage, one wall and its side door shared. A carport takes
  `big: [a, b, half], open: true` (in and out under its roof); a garage whose street door is painted shut takes no `big`: it stays shut from inside too (H13).
- Someone a story needs in the other room (Dana in the kitchen for the Ollie, though the deck shop is the garage's) is listed twice, the second with
  `onlyWhen: () => bool`: there only while the story has them, the first `away` then. A mission's own spots in the room are in the new room's frame.
- Then: every door's lane clear at both ends, every post on the floor of its own room, any mission's coordinates in the old frame (the Tweakers' hooks).

## H5. The garage is a room of its own; every door maps to its street door (HOUSE APART)
- The garage is a **walk-in of its own** (`walkinDefine` from its street entry, its own pocket space), at the size it had (Mensah's: 440 x 880, Parker's
  pan yard and the SUV), centred on the street garage's big door so the big door is on the street's line (seamless by the view). On its pocket
  `houseOf: <the house's room>` (it keeps the home's lock: `houseLockedTo` asks the house) and `place`; on the house's `houseApart: { garage }`.
- **Every other door is MAPPED** -- `apart: [{ id, side, at, half, street: { from, a, b, face, half, draw? } }]` on the pocket: the room's door (its
  side, along its wall at `at`) and the street door it is (in that building's lab frame, the face it is on). `houseApartDoor` makes each a door of the
  room (`door.remap`, `pocketHandOff`): out of it he is set down outside its street door facing out, in at the street door he is set down inside the
  room's door facing in, the camera with him under the crossfade. Taken in at the street door (glass 8: it is drawn shut), out over the room's sill.
- **Side doors where the hall met** (Sir, 2026-12-23: "we need to put in side doors where the garage hall was"): the house's side door and the garage's,
  where the old hall's two ends were, are real doors -- a half door from inside in a near wall, the leaves of a whole door in a far wall (D13), each
  leaf its own piece -- mapped to street doors on the facing side walls of the house and the garage, across the yard gap (Sir approved adding both).
  `houseApartExteriors` opens each street doorway (`vol.opens`, walked into) and draws a new street door shut (`houseApartSideDoor`) on the face it is
  on -- **only a face the eye sees** (W37): one on a face turned away (Mensah's garage's west face) is there to walk through and not drawn.
- **The garage's big door is shut from the street; open, the garage's own room shows through it** (Sir, 2026-12-23: "looks like we lost the doors on
  the garage"; "if the garage door is open we should see its interior not grass"). `houseApartExteriors` opens its doorway in the volume (walked
  into, taken in there: W32) and marks the entry `_apartBig`, never `see`. `queueGarageDoor` (just above `drawLibUnit`) rolls the door up
  (`shopDoorOpen` at `GARAGE_DOOR_PACE`: from 230 off, 1.5 s up, 1.5 s down, never for passers-by) for him coming up to it, and while the game holds
  it (`GARAGE_DOOR_OPEN.add(name)`: a resident, a mission); down once he is away or inside. Shut: the cached image as ever, and `walkinThrough`
  draws nothing of the room. Not shut: the image is its open one (its own cache key `|open`: a hole at each bay, the door rolled up under the head),
  the room is drawn through the holes (`walkinThrough`, the room's pieces in the body, plus the building's own walls from inside -- the west wall,
  each doorway's west jamb -- so no lot shows: D17), and while it moves the door is one small live piece over the image (Street Garage's
  `doorRoll`). Declare the room's `openings` one per bay (the pier between is wall). From the street the eye sees only some 160 in from the
  doorway and as far west of it (it looks down and west): stand something of the room there to be seen (the Wijayas' hatchback, in from the west
  bay). A door on a face turned away (the north row's, Mensah, Bauer) is never seen and stays shut. Locked to him (the house's lock, H13: not shown in, not let out into the yard, no story) it does not roll up for him and he is held
  outside its face (`walkinDoorBlock`), told it is a home; it opens for him only where it takes him in, in either bay, where he drives in (Sir,
  2026-12-23: he stood in its open doorway on the street's view -- "If tipsy is inside it should change to the interior view").
- **The big door from inside is the street's own door** (Sir, 2026-12-23, the Wijayas' cream slats inside, brown panels with a row of windows outside:
  "These are different doors -- let's make sure they match here and on all the garages"): same colour, same panels, same row of lites. Never give
  `rollDoorHalf` a colour of the room's own: it reads the door from the street garage entry the street deals that house (`garageDoorLook(room)`:
  the room's pocket `from` or HOUSE_WALKINS' `garage`, with the host and livery its row deals it -- `houseEdgeUnits`' unit, a Sierra lot's
  `host`/`liv` -- and that entry's `doorLook()`): the Street Garage's panelled door (`doorPanel`: 34 a panel across, 4 rows to 84, the top row
  lites; ribbed if modern) at the street's own size; the Sierra Garage's carriage doors (`carriage`: boards, the meeting stile, strap hinges).
  **The half shows the door's lower panels only, no windows** (Sir, 2026-12-23: "We should not be seeing its windows in the half wall cutaway
  version"): the street door's bottom part at its real panel size, laid up from the ground and cut where the half wall is cut (a panel the cut
  crosses is cut with it); no row above the cut, so never the lite row, nor a carriage door's lites. A rolled-up door on a far wall (Mensah, Bauer) takes its colour the same way (`garageDoorCol`). A new garage entry gives itself a `doorLook()` with its door drawer; a room whose garage has none
  (no street garage, or its own kit's wing) keeps the colour it passes.
- A door the room needs that the street does not show: report it; add it outside only when Sir agrees. A street door with nothing inside: leave it.
- **Where the facing walls cannot take the side doors** (2026-12-23, the Wijayas'): their villa's walled garden runs down the lot line 18 off the
  double garage's east face -- no one can stand there -- so the garage's side door went on its back face, onto the garden behind it where its yard
  pieces now stand, and the villa's on its west face inside its own garden; reported to Sir. A mapped door's `face` is the WORLD's way out (`e`, `w`,
  `s`, `n`), whichever row the house is on: a lab's b runs south on a north row and north on a south row, so `houseApartExteriors` opens 90 either side
  of the face. A back door the street draws on a face turned away (the villa's north face) is mapped and walked through, not drawn, as a side door.
- A room bigger than its building may keep its pieces where they stood in the old room's frame: draw them there and lay them over whole
  (`roomMove(items, R, -OX, 0)`; the floor and a far wall's paint under `AOFF`/`BOFF` shifted the same way), as the Bauers' (`WAF_OX`) and the Wijayas'
  (`NBV_OX`, their garage 360 north) are -- no piece re-numbered by hand.
- **Out into the yard, back in by any door**: let out of a mapped door or the garage (`scene._homeYard`), he may go back in by any of the home's doors
  within 900 of where he came out; otherwise the home's lock holds (the front door shows in, H13; the others only say "Only by invitation").
- Residents keep indoors (their posts and routes inside); none are posted in a yard, none knocked down by his coming and going.
- **Attached** (S7): where the street shows the garage against the house wall to wall, one room, the side door straight into the garage.
- (Rooms not yet rebuilt -- the garage wing, as built before:)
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

## H6. The way between them: the street's yard
- Between a house and a garage that are rooms apart there is no way inside: out one's side door, across the street's yard gap, in at the other's.
  The yard kit's line for the family (`HOUSE_YARD`) keeps that way open; walk it.
- (Rooms not yet rebuilt -- the hall, as built before:)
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
  height, the street door's own face (H5: `garageDoorLook`; `col` only where the street has no garage to read) on the face the eye sees --
  runs, never one piece.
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
- HOUSE APART: every yard piece the room had stands in the street yard first (H1's order, a screenshot); no yard ground or piece past the walls from inside (screenshot at each door at view 2); in from views 2 and 3 is view 1, out puts the
  view back; print each room door's `world()` beside the street's door; walk in the front, out a side door into the yard, in at the garage's
  side door, out its big door (an MP4), and the back door both ways; screenshots inside each room and at each street door (a new one shut, him
  beside it); `room_people.js` for both rooms; `housePickCheck()` empty.
- The street yard from the street at view 2: the block's grass between the pieces, no worn-earth patch; each surface (slabs, gravel, sand, stones)
  only under what stands on it (H1).
- The garage from the street at view 2, him away from it: its big door shut. Drive up to it: it rolls up, and through the doorway is the garage's
  room -- floor, walls, what stands inside -- never grass or bare ground; a clip of it rolling. Walk into the doorway and he is taken in; back away
  and it rolls down (H5).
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
