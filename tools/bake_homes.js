/* THE PLAN'S HOUSE LOTS, BAKED: lays every block of the plan's houses out in the game (planHomes) and writes the lots into game/index.html
   (PLAN_HOME_BAKE), so the boot reads them instead of working them out. Run it after any change to PLAN_HOMES, the plan's blocks or what stands
   in them, then tools/build_devvit.py. --check: only says whether the baked lots are current (exit 1 if not).
   With them, the kerbs where the plan's streets run together (PLAN_KERB_BAKE, plKerbFace), and the strips of road past
   the kerbs' rounded points (PLAN_GAP_BAKE, plKerbGaps). */
const fs = require('fs'), path = require('path'), H = require('./review/harness.js');
const F = path.resolve(__dirname, '../game/index.html'), check = process.argv.includes('--check');
(async () => {
  const o = await H.open(); await o.boot();
  const r = await o.page.evaluate(check => { const g = scn().route.grid, P = g.plan;
    if(check){ planHomes(g); return { miss: P._homeMiss || 0, n: planHomes(g).recs.filter(q => q.lots).length, kerb: P._kerbMiss || 0 }; }
    const ok = [], off = {}; for(const F of plFaces(P).filter(F => F.length > 2)){ const T = plKerbFace(P, F, true), k = plFaceKey(F); if(T) off[k] = [T[0] && T[0].map(Q => Q.flat()), T[1].map(Q => Q.flat())]; else ok.push(natStrSeed(k)); }
    const lawns = plBlockLawns(P), moved = (L => Object.keys(L).sort().map(k => k + L[k]).join())(lawns) !== (L => Object.keys(L).sort().map(k => k + L[k]).join())(PLAN_KERB_BAKE.lawns || {});
    { const K = plKit(P); plFillsSet(P, K.fills0); plKerbGaps(P, K.kerbs, true); } const gaps = P._gapRuns; PLAN_HOME_BAKE.lots = {}; delete P._homes; const libs = [], lots = {};
    for(const q of planHomes(g).recs) if(q.lots) lots[q.b.key] = [q.sig].concat(q.lots.map(l => { let i = libs.indexOf(l[0]); if(i < 0) i = libs.push(l[0]) - 1; return [i].concat(l.slice(1)); }));
    return { gaps, lawns, moved, ok, off, libs, lots, n: planHomes(g).list.filter(h => !h.host && !h.shop).length }; }, check);
  console.log(o.errs.length ? o.errs : 'no page errors'); await o.close();
  if(check){ console.log(r.kerb ? 'FAIL: ' + r.kerb + ' faces have their kerbs worked out live; run node tools/bake_homes.js' : 'PASS: kerbs baked'); console.log(r.miss ? 'FAIL: ' + r.miss + ' of ' + r.n + ' blocks are laid out live; run node tools/bake_homes.js' : 'PASS: ' + r.n + ' blocks baked'); process.exit(r.miss || r.kerb ? 1 : 0); }
  let s = fs.readFileSync(F, 'utf8'); { const A = '/*PLAN_KERB_BAKE>*/', B = '/*<PLAN_KERB_BAKE*/', i = s.indexOf(A), j = s.indexOf(B); if(i < 0 || j < i) throw new Error('no kerb bake marks');
    s = s.slice(0, i) + A + 'const PLAN_KERB_BAKE = { ok: ' + JSON.stringify(r.ok) + ', off: {\n' + Object.entries(r.off).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + ' }, lawns: ' + JSON.stringify(r.lawns) + ' };' + s.slice(j); if(r.moved) console.log('blocks\' outlines changed: run it once more, for their houses'); console.log('baked ' + Object.keys(r.off).length + ' faces\' kerbs'); }
  { const A = '/*PLAN_GAP_BAKE>*/', B = '/*<PLAN_GAP_BAKE*/', i = s.indexOf(A), j = s.indexOf(B); if(i < 0 || j < i) throw new Error('no gap bake marks'); s = s.slice(0, i) + A + 'const PLAN_GAP_BAKE = ' + JSON.stringify(r.gaps) + ';' + s.slice(j); console.log('baked ' + r.gaps.r.length/3 + ' strips of road past the kerbs'); }
  const A = '/*PLAN_HOME_BAKE>*/', B = '/*<PLAN_HOME_BAKE*/', i = s.indexOf(A), j = s.indexOf(B); if(i < 0 || j < i) throw new Error('no bake marks');
  fs.writeFileSync(F, s.slice(0, i) + A + 'const PLAN_HOME_BAKE = { libs: ' + JSON.stringify(r.libs) + ', lots: {\n' + Object.entries(r.lots).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + ' } };' + s.slice(j));
  console.log('baked ' + r.n + ' houses in ' + Object.keys(r.lots).length + ' blocks'); process.exit(0);
})().catch(e => { console.log(e.message); process.exit(1); });
