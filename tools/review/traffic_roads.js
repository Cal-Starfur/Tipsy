/* CARS KEEP TO THE ROAD (Sir, 2027-01-01, cars straight over the grass of the roundabout by Quarterdeck). Every loop the street plan's traffic drives (spTrafficWalks), a point
   every 40: none over a roundabout's island, and every pass through a roundabout the one way round. What lies off the road elsewhere is counted and listed.
   node tools/review/traffic_roads.js [--list] [--rev <git ref>]   Exit 1 on any car over an island or the wrong way round. */
const H = require('./harness.js'), args = process.argv.slice(2);
(async () => { const o = await H.open({ rev: args.includes('--rev') ? args[args.indexOf('--rev') + 1] : null }); await o.boot();
  const r = await o.page.evaluate(() => { const g = scn().route.grid, P = g.plan, W = spTrafficWalks(g), RO = BLOCK*STREETPLAN.ringR, RI = RO - 2*ROAD_HALF, rings = P.nodes.filter(n => n.ring), isl = new Map(), wrong = new Map(), off = new Map(); let pts = 0, miles = 0;
    W.forEach((w, wi) => { for(const s of w.segs){ const L = s.s1 - s.s0; miles += L; for(let u = 0; u < L; u += 40){ pts++; const x = s.start.x + s.ux*u, y = s.start.y + s.uy*u, n = rings.find(n => Math.hypot(x - n.x, y - n.y) < RO);
      if(n){ const d = Math.hypot(x - n.x, y - n.y), k = Math.round(n.x) + ',' + Math.round(n.y); if(d < RI + 20){ const v = isl.get(k) || new Set(); v.add(wi); isl.set(k, v); } else if(d < RO - 60){ const t = ((x - n.x)*s.uy - (y - n.y)*s.ux)/d; if(t > 0.5){ const v = wrong.get(k) || new Set(); v.add(wi); wrong.set(k, v); } } }
      if(!s.ovp && planSurface(P, x, y) !== 'road'){ const k = Math.round(x/600) + ',' + Math.round(y/600), v = off.get(k) || { x: Math.round(x), y: Math.round(y), n: 0, s: planSurface(P, x, y), deep: 0 }; v.n++; v.deep = Math.max(v.deep, Math.round(plRoadDist(P, x, y))); off.set(k, v); } } } });
    return { rings: rings.length, RI, RO, walks: W.length, pts, isl: [...isl].map(([k, v]) => [k, v.size]), wrong: [...wrong].map(([k, v]) => [k, v.size]), off: [...off.values()].sort((a, b) => b.deep - a.deep) }; });
  for(const [k, n] of r.isl) console.log(`  ${k}  ${n} loops drive over its island`); for(const [k, n] of r.wrong) console.log(`  ${k}  ${n} loops go the wrong way round`);
  for(const f of r.off.slice(0, args.includes('--list') ? 1e9 : 12)) console.log(`  ${f.x},${f.y}  off the road (${f.s}), ${f.n} points, ${f.deep} deep`);
  const bad = r.isl.length || r.wrong.length || o.errs.length; if(o.errs.length) console.log('page errors', o.errs.slice(0, 3));
  console.log(`${r.walks} loops, ${r.rings} roundabouts (island ${r.RI}), ${r.isl.length} driven over, ${r.wrong.length} the wrong way, ${r.off.length} spots off the road elsewhere`); console.log(bad ? 'TRAFFIC ROADS: FAIL' : 'TRAFFIC ROADS: PASS');
  await o.close(); process.exit(bad ? 1 : 0); })();
