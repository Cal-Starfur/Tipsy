# The fight kit (FK)

Sir, 2027-01-02: "Yes it should go 3d when the fight initiates. And there will be combos and actual mortal combat style fighting and
finishing moves. This will be a theme going forward if it works out."

A fight is a fighting game in the genre, played in 3D on the kart league's canvas. It is never a copy of one game: no names,
characters, art, sounds or move names from an existing game. The Tweakers' brawl (`twkFkSpec`) is the exemplar.

## What the kit owns and what a fight owns

The kit (`FK`, `fkStart`, `fkStop`, `fkFrame`, `fkDraw`, `fkJoints`, `fkDrawFighter`, `fkPersonRig`, `fkRobotRig`,
`fkScreenToWorld`, `fkSpark`) owns the view and the bodies. A fight owns its rules, its hits, its foes' minds and its story, and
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
- **FK8 The combo table** (stage b). Each combo is one row, `{ id, name, seq, move, dmg, back }`: `seq` the buttons in order (`P` punch,
  `K` kick, `B` block, `G` grab, `F`/`R` the pad toward or away from the foe), held to a beat between presses; `move` the move it
  ends in. The hit counter shows the chain.
- **FK9 Tone.** Cartoon and slapstick, the game's friendly voice: no blood, no gore, nothing grisly. Stars, not wounds.
- **FK10 Finishers** (stage c). When a foe is down to the last of his health, a short window for the finisher's input; it plays a
  staged 3D move and he is out. Robot tricks and slapstick: a spin, a magnet toss into the junk, a net. Named by us.
- **FK11 Names.** Every move, combo and finisher is named by us, in the game's plain words.
- **FK12 A test link** goes straight into each fight (the Tweakers': `?twk=fight`); `?fight3d=0` plays it in the street's view.

## A second fight

Write its spec (arena, `into`, fighters from its own state, `live` for its props), call `fkStart` at its bell and `fkStop` at its end,
map its pad through `fkScreenToWorld`, and give its foes looks the rigs can read. Nothing in the kit is the Tweakers'.
