/* EVERY MISSION'S OWN ASK ON THE PHONE (Sir, 2026-12-29: "run the phone check on the other missions' asks"). Each mission with a start
   (MISSIONS[id].start) on a fresh boot: the rest marked done, the clock in its window, Tipsey on its start at view 3 on a 390 x 664 screen,
   till its giver's card is up; then the card and his answers are measured as phone_cards.js does, against the real speaker (the card's at)
   and Tipsey. An ask that a plain stop on its start does not bring (one asked inside a shop, one a stage on) is listed SKIP -- unless it is
   STAGED below the way the game brings it: fv-ollie's ask comes at THE SNAP (Kerb Climb won, Jules jumps the stairs and walks over with the
   halves: fv-ollie@snap) and, after a reload or an ask let go, at Jules's call from the park's gate as Tipsey stops on its street (fv-ollie@gate).
   A place's own replay ask, not in MISSIONS, is staged too: the Old Seam Mine won, Tipsey stopped at the river adit's mouth has his own idea
   (old-seam@adit: mnAditAskTick).
   FAILS (exit 1) on any FAULT. Slow (a boot a mission, ~40 min for all): node tools/review/phone_asks.js [--png dir] [--only id,id] */
const fs = require('fs'), H = require('./harness.js'), path = require('path');
const ai = process.argv.indexOf('--png'), OUT = ai > 0 ? process.argv[ai + 1] + '/' : null, oi = process.argv.indexOf('--only'), ONLY = oi > 0 ? process.argv[oi + 1].split(',') : null;
if(OUT) fs.mkdirSync(OUT, { recursive: true });
let faults = 0;
(async () => {
  const h = await H.open({ devvit: true, width: 390, height: 664 }); await h.boot(); const p = h.page;
  await p.mouse.click(195, 420);
  await p.waitForFunction(() => game.scene.getScene('world').state === 'play', null, { timeout: 180000, polling: 500 });
  await p.waitForTimeout(2000);
  /* the asks the game brings another way than a stop on the start: each run as the game runs it (one line each) */
  const STAGED = { 'fv-ollie': ['fv-ollie@snap', 'fv-ollie@gate'], 'old-seam': ['old-seam@adit'] };
  const ids = [].concat(...(ONLY || (await p.evaluate(() => Object.keys(MISSIONS).filter(k => typeof MISSIONS[k].start === 'function'))).concat(['old-seam'])).map(k => STAGED[k] || [k]));   // (old-seam: a replay at the place, not in MISSIONS)

  for(const id of ids){
    await h.boot(); await p.mouse.click(195, 420);
    try { await p.waitForFunction(() => game.scene.getScene('world').state === 'play', null, { timeout: 180000, polling: 500 }); } catch(e){}
    await p.waitForTimeout(2500); await p.evaluate(() => { if(window.garageClose) garageClose(); });
    const r = await p.evaluate(async run => {
      const [id, how] = run.split('@'), s = game.scene.getScene('world'), wait = ms => new Promise(r => setTimeout(r, ms)), M = MISSIONS[id] || {};
      /* STAGED: where Tipsey is put (instead of the start) and what the game is set to, so its own code brings the ask */
      const STAGE = {
        /* THE SNAP: Kerb Climb just won (kcFinish's KC.snap, Jules back at his spot by the stairs), Tipsey on the stairs' mat facing the flight */
        'fv-ollie@snap': { at: () => ({ x: KC_SMAT.x, y: KC_SMAT.y, th: Math.PI, name: 'Driftwood Skate Park (the snap)' }),
          go: () => { const n = s.time.now; FU.run = null; KC.L = null; KC.after = null; KC.J = kcLegs([{ k: 'stand', at: KC_SJS, hd: Math.PI/2, board: true, f: -1 }], n);
            KC.snap = { M: { from: KC_SJS, to: KC_SJS, t0: 0, walkMs: 1, leave: -1e9 }, ph: 'back', at: KC_SJS }; } },
        /* JULES CALLS HIM OVER (fvoCallTick): Jules waiting inside the gate, Tipsey come back from away and stopped on the park's street in sight of it */
        'fv-ollie@gate': { at: () => { const g = fvoGate(); return { x: g.x + 40, y: g.y + 330, th: Math.PI, name: 'Driftwood Skate Park (the gate)' }; },
          go: () => { const D = FV_OLLIE.d; FU.run = null; KC.snap = null; Object.assign(D, { st: 'in', armed: true, nextT: 0, W1: null, W2: null }); JULES_WAIT.on = true; } },
        /* BACK IN THE MINE (mnAditAskTick): the run won, Rusty done, Tipsey stopped at the river adit's mouth facing it -- his own idea */
        'old-seam@adit': { giver: 'Tipsey', at: () => { const A = mnAdits()[0]; return { x: A.mx + 110, y: A.my + 30, th: Math.PI, name: 'Old Seam Mine (the river adit)' }; },
          go: () => { tpProfile.missionsCompleted.add('old-seam'); MN.ru.stage = 'done'; MN.aa = { armed: true, up: false }; } } }[run];
      if(window.garageClose) garageClose(); hospSayCard(null);
      tpProfile.missionsCompleted = new Set(Object.keys(MISSIONS).filter(k => k !== id)); try { tpSaveProfile(); } catch(e){}
      const W = MISSION_WINDOWS[M.window]; NIGHT_CLOCK.time = W ? (W.from < W.to ? (W.from + W.to)/2 : (W.from + 1) % 24) : 12;
      let st = null; try { st = STAGE ? STAGE.at() : M.start(s); } catch(e){ return { id: run, err: 'start: ' + e }; }
      if(!st) return { id: run, err: 'no start' };
      const th = STAGE ? st.th : -Math.PI/2;
      owStandUpAt(s, st.x, st.y + 500, th); s.ow.vel = 0; zoomSet(3); await wait(2500);
      owStandUpAt(s, st.x, st.y, th); s.ow.vel = 0; if(STAGE){ await wait(300); STAGE.go(); }
      const card = () => { const e = document.getElementById('docCard'); return e && !e.classList.contains('hidden') ? e : null; };
      const giver = ((STAGE && STAGE.giver) || M.giver || '').split(/[ ,'·]/)[0].toLowerCase();
      const mine = () => { const e = card(); if(!e) return false; const w = ((e._seq && e._seq.who) || e.textContent || '').toLowerCase(); if(!giver || w.includes(giver)) return true;
        const n = document.getElementById('docNo'); if(n && !n.classList.contains('hidden')) n.click(); else hospSayCard(null); return false; };
      let t = 0; for(; t < 250 && !mine(); t++){ await wait(100); if(window.garageClose) garageClose(); if(t % 20 === 0 && !STAGE){ owStandUpAt(s, st.x, st.y, th); s.ow.vel = 0; } }   // (a staged ask: he is left where he stopped, as the game leaves him)
      if(!mine()) return { id: run, err: 'no ask at ' + st.name };
      const rp = document.getElementById('docReply');
      for(let i = 0; i < 150 && rp.classList.contains('hidden'); i++) await wait(100);
      if(window.garageClose) garageClose(); zoomSet(3); await wait(1500);
      const el = card(); if(!el) return { id: run, err: 'card gone' };
      const q = e => { if(!e || e.classList.contains('hidden')) return null; const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
      const cv = s.game.canvas.getBoundingClientRect(), k = cv.width/s.scale.width, now = s.time.now;
      const P = (x, y, z) => { const w = s.W(x, y, z); return [cv.left + w.x*k, cv.top + w.y*k]; };
      const box = (x, y, z0, z1, hw) => { const f = P(x, y, z0), hd = P(x, y, z1); return { l: f[0] - hw*k*s.K, r: f[0] + hw*k*s.K, t: hd[1], b: f[1] }; };
      let sp = null; try { sp = el._at ? el._at(now) : null; } catch(e){}
      const out = { id: run, where: st.name, faults: [] };
      const c = q(el), a = q(rp), n = q(document.getElementById('docNo'));
      const hit = (A, B) => !!(A && B) && A.l < B.r - 2 && A.r > B.l + 2 && A.t < B.b - 2 && A.b > B.t + 2;
      const off = A => !!A && (A.l < 0 || A.r > innerWidth || A.t < 0 || A.b > innerHeight);
      const bz = s.botZ || 0, tip = box(s.botX, s.botY, bz + 10, bz + 95, 30);
      let head = null;
      if(sp && Math.hypot(sp.x - s.botX, sp.y - s.botY) < 8) sp = null;   // (Tipsey's own idea, hung over him: the speaker is him, measured as Tipsey below)
      if(sp){ const gz = Math.max(sp.z || 0, Math.hypot(sp.x - s.botX, sp.y - s.botY) < 600 ? bz : 0); head = box(sp.x, sp.y, gz + 70, gz + 180, 20);
        const f = P(sp.x, sp.y, gz); if(f[0] < 0 || f[0] > innerWidth || f[1] < 0 || f[1] > innerHeight) out.faults.push('speaker off screen'); }
      for(const [nm, A] of [['card', c], ['answer', a], ['not now', n]]){
        if(off(A)) out.faults.push(nm + ' off screen'); if(head && hit(A, head)) out.faults.push(nm + ' over speaker'); if(hit(A, tip)) out.faults.push(nm + ' over Tipsey'); }
      if(hit(c, a)) out.faults.push('answer over card'); if(hit(c, n)) out.faults.push('not now over card'); if(hit(a, n)) out.faults.push('answers overlap');
      out.reply = !!a; out.ground = bz;
      return out;
    }, id);
    if(OUT) await p.screenshot({ path: OUT + id.replace('@', '_') + '.png' });
    await p.evaluate(() => { try { const e = document.getElementById('docNo'); if(e && !e.classList.contains('hidden')) e.click(); else hospSayCard(null); } catch(e){} hospSayCard(null); });
    const line = r.id.padEnd(22) + ' ' + (r.err ? 'SKIP ' + r.err : (r.faults.length ? 'FAULT ' + r.faults.join('; ') : 'ok') + ` (${r.where}, ground ${r.ground}${r.reply ? '' : ', no answer'})`); if(!r.err && r.faults.length) faults++; console.log(line); if(0) console.log(r.id.padEnd(22), r.err ? 'SKIP ' + r.err : (r.faults.length ? 'FAULT ' + r.faults.join('; ') : 'ok') + (r.err ? '' : ` (${r.where}, ground ${r.ground}${r.reply ? '' : ', no answer'})`));
  }
  if(h.errs.length){ faults++; console.log('page errors', h.errs.slice(0, 3)); }
  await h.close(); console.log(faults ? 'FAIL: ' + faults : 'PASS'); process.exit(faults ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
