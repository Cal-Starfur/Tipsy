/* THE HAND-OVER CHECK (Sir, 2026-12-30: "fix those five and add the test"). meet_front.js asks about each mission's START; this plays the meetings
   themselves: every follow-up's hand-over (FU_DEFS), every follow-up's greeting, and the van each stands at. For each:
     van      no hydrant, tree, post, bin or drive against the van's kerb side, and no city car within a bumper of it
     from     whoever comes over comes from somewhere: they were already standing there, or they get out of their van's cab, or out of a building
              (its door) -- never drawn from nothing in plain sight; and back the way they came after
     xray     never drawn through what hides them (their van)
     front    they end in front of him, clear ground, he turns no more than he must, the two face to face
   FAILS (exit 1) on any FAULT; a place it could not play is listed SKIP, never passed over in silence, and so is every call to the meet kit in
   the game that no play here reached (--sites lists them: the big stories' own meetings, played by hand).
   node tools/review/handovers.js [--only id,id] [--part i/n] [--sites] [--rev ref] [--png dir]   (n shares, run side by side) */
const H = require('./harness.js'), arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const ONLY = arg('--only') && arg('--only').split(','), PART = arg('--part') ? arg('--part').split('/').map(Number) : [1, 1], PNG = arg('--png'), SITES = process.argv.includes('--sites');
/* a follow-up with stages of its own: the stage his arrival is waited for in, and whose walk it then is */
const OWN = { 'campus-grand-prix': ['fb:go', 'GP.walk'], 'the-fence': ['fb:out', 'PW.walk'], 'kerb-climb': ['fb:out', 'KC.walk'], 'fv-ollie': ['fb:back', 'FV_OLLIE.walk'],
  'fv-speed': ['fb:out', 'FV_SPEED.walk'], 'fv-frozen': ['fz:run', 'FV_FROZ.cook'], 'fv-balance': ['fb:board', 'SSN.mele && SSN.mele.P'], 'caldwells-yard': ['fb:go', 'CY.him'] };
const VANS = { 'pier-fry': 'pfSite', 'prize-counter': 'pcSite', 'pro-am': 'paSite', 'pier-light': 'plSite', 'carousel-lights': 'clSite', 'campus-radio': 'crSite', 'teaching-hospital': 'thSite',
  'honeymoon-suite': 'hmSite', 'the-fence': 'pwSite', 'vet-school': 'vsSite' };
