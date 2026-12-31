# Tipsy workflow

## Every change
1. Edit only `game/index.html`. Then run `python3 tools/build_devvit.py`, which regenerates
   `tipsey-delivery/public/game-logic.js` and `game.html`. Never hand-edit those two files.
2. Boot the game headless (Playwright + Chromium) and check: no page errors, and a
   screenshot of the thing that changed. If the change moves (people, cars, animation),
   also send a short MP4 clip of it: Playwright screenshots every ~250 ms, then
   `ffmpeg -framerate 8 -i f%03d.png -vf scale=1180:-2 -c:v libx264 -pix_fmt yuv420p
   -profile:v baseline -movflags +faststart clip.mp4`. MP4, not GIF or APNG (APNG
   doesn't play in the app). Trim it to the action. When a lot is going on, send
   several clips, one per spot or moment, rather than one long one.
3. Only when I ask for a perf check: run `node tools/perf_check.js` (several
   minutes). Don't run it on every change. When it runs it must PASS. If it FAILS, run
   `node tools/perf_check.js --why <spot@view>` to see what is drawing, fix it, and
   rerun. Tell me the result either way. Only refresh the baseline
   (`--update`) when I've agreed the new cost is worth it, and commit
   `tools/perf_baseline.json` with that change.
4. Publish the BUILT page as an Artifact so I can play it on my iPad (Sir, 2026-12-02: "the built page will be our standard
   preview"; `game/index.html` is past the 16 MB artifact limit): page `tipsey-delivery/public/game.html`, with `files`
   `game-logic.js`, `phaser.min.js` and `viewport-fix.js` from `tipsey-delivery/public/`. Rebuild first.
   Keep ONE preview per session: republish to the same artifact after changes.
## One build queue
- Every build, planned place, follow-up and open build decision goes in `build_queue.json` (regenerate `build_queue.md` with
  `python3 tools/queue.py`), the same turn it is agreed (Sir, 2026-12-28: "I want all of the builds to be on one queue so I don't lose
  anything"). A doc, kit note or map label may describe it, but the queue is the one list: nothing planned lives only in a doc or on the map.

## Splitting work across agents
- Parallel agents (side by side, each in its own worktree) are the default for speed -- when each has its own area of code: its
  own drawer or function, its own part of the file. Give each its own named spot for any NEW functions it adds (e.g. just above
  its own drawer), so two agents never add code at the same point (Sir, 2026-11-24: the park trees and planting both added
  methods above queueParkPlants and collided).
- Stack instead (one after another, the second built on the first's commit) when the pieces share a function or sit close in
  the file: those collide side by side.

## Pushing
- Commit and push straight to `main`. No side branches, no PRs.
- Several sessions push to `main`, so expect it to have moved. Fetch and rebase
  this session's commit onto `origin/main`:
  - `game-logic.js` / `game.html` conflicts: never merge by hand. Take either side,
    rerun `python3 tools/build_devvit.py`, and stage the result.
  - A conflict in `game/index.html` (two sessions changed the same lines): stop
    and tell me which part of the game collided. Don't guess.
- After a clean rebase, rebuild, boot headless again (no page errors, a screenshot
  of the change), then push. If the push is refused because `main` moved again,
  repeat from the fetch.
- After pushing, fetch `main` and confirm the SHA-256 of `game/index.html` and
  `game-logic.js` matches what was pushed (the rebuilt, rebased files), and tell
  me which other sessions' commits came in with it.
- Tell me it's landed so I can test again on the live GitHub Pages build
  (the iPad home-screen app runs `game.html` / `game-logic.js` from main).

## Performance (keep the game at 60 fps)
- Anything that does not move goes through a cache, never a live draw every frame:
  flat ground in the ground pass (ground cache), buildings, landmarks, porch pieces and
  still props through `bcDraw` (building cache). Only moving or animated things draw live.
- Split moving parts out: a waving flag or blinking sign on a building is its own small
  live item; the rest of the building stays cached.
- Draw into the `g` you are handed (or `this.g`), never straight into `this.gWorld`:
  the cache interleaves images with world layers, and `gWorld` sits under all of them.
  After a `bcDraw` in the same queue item, draw into `this.g`: laying its image opens a new segment on top, and the `g`
  you were handed (or `layerFor(...)`) is now UNDER the image (Sir, 2026-11-23: the stop lights' heads under their arms,
  the pickup mats' highlight under the mat). `node tools/review/stale_seg.js --rooms` must report 0 sites.
- `bcDraw` keys must be stable: what the thing is and where, never time, the robot's
  position or a random value. If the perf panel's building cache `live` count keeps
  rising while the robot stands still, something is repainting every frame.
- Collect or build once, not per frame (e.g. `LIB.collect` results go in a Map).
- Anything bigger than a block culls what is off screen (`inView`, as the mall's bays do).

## People who talk to Tipsey
- THE RULE (Sir, 2026-12-30: "make it standard that the people go to where tipsy is to talk to him like in the hill top letters mission";
  "lets make this the rule"; "include police security and rivals"): whoever talks to Tipsey COMES TO HIM, wherever he stopped, and stands
  IN FRONT of him, the way he already faces, so he need not turn. Never past him, never him to them; one stop on a trigger is enough.
  Everyone: mission greetings, pickups, handovers and thank-yous, owners at their doors, shopkeepers, residents, guards, police, rivals.
  Hollis in Letters on the Hill is the exemplar. Left as they are: someone who stays behind their counter or desk, and an order's own
  worker or customer at the bin.
- How: they come up with `meetWalk(ow, from, t0, side, scene)` (`fmMeetWalk` along a laid way) and every frame they stand there call
  `meetTick(scene, ow, M)`. The spot is `meetAhead`'s, on its own: clear ground, not the road, not behind a pole, wing or wall, not square
  between him and the camera, not on someone already with him. `side` (-1, +1, 0) only decides when nothing in front of him is clear;
  force one with `{ side: 1 }` only for a reason written beside it. Never work out a spot by hand: read `M.to`. Over at a jog
  (`MEET_JOG`), back at a walk. Face to face, each turned straight to the other (`MEET.cheat` 0).
- Rivals (the Chief, Sprocket, Atlas, Dash, any new one): Tipsey is never moved for the talk; the rival rolls round to in front of him,
  has his word once he is there, and rolls back to his spot after (`rivalFaceSpot` with the card, `rivalFaceTick`, `rivalHomeStep`).
- `node tools/review/meet_front.js`, `node tools/review/walkups.js` and `node tools/review/handovers.js` must PASS after any change to a meeting; screenshot a new one to confirm they face each other.

## Mission talk (keep it short)
- Mission speech is a line or two a bubble: only what is needed to move on. No backstory, no
  explaining the plot or mechanics, no recap. ("Here she is. Careful, she's heavy.") Let the
  staging tell the rest: she fetches it, walks off with it, goes inside. Cut dialogue first
  when a mission drags. Applies to every mission's cards (`hospSayCard`); Lighthouse Run is
  the reference.
- Never give the plot away (Sir, 2026-12-25: "You have a way of putting in parts of the narrative in text that is always giving away
  the plot"): no line, button, toast, mission description or trophy text names, warns of or hints at anything that has not happened
  yet -- who will turn up, what will go wrong, why he is being handed something. A person says only what is in front of them now.
  At the Veterans Hall: "Here's Eddie's name plate.", never "Watch for Vernon, he hates robots. Smoke and marbles, just in case."
  He meets a surprise by meeting it; what he needs for it goes in his bag without a word. Before landing a mission, read every
  line in order and cut any that tells what comes later.
- The idea is Tipsey's (Sir, 2026-12-25: "This idea should come from tipsey not from the person if at all"): a person says only what is
  wrong, never what he could do about it. Captain Brennan: "The prize helmet never came."; Tipsey's answer button: "They can have
  mine!". It comes from him (his answer, or his idea over his head as in Fourth Place), or it goes unsaid and the route shows it.
- Who Tipsey is (Sir, 2026-12-25: "we want tipsy to be really friendly and nice and somewhat naive"): his answers and ideas are warm,
  eager and kind, and he takes people at their word. He never sees trouble coming, is never sarcastic, tough or suspicious, and
  helps because someone needs it, not for the reward. "They can have mine!" is the reference.

- On the phone (Sir, 2026-12-29: "On the cell phone the text is writing over the characters"; "Rays bubble is still blocking on the cell phone"):
  every speech card and answer is checked at a phone's size before it lands -- `node tools/review/phone_cards.js` must PASS (390 x 664, views
  1-3, flat and on the Heights' shelves: the card and both answers on the screen, never over the speaker or Tipsey, never over each other).
  A new mission also runs its own ask there, `node tools/review/phone_asks.js --only <id> --png <dir>` (PASS, and look at the shot); the card never
  lies over Tipsey, even when the speaker stands off from him. THE LAYOUT (Sir, 2026-12-29, Ray's and Nell's asks circled: "this is the preferred
  lay out"): the card over the speaker's head (lifted over Tipsey too when the speaker stands in front of him), the two of them clear in the
  middle, and his answers side by side just under the lower of the two's feet, tail up (`hospReplyPlace`'s first choice); only when that runs
  off the screen do they go over his head or beside the card. A card's `at` gives the speaker's real ground (`z`) when they
  stand off Tipsey's level; `hospSayCardPlace` and `hospReplyPlace` measure from the ground the two stand on, never from 0.

## Other rules
- Old versions are walled off (Sir, 2026-12-31: "flag and fire wall off the old versions of the game so you dont get confused in the future"):
  a function under an `@OLD` line, or a file with one at its top, is not in the game. Never read one to learn how the game works, report on it, edit it,
  copy from it or call it; its line names the live one. Search the game with `node tools/review/old_code.js --find <text>`, which leaves them out.
  When a build replaces something, delete the old one, or flag it `@OLD` with `oldWall()` at its way in, in the same commit.
  `node tools/review/old_code.js` (a second) must PASS on every landing.
- No popping in doorways (Sir, 2026-12-29: "Ray is appearing and disappearing in the door way"): anyone who comes out of or goes into a
  building starts or ends their walk inside it and is seen through the open doorway, clipped to its opening, between the shell and the
  leaves (`nwQueue`'s guard, the shops' `inDoor`) -- never drawn from nothing in the doorway or dropped at its threshold. Record a clip of
  them coming out and going back in.
- A won story is gone (Sir, 2026-12-29: "After beating the mission on exiting the trigger launched again?"): once won, its start (mat,
  icon and ask) never fires again, on the test link too until it is reloaded (`R.wonNow`); the ask's own check and its mat/icon's check use
  the same test. After a win, drive off the trigger and back on to check.
- Whatever a mini game lets him catch can be caught wherever it is on screen (Sir, 2026-12-29: "they don't get shocked from a touch"): a
  target walking off (on to the next camera, away from what it took) is still a target for every tool (net, zap) until it is gone.
- On a camera feed (Night Watch's `_photoOn`) nothing moves for a car that is not drawn there: a gate arm, a door or a light a car
  works stays at rest while the traffic is kept off the feed.
- A mission's end is a card, never a toast or a line at the top (Sir, 2026-12-22): the DELIVERED receipt's cream sheet at the bottom --
  `tpDeliveredCard` (a paid delivery), `tpDoneCard` (a story's end, what it opened), `#heartWin` (a trophy, skin and tip won). No other card style, and no buttons on it: a tap or a few seconds puts it away;
  claiming and wearing a skin happens only in the garage.
- A done mission's trigger is gone (Sir, 2026-12-30: "after beating the race the mission trigger is still there we need to make a rule this keeps
  a happening"): the moment a mission, race or challenge is won, its start trigger -- bay, mat, beacon, floating icon -- comes down for good, and the
  code that shows it asks `storyDone(id)`. If it can be played again, that starts from the person or the place itself (stop beside the rival, at the painted
  line), never from the mission's trigger. Test it by finishing the mission and looking at its start; `node tools/review/triggers.js` must PASS.
- Every trophy is an item (Sir, 2026-12-23: "write this up as a rule ... so when we build a mission it knows to make this type of trophy"):
  `docs/kits/trophies.md` (TR1-TR12). Every new mission, race or challenge is built with its own item, a thing from its story, never a cup:
  drawn once as a solid floating icon (`SHOP_ICONS`), named in `KEY_ITEMS`, tied in `KEEPSAKES` (a mission) or `AWARDS` (a race, challenge
  or count). It pops in over the end card as the crew pass does, then stands on the garage shelf; it also floats over the mission's start (`storyIcon`). It is a keepsake: nothing asks for it,
  and finishing a mission is what opens the next. `node tools/review/trophies.js` must PASS.
- Toasts (Sir, 2026-12-15: "i think we may be doing to much with toats"): a toast is for something that happened that the screen
  does not already show -- never a mission's step (no step is put on screen at all: Sir, 2026-12-15, the staging and the route lead him), never what someone says (a speech
  bubble, `npcSay`), never what is already in sight (arrived, charging, the strip's address). One event, one toast: the tip-over says
  everything in owRescue's one toast. An order lost to a tip-over (or a robbery) is not a toast: it gets the LOST card, the DELIVERED
  receipt's sheet headed LOST in red (`tpLostCard`), and never says the shop "has it ready again": it says what the loss cost
  him (`tpLossStanding`): that shop's trust (its SHOP GOODWILL tier), his rating (`tpSuccessPct`), a hood whose bar it has now dropped
  under, and the town's Goodwill if it slipped a level. A delivery made says the same in a row of its own on the receipt (a toast
  would sit under it) (`tpWinStanding`): the shops' trust (`shopGwDelivered`'s line), his rating, a hood it opened, Goodwill if it rose.
- Action buttons (Sir, 2026-12-26: "they are this shape and text they can be different colors"): a button that comes up when Tipsey is at
  something he can use (Hop on, Take off, Drop trailer, Pick up, Use keypad) is always the same pill, `#scootBtn`'s: 52 high, at least 112
  wide, 22 padding each side, radius 26, white `800 17px/1 system-ui` text, the same shadow and press (`scale(0.96)`), on the right edge.
  Only its color may differ. Its text is a short verb in sentence case.
- Reference the object library first: `docs/kits/library.md` lists what the game already draws (people, dogs, cats, cars, vans,
  robots, doors, street props, room kit). Drawing new things and variations is welcome -- build them from their nearest library relative
  (its drawer, proportions, toning, part order), which has already been through the draw fixes, so they come out right the first time;
  a variant can go in its relative's table (a breed, a kind, a look). Add what you make to the library.
- Fix root causes, not symptoms. Measure before patching.
- Any change has to work in both the web and Reddit (Devvit) builds.
- A live door (sliding or swinging leaves, lift doors) is queued at its own point. Anything that stands out over it -- a canopy,
  an awning, a sign, a transom piece -- must sort AFTER the door, or the leaves paint over it: key that piece at its nearest corner
  (the largest a + b it covers) and mark it `overDoors` (the rim queue puts the leaves just under it, even when lmDepth moves it round
  Tipsey), or queue it just after the door as the garage lift's canopy does. Check it with the doors open and Tipsey beside them.
- Glass is see-through (Sir, 2026-11-27: "update the rules so that we dont have to prompt for clear windows in the door kit"; doors
  kit D17): a door leaf or window with glass is a frame round its lights, never a solid piece with the glass painted over it
  (`shopDoorRing` lays a leaf round its holes); the glass is a light tint (about .45 alpha at most); behind it is what is really
  there -- the room (a walk-in's hole, or the building's own room clipped to the window, as the Charge depot's `roomBody`), or the
  opening's dark. Screenshot a new door or window shut, from the street, showing the room through it.
- A pair of door leaves (sliding, lift, glass) is never one item keyed at the doorway's middle: queue each leaf at its own side of the
  doorway, or the far leaf flips over Tipsey as he crosses (doors kit D12).
- Inside one drawn piece nothing is depth-sorted: paint back to front and only faces the eye sees (tops, south, east -- never a west
  end or north face by hand), legs behind a shelf before it and the front legs after; a base before what stands on it; a fixture's far side (its working face turned away: an espresso machine's group heads, a till's screen, a piano's keys) before the fixture; parts meet face to face, never run into each other (an arm stops at the sofa's back, a shelf between its posts); a `runPiece` fixture's `zTop` is its real top,
  never higher (walk-in kit W37).
- A long fixture in a room (a counter, a shelf run, a bar, a bookcase against a wall) is never one piece keyed at its middle: people
  behind its far end and walls behind it sort wrong. Build it with `runPiece` (runs of ~50, each keyed at its own stretch, the
  whole drawn clipped per run), as the kit's walls are.
  What stands in front of it (stools, chairs, a seat) must never be painted over by its runs (walk-in kit W38; Sir, 2026-12-05, the
  Hanger's and Bar Nikles' stools): key the runs at their starts (`keyStart`) and cut their clip to what the fixture really sticks out
  (`pad` along a, `padB` along b -- never the default 30); screenshot each stool at it empty, at view 2.
- A walk-in's room may be bigger than its building (walk-in kit W31): it runs back into the block, never toward the street; its door, front
  wall and street face match the outside; what it covers is drawn under it, faint, while he is inside, and the world round it dims. The
  exterior is never rearranged for a room. Its door is the door kit's: a half door from inside (doors D13), and he is taken in only once
  he is in the doorway (W32). Tidewater Tea House is the exemplar.
- Every shop walk-in is built by `docs/kits/walkin-shop-recipe.md` (walk-in kit W33): read it before starting one, copy Tidewater Tea House,
  and run its checks -- in particular, while he is inside no one from outside (passers-by, another walk-in's staff walking to work) may be
  drawn over the room, and nothing in it paints over its own people.
- Every house walk-in is built by `docs/kits/walkin-house-recipe.md` (H1-H12; Sir, 2026-11-28): bigger than a shop's, to its block's edge
  and never onto the pavement. HOUSE APART (Sir, 2026-12-23: "if you go out of either the house or the garage you are back outside"): the room is
  the inside only, no yard (the yard is the street's, the yard kit); the house and its garage are rooms apart, each kept big (W31), no hall between;
  every door maps to its street door (`apart`, `houseApartDoor`) and out of it he is outside at it; side doors face each other where the hall was
  (solid, no glass); from inside nothing of the yard shows past the walls (`houseYardHidden`); going in jumps the view to 1 (not a lock) and his
  view comes back on the way out (`_zoomHouse`); the big door a half door from inside (`rollDoorHalf`), nothing tall on the near side; a home
  attached on the street stays one room, the wall shared. Rebuilding a house: its room's yard art is never just deleted -- first every piece
  goes into the street yard kit (`HOUSE_YARD`, `yardKitPiece`), as close as the lot allows (as Mensah, Weiss, Moreau), then the room's yard goes. A street yard is never bare dirt (Sir, 2026-12-23): the block's own grass shows; a piece that stands on
  something gets a small surface sized to it (`slabs` under a grill, table or hive; `gravel` under bins or a tank; sand under beach things; stepping
  stones along a path) -- never one big worn patch, never a lawn. From the street a house garage's big door is shut (Sir,
  2026-12-23); open, it shows the garage's own room through the doorway, never ground behind it (Sir, 2026-12-23: "if the garage door is open we
  should see its interior not grass"): it rolls up as he comes up to it when it will take him in -- locked to him (H13) it stays shut and holds him outside, never in its doorway on the street's view -- (or the game holds it, `GARAGE_DOOR_OPEN`) and down once he is away or
  in (`queueGarageDoor`); while up the building's image is its open one and the room is drawn clipped to the doorway (`walkinThrough`, with the
  building's own walls inside, doors kit D17), and shut nothing of the room draws. Something of the room stands where the doorway shows it (only
  some 160 in and as far west is seen). Its doorway stays open in the walkable volume, so he still goes in through it. Mensah House is the exemplar of the new model; rooms not yet rebuilt keep the old
  garage-wing text in the recipe. The shop recipe's rules hold where it is silent.
  A Sierra Vista home also follows the recipe's S1-S10 (Sir, 2026-12-11): up on its shelf, the room covering the hill, the garage full depth
  with nothing on its car, never the drive's car, attached where the street shows it attached, two storeys (a stair up, no bedrooms
  downstairs). The Bouchard House is its exemplar.
- People: build a new person off the people we have and vary them through the roll (people kit P19, P20: a `streetLook` kind or
  a `rosterBody` in a uniform, clothes from the hull's wardrobe, a new option on its own roll so no look already in the game changes).
  Inside a body, back to front and parts meeting, as W37 is for furniture (P21, P22: the far arm before the torso, the shoulder along
  the arm); check with `node tools/review/people_hull.js --png <dir>` and the depth test `node tools/review/people_depth.js --png <dir>`.
  After any change to how people are drawn (the person drawer, a look, a pose, a garment), `node tools/review/people_depth.js --gate`
  must PASS: no depth fault new or grown against `tools/review/people_depth_baseline.json`. After a fix, `--update` and commit the
  baseline with it; a new fault is locked in only when I've agreed.
- People's arms (P23; Sir, 2026-12-28: "miming in the air"): a hand out in front holds something drawn, rests on the fixture they
  stand at (`armsUse` puts it there), or gestures (`pose.gest`; `pose.at` when the caller draws what it is on) -- otherwise they stand
  naturally; `node tools/review/people_arms.js --gate` must PASS.
- Draw order everywhere (Sir, 2026-11-22: "create a rule to keep everything in the future consistent"): after any change to how
  something is drawn -- a building, shop, house, landmark, room piece or street prop -- `node tools/review/w37.js --every --gate` and
  `node tools/review/props_depth.js` must PASS: no draw-order fault new or grown against `tools/review/w37_baseline.json` (W37:
  back to front, faces the eye sees, parts meeting; the props kit's SP13 for street props, faces asked of W since they turn; and
  `sort`, BETWEEN pieces: no piece the game paints later may stand behind one it painted earlier where they overlap on screen --
  a long piece runPiece'd, what sits on a piece keyed after it). After a
  fix, `--every --update` and commit the baseline with it; a new fault is locked in only when I've agreed.
- A corner is one piece (Sir, 2026-11-22: "place a rule so that the consistency is there for future builds"): anything that runs round
  a corner -- a wall and its cap, a fence, a hedge, a parapet, a roof cap, a kerb, a counter with a return -- is drawn with `pathRun`
  along its path of corner points (mitred, one top, its outer lines straight round, only the faces the eye sees), never as boxes
  butted at the corner. Where a house or a room must be drawn between its far and near legs, split it with `legs` on a straight
  stretch, not at a corner. `w37.js` lists any two runs meeting at a corner as two boxes (`corner`); the gate holds it.
- Anything that wraps round another piece (a band, a hem, a cuff, a collar, a brim, a hat's band) is a ring -- only its faces toward
  the eye -- never a filled solid, whose silhouette lays a flat lid over what it wraps; a piece that wraps round another is split by depth
  (its part behind, the thing, its part in front), as a cap's bill round its crown.
- Bridges and water in the town (Sir, 2026-11-25: "use the misses to make the rules"): `docs/kits/bridges.md` (B1-B16). Water in
  the town is sunk in a channel (440 down: boats clear the decks), never flat in the street; every way over it (street, boardwalk, promenade, trail) is a whole bridge
  -- deck, parapets, edge face, shadow -- weighted to what it carries (a street's stone wall, a footbridge's light rail); a street's
  deck is its road and sidewalks in the city's slabs out to the parapets; a street ending at the water ends round and kerbed, finished as a real one (its asphalt and gutter round the end, slabbed corners; no road signs: the city has none); quays
  are sidewalk, railed at the water and furnished (lamps, benches, bins); layers: water, shadows and walls, deck edge faces, banks, decks (every bank within the channel's depth east or south
  of the water laid over it); shadows fall away from the light (+y, a touch of -x); a deck edge is used up only by the reach that
  walls it; nothing is planted in the channel. Screenshot each kind of crossing with Tipsey on the deck.
- The bend (Sir, 2026-11-28): the city is the straight grid underneath and bent only where it is drawn -- `docs/kits/bend.md` (BD1-BD8).
  Every point through `W` (no hand projection; maps through `bendXY`); the bend fixed to the world, the camera on his bent place; every
  cull padded by the bend's reach; big pieces laid in small ones; cached pieces painted about their bent anchor; street props moved
  whole, never sheared; a multi-block landmark laid out from its real blocks; a big outline clipped in the WORLD, never by a screen
  `drawClip` (BD9: `node tools/review/bend_clip.js` must report 0 sites). Check with no flag and with `?bend=0`.
- The street plan (Sir, 2026-12-17: "ok lets get it in the game", on by default): the city is no longer one grid. Only the Flats
  (`SP_LATTICE`: blocks 0-8 each way) keeps the lattice; everywhere else the streets are the plan's graph -- curves, roundabouts,
  overpasses, blocks of any shape (`docs/kits/streets.md`, SP1-SP17). Past the Flats there are no lattice blocks, nodes or edges
  (`spCarve`): `grid.blockByIJ`, `blockEdgesOf`, `grid.nodeAt`, an i,j in `HOOD_BLOCK_LANDMARKS` / `HOOD_SHOP_SITES`, and a world
  point laid against the old grid find nothing or land on a street. Anything new past the Flats is sited on the plan: a block from
  `plBlocks(P).list`, built along its own frontages (`fr`: `ox, oy, dv, rv, len`), square to its own street, never the world's axes,
  and clear of road and kerb (`planSurface`). Whatever meets a block's edge (a fence, a walk's end) takes its line from `b.poly`, the edge its ground is
  drawn by, never the kerb loop, `fr` or `planSurface`; measure with dots through `W` before moving an offset (SP19). A mission place past the Flats asks the plan, as `fuPlanEdge` does. Check with no flag and with `?streets=0`, screenshotted in the game, not only the map.
  What stood past the Flats before the plan is listed in streets.md's "Lost to the plan": re-site it there before building on it. A landmark kept on its old blocks goes in `SP_KEEP` (SP18), cut into the plan, never re-tracing it. A works bigger than a block takes a group of plan blocks as a gated complex (`IND_SITES`, SP20): its streets kept but closed, gates at their mouths.
- Delivery drops in shops (Sir, 2026-11-30: "make a rule not to place props too close to the drop off"; "out of the way and there is plenty
  of space"): a shop's deliveries are handed over on its most open floor, away from the till and its browsers and off the door's lane
  (`shopDropSpot`), the keyholder coming over to meet him side by side. Nothing stands within the mat and 24 more round it
  (`SHOP_DROP_CLEAR`); a shop in `SHOP_DROP_SHOPS` that loses its clear drop is a page error at boot. Leave open floor in a new shop.
  Walk-in shop recipe 6a.
- Robot races (Sir, 2026-12-03: "take the past two builds and make some rules for them for future builds"): every race against a rival
  robot is built by `docs/kits/races.md` (RK0-RK23; the Cone Slalom and the Foothill Scramble are the exemplars): the rival a Tipsey-model
  robot in his race's livery, waiting out front facing the street; accepting puts view 3 on; two lanes; racers bump (`raceBump`); bales
  never trap him; the finish card without Race again or Done (Try again, with a small Not now under it, only on a loss); a win fits the upgrade and puts the skin
  straight in the garage; a win takes the rival's tips and his own ride (pink slips) as well as the race's Tipsey variant; the rival drives
  by Tipsey's own model and drifts as often as Tipsey can (`rivalDrive`), and a clean run only just beats him; a hill course is cut level across
  (`fhBedZ`), its marking well clear of the racing, and what the wheels leave lies on the hill's own height (`fxGZ`).
- Changes that depend on saved state: say so, and give a console line to seed it
  (the artifact boots with empty localStorage).
- No secondary grass: a house, shop or landmark never paints its own lawn over the
  block's ground. The game's house kit keeps `houseLawn` empty (NO HOUSE LAWNS);
  when copying from `labs/houses.js`, never restore it or add grass plates.
