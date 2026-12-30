/* THE WAYS PEOPLE WALK KEEP CLEAR OF WHAT STANDS THERE (Sir, 2026-12-30: "joggers running through the planters"): every fixed route of the almshouses',
   Ferris Field's and the community garden's people, the park's joggers and the boardwalk's, walked end to end with a body's radius against the
   collision world. Exits 1 where a field or park route runs through a bed, a fence, a bench. The boardwalk's are listed only: a lamp or a
   bin on a pavement is stepped round by the crowd. Run it after adding a route or building on ground people cross.
   node tools/review/folk_routes.js */
const H=require('./harness.js');
(async()=>{const h=await H.open({ width: 600, height: 400 });await h.boot();
for(let i=0;i<20;i++){if(await h.page.evaluate(()=>document.body.classList.contains('tpGarage'))){await h.page.evaluate(()=>window.garageClose());await h.page.waitForTimeout(1000);break;}await h.page.waitForTimeout(400);}
await H.standAt(h.page,[26380,9000],Math.PI,2);await h.page.waitForTimeout(800);
const r=await h.page.evaluate(()=>{const sc=game.scene.getScenes(true).find(s=>s.ow)||game.scene.scenes.find(s=>s.ow),W=sc.ow.world,G=sc.ow.grid||W.grid||sc._grid,R=13,out=[];
 const run=(set,name,seed,pts,off)=>{let bad=0,n=0,by={},first=null;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],L=Math.hypot(b.x-a.x,b.y-a.y),N=Math.max(1,Math.ceil(L/12));for(let k=0;k<N;k++){const x=a.x+(b.x-a.x)*k/N,y=a.y+(b.y-a.y)*k/N;n++;const s=W.solidAt(x,y,R);if(s){bad++;const t=s.garden?'garden':s.flowers?'flowers':s.name||s.type||'solid';by[t]=(by[t]||0)+1;if(!first)first=[Math.round(x),Math.round(y)];}}}
  out.push({set,name,seed:seed.toString(16),pct:+(100*bad/n).toFixed(1),by,first});};
 for(const p of almsFolkList()) if(!p.still) run('field',p.kind,p.seed,p.pts);
 const grid=G||sc.grid; const info={};
 try{for(const p of boardwalkStrollers(grid)) if(p.kind==='jogger') run('boardwalk',p.R?'jogger-pass':'jogger',p.seed,(p.R||p.lane).pts);}catch(e){info.bw=e.message}
 try{const t0=trClock?trClock(performance.now()):0;for(const w of parkWalkersOf(grid)) if(w.jog){let bad=0,n=0,by={},f=null;for(let t=0;t<240000;t+=60){const q=parkWalkRaw0(w,t0+t);if(!q)continue;n++;const s=W.solidAt(q.x,q.y,R);if(s){bad++;const k=s.name||s.type;by[k]=(by[k]||0)+1;f=f||[q.x|0,q.y|0]}}out.push({set:'park',name:'jogger',seed:w.seed.toString(16),pct:n?+(100*bad/n).toFixed(1):-1,by,first:f})}}catch(e){info.pk=e.message}
 return {info,total:out.length,bad:out.filter(o=>o.pct!==0),zones:Object.fromEntries([...new Set(out.map(o=>o.set))].map(s=>[s,out.filter(o=>o.set===s).length+' checked, '+out.filter(o=>o.set===s&&o.pct>0).length+' in solids']))};});
console.log(JSON.stringify(r.info),JSON.stringify(r.zones));for(const b of r.bad)console.log(JSON.stringify(b));console.log('errs',JSON.stringify(h.errs));const fail=r.info.bw||r.info.pk||r.bad.some(b=>b.set!=='boardwalk');console.log(fail?'FAIL: a route runs through something solid':'PASS');process.exit(fail?1:0)})().catch(e=>{console.log(e);process.exit(1)});
