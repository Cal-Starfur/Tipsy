/* A dent in a straight kerb: a street's kerb that runs straight, bites into the block and runs on along the same line
   (a leftover bit of street crossing another, its round end through the far side). node tools/review/kerb_dents.js  -> PASS when the plan
   has no such street left (SP_SPIKE); --list prints the deepest dents in the kerbs for the eye (most are true bends and corners). */
const H = require('./harness.js');
(async () => {
  const o = await H.open(); await o.boot();
  const R = await o.page.evaluate(() => {
    const P = scn().route.grid.plan, out = [];
    for(const K of plKit(P).kerbs){ const n0 = K.pts.length; if(n0 < 8) continue;
      /* the kerb at even steps, with its way along at each */
      const Q = [], st = 20; for(let i = 0; i < n0; i++){ const a = K.pts[i], b = K.pts[(i + 1) % n0], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l/st)); for(let k = 0; k < m; k++) Q.push([a[0] + (b[0] - a[0])*k/m, a[1] + (b[1] - a[1])*k/m, K.nx[i], K.ny[i]]); }
      const n = Q.length, dir = (i, s) => { const a = Q[(i + n) % n], b = Q[(i + s*6 + 6*n) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0])/l, (b[1] - a[1])/l]; };
      for(let i = 0; i < n; i++){ const d0 = dir(i, -1); let hit = null;
        for(let w = 8; w < Math.min(60, n - 14); w++){ const a = Q[i], b = Q[(i + w) % n], c = Math.hypot(b[0] - a[0], b[1] - a[1]); if(c < 120 || c > 640) continue;
          const u = [(b[0] - a[0])/c, (b[1] - a[1])/c], d1 = dir(i + w, 1);
          if(-(d0[0]*u[0] + d0[1]*u[1]) < 0.985 || d1[0]*u[0] + d1[1]*u[1] < 0.985) continue;
          let dp = 0; for(let k = 1; k < w; k++){ const q = Q[(i + k) % n], h = (q[0] - a[0])*-u[1] + (q[1] - a[1])*u[0]; if(Math.abs(h) > Math.abs(dp)) dp = h; }
          const inn = dp*(-u[1]*a[2] + u[0]*a[3]);   // (> 0: toward the block)
          if(inn > 24 && (!hit || inn > hit[2])) hit = [Math.round((a[0] + b[0])/2), Math.round((a[1] + b[1])/2), Math.round(inn), Math.round(c)]; }
        if(hit && !out.some(q => Math.hypot(q[0] - hit[0], q[1] - hit[1]) < 500)) out.push(hit); } }
    const c = { nodes: P.nodes.map(n => Object.assign({}, n)), edges: P.edges.map(e => Object.assign({}, e, { pts: e.pts.map(q => q.slice()) })) }, was = _spSpikes.length;
    spUnspike(c.nodes, c.edges); return { out, left: _spSpikes.slice(was), was }; });
  if(process.argv.includes('--list')) for(const r of R.out.sort((a, b) => b[2] - a[2])) console.log(`   ${r[0]},${r[1]} ${r[2]} deep, ${r[3]} across`);
  for(const q of R.left) console.log(`   left at ${q[0]},${q[1]}`);
  console.log(`${R.was} streets straightened, ${R.left.length} left\n${R.left.length ? "FAIL" : "PASS"}`); await o.close(); process.exit(R.left.length ? 1 : 0);
})();
