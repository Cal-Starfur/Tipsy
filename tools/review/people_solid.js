/* PEOPLE THROUGH THINGS, AND AT DOORS (Sir, 2026-12-26: "polish people in door ways including vehicle doors ... if they are going
   through walls or planters that's a big" fault). Every person the game lists (CITY_PEOPLE, every population), every frame, at
   spots round the city:
     solid   standing or walking where Tipsey could not go (owSpotClear: a wall, a planter, a bench, a car) -- other than a doorway
             (within 90 of a street door: MEET_DOOR's list) or a car's door while getting in or out (within 70 of a car)
     pop     someone who begins or ends near him (on screen) somewhere that is not a door, a car or the screen's edge
   Grouped by population. Usage: node tools/review/people_solid.js [--secs 40] [--spots a,b] [--json out.json] */
const H = require('./harness.js'), fs = require('fs');
const A = require('./actors.js');

function install(){
  const s = game.scene.getScene('world');
  if(window.__PS && window.__PS.off) window.__PS.off();
  const R = window.__PS = { frame: 0, who: new Map(), groups: {} };
  const D = meetDoors(s);
  const nearDoor = (x, y, r) => { for(const e of D) if(Math.abs(x - e.x) + Math.abs(y - e.y) < r) return true; return false; };
  const cars = () => { const L = []; try { for(const tr of s.trafficActive(s.time.now) || []){ const w = tr.wp || (tr.errand && errandPoseAt(tr, s.time.now)); if(w && isFinite(w.x)) L.push(w); } } catch(e){}
    try { const g = s.route.grid; for(const c of (g._kerbCars || [])) if(isFinite(c.x)) L.push(c); } catch(e){} return L; };
  /* what stands there (owSpotClear's own tests, less the crowd itself -- city furniture lists the people too): { what } or null */
  const solidAt = (x, y, r) => { const W = s.ow.world, g = s.route.grid;
    const b = W.solidAt(x, y, r); if(b) return b.type || 'block';
    if(harborBlocks(x, y, r)) return 'harbour edge';
    for(const h of W.hzNear(x, y)){ const hr = OW_HZ_R[h.type]; if(hr !== undefined && Math.hypot(x - h.wx, y - h.wy) < hr + r) return 'hz:' + h.type; }
    for(const cp of cityFurnitureNear(g, x, y, OW_CF_QUERY_R, [], true)){ if(cp.type === 'people') continue; const cr = OW_HZ_R[cp.type]; if(cr !== undefined && Math.hypot(x - cp.wx, y - cp.wy) < cr + r) return 'prop:' + cp.type; }
    for(const v of kerbCarsNear(g, W, x, y)){ if(Math.abs(x - v.x) + Math.abs(y - v.y) > CARC.len + 200) continue; const ap = carAxisPoint(v, v.fdir, x, y); if(Math.hypot(x - ap.x, y - ap.y) < OW_HZ_R.car + r) return 'parked car'; }
    return null; };
  const onScreen = (x, y) => { const q = s.W(x, y, 0), cm = s.cameras.main; const X = q.x - cm.scrollX, Y = q.y - cm.scrollY; return X > 60 && X < cm.width - 60 && Y > 80 && Y < cm.height - 40; };
  const onFrame = () => {
    const t = s.time.now; R.frame++;
    const C = R.frame % 3 === 0 ? cars() : R._cars || []; R._cars = C;
    const nearCar = (x, y, r) => { for(const c of C) if(Math.abs(x - c.x) + Math.abs(y - c.y) < r) return true; return false; };
    const seen = new Set(), idx = {};
    try { CITY_PEOPLE.each(s, t, p => {
      if(!p || p.hidden || !isFinite(p.x) || Math.abs(p.x) > 100000 || Math.abs(p.y) > 100000) return;
      if(p.vis && !p.vis()) return;
      const gname = p.group || '?', ik = gname + '|' + p.kind; idx[ik] = (idx[ik] || 0) + 1;
      const key = p.ref || (ik + '|' + idx[ik]); seen.add(key);
      const G = R.groups[gname] || (R.groups[gname] = { people: 0, frames: 0, solid: 0, solidPeople: new Set(), solidAt: [], pops: 0, popAt: [] });
      let w = R.who.get(key);
      if(!w){ w = { g: gname, x0: p.x, y0: p.y, n: 0, scr0: onScreen(p.x, p.y), door0: nearDoor(p.x, p.y, 110), car0: nearCar(p.x, p.y, 160), f0: R.frame }; R.who.set(key, w); G.people++; }
      w.n++; w.x = p.x; w.y = p.y; w.last = R.frame; G.frames++;
      const posed = p.sit || p.seated || p.lie || p.pose || p.z > 5;
      const what = !posed && R.frame % 2 === 0 && !nearDoor(p.x, p.y, 90) ? solidAt(p.x, p.y, 5) : null;
      if(what && !(what === 'parked car' && nearCar(p.x, p.y, 90) && false)){
        G.solid++; G.what = G.what || {}; G.what[what] = (G.what[what] || 0) + 1;
        if(!G.solidPeople.has(key)){ G.solidPeople.add(key); if(G.solidAt.length < 6) G.solidAt.push([Math.round(p.x), Math.round(p.y), what, p.moving ? 'walk' : 'stand']); }
      }
    }); } catch(e){}
    /* gone this frame: a pop if it was on screen and not at a door or a car (and began after the first second) */
    for(const [k, w] of R.who){ if(seen.has(k) || w.gone) continue; w.gone = true;
      const G = R.groups[w.g];
      const endPop = onScreen(w.x, w.y) && !nearDoor(w.x, w.y, 110) && !nearCar(w.x, w.y, 160);
      const startPop = w.f0 > 20 && w.scr0 && !w.door0 && !w.car0;
      if(endPop || startPop){ G.pops++; if(G.popAt.length < 6) G.popAt.push((startPop ? 'in@' + Math.round(w.x0) + ',' + Math.round(w.y0) : '') + (endPop ? ' out@' + Math.round(w.x) + ',' + Math.round(w.y) : '')); }
    }
  };
  game.events.on('postrender', onFrame);
  R.off = () => game.events.off('postrender', onFrame);
  return true;
}
function collect(){
  const R = window.__PS, out = {};
  for(const [g, G] of Object.entries(R.groups)) out[g] = { what: G.what || {}, people: G.people, frames: G.frames, solidPeople: G.solidPeople.size, solidFrames: G.solid, solidAt: G.solidAt, pops: G.pops, popAt: G.popAt };
  return { frames: R.frame, groups: out };
}
const SPOTS = A.SPOTS.concat([
  ['tea', `(() => { const pk = POCKETS.find(p => /Tidewater Tea/.test(p.name)); const d = pk && pocketOutsideDoor(pk); return d ? { x: d.x + d.ox*200, y: d.y + d.oy*200 } : null; })()`],
  ['motel', [25930, 18100]], ['terminal', [26550, 21400]]
]);
if(require.main === module){
  const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
  const secs = +arg('--secs', 40), sel = arg('--spots', null), jout = arg('--json', null);
  (async () => {
    const G = await H.open(), res = {};
    for(const [name, at] of SPOTS.filter(([n]) => !sel || sel.split(',').includes(n))){
      try { await G.boot(); await H.standAt(G.page, at, Math.PI, 2); await G.page.evaluate(install); await G.page.waitForTimeout(secs*1000);
        res[name] = await G.page.evaluate(collect); console.log(name, res[name].frames, 'frames');
      } catch(e){ console.log(name, 'ERR', String(e).slice(0, 200)); }
    }
    const T = {};
    for(const [spot, r] of Object.entries(res)) for(const [g, x] of Object.entries(r.groups || {})){
      const t = T[g] || (T[g] = { people: 0, solidPeople: 0, pops: 0, solidAt: [], popAt: [] });
      t.people += x.people; t.solidPeople += x.solidPeople; t.pops += x.pops;
      for(const a of x.solidAt) if(t.solidAt.length < 6) t.solidAt.push(spot + ':' + a.join(','));
      for(const a of x.popAt) if(t.popAt.length < 6) t.popAt.push(spot + ':' + a);
    }
    for(const [g, t] of Object.entries(T)) console.log(`${t.solidPeople || t.pops ? 'FAULT' : 'ok   '} ${g}: ${t.people} people, ${t.solidPeople} in a solid ${JSON.stringify(t.solidAt)}, ${t.pops} pops ${JSON.stringify(t.popAt)}`);
    if(jout) fs.writeFileSync(jout, JSON.stringify(res, null, 1));
    console.log('page errors', G.errs.length); for(const e of G.errs.slice(0, 5)) console.log('  ', e);
    await G.close();
  })();
}
module.exports = { install, collect, SPOTS };
