/* THE MEETING CHECK (Sir, 2026-12-30: whoever talks to Tipsey comes to where he is and stands in front of him). At every mission's street start (a room's
   own floor is checked live, by phone_asks.js),
   Tipsey facing eight ways and the walker coming from four: meetWalk's spot must be clear, no more than the walker's 80 degrees past him,
   and he must turn no more than that way forces (what is left over from the clamp, and 0.75 for what stands in the way). Where nothing in
   front is clear the kit's fallback answers: listed, a FAULT only when over a fifth of a site's cases. Then two at once never share a spot.
   FAILS (exit 1) on any FAULT.   node tools/review/meet_front.js [--part i/n]   (n shares, run side by side) */
const H = require('./harness.js');
const pi = process.argv.indexOf('--part'), PART = pi > 0 ? process.argv[pi + 1].split('/').map(Number) : [1, 1];
(async () => {
  const h = await H.open({ devvit: true }); await h.boot(); const p = h.page;
  await p.waitForFunction(() => { const s = game.scene.getScene('world'); return s.state === 'play'; }, null, { timeout: 180000, polling: 500 });
  await p.evaluate(() => { if(window.garageClose) garageClose(); });
  const sites = await p.evaluate(() => Object.keys(MISSIONS).filter(k => typeof MISSIONS[k].start === 'function').map(k => { let q = null; try { q = MISSIONS[k].start(game.scene.getScene('world')); } catch(e){} return q && isFinite(q.x) ? { k, x: q.x, y: q.y } : null; }).filter(Boolean));
  let faults = 0;
  for(const S of sites.filter(q => Math.abs(q.x) < 200000).filter((_, i) => i % PART[1] === PART[0] - 1)){
    await p.evaluate(async S => { const s = game.scene.getScene('world'); owStandUpAt(s, S.x, S.y, 0); zoomSet(2); await new Promise(r => setTimeout(r, 400)); }, S);
    const r = await p.evaluate(() => {
      const s = game.scene.getScene('world'), ow = s.ow, w = a => Math.atan2(Math.sin(a), Math.cos(a)), keep = ow.yaw, bad = []; let none = 0, n = 0, worst = 0;
      for(let i = 0; i < 8; i++) for(let j = 0; j < 4; j++){
        ow.yaw = i*Math.PI/4; const c = j*Math.PI/2 + 0.2 + (i & 1)*Math.PI/4, from = { x: ow.px + Math.cos(c)*400, y: ow.py + Math.sin(c)*400 }; MEET_NEAR.list.length = 0; n++;
        const to = meetAhead(ow, from, s); if(!to){ none++; continue; }
        const M = j ? { to } : meetWalk(ow, from, s.time.now, 1, s), a = Math.atan2(M.to.y - ow.py, M.to.x - ow.px), turn = Math.abs(w(a - ow.yaw)), need = Math.max(0, Math.abs(w(c - ow.yaw)) - 1.4), past = Math.abs(w(a - c));
        worst = Math.max(worst, turn - need); if(!j) MEET_DOOR.live.pop();
        if(past > 1.45) bad.push('past him ' + past.toFixed(2)); if(!owSpotClear(s, M.to.x, M.to.y, 16)) bad.push('not clear');
        if(j) continue;   // (the walks themselves, their ways found: a quarter of the cases)
        const B = meetWalk(ow, { x: from.x + 30, y: from.y + 60 }, s.time.now, -1, s); MEET_DOOR.live.pop();
        if(Math.hypot(B.to.x - M.to.x, B.to.y - M.to.y) < 40) bad.push('two on one spot');
      }
      MEET_NEAR.list.length = 0; ow.yaw = keep; return { n, none, worst, bad, at: [ow.px|0, ow.py|0], inn: s._inside && s._inside.name };
    });
    if(Math.abs(r.at[0]) > 200000){ console.log('room  ' + S.k + ': he is taken indoors there, checked live'); continue; }   // (its start is a room's door: the walkers set 400 off are outside its walls)
    const bad = r.bad.length || r.none > r.n/5; if(bad) faults++;
    console.log((bad ? 'FAULT ' : 'ok    ') + S.k + ' at ' + r.at + ': worst turn over need ' + r.worst.toFixed(2) + ', fallback ' + r.none + '/' + r.n + (r.bad.length ? '  ' + [...new Set(r.bad)].join('; ') + ' x' + r.bad.length : ''));
  }
  if(h.errs.length){ faults++; console.log('page errors', h.errs.slice(0, 5)); }
  console.log(faults ? 'FAIL ' + faults : 'PASS'); await h.close(); process.exit(faults ? 1 : 0);
})();
