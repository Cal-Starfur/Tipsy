# Bike runs: one to each hood that touches the mountains

Sir, 2027-01-01, after THUNDERHEAD: "I like this course let's make more of them on the hills surrounding the city let's plan for 1 per hood that touches mountains".

Six hoods touch the hills. Scooter Row has THUNDERHEAD and the Flats SALTLINE (built). The others below are planned. Map: `docs/city-plan/bike-runs.jpg` (circle the start, square the finish); the lines on it: `docs/city-plan/bike-runs.json`.

Each is THUNDERHEAD's game (races.md RK37): G1D30N rides, the races' own pad, the same tricks, the hood's own champion's highlights as the opening, and the champion's score to beat. What changes is the mountain, how it rides, its one big moment and its champion.

| Hood | Run | How hard, how long | Champion | Prize on the shelf | Queue |
|---|---|---|---|---|---|
| Scooter Row | THUNDERHEAD (built) | Hard, 1:30 | Roz Tallis | the number plate | `bike-run-champion` |
| The Flats | SALTLINE (built) | Easy, 2:07 | Teddy Yeti | a brass weather vane | `bike-run-flats` |
| Sugar Hill | WHITEOUT (built) | Medium, 1:23 | Flurry, a yeti | a pair of frosted goggles | `bike-run-sugar` |
| Old Town | THE OLD FLUME (built) | Medium, 1:38 | Burl, a Bigfoot | a dented flume lantern | `bike-run-oldtown` |
| Palm Gardens | MONSOON (built) | Hard, 1:53 | Nalani Brooks | a wind-torn red umbrella | `bike-run-palm` |
| The Bluffs | KNIFE EDGE (built) | Hardest, about 1:10 | Ottoline Crane | a snapped bike chain on a hook | `bike-run-bluffs` |

## SALTLINE (The Flats)

- **The hill:** Sandstone bluffs over the sea. Wide, flowing bends and long tabletops, the whole coast and Sierra Vista below.
- **The big moment:** A jump off the sea cliff back onto the trail, with the ocean under him.
- **How it rides:** Big air and easy landings: the place to learn the tricks.
- **Site:** start (22600, -20400), finish (19000, -11700), x 13580 to 25086, y -20400 to -11550.

## WHITEOUT (Sugar Hill)

- **The hill:** The one snowy peak. Packed snow and blue ice between snowed pines, tight switchbacks down to the meadow by the west tarn.
- **The big moment:** A tunnel through an ice cave, out of its mouth straight into a gap.
- **How it rides:** Snow slides more: turn in early, brake before the ice.
- **Site:** start (54200, -24600), finish (50300, -18300), x 49705 to 55698, y -24600 to -18300.

## THE OLD FLUME (Old Town)

- **The hill:** The timber flume that once fed the Old Seam Mine. Plank chutes, high trestles, old winding gear, down to the shore above Lake Palma.
- **The big moment:** The broken trestle: the middle is gone, and he jumps it.
- **Built 2027-01-01** (`tdrRun` `old-flume`, RUN: THE OLD FLUME): 93,700 units, about 1:38 flat out; Burl's 7,500 is beaten by six varied tricks (7,670) and not by none (4,420).
- **How it rides:** Narrow boards, so the line matters more than speed.
- **Site:** start (59200, -24300), finish (72500, -18000), x 59200 to 72500, y -24301 to -17889.

## MONSOON (Palm Gardens)

- **The hill:** Warm rain in a green ravine. Mud, ferns, rope bridges and big roots, down to the cliffs over the south sea.
- **The big moment:** A leap through a waterfall.
- **How it rides:** Wet mud: long slides, deep berms, puddles that slow him.
- **Site:** start (129500, 78600), finish (118600, 87500), x 116939 to 129632, y 78600 to 87630.

## KNIFE EDGE (The Bluffs)

- **The hill:** A bare rock ridge with a drop on both sides, straight down the spine of the east range to the middle lake. The shortest and the fastest.
- **The big moment:** Three ridge gaps in a row with no flat between them.
- **How it rides:** No banks to catch him: off the edge is a fall.
- **Site:** start (130600, 30600), finish (130300, 46600), x 128500 to 131300, y 30600 to 46600.

## Building them

1. **The kit first** (`bike-runs-kit`): THUNDERHEAD's section is written for its one course. Make it a list of runs (line, features, ground, riding feel, champion, opening, prize), with THUNDERHEAD the first entry and its ride and score unchanged.
2. Then the runs, each its own hill in the world (an `EH_SITES` kind: the real trail, a start tower, a finish with a crowd, riders on it), a track in from the nearest trail, and its 3D run off that same line.
3. Order: SALTLINE, WHITEOUT, THE OLD FLUME, MONSOON, KNIFE EDGE, easiest to hardest. Once the kit is in, they can be built side by side.

- The sites were laid against the game's own trails, hill places, hill streets and edge lands (read from the running game): none touches one. Closest: THE OLD FLUME 1,425 from the High Plateau Traverse, KNIFE EDGE 1,379 from the bike park's box.
- The plateau is level (1,240) and the east range has no height of its own, so each run brings its hill, as the bike park did. Check the ground's edge east of x 132000 and north of y -22000 before laying KNIFE EDGE, WHITEOUT and THE OLD FLUME.
- Times are worked out from THUNDERHEAD's (about 33,000 of trail in 90 s); KNIFE EDGE's is laid larger. Champions' scores are measured once each run rides, never guessed.
- A run stays behind its hood's lock, as the hood's other races do.

## The six out of the city

The owner, 2027-01-02: "Build all the suggested tracks". Each in a place made for it (`tdrRun` with `line: () => tdrLineOf(...)`, no hill in the town), started at the Mirador Bike Park, opening one after another once the six hood runs are won.

| Order | Run | Place | Champion | Prize | Queue |
|---|---|---|---|---|---|
| 1 | CALDERA (built) | Volcano. Lava rivers, black rock and ash, ember light. A jump across the crater | Ignacio Reyes | an obsidian arrowhead on a cord | `bike-away-volcano` |
| 2 | BONEYARD (built) | Dinosaur valley. Down the spine of a giant skeleton, through its ribs and out of its jaws, fossil digs either side | Billie Stroud | a fossil tooth | `bike-away-dinosaur` |
| 3 | CLOUDBREAK (built) | Sky islands. Island to island above the clouds, waterfalls off the edges, windmills and balloons. A long leap between two islands | Amara Finch | a brass altimeter | `bike-away-sky` |
| 4 | MIDNIGHT MANOR (built) | Haunted hill. A crooked mansion at midnight, in through the attic, down the grand stair and out through the cellar | Mortimer Gray, a friendly ghost | a dripping candelabra | `bike-away-haunted` |
| 5 | THE LOST STEPS (built) | Lost temple. Giant stone steps in the desert, sand, torchlit halls. A bridge that falls away behind him | Idris Vale | a golden sun disc | `bike-away-temple` |
| 6 | TOP BUNK (built) | Giant's toy room. Off the top bunk, down book ramps and toy train track, everything huge | Captain Cog, a wind-up tin rider | a giant wind-up key | `bike-away-toyroom` |
