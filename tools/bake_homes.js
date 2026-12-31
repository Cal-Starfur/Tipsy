/* THE PLAN'S HOUSE LOTS, BAKED: lays every block of the plan's houses out in the game (planHomes) and writes the lots into game/index.html
   (PLAN_HOME_BAKE), so the boot reads them instead of working them out. Run it after any change to PLAN_HOMES, the plan's blocks or what stands
   in them, then tools/build_devvit.py. --check: only says whether the baked lots are current (exit 1 if not). */
const fs = require('fs'), path = require('path'), H = require('./review/harness.js');
const F = path.resolve(__dirname, '../game/index.html'), check = process.argv.includes('--check');
(async () => {
  const o = await H.open(); await o.boot();
  const r = await o.page.evaluate(check => { const g = scn().route.grid, P = g.plan;
    if(check){ planHomes(g); return { miss: P._homeMiss || 0, n: planHomes(g).recs.length }; }
    PLAN_HOME_BAKE.lots = {}; delete P._homes; const libs = [], lots = {};
    for(const q of planHomes(g).recs) lots[q.b.key] = [q.sig].concat(q.lots.map(l => { let i = libs.indexOf(l[0]); if(i < 0) i = libs.push(l[0]) - 1; return [i].concat(l.slice(1)); }));
    return { libs, lots, n: planHomes(g).list.filter(h => !h.host).length }; }, check);
  console.log(o.errs.length ? o.errs : 'no page errors'); await o.close();
  if(check){ console.log(r.miss ? 'FAIL: ' + r.miss + ' of ' + r.n + ' blocks are laid out live; run node tools/bake_homes.js' : 'PASS: ' + r.n + ' blocks baked'); process.exit(r.miss ? 1 : 0); }
  const s = fs.readFileSync(F, 'utf8'), A = '/*PLAN_HOME_BAKE>*/', B = '/*<PLAN_HOME_BAKE*/', i = s.indexOf(A), j = s.indexOf(B); if(i < 0 || j < i) throw new Error('no bake marks');
  fs.writeFileSync(F, s.slice(0, i) + A + 'const PLAN_HOME_BAKE = { libs: ' + JSON.stringify(r.libs) + ', lots: {\n' + Object.entries(r.lots).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + ' } };' + s.slice(j));
  console.log('baked ' + r.n + ' houses in ' + Object.keys(r.lots).length + ' blocks'); process.exit(0);
})().catch(e => { console.log(e.message); process.exit(1); });
