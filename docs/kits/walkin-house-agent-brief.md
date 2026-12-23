# The house walk-in builder brief (one sub-agent per house; Sir, 2026-12-05: "take the tweaker house as an example of a house with a garage and work off of how it was built but use the same process to build them all then ill review them")

Every placed house in the city (HOUSE_SITES: Maritime, Ferris Taylor, Lanai Row, Las Palmas, Sunset Terrace) gets a walk-in by
`docs/kits/walkin-house-recipe.md`. **The model changed (Sir, 2026-12-23, HOUSE APART): the house and its garage are rooms apart, no yard or hall inside,
every door mapped to its street door -- Mensah House is the exemplar (recipe H2, H5, H6); the garage wing, the yard in the room and the hall of half
walls below are the OLD model, kept for rooms not yet rebuilt.** (Old model: the Tweakers' house its exemplar.) The queue items are the `wih-*` nodes in `build_queue.json`
(group "House walk-ins"); each carries its `site` (`i,j/edge`), `idx` (which house of that row's list, 0 or 1), `lib` (the house kit
entry it is), `hood`, and its room's square `x0` (y0 400000), assigned up front so no two agents take one square.

The main session spawns the agents (the pilot alone first, then a few at a time, each in its own worktree) with
"read docs/kits/walkin-house-agent-brief.md and build <id>", relays their shots, and republishes the preview.

You are building ONE house walk-in for the Tipsy game, end to end, and pushing it to main. Follow CLAUDE.md exactly (edit only
game/index.html, rebuild with `python3 tools/build_devvit.py`, the draw-order gates, the pushing/rebase rules). Approved by Sir for
the walk-in queue: if a rebase conflict in game/index.html is only a shared LIST or TABLE line (HOUSE_WALKINS, WALKIN_SHOP_BAN,
SHOP_DROP_SHOPS and the like) where both sides added names, resolve it as main's version plus your addition, rebuild, boot headless,
push. Any other game/index.html conflict: STOP, don't push, report which part collided. Don't ask questions; use judgment.

## 1. Start
- `git status` clean; `git fetch origin main && git rebase origin/main` (or start from origin/main in your worktree).
- Read your node in build_queue.json. If the house is gone from the map or already built, mark it `dead` with a note and stop.
- Read `docs/kits/walkin-house-recipe.md` (H1-H12) and `docs/kits/walkin-shop-recipe.md` fully.
- `git show` the Tweakers' house's commits (`git log --oneline -S "TW_WING" -- game/index.html`) and the most recent `wih-*` commit
  (`git log --oneline --grep="by the house recipe" -3`): copy the latest one's shape.

## 2. The pilot (the first item only) makes the kit generic
The Tweakers' house is wired by name in several places. Before or while building the first house, turn each into a table every later
house only adds a line to, so agents working side by side never touch the same code:
- `HOUSE_WALKINS`: one line per house walk-in `{ site: 'i,j/e', idx, lib, name: '<X> House', garage: '<X> Garage' | null, room: '<X> House Interior' }`
  (the Tweakers' house its first line). `houseEdgeUnits` swaps the row's unit (and its Street Garage) for these entries from the table
  (today: the `key === '7,7/2'` lines); the LIB clones (today: the `name:'Tweakers House'` / `'Tweakers Garage'` SHOPS pushes, ~line 131658)
  are made from the table; the open front door skip (`d.lib === 'Tweakers House'`, ~line 189794) reads it; the front path and drive while
  he is in (`twkFrontQueue`) works for any house walk-in from its pocket's wing spec. (Done by the pilot, wih-maritime-4-0-2-0: see the note at the top of the HOUSE WALK-INS section; `houseWalkinFrontQueue` reads the pocket's `houseWing`.)
- A house with `ownGarage` (its garage or carport part of its own kit entry) and a house standing alone with a Street Double Garage both
  work: the garage is a building of its own beside the house (H5) either way; where the street shows a carport, the room's garage is open-fronted to match (H1).
- SLOTS: a section `/* ==== HOUSE WALK-INS (docs/kits/walkin-house-agent-brief.md) ==== */` right after Brenta Palladian Estate's walk-in block,
  holding one empty marker line per queued house, in queue order: `/* -- slot wih-<id> -- */`; and the same in the LIB, a section of
  `/* -- lib slot wih-<id> -- */` markers right after 'Tweakers House Interior'. Each house's code goes just below its own two markers and nowhere else
  (its own constants with a prefix of its own, its walkinDefine, staff, life, its interior's LIB entry). Anything else a house truly needs
  elsewhere is a table line.
- Note what you generalised at the top of the HOUSE WALK-INS section, and check the Tweakers' house is unchanged (screenshots before/after).

## 3. Build your house
- The street face never changes (H1). Its own LIB entries from the table (house and garage), `see: true`, the doorway a hole, `vol.opens`.
- The room to its block's edge, never onto the pavement (H2), back into the block and along it; `displace: true`, `ghosts` every house and
  garage it covers (a neighbour in its row included). (OLD MODEL -- new builds go by HOUSE APART, recipe H5:) The garage a building of its own on the side its street garage stands, the yard open
  between and behind, the hall of half walls, the big door a half door (H5-H8); mirror the Tweakers' layout when the garage is on the east.
- NEVER THE HOUSE BEHIND THE GARAGE (H5; Okafor and Cho got it wrong, Reyes and Romero are right): the house's room is one strip
  beside the garage's strip, both running from the front to the back of the room; the line between them runs straight front to back, the
  yard lies in it between them, and nothing of the house's floor lies past the garage's back wall. Check it on inside.png before you push.
  THE NUMBER CHECK (several builders reported "side by side" with the kitchen or living room round behind or under the garage): take the
  garage's span ACROSS the street front (its a-range when the front is along a, its b-range when the front is along b) and the house floor's
  span across it. They must not overlap at all -- not a kitchen corner, not a living room reaching round under the yard. Print both spans in
  your reply. If they overlap, re-lay before you push.
  THE RIGHT AXIS (2026-12-06: Tran House passed on "garage a 690..996, house a 0..610" with its kitchen wrapped round behind the garage):
  first find which axis the street front runs along for YOUR edge (the door's face in the house kit, not a guess), say it in the reply, and
  also give the garage's back-wall line and the house floor's farthest point on the other axis. The numbers must agree with inside.png.
- What the room ghosts goes right off while he is in it, to 0 (shellGhostK: `houseWalkinRoom`, 2026-12-05 -- a tall neighbour ghosted at the old
  0.14 showed through the yard's open front on a north-facing house). List in `ghosts` every house and garage it covers; never cover a ghost by hand.
- THE WAYS IN STAY CLEAR (Sir, 2026-12-06, the Nielsens' hikie'e across the hall's doorway: "this is blocking the entrance from the garage"):
  the way from the garage's side door through the hall of half walls into the house, and the front door's lane, are passages. No furniture
  in a doorway or in the lane straight through it -- the doorway's width and about one body width (~40) each side, from the doorway into
  the room until it meets open floor or the house's other lane (the garage-to-house lane runs across to the front door's) -- not a daybed,
  a table, a plant, a rack leaning on the wall. Furnish round the passage, never in it; declare it in `walkinLife`'s `keep` so nobody stands
  in it. Check it on inside.png: the hall's doorway reads as a way through, open floor straight in from it.
- Furnish it as the people of THIS house would live (H10): the style says who they are (a Gingerbread Victorian's parlour, an adobe's kiva
  fireplace and tiles, a container house's industrial loft, a Googie's boomerang table and conversation pit, a beach cottage's surfboards).
  Kitchen, living room, bedrooms, the garage's car (the game's own) and bench. Never a copy of another house's room: grep the house walk-ins
  built so far and make yours differ. `runPiece` anything long; W37 inside every piece.
- Its name is its family's: every house in the city has its OWN family name, never shared (HOUSE_FAMILY, Sir 2026-12-05: "add more family
  names so each house is unique"). Take the surname `residentName(...)` gives its door (a north-facing row's door key built as homeDoorsOf
  builds one, 'home i,j/e along') and name it '<Family> House' / '<Family> Garage' / '<Family> House Interior' -- no style suffix, never
  named apart from another house (HOUSE_FAMILY reads the walk-in's name back as that house's family; two walk-ins named for one family warn
  at boot). A mission that sends someone to the house uses this family too.
- Its people are the house's own household: `householdOf(...)` / `residentName(...)` already give this home a family name and people (they
  meet him at deliveries); use them (names and looks) for `walkinStaff`, 1-4 residents at home doing what people do at home (cooking, the
  TV, homework, a hobby in the garage), maybe a pet from the library; no visitors unless a kid's friend fits. Every resident `name`d
  (WALKIN_NAMES). One knock-down and one of them sees him out (`ban`, `banBy`, `banSay`, one short line).
- From the street the room is seen only inside each rect of its `body` (or `seenBody`), one clip per rect, never their bounding box (`walkinBodyClips`;
  the Quinlans' room showed its floor on the lot between the saltbox and its garage): declare the house and its garage as separate rects and nothing
  of the yard between them shows outside. No `seenBody` needed for that.
- Its interior's LIB entry ('<X> House Interior': head, desc) under its lib slot, and a line in docs/kits/library.md.
- No `street` needed on a house's pocket for its people to move: a room with no way to the street is put where the hour puts it once (and again only when its hours turn), then lives (walkinDayStep; it used to re-seat everyone at their first post every frame, so every house's residents stood frozen).

## 4. Checks (all must pass; recipe H12 + shop recipe 8 + CLAUDE.md)
Headless boot, no page errors; `node tools/review/w37.js "<X> House Interior"` exits 0; `node tools/review/w37.js --every --gate`
(run it again after your last change); `node tools/review/props_depth.js`; `node tools/review/stale_seg.js --rooms` (0 new sites; a known
hill clump is not yours); `node tools/review/room_people.js "<X> House Interior"` clean; walkinCoverage / walkinNightCheck clean;
`people_depth.js --gate` only if you changed how people are drawn. Its neighbours displaced: nothing of a house it covers shows inside.
Fix root causes. No perf_check.

## 5. Shots, into <your scratchpad>/<id>/
street.png (the house from the street at view 3, unchanged, its door open onto the hall), inside.png (view 2, the whole room fitted: garage,
yard, hall, house, residents at it), and clip.mp4 (~5-8 s inside, people moving: screenshots every ~250 ms, then
`ffmpeg -framerate 8 -i f%03d.png -vf scale=1180:-2 -c:v libx264 -pix_fmt yuv420p -profile:v baseline -movflags +faststart clip.mp4`).
Look at them yourself and fix what is wrong. Tell the main session the absolute paths.

## 6. Land it
Mark the node `built` (`python3 tools/queue.py built <id>`). Commit "<X> House: a walk-in (<id>), by the house recipe" + one descriptive
paragraph (the room, the family by name, what you generalised if anything, gates), ending with the attribution lines the main session gives
you. Push per CLAUDE.md: fetch, rebase onto origin/main (game-logic.js / game.html conflicts: take either side, rebuild, stage; build_queue.json /
.md conflicts: take main's and re-run `queue.py built <id>`), rebuild, boot headless again, `git push origin HEAD:main`, repeat from the fetch if
refused; then confirm SHA-256 of game/index.html and tipsey-delivery/public/game-logic.js match origin/main.

## 7. Reply in under 80 words
Id, house name and family, pushed SHA (or why not, with the conflict), gates in one line (only what failed), the shot paths, anything unfixed.
