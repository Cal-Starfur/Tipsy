const H=require('./harness.js');
/* THE BARE GROUND LEFT ALONG THE PLAN'S SHOP BLOCKS (Sir, 2026-12-31: "hunt down all these little blank type [lots] ... and get a count"): walks each shop
   block's edge and lists every stretch with no shop, wing or forecourt behind it. room: a shop fits (230 wide, 280 deep); shallow: as wide, less deep;
   small: 80-230 wide; slot: 20-80 between neighbours. --json <file> writes them: [hood, wide, deep, x, y, block]. */
(async()=>{const h=await H.open({});h.page.setDefaultNavigationTimeout(100000);await h.boot();
const r=await h.page.evaluate(()=>{const g=scn().route.grid,P=g.plan,t0=performance.now();delete P._homes;const N=planHomes(g),ms=Math.round(performance.now()-t0),parks=plBlocks(P).list.filter(b=>b.park||b.gap||b.edge),G=[];let shops=0,blocks=0,per=0;const noShop=[];
const svc=PLAN_SHOPS.svc.map(([x,y,l])=>{const r=l/2+20;return[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]]});
/* (the hoods' stations, each in the place of a shop or two, and a yard behind one) */
if(typeof STN_SITES!=='undefined')for(const S of STN_SITES){const q=p=>cvAt(S.F,p[0],p[1]);svc.push([[S.U[0],-345],[S.U[1],-345],[S.U[1],0],[S.U[0],0]].map(q));if(S.T.yard)svc.push(S.T.yard.map(q));if(S.T.hedge)svc.push([[S.U[1],-345],[S.T.hedge[1]+22,-280],[S.T.hedge[1]+22,-20],[S.U[1],0]].map(q))}
for(const rec of N.recs){if(!rec.homes.length||!rec.homes[0].shop)continue;blocks++;shops+=rec.homes.length;const b=rec.b,{at,LEN,inB}=planOutline(b,parks,P);per+=LEN;
const B=[];for(const s of rec.homes){const w=s.u.w,D=s.sh.dd*s.sc;B.push([[0,0],[w,0],[w,-D],[0,-D]].map(([a,c])=>[s.ux+s.e.dv.x*a+s.e.rv.x*c,s.uy+s.e.dv.y*a+s.e.rv.y*c]));for(const q of s.wings||[])B.push(q.quad);if(s.court)B.push(s.court.poly)}
const hit=(x,y)=>B.some(q=>indIn(q,x,y))||svc.some(q=>indIn(q,x,y));let cur=null;const st=5,n=Math.floor(LEN/st);const f=[];
for(let i=0;i<n;i++){const p=at(i*st),q=at(i*st+4),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l;let s=1;if(!indIn(b.poly,p[0]+nx*25,p[1]+ny*25))s=-1;const I=d=>[p[0]+nx*s*d,p[1]+ny*s*d];let d=0,bare=false;const a=I(25),c=I(60);
 bare=!hit(...a)&&!hit(...c)&&inB(...a)&&inB(...c)&&!planSurface(P,...c);if(bare)for(d=60;d<900&&inB(...I(d))&&!hit(...I(d));d+=10);f.push([bare,d,p,I])}
let s0=f.findIndex(q=>!q[0]);if(s0<0){noShop.push(b.key);continue}
for(let k=1;k<=n;k++){const q=f[(s0+k)%n];if(q[0]){cur=cur||{L:0,d:[],m:[]};cur.L+=st;cur.d.push(q[1]);cur.m.push(q[3](60))}else if(cur){if(cur.L>=20){const m=cur.m[cur.m.length>>1];cur.d.sort((a,b)=>a-b);G.push([rec.hood,cur.L,cur.d[cur.d.length>>1],Math.round(m[0]),Math.round(m[1]),b.key])}cur=null}}}
return{ms,shops,blocks,per:Math.round(per),noShop,G,miss:P._homeMiss}});
const j=process.argv.indexOf('--json');if(j>0)require('fs').writeFileSync(process.argv[j+1],JSON.stringify(r));
const T={},K=['room','shallow','small','slot'],kind=q=>q[1]>=230?(q[2]>=280?0:1):q[1]>=80?2:3,all=[0,0,0,0];for(const q of r.G){const t=T[q[0]]||(T[q[0]]={room:0,shallow:0,small:0,slot:0});t[K[kind(q)]]++;all[kind(q)]++}
console.table(T);console.log(r.shops+' shops on '+r.blocks+' blocks; bare stretches: '+K.map((k,i)=>k+' '+all[i]).join(', ')+'; '+Math.round(100*r.G.reduce((a,q)=>a+q[1],0)/r.per)+'% of the frontage');if(h.errs.length)console.log(h.errs);await h.close()})();
