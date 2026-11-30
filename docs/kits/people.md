# Kit 1: People (contract v2)

**What this covers:** bodies, looks, facing, gait and poses; seated and lying people; knockdowns; crowds; meetings with Tipsey; speech; and how people come and go.

**Evidence:** 187 past corrections. "Ev" is how many of them each rule would have prevented.

**Checkers:** `node tools/world_review.js --kit doors,people` (behaviour); `node tools/review/people_hull.js [--png dir] [--look name]` (the body's own draw order and fit, P21 / P22: every look x 8 facings x 6 poses x 3 detail levels); `node tools/review/people_depth.js [--rev ref] [--png dir] [--list]` (the depth test: every face painted over a nearer one, and every *lid* -- a piece's filled silhouette left showing where its own faces do not cover it). **The gate** (people and the humanoid robot -- plain, and six of Gideon dressed in his wardrobe's hats, packs, aprons and neck pieces): `node tools/review/people_depth.js --gate` after any change to people or to him -- nothing new or grown against `tools/review/people_depth_baseline.json`; `--update` after a fix (2026-11-20: 1873 faults to 1185; what is left is mostly inside one piece -- the hair shell's own faces, a mohawk's root in the skull, the shoe's layered upper and toe).

**Status codes:** **K** means the kit enforces the rule. **C** means every caller has to remember it, which is a flaw in the kit.

