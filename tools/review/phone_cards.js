/* THE PHONE CARD CHECK (Sir, 2026-12-29: "On the cell phone the text is writing over the characters"; "Rays bubble is still blocking on the
   cell phone"). A mission's speech card (hospSayCard) and Tipsey's answers (#docReply, #docNo) on a phone's screen (390 x 664, portrait),
   at views 1, 2 and 3, flat and up on the Heights' shelves (ground 0, 180, 360, 540), the speaker beside him on either side across the
   screen as meetWalk puts them. FAILS (exit 1) when the card or an answer is off the screen, the card covers the speaker or Tipsey,
   an answer covers Tipsey, the speaker's head and body, or the card, or the two answers overlap.

   node tools/review/phone_cards.js [--png dir]     --png: a screenshot of each case */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const i = process.argv.indexOf('--png'), PNG = i > 0 ? process.argv[i + 1] : null;
const SITES = [
  [null, 'Flats (start)'],
  ['NW_PLAN.start', 'Heights, the security post (180)'],
  [[1515, -5600], 'Heights, Elm Ct'],
  [[-282, -13700], 'Heights, top shelf (540)'],
  [[7016, -11900], 'Heights, east shelf (360)']
];
(async () => {
  const h = await H.open({ devvit: true, width: 390, height: 664 }); await h.boot(); const p = h.page;
  await p.mouse.click(195, 420);   // (past the title)
  await p.waitForFunction(() => { const s = game.scene.getScene('world'); return s.state === 'play'; }, null, { timeout: 180000, polling: 500 });
  await p.waitForTimeout(2000); await p.evaluate(() => { if(window.garageClose) garageClose(); });
  if(PNG) fs.mkdirSync(PNG, { recursive: true });
  const start = await p.evaluate(() => { const s = game.scene.getScene('world'); return [s.botX, s.botY]; });
  await H.standAt(p, start, -Math.PI/2, 1); await p.waitForTimeout(3000);   // (settled first: the camera's zoom still easing in moved the first case's card)
  const bad = []; let n = 0;
  for(const [spot, name] of SITES){
    for(const side of [1, -1]) for(const view of [1, 2, 3]){
      await H.standAt(p, spot || start, -Math.PI/2, view);
      /* (till the camera's zoom has eased in: on a slow machine the first case at each place was measured mid-zoom) */
      await p.evaluate(async () => { const s = game.scene.getScene('world'); let was = -1, still = 0;
        for(let i = 0; i < 400 && still < 10; i++){ await new Promise(r => requestAnimationFrame(r)); const k = s.W(s.botX, s.botY, s.botZ || 0), v = s.K*1e4 + k.x + k.y; still = Math.abs(v - was) < .5 ? still + 1 : 0; was = v; } });
      const r = await p.evaluate(async side => {
        const s = game.scene.getScene('world'), wait = ms => new Promise(r => setTimeout(r, ms));
        if(window.garageClose) garageClose(); s.ow.vel = 0;
        const sx = s.botX + 75*side, sy = s.botY - 75*side;   // (beside him across the screen: meetWalk's side by side)
        hospSayCard({ who: 'Phone Check, A Long Name And Place', say: 'Can you take this across town for me?', btn: 'On my way!',
          no: { btn: 'Not now', ok(){} }, ok(){}, at: () => ({ x: sx, y: sy, z: 0 }) });
        /* (till the answers are up and settled: their pop-in (dcPop, .22 s) scales them, and mid-pop they measure narrower than they stand) */
        for(let i = 0; i < 80 && document.getElementById('docReply').classList.contains('hidden'); i++) await wait(100);
        await wait(700);
        const q = id => { const e = document.getElementById(id); if(!e || e.classList.contains('hidden')) return null; const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
        const cv = s.game.canvas.getBoundingClientRect(), k = cv.width/s.scale.width, gz = s.botZ || 0;
        const P = (x, y, z) => { const w = s.W(x, y, z); return [cv.left + w.x*k, cv.top + w.y*k]; };
        const box = (x, y, z0, z1, hw) => { const f = P(x, y, z0), hd = P(x, y, z1); return { l: f[0] - hw*k, r: f[0] + hw*k, t: hd[1], b: f[1] }; };
        const head = box(sx, sy, gz + 70, gz + 180, 20), tip = box(s.botX, s.botY, gz + 10, gz + 85, 30);   // (the speaker's head and body above the knee; Tipsey's body, flag aside)
        const card = q('docCard'), rep = q('docReply'), no = q('docNo');
        const hit = (a, b) => !!(a && b) && a.l < b.r - 2 && a.r > b.l + 2 && a.t < b.b - 2 && a.b > b.t + 2;
        const off = a => !!a && (a.l < 0 || a.r > innerWidth || a.t < 0 || a.b > innerHeight);
        const f = [];
        if(!card || !rep || !no) f.push('missing: ' + ['card', 'answer', 'not now'].filter((_, i) => ![card, rep, no][i]).join(', '));
        for(const [nm, a] of [['card', card], ['answer', rep], ['not now', no]]){
          if(off(a)) f.push(nm + ' off the screen');
          if(hit(a, head)) f.push(nm + ' over the speaker');
          if(hit(a, tip)) f.push(nm + ' over Tipsey'); }
        if(hit(card, rep)) f.push('answer over the card'); if(hit(card, no)) f.push('not now over the card'); if(hit(rep, no)) f.push('answers overlap');
        return { gz, f };
      }, side);
      n++;
      const tag = `${name} view ${view} speaker ${side > 0 ? 'right' : 'left'} (ground ${r.gz})`;
      if(PNG) await p.screenshot({ path: path.join(PNG, `${n}_${name.replace(/\W+/g, '_')}_v${view}_${side > 0 ? 'R' : 'L'}.png`) });
      await p.evaluate(() => hospSayCard(null));
      if(r.f.length){ bad.push(tag + ': ' + r.f.join('; ')); console.log('FAULT', tag, r.f.join('; ')); } else console.log('ok   ', tag);
    }
  }
  if(h.errs.length) bad.push('page errors: ' + h.errs.join(' | '));
  await h.close();
  console.log(bad.length ? `FAIL: ${bad.length} of ${n} cases` : `PASS: ${n} cases`);
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
