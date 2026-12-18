/* BEND CLIP -- a screen clip too long for the bend (bend kit BD9; Sir, 2026-12-18, Ferris Field: "its still not hitting the line",
   then "can we study what was causing all of these issues and make a way to not let it happen in the future").
   A drawClip is a polygon of SCREEN points: its sides are straight on screen. THE BEND curves the world, so a clip side that spans
   a long way in the world cuts a straight chord across a curved edge: what it clips bows out over (or falls short of) the edge
   everything else follows. The park lawns on the plan were clipped to their triangles, sides 1300 long: the lawn ran ~35 over the
   sidewalk mid-side, and the fence, laid along the real (bent) edge, looked off its line however it was moved.
   The game plays as usual (bend on, the default); every quadOn under a drawClip is watched, and a clip whose corners came from W
   (they carry _wx/_wy) with a side longer than BD4's 420 in the world is reported, per call site, with how long and where.
   node tools/review/bend_clip.js [--per 6] [--wait 400] [--area x0,y0,x1,y1 [--step 3000]] [--rev <git ref>]
     default: --per blocks of each kind of the plan's blocks, spread across the city (a couple of minutes)
   Exit 1 on any finding. */
const H = require('./harness.js');
const args = process.argv.slice(2), arg = (k, d) => args.includes(k) ? args[args.indexOf(k) + 1] : d;
const STEP = +arg('--step', 3000), WAIT = +arg('--wait', 400), LIM = 420;
(async () => {
  const h = await H.open({ rev: arg('--rev', null) }); await h.boot();
  const area = arg('--area', null) ? arg('--area').split(',').map(Number) : await h.page.evaluate(() => {
    const L = plBlocks(game.scene.getScene('world').route.grid.plan).list;
    return [Math.min(...L.map(b => b.bb[0])), Math.min(...L.map(b => b.bb[1])), Math.max(...L.map(b => b.bb[2])), Math.max(...L.map(b => b.bb[3]))]; });
  await h.page.evaluate((LIM) => {
    const s = game.scene.getScene('world'), proto = Object.getPrototypeOf(s), R = window.__BC = { found: new Map(), seen: new WeakSet(), on: BEND.on };
    const Q0 = proto.quadOn;
    proto.quadOn = function(g, pts, ...a){
      const C = this.drawClip;
      if(C && BEND.on && !R.seen.has(C)){ R.seen.add(C);
        let m = 0; for(let k = 0; k < C.length; k++){ const p = C[k], q = C[(k + 1) % C.length];
          if(p._wx === undefined || q._wx === undefined) continue; m = Math.max(m, Math.hypot(p._wx - q._wx, p._wy - q._wy)); }
        if(m > LIM){ const site = new Error().stack.split('\n').slice(2).map(l => (l.match(/index\.html:(\d+):/) || [])[1]).filter(Boolean).slice(0, 3).join('<');
          let e = R.found.get(site); if(!e) R.found.set(site, e = { site, n: 0, max: 0, at: [Math.round(C[0]._wx), Math.round(C[0]._wy)] });
          e.n++; e.max = Math.max(e.max, Math.round(m)); } }
      return Q0.call(this, g, pts, ...a); };
  }, LIM);
  /* where to stand: by default one stop per kind of plan block's ground (a park, a shops' yard, a housing block), the first few of
     each across the city -- every outline is laid by the same code, so a handful of each finds a site; --area grids an area instead */
  let stops = [];
  if(arg('--area', null)) for(let y = area[1]; y <= area[3]; y += STEP) for(let x = area[0]; x <= area[2]; x += STEP) stops.push([x, y]);
  else stops = await h.page.evaluate((n) => { const L = plBlocks(game.scene.getScene('world').route.grid.plan).list, by = {};
    for(const b of L){ const k = b.type || 'other'; (by[k] = by[k] || []).push(b); }
    return Object.values(by).flatMap(A => A.filter((b, i) => i % Math.max(1, Math.floor(A.length/n)) === 0).slice(0, n).map(b => [b.cx, b.cy])); }, +arg('--per', 6));
  await h.page.evaluate(() => zoomSet(3));
  for(let i = 0; i < stops.length; i++){
    await h.page.evaluate(([x, y]) => { try { owStandUpAt(game.scene.getScene('world'), x, y, Math.PI); } catch(e){} }, stops[i]);
    await h.page.waitForTimeout(WAIT);
    if(i % 25 === 0) console.log('stop ' + i + '/' + stops.length);
  }
  const out = await h.page.evaluate(() => ({ on: window.__BC.on, found: [...window.__BC.found.values()].sort((a, b) => b.max - a.max) }));
  if(!out.on) console.log('(the bend is off: nothing to find)');
  console.log('\n' + out.found.length + ' sites clip to a screen polygon with a side over ' + LIM + ' in the world (BD9: cut it in the world, then W):');
  for(const f of out.found) console.log('  line ' + f.site + '  x' + f.n + ', a side up to ' + f.max + ' long, first near ' + f.at);
  if(h.errs.length) console.log('page errors', h.errs.slice(0, 3));
  await h.close(); process.exit(out.found.length ? 1 : 0);
})();
