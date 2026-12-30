/* THE WALK-UP CHECK (Sir, 2026-12-28: "when the people walk up they shouldn't go past tipsey and make him turn"; 2026-12-30: "switch all the other
   missions to the walk up rule"). Tipsey is stood on every mission's bay (SEASON_HOOKS.bays and each ...BayNow), facing eight ways, and someone walks
   up to him from eight more (meetWalk, the way every mission has them come). FAILS (exit 1) when, with a clear place ahead of him:
     1. they stop more than 80 degrees round from the way they came (past him), or
     2. he is made to turn though he faces the way they come from and is not square to the camera;
   or when two who come together stop on the same spot.

   node tools/review/walkups.js */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
(async () => {
  const src = fs.readFileSync(path.join(H.ROOT, 'game/index.html'), 'utf8');
  const names = [...new Set([...src.matchAll(/^function (\w+BayNow)\(/gm)].map(m => m[1]))];
  const h = await H.open(); await h.boot(); const p = h.page;
  await p.waitForFunction(() => document.body.classList.contains('tpGarage'), null, { timeout: 8000 }).catch(() => {});
  await p.evaluate(() => { if(document.body.classList.contains('tpGarage')) garageClose(); }); await p.waitForTimeout(1500);
  const r = await p.evaluate(names => {
    const s = scn(), ow = s.ow, keep = tpProfile.missionsCompleted, bad = [], at = new Map(), D = 180/Math.PI, W = a => Math.atan2(Math.sin(a), Math.cos(a));
    const fns = names.map(n => (0, eval)(n)).concat(SEASON_HOOKS.bays); s.state = 'play';
    try { for(const hour of [12, 22]){ NIGHT_CLOCK.time = hour; for(const done of [[], Object.keys(MISSIONS)]) { tpProfile.missionsCompleted = new Set(done);
      for(const f of fns){ let B = null; try { B = f(s); } catch(e){} for(const b of [].concat(B || [])) if(b && b.x != null && !b.pocket) at.set(Math.round(b.x) + ',' + Math.round(b.y), b); } } } }
    finally { tpProfile.missionsCompleted = keep; NIGHT_CLOCK.time = null; }
    const k0 = [ow.px, ow.py, ow.yaw]; let n = 0, still = 0, room = 0;
    for(const [key, b] of at){ ow.px = b.x; ow.py = b.y;
      for(let i = 0; i < 8; i++) for(let j = 0; j < 8; j++){ ow.yaw = W(i*Math.PI/4); const c = j*Math.PI/4 + 0.3, from = { x: b.x + Math.cos(c)*420, y: b.y + Math.sin(c)*420 };
        MEET_NEAR.list.length = 0; const q = meetAhead(ow, from, s); n++; if(!q) continue; room++;
        MEET_NEAR.list.length = 0; const M = meetWalk(ow, from, s.time.now, 1, s), a = Math.atan2(M.to.y - ow.py, M.to.x - ow.px), past = Math.abs(W(a - c))*D, turn = Math.abs(W(a - ow.yaw))*D;
        if(past > 82) bad.push(key + ': stops ' + Math.round(past) + ' degrees past him'); if(turn < 6) still++;
        else if(Math.abs(W(ow.yaw - c)) < 1.35 && Math.abs(W(ow.yaw - Math.PI/4)) > 0.6){ const x = b.x + Math.cos(ow.yaw)*MEET.gap, y = b.y + Math.sin(ow.yaw)*MEET.gap; if(owSpotClear(s, x, y, 30) && owSpotClear(s, (x + b.x)/2, (y + b.y)/2, 12) && ow.world.surfaceAt(x, y) !== 'road' && !meetCoverAt(s, x, y, 0) && !meetHiddenBy(s, { x, y }, meetAvoidNear(s, ow))) bad.push(key + ': turned ' + Math.round(turn) + ' degrees with the way ahead clear'); }
        const M2 = meetWalk(ow, { x: from.x + 40, y: from.y + 40 }, s.time.now, -1, s); if(Math.hypot(M2.to.x - M.to.x, M2.to.y - M.to.y) < 55) bad.push(key + ': two stop on one spot'); } }
    [ow.px, ow.py, ow.yaw] = k0; MEET_NEAR.list.length = 0; MEET_DOOR.live.length = 0;
    const c = {}; for(const b of bad) c[b] = (c[b] || 0) + 1; return { bad: Object.entries(c), n, room, still, bays: at.size };
  }, names);
  await h.close();
  console.log(r.bays + ' bays, ' + r.n + ' walk-ups: ' + r.room + ' with room ahead of him, ' + r.still + ' where he does not turn at all');
  for(const [b, k] of r.bad.slice(0, 40)) console.log('  ' + b + ' (' + k + ')');
  if(!r.room){ console.log('WALK-UPS: nothing was tested'); process.exit(1); }
  console.log('WALK-UPS: ' + (r.bad.length || h.errs.length ? 'FAIL' : 'PASS')); process.exit(r.bad.length || h.errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