(async () => {
  /* (the iPad's own screen, 1180 x 820: who is drawn, and what counts as off it, are what a player has) */
  const h = await H.open(arg('--rev') ? { rev: arg('--rev') } : { devvit: true }); await h.boot(); const p = h.page; let faults = 0;
  await p.waitForFunction(() => game.scene.getScene('world').state === 'play', null, { timeout: 180000, polling: 500 });
  await p.evaluate(() => { if(window.garageClose) garageClose(); });
  /* who is drawn, frame by frame, and who asks the meet kit for a walk */
  await p.evaluate(() => { const s = game.scene.getScene('world'), HV = window.HV = { cur: [], frames: [], sites: new Set(), t: performance.now() };
    const d0 = s.drawPersonHull; s.drawPersonHull = function(g, x, y){ HV.cur.push([x, y, !!this._seenThrough, arguments[7]]); return d0.apply(this, arguments); };
    const f0 = s.folkDraw; s.folkDraw = function(g, k, sp, x, y){ HV.cur.push([x, y, false, null]); return f0.apply(this, arguments); };   // (a figure from its image: not drawn afresh every frame)
game.events.on('prestep', () => { HV.cur = []; }); game.events.on('poststep', () => { HV.frames.push({ t: s.time.now, who: HV.cur }); if(HV.frames.length > 40) HV.frames.shift(); });
    for(const f of ['meetWalk', 'fmMeetWalk']){ const w0 = window[f]; window[f] = function(){ const L = (new Error().stack.split('\n')[2] || '').match(/:(\d+):\d+\)?$/); if(L) HV.sites.add(+L[1]); return w0.apply(this, arguments); }; }
  });
  await p.waitForTimeout(2500); await p.evaluate(() => { game.loop.stop(); HV.t = performance.now(); });   // (stepped by hand from here, 100 ms a frame: as fast as it draws)
  if(PNG) await p.exposeFunction('SHOT', n => p.screenshot({ path: PNG + '/' + n + '.png' }).then(() => null));
  let list = await p.evaluate(() => Object.keys(FU_DEFS)); if(ONLY) list = list.filter(k => ONLY.includes(k)); list = list.filter((_, i) => i % PART[1] === PART[0] - 1);
  const say = (id, what, r) => { if(r.skip) return console.log('SKIP  ' + id + ' ' + what + ': ' + r.skip); if(r.bad.length) faults++; console.log((r.bad.length ? 'FAULT ' : 'ok    ') + id + ' ' + what + (r.note ? ' (' + r.note + ')' : '') + (r.bad.length ? ': ' + [...new Set(r.bad)].join('; ') : '')); };
  for(const id of list){
    await p.evaluate(id => { const s = game.scene.getScene('world'); FU.run = null; FU.home = null; hospSayCard(null); cineBars(false); document.querySelectorAll('.tpReceipt').forEach(e => e.remove());
      tpProfile.missionsCompleted = new Set(Object.keys(MISSIONS).filter(k => k !== id && !k.startsWith('svl'))); tpProfile.dogsSheltered = 9; zoomSet(2);
      const W = MISSION_WINDOWS[(MISSIONS[id] || {}).window]; NIGHT_CLOCK.time = W ? (W.from < W.to ? (W.from + W.to)/2 : (W.from + 1) % 24) : 12; }, id);
    if(VANS[id]) say(id, 'van', await p.evaluate(fn => { const S = window.eval(fn)(), s = game.scene.getScene('world'), g = s.route.grid, bad = []; if(!S) return { skip: 'no site' };
      /* (stood on a ground of its own, off the street -- the band's, in the fairgrounds: nothing of the ground's through it) */
      if(!S.e){ const T = S.truck, c = Math.cos(T.yaw), n = Math.sin(T.yaw); for(const E of edgeLand()) for(let u = -120; u <= 120; u += 40) for(let v = -50; v <= 50; v += 25) if(edgeKitSolid(E, T.x + c*u - n*v, T.y + n*u + c*v, 8)) bad.push('a piece of ' + E.id + ' through it'); return { bad, note: 'off the street' }; }
      const e = S.e, al = S.al, all = (g.plan ? plFurniture(g).list : []).slice(); cityFurnEdgeIndex(g); for(const E of g._cfEdges) if(Math.hypot(E.blk.x0 - S.truck.x, E.blk.y0 - S.truck.y) < 2*BLOCK) for(const q of cityFurnitureForEdgeCached(g, E)) if(q.wx !== undefined) all.push(q);
      for(const q of all){ const c = { hydrant: 90, palm: 40, palmDwarf: 40, lamp: 10, bin: 18 }[q.type]; if(!c) continue; const a = (q.wx - e.ox)*e.dv.x + (q.wy - e.oy)*e.dv.y - al, l = (q.wx - e.ox)*e.rv.x + (q.wy - e.oy)*e.rv.y;
        if(l > SIDEWALK_W - TILE*2 && l < SIDEWALK_W + 40 && Math.abs(a) < 125 + c) bad.push(q.type + ' against it at ' + Math.round(a)); }
      const near = Math.min(...kerbCarsOf(g, s.ow.world).all.map(q => Math.hypot(q.x - S.truck.x, q.y - S.truck.y))); if(near < 270) bad.push('a parked car ' + Math.round(near) + ' off');
      return { bad, note: 'al ' + Math.round(al - e.len/2) }; }, VANS[id]));
    for(const what of ['greeting', 'hand-over']){
      const r = await p.evaluate(async ([id, what, own, PNG]) => {
        const s = game.scene.getScene('world'), ow = s.ow, wait = async ms => { for(let n = Math.max(1, Math.round(ms/100)); n > 0; n--) { if(document.body.classList.contains('tpGarage')) garageClose(); game.loop.step(HV.t += 100); } await new Promise(r => setTimeout(r)); }, W = a => Math.atan2(Math.sin(a), Math.cos(a)), D = FU_DEFS[id], bad = [];
        const get = q => { try { return window.eval(q); } catch(e){ return null; } };
        FU.run = null; hospSayCard(null); cineBars(false); FU.snooze = null;
        let B = null; try { B = what === 'greeting' ? D.start() : D.dest(); } catch(e){ return { skip: 'its place: ' + e.message }; }
        if(!B) return { skip: what === 'greeting' ? 'asked at a door or in a shop (its own call)' : 'no bay of its own' };
        if(what === 'hand-over' && !D.takerWalk && !own) return { skip: 'its own stages, none known here (add it to OWN)' };
        /* in from well off, so whatever comes and goes unseen has its chance; then a stop on the bay as he would */
        owStandUpAt(s, B.x + 2600, B.y + 2600, 0); ow.vel = 0;
        if(what === 'hand-over') FU.run = { id, stage: own ? own[0] : 'run', t0: s.time.now, giver: null, taker: null };
        await wait(700); if(what === 'greeting' && !fuOffered(id)) return { skip: 'not on offer with the rest done' };
        const pre = [];   // (who is drawn as he comes up: from one side, then the other, short of the bay)
        for(const [dx, dy] of [[260, 0], [-260, 0], [0, -420]]){ owStandUpAt(s, B.x + dx, B.y + dy, Math.PI/2); ow.vel = 0; await wait(500); if(what === 'greeting' && FU.run){ FU.run = null; hospSayCard(null); }
          for(const f of HV.frames.slice(-3)) pre.push(...f.who); }
        const keep = FU.run; if(what === 'hand-over' && !keep) return { skip: 'its run did not hold' };
        owStandUpAt(s, B.x, B.y, Math.PI/2); ow.vel = 0;
        if(STJ.M && STJ.M.leave == null) STJ.M.leave = s.time.now; STJ.M = null; const yaw0 = ow.yaw, walkOf = () => what === 'greeting' ? (D.giverM ? D.giverM() : FU.run && FU.run.giver) : own ? get(own[1]) : FU.run && FU.run.taker;
        let M = null; for(let i = 0; i < 300 && !M; i++){ for(const f of HV.frames.slice(-3)) pre.push(...f.who); await wait(16); M = walkOf(); if(M && !M.pts && !M.to && !M.way) M = null; }
        if(!M) return { skip: 'nobody came over (stage ' + (FU.run && FU.run.stage) + ')' };
        const look = M.van ? (D.takerLook ? D.takerLook() : pwLook()).shirt : null, to0 = M.to || (M.pts || M.way || [M.to]).slice(-1)[0], clear = owSpotClear(s, to0.x, to0.y, 12);   // (asked now: once there they are solid themselves)
        const path = M.pts || M.way || [M.from, M.to], a = path[0], z = path[path.length - 1];
        /* from: stood there already, a van's cab, or indoors */
        const van = M.van && fuCabAt(M.van, s.time.now), stood = pre.some(q => Math.hypot(q[0] - a.x, q[1] - a.y) < 70), house = (x, y) => { return meetDoors(s).some(e => { const fx = x - e.x, fy = y - e.y, o = fx*e.ox + fy*e.oy; return o < -2 && o > -420 && Math.abs(fx*e.oy - fy*e.ox) < e.half; }) || ow.world.surfaceAt(x, y) === 'building'; }, off = q => { const A = s.W(q.x, q.y, 0), O = s.W(ow.px, ow.py, 0); return Math.abs(A.x - O.x) > 600 || A.y - O.y < -440 || A.y - O.y > 530; },   // (from the middle of the screen, where he settles: the camera may still be catching up)
          inn = q => { for(let k = 0; k < 8; k++) if(house(q.x + 80*Math.cos(k*Math.PI/4), q.y + 80*Math.sin(k*Math.PI/4))) return true; return house(q.x, q.y); };
        if(Math.abs(s.K - zoomK()) > 0.01) bad.push('the test is not at view 2 (K ' + s.K + ')');
        if(PNG){ await SHOT(id + '_' + what + '_0'); await wait(400); await SHOT(id + '_' + what + '_1'); await wait(800); await SHOT(id + '_' + what + '_2'); }
        const how = van ? 'out of the cab' : stood ? 'stood there' : inn(a) ? 'out of a door' : off(a) ? 'from off screen' : null;
        if(!how) bad.push('from nothing at ' + Math.round(a.x - ow.px) + ',' + Math.round(a.y - ow.py) + ' (nearest drawn ' + Math.round(Math.min(...pre.map(q => Math.hypot(q[0] - a.x, q[1] - a.y)))) + ' off)');
        if(van && !PNG && !(s.time.now < M.t0 || van.door > 0)) bad.push('the cab door never opens');
        const T0 = s.time.now; while(s.time.now - T0 < 12000){ const q = M.pts ? walkPathAt(M, s.time.now) : null, there = M.pts ? q && q.there : s.time.now - M.t0 > (M.walkMs || 0); if(there) break;
          if(M.van && q && s.time.now > M.t0) for(const w of HV.frames[HV.frames.length - 1].who) if(Math.hypot(w[0] - q.x, w[1] - q.y) < 25 && w[3] === look && !w[2]) bad.push('x-rayed'); await wait(30); }
        await wait(900);
        /* front: as walkups.js and meet_front.js ask of the kit, here of the one who came */
        const to = M.to || z, side = Math.atan2(to.y - ow.py, to.x - ow.px), d = Math.hypot(to.x - ow.px, to.y - ow.py), last = path[Math.max(0, path.length - 2)], come = Math.atan2((M.from || a).y - ow.py, (M.from || a).x - ow.px);
        if(d > 170 || d < 50) bad.push('ends ' + Math.round(d) + ' off him'); if(!clear) bad.push('stands in something');
        const turn = Math.abs(W(side - yaw0)); if(turn > 1.75) bad.push('he turns ' + Math.round(turn*57.3));
        if(Math.abs(W(ow.yaw - side)) > 0.2) bad.push('he does not face them (' + Math.round(W(ow.yaw - side)*57.3) + ' off)'); if(M.faceTh != null && Math.abs(W(M.faceTh - (side + Math.PI))) > 0.45) bad.push('they do not face him');
        /* and back where they came from */
        hospSayCard(null); cineBars(false); FU.run = null; M.leave = s.time.now; if(M.van) FU.home = { M, L: D.takerLook ? D.takerLook() : pwLook() }; let gone = null;
        const T1 = s.time.now; while(s.time.now - T1 < 14000){ if(M.pts && !walkPathAt(M, s.time.now)){ gone = true; break; } if(!M.pts && s.time.now - T1 > (M.walkMs || 0) + 1500){ gone = true; break; } await wait(40); }
        if(M.van){ if(!gone) bad.push('never gets back in'); else { const c = fuCabAt(M.van, s.time.now); if(!c.in) bad.push('not at the wheel after'); } }
        if(what === 'hand-over' && own) FU.run = null;
        /* one story after the other, as the game has them: whoever came over since (Sterling, to anyone stood idle on a pavement) goes back
           before the next play, never dropped mid-walk (a dropped walk keeps its spot in front of him: MEET_NEAR) */
        if(STJ.M && STJ.M.leave == null) STJ.M.leave = s.time.now;
        return { bad, note: how + ', he turns ' + Math.round(turn*57.3) };
      }, [id, what, OWN[id] || null, !!PNG]).catch(e => ({ bad: ['threw: ' + e.message.split('\n')[0]] }));
      say(id, what, r);
    }
  }
  /* the calls to the meet kit nothing here reached: said, never passed over */
  const seen = new Set(await p.evaluate(() => [...HV.sites])), src = require('fs').readFileSync(require('path').join(__dirname, '../../tipsey-delivery/public/game-logic.js'), 'utf8').split('\n'), calls = [];
  src.forEach((t, i) => { if(/[^.\w](fmMeetWalk|meetWalk)\(/.test(t) && !/^\s*(function|\*|\/\*)/.test(t)) calls.push(i + 1); });
  const left = calls.filter(n => !seen.has(n)); console.log(calls.length + ' calls to the meet kit, ' + (calls.length - left.length) + ' played here' + (PART[1] > 1 ? ' (this share)' : ''));
  if(SITES) for(const n of left) console.log('  not played: ' + n + '  ' + src[n - 1].trim().slice(0, 110));
  if(h.errs.length){ faults++; console.log('page errors', h.errs.slice(0, 5)); }
  console.log(faults ? 'FAIL ' + faults : 'PASS'); await h.close(); process.exit(faults ? 1 : 0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
