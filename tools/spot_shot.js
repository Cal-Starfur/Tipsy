#!/usr/bin/env node
/* SPOT SHOT: a headless screenshot of the real game with Tipsy standing at a spot.
   The game opens on its splash card (the dark TIPSEY loader), which only goes away on a click or tap, so a shot taken
   from a plain page load shows the loader. This boots the built page, dismisses the splash with a click in the middle
   of the screen, waits until the world is in play, then stands Tipsy at the spot and shoots it.

   Usage:
     node tools/spot_shot.js --block 6,6 --edge 2 --along 1354 --out shot.png   (a spot out from a block's edge, street side)
     node tools/spot_shot.js --xy 22782,13248 --out shot.png                       (a world point)
     options: --hour 12 (the clock; default 12), --view 3 (the camera: 1 close, 3 widest; default 3), --out (default /tmp/spot_shot.png) */
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '../tipsey-delivery/public');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const HOUR = arg('--hour') || '12', OUT = arg('--out') || '/tmp/spot_shot.png', VIEW = +(arg('--view') || 3);
const BLOCK = arg('--block'), EDGE = arg('--edge'), ALONG = arg('--along') || '1354', XY = arg('--xy');
if(!BLOCK && !XY){ console.error('give --block i,j --edge e --along a, or --xy x,y'); process.exit(2); }
const types = { '.html':'text/html', '.js':'application/javascript', '.json':'application/json', '.png':'image/png', '.css':'text/css' };
const srv = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if(!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await browser.newPage({ viewport: { width: 1180, height: 820 } });
  await p.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/game.html?hour=${HOUR}`);
  await p.waitForFunction(() => typeof game !== 'undefined' && game.scene && game.scene.getScene('world') && game.scene.getScene('world').route, null, { timeout: 120000 });
  /* the splash card: a click in the middle starts the game; then wait for play */
  await p.mouse.click(590, 410);
  await p.waitForFunction(() => { const s = game.scene.getScene('world'); return s.state === 'play' && s.time.now > 20000; }, null, { timeout: 180000, polling: 500 });
  await p.waitForTimeout(3000);
  await p.mouse.click(590, 410);
  await p.evaluate(({ BLOCK, EDGE, ALONG, XY, VIEW }) => {
    const s = game.scene.getScene('world'); let q;
    if(BLOCK){ const [i, j] = BLOCK.split(',').map(Number), g = s.route.grid, blk = g.blockByIJ.get(i + ',' + j), e = blockEdgesOf(blk)[+EDGE];
      q = edgePt(e, +ALONG, 70); }
    else { const [x, y] = XY.split(',').map(Number); q = { x, y }; }
    if(typeof window.garageClose === 'function') window.garageClose();
    zoomSet(VIEW);
    owStandUpAt(s, q.x, q.y, Math.PI);
  }, { BLOCK, EDGE, ALONG, XY, VIEW });
  await p.waitForTimeout(10000);
  await p.screenshot({ path: OUT });
  console.log('saved', OUT);
  await browser.close(); srv.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