## Rules
| ID | Rule | Ev | Status | Check |
|---|---|---|---|---|
| P1 | **Nobody pops.** A person starts or stops being drawn only behind an open door (k ≥ .25), in a car or lift, or past the edge of the view. | 28 | C | ✅ appear/vanish; appear visibility is measured by drawing the frame with and without them |
| P2 | **Nobody fades.** Alpha is always 1, except for x-ray ghosts. No fade, hide or fade-to-black covers a move. | 6 | C | ✅ |
| P3 | **Every move is walked.** No cut to a pad, podium or cell, and no skid after landing. | 7 | C | ✅ teleport |
| P4 | **One person, one look, one home or job.** Nobody is recast. A look changes only off camera. One shop has one staff look. | 5 | C | ✅ recast |
| P5 | **Everyone drawn is in `CITY_PEOPLE`**, and crowd, knocks, doors, bubbles and x-ray all read it. | 2 (+~40 downstream) | C (no readers yet) | ✅ unlisted; ☐ "the registry is read" |
| P6 | **Shared pace:** `PEOPLE_WALK_V` with a role factor allowed, eased only at the start and stop. Joggers run. | 11 | C | ✅ pace |
| P7a | **One body:** every human in every view is `drawPersonHull` on a roster look, faceless. | 13 | C | ☐ drawer check |
| P7b | **The caller passes the heading** and the kit turns it (−π/2 for humans, not for dogs). | 9 | C (60 sites) | ☐ heading vs motion |
| P8 | **Talking to Tipsey:** `meetWalk` + `meetTick`, from their own side, in the front arc, turning the short way round, with nothing between them and the eye, and both faces showing. | 9 | K spot / C call | ☐ meeting check |
| P9 | **Nobody stands in anybody.** Keep body r 15 apart from each other, r 30 from Tipsey, and off every solid. Groups walk offset (in a line with a step), never stacked. | 18 | C | ✅ overlap census (people) |
| P10 | **A path is checked against solids over its whole length**, not just at the spawn point. Route, art and hitbox read one position function. | 8 | C | ☐ |
| P11 | **Motion drives animation.** Legs step from distance walked and wheels turn from distance rolled. Turning and facing run on one clock. | 11 | C (leg phase is a clock) | ☐ stride vs speed |
| P12 | **Poses are continuous.** Heading, pitch and roll never jump (a turn takes at least `MEET.turnMs` per π). Falls are jointed and come from the direction of the impact. | 9 | C | ☐ heading snap |
| P13 | **A pose lasts only for its action.** A handover goes hand to hand. A pusher stays at the handle. | 6 | C | eye |
| P14 | **Seated:** hips on the seat and shins from it. On a far chair they face us; on a near chair their back is to us. **Lying:** near the screen diagonal, with a shadow along the body and the face to the eye. Patients wear a knee-length gown. | 11 | C | pose sheet (eye) |
| P15 | **Places with a job have their cast**, standing where their furniture says. Nobody stands in a doorway, wall or furniture. | 16 | C | ✅ via P9 + census |
| P16 | **Hull art:** near limbs are drawn over far ones, back items before the body when the front faces the eye, nothing under a hat drawn over it, no caps at joints. | 37 | K | pose sheet |
| P17 | **Speech is `npcSay`.** Never through a floor, and never for a hidden speaker. | 3 | C | ☐ |
| P18 | **Anyone listed can be knocked down.** A knocked carrier keeps their passenger. | 4 | C | ✅ via P5 |
| P19 | **Model new people off the people we have** (Sir, 2026-11-20). A new person is a roll of `streetLook` (a `STREET_TYPES` kind, or a new `case` copied from its nearest one: a new job from `barista` / `worker` / `postie`, a new clique from `cliqueDress`) or a `rosterBody` with a uniform -- never a new drawer, a hand-scaled body or paint laid over a person by the caller. Clothes come from the wardrobe the hull already draws (below); a new garment is a new `uniform` field drawn inside `drawPersonHullBody`, built from its nearest relative (a jacket from `vest`, a scarf from `chain`, a hat from `TOURIST_HATS`), so every build, facing, pose and detail level gets it. | -- | K | ☐ drawer check (P7a) |
| P20 | **Variation comes from the roll** (Sir, 2026-11-20). One seed, one look (P4). Vary through the tables: skin `PEOPLE_SKIN`, clothes `PEOPLE_SHIRT` / `PEOPLE_PANTS` / `PEOPLE_SHOE` and the swatches `BRIGHT`, `MUTED`, `KHAKI`, `PASTEL`, `SCRUBS`, `PARTY_SUIT`; hair `HAIR_M` / `HAIR_W` and `ELDER_HAIR`; build `PEOPLE_BUILD` / `PEOPLE_HEAVY` (a fifth of adults) / `MALL_TEEN` / a child's (`partyLook`), each in his and her; a garment's own options (`tank`, `shorts`, `dress` and `long`, a cap's `hard` / `back`). To add variety, add an entry to a table or a new option with **its own roll** (`mulberry32((seed ^ salt) >>> 0)`, as the tourists' hats), so no look already in the game changes. A kind keeps what makes it that kind (a postie's blue, a lifeguard's red); everything else varies. Shared uniform tables are never written: copy (`withAid`). Size only by build (`PERSON_H` 124), never a scale at the caller. | -- | K | eye: `people_hull.js --png` |
| P21 | **The body's draw order** (W37 for people, Sir, 2026-11-20). Inside a person nothing is depth-sorted: back to front. The legs (far leg, then near), what hangs down the back, **the far arm, whole, before the torso** -- the torso covers it; worn pieces (vest, chain, apron) over the torso and under the arms; then the near arm, the head and hat last. A far arm lifted toward the eye is drawn in two: its sleeve and shoulder before the torso, the forearm and hand after (`arm(side, carry, 'back' / 'front')`). Along a limb, back to front too: an arm pointed away from the eye has its far end (the hand, the sleeve's hem) drawn first, pointed toward the eye last -- a sleeve's end drawn over the arm it is turned away from shows as a lid. Only the faces the eye sees. Nothing far paints over the torso or the near arm. A short sleeve ends half way down the upper arm; the elbow is bare skin on skin (2026-11-20). **Wrapping pieces are rings** (Sir, 2026-11-20): anything round another piece -- a band, a hem, a cuff, a collar, a brim -- is drawn as a ring (`ring: true` / `fill: false`, only its faces toward the eye), never a filled solid: a filled one's silhouette lays a flat disc (a lid) over what it wraps. A piece that wraps round another (a cap's bill round its crown) is split by depth -- its part behind first, the crown, its part in front. | -- | K | ✅ `people_hull.js` *over* |
| P22 | **The body's fit** (alignment, Sir, 2026-11-20). Parts meet face to face and follow each other: the shoulder cap along the upper arm (not a box on the corner), the sleeve starting under the cap, the hand at the sleeve's end, a hat seated on the head, a worn piece following the torso's taper. The shirt is shaded as one cloth -- front, turn, side (`tri` tones) -- not in stripes. No scrap of a part showing past another (a shoulder's corner, a sleeve's edge, a few pixels). | -- | K | ✅ `people_hull.js` *shard* |

## Approved values (from fixes Sir accepted)
- **Pace:** 0.065 (`PEOPLE_WALK_V`). The accepted band is 0.06–0.075: shoppers 0.075, the mall crowd 0.07, hospital walkers 0.06. 0.16 was rejected as "sprinted".
- **Meeting:** `MEET` gap 85, cheat 0.55, turn 450 ms. The meeting spot is on their side, never behind Tipsey or in front of him.
- **Spacing:** body radius 15 + 7 padding (`CROWD.bodyR`). Tipsey's `botR` is 30.
- **Stride:** about 68 units per cycle (the 0.006 clock at 0.065).
- **Height:** `PERSON_H` 124.
- **Exemplars:** the mall crowd, which comes and goes past the screen edge (`mallPaveFar`); street residents, who come out of their own door (`householdOf` + `houseDoorsOpen`); hospital walkers, who face their walk.

## The wardrobe (what the hull already draws; build from these)
- **Body:** `build` (legH, torsoH, torsoW, torsoD, hipW, headR, legW ...), `skin`, `hair` (colour and style).
- **Clothes:** `shirt` (`tank`), `pants` (`shorts`), `dress` (`long`), `shoe` (`sneaker`, `dress`, `heel`, `flat`, `boot`, `sandal`, `platform`).
- **Worn (`uniform`):** `vest` (a vest, jacket front, apron, slicker), `cap` (`hard` a helmet, `back` worn backwards, `badge`), `hat` (`TOURIST_HATS`), `beanie`, `hood`, `glasses`, `chain`, `band`, `aid` (wheelchair, cane, white cane, crutches, walker, mobility scooter, prosthetic).
- **Pose (`pose`):** `sit`, `lift` / `bend` (the arms), `hold`, `armOut`, `pitch` / `roll` (falls), `veil`, `noLegs`.
- **Nearest relatives:** a new job -> `barista`, `worker`, `postie`, `fisher`, `sailor`; a new clique -> `cliqueDress`; a figure in a role -> `rosterBody` + its uniform (`staffLook`); a customer -> `custLook`; a rider -> `vehRiderLook`; a child -> `partyLook(seed, 'kid')`.

## Known kit flaws (fix in the kit, not per caller)
1. **The registry has no readers.** Doors, crowd, knocks and bubbles each keep private lists.
2. **Each group has its own lifecycle.**
   - `hospCastCompile` still has `fade`/`hide` steps.
   - Seven `fade:'in'` steps remain.
   - `MALL_JAIL` fades.
   - There are fades to black at pocket entry, the heart-run ending and the holding cell.
   - Fix: one `spawnVia(door|car|lift|offscreen) → walk → leaveVia` with no fade verb at all.
3. **Leg phase comes from the clock**, so any speed other than 0.065 marches on the spot or slides. Fix: phase = distance ÷ stride.
4. **`meetWalk`, `MALL_JAIL` and `HOSP_JAIL` walk at 0.16.**
5. **`hospWalkAt` snaps the heading on arrival.**
6. **The −π/2 is written at each caller** (27 of 60 call sites leave it out). Fix: `drawPerson(heading, look, state)`.
7. **No separation off the street.** Only route and city walkers step round each other.
8. **Shoulder scraps (`people_hull.js` *shard*):** the vests' (business, worker -- the vest reached out over the far arm) fixed 2026-11-20. What it still lists (11 at view 1) are glimpses of the far arm behind the body -- a sliver of an arm swinging back, the far shoulder past the neck as they reach forward -- the right shapes; a review list, not a gate. The far arm no longer paints over the body anywhere (*over*: none).

**The fighters' moves (FIGHT_MOVES, fightPose; Sir, 2026-11-29)**: the person hull is its own skeleton -- its pose takes the joints (lift / bend / armOut per arm, legs [hip swing, knee bend] per leg, waist, twist, drop, pitch / pitchLift, headTilt, hover). A move is a few keyframes of those, blended through its `ms`, its blow landing at `hit`: guard, punch, hook, kick, block, hit, knockdown, down, getup, tackle, grab, hug, held, draw, stow, drill, elbow, win. The `elbow` (Sir, 2026-11-30) is the way out of the hug: from 'held', the shoulders wound forward then turned hard back, the punching arm's elbow driven back and up, its forearm folded (the Tweakers' brawl: Punch while held). `fightPose(id, u)` gives the pose; the people (drawPersonHull's pose) and the humanoid (drawBot's `data.pose`) take it. `pose.twist` turns the shoulders against the hips about the spine (new for the punch). Both sides fight with the same punches and kicks; the Tweakers add grab and drill. A move may hold something (`hold`: FIGHT_HOLD, drawn by the hull's pose.hold in the near hand): the drill move a cordless drill -- pistol grip, battery, yellow body, chuck, a turning bit -- the bit's end painted first when it points away from the eye. JOINTS (Sir, 2026-11-29: "our joints ... are way to big"): a knee and an elbow are a ball (`ball`, gaitKit) laid under both segments, which meet at it (shin and thigh a hair past the knee, capped there) -- round at the bend's outside from any view; a robot's in its joint colour (not under a coat or a cape). No hinge block across the bend. The drill is worn: `fightPose(id, u, gear)` with gear 'drill' puts it on his belt (pose.hip, FIGHT_HIP: drawn after the torso, under the near arm, grip out front, bit down) whenever it is not in his hand; 'draw' takes it off the hip partway through (holdFrom), 'stow' puts it back (holdTo). The grab is a bear hug (`hug` on the grabber, `held` on the one held): queue it with `fightQueueHug` -- his body at his place, his far arm with his body in its own order (round the far side, behind), his near arm just in front of the held one (along his near flank, over him from every side). Sparks: the drill move gives `pose.sparks` (its tip filled in as the drill is drawn); queue `fightSparks(g, pose.sparks.tip, now)` after both fighters.

