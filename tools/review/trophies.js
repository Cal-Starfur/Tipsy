/* THE TROPHY CHECK (docs/kits/trophies.md; Sir, 2026-12-23: every trophy is an item, never a cup). FAILS (exit 1) when a mission or a
   trophy gives no item (TR1), an item has no KEY_ITEMS row, no art or art another item already has (TR2, TR4), or the garage's shelves
   cannot hold them all (TR10: STASH_SHELF.things; one past its end is silently not drawn).

   node tools/review/trophies.js [--png dir]     --png: trophies.png, every item at both ends of its sway and at 34 px on the card's
                                                 cream (TR5, TR6: solid, readable small) */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const i = process.argv.indexOf('--png'), PNG = i > 0 ? process.argv[i + 1] : null;
(async () => {
  const m = fs.readFileSync(path.join(H.ROOT, 'game/index.html'), 'utf8').match(/^const STASH_SHELF = (\{[\s\S]*?\});/m);
  if(!m) throw new Error('STASH_SHELF not found in game/index.html');
  const slots = Function('return ' + m[1])().things.length;
  const h = await H.open(); await h.boot(); const p = h.page;
  const r = await p.evaluate(slots => {
    const bad = [], byAward = new Set(Object.keys(AWARDS)), used = new Map();
    /* a race or a challenge is a trophy whose progress turns on its own mission: tried on a record holding that mission alone */
    const awarded = id => TP_TROPHIES.some(t => { if(!byAward.has(t.id)) return false;
      try { const q = t.progress([], 0, new Set([id])), z = t.progress([], 0, new Set()); return q.current >= q.target && z.current < z.target; } catch(e){ return false; } });
    const ids = new Set([...Object.keys(MISSIONS), ...TP_SIDE_MISSIONS.filter(q => q.status === 'playable').map(q => q.id)]);   // (the stories, then the races and challenges)
    for(const id of ids) if(!KEEPSAKES[id] && !awarded(id)) bad.push('mission ' + id + ' gives no item (KEEPSAKES or AWARDS)');
    for(const t of TP_TROPHIES) if(!KEEPSAKE_OF[t.id]) bad.push('trophy ' + t.id + ' is still a cup (KEEPSAKES or AWARDS)');
    const items = [...Object.keys(KEEPSAKES).map(k => [k, KEEPSAKES[k].item]), ...Object.keys(AWARDS).map(k => [k, AWARDS[k]])];
    for(const [k, it] of items){ const c = KEY_ITEMS.find(q => q.id === it);
      if(!c){ bad.push(k + ': its item ' + it + ' has no KEY_ITEMS row'); continue; }
      if(!SHOP_ICONS[c.icon]) bad.push(k + ': ' + it + ' has no art (SHOP_ICONS.' + c.icon + ')');
      if(used.has(it)) bad.push(k + ': ' + it + ' is already ' + used.get(it) + "'s"); used.set(it, k); }
    /* on the shelf at once: all but the gold parcel (its own place) and one of the fire helmet and the hose nozzle (Open House swaps them) */
    const need = KEY_ITEMS.filter(c => !c.later).length - 2;   // (later: drawn and named, given by nothing yet)
    if(need > slots) bad.push('the shelves hold ' + slots + ' and there are ' + need + ': make room (STASH_SHELF.things)');
    return { bad, n: KEY_ITEMS.length, need, slots };
  }, slots);
  if(PNG){
    fs.mkdirSync(PNG, { recursive: true });
    await p.setViewportSize({ width: 1240, height: 900 });
    await p.evaluate(() => { const d = document.createElement('div'); d.id = 'trSheet';
      d.style.cssText = 'position:absolute;left:0;top:0;width:1240px;z-index:99999;background:#f0ece0;padding:12px;box-sizing:border-box;font:700 12px system-ui;color:#2e3138;display:grid;grid-template-columns:repeat(8,1fr);gap:6px;text-align:center';
      for(const c of KEY_ITEMS){ if(!SHOP_ICONS[c.icon]) continue;
        const e = document.createElement('div'), cv = document.createElement('canvas'); cv.width = 290; cv.height = 180; cv.style.cssText = 'width:145px;height:90px'; const x = cv.getContext('2d'); x.scale(2, 2);
        for(const [ph, X, s] of [[BEACON.sway, 30, .68], [-BEACON.sway, 82, .68], [.35, 126, .4]])
          for(const q of beaconPolys(c.icon, ph)){ x.beginPath(); q.pts.forEach((a, j) => x[j ? 'lineTo' : 'moveTo'](X + a.x*s, 46 + a.y*s)); x.closePath(); x.fillStyle = '#' + q.col.toString(16).padStart(6, '0'); x.fill(); }
        e.append(cv, document.createElement('br'), c.name); d.append(e); }
      document.body.append(d); });
    await (await p.$('#trSheet')).screenshot({ path: path.join(PNG, 'trophies.png') });
  }
  await h.close();
  for(const b of r.bad) console.log('  ' + b);
  console.log(r.n + ' items, ' + r.need + ' on the shelf at once, room for ' + r.slots);
  console.log(r.bad.length ? 'TROPHIES: FAIL (' + r.bad.length + ')' : 'TROPHIES: PASS');
  process.exit(r.bad.length ? 1 : 0);
})();
