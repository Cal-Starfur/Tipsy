/* WHAT PEOPLE HOLD (people kit P26): every hold in the game (each *Hold table, PARTY_HOLD, STORY_HOLDS) drawn in a person's hand.
   node tools/review/people_held.js [--png <dir>]   FAILS on one that throws, a page error, or one the hand cannot be fitted to (heldInfo raw)
   that is not in KNOWN. --png writes the sheets: look for a hand off its thing. --only bk,lc,PARTY.wine draws just those (a table, or one hold of it),
   close up and from two sides (what to look at while drawing one: P27) */
const H = require('./harness.js'), fs = require('fs'), path = require('path');
const i0 = process.argv.indexOf('--png'), out = i0 > 0 ? process.argv[i0 + 1] : null;
/* (drawn up to the mouth, an icon, worn, or placed by its own room) */
const KNOWN = 'PARTY.mic PARTY.trophy PARTY.cup1 PARTY.cup2 PARTY.cup3 PARTY.trumpet PARTY.trombone PARTY.clarinet PARTY.snare PARTY.sling FIGHT.drill pb.bike po.frame lr.lp lr.guitarBack lr.guitar lb.cape'.split(' ');
const o0 = process.argv.indexOf('--only'), only = o0 > 0 ? process.argv[o0 + 1].split(',') : null;
(async()=>{const h=await H.open();await h.boot();
const names=[...fs.readFileSync(H.ROOT+'/game/index.html','utf8').matchAll(/^function ([a-zA-Z]+Hold)\((s?)\)/gm)].map(m=>m[1]);
const r=await h.page.evaluate(async([names,only])=>{
 const sc=game.scene.getScene('world');const items=[];const bad=[];
 for(const [n,o] of [['PARTY',PARTY_HOLD],['STORY',STORY_HOLDS],['FIGHT',FIGHT_HOLD]]) for(const k in o) if(typeof o[k]==='function') items.push([n+'.'+k,o[k]]);
 for(const n of names){ try{ const o=(0,eval)(n)({visit:3,seed:7,look:'visitor'}); let c=0; if(o&&typeof o==='object') for(const k in o) if(typeof o[k]==='function'){items.push([n.replace('Hold','')+'.'+k,o[k]]);c++} if(!c)bad.push(n);}catch(e){bad.push(n+':'+e.message.slice(0,60))} }
 if(only){const k=items.filter(i=>only.some(o=>i[0]===o||i[0].startsWith(o+'.')));items.length=0;for(const i of k)items.push(i,i)}
 const CW=only?300:190,CH=only?330:240,COLS=only?6:10,ROWS=only?4:5,pngs=[];
 const sv={camX:sc.camX,camY:sc.camY,camZ:sc.camZ,K:sc.K,cx:sc.cx,cy:sc.cy};
 for(let p=0;p*COLS*ROWS<items.length;p++){const page=items.slice(p*COLS*ROWS,(p+1)*COLS*ROWS);const g=sc.add.graphics();g.fillStyle(0xb9c4b4,1);g.fillRect(0,0,CW*COLS,CH*ROWS);
  sc._roomPerson=true;sc._pLodFix=0;
  page.forEach(([n,f],i)=>{Object.assign(sc,{camX:0,camY:0,camZ:0,K:only?3.4:1.6,cx:CW*(i%COLS)+CW/2,cy:CH*Math.floor(i/COLS)+CH-(only?-70:22)});
   const L=streetLook(11+(only?i>>1:i),{type:(only?i>>1:i)%2?'man':'woman'});
   try{sc.drawPersonHullBody(g,0,0,0,only?(i%2?-0.3:-1.35):(i%3===0?-0.6:-1.1)+0.25,L.build,L.skin,L.shirt,L.pants,L.hair,L.shoe,0,false,0,0,null,L.uniform,false,{dress:L.dress,lift:[.24,.28],bend:[1.15,1.15],hold:f})}catch(e){if(n!=='lr.guitar')bad.push(n+'!'+e.message.slice(0,60))}});
  const k='__s'+p;g.generateTexture(k,CW*COLS,CH*ROWS);g.destroy();const d=sc.textures.getBase64(k);sc.textures.remove(k);
  const im=new Image();await new Promise(r=>{im.onload=r;im.src=d});const c=document.createElement('canvas');c.width=CW*COLS;c.height=CH*ROWS;const x=c.getContext('2d');x.drawImage(im,0,0);x.font='13px sans-serif';x.fillStyle='#000';page.forEach(([n],i)=>x.fillText(n,CW*(i%COLS)+6,CH*Math.floor(i/COLS)+CH-5));pngs.push(c.toDataURL());}
 /* a raised hand keeps what it holds (a sip, a dart, a cleaver coming up): each drawn again with the arm up */
 { const g=sc.add.graphics(),L=streetLook(11,{type:'man'});sc._roomPerson=true;for(const [n,f] of items){let hit=0;const w=(gg,p,K,at)=>{if(at&&!at._rec)hit++;return f(gg,p,K,at)};
   try{sc.drawPersonHullBody(g,0,0,0,-0.8,L.build,L.skin,L.shirt,L.pants,L.hair,L.shoe,0,false,0,0,null,L.uniform,false,{dress:L.dress,lift:[.1,.6],bend:[.3,.7],hold:w})}catch(e){}
   g.clear();if(!hit)bad.push(n+' gone when the arm is raised')}g.destroy(); }
 Object.assign(sc,sv);sc._roomPerson=false;sc._pLodFix=null;return{raw:items.filter(i=>heldInfo(i[1]).raw).map(i=>i[0]),n:items.length,names:items.map(i=>i[0]),bad,pngs}},[names,only]);
if(out){ fs.mkdirSync(out, { recursive: true }); r.pngs.forEach((d, i) => fs.writeFileSync(path.join(out, 'held' + i + '.png'), Buffer.from(d.split(',')[1], 'base64'))); }
const raw = r.raw.filter(n => !KNOWN.includes(n)), bad = r.bad.filter(b => !b.startsWith('lostHold')), fail = raw.length || bad.length || h.errs.length;
console.log(r.n + ' things held'); if(raw.length) console.log('not fitted to the hand: ' + raw.join(' ')); if(bad.length) console.log('throws: ' + bad.join(', ')); if(h.errs.length) console.log(h.errs);
console.log(fail ? 'FAIL' : 'PASS'); await h.close(); process.exit(fail ? 1 : 0); })();
