/* THE PLAN'S HOUSES ON THEIR LOTS (Sir, 2027-01-01: "focus on all the houses we built and see what if any strange things need to be fixed. I'm thinking
   alignments because of the shapes"): every plan house and garage, its real walls (h.quad), measured for
     over    two of them (or a shop) standing in each other
     paved   a corner on a street or its walk
     inside  something else solid (a civic site's piece, a tree, a race's) standing in a fitted house
     order   one drawn over another that stands in front of it
     door    a front door he cannot come up to (no clear ground before it)
     bare    a house block with no house on it (only listed: PLAN_HOMES.fit.keep's are meant)
   node tools/review/house_lots.js [--list]. Exit 1 on any of the first five. */
const H = require('./harness.js'), all = process.argv.includes('--list');
(async () => {
  const o = await H.open(); await o.boot();
  const r = await o.page.evaluate(() => {
    const s = scn(), g = s.route.grid, P = g.plan, HS = planHomes(g), out = { over: [], paved: [], inside: [], order: [], door: [], bare: [] }, tag = h => (h.host ? 'garage of ' : '') + (h.shop ? h.shop.name : h.lib) + ' ' + Math.round(h.cx) + ',' + Math.round(h.cy) + ' (' + h.hood + ')' + (h.fit ? ' fitted' : '');
    for(const q of HS.recs) if(q.dress) q.dress();
    const pen = (A, B) => { let m = 1e9; for(const Q of [A, B]) for(let i = 0; i < Q.length; i++){ const p = Q[i], q = Q[(i + 1) % Q.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (q[1] - p[1])/l, ny = (p[0] - q[0])/l; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for(const v of A){ const t = v[0]*nx + v[1]*ny; a0 = Math.min(a0, t); a1 = Math.max(a1, t); } for(const v of B){ const t = v[0]*nx + v[1]*ny; b0 = Math.min(b0, t); b1 = Math.max(b1, t); } m = Math.min(m, Math.min(a1, b1) - Math.max(a0, b0)); } return m; };
    const L = HS.list.filter(h => h.quad), C = new Map(); for(const h of L){ const k = Math.floor(h.cx/1500) + ',' + Math.floor(h.cy/1500); if(!C.has(k)) C.set(k, []); C.get(k).push(h); }
    L.forEach((h, i) => h._i = i);
    for(const h of L){ const ci = Math.floor(h.cx/1500), cj = Math.floor(h.cy/1500); for(let i = -1; i <= 1; i++) for(let j = -1; j <= 1; j++) for(const k of C.get((ci + i) + ',' + (cj + j)) || []) if(k._i > h._i && !(h.shop && k.shop)){ const m = pen(h.quad, k.quad); if(m > 8) out.over.push(tag(h) + ' / ' + tag(k) + ' by ' + Math.round(m)); } }
    const W = s.ow.world, keep = planHomeSolidAt; let fits = 0;
    for(const h of L){ if(h.shop) continue; for(const q of h.quad){ const x = q[0] + (h.cx - q[0])*0.03, y = q[1] + (h.cy - q[1])*0.03; if(planSurface(P, x, y) && !h.blk.strand){ out.paved.push(tag(h)); break; } } }
    for(const q of HS.recs) for(const h of q.homes) for(const k of h.front || []) if(k.lib && h.key0 > k.key0) out.order.push(tag(h) + ' over ' + tag(k));
    try { planHomeSolidAt = () => null; for(const h of L){ if(!h.fit) continue; fits++; let hit = 0; for(let i = 1; i < 6; i++) for(let j = 1; j < 6; j++){ const u = i/6, v = j/6, Q = h.quad, x = (Q[0][0]*(1 - u) + Q[1][0]*u)*(1 - v) + (Q[3][0]*(1 - u) + Q[2][0]*u)*v, y = (Q[0][1]*(1 - u) + Q[1][1]*u)*(1 - v) + (Q[3][1]*(1 - u) + Q[2][1]*u)*v; if(W.solidAt(x, y, 10)) hit++; } if(hit) out.inside.push(tag(h) + ' ' + hit + '/25'); } } finally { planHomeSolidAt = keep; }
    for(const h of L){ if(h.host || h.shop || !h.u.house || h.hood === 'Edge Homes') continue; let a; try { a = houseDoorOf(h.e, { shop: h.u.shop, w: h.u.w }).al*h.sc/(LIB.get(h.lib).sc || 1); } catch(e){ continue; } let ok = false; for(const c of [30, 50, 70, 100]) for(const d of [-24, 0, 24]) if(!W.solidAt(h.ux + h.e.dv.x*(a + d) + h.e.rv.x*c, h.uy + h.e.dv.y*(a + d) + h.e.rv.y*c, 22)) ok = true; if(!ok) out.door.push(tag(h)); }
    for(const q of HS.recs) if(q.lots && !q.homes.length) out.bare.push(q.b.key + ' (' + q.hood + ')' + (PLAN_HOMES.fit.keep.includes(q.b.key) ? ' kept' : ''));
    return { out, n: L.filter(h => !h.host && !h.shop).length, fits }; });
  await o.close(); let bad = o.errs.length; if(bad) console.log(o.errs);
  console.log(r.n + ' houses, ' + r.fits + ' of them fitted to their lots'); for(const k in r.out){ const L = r.out[k]; if(k !== 'bare') bad += L.length; console.log(k.padEnd(7) + L.length); for(const t of L.slice(0, all ? 1e9 : 6)) console.log('   ' + t); }
  console.log(bad ? 'FAIL' : 'PASS'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log(e.message); process.exit(1); });
