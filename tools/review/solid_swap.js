/* SOLID SWAP: every walk-in room's solids, checked for a runPiece solid laid on the wrong axis (its run along b given as a, or back) --
   the run's solids then cover a square across the room, an invisible block (Cove Creamery's banquette, 2026-12-12). Also lists
   zero-width solids and solids square on the diagonal (most of those are real round things). Usage: node tools/review/solid_swap.js */
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '../../tipsey-delivery/public');
const types = { '.html':'text/html', '.js':'application/javascript' };
const srv = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await browser.newPage({ viewport: { width: 1180, height: 820 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/game.html?hour=14`);
  await p.waitForFunction(() => typeof game !== 'undefined' && game.scene && game.scene.getScene('world') && game.scene.getScene('world').route, null, { timeout: 120000 });
  await p.mouse.click(590, 410);
  await p.waitForFunction(() => { const s = game.scene.getScene('world'); return s.state === 'play'; }, null, { timeout: 180000, polling: 500 });
  const r = await p.evaluate(() => {
    const out = [];
    for(const pk of POCKETS){ let items; try { items = LIB.collect(pk.name, (a, b, h) => ({ x: a - b, y: (a + b)/2 - h }), 1) || []; } catch(e){ out.push(pk.name+' ERR '+e.message); continue; }
      const sol = []; for(const it of items) for(const q of it.solids || []){ if(!q.poly || q.name==='wall') continue;
        sol.push({ n: q.name, bb: [Math.min(...q.poly.map(p=>p[0])), Math.max(...q.poly.map(p=>p[0])), Math.min(...q.poly.map(p=>p[1])), Math.max(...q.poly.map(p=>p[1]))] }); }
      const r = v => Math.round(v);
      for(const q of sol){ if(q.bb[1]-q.bb[0] < 1 || q.bb[3]-q.bb[2] < 1) out.push(pk.name+' | ZERO '+q.n+' a '+q.bb.slice(0,2).map(r)+' b '+q.bb.slice(2).map(r)); }
      for(const q of sol) if(Math.abs(q.bb[0]-q.bb[2])<1 && Math.abs(q.bb[1]-q.bb[3])<1) out.push(pk.name+' | SQUARE '+q.n+' '+q.bb.map(r));
      const g = new Map(); for(const q of sol){ const k = q.n+'|'+r(q.bb[2])+','+r(q.bb[3]); if(!g.has(k)) g.set(k, []); g.get(k).push(q); }
      for(const [k, L] of g){ if(L.length < 2) continue; const a0 = Math.min(...L.map(q=>q.bb[0])), a1 = Math.max(...L.map(q=>q.bb[1]));
        if(Math.abs(a0 - L[0].bb[2]) < 2 && Math.abs(a1 - L[0].bb[3]) < 2) out.push(pk.name+' | SWAP? '+k+' runs a '+r(a0)+'..'+r(a1)); }
      const g2 = new Map(); for(const q of sol){ const k = q.n+'|'+r(q.bb[0])+','+r(q.bb[1]); if(!g2.has(k)) g2.set(k, []); g2.get(k).push(q); }
      for(const [k, L] of g2){ if(L.length < 2) continue; const b0 = Math.min(...L.map(q=>q.bb[2])), b1 = Math.max(...L.map(q=>q.bb[3]));
        if(Math.abs(b0 - L[0].bb[0]) < 2 && Math.abs(b1 - L[0].bb[1]) < 2) out.push(pk.name+' | SWAP? (b) '+k+' runs b '+r(b0)+'..'+r(b1)); }
    }
    return { n: POCKETS.length, out };
  });
  console.log(JSON.stringify(r, null, 1));
  await browser.close(); srv.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
