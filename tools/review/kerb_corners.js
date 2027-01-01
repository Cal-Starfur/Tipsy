/* NO SHARP KERB CORNERS (Sir, 2027-01-01, the point of Quarterdeck's block at the roundabout: "This steet edge is funky what going on can we find more like
   it and fix them"). Every kerb line of the street plan, as laid (plKit): a corner turning more than .7 rad at one point, out or in, is a fault -- its stone
   comes to a point and its gutter breaks there. plKerbNose rounds them. And a
   strip of paving lying out in the road with no kerb round it (plKerbGaps paves them).
   node tools/review/kerb_corners.js [--list] [--rev <git ref>]   Exit 1 on any. */
const H = require('./harness.js'), args = process.argv.slice(2);
(async () => { const o = await H.open({ rev: args.includes('--rev') ? args[args.indexOf('--rev') + 1] : null }); await o.boot();
  const r = await o.page.evaluate(() => { const P = scn().route.grid.plan, KT = plKit(P), out = [];
    for(const K of KT.kerbs){ const p = K.pts, n = p.length, sg = Math.sign(plAreaOf(p)) || 1;
      for(let i = 0; i < n; i++){ if(!K.mine[i]) continue; const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], ux = b[0] - a[0], uy = b[1] - a[1], vx = c[0] - b[0], vy = c[1] - b[1], t = Math.atan2(ux*vy - uy*vx, ux*vx + uy*vy)*sg;
        if(Math.abs(t) > 0.7) out.push({ x: Math.round(b[0]), y: Math.round(b[1]), t: +t.toFixed(2), traced: !!K.traced, la: Math.round(Math.hypot(ux, uy)), lc: Math.round(Math.hypot(vx, vy)), len: Math.round(K.len) }); } }
    /* bare paving out in the road: the whole plan, a point every 32; on no road, and no kerb round it or within its stone and gutter (44) */
    const idx = new Map(), fl = v => Math.floor(v/2048), key = (i, j) => i*65536 + j, gaps = []; for(const K of KT.kerbs){ if(plAreaOf(K.pts) < 0) continue; const b = K.bb; for(let i = fl(b[0]); i <= fl(b[2]); i++) for(let j = fl(b[1]); j <= fl(b[3]); j++){ const k = key(i, j); if(!idx.has(k)) idx.set(k, []); idx.get(k).push(K); } }
    const inK = (x, y) => (idx.get(key(fl(x), fl(y))) || []).some(K => x >= K.bb[0] && x <= K.bb[2] && y >= K.bb[1] && y <= K.bb[3] && indIn(K.pts, x, y));
    const bare = new Map(), at = (i, j) => i*65536 + j, free = (i, j) => { const k = at(i, j); let v = bare.get(k); if(v !== undefined) return v; const x = i*32, y = j*32; v = plRoadDist(P, x, y) > 6 && !inK(x, y) && !plFillAt(P, x, y) && spInPlan(x/BLOCK, y/BLOCK) && !fairIn(P, x, y) && !(RIVER_CURVED && rcCourseDist(x, y) < 1100); for(let a = 0; a < 8 && v; a++) v = !inK(x + Math.cos(a*0.7854)*44, y + Math.sin(a*0.7854)*44); bare.set(k, v); return v; };
    const seen = new Set(); for(const k of idx.keys()){ const i0 = Math.floor(k/65536)*64, j0 = (k % 65536)*64; for(let i = i0; i < i0 + 64; i++) for(let j = j0; j < j0 + 64; j++){ if(seen.has(at(i, j)) || !free(i, j)) continue; const Q = [[i, j]]; seen.add(at(i, j)); let c = 0, deep = 0, sx = 0, sy = 0;
      while(Q.length && c < 1500){ const [a, b] = Q.pop(); c++; sx += a; sy += b; deep = Math.max(deep, plRoadDist(P, a*32, b*32)); for(const q of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if(!seen.has(at(...q)) && free(...q)){ seen.add(at(...q)); Q.push(q); } }
      if(c >= 1500){ for(const q of Q) seen.add(at(...q)); } else if(c > 2 && deep < 200) gaps.push([Math.round(sx/c*32), Math.round(sy/c*32), c]); } }   // (wide ground with no kerb is a river's bank or a works' yard, not a strip left out in the road)
    return { n: KT.kerbs.length, out, gaps }; });
  const q = r.out.sort((a, b) => Math.abs(b.t) - Math.abs(a.t)); for(const f of args.includes('--list') ? q : q.slice(0, 20)) console.log(`  ${f.x},${f.y}  turns ${f.t} rad ${f.t < 0 ? 'in' : 'out'}  between ${f.la} and ${f.lc} long, loop ${f.len}${f.traced ? ', traced' : ''}`);
  for(const g of r.gaps.sort((a, b) => b[2] - a[2]).slice(0, args.includes('--list') ? 1e9 : 20)) console.log(`  ${g[0]},${g[1]}  bare paving in the road, ${g[2]} points`);
  if(o.errs.length) console.log('page errors', o.errs.slice(0, 3)); console.log(`${r.n} kerb lines, ${q.length} sharp corners, ${r.gaps.length} spots of bare paving in the road`); console.log(q.length || r.gaps.length || o.errs.length ? 'KERB CORNERS: FAIL' : 'KERB CORNERS: PASS');
  await o.close(); process.exit(q.length || r.gaps.length || o.errs.length ? 1 : 0); })();
