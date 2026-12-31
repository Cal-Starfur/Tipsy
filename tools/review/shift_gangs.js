/* THE SHIFT GANGS' LINE-UP (SHIFT_GANGS, shiftGangMenu, shiftGangLook): every gang of the guard shifts in the new hoods, eight of its members
   rolled off its menu (seeds 0-7) stood in a row, one facing each (--faces to change it), so a gang can be looked at as a whole before its
   shift is built. Also fails if two of the eight come out the same look, or a member does not build or draws nothing.
   node tools/review/shift_gangs.js [--png dir] [--only gid,gid] */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const PNG = arg('--png'), ONLY = arg('--only');
(async () => {
  const h = await H.open(); await h.boot();
  const res = await h.page.evaluate(async ({ only, faces }) => {
    const sc = game.scene.getScene('world'), S = 3, FW = 70*S, CH = 150*S, FACES = faces.map(k => k*Math.PI);
    const gids = Object.keys(SHIFT_GANGS).filter(g => !only || only.includes(g)), out = [], N = 8;
    for(const gid of gids){ const G = SHIFT_GANGS[gid], n = N, W = n*FACES.length*FW + 40, Hh = CH + 70;
      Object.assign(sc, { camX: 0, camY: 0, camZ: 0, K: S }); sc._roomPerson = true;
      const g = sc.add.graphics(); g.fillStyle(0x24303c, 1); g.fillRect(0, 0, W, Hh);
      const names = [];
      const seen = new Set(); Array.from({ length: N }, (_, i) => ({ who: '#' + (i + 1) })).forEach((m, i) => { const L = shiftGangLook(gid, i);
        { const U = L && L.uniform || {}, t = JSON.stringify([L && L.shirt, L && L.pants, U, L && L.skin, L && L.hair, L && L.shoe, L && L.build && L.build.n]); if(seen.has(t)) out.push({ gid, who: m.who, fault: 'same as another' }); seen.add(t);
          m.who = U.face ? U.face.k : U.rubber ? U.rubber : U.gaiter ? 'gaiter' : '?'; }
        if(!L){ out.push({ gid, who: m.who, fault: 'no look' }); return; }
        g.fillStyle(i % 2 ? 0x2c3a48 : 0x30404e, 1); g.fillRect(20 + i*FACES.length*FW, 40, FACES.length*FW, CH + 10);
        FACES.forEach((th, f) => { sc.cx = 20 + (i*FACES.length + f)*FW + FW/2; sc.cy = 40 + CH - 14*S;
          sc.drawPersonHullBody(g, 0, 0, 0, th, L.build, L.skin, L.shirt, L.pants, L.hair, L.shoe, 0, false, 0, 0, null, L.uniform, false, { dress: L.dress }); });
        names.push([20 + i*FACES.length*FW + FACES.length*FW/2, m.who]); });
      g.generateTexture('__sg', W, Hh); g.destroy();
      const im = sc.textures.get('__sg').getSourceImage(), c = document.createElement('canvas'); c.width = W; c.height = Hh;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); sc.textures.remove('__sg');
      x.fillStyle = '#f2ead8'; x.font = 'bold 22px system-ui'; x.textAlign = 'left'; x.fillText(G.name + '  (' + G.shift + ')', 24, 28);
      x.font = '600 17px system-ui'; x.textAlign = 'center'; for(const [cx, t] of names) x.fillText(t, cx, Hh - 12);
      /* a member who drew nothing: the column all background */
      Array.from({ length: N }, (_, i) => ({ who: '#' + (i + 1) })).forEach((m, i) => { const d = x.getImageData(20 + i*FACES.length*FW, 40, FACES.length*FW, CH).data; let ink = 0;
        for(let k = 0; k < d.length; k += 16) if(Math.abs(d[k] - 0x2c) + Math.abs(d[k + 1] - 0x3a) > 40 && Math.abs(d[k] - 0x30) + Math.abs(d[k + 1] - 0x40) > 40) ink++;
        if(ink < 200) out.push({ gid, who: m.who, fault: 'draws nothing' }); });
      out.push({ gid, png: c.toDataURL('image/png') }); }
    return out; }, { only: ONLY ? ONLY.split(',') : null, faces: arg('--faces') ? JSON.parse(arg('--faces')) : [-0.25] });
  let bad = 0;
  for(const r of res){ if(r.fault){ bad++; console.log('FAULT', r.gid, r.who, r.fault); continue; }
    if(PNG){ fs.mkdirSync(PNG, { recursive: true }); fs.writeFileSync(path.join(PNG, r.gid + '.png'), Buffer.from(r.png.split(',')[1], 'base64')); } }
  const errs = h.errs || []; if(errs.length){ bad++; console.log('page errors', errs.slice(0, 3)); }
  console.log(bad ? 'FAIL' : 'PASS', res.filter(r => r.png).length, 'gangs'); await h.close(); process.exit(bad ? 1 : 0);
})();
