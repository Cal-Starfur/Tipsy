/* PEOPLE'S ARMS -- no miming in the air (people kit P23; Sir, 2026-12-28: "i think our people need work on how they use their arms and how they
   hold things. right now they have this pose and its off putting because they are miming in the air but not really doing anything").

   Every pose with a hand out (forward of the body, past the reach of a hand at rest) must be USING something:
     held      something drawn in the hand (pose.hold / holdBoth, a carried bag or box -- the drawer's carry), the other hand on it too or down
     fixture   a piece of the room under or at the hand: one of the room's own drawn parts (every library primitive the room's pieces draw,
               measured as tools/review/seat_heights.js measures seats) whose box the hand meets -- on its top, or at its face
     gesture   a hand that talks, points, waves or turns a key (pose.gest: the room's talkers, a visitor pointing at an exhibit, a wave)
   Anything else is a MIME: a hand out at nothing.

   Two passes:
     rooms     every walk-in's people (WALKIN_STAFF: staff, residents, visitors), at every post, round and look spot they stand at, the pose
               the game draws them in there (walkinDrawState -- the room's own pose and drawState, its story's), sampled over ~20 s of the
               room's clock (the "now and then" poses); each hand placed in the room's frame and met against the room's parts
     street    (--live) the game's own frames at a set of street spots: every person the drawer paints there in a hands-out pose with nothing
               in the hand and no gesture is listed (there are no fixtures to meet on the street: a street pose that uses something holds it)

     types     (--types to list; the gate always) every pose written out in the source with a hand out that does not say what it is on: see
               sourcePoses below
   node tools/review/people_arms.js [room filter] [--list] [--live] [--types] [--md <census.md>]
     --list   every hands-out pose, not only the mimes
   THE GATE: node tools/review/people_arms.js --gate   FAILS on any mime not in tools/review/people_arms_baseline.json (room|who|where|why);
             node tools/review/people_arms.js --update  writes it -- after a fix, or when Sir has agreed one; commit it with that change */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const args = process.argv.slice(2), arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const want = args.find((a, i) => !a.startsWith('--') && !(i > 0 && ['--md'].includes(args[i - 1]))) || '';
const TYPES = args.includes('--types'), LIST = args.includes('--list'), LIVE = args.includes('--live'), GATE = args.includes('--gate'), UPDATE = args.includes('--update'), MD = arg('--md');
const BASE = path.join(H.ROOT, 'tools/review/people_arms_baseline.json');
/* (the round parts -- cyl, tube, ball: a stool's post, a lamp -- recorded as parts of their own, as seat_heights.js does) */
const ADDR = html => ['cyl', 'tube', 'ball'].reduce((h, n) => h.replace(new RegExp('\\nfunction ' + n + '\\('), `\nfunction ${n}(...__a){ const __h = (typeof RP_MEAS === 'undefined' || !RP_MEAS) ? window.__RVK : null; if(__h) __h('${n}', __a, 0); try { return ${n}__sh.apply(this, __a); } finally { if(__h) __h('${n}', __a, 1); } }\nfunction ${n}__sh(`), html);
/* EVERY POSE IN THE SOURCE (--types; the gate always): every person pose written out in game/index.html -- an object with lift: [far, near] in
   numbers, anywhere in the game (a street look's, a uniform's, a mission's, a rival's, a rider's, a crowd's) -- its hands placed as the drawer
   places them (armsHands, an adult build); one with a hand out and nothing it says it uses (hold / holdBoth, gest, at, reach) is listed with
   the function it is in. Those Sir has seen and kept (a kart's wheel, a fight, a diner's table) are the baseline's "types", each with why:
   a new one fails the gate until it says what its hands are on, or is looked at and added */
