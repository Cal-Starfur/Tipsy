# Kit: The bend -- a curved city on a straight grid (contract v1, new)

**What this covers:** THE BEND in `game/index.html` (`BEND`, `bendXY`, `bendTable`, `bendRaw`): the city is the straight lattice
underneath (routes, collision, addresses, missions) and is bent only where it is drawn. On by default; `?bend=0` turns it off.

**Evidence:** Sir, 2026-11-25 to 11-28, the bend's stages ("even the road systems have to bend and move with the features of this
map's topography"; "it all follows the same wave ... mix in some distortions"). Each rule is a miss we hit.

| ID | Rule | The miss it comes from |
|---|---|---|
| BD1 | **Every point goes through `W`.** Never project by hand (`(x - camX)*K ...`); a fast path that skips `W` must call it when `BEND.on` (`turfPt`). A map projects through `bendXY` too (`toScreen`, the minimap's `T`, `mapRectFill`). | The lawns stayed square while the sidewalks round them bent (a scooter and slabs ended up on the grass); the maps showed straight streets. |
| BD2 | **The bend is fixed to the world, never to the camera.** `W` bends the point and leaves the camera alone; the camera follows his *bent* place (`camTargetX/Y` + his bend; `botX/Y` on load). | Bent relative to the camera, the ground cache's chunks were painted at different moments with different bends and the ground broke into offset patches. |
| BD3 | **Every cull is padded by the bend's reach** (`BEND.amp*BLOCK*1.5`: `flatSpanOf`, `cullSpan`, `bsRadius`). Anything chosen by its unbent place may be drawn up to that far away. | Blue gaps along the ground cache's chunk edges. |
| BD4 | **A big piece follows the curve.** `quadOn` lays a piece over 420 in small triangles (points carry `_wx/_wy/_wz` from `W`); a long run laid as one quad by hand is laid in lengths (the streets' asphalt in 12). | A block's ground and a street cut straight across the curve. |
| BD5 | **A cached piece is painted about its bent anchor** (`bcPaint`/`bcPaintTile` set the camera at `bendXY(ax, ay)`), so it is bent once, where `bcDraw` places it. | Buildings carried the bend twice and slid off their lots. |
| BD6 | **A street prop moves whole, never shears** (`drawProp` sets `_bendRigid`: every point shifted by its anchor's bend). A building, a lot, a road bends point by point; a lamp, a planter, a car, a person moves as one. | At the layered strength a sheared planter painted its soil over its rim (props_depth). |
| BD7 | **The field never folds and leaves the edges where they were:** its steepest stretch capped at `BEND.slope` (measured when the table is built), 0 at the city's perimeter (the coast, the harbor, the hills meet it unmoved), The Flats at `BEND.flats`. Read from the table (`bendXY`), never the exact field per point (perf). | (from the start: a slope near 1 turns a street back on itself; the exact sines cost 2-3 ms a frame) |
| BD8 | **A landmark that spans several blocks lays itself out from the blocks it really has**, never from a shape measured once. | Gantry Cemetery was drawn for a nine-cell staircase the park no longer had: its railing ran across an intersection and its stones stood in back yards. |
| BD9 | **A clip is cut in the world, never on screen, when it spans the bend.** A `drawClip` is screen points: its sides are straight on screen, and a side long in the world cuts a straight chord across what the bend curves. A piece laid through a big outline (a block's triangles) is cut in the WORLD first (`wClipTri` / `turfClipTri`, `wclip` in `turfFill` and `courtyardFill`) and each piece then goes through `W`. A screen clip is for small things (a doorway, a window). `node tools/review/bend_clip.js` reports any clip with a side over 420 (exit 1). | Ferris Field (2026-12-18): the plan's lawns and shop yards were clipped to their triangles, sides 1300 long; the lawn bowed ~35 over the sidewalk mid-side, and the fence, laid along the real bent edge, looked off its line however its offset was moved (four rounds). |

**Check:** boot with no flag and with `?bend=0` (no page errors, a screenshot of the change both ways); `w37.js --every --gate`,
`props_depth.js`, `stale_seg.js --rooms`, `bend_clip.js` with it on (the default); a perf check with the bend on is the default run
(`PERF_QS=?bend=0` for the straight grid); the Old Town spots `otown` / `otriv` sit where it is strongest.
