/* SHELF HEIGHTS -- nothing in a room stands taller than its walls (Sir, build_queue "shelf-heights": "check that none taller than its
   room's walls pokes past them"). Boots the game headless and draws every piece of every walk-in room through the library (LIB.collect,
   LIB.drawItem), as tools/review/w37.js does, recording each piece's points. The room's wall top is the highest point its far walls reach
   (the pieces whose solids are 'wall'; the room's H when it has none); any other piece that reaches higher is listed, with how far it
   stands over the wall and where (a, b in the room's frame), and the line in game/index.html that drew it.
   node tools/review/shelf_heights.js [room name filter] [--all]     exits 1 on any finding
     --all   every piece over the walls, also those in the room's open middle (a chandelier hung under a vault, a tree in an atrium) --
             by default only what stands within 120 of a far wall, where it pokes past the wall's top */
const H = require('./harness.js');
(async () => {
  const args = process.argv.slice(2), want = args.find(a => !a.startsWith('--')) || '', ALL = args.includes('--all');
  const h = await H.open({ instr: true }); await h.boot();
  const out = await h.page.evaluate(([want, ALL]) => {
    const sc = game.scene.getScene('world'), g = sc.add.graphics(), G = (a, b, z) => ({ x: a - b, y: (a + b)/2 - z });
    let cur = null, depth = 0;
    window.__RVP3 = (a, b, z) => { if(cur && depth > 0){ cur.pts.push([a, b, z]); if(!cur.line){ const ln = (new Error().stack.split('\n').slice(3, 20).map(l => (l.match(/index\.html:(\d+):/) || [])[1]).filter(Boolean)); cur.line = ln.join('<'); } } };
    window.__RVK = (n, a, ph) => { if(ph === 0) depth++; else depth--; };   // (only what a library primitive draws: runPiece's clips and the kit's measuring are not drawing)
    const found = [], rooms = [...new Set(POCKETS.filter(p => p.walkin || LIB.get(p.name)).map(p => p.name))].filter(n => LIB.get(n) && n.includes(want));
    const summary = [];
    for(const name of rooms){
      const pk = POCKETS.find(p => p.name === name); try { if(pk && pk.view) pk.view(); } catch(e){}
      let items = []; try { items = LIB.collect(name, G, 1) || []; } catch(e){ found.push({ room: name, kind: 'error', what: String(e).slice(0, 80) }); continue; }
      items = items.filter(it => typeof it.draw === 'function' && !it.ghost && !it.overRoof);   // (every piece, shown or not -- a floor of the tower's shown only when he is on it; a piece marked overRoof stands up through the roof by design: Brew & Bolt's hatch and its ladder)
      const recs = items.map(it => { cur = { pts: [], line: null }; try { LIB.drawItem(name, g, G, 1, it); } catch(e){} const r = cur; cur = null;
        if(it.zfit){ const [t0, t1] = it.zfit; r.pts = r.pts.map(([a, b, z]) => [a, b, z <= t0 ? z*t1/t0 : z + (t1 - t0)]); }   // (COUNTER_FIT's zFit: the recorded points are before it)
        let z1 = -1e9, a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for(const [a, b, z] of r.pts){ z1 = Math.max(z1, z); a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
        const wall = (it.solids || []).some(s => s && s.name === 'wall');
        return { it, wall, z1, a0, a1, b0, b1, line: r.line, n: r.pts.length }; }).filter(r => r.n);
      const walls = recs.filter(r => r.wall), farWalls = walls.filter(r => r.z1 > (pk.lowH || 66) + 20);
      const wallTop = farWalls.length ? Math.min(...farWalls.map(r => r.z1)) : (pk && pk.h) || 300;
      const W = pk ? pk.w : 1e9, D = pk ? pk.d : 1e9;
      summary.push({ room: name, wallTop: Math.round(wallTop), walls: farWalls.length });
      const seen = new Set();
      for(const r of recs){ if(r.wall || r.z1 <= wallTop + 0.5) continue;
        /* (the wall it stands against: the far-wall pieces beside it -- the north wall's over its a, the west wall's over its b -- their
           own top there, not the room's lowest: a house's walls step up and down) */
        const byN = r.b0 < 120 ? farWalls.filter(w => w.b1 <= r.b0 + 40 && w.a1 > r.a0 && w.a0 < r.a1) : [];
        const byW = r.a0 < 120 ? farWalls.filter(w => w.a1 <= r.a0 + 40 && w.b1 > r.b0 && w.b0 < r.b1) : [];
        const near = byN.concat(byW), nearWall = near.length > 0;
        const top = nearWall ? Math.max(...near.map(w => w.z1)) : wallTop;
        if(r.z1 <= top + 0.5) continue;
        if(!ALL && !nearWall) continue;
        const k = r.line + '|' + [r.a0, r.a1, r.b0, r.b1, r.z1].map(Math.round).join(','); if(seen.has(k)) continue; seen.add(k);
        found.push({ room: name, wallTop: Math.round(top), top: Math.round(r.z1), over: Math.round(r.z1 - top), at: [Math.round((r.a0 + r.a1)/2), Math.round((r.b0 + r.b1)/2)],
          box: [r.a0, r.a1, r.b0, r.b1].map(Math.round), nearWall, line: r.line }); }
    }
    return { found, summary };
  }, [want, ALL]);
  if(args.includes('--summary')) for(const s of out.summary) console.log('  ' + s.room.padEnd(44) + ' wall top ' + s.wallTop + (s.walls ? '' : ' (no far wall piece: its H)'));
  for(const f of out.found) console.log(f.kind === 'error' ? `ERROR ${f.room}: ${f.what}` : `${f.room}: a piece reaches ${f.top}, ${f.over} over its walls (${f.wallTop}) at a,b ${f.at} box ${f.box}${f.nearWall ? '' : ' [open floor]'} (line ${f.line})`);
  console.log(`${out.summary.length} rooms, ${out.found.length} findings` + (h.errs.length ? '; page errors: ' + h.errs.join(' | ') : ''));
  await h.close(); process.exit(out.found.length ? 1 : 0);
})();
