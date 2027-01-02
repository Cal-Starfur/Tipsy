# The fight kit (FK)

Sir, 2027-01-02: "Yes it should go 3d when the fight initiates. And there will be combos and actual mortal combat style fighting and
finishing moves. This will be a theme going forward if it works out."

A fight is a fighting game in the genre, played in 3D on the kart league's canvas. It is never a copy of one game: no names,
characters, art, sounds or move names from an existing game. The Tweakers' brawl (`twkFkSpec`) is the exemplar.

## What the kit owns and what a fight owns

The kit (`FK`, `fkStart`, `fkStop`, `fkFrame`, `fkDraw`, `fkJoints`, `fkDrawFighter`, `fkPersonRig`, `fkRobotRig`,
`fkScreenToWorld`, `fkSpark`, and FK8's `fkComboFeed`, `fkComboDir`, `fkHit`, FK13's `fkCall`) owns the view, the bodies, the combo engine and the fight's
counter and calls. A fight owns its rules, its hits, its foes' minds and its story, and
hands the kit a SPEC:

| spec field | what it is |
|---|---|
| `id` | its name; its arena's meshes are kept under it |
| `into` | `{x, y}`: the way the camera looks, from the street at the backdrop (FK1) |
| `arena(M, S, G)` | lays the still arena once, in the world's own places: `M` lit, `S` see-through, `G` glowing (FK5) |
| `fighters(now)` | this frame's fighters: `[{ key, rig, x, y, z, yaw, pose, mv, ph, hold, hp }]`; the player's is `key: 'me'` |
| `focus(Fs)` | optional: who the camera keeps in the picture (default all) |
| `live(put, mat, now, at)` | optional: what moves in the arena (knocked-about props) and the fight's own effects; `at[key].chest` is where each fighter is |
| `sky`, `amb` | optional: its light |

## Rules

- **FK1 The camera.** Side-on to the backdrop (`spec.into`), over the middle of who is fighting (the player counts twice), pulled back
  as far as their spread needs (`FK_CAM`), eased. Never inside a building: the backdrop is behind the fight, the street in front.
- **FK2 In and out.** The fight's start calls `fkStart(spec)`: the canvas fades in over the street's view and the street stops drawing.
  Its end, won, lost or let go, calls `fkStop()`, and the story carries on in the street's view as before. The street's own scene
  goes on ticking underneath (the fight's rules run there: positions on the ground are the world's own).
- **FK3 The controls.** The movement pad (the races' `KGP_DPAD`, bottom left) and the four round buttons in the street cluster's diamond
  (`KGP_BTN` places, `KGP_ROUND` look), bottom right; the keys J K L I and the arrows. The pad is read through `fkScreenToWorld`: right is
  the camera's right, up is away from it. Touch and keyboard both; the iPad's no-zoom guards stay on.
- **FK4 The health bars** along the top (the player's first, then each foe's), in HTML over the canvas.
- **FK5 The arena is light.** Laid once into three buffers (lit, see-through, glow); only what moves draws each frame: the fighters,
  props that get knocked about (one small mesh per kind, made once), sparks. Plain boxes for the neighbours.
- **FK6 The bodies.** One rig per look, made once: a person's from the hull's own look (`fkPersonRig(look)`: build, skin, shirt, pants,
  hair, shoe), a humanoid's from its parts (`fkRobotRig(gideonParts())`). They are posed by `FIGHT_MOVES` poses (`fightPose`), the same
  poses the street's fighters use: `fkJoints` turns the hull's skeleton into 3D (legs' swing and bend and out, the arms' lift, bend and
  out, the waist, the twist, the crouch, the fall, the roll, the head's tilt). The far limb is the left, the near the right. A new move
  is a new `FIGHT_MOVES` entry, and it works in both views.
- **FK7 Hits read.** A blow that lands shows a burst of stars at the chest of whoever took it (`fkSpark`); blue for the player.
- **FK8 The combo table.** A fighter's moves are a table (`FK_COMBOS_GIDEON` is Gideon's), never code per move. Each row is
  `{ id, name, seq, move, dmg, back, lunge, floor, end }`: `seq` the presses in order (`P` punch, `K` kick, `B` block, `G` grab), each
  with the pad's way before it where the row asks for one (`F` toward the nearest foe, `R` away; `fkComboDir`); `move` the
  `FIGHT_MOVES` id it throws; `back` how far it knocks him; `lunge` how far the fighter steps in with it; `floor` off his feet (down,
  then up again); `end` the chain starts over after it. `fkComboFeed(chain, table, key, way, now)` takes each press: presses chain while
  each comes within `FK_COMBO.gap` of the last blow's end (a block's, of letting go), and the longest row the chain ends with is thrown;
  a row that names the way beats one the same length that does not, and a row with no way takes any (walking in while jabbing is
  still the jab string). Presses during a blow are kept and thrown when it ends.
  Gideon's: P, PP, PPP One-Two Hook, PPPK Rush Down, K, KK Double Boot, FP Dash Punch, FK Charge Kick, RK Step-Back Sweep, BP Counter
  Hook, PPFP Bolt Breaker, PKK Gear Spin.
  **The hit counter** (`fkHit(now, name)`, `#fkHits`): every blow landed within `FK_COMBO.chainMs` of the last adds one; it shows from
  the second hit (or any named move) down the left under the bars, the move's name under the count; a blow taken unblocked breaks it
  (`fkHitsBreak`). The kit's, in both views; `fkHudOff()` at the fight's end.
- **FK9 Tone.** Cartoon and slapstick, the game's friendly voice: no blood, no gore, nothing grisly. Stars, not wounds.
- **FK10 Finishers** (stage c). When a foe is down to the last of his health, a short window for the finisher's input; it plays a
  staged 3D move and he is out. Robot tricks and slapstick: a spin, a magnet toss into the junk, a net. Named by us.
- **FK11 Names.** Every move, combo and finisher is named by us, in the game's plain words.
- **FK12 A test link** goes straight into each fight (the Tweakers': `?twk=fight`); `?fight3d=0` plays it in the street's view.
  It must reach the fight on the built page (`game.html`) as well as `game/index.html`.
- **FK13 Rounds.** A gang comes in rounds, not all at once: the first round one of them (in a fight with a two-man move, such as the
  Tweakers' hug and drill, never one of that pair alone); the rest wait it out stood back at the arena's sides, in sight, watching --
  out of the fight (not hit, grabbed or counted: the Tweakers' `st: 'wait'`, left out of `twkAlive`), their bars dimmed -- and come in
  together when the round is down, after a breath (`waveGap`). Nobody pops in: those waiting are on the ground from the start and walk in.
  Each round is called big over the fight (`fkCall('ROUND 1')`, `'ROUND 2'`, `'FINAL ROUND'` for the last), once the 3D is in. The win is
  every round down.

## A second fight

Write its spec (arena, `into`, fighters from its own state, `live` for its props), call `fkStart` at its bell and `fkStop` at its end,
map its pad through `fkScreenToWorld`, and give its foes looks the rigs can read. Nothing in the kit is the Tweakers'.