function sourcePoses(){
  const src = fs.readFileSync(path.join(H.ROOT, 'game/index.html'), 'utf8').split('\n'), num = '-?\\d*\\.?\\d+', out = [];
  const defRe = /^(?:function\s+([\w$]+)|(?:const|let)\s+([\w$]+)\s*=|  ([\w$]+)\s*\([^)]*\)\s*\{|  ([\w$]+):)/;
  let ctx = '?';
  src.forEach((l, i) => {
    const d = l.match(defRe); if(d) ctx = d.slice(1).find(Boolean);
    const re = new RegExp('lift:\\s*\\[\\s*(' + num + '|null)\\s*,\\s*(' + num + '|null)\\s*\\]', 'g'); let m;
    while((m = re.exec(l))){
      let j = m.index, dd = 0; while(j > 0){ const c = l[--j]; if(c === '}') dd++; else if(c === '{'){ if(!dd) break; dd--; } }
      let k = m.index + m[0].length; dd = 0; while(k < l.length){ const c = l[k]; if(c === '{') dd++; else if(c === '}'){ if(!dd) break; dd--; } k++; }
      const obj = l.slice(j, k + 1), b = obj.match(new RegExp('bend:\\s*\\[\\s*(' + num + ')\\s*,\\s*(' + num + ')\\s*\\]')) || obj.match(new RegExp('bend:\\s*(' + num + ')\\b'));
      const sit = obj.match(new RegExp('\\bsit:\\s*(' + num + ')')), has = f => new RegExp('\\b' + f + '\\s*:').test(obj);
      out.push({ line: i + 1, ctx, lift: [m[1], m[2]].map(x => x === 'null' ? null : +x), bend: b ? (b[2] != null ? [+b[1], +b[2]] : [+b[1], +b[1]]) : 0,
        sit: sit ? +sit[1] : null, uses: ['hold', 'holdBoth', 'gest', 'at', 'reach'].filter(has), text: obj.slice(0, 160) });
    }
  });
  return out;
}
(async () => {
  const h = await H.open({ instr: ADDR }); await h.boot();
  /* the source's poses, judged by the game's own hands (armsHands) */
  const types = await h.page.evaluate(rows => rows.map(r => { let A = null; try { A = armsHands({ lift: r.lift, bend: r.bend, sit: r.sit == null ? undefined : r.sit }, PEOPLE_BUILD[0], null); } catch(e){}
    return Object.assign(r, { out: !!(A && A.some(q => q.out)) }); }), sourcePoses());
  const typeKey = r => `${r.ctx}|${JSON.stringify(r.lift)}|${JSON.stringify(r.bend)}${r.sit != null ? '|sit' : ''}`;
  const typeMimes = types.filter(r => r.out && !r.uses.length), typeKeys = [...new Set(typeMimes.map(typeKey))].sort();
  const out = await h.page.evaluate(async ([want]) => {
    const sc = game.scene.getScene('world'), g = sc.add.graphics(), G = (a, b, z) => ({ x: a - b, y: (a + b)/2 - z });
    let cur = null, depth = 0, prim = null;
    window.__RVP3 = (a, b, z) => { if(prim){ prim.a0 = Math.min(prim.a0, a); prim.a1 = Math.max(prim.a1, a); prim.b0 = Math.min(prim.b0, b); prim.b1 = Math.max(prim.b1, b); prim.z0 = Math.min(prim.z0, z); prim.z1 = Math.max(prim.z1, z); } };
    window.__RVK = (n, a, ph) => { if(!cur) return; if(ph === 0){ if(depth++ === 0) prim = { n, a0: 1e9, a1: -1e9, b0: 1e9, b1: -1e9, z0: 1e9, z1: -1e9 }; }
      else if(--depth === 0 && prim){ if(prim.a0 < 1e9) cur.push(prim); prim = null; } };
    /* the room's parts: every primitive its pieces draw, as the room stands -- less its walls (a hand at a bare wall meets nothing) and its floor */
    const primsOf = name => {
      const pk = POCKETS.find(p => p.name === name); try { if(pk && pk.view) pk.view(); } catch(e){}
      let items = []; try { items = LIB.collect(name, G, 1) || []; } catch(e){}
      const P = [];
      for(const it of items){ if(typeof it.draw !== 'function') continue; let shown = true; try { shown = !it.when || !!it.when(); } catch(e){}
        if(!shown) continue;
        const sol = (it.solids || []).filter(q => q.name !== 'staff');
        if(sol.length && sol.every(q => /wall|door|jamb/i.test(q.name || ''))) continue;
        const fns = [it.draw, it.seat, it.after, ...(it.layers || []).map(l => l && l.draw)].filter(f => typeof f === 'function');
        const zf = it.zfit ? (z => z <= it.zfit[0] ? z*it.zfit[1]/it.zfit[0] : z + (it.zfit[1] - it.zfit[0])) : null;
        for(const fn of fns){ cur = []; depth = 0; prim = null; try { LIB.drawItem(name, g, G, 1, Object.assign({}, it, { draw: fn })); } catch(e){}
          if(zf) for(const p of cur){ p.z0 = zf(p.z0); p.z1 = zf(p.z1); }
          for(const p of cur) if(p.z1 > 6 && !(p.z1 - p.z0 > 200 && Math.min(p.a1 - p.a0, p.b1 - p.b0) < 34 && Math.max(p.a1 - p.a0, p.b1 - p.b0) > 300)) P.push(p);   // (not the floor; not a wall drawn by a piece)
          cur = null; } }
      return P; };
    const rows = [], seen = new Set();
    /* a hand meets a part: on its top (the hand over its box, no higher than 14 above it), or at its face (beside its box by 8, between its
       bottom and its top) */
    /* (and the level faces the room's pieces draw through G that are not library primitives -- a garden bed laid by hand: the game's own
       reading of what is drawn, armsSurfaces; a hand on one, within 14 over it, meets it) */
    const inP = (Q, x, y) => { let c = false; for(let i = 0, j = Q.length - 1; i < Q.length; j = i++){ const [xa, ya] = Q[i], [xb, yb] = Q[j]; if(((ya > y) !== (yb > y)) && (x < (xb - xa)*(y - ya)/(yb - ya) + xa)) c = !c; } return c; };
    let SURF = [];
    const meets = (P, a, b, z) => { let best = null, near = null;
      for(const f of SURF){ if(z < f.z - 4 || z > f.z + 14 || a < f.a0 - 4 || a > f.a1 + 4 || b < f.b0 - 4 || b > f.b1 + 4) continue;
        if(inP(f.poly, a, b) || [[4, 0], [-4, 0], [0, 4], [0, -4]].some(([u, v]) => inP(f.poly, a + u, b + v))) return { on: { d: 0, n: 'face', top: Math.round(f.z) } }; }
      for(const p of P){ const da = Math.max(p.a0 - a, 0, a - p.a1), db = Math.max(p.b0 - b, 0, b - p.b1), dxy = Math.hypot(da, db);
        const dz = z > p.z1 ? z - p.z1 : z < p.z0 ? p.z0 - z : 0;
        if(dxy <= 8 && dz <= 14){ if(!best || dxy + dz < best.d) best = { d: dxy + dz, n: p.n, top: Math.round(p.z1) }; }
        else if(dxy <= 30 && dz <= 40){ if(!near || dxy + dz < near.d) near = { d: Math.round(dxy + dz), n: p.n, top: Math.round(p.z1) }; } }
      return best ? { on: best } : { near }; };
    const judge = (room, s, L, st, pose, P, tag) => {
      if(!pose) return;
      const A = armsHands(pose, L.build, L.uniform);
      if(!A || !A.some(q => q.out)) return;
      const use = armsUseOf(pose, A);
      let why = use, at = null;
      if(!use){ const cs = Math.cos(st.th), sn = Math.sin(st.th);
        /* each hand out, both ways round (which is near depends on the facing): it meets something, or it is a mime */
        /* (each hand where the drawer puts it: the near arm on the near side -- armsNearSide -- its lateral (sin th, -cos th)) */
        const ns = armsNearSide(st.th), free = A.filter(q => q.out && !q.held), res = free.map(q => { const la = (q.i ? ns : -ns)*q.a, fb = q.b;
          return meets(P, st.a + fb*cs + la*sn, st.b + fb*sn - la*cs, (st.z || 0) + q.h); });
        if(res.every(r => r.on)){ why = 'fixture'; at = res[0].on.n + '@' + res[0].on.top; }
        else { const r = res.find(r => !r.on); why = r.near ? 'mime (near ' + r.near.n + '@' + r.near.top + ', ' + r.near.d + ' off)' : 'mime (nothing)'; } }
      const mime = why.startsWith('mime');
      const k = [room, s.id, tag, why.replace(/ \(.*/, '')].join('|');
      if(seen.has(k)) return; seen.add(k);
      let fx = null; try { fx = s._R ? armsFixture(s._R, st.a, st.b, st.th, L.build.legH + L.build.torsoH - 1 + (pose.sit != null ? pose.sit - L.build.legH : 0), L.build.torsoW/2 - 1) : null; } catch(e){}
      rows.push({ fx: fx ? JSON.stringify(fx) : null, room, who: s.id + (s.name ? ' (' + s.name + ')' : ''), tag, why, at, mime, lift: (pose.lift || []).map(v => v == null ? null : Math.round(v*100)/100), bend: Array.isArray(pose.bend) ? pose.bend.map(v => Math.round(v*100)/100) : pose.bend, sit: pose.sit != null ? pose.sit : null });
    };
    const rooms = POCKETS.filter(pk => pk.walkin && WALKIN_STAFF.some(s => s.room === pk.name) && pk.name.includes(want));
    const T0 = 500000;
    const TIMES = [0, 300, 700, 1100, 1700, 2300, 2900, 3600, 4300, 5200, 6100, 7300, 8800, 10400, 12500, 15000, 18000, 21500];
    const pNow = performance.now, dNow = Date.now;
    for(const pk of rooms){
      let R = null; try { R = walkinRoomLife(pk); walkinGrid(R); } catch(e){ continue; }
      const P = primsOf(pk.name); try { SURF = armsSurfaces(R); } catch(e){ SURF = []; }
      for(const s of R.people){
        let L = null; try { L = walkinStaffLook(s); } catch(e){ continue; } if(!L || !L.build) continue;
        const states = [];
        (s.posts || []).forEach((p, k) => states.push({ a: p[0], b: p[1], th: p[2], work: !!p[4], task: k ? k : null, tag: 'post ' + k }));
        if(s.life === 'patrol') (s.route || []).forEach((p, k) => states.push({ a: p[0], b: p[1], th: p[2], k, tag: 'round ' + k }));
        if(s.life === 'browse') for(const Lk of R.looks){ if(s.only && !s.only.includes(Lk.id)) continue; Lk.spots.forEach((p, i) => states.push({ a: p[0], b: p[1], th: p[2], look: Lk.id, spot: Lk.id + '#' + i, up: Lk.up || 0, tag: 'look ' + Lk.id + '#' + i })); }
        for(const st of states){
          let m = null; try { m = walkinLifeInit(R, s, T0); } catch(e){ continue; }
          Object.assign(m, { a: st.a, b: st.b, th: st.th, face: st.th, moving: false, path: null, goal: null, arrive: T0, until: T0 + 1e9 });
          if(st.work != null){ m.work = st.work; m.workAt = st.work; m.task = st.task; }
          if(st.k != null) m.k = st.k;
          if(st.look){ m.look = st.look; m.spot = st.spot; m.up = st.up; }
          for(const t of TIMES){ const now = T0 + t; let q = null;
            performance.now = () => now; Date.now = () => 1.7e12 + now;
            try { q = walkinDrawState(s, now, null); } catch(e){ q = null; } finally { performance.now = pNow; Date.now = dNow; }
            if(!q || q.moving) continue;
            judge(pk.name, s, L, { a: q.a != null ? q.a : st.a, b: q.b != null ? q.b : st.b, th: q.th != null ? q.th : st.th, z: q.z || 0 }, q.pose, P, st.tag); }
          s._m = null; }
      }
    }
    return { rows, rooms: rooms.length };
  }, [want]);
  /* the street (--live): the drawer watched over real frames, a fresh boot at each of the game's named spots (?go=) */
  let street = [];
  if(LIVE){ const seen = new Map();
    for(const spot of ['shops', 'mall', 'harbor', 'school', 'sierra', 'gate', 'cratewell']){
      process.env.QS = `?go=${spot}&view=2&hour=12`; let h2 = null; for(let tr = 0; ; tr++){ h2 = await H.open(); try { await h2.boot(); break; } catch(e){ await h2.close(); h2 = null; if(tr >= 2){ process.stderr.write(`street ${spot}: no boot (${String(e).slice(0, 80)})\n`); break; } } }   // (a busy machine: the 27 MB page can take past goto's 30 s)
      if(!h2) continue;
      try {
        await h2.page.evaluate(() => { const sc = game.scene.getScene('world'), proto = Object.getPrototypeOf(sc), B0 = proto.drawPersonHullBody;
          const R = window.__ARMS = new Map();
          proto.drawPersonHullBody = function(g, ax, ay, z, thW, build, skin, shirt, pants, hair, shoe, walk, moving, st, liftT, carry, uniform, both, pose){
            try { if(!this._roomPerson && !moving && pose && build && !carry){ const A = armsHands(pose, build, uniform);
              if(A && A.some(q => q.out) && !armsUseOf(pose, A)){ const site = new Error().stack.split('\n').map(l => (l.match(/index\.html[^:]*:(\d+):/) || [])[1]).filter(Boolean).slice(1, 5).join('<') + ' ' + Object.keys(pose).join(',');
                if(!R.has(site)) R.set(site, { site, at: [Math.round(ax), Math.round(ay)], lift: pose.lift, bend: pose.bend, n: 0 }); R.get(site).n++; } } } catch(e){}
            return B0.call(this, g, ax, ay, z, thW, build, skin, shirt, pants, hair, shoe, walk, moving, st, liftT, carry, uniform, both, pose); }; });
        await h2.page.waitForTimeout(5000);
        for(const r of await h2.page.evaluate(() => [...window.__ARMS.values()])) if(!seen.has(r.site)) seen.set(r.site, Object.assign(r, { spot }));
        process.stderr.write(`street ${spot}: ${seen.size} sites so far${h2.errs.length ? ', page errors: ' + h2.errs.slice(0, 2).join(' | ') : ''}\n`);
      } catch(e){ process.stderr.write(`street ${spot}: ${String(e).slice(0, 120)}\n`); } finally { await h2.close(); } }
    street = [...seen.values()]; delete process.env.QS; }
  const rows = out.rows.filter(r => LIST || r.mime);
  const mimes = out.rows.filter(r => r.mime), keyOf = r => [r.room, r.who.replace(/ \(.*/, ''), r.tag].join('|');
  for(const r of rows) console.log(`${r.mime ? 'MIME' : 'ok  '} ${r.room} | ${r.who} | ${r.tag}: ${r.why}${r.at ? ' ' + r.at : ''}  lift ${JSON.stringify(r.lift)} bend ${JSON.stringify(r.bend)}${r.sit != null ? ' sit ' + r.sit : ''}${r.mime ? '  [game: ' + r.fx + ']' : ''}`);
  for(const s of street) console.log(`MIME street (${s.spot}) | line ${s.site} at ${s.at} lift ${JSON.stringify(s.lift)} bend ${JSON.stringify(s.bend)} x${s.n}`);
  const byWhy = {}; for(const r of out.rows) { const w = r.why.replace(/ \(.*/, ''); byWhy[w] = (byWhy[w] || 0) + 1; }
  console.log(`\n${out.rooms} rooms; ${out.rows.length} hands-out poses: ${Object.entries(byWhy).map(([k, v]) => v + ' ' + k).join(', ')}; ${mimes.length} mimes in rooms` + (LIVE ? `, ${street.length} on the street` : '') + (h.errs.length ? '; page errors: ' + h.errs.slice(0, 3).join(' | ') : ''));
  if(MD){ const L = ['# People\'s arms census (tools/review/people_arms.js)', '', `${out.rooms} rooms; ${out.rows.length} hands-out poses: ${Object.entries(byWhy).map(([k, v]) => v + ' ' + k).join(', ')}; **${mimes.length} mimes**` + (LIVE ? `; ${street.length} street sites with a mime` : ''), '',
      '| | room | who | where | why | lift | bend |', '|---|---|---|---|---|---|---|'];
    for(const r of out.rows) L.push(`| ${r.mime ? 'MIME' : 'ok'} | ${r.room} | ${r.who} | ${r.tag} | ${r.why}${r.at ? ' ' + r.at : ''} | ${JSON.stringify(r.lift)} | ${JSON.stringify(r.bend)}${r.sit != null ? ' sit ' + r.sit : ''} |`);
    for(const s of street) L.push(`| MIME | street | ${s.site} | ${s.at} | hands out, nothing held | ${JSON.stringify(s.lift)} | |`);
    fs.writeFileSync(MD, L.join('\n') + '\n'); }
  const base0 = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : {}, why0 = base0.types || {};
  if(TYPES){ console.log(`\nTYPES: ${types.length} poses written out in the source, ${types.filter(r => r.out).length} with a hand out; ${typeMimes.length} say nothing of what the hands are on (${typeKeys.length} kinds):`);
    for(const k of typeKeys){ const r = typeMimes.find(q => typeKey(q) === k); console.log(`  ${why0[k] ? 'kept ' : 'NEW  '} ${k}  (line ${r.line})${why0[k] ? '  -- ' + why0[k] : '  ' + r.text}`); } }
  if(UPDATE){ if(want || LIVE){ console.log('--update needs every room and no --live'); process.exit(2); }
    const tw = {}; for(const k of typeKeys) tw[k] = why0[k] || 'TODO: what its hands are on';
    fs.writeFileSync(BASE, JSON.stringify({ about: 'people_arms.js --gate: every hands-out pose at nothing (room|who|where) the game has now, and (types) every pose written out in the source with a hand out that does not say what it uses, each with why it is kept. A change may not add one; --update after a fix.', mimes: mimes.map(keyOf).sort(), types: tw }, null, 1) + '\n');
    console.log('baseline written: ' + mimes.length + ' mimes, ' + typeKeys.length + ' kept source poses' + (typeKeys.some(k => !why0[k]) ? ' (write why for each TODO)' : '')); }
  let fail = false;
  if(GATE){ if(!fs.existsSync(BASE)){ console.log('no baseline: node tools/review/people_arms.js --update'); process.exit(2); }
    const base = new Set(JSON.parse(fs.readFileSync(BASE, 'utf8')).mimes), now = mimes.map(keyOf), fresh = now.filter(k => !base.has(k)), gone = [...base].filter(k => !now.includes(k));
    const tFresh = typeKeys.filter(k => !why0[k]);
    if(fresh.length){ fail = true; console.log('\nGATE FAIL: ' + fresh.length + ' new mime(s):\n  ' + fresh.join('\n  ')); }
    if(tFresh.length){ fail = true; console.log('\nGATE FAIL: ' + tFresh.length + ' pose(s) in the source with a hand out that do not say what it is on (hold / gest / at / reach), not in the baseline:\n  ' + tFresh.map(k => k + '  (line ' + typeMimes.find(q => typeKey(q) === k).line + ')').join('\n  ')); }
    if(!fresh.length && !tFresh.length) console.log('\nGATE PASS: no new mime' + (gone.length ? '; ' + gone.length + ' fewer than the baseline -- --update to lock them in' : '')); }
  if(h.errs.length) fail = true;
  await h.close(); process.exit(fail ? 1 : 0);
})();
