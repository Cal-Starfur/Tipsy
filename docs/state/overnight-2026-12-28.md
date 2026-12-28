# Overnight run, 2026-12-28: Season 1 build queue

Preview: https://claude.ai/artifact/VnYedMGLxrUxf5ZmTEg6SK

Shots and clips are in the session's scratchpad, `/tmp/claude-0/s/437582018970/scratchpad/shots/`; paths below start there.

## Questions for you (blocked items)

- **ul-boardwalk** (holds up ul-s1-blocks, ul-s1-junctions, ul-s1-civic, ul-s1-rest and map-pier-plaza):
  1. University A, D and F already open the coast below the Flats. Should the eight follow-ups each open a short stretch of the Strand instead, from the Flats' south edge to Pier Plaza?
  2. If so, what opens Sugar Hill 1-8: the same follow-up, or the whole hood at once when it is built?
- **fs-job**: what is the fire house mission?
- **kw-doors**: how should the doors work? Suggested: a second gate in the east fence facing the Hall's roller door, with an apron and a dropped kerb.
- **edge-drive-in**: its lot takes the Foothill Scramble's start and finish. Build it smaller (block 404 and the closed street only), or move the race's start?
- **rr-mall**: Maritime Mall Parking has a lift but no car ramps. Cut a ramp (where?), race on the roof deck alone, or use another venue?
- **rr-league**: hold it for the mall race, or build it now without? Is the kart race part of it?
- **da13**: Sunset Pier already has its deck, aquarium, landing and Feeding Time. What else is area 13 to be?
- **so-timed**: needs one real play-through on the iPad, then `storyTimes()` in the console.

## Landed

| Items | Commit | Shot or clip |
|---|---|---|
| ul-snap (geofence snap) | 01bb725 | ul-snap/clip.mp4 |
| estate-pickup | 3cc82b5 | estate/clip.mp4 |
| rr-kit; rr-boardwalk and rr-mirador (found already built) | f1edb64 | none (nothing new drawn) |
| gap-ground | 21e33b6 | gap/w.png |
| gap-karts (go-kart track) | f66f253 | karts/clip.mp4 |
| gap-carwash | f66f253 | wash/clip.mp4 |
| edge-ground | c0455be | edge/g.png |
| rr-harbor (Harbor Quay Sprint) | 1b7330a | races/qs1.mp4, races/qs2.mp4 |
| edge-nursery | 3d937ae | nur/nursery.png |
| edge-water-tower, edge-observatory, edge-scout-camp, edge-ferris-trailhead | 3d937ae | s2/all.png, s3/n.png (dome at night), s3/camp.mp4 |
| map-south-mole; map-town-relief-world (found already carried) | 3d937ae | s3/mole.png |
| rr-airfield (Runway Drag) | 37bccba | races/rd1.mp4 |
| mt-range-lakes | 1665a5e | rl/a.png |
| fleet-fly-pads | 1665a5e | pads/roof.mp4, pads/a.png, pads/night.png |
| wih-sierra-2 to 10 (found already built; the Ciftcis' loom fixed) | 1665a5e | sierra/a.png, ciftci/tile.png |
| ha-7-7, ha-4-0, ha-5-0, ha-6-0 | abbfa6c | ha/walk_Kapoor.mp4, ha/bkA.png |
| rr-dunes (Dune Scramble) | 45141a9 | races/du1.mp4, races/du2.mp4 |
| rr-streets (Flats Street Circuit) | e3e0489 | races/st1.mp4, races/st2.mp4 |
| rr-duel (Delivery Duel) | b94a4e2 | races/dd1.mp4, races/dd2.mp4 |
| ha-7-0, 2-1, 0-1, 4-2, 6-2, 7-2, 4-3, 5-3, 6-3 | 769ec1c, 27b5da7 | ha/walk_Weiss.mp4, ha/wv2.png, ha/st_*.png |
| gap-kart-race (Kart Track Race) | db2439b | races/kt1.mp4, races/kt2.mp4 |
| ha-7-3, 4-4, 8-4, 5-7, 6-7, 2-5, 4-6, 2-7, 3-7, 4-8, 6-6, 8-7, 6-8, 7-8 | 9fe97f2 to 84bc0ee, one commit a block | ha/walk_Calloway.mp4, ha/ollie_hayashi.mp4, ha/k.png |
| ha-sierra (nothing to split: all 15 are one room each) | e15cb58 | ha/sv.png |

Lid Lock (fv-lidlock) was landed by another of your sessions (4ad2880).

The loop stopped there: the next ready item, `hb-chief`, is Season 2.

## Gates and pushes

- On main at e15cb58, the last build: `w37 --every --gate` PASS, and boots plain, `?streets=0` and `?bend=0` with 0 page errors. `props_depth` and `stale_seg --rooms` passed on the last house batch before it landed.
- 769ec1c landed with two draw-order faults (Volkov and Weiss houses, seen from the back). The gate on main caught them; fixed in 27b5da7.
- 3d937ae landed before its stale_seg --rooms run had finished. The full run on the next build, which includes it, read 0.
- No baseline was refreshed, no perf check run, and nothing signed off.
- people_depth was not run: the person drawer did not change.

## To check when you play

- Names, colours, lines and signs that are ours, not yours: the new rivals (Barnacle, Torque, Sandy, Neon, Axle), GO-KARTS, CAR WASH, PLANT NURSERY, OBSERVATORY, SCOUT CAMP, FERRIS CLIMB and SNACKS.
- What opens each new race is also our pick. Links to try them: `?race=harbor`, `runway`, `streets`.
- Traffic can end the Flats Street Circuit: an autopilot that never looks finished 2 runs of 5. Race timings are all autopilot runs.
- The Cone Slalom's win card was only seen with penalties switched off. Barnacle's loss card and the airfield trophy on the garage shelf were not looked at.
- The airfield and Ferris Climb fly pads were photographed, not landed on. The Range Lakes trails were driven in part, not end to end.
- Seen, not fixed (older than this run): Tipsey paints over a lifeguard station's roof when he drives behind it.
- Agarwal, Blackwood, Novak, Marchetti and Lindqvist are joined to their garage on the street, so each stays one room.
- Agarwal and Lindqvist are split-levels with a pit or raised floor behind the street back door, so that door stays shut.
- The Novaks' long sofa was shortened: it ran into their front door.
- Most of the last 14 house blocks have shots, not a clip each; only the Calloway house has a walk clip.
- Ollie's mission was checked only as far as Dana meeting Tipsey in the Hayashis' new room.
- The Delivery Duel's finish still works at the Sullivans' door now their house is split; Tipsey was placed near the door for that check. An autopilot run of the whole race on the final build tipped over on the way.
