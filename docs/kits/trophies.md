# Kit: Trophies (every trophy is an item)

**What this covers:** what a mission, race, challenge or milestone gives Tipsey to keep. Sir, 2026-12-23: "maybe they need to be items ... not
just a trophy"; "we want anything that we make to be like the floating icons we have"; "write this up as a rule ... so when we build a mission it
knows to make this type of trophy".

**In one line:** finish it, and a thing from that story pops in over the end card, then stands on the garage shelf. Never a cup.

## The rules

| ID | Rule |
|---|---|
| TR1 | **Every mission, race and challenge gives one item**, built with it, not later. Never a cup, medal, plaque or generic trophy. |
| TR2 | **It comes from its own story:** something handled, handed over or won in it (Walt's coin, Waffles' bowl, Sprocket's gear, Sterling's visor). A stranger seeing it on the shelf should guess the mission. Not a thing already on the shelf. |
| TR3 | **It is a keepsake, not a key.** Nothing asks for it: finishing a mission opens the next. Missions are only linked when they are one story in sequence; never link them through items. (Two older ones are handed on inside their stories: the gold parcel in Fourth Place, the fire helmet in Open House.) |
| TR4 | **Drawn as the floating icons are:** one `SHOP_ICONS` entry, the same solid everywhere (pop, card, Trophy Case, shelf). No separate shelf model. |
| TR5 | **Solid, never hollow:** built of stacked pieces with depth. `"f"` (flat) only for what is printed on a face: letters, eyes, stripes, a label. A band that wraps round is its own piece, not a flat stripe. Parts touch: nothing floats. |
| TR6 | **Readable small:** 3 to 6 strong colours, a clear outline shape, no fine detail; not cream on the cream card. Check it at 34 px on the card. |
| TR7 | **It pops in as the crew pass does,** over the end card, the first time only. The kit does this; never write a toast, a second card or a button for it. |
| TR8 | **The end card names it** (the item's row on the cream sheet). Skins are still claimed and worn only in the garage. |
| TR9 | **It is rebuilt from the record** (`missionsCompleted`, or the trophy's own progress), so it is right on every device. Never save it by itself, never write a migrate for it. |
| TR10 | **The shelf must have room.** `STASH_SHELF.things` holds 108 and 104 are taken (MIDNIGHT MANOR's dripping candelabra the last), three of the free ones spoken for by the other away bike runs (RK42; 2027-01-02: one more at the end of seven rows, appended to the list so nothing already on the shelf moves to another place; no two closer than 13.2) (2027-01-02, with Cal's space helmet, SPACE CATS, SALTLINE's weather vane, WHITEOUT's frosted goggles, THE OLD FLUME's lantern, KNIFE EDGE's snapped chain, MONSOON's torn umbrella, KTDE's ON AIR light (Dead Air), Josie's plume, horseshoe and gold sash, and THUNDERHEAD's number plate; 2026-12-31: a fourth plank, 106 up, made for the club's and the championship's sixteen; its long side 13.2 apart as the one under it). One past the end is silently not drawn: make room in the same change (another plank or closer spacing), and keep the gold parcel's own place (`TROPHY_WALL.first`). |
| TR11 | **It floats over the mission's start** (Sir, 2026-12-23), in place of the plain flag, on its own; a Silverline run's has a small silver flag behind it. `storyIcon(id, fallback)` / `startIcon(id, 'svlbadge')` build it from the `KEEPSAKES` row (or a challenge's `AWARDS` row under its own id), so a new mission gets it for free. The same item floats over its steps' beacons where no other thing is called for (`missionIcon(id)`; Sir, 2027-01-02: the purple flag is gone -- there is no `'flag'` or `'story'` icon any more); a step may still float what it is about (the drone, a wrench, a paw). A beacon over someone's head is lifted clear of it (`lift`, as Jules's). |
| TR12 | **An item can wait for its mission:** a `KEY_ITEMS` row with `later: true` is drawn and named but given by nothing. Look there first for a new mission or award (the Purple Flag, the missions' old start flag, and the Picnic basket are waiting); drop `later` when you tie it, and make its room on the shelf (TR10). |

## How to add one

1. **Draw it:** `SHOP_ICONS.<id>` in the 24 x 24 box (format in the comment over `SHOP_ICONS`); start from the nearest one there. Pieces back to front.
2. **Name it:** a `KEY_ITEMS` row: `{ id, name, icon, key: true, where: "Place · from whoever" }`. Short, plain name.
3. **Tie it to what gives it:**
   - a story mission: `KEEPSAKES['<mission id>'] = { item, trophy }` (`trophy`: its `TP_TROPHIES` id if it also has one, for a skin; else `null`);
   - a race, a challenge or a count: `AWARDS['<trophy id>'] = item`, with its `TP_TROPHIES` row's `progress`.
4. **End it through the kit:** `missionComplete(id)`, then `storyEndCard` / `tpDoneCard` / `tpDeliveredCard` / `#heartWin`. The pop and the row come with them. A race or challenge records with `tpCompleteMission`; `awardSync` pops it.
5. **Check:** `node tools/review/trophies.js --png <dir>` must PASS (no mission or trophy without an item, none without art, all fit on the shelf). Look at the sheet: each item at both ends of its sway, and at 34 px on the card's cream. Then screenshot the pop over the end card and the garage shelf.
6. Add it to the mission's row in `missions.md` ("Gives").
