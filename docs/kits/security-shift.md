# The security shift kit (SS1-SS8)

Sir, 2026-12-16: Night Watch rebuilt -- "tipsy is to stand in for the security guard himself ... watching the monitors ... some sort
of mini game the player has to play ... a jump scare vibe"; "the first of many of these types of security detail missions": one night,
about 3.5 minutes (Sir, 2026-12-16: halved, it dragged); the intruders a mix, getting harder; a proper jolt. Night Watch (`NW_SHIFT`) is the exemplar.

- **SS1 One call.** `secShiftGame(cfg, onDone)` opens the shift over the world (the arcade's `#brGame` overlay); the mission sleeps the
  world under it (`game.loop.sleep()`, `buckOpen`'s way) and wakes it in `onDone(won)`. Stepped away (`won` false), the mission's bay at
  the console waits again (snoozed till he leaves it). Won, the mission's card follows (Night Watch: the guard on the phone).
- **SS2 The guard's place.** He sits at a post's console inside its walk-in: the bay before the console is an `inPk` mat (the Getaway's
  rug), the beacon over the door from outside. The guard he stands in for is away for the shift (`walkinStaff` `away`).
- **SS3 The cfg.** `hours` (the clock's hours, ending at `end`), `hourSec` (a game hour; 26 s makes the night about 3.5 min), `intro`, `won`,
  `power` (`base`, `cams`, `lock`, `light` a second, `flash` a lump), `cams` (name, `scene`, `map` spot 0..1, `spots` [x, y, size] in the
  feed, far then near), `post` and `ways` on the map, `cast`.
- **SS4 The cast.** Each `{ kind, mask?, from (hour index), step [s, s], keen [at its first hour, + an hour], dwell (s at the end),
  giveUp (s shut), flee (the floodlight sends it home), line (the CAUGHT card), routes }`; a route is camera indices then `'door'` or
  `'win'`. Critters flee the floodlight -- it strobes, each jumps where it stood and bolts off the nearer edge of the feed (G.runs), never just gone (Sir, 2026-12-16); pranksters do not and must be locked out. Harder each hour: keener, less patient at the end.
- **SS5 Cameras are painted once.** A scene is a function in `SEC_CAM_SCENES` (night vision's greens, `SEC_NV`), painted into a canvas
  per camera and size; only the cast, the grain, the scan lines and the stamp are drawn each frame.
- **SS6 The cast drawn.** `SEC_CAST_DRAW[kind]` (raccoon, possum, coyote, prank with mask grin / gull) at a foot point and height, in
  three lights: the feed's night vision, lit (the porch light, the floodlight), and the dark (a blink of eyeshine only). The jolt's close
  faces are `SEC_JOLT_FACE[kind]`. A porch pirate is a whole figure, back to front (the sack, jeans and trainers, the hoodie and
  its pouch, the far arm, the hood's back, the mask, the hood's rim as a ring round it, the near arm on the sack), lit from the right. A new intruder adds to both tables. A critter has two poses: the lurk (sat up, crouched, stood,
  turned to the camera) and `pose: 'run'` (side on at a gallop, `ph` the stride's phase, `f` the way it faces, ears back, tail streaming),
  built from the critter kit (`secT`, `secBlob`, `secLeg`, `secGait`/`secLift`, `secFur`, `secRings`, `secEye1`). Scared by the floodlight it
  jumps where it stood, then runs off the nearer edge at its own pace (`SEC_FLEE`: jump, hop, v, stride, bob), the stride's phase taken
  from the ground covered so the feet hold, dust behind it (Sir, 2026-12-16).
- **SS7 The jolt.** Full screen, the face lunging in (a ghost ahead of it), shake, a white frame, red bloom, static and torn bands,
  `sfxSecSting`. It does not end the night (Sir, 2026-12-16): the intruder wrecks a camera (the last live one on its route) -- that feed
  is static and NO SIGNAL, its map button crossed out, no alerts from it, "CAM n WRECKED" banner -- and play goes on. `camsMax` (4)
  out and he is BLIND: Try again from the top of that hour with its power as it was, or Step away. Power out is still CAUGHT.
- **SS8 Fair.** Doing nothing is caught within the first hours; a careful player finishes with power to spare (Night Watch: about 20%
  with the monitor up all night). Movement blinks the camera on the map; the door and window knock or scratch while someone is at them.
  Check a new cfg with a quick run of `secShiftGame.cur.tick` in a loop (the state is `secShiftGame.cur.G`).

- **SS9 The night's story (Night Watch; Sir, 2026-12-16).** The intruders past the critters are a PORCH PIRATE gang working Sierra Vista:
  hooded, in rubber masks (grin, gull), a sack of the estate's parcels over a shoulder; the corkboard's flyer is their wanted poster. Ray
  says it in one line when he asks ("Watch for porch pirates."); the rest is staging. Midpoint: a text (`cfg.texts`: hour, at, from, say)
  buzzes in over the screen for a few seconds (Ray at 3 AM: "Still pushing. All quiet there?"), once a night, kept through a retry. Six
  o'clock is the dawn (`G.st 'dawn'`, ~5 s): cameras down, shutter and bolt off, the sun in the glass, the day guard (`secGuard`) comes up
  to the door and it swings in on him, the gang's two masks dropped on the step (`secMaskProp`); then the 6 AM card, then Ray's call
  ("It's a girl! And not one porch hit.").
- **SS10 Porches and the patrol bot** (Sir, 2026-12-16). Cameras with `porch` (the step's point in the feed) look at estate front doors
  (scene `porch`); a route may end `'p'`, at the porch of the camera before it: the pirate stands at the parcels (`G.parcels`, drawn by
  `secParcels`) and after `steal` seconds is off with one -- a porch hit; `porchMax` hits and the night is lost (`robbed`). `cfg.bot`: the
  patrol bot, free of power, one trip then `cd` seconds -- called to the door or window from the room (`callBot`, `arrive` s) or sent to
  the camera on screen (`sendBot`, `field` s); once there whoever is at that glass or on that feed runs (`G.shoo` / `G.runs`). The light
  at the glass shoos critters (cheap); the lock is for pirates (dear). The desk's middle monitor shows the feed that just moved (`G.alert`).
- **SS11 Cameras only** (Sir, 2026-12-16: "being in the office and watching the door and window is pointless. its all about watching the
  cameras ans sending the bot to get the pirats and keep the critters from destorying the cameras"). This replaces what SS3, SS6, SS9 and SS10
  say about the door, the window, their lights and locks, `callBot` and the desk's alert. Play is all on the cameras: the feed and the map
  fill the screen, and there's no monitor to lift. The room is only behind the title, at power-out and at dawn.
  - A critter's route ends `'x'`: it goes up to the lens of the last working camera on its way (`c.lens`). It fills the bottom of that feed
    close up and claws at it (the feed shakes, the lens gets scratches, a scratch sound).
  - The FLOODLIGHT on that camera, or the bot, sends it off. Left past `dwell`, it jumps at the camera (the jolt) and wrecks it (`smash`).
  - Pirates only ever go for porches (`'p'`): you SEND the PATROL BOT to them.
  - Trouble (a critter at a lens, a pirate at the parcels) blinks that camera's map button red with "!" the whole time. Movement blinks it amber.
  - `power` is `base`, `cams` and `flash` (2.5 a flash): the generator's fuel is what the floodlight burns.
- **SS12 Too late** (Sir, 2026-12-17: "you click over to that camera and its a jump scare cz its to late"). When a critter at a lens passes
  its `dwell`, the camera is its (`c.late`). The floodlight and the bot no longer help. If he's on that camera, the jolt comes at once;
  otherwise it comes the moment he clicks over to it. After that the camera is wrecked. Never looked at, it's wrecked quietly 10 s on.
- **SS13 Pirates at the lens too** (Sir, 2026-12-17: "we can have them destroy cameras too"). The pirates also have a route ending `'x'`
  (`dwell` 8 / 7.5, long enough for the bot's `field` trip). Up at a camera a pirate fills it, mask and hood, head and shoulders, and knocks
  at it. The floodlight does nothing to them: only the bot sends them off. Too late, it's their jolt (SS12).
- **SS14 The challenge** (Sir, 2026-12-17: "how can we make this challenging for the player to win?" ... "lets do all of them"):
  - **Pairs:** from `pairFrom` (3 AM), a pirate starting work sends the other straight out on the other job, a porch for a lens or the
    reverse (`rush`). There's one bot for both.
  - **Fuel:** `power.climb` makes the drain and each flash dearer by the hour.
  - **Pace:** each hour moves come sooner (`rush`, `pace()`), and a lens is lost sooner (`dwellDrop`). Floors: `minDwell` for a critter;
    for a pirate, the bot's trip plus `botSpare`.
  - **Decoys:** `decoy: true` cast members with routes ending `'o'`: a cat and a mule deer (each flees the floodlight, a flash spent).
    Both blink their camera amber and are nothing.
  - **Blind spots:** a route past wrecked cameras is favoured (`castReset`'s weights).
  - **Tuning:** a simulated player reacting 1 s / 1.8 s / 3 s late wins about 8, 4 and 1 nights in 10, losing to the generator running dry, the porches
    and blindness alike. Re-measure after any change to the numbers.
  - Also fixed: `newNight` resets the clock before it times the cast. A retry used to sit still for as long as the last attempt.
- **SS15 The generator** (Sir, 2026-12-17: "get ride of the idea that we are running on tipseys battery that makes no sense"). The night's
  power is the post's own backup generator (the power's out), never Tipsey's battery. The HUD shows a GENERATOR fuel gauge (ticks, no
  battery nub), and the intro says the floodlight burns fuel. Running dry is still the post going dark.
- **SS16 No room** (Sir, 2026-12-17: "once we get to this phase we should not see this room we should only be watching the cameras ... im
  not sure whats the point of this room anymore"). The room is gone (`drawRoom` removed): it's all cameras.
  - The title card sits over the cameras, with the buttons hidden until the shift starts.
  - Running dry blacks out every feed (NO POWER, the map dimmed, `drawCamsOff`).
  - Six o'clock is on the forecourt camera (`dawnCam`). The picture warms out of night vision to day, the gang's masks lie by the step,
    and the day guard walks up the drive to the post's door and in. Then the card.

SS17. Three patrol bots (Sir, 2026-12-17: "we should have 3 bots to deploy"). One on each of the post's three charge pads in the world, and
three to send in the shift (`NW_SHIFT.bot.n`): each goes to its own camera (never two to one), each recharges `bot.cd` seconds after it is
sent. The send button shows how many are ready (filled dots), or BOTS CHARGING with the soonest back. Retuned with the simulated player:
60 s each keeps the night about as hard as one bot at 35 s.

SS18. The false alarms drawn as the critters are (Sir, 2026-12-17: "a pass on the art of the false alarm things"): the cat a ginger tabby
(light enough to read in the greens), sat up with its tail round its paws, ears pink inside, the brow's M, whiskers, slit pupils when lit;
at a gallop long and low with its tail streaming. The deer (Sir, 2026-12-17: "no plastic bag", "lets do deer") a mule deer
stood square looking at the camera, big ears, white muzzle and rump, eyes shining in the feed; off in a stotting bound, tail flagged.
Sizes per kind in `SEC_CAST_SIZE`.
SS19. Six o'clock (Sir, 2026-12-17: "i dont like seing the officer walk up it should just be in the office at that point"): `NW_SHIFT.dawn: false` -- at six the screens close straight back to the office, and Ray's call comes there; no day guard walking up on a camera, no 6 AM card.
SS20. The feeds are the town (Sir, 2026-12-17: "this art in the mini game isnt as good as our ingame art can we try to make it match"): each camera has a `world` spot (x, y, zoom K, ground z); as he sits the shift `nwCamPhotos` photographs each with `tpWorldPhoto` (pl.K, pl.z, pl.pinY), `nwNightVision` levels it onto the feed greens, and `cfg.photo(k)` hands it to the feed and the desk monitors; the cast, parcels and patrol bot drawn at `cfg.castK` to the town's scale. The painted scenes stay as the fallback.
