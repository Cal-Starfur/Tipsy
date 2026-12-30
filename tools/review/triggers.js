/* THE TRIGGER CHECK (Sir, 2026-12-30: "after beating the race the mission trigger is still there we need to make a rule this keeps a happening").
   A mission's start trigger (its bay, mat, beacon or floating icon) is gone the moment the mission is done. FAILS (exit 1) when any bay shows:
     1. a done mission's own icon, each mission tried done alone, by day and by night;
     2. any trigger at all with every mission, race and challenge done.
   Every bay the game has is asked: SEASON_HOOKS.bays and each global ...BayNow(scene), so a new mission's is covered without listing it here.

   node tools/review/triggers.js */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
(async () => {
  const src = fs.readFileSync(path.join(H.ROOT, 'game/index.html'), 'utf8');
  const names = [...new Set([...src.matchAll(/^function (\w+BayNow)\(/gm)].map(m => m[1]))];
  const h = await H.open(); await h.boot(); const p = h.page;
  await p.waitForFunction(() => document.body.classList.contains('tpGarage'), null, { timeout: 8000 }).catch(() => {});
  await p.evaluate(() => { if(document.body.classList.contains('tpGarage')) garageClose(); }); await p.waitForTimeout(1500);
  const r = await p.evaluate(names => {
    const s = scn(), keep = tpProfile.missionsCompleted, bad = [], fns = names.map(n => [n, (0, eval)(n)]).concat(SEASON_HOOKS.bays.map((f, i) => [f.name || 'SEASON_HOOKS.bays[' + i + ']', f]));
    s.state = 'play';
    const bays = () => { const out = []; for(const [n, f] of fns){ let B = null; try { B = f(s); } catch(e){ bad.push(n + ' threw: ' + e.message); } for(const b of [].concat(B || [])) if(b && b.icon && !b.noBeacon) out.push([n, String(b.icon)]); } return out; };
    const ids = [...new Set([...Object.keys(MISSIONS), ...TP_SIDE_MISSIONS.map(q => q.id), ...Object.keys(RK_RACES)])];
    const own = id => { const it = (KEEPSAKES[id] || {}).item || AWARDS[id], c = it && KEY_ITEMS.find(q => q.id === it); return c && c.icon; };
    let open = 0;
    try { for(const hour of [12, 22]){ NIGHT_CLOCK.time = hour;
      tpProfile.missionsCompleted = new Set(); open += bays().length;
      for(const id of ids){ const ic = own(id); if(!ic) continue; tpProfile.missionsCompleted = new Set([id]); for(const [n, i] of bays()) if(i === ic || i.endsWith(':' + ic)) bad.push(id + ' is done and its trigger still shows (' + n + ', at ' + hour + ':00)'); }
      tpProfile.missionsCompleted = new Set(ids); for(const [n, i] of bays()) bad.push('all done, and ' + n + ' still shows a trigger (' + i + ', at ' + hour + ':00)'); } }
    finally { tpProfile.missionsCompleted = keep; NIGHT_CLOCK.time = null; }
    return { bad: [...new Set(bad)], n: ids.length, f: fns.length, open, mode: s.mode };
  }, names);
  await h.close();
  console.log(r.n + ' missions, ' + r.f + ' bays asked, ' + r.open + ' showing with nothing done');
  for(const b of r.bad) console.log('  ' + b);
  if(!r.open){ console.log('TRIGGERS: nothing showed even with nothing done, so nothing was tested'); process.exit(1); }
  console.log('TRIGGERS: ' + (r.bad.length ? 'FAIL' : 'PASS')); process.exit(r.bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
