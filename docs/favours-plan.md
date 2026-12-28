# Favours: people who know Tipsey call him over (Season 1)

Sir, 2026-12-28: "I like this mechanic of people approaching tipsy" ... "after tipsy is on good terms with these people they see him and
ask him in person" ... "These could also unlock a new skill like curb climb".

## The pattern (Kerb Climb is the exemplar)
- Opens once Tipsey has finished that person's own mission ("on good terms").
- He drives past their place; they come out and call to him ("Hey! Robot!"), walk up and meet him face to face (meetWalk / meetTick).
  If he drives on, they go back in and try again on a later pass, with a cooldown (Kerb Climb's `kcCall` drive-by).
- They say only what is wrong. The idea to help is Tipsey's answer button. Nothing hints at what comes later (CLAUDE.md, Mission talk).
- A short favour, a line or two a bubble. The end is a tpDoneCard naming the skill and what it opened. Each has its own trophy item
  (TR1-TR12), from its story, never a cup.
- Each teaches him one skill that changes how he drives or carries, saved with the mission's record (as `kerbClimbHas`).
  The skill gates real content where it says so.

## The set
| id | Giver (after) | Skill | What the skill does / opens |
|---|---|---|---|
| fv-ollie | Jules, Driftwood Skate Park (after Kerb Climb) | **Ollie** | A jump on demand: hops low things (a kerb, a gap, a fallen bin) and lips onto ramps; skate-park lines and jumps open |
| fv-speed | Dario, Palmline Bikes (after Kerb Climb) | **Speed Boost** | A short burst of speed (a button, with a cool-down); the timed runs become reachable |
| fv-balance | Mele, Sunset Shore Surf School (after Pro-Am) | **Better Balance** | The tip meter is less sensitive: harder bumps and sharper turns before he goes over |
| fv-frozen | Nell, Pelican Fish Market (after Pier Fry) | **Frozen Carry** | Chilled orders: **the fish market and the ice-cream shops give him nothing until he has it** (their rugs stay out; deliveries from them are not offered) |
| fv-lidlock | Gideon, Brew & Bolt (after Minding the Shop) | **Lid Lock** | A tip-over no longer spills the order: the LOST card does not come; the run goes on after the rescue |

## To work out when building
- Ollie: what he can hop and how high (a kerb-height pass, gaps); the button by the action-button rule (the #scootBtn pill), and a
  look that is his own (the body tips back, the wheels leave the ground). See docs/ramp-jump-spec.md for what the ramps already do.
- Speed Boost: the button, the burst's length and cool-down, and that it never breaks the races' "a clean run only just beats him" (RK rules).
- Better Balance: one knob on the tip threshold, measured before and after.
- Frozen Carry: list every chilled shop (fish, ice cream, others) and gate them in one place; pickups held, not failed.
- Lid Lock: the tip-over still happens (owRescue's one toast); only the cargo loss is skipped.
