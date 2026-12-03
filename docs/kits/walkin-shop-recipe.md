# Recipe: a shop walk-in, small outside and big inside (walk-in kit W31-W33)

The pattern every shop walk-in follows from now on. The shop stays its own size on the street; the room inside is as big as it needs to be,
running back into the block; while Tipsey is in it the room is a lit set and the rest of the block drops back. **Tidewater Tea House is the
exemplar** (`TH_IN`, `TH_PLAN`, `TH_FAMILY`, the LIB entry 'Tidewater Tea House Interior'). Copy it.

## 1. The exterior never changes
- The shop's street face, height, colours and lot stay as they are. No lengthening, no wings, no moving neighbours (W30 is retired).
- The shop declares its real outline as `vol.foot` (the building, not the whole lot) with its **doorway open through the wall** in
  `vol.opens` (`walk: true`), a body's depth deep, so Tipsey can drive into the doorway (W32).
- It is marked `see: true`; its doorway is a `HOLE` onto the room.

## 2. The door is the door kit's (D0, D12, D13)
- Draw it with `shopDoor(..., { pair: true, w, h, ... })` on the wall's own set-back (`BOFF`), never by hand. Pick a style: glass
  (slides), or a solid style such as `studs` (lacquered leaves that swing in).
- Pick its face (`look`, Sir 2026-11-19: "can we get some door variations?"): `six` six small lights over a panel (the bookshop's), `panel` two
  raised panels under a top light of three panes, in the leaf (the roastery's -- the street's old shop door), `lite` one big light over a
  panel under the top light (Marina Optical's), `french` two tall lights over a low panel. Vary it from the shops near it.
- It is 80 wide in the shop's lab (Sir, 2026-11-19: "i would rather the 80 and the person needs to be programmed to either get back or get
  run over"): Tipsey and no one beside him. Whoever is in or at the doorway on their way through backs off the way they came till he
  is out of it (the kit's `walkinBackOff`), or stands and is knocked down. Nothing to write. If the window narrows for it, shrink its goods.
- Each leaf is its own piece at its own side of the doorway (handled by the kit: `shopDoorLeafKeys`).
- From inside it is a **half door**: the same leaves cut to the front wall's height, swinging for whoever uses them (the kit does it).

## 3. The room (walkinDefine)
- `lab`: the room runs **back into the block** from the shop's front wall, never toward the street. Its front wall and door stay on the
  shop's own front; where the room reaches the block's edge, its wall sits on the pavement line (no strip of yard).
- Size: about 850 x 700 is the target -- it fills the screen at view 2. Bigger is too big.
- `x0, y0`: its own square off the map, past the highest in use (20000 on). The room is drawn on the map over its building; the square is where
  its floor, walls and people stand, and two rooms on one square share them (a page error at boot: `pocketOverlaps`).
- `door.glass` negative (about -14): he is taken in once he is IN the doorway, not before (W32).
- `displace = true` on the pocket, and `ghosts` lists every shop it covers (and 'Charge depot' if one is under it).
- `openings` names the doorway (and any front glass) so the street sees the room through it; the street sees only the part inside the
  shop's own body (the kit clips it: `walkinBodyClip`).

## 4. What the kit does for a displacing room (nothing to write -- check it works)
- The buildings it covers are ghosted and drawn **under** the room; the room's floor and walls cover them (`displacedLib`).
- The yard's planters, benches, alley gates and a depot under it are not drawn (`displacedAt`).
- **No one from outside is drawn over the room** while he is in it: passers-by, and other walk-ins' people walking to and from work
  (the bank's tellers behind the tea house) -- only this room's own people (`behindRoomSet`, `drawWalkinPerson`'s `_roomPerson`).
- The world outside dims, snug to the room's own outline (`roomDimDraw`).
- The camera holds the room's middle (floor and walls) at view 2 and leans to him at view 1; view 3 steps to 2 for the visit and back
  on the way out; the zoom button offers 1 and 2 inside.

## 5. The front wall inside matches the outside (W4)
- The low front wall uses the exterior's own colours, and its windows/screens are cut in at their real sill (`winE` / `winS`).
- Where the room's front wall is on a street corner, `cornerLow: true` so the far wall's corner over it is cut low.

## 6. Furnishing the room

Reference the object library first (`docs/kits/library.md`, L0): people, animals, cars, robots and doors can go in as the game's own drawers, as the room's fx pieces (`fx.car`, `fx.svc`, `fx.pod`, `fx.dog`); anything new is welcome, built from its nearest library relative so it comes out right the first time.
- Lay it out in **zones** for its size: counters and shelving along the far walls, a seating area, tables in the middle with aisles a
  body wide, a corner by the door. Keep the door's lane clear from the door to the back wall (`walkinLife` keep).
- Give things **real volume** -- boxes and cylinders with tops and sides, never flat paint on a wall for shelves of goods.
- Long fixtures (counters, shelf runs) are built with `runPiece` (W28):
  - against a far wall: `keyStart: true` and a snug `pad` (3);
  - a counter with things standing on it: `pad: 5`, and the things on it (urns, tills) are **their own pieces**, never drawn inside
    the runs;
  - leave **at least 52** between a shelf and the counter in front of it, so the staff can walk behind it.
- Size things to what holds them (a jar narrower than its shelf is deep).
- Draw parts of one object back to front in one piece (cushions behind a table, the table, cushions in front).
- Inside a piece nothing is sorted for you (W37): paint only the faces the eye sees (tops, south +b, east +a -- never a west end or a north
  face by hand; `box()` already does it right), and order the parts by depth: back legs, the shelf and what is on it, front legs, the top.
- A `runPiece` fixture's `zTop` is its real top (the height its draw reaches), never a round number above it: a taller clip lets the next
  run repaint the top over whatever stands on the run before it (W37).

## 6a. The delivery drop (Sir, 2026-11-30: "make a rule not to place props too close to the drop off"; "lets put it over here where it is
   out of the way and there is plenty of space")
- A shop that takes deliveries (A DELIVERY TO A SHOP, `SHOP_DROP_SHOPS`) has its drop on the most open floor of the room, well away from the
  till (`SHOP_DROP_TILL`) and where its customers stand to look at things, off the door's lane (`shopDropSpot`, found from the room). The
  keyholder comes over from their post to meet him there side by side; the room's customers never stop on the mat (R.keep). Never at the till.
- Keep it clear: no fixture within the mat and 24 more on every side (`SHOP_DROP_CLEAR`). A shop that loses its clear drop is a page error at
  boot. A new shop walk-in leaves open floor for it, and joins the list.

## 7. The people
- Staff are the shop's own people, with their own looks set by hand (`lookFn`) and their own dress, fitting the shop -- the tea house's
  are the Morita family. Visitors stay random (`look: 'visitor'`).
- Every worker has a name (Sir, 2026-12-03: "take a note from the tea house and give every shop person that works in them a name"):
  each staff entry carries `name` (`{ id: 'till', name: 'Rosa', role: 'shopkeeper', ... }`), fitting the shop and its people, no two the
  same in one room, never one another character in the game already has. It is what the game calls them: the ban's card shows the name of
  whoever comes up (7b), and a story's cards and steps use it ("Gerald, the engraver"). Guests have none: `look: 'visitor'`, `look: 'kid'`,
  or `guest: true` for anyone else who only comes to the room (diners, an audience, a class). A worker without a name, or two in a room
  with the same one, is a page error at boot (`WALKIN_NAMES`, `walkinStaffNameCheck`).
- A shop's pickup worker is its named staff (Sir, 2026-12-03): whoever brings an order out to Tipsey is one of the room's own people,
  drawn as they look inside, and the pickup says their name ("Hugh brings it out"). `pickupWorker(shop)` is the one lookup (the walk,
  the hand-over, the camera, CITY_PEOPLE, the toasts and order card): a SHOP_STAFF person first (matched to the room's member by seed),
  else `PICKUP_STAFF_PICK`'s name (a restaurant's server), else the keyholder. While they are out they are not drawn in the room too
  (`walkinDrawState`). A pickup shop with no walk-in has its name in `PICKUP_STAFF_OWN`. A new walk-in shop needs nothing more; pick its
  `PICKUP_STAFF_PICK` entry if the keyholder is the wrong one to bring an order out.
- One per counter or station, posts on the working side of their station (W19), plus a server who moves and visitors who browse.
- Check they all walk in at opening: nobody stuck at the door.

## 7a. Customers are the street's (W35)
- Nothing to write: the kit takes the street's shoppers in at its door (on foot, out of a car, off a scooter) and sends them back out as
  street people. What they leave with is whatever your `pose` / `drawState` hooks draw on them as they go out (`wear`, `hold`): give a
  paid customer their purchase there (a book at their side, the new glasses on), and nothing unpaid. The kit carries it onto the street.

## 7b. One knock-down and he is out (W34)
- Every shop walk-in is listed in `WALKIN_SHOP_BAN` (by: its staff ids, who sees him out first; say: one short line, the
  mission-talk rule; who: the first of them's name -- the card shows the name of whoever comes up (7); story: when a story has the room) -- or carries its own on its pocket (`ban`, `banBy`, `banSay`). Its people can be knocked down as he reaches them (the 'walk-in staff' knock spec, reach 'seat');
  once the one he ran into is up, the keeper walks up face to face, says the line, and sees him out through the door (any wall); the
  door stays locked to him (WALKIN_BAN), and the ban is KEPT (SHOP GOODWILL, `shopGwBan`: Sir, 2026-11-30): the shop's orders come off the
  board till it is due (the next day, or three deliveries for anyone else), then it offers one make-up order, and once he has delivered
  it the door is open again. A place that gives no orders lets him back in once due. Nothing to write: `walkinBanMark` does it. Driftwood Books and the tea house are the exemplars.

## 8. The checks, every time
- Headless: drive in from the street at view 2 and view 1; the frame before the switch shows him **in the doorway**.
- A 40-frame run inside with the family working: nothing paints over anyone (heads clear of shelves and urns), no outsider in the room.
- From the street at view 3: nothing of the room shows past the shop's own body.
- `walkinCoverage` / `walkinNightCheck` clean; at night the room lit, the street dark.
- The door (W36, D12-D15), frame-stepped (`game.loop.sleep()` and `game.step` 1/30 s a shot -- headless runs at a frame every second or two
  and skips what happens between): walk up to it slowly from the street -- one door all the way, never a half door under a full one; stand
  in the doorway and just inside it -- the open leaf behind him; someone leaving meets him in the doorway -- they back off and wait.
- A knock-down inside (W34): drive into a customer -- they are SEEN to fall, lie there and get up (not vanish and come back), then the
  keeper's meeting, both faces showing.
- Its neighbours displaced (W31): nothing of a building it covers -- its door, its sign -- shows inside the room's outline.
- `node tools/review/w37.js <room>` exits 0 (W37: no runPiece clip above or below its fixture's top, no face turned away painted). Every fixture zoomed (W37): its west end clean against its front, its near legs in front of its shelf, everything standing on its runs
  whole (no straight cut down a cake or a basket).
