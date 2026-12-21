/* SEAT HEIGHTS -- the people who sit in the rooms, against the seats they sit on (build_queue "or-seated"; library.md: chairs 38, bar stools
   48, benches 40, a child's 28, the sitter a little under the seat's top, 35 on 38). Two kinds of sitter are read:
     seats   every room's *_SEATS table (its `at`, where the hips go, and its `z`, the pose's sit) -- the room it is found by the walkinLife call
             whose visit functions use the table
     staff   a room's worker who sits at their work (walkinStaff's sit, at their first post)
     cast    a sitter drawn in a piece's own image (it.cast: a, b, z, sit -- the hospital's chairs)
   The seat under them is measured from what the room really draws: every library primitive's box, in the room's frame (LIB.collect,
   LIB.drawItem), the highest top under their hips no higher than the hips + 15. Reported: each sitter whose hips are more than 2 over the
   seat (floating) or more than 8 under its top (sunk in it), and anyone with no seat under them.
   node tools/review/seat_heights.js [room filter] [--all]    --all lists every sitter; exits 1 on any finding */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const args = process.argv.slice(2), want = args.find(a => !a.startsWith('--')) || '', ALL = args.includes('--all');
/* which room each *_SEATS table belongs to: read from the source */
const src = fs.readFileSync(path.join(H.ROOT, 'game/index.html'), 'utf8').split('\n');
const tops = []; src.forEach((l, i) => { const m = l.match(/^(?:function\s+(\w+)|const\s+(\w+)\s*=|walkinLife\(([^,]+),)/); if(m) tops.push({ i, fn: m[1], cn: m[2], room: m[3] }); });
const body = k => src.slice(tops[k].i, k + 1 < tops.length ? tops[k + 1].i : src.length).join('\n');
const seatsNames = tops.filter(t => t.cn && /_SEATS$/.test(t.cn)).map(t => t.cn);
const fnUses = new Map(); tops.forEach((t, k) => { if(!t.fn) return; const b = body(k); for(const s of seatsNames) if(b.includes(s)) { if(!fnUses.has(t.fn)) fnUses.set(t.fn, new Set()); fnUses.get(t.fn).add(s); } });
const owner = new Map();
tops.forEach((t, k) => { if(!t.room) return; const b = body(k);
  for(const s of seatsNames) if(b.includes(s)) owner.set(s, t.room);
  for(const [fn, ss] of fnUses) if(new RegExp('\\b' + fn + '\\b').test(b)) for(const s of ss) if(!owner.has(s)) owner.set(s, t.room); });
for(const sn of seatsNames) if(!owner.has(sn)){ const pre = sn.replace(/_SEATS$/, '_IN'); if(tops.some(t => t.cn === pre)) owner.set(sn, pre + '.name'); }   // (by its name: MO_SEATS, MO_IN's)
/* (the round parts -- cyl, tube, ball: a stool's post and seat -- recorded as parts of their own, as tools/review/w37.js does) */
const ADDR = html => ['cyl', 'tube', 'ball'].reduce((h, n) => h.replace(new RegExp('\\nfunction ' + n + '\\('), `\nfunction ${n}(...__a){ const __h = (typeof RP_MEAS === 'undefined' || !RP_MEAS) ? window.__RVK : null; if(__h) __h('${n}', __a, 0); try { return ${n}__sh.apply(this, __a); } finally { if(__h) __h('${n}', __a, 1); } }\nfunction ${n}__sh(`), html);
(async () => {
  const h = await H.open({ instr: ADDR }); await h.boot();
  const tables = [...owner];   // (the room an expression -- 'Name' or PS_IN.name -- read in the page)
  const unowned = seatsNames.filter(s => !owner.has(s));
  const out = await h.page.evaluate(([tables, want]) => {
    const sc = game.scene.getScene('world'), g = sc.add.graphics(), G = (a, b, z) => ({ x: a - b, y: (a + b)/2 - z });
    let cur = null, depth = 0, prim = null;
    window.__RVP3 = (a, b, z) => { if(prim){ prim.a0 = Math.min(prim.a0, a); prim.a1 = Math.max(prim.a1, a); prim.b0 = Math.min(prim.b0, b); prim.b1 = Math.max(prim.b1, b); prim.z0 = Math.min(prim.z0, z); prim.z1 = Math.max(prim.z1, z); } };
    window.__RVK = (n, a, ph) => { if(!cur) return; if(ph === 0){ if(depth++ === 0) prim = { n, a0: 1e9, a1: -1e9, b0: 1e9, b1: -1e9, z0: 1e9, z1: -1e9 }; }
      else if(--depth === 0 && prim){ if(prim.a0 < 1e9) cur.push(prim); prim = null; } };
    const roomPrims = new Map(), roomCast = new Map();
    const primsOf = name => { if(roomPrims.has(name)) return roomPrims.get(name);
      const pk = POCKETS.find(p => p.name === name); try { if(pk && pk.view) pk.view(); } catch(e){}
      let items = []; try { items = LIB.collect(name, G, 1) || []; } catch(e){}
      const P = [], C = [];
      for(const it of items){ if(typeof it.draw !== 'function') continue; let shown = true; try { shown = !it.when || !!it.when(); } catch(e){}
        if(!shown) continue;   // (as the room stands: a piece shown only in a story is not under anyone)
        /* (and what the piece draws in its other passes: a chair's seat and back drawn round its sitter -- it.seat, it.after, its layers) */
        const fns = [it.draw, it.seat, it.after, ...(it.layers || []).map(l => l && l.draw)].filter(f => typeof f === 'function');
        /* (a piece brought into the range by COUNTER_FIT is drawn through zFit: the points the review copy records are before it, so its heights
           are mapped here as the game maps them -- a chair whose seat was drawn at 46 stands at 38) */
        const zf = it.zfit ? (z => z <= it.zfit[0] ? z*it.zfit[1]/it.zfit[0] : z + (it.zfit[1] - it.zfit[0])) : null;
        for(const fn of fns){ cur = []; depth = 0; prim = null; try { LIB.drawItem(name, g, G, 1, Object.assign({}, it, { draw: fn })); } catch(e){}
          if(zf) for(const p of cur){ p.z0 = zf(p.z0); p.z1 = zf(p.z1); }
          P.push(...cur); cur = null; }
        for(const c of (it.cast || [])) if(c && c.sit != null) C.push({ a: c.a, b: c.b, z: c.z || 0, sit: c.sit, what: c.kind || c.role || 'cast' }); }
      roomPrims.set(name, P); roomCast.set(name, C); return P; };
    /* the seat's top under the hips at (a, b): the highest primitive top over that point, no higher than the hips + 15 (a back, an arm, a
       table beside them is higher or not under them) */
    const seatTop = (P, a, b, z, hip) => { let best = null;
      for(const p of P){ if(a < p.a0 - 2 || a > p.a1 + 2 || b < p.b0 - 2 || b > p.b1 + 2) continue; if(p.z1 < z + 6 || p.z1 > hip + 15) continue;
        if(!best || p.z1 > best.z1) best = p; }
      return best; };
    const rows = [];
    const judge = (room, kind, id, a, b, z, sit) => { const P = primsOf(room), hip = z + sit, s = seatTop(P, a, b, z, hip);
      const top = s ? s.z1 - z : null, d = s ? Math.round((top - sit)*10)/10 : null;
      rows.push({ room, kind, id, at: [Math.round(a), Math.round(b)], z, sit, top: top != null ? Math.round(top*10)/10 : null, d, prim: s ? s.n : null,
        bad: s == null ? 'no seat under them' : d < -2 ? 'floating ' + (-d) + ' over the seat' : d > 8 ? 'sunk ' + d + ' into the seat' : null }); };
    for(const [name, rx] of tables){ let room = null; try { room = (0, eval)(rx); } catch(e){} if(!room || !room.includes(want)) continue; let arr = null; try { arr = (0, eval)(name); } catch(e){ rows.push({ room, kind: 'seats', id: name, bad: 'not readable: ' + String(e).slice(0, 60) }); continue; }
      if(!Array.isArray(arr)) continue;
      arr.forEach((s, k) => { const at = s.at || s.seat; const sit = s.z != null ? s.z : s.sit; if(!at || sit == null) return;
        judge(room, name, s.id || String(k), at[0], at[1], s.floor || 0, sit); }); }
    /* the room's staff who sit at their work (walkinStaff: sit, at their first post) */
    for(const st of WALKIN_STAFF){ if(st.sit == null || !st.posts || !st.posts.length || !st.room.includes(want) || !LIB.get(st.room)) continue;
      const q = st.posts[0]; judge(st.room, 'staff', st.id, q[0], q[1], 0, st.sit); }
    /* the cast drawn in pieces, every room */
    const rooms = [...new Set(POCKETS.map(p => p.name))].filter(n => LIB.get(n) && n.includes(want));
    for(const r of rooms){ primsOf(r); for(const c of roomCast.get(r) || []) judge(r, 'cast', c.what, c.a, c.b, c.z, c.sit); }
    return rows;
  }, [tables, want]);
  let nBad = 0;
  for(const r of out){ if(r.bad) nBad++; if(!ALL && !r.bad) continue;
    console.log(`${r.bad ? 'BAD ' : 'ok  '} ${r.room} ${r.kind} ${r.id} at ${r.at} sit ${r.sit}${r.z ? ' (floor ' + r.z + ')' : ''}: seat top ${r.top} (${r.prim})${r.bad ? ' -- ' + r.bad : ''}`); }
  if(unowned.length) console.log('tables with no room found: ' + unowned.join(', '));
  console.log(`${out.length} sitters, ${nBad} findings` + (h.errs.length ? '; page errors: ' + h.errs.slice(0, 3).join(' | ') : ''));
  await h.close(); process.exit(nBad ? 1 : 0);
})();
