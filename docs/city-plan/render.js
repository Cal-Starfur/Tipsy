(async()=>{const s=game.scene.getScene('world');
await new Promise(r=>{const t=setInterval(()=>{if(s.route&&s.route.grid){clearInterval(t);r()}},300)});
const grid=s.route.grid,P=grid.plan,B=BLOCK,D=HOUSE_DEPTH,SD=STORE_DEPTH,RR=B*STREETPLAN.ringR;
const L=plBlocks(P).list.filter(b=>!b.fair);   // (the fairgrounds and their car parks are drawn on their own, below; a block's number in the docs is b.num)
{const K=0.55,AX=harborGeo().head.x0,AY=-1720,KEEP=new Set(['light','islandBoat','ipStairs']);
 const XK=new Set(['x','x0','x1','RX','cx']),YK=new Set(['y','y0','y1','endY','cy']),LK=new Set(['r','R','L','len','rf','out','fx','kerbS','w','tower']);
 const sc=(o,d)=>{if(d>6||o==null)return o;if(Array.isArray(o))return o.map(v=>sc(v,d+1));if(typeof o!=='object')return o;const n={};for(const k in o){const v=o[k];
   if(typeof v==='number'){n[k]=XK.has(k)?AX+(v-AX)*K:YK.has(k)?AY+(v-AY)*K:LK.has(k)?v*K:v}else if(KEEP.has(k)&&d===0)n[k]=v;else if(k==='land'&&d===1)n[k]=v;else n[k]=sc(v,d+1)}return n};
 _harborGeo=null;const g0=harborGeo();window._hg0=g0;_harborGeo=sc(g0,0);
 const hf=harborFleet;harborFleet=function(){return hf.apply(this,arguments).map(b=>Object.assign({},b,{x:AX+(b.x-AX)*K,y:AY+(b.y-AY)*K,L:b.L*K}))};_hwFleet=null;}

{const t0=Date.now();while(Date.now()-t0<120000){const a=mapTerrain(grid),b=mapTopoOverlay(grid);if(a&&_mapTopo&&_mapTopo.done)break;await new Promise(r=>setTimeout(r,500))}}

const inPoly=(p,x,y)=>{let ins=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])ins=!ins;return ins};
const wet=(x,y)=>riverWaterAt(grid,x,y)||oceanWaterAt(grid,x,y);
let seed=1;const rng=()=>(seed=(seed*16807)%2147483647)/2147483647;const reseed=v=>{seed=(Math.abs(Math.round(v))%2147483646)+1};
const sep=(A,Bq)=>{for(const Q of [A,Bq])for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],nx=-(q[1]-p[1]),ny=q[0]-p[0];let a0=1e18,a1=-1e18,b0=1e18,b1=-1e18;for(const v of A){const d=v[0]*nx+v[1]*ny;a0=Math.min(a0,d);a1=Math.max(a1,d)}for(const v of Bq){const d=v[0]*nx+v[1]*ny;b0=Math.min(b0,d);b1=Math.max(b1,d)}if(a1<=b0+1||b1<=a0+1)return true}return false};
const cen=Q=>[Q.reduce((a,p)=>a+p[0],0)/Q.length,Q.reduce((a,p)=>a+p[1],0)/Q.length];
const STREETS=plKit(P).streets;const wMax=Math.max(...STREETS.map(S=>S.w));
/* ---------- 0. THE BLOCKS: hood, runs, thickness, shape, water ---------- */
for(const b of L){b.hood=(hoodAtWorld(b.cx,b.cy)||{}).n||'?';const fr=b.fr,n=fr.length;b.runs=[];if(!n)continue;
  let k0=fr.findIndex((e,i)=>fr[(i-1+n)%n].m1>100);if(k0<0)k0=0;
  for(let c=0;c<n;){const run=[];let i=(k0+c)%n;run.push(fr[i]);c++;while(c<n&&fr[i].m1<=100){i=(k0+c)%n;run.push(fr[i]);c++}b.runs.push(run)}
  let best=0,bx=b.cx,by=b.cy;for(let y=b.bb[1];y<b.bb[3];y+=50)for(let x=b.bb[0];x<b.bb[2];x+=50){if(!inPoly(b.poly,x,y))continue;let m=1e9;for(const e of fr){const dx=x-e.ox,dy=y-e.oy,t=Math.max(0,Math.min(e.len,dx*e.dv.x+dy*e.dv.y));m=Math.min(m,Math.hypot(dx-e.dv.x*t,dy-e.dv.y*t))}if(m>best){best=m;bx=x;by=y}}
  b.Wb=2*best;b.ix=bx;b.iy=by;let per=0;for(let k=0;k<b.poly.length;k++){const p=b.poly[k],q=b.poly[(k+1)%b.poly.length];per+=Math.hypot(q[0]-p[0],q[1]-p[1])}b.cmp=4*Math.PI*b.area/(per*per);
  let wd=1e9;for(const e of fr){const mx=e.ox+e.dv.x*e.len/2,my=e.oy+e.dv.y*e.len/2;for(let d=100;d<=900;d+=100)if(wet(mx+e.rv.x*d,my+e.rv.y*d)){wd=Math.min(wd,d);break}}b.wd=wd;
  b.ring=P.rings.some(([x,y])=>Math.hypot(b.cx-x,b.cy-y)<RR+B*0.9);}
/* LITTLE HARBOR'S INNER BASIN: the river widened between the hood's last bridges and the coast road, the blocks it takes out */
const RV=riverCourses()[0].map(([u,v])=>[u*B,v*B]);const rxAt=y=>{let best=RV[0];for(const p of RV)if(Math.abs(p[1]-y)<Math.abs(best[1]-y))best=p;return best[0]};
const BAS={y0:23.05*B,y1:26.0*B,hw:0.55*B};
const inBasin=(x,y)=>y>BAS.y0&&y<BAS.y1&&Math.abs(x-rxAt(y))<BAS.hw;
for(const b of L){let n=0,t=0;for(const p of b.poly){t++;if(inBasin(p[0],p[1]))n++}if(inBasin(b.cx,b.cy)||n>t*0.3)b.gone=true}
const BL=L.filter(b=>b.type!=='park'&&b.runs.length&&!b.gone);
const hoods=[...new Set(BL.map(b=>b.hood))].filter(h=>h!=='?'&&BL.filter(b=>b.hood===h).length>=6).sort();
const HC={};for(const h of hoods){const HB=BL.filter(b=>b.hood===h);HC[h]=[HB.reduce((a,b)=>a+b.cx,0)/HB.length,HB.reduce((a,b)=>a+b.cy,0)/HB.length]}
const dist=(b,p)=>Math.hypot(b.cx-p[0],b.cy-p[1]);
/* ---------- 1. HOOD CHARACTER: what each hood's blocks are ---------- */
/* downtown (A): the knot of big shop blocks round the north roundabout */
const deep=b=>b.Wb>=2*D+T2*2;
const cand=BL.filter(b=>b.type==='commercial'&&deep(b)&&b.cmp>0.55&&b.area>1.6e6);
for(const b of cand)b.nb=cand.filter(q=>Math.hypot(q.cx-b.cx,q.cy-b.cy)<B*2.2).length+b.area/4e6;
const core=cand.slice().sort((a,c)=>c.nb-a.nb)[0];
const DT=cand.filter(b=>Math.hypot(b.cx-core.cx,b.cy-core.cy)<B*3.6).sort((a,c)=>dist(a,[core.cx,core.cy])-dist(c,[core.cx,core.cy])).slice(0,16);
DT.forEach((b,i)=>{b.use=i<5?'tall':'tower'});
/* the hoods' looks: the unit a frontage is packed with */
const LOOK={
 'Old Town':{h:[0.8,0.8],s:[0.8,1]},'Palm Gardens':{h:[1.45,2.2]},'The Bluffs':{h:[1.35,1.9]},'Meridian Hts.':{h:[1,1]},
 'Sunset Terrace':{h:[1,1]},'Sugar Hill':{h:[0.95,1]},'Scooter Row':{h:[0.9,1]},'Market Dist.':{h:[0.9,1]},'Little Harbor':{h:[0.9,1]},'University':{h:[1,1]},'Warehouse Dist.':{h:[1,1]}};
const why={};
/* Warehouse District: its deep blocks are warehouses and yards, houses only on its thin blocks */
BL.filter(b=>b.hood==='Warehouse Dist.'&&!b.use&&deep(b)&&b.area>1.2e6).forEach((b,i)=>{if(b.type==='commercial'||i%3!==2)b.use='warehouse'});
why['Warehouse Dist.']='warehouses and loading yards on its deep blocks; houses only on the thin ones';
/* TIPSEY FLEET HEAVY YARD (Sir, 2026-12-21): the drive-through heavy fleet hall (FLEET_HALL_F4) takes the whole Warehouse District block
   between the Crate Yard and Kickstand Works, plb34512,32144, its yard driven through street to street. Drawn from the game's own frame. */
const FY=(()=>{const d=typeof FLEET_HALL_F4!=='undefined'?FLEET_HALL_F4:null;if(!d)return null;const b=BL.find(q=>inPoly(q.poly,d.plan.at[0],d.plan.at[1]));if(!b)return null;
  const was=b.use||b.type;b.use='fleet';const H=fleetHalls().find(h=>h.id==='F4'),F=d._frame;if(!H||!F)return {b,was};
  const hall=[[0,0],[d.W,0],[d.W,d.D],[0,d.D]].map(([a,q])=>{const w=H.toWorld(a,q);return [w.x,w.y]});
  const yards=F.ends.map(E=>{const r=Math.max(...E.s);return [[0,E.b0],[d.W,E.b0],[d.W,E.b0+E.dir*r],[0,E.b0+E.dir*r]].map(([a,q])=>{const w=H.toWorld(a,q);return [w.x,w.y]})});
  return {b,was,hall,yards}})();
/* Little Harbor: blocks on the water are the waterfront -- boathouses, the fish market, chandlers */
BL.filter(b=>b.hood==='Little Harbor'&&!b.use&&(b.wd<=500||b.poly.some(p=>Math.abs(p[0]-rxAt(p[1]))<BAS.hw+700&&p[1]>BAS.y0-300&&p[1]<BAS.y1))).forEach(b=>b.use='dock');why['Little Harbor']='an inner basin up the river and a harbour at its mouth: quays, slips, boathouses, the fish market';
/* University: a campus of the biggest blocks round its middle, halls on a green; dorms beside it */
{const H=BL.filter(b=>b.hood==='University'&&!b.use&&deep(b)).sort((a,c)=>dist(a,HC['University'])-dist(c,HC['University']));H.slice(0,6).forEach(b=>b.use='campus');H.slice(6,9).forEach(b=>b.use='dorm');}
why['University']='a campus of six blocks (halls round a green) and three blocks of dorms';
/* Market District: two whole-block market halls */
BL.filter(b=>b.hood==='Market Dist.'&&!b.use&&b.type==='commercial'&&deep(b)).sort((a,c)=>c.area*c.cmp-a.area*a.cmp).slice(0,2).forEach(b=>b.use='market');why['Market Dist.']='two covered market halls, each a whole block';
/* Meridian Heights: apartment blocks, mid-rise round a court */
BL.filter(b=>b.hood==='Meridian Hts.'&&!b.use&&b.type==='housing'&&deep(b)).sort((a,c)=>c.area-a.area).slice(0,8).forEach(b=>b.use='apts');why['Meridian Hts.']='eight blocks of mid-rise apartments round a court; houses elsewhere';
/* Sugar Hill: beach shops on the blocks nearest the water */
BL.filter(b=>b.hood==='Sugar Hill'&&!b.use&&b.wd<=600).forEach(b=>{b.beach=true});why['Sugar Hill']='Sugar Hill (Sir, 2026-12-26; was Boardwalk, which moves to the coast)';
why['Old Town']='narrow old shopfronts and cottages, packed closer';why['Palm Gardens']='villas: wide houses with big gaps between';why['The Bluffs']='big hillside houses, spaced out';
why['Sunset Terrace']='plain houses and corner shops';why['Scooter Row']='downtown: the towers round the north roundabout';
/* mid-rise pair in each hood away from downtown */
for(const h of hoods)cand.filter(b=>b.hood===h&&!b.use&&Math.hypot(b.cx-core.cx,b.cy-core.cy)>B*5).sort((a,c)=>c.area*c.cmp-a.area*a.cmp).slice(0,2).forEach(b=>b.use='mid');
/* ---------- 2. SERVICES (whole blocks) ---------- */
const svc=[];
/* city hall: the downtown block nearest the roundabout's middle that is not one of the five tallest -> its civic square */
{const r=P.rings.slice().sort((a,c)=>Math.hypot(a[0]-core.cx,a[1]-core.cy)-Math.hypot(c[0]-core.cx,c[1]-core.cy))[0];const ch=DT.filter(b=>b.use==='tower').sort((a,c)=>dist(a,r)-dist(c,r))[0];if(ch){ch.use='cityhall';svc.push({k:'City Hall',b:ch})}
 /* two parking garages downtown */
 DT.filter(b=>b.use==='tower').slice(-2).forEach(b=>{b.use='garage'})}
/* the hospital: the biggest compact free block in the south, far from the Flats' Teaching Hospital */
{const MY=BL.reduce((a,b)=>a+b.cy,0)/BL.length;const h=BL.filter(b=>!b.use&&deep(b)&&b.cmp>0.6&&b.cy>MY).sort((a,c)=>c.area*c.cmp-a.area*a.cmp)[0];if(h){h.use='hospital';svc.push({k:'General Hospital',b:h})}}
/* a school a hood: the free deep compact housing block nearest its middle */
for(const h of hoods){const b=BL.filter(b=>b.hood===h&&!b.use&&b.type==='housing'&&deep(b)&&b.cmp>0.5).sort((a,c)=>dist(a,HC[h])-dist(c,HC[h]))[0];if(b){b.use='school';svc.push({k:'School',b})}}
/* ---------- packing ---------- */
const units=[],stat={};for(const h of hoods)stat[h]={house:0,shop:0,blocks:0};
const UK={house:{d:D},shop:{d:SD},warehouse:{d:460,w:[560,820],g:[60,140]},dock:{d:340,w:[360,520],g:[80,200]},apts:{d:400,w:[480,640],g:[90,160]},hall:{d:420,w:[420,620],g:[160,260]},dorm:{d:320,w:[380,520],g:[100,180]}};
const runGeo=run=>{const pts=[[run[0].ox,run[0].oy]],nrm=[];let len=0;const cum=[0];for(const e of run){pts.push([e.ox+e.dv.x*e.len,e.oy+e.dv.y*e.len]);len+=e.len;cum.push(len);nrm.push(e.rv)}
  let turn=0;for(let i=1;i<run.length;i++)turn+=Math.abs(Math.atan2(run[i-1].dv.x*run[i].dv.y-run[i-1].dv.y*run[i].dv.x,run[i-1].dv.x*run[i].dv.x+run[i-1].dv.y*run[i].dv.y));
  const at=a=>{let i=1;while(i<cum.length-1&&cum[i]<a)i++;const f=(a-cum[i-1])/((cum[i]-cum[i-1])||1);return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f,nrm[i-1]]};
  return {pts,len,at,turn,m0:run[0].m0,m1:run[run.length-1].m1}};
const quadOn=(b,G,a0,a1,dep)=>{const A=G.at(a0),Bp=G.at(a1),M=G.at((a0+a1)/2);let ux=Bp[0]-A[0],uy=Bp[1]-A[1];const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;let nx=-uy,ny=ux;if(nx*M[2].x+ny*M[2].y>0){nx=-nx;ny=-ny}
  let off=0;for(const q of [A,Bp,M])off=Math.min(off,(q[0]-A[0])*nx+(q[1]-A[1])*ny);const ox=A[0]+nx*off,oy=A[1]+ny*off;
  const Q=[[ox,oy],[ox+ux*l,oy+uy*l],[ox+ux*l+nx*dep,oy+uy*l+ny*dep],[ox+nx*dep,oy+ny*dep]];
  const ok=Q.every(p=>{const sa=Math.sign((p[0]-ox)*ux+(p[1]-oy)*uy-l/2);return inPoly(b.poly,p[0]+nx*3-ux*3*sa,p[1]+ny*3-uy*3*sa)})&&inPoly(b.poly,ox+ux*l/2+nx*dep,oy+uy*l/2+ny*dep)&&!wet(ox+ux*l/2+nx*dep/2,oy+uy*l/2+ny*dep/2);
  return ok?{Q,ux,uy,nx,ny,mid:[ox+ux*l/2,oy+uy*l/2],l}:null};
const pack=(use,len,lk)=>{const U=[];if(use==='shop'){const avg=T2*2.2*(lk&&lk.s?lk.s[0]:1);const n=Math.max(1,Math.round(len/avg));const raw=[];for(let i=0;i<n;i++)raw.push(0.8+rng()*0.4);const sm=raw.reduce((a,b)=>a+b,0);let c=0;for(const r of raw){const w=len*r/sm;U.push([c,w]);c+=w}return U}
  let w0,w1,g0,g1;if(use==='house'){const k=lk?lk.h:[1,1];w0=T2*2.4*k[0];w1=T2*4.2*k[0];g0=T2*0.5*k[1];g1=T2*1.1*k[1]}else{const K=UK[use];[w0,w1]=K.w;[g0,g1]=K.g}
  let c=rng()*(g1-g0)*0.5;while(true){const w=w0+rng()*(w1-w0);if(c+w>len)break;U.push([c,w]);c+=w+g0+rng()*(g1-g0)}
  const sl=(len-(U.length?U[U.length-1][0]+U[U.length-1][1]:0))/2;return U.map(([a,w])=>[a+sl,w])};
const WHOLE=new Set(['tall','tower','cityhall','garage','hospital','school','market','campus','mid','fleet']);
for(const b of BL){const st=stat[b.hood];if(st)st.blocks++;
  if(WHOLE.has(b.use)&&b.use!=='campus')continue;
  const lk=LOOK[b.hood];const base=b.use==='warehouse'?'warehouse':b.use==='apts'?'apts':b.use==='dorm'?'dorm':b.use==='campus'?'hall':b.type==='commercial'?'shop':'house';
  const dep0=UK[base].d;
  if(b.Wb<dep0*1.3&&base!=='hall'){b.use=b.use||(b.Wb<dep0*0.8?'greenway':'plaza');continue}
  const thin=b.Wb<2*dep0+T2*2;b.thin=thin;
  const rl=r=>r.reduce((a,e)=>a+e.len,0)-r[0].m0-r[r.length-1].m1;
  const RUNS=thin?[b.runs.slice().sort((a,c)=>rl(c)-rl(a))[0]]:b.runs;
  b.placed=[];b.G=[];
  for(const run of RUNS){const G=runGeo(run);b.G.push(G);let use=base;
    /* the waterfront: a dock block's run that faces the water is boathouses */
    if(b.use==='dock'){const M=G.at(G.len/2);let w=false;for(let d=100;d<=900;d+=100){const x=M[0]+M[2].x*d,y=M[1]+M[2].y*d;if(wet(x,y)||inBasin(x,y))w=true}use=w?'dock':base}
    const dep=UK[use].d,m0=Math.max(G.m0,dep+T2*0.3-(G.m0<100?dep:0)),m1=Math.max(G.m1,dep+T2*0.3-(G.m1<100?dep:0));
    const cx0=!thin&&G.m0>100?dep+T2*0.3:0,cx1=!thin&&G.m1>100?dep+T2*0.3:0;const use0=G.len-G.m0-G.m1-cx0-cx1;if(use0<T2*2)continue;
    const a00=G.m0+cx0;
    reseed(b.cx*7+b.cy*13+G.len);
    for(const [a,w] of pack(use,use0-T2*0.6,lk)){const q=quadOn(b,G,a00+a,a00+a+w,dep);if(!q)continue;if(b.placed.some(p=>!sep(p,q.Q)))continue;
      b.placed.push(q.Q);const o=Object.assign(q,{use:use==='house'?(b.beach?'house':'house'):use==='shop'?(b.beach?'beach':'shop'):use,hood:b.hood,blk:b,curve:G.turn>0.25});units.push(o);
      if(st){if(use==='shop')st.shop++;else if(use==='house')st.house++;else st[use]=(st[use]||0)+1}}}
  if(!b.placed.length&&!b.use)b.use='plaza';}
/* ---------- 4. CORNER BUILDINGS: the corner square of a deep block, an L of its two fronts ---------- */
const corners=[];
for(const b of BL){if(!b.G||b.G.length<2||b.thin||WHOLE.has(b.use))continue;
  for(let i=0;i<b.runs.length;i++){const r1=b.runs[i],r2=b.runs[(i+1)%b.runs.length];const e1=r1[r1.length-1],e2=r2[0];if(e1.m1<100)continue;
    const P0=[e1.ox+e1.dv.x*e1.len,e1.oy+e1.dv.y*e1.len];const cr=e1.dv.x*e2.dv.y-e1.dv.y*e2.dv.x,dt=e1.dv.x*e2.dv.x+e1.dv.y*e2.dv.y;const ang=Math.atan2(cr,dt);
    if(Math.abs(ang)<0.5||Math.abs(ang)>2.2)continue;   // (a corner that turns between ~30 and ~125 degrees)
    const shop=b.type==='commercial'||b.use==='warehouse',dep=shop?SD:D,k=dep*1.05;
    /* the corner point of the two fronts (the kerb's round between them cut off) */
    const n1={x:-e1.rv.x,y:-e1.rv.y},n2={x:-e2.rv.x,y:-e2.rv.y};
    const C0=[P0[0]-e1.dv.x*e1.m1*0.1,P0[1]-e1.dv.y*e1.m1*0.1];
    const Q=[[C0[0]-e1.dv.x*(k+e1.m1*0.6),C0[1]-e1.dv.y*(k+e1.m1*0.6)],C0,[e2.ox+e2.dv.x*(e2.m0*0.1),e2.oy+e2.dv.y*(e2.m0*0.1)],[e2.ox+e2.dv.x*(k+e2.m0*0.6),e2.oy+e2.dv.y*(k+e2.m0*0.6)]];
    const q4=[Q[3][0]+n2.x*k,Q[3][1]+n2.y*k],q5=[Q[0][0]+n1.x*k,Q[0][1]+n1.y*k];const poly=[Q[0],Q[1],Q[2],Q[3],q4,[(q4[0]+q5[0])/2+(n1.x+n2.x)*k*0.1,(q4[1]+q5[1])/2+(n1.y+n2.y)*k*0.1],q5];
    const ok=poly.every(p=>inPoly(b.poly,p[0]+(n1.x+n2.x)*4,p[1]+(n1.y+n2.y)*4));
    const conv=[Q[0],Q[3],q4,q5];if(!ok||b.placed.some(p=>!sep(p,[Q[0],Q[1],q5])&&!sep(p,[Q[1],Q[2],Q[3]])&&!sep(p,conv)))continue;
    if(b.placed.some(p=>!sep(p,[Q[0],Q[1],Q[2],Q[3]].concat([]))&&!sep(p,conv)))continue;
    b.placed.push(conv);corners.push({poly,shop,hood:b.hood,blk:b});if(stat[b.hood])stat[b.hood].corner=(stat[b.hood].corner||0)+1}}
/* ---------- 3. PARKING behind the shops: a lot in a shop block's middle, if the backs leave room ---------- */
const lots=[];
for(const b of BL){if(b.type!=='commercial'||!b.G||b.thin||WHOLE.has(b.use)||b.use==='warehouse')continue;const room=b.Wb-2*SD;if(room<420)continue;
  const G=b.G.slice().sort((a,c)=>c.len-a.len)[0],M=G.at(G.len/2);let ux=M[2].y,uy=-M[2].x;const w=Math.min(G.len*0.45,900),d=Math.min(room-140,520);
  const Q=[[b.ix-ux*w/2-M[2].x*d/2,b.iy-uy*w/2-M[2].y*d/2],[b.ix+ux*w/2-M[2].x*d/2,b.iy+uy*w/2-M[2].y*d/2],[b.ix+ux*w/2+M[2].x*d/2,b.iy+uy*w/2+M[2].y*d/2],[b.ix-ux*w/2+M[2].x*d/2,b.iy-uy*w/2+M[2].y*d/2]];
  if(!Q.every(p=>inPoly(b.poly,p[0],p[1]))||b.placed.some(p=>!sep(p,Q)))continue;b.placed.push(Q);lots.push({Q,hood:b.hood,blk:b});if(stat[b.hood])stat[b.hood].lot=(stat[b.hood].lot||0)+1;
  /* 5. its SERVICE LANE: from the lot out to the nearest gap in the shop row to a street */
  let bestP=null,bd=1e9;for(const G2 of b.G){for(let a=G2.m0+60;a<G2.len-G2.m1-60;a+=40){const p=G2.at(a);const seg=[[p[0],p[1]],[p[0]-p[2].x*SD*1.2,p[1]-p[2].y*SD*1.2]];
    const lane=[[seg[0][0]-p[2].y*45,seg[0][1]+p[2].x*45],[seg[0][0]+p[2].y*45,seg[0][1]-p[2].x*45],[seg[1][0]+p[2].y*45,seg[1][1]-p[2].x*45],[seg[1][0]-p[2].y*45,seg[1][1]+p[2].x*45]];
    if(b.placed.some(q=>q!==Q&&!sep(q,lane)))continue;const dd=Math.hypot(p[0]-b.ix,p[1]-b.iy);if(dd<bd){bd=dd;bestP=p}}}
  if(bestP){const c=cen(Q);lots[lots.length-1].lane=[[bestP[0],bestP[1]],[c[0],c[1]]]}}
/* ---------- 2b. FRONTAGE SERVICES: a fire station, police and a post office in each hood, in place of the shops or houses there ---------- */
const swap=(h,kind,pref,frac)=>{const used=new Set(svc.filter(q=>q.u).map(q=>q.u.blk));const C=HC[h];
  const cs=units.filter(u=>u.hood===h&&!u.svc&&pref(u)&&!used.has(u.blk)&&u.l>=T2*2.6);if(!cs.length)return null;
  /* near the hood's middle (frac: how far out, of the hood's reach), on a block of its own, the same kind's neighbours far off */
  const R=Math.max(...BL.filter(b=>b.hood===h).map(b=>dist(b,C)));
  const sc=u=>{const d=Math.hypot(u.mid[0]-C[0],u.mid[1]-C[1]);const o=Math.min(...svc.filter(q=>q.k===kind&&q.u).map(q=>Math.hypot(q.u.mid[0]-u.mid[0],q.u.mid[1]-u.mid[1])).concat([9e9]));return -Math.abs(d-R*frac)-(o<B*3?B*4:0)+u.l*0.5};
  const best=cs.sort((a,c)=>sc(c)-sc(a))[0];best.svc=kind;svc.push({k:kind,u:best,hood:h});return best};
for(const h of hoods){swap(h,'Fire',u=>u.use==='shop'||u.use==='house'||u.use==='warehouse',0.35);swap(h,'Police',u=>u.use==='shop'||u.use==='house',0.25);swap(h,'Post',u=>u.use==='shop',0.1);}
/* ---------- 6. WALK-INS and PICKUPS: shops spread across each hood ---------- */
for(const h of hoods){const S=units.filter(u=>u.hood===h&&!u.svc&&(u.use==='shop'||u.use==='beach'));const pick=(n,k)=>{const got=[];for(let i=0;i<n&&S.length;i++){let bu=null,bd=-1;for(const u of S){if(u.tag)continue;const d=Math.min(...units.filter(q=>q.tag).map(q=>Math.hypot(q.mid[0]-u.mid[0],q.mid[1]-u.mid[1])).concat([3e5]))+u.l*2;if(d>bd){bd=d;bu=u}}if(!bu)break;bu.tag=k;got.push(bu)}return got};
  pick(6,'walk');pick(10,'pick');}
/* ---------- 7. PARKS: trees round the edge, a path loop with benches ---------- */
const parks=L.filter(b=>b.type==='park').map(b=>{const P2=b.poly;const ins=(d)=>{const o=[];for(let k=0;k<P2.length;k++){const p=P2[k];const c=[b.cx,b.cy];const l=Math.hypot(c[0]-p[0],c[1]-p[1])||1;o.push([p[0]+(c[0]-p[0])/l*Math.min(d,l*0.45),p[1]+(c[1]-p[1])/l*Math.min(d,l*0.45)])}return o};
  const along=(poly,step)=>{const o=[];let acc=0;for(let k=0;k<poly.length;k++){const p=poly[k],q=poly[(k+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let a=(step-acc)%step;a<l;a+=step)o.push([p[0]+(q[0]-p[0])*a/l,p[1]+(q[1]-p[1])*a/l]);acc=(acc+l)%step}return o};
  const edge=ins(170),path=ins(Math.min(520,Math.sqrt(b.area)*0.22));return {b,trees:along(edge,240),path,benches:along(path,620),hood:(hoodAtWorld(b.cx,b.cy)||{}).n}});

/* ---------- THE SEAFRONT (the new Boardwalk) and THE HARBOUR ---------- */
const SH=[];for(let x=-1*B;x<=36*B;x+=B/4){let y=25.9*B;while(y<34*B&&!oceanWaterAt(grid,x,y))y+=30;SH.push([x,y])}
const shAt=x=>{const i=Math.max(0,Math.min(SH.length-2,Math.floor((x-SH[0][0])/(B/4))));const a=SH[i],c=SH[i+1],f=(x-a[0])/(c[0]-a[0]);return a[1]+(c[1]-a[1])*f};
const RX=rxAt(27*B),HB0=RX-2.1*B,HB1=RX+2.1*B;   // the harbour's reach along the coast
const CITYS=26.0*B+ROAD_HALF+SIDEWALK_W;          // the city's south street, its far kerb
const SEA={x0:0.3*B,x1:34.8*B};
const segsX=[[SEA.x0,HB0],[HB1,SEA.x1]];
const band=(f0,f1,x0,x1)=>{const top=[],bot=[];for(let x=x0;x<=x1;x+=B/8){top.push([x,f0(x)]);bot.unshift([x,f1(x)])}return top.concat(bot)};
/* the lagoon's east stretch: the shore read there is the lagoon's edge; past it a sandbar */
const seaUnits=[],seaBlocks=[];
const sf=x=>shAt(x);
const lanes=[];
for(const [x0,x1] of segsX){
  const nB=Math.max(1,Math.round((x1-x0)/(1.35*B)));const w=(x1-x0)/nB;
  for(let k=0;k<nB;k++){const a=x0+k*w+ (k?ROAD_HALF*0.6:0),c=x0+(k+1)*w-(k<nB-1?ROAD_HALF*0.6:0);if(k)lanes.push(x0+k*w);
    const deep=sf((a+c)/2)-CITYS;
    if(deep>1.9*B){
      /* inner row (houses and shops on the city street) | Shore Road | seafront row (hotels, cafes, beach shops) | the boardwalk | the sand */
      seaBlocks.push({kind:'inner',poly:band(x=>CITYS,x=>sf(x)-1.45*B,a,c)});
      seaBlocks.push({kind:'front',poly:band(x=>sf(x)-0.98*B,x=>sf(x)-0.52*B,a,c)});
    } else seaBlocks.push({kind:'front',poly:band(x=>CITYS,x=>sf(x)-0.52*B,a,c)});
  }}
const ROADS=[];for(const [x0,x1] of segsX){if(sf((x0+x1)/2)-CITYS>1.9*B){const p=[];for(let x=x0;x<=x1;x+=B/8)p.push([x,sf(x)-1.215*B]);ROADS.push(p)}}
/* units along each block's fronts */
for(const sb of seaBlocks){const P2=sb.poly,n=P2.length/2,top=P2.slice(0,n),bot=P2.slice(n).reverse();
  const row=(line,face,use,w0,w1,g,d)=>{let x=line[0][0]+120;const xe=line[line.length-1][0]-120;reseed(x+face*7+sb.poly[0][1]);
    while(true){const w=w0+rng()*(w1-w0);if(x+w>xe)break;const ya=line.reduce((a,p)=>Math.abs(p[0]-x)<Math.abs(a[0]-x)?p:a)[1],yb=line.reduce((a,p)=>Math.abs(p[0]-x-w)<Math.abs(a[0]-x-w)?p:a)[1];
      seaUnits.push({use,Q:[[x,ya],[x+w,yb],[x+w,yb+face*d],[x,ya+face*d]]});x+=w+g*(0.5+rng())}};
  if(sb.kind==='front'){row(bot,-1,'beach',T2*2.4,T2*4.6,T2*0.6,330);row(top,1,'hotel',T2*5,T2*7,T2*1.2,300)}
  else{row(top,1,'house',T2*2.4,T2*4,T2*0.8,D);row(bot,-1,'shop',T2*2.2,T2*3,T2*0.2,SD)}}
const pierX=11.3*B;
const overlay=(c,T,SC,focus)=>{if(focus&&focus!=='SEA'&&focus!=='Little Harbor')return;
  const poly=(pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
  const line=(pts,col,w,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.stroke();c.setLineDash([])};
  const lab=(x,y,t,bg,fs)=>{c.font='bold '+fs+'px sans-serif';const w=c.measureText(t).width+8;const [a,q]=T(x,y);c.fillStyle=bg;c.fillRect(a-w/2,q-fs+1,w,fs+5);c.fillStyle='#fff';c.fillText(t,a-w/2+4,q+2)};
  const fs=focus?15:11;
  /* the seafront is the game's own (mapCoastBands): the city's south street, the boardwalk right along it, the sand, the sea -- as by the Flats */
  /* THE HARBOUR at the mouth: its ground all quay, the basin dug from it, a canal up to the city, two breakwaters */
  const cy=sf(RX-2.4*B)-0.15*B, R=1.45*B, top=cy-R*0.75;
  const arc=(r,a0,a1)=>{const o=[];for(let k=0;k<=40;k++){const t=a0+(a1-a0)*k/40;o.push([RX+r*Math.cos(t),cy+r*Math.sin(t)*0.75])}return o};
  poly(band(x=>CITYS-SIDEWALK_W*0.5,x=>sf(x)+30,HB0,HB1),'#e9e4d6');
  /* the canal from the lift bridge to the harbour, quays both sides */
  poly([[RX-0.3*B,26.0*B],[RX+0.3*B,26.0*B],[RX+0.3*B,top+200],[RX-0.3*B,top+200]],'#8fc1d6');
  poly(arc(R,Math.PI,2*Math.PI).concat([[RX+R,cy+1.2*B],[RX-R,cy+1.2*B]]),'#8fc1d6');
  line(arc(R+60,Math.PI,2*Math.PI),'#b9b3a3',Math.max(1,SC*40));
  line([[RX-R-150,cy],[RX-R-150,cy+0.9*B],[RX-0.55*B,cy+1.25*B]],'#7c7a74',Math.max(2,SC*240));
  line([[RX+R+150,cy],[RX+R+150,cy+0.9*B],[RX+0.55*B,cy+1.25*B]],'#7c7a74',Math.max(2,SC*240));
  /* finger piers on the basin's west side; boathouses down the canal's west quay, their slips into it */
  for(let k=0;k<6;k++){const yy=cy-R*0.45+k*R*0.2;const x=RX-R*Math.sqrt(Math.max(0,1-((yy-cy)/(R*0.75))**2))+40;line([[x,yy],[x+0.5*B,yy]],'#a0703f',Math.max(1.5,SC*70))}
  for(const t of [3.5,3.78,4.06]){const r=R+760,x=RX+r*Math.cos(t),y=cy+r*Math.sin(t)*0.78-150,h=0.17*B;const ux=Math.cos(t),uy=Math.sin(t)*0.75,ul=Math.hypot(ux,uy);const nx=ux/ul,ny=uy/ul,tx=-ny,ty=nx;
    poly([[x-tx*h-nx*h,y-ty*h-ny*h],[x+tx*h-nx*h,y+ty*h-ny*h],[x+tx*h+nx*h,y+ty*h+ny*h],[x-tx*h+nx*h,y-ty*h+ny*h]],'#2a8c9c','#111',Math.max(1,SC*16));line([[x-nx*h,y-ny*h],[x-nx*(h+420),y-ny*(h+420)]],'#a0703f',Math.max(1,SC*50))}
  lab(RX+(R+760)*Math.cos(3.4)-0.3*B,cy+(R+760)*Math.sin(3.4)*0.78+0.25*B,'BOATHOUSES','#1b5e68',fs);
  /* the fish market on the east quay, by the harbour's head; chandlers and cafes along the quay to the east */
  poly([[RX+0.3*B+120,top-1.25*B],[RX+1.35*B,top-1.25*B],[RX+1.35*B,top-0.5*B],[RX+0.3*B+120,top-0.5*B]],'#2a8c9c','#111',Math.max(1,SC*20));
  lab(RX+0.82*B,top-0.87*B,'FISH MARKET','#1b5e68',fs);
  /* HARBOUR ROAD: Shore Road carried round the harbour's head, over the canal on a swing bridge, up to the city street in the east */
  {const yH=top-0.24*B;const p=[[HB0+0.55*B,CITYS-SIDEWALK_W],[HB0+0.55*B,yH],[HB1-0.45*B,yH],[HB1-0.15*B,yH-0.4*B],[HB1-0.15*B,CITYS-SIDEWALK_W]];c.lineCap='butt';line(p,'#6c6f75',ROAD_HALF*2*SC);
   line([[RX-0.3*B-120,yH],[RX+0.3*B+120,yH]],'#c43c2c',ROAD_HALF*2*SC);c.lineCap='round';lab(RX,yH+0.22*B,'SWING BRIDGE','#8a2a1a',fs-2);lab(HB0+0.55*B,yH+0.22*B,'HARBOUR ROAD','#444',fs-2)}
  for(let k=0;k<4;k++){const x=RX+R*0.2+k*0.3*B;if(x+0.26*B>HB1)break;poly([[x,cy+R*0.0-0.0*B-0.0],[x,cy],[x,cy],[x,cy]],null)}
  for(let k=0;k<3;k++){const y=top+0.1*B+k*0.36*B;poly([[RX+R*1.05,y],[RX+R*1.05+0.4*B,y],[RX+R*1.05+0.4*B,y+0.3*B],[RX+R*1.05,y+0.3*B]],'#c9864f','#111',Math.max(1,SC*16))}
  lab(RX+R*1.05+0.2*B,top-0.05*B,'CHANDLERS','#8a4a22',fs-2);
  lab(RX,cy+R*0.25,'HARBOUR','#1b5e68',fs+2);
  /* THE INNER BASIN up the river, quays round it, finger piers; every street over it a bridge; a lift bridge at the city's south street */
  const bl=[],br=[];for(let y=BAS.y0;y<=BAS.y1;y+=B/8){const x=rxAt(y);bl.push([x-BAS.hw,y]);br.unshift([x+BAS.hw,y])}
  poly(bl.map(p=>[p[0]-160,p[1]]).concat(br.map(p=>[p[0]+160,p[1]])),'#e9e4d6');poly(bl.concat(br),'#8fc1d6');
  for(let y=BAS.y0+0.4*B;y<BAS.y1-0.3*B;y+=0.45*B){const x=rxAt(y);line([[x-BAS.hw,y],[x-BAS.hw+0.38*B,y]],'#a0703f',Math.max(1.5,SC*70));line([[x+BAS.hw,y],[x+BAS.hw-0.38*B,y]],'#a0703f',Math.max(1.5,SC*70))}
  for(const S of STREETS){let run=null;const out=[];for(let u=0;u<=S.C.len;u+=40){const q=S.C.at(Math.min(u,S.C.len),0);const ins=Math.abs(q.x-rxAt(q.y))<BAS.hw+200&&q.y>BAS.y0-100&&q.y<BAS.y1-100;if(ins){(run=run||[]).push([q.x,q.y])}else if(run){out.push(run);run=null}}if(run)out.push(run);
    for(const r of out){if(r.length<2)continue;const a=r[0],z=r[r.length-1];let rr=r;if(Math.sign(a[0]-rxAt(a[1]))===Math.sign(z[0]-rxAt(z[1]))){const near=Math.abs(a[0]-rxAt(a[1]))<Math.abs(z[0]-rxAt(z[1]))?0:1;const e=near?z:a,f=near?r[r.length-2]:r[1];if(Math.abs(e[0]-rxAt(e[1]))>300)continue;
      let dx=e[0]-f[0],dy=e[1]-f[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const ext=[];let p=[e[0],e[1]];while(Math.abs(p[0]-rxAt(p[1]))<BAS.hw+150){p=[p[0]+dx*40,p[1]+dy*40];ext.push(p)}rr=near?r.concat(ext):ext.reverse().concat(r)}
      const r2=rr;c.lineCap='butt';line(r2,'#55565c',S.w*2*SC+Math.max(2,SC*80));line(r2,'#8b8e95',S.w*2*SC);c.lineCap='round'}}
  {const x=rxAt(26.0*B);line([[x-BAS.hw-200,26.0*B],[x+BAS.hw+200,26.0*B]],'#c43c2c',Math.max(2,SC*ROAD_HALF*2));lab(x,26.0*B-0.25*B,'LIFT BRIDGE','#8a2a1a',fs)}
  lab(rxAt(24.4*B),24.4*B,'INNER BASIN','#1b5e68',fs+1);
  if(!focus||focus==='SEA'){const [a,q]=T(7*B,sf(7*B)-1.2*B);}
  for(const [x,t] of [[9*B,'BOARDWALK'],[29*B,'BOARDWALK']]){const [a,q]=T(x,(grid.rows-1)*B+B*WG_COAST.EXT+B*0.62);c.font='bold '+(focus?28:22)+'px sans-serif';c.lineWidth=5;c.strokeStyle='rgba(255,255,255,0.92)';c.strokeText(t,a-c.measureText(t).width/2,q);c.fillStyle='#222';c.fillText(t,a-c.measureText(t).width/2,q)}
};
/* ---------- DRAW ---------- */
const COL={house:'#6a9e63',shop:'#c9864f',beach:'#e8b04a',warehouse:'#7d7f86',dock:'#2a8c9c',apts:'#b5739d',hall:'#a3485a',dorm:'#c98a9a',
  tall:'#3b2a6b',tower:'#6a55b0',mid:'#9b8fd0',cityhall:'#d4a017',garage:'#55585e',hospital:'#e04848',school:'#f08c2e',market:'#b0472c',campus:'#e9d6d9',fleet:'#c8c6bf',plaza:'#c9c3e6',greenway:'#8fd0b0',luxe:'#2f4b6e'};
const SVC={Fire:'#d32f2f',Police:'#1e4fd8',Post:'#1a8a3a'};
/* HIGH-END SHOPS (Sir, 2026-12-21): the block behind Pier Plaza, University's side -- its fronts all boutiques, the block a shopping lot */
const LUXE=[];{const px=0.91*B,py=13.26*B;let bb=null,bd=1e18;for(const b of L){if(b.gone)continue;const d=inPoly(b.poly,px,py)?-1:(b.cx-px)**2+(b.cy-py)**2;if(d<bd){bd=d;bb=b}}
 if(bb){bb.type='commercial';LUXE.push(bb);for(const o of units)if(o.blk===bb&&!o.svc)o.use='luxe'}}
const draw=(X0,Y0,X1,Y1,W,title,focus,sub)=>{const SC=W/(X1-X0),ty=title?(sub?92:60):0,KH=120,H=Math.ceil((Y1-Y0)*SC)+ty+KH;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const T=(x,y)=>[(x-X0)*SC,(y-Y0)*SC+ty];const LATE=[],RIMDRAW=[],RIMR=[];c.fillStyle='#d8d3c7';c.fillRect(0,0,W,H);
  /* the town's ground round the city's edge is grass (the game's verges and paths), the Flats paved */
  {const EXT=B*WG_COAST.EXT,gx1=(grid.cols-1)*B+EXT,gy1=(grid.rows-1)*B+EXT;const [a,q]=T(-EXT,-EXT);c.fillStyle='#a9c98f';c.fillRect(a,q,(gx1+EXT)*SC,(gy1+EXT)*SC);
   const FB0=grid.blocks.filter(b=>!spInPlan(b.cx/B,b.cy/B)),e1=ROAD_HALF+SIDEWALK_W;const [fa,fq]=T(Math.min(...FB0.map(b=>b.x0))-e1-B*0.45,Math.min(...FB0.map(b=>b.y0))-e1);
   const [fb,fr]=T(Math.max(...FB0.map(b=>b.x1))+e1,Math.max(...FB0.map(b=>b.y1))+e1);c.fillStyle='#d8d3c7';c.fillRect(fa,fq,fb-fa,fr-fq)}
  const stp=Math.max(60,6/SC);for(let y=Y0;y<Y1;y+=stp)for(let x=X0;x<X1;x+=stp)if(wet(x+stp/2,y+stp/2)){c.fillStyle='#8fc1d6';const [a,q]=T(x,y);c.fillRect(a,q,stp*SC+0.6,stp*SC+0.6)}
  /* THE GAME'S OWN COAST (mapCoastBands, as the minimap lays it): Sunset Shore and its boardwalk, the pier and aquarium, Pelican Harbor, the keys, the lagoon, marsh, the hills */
  {const P2=(x,y)=>{const [a,q]=T(x,y);return [a,q]};const band=(x0,y0,x1,y1,col)=>{const [a,q]=T(Math.min(x0,x1),Math.min(y0,y1));c.fillStyle=col;c.fillRect(a,q,Math.abs(x1-x0)*SC,Math.abs(y1-y0)*SC)};
   const ring=(ox,oy,r,col)=>{const [a,q]=T(ox,oy);c.fillStyle=col;c.beginPath();c.arc(a,q,r*SC,0,7);c.fill()};
   const poly=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,k)=>{const [a,q]=T(p.x,p.y);k?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();c.fill()};
   const img=(im,x0,y0,x1,y1)=>{const [a,q]=T(x0,y0);c.drawImage(im,a,q,(x1-x0)*SC,(y1-y0)*SC)};
   c.save();mapCoastBands(grid,s.route.dateStr,band,ring,poly,img,null);c.restore();
   c.save();c.font='bold '+Math.max(11,Math.round(SC*420))+'px sans-serif';c.textAlign='center';const lab=(x,y,t,col)=>{const [a,q]=T(x,y);if(a<0||a>W||q<ty||q>H-KH)return;const w=c.measureText(t).width+8,h=Math.max(13,SC*520);c.fillStyle='rgba(255,255,255,0.85)';c.fillRect(a-w/2,q-h*0.8,w,h);c.fillStyle=col||'#16424f';c.fillText(t,a,q)};
   const EXT=B*WG_COAST.EXT,BO=B*WG_COAST.BOARD,SW=B*WG_COAST.SANDW,gy=(grid.rows-1)*B;const hg=harborGeo();
   lab(-EXT-BO-SW*0.45,gy*0.3,'SUNSET SHORE');lab(-EXT-BO-SW-B*WG_COAST.PIER_LEN,(-EXT+gy+EXT)/2-B*0.55,'PIER + AQUARIUM');
   lab(hg.light.x,hg.light.y-B*0.35,'LIGHTHOUSE');
   
   for(const I of ncIsles())lab(I[0]*B,I[1]*B,String(I[3]||'KEY').toUpperCase());c.restore()}
  /* THE NORTH-WEST IN THE MAP KIT (Sir: "redo that corner in the map kit"): one street width and sidewalk, cream blocks, houses at the
     city's size in the legend's colours, landmarks and waterfront tagged as everywhere else -- laid from the game's places, not copied at its scales */
  {const R=(x0,y0,x1,y1,f,st)=>{const [a,q]=T(Math.min(x0,x1),Math.min(y0,y1));c.fillStyle=f;c.fillRect(a,q,Math.abs(x1-x0)*SC,Math.abs(y1-y0)*SC);if(st){c.strokeStyle=st;c.lineWidth=Math.max(0.5,SC*14);c.strokeRect(a,q,Math.abs(x1-x0)*SC,Math.abs(y1-y0)*SC)}};
   const D=(x,y,r,f)=>{const [a,q]=T(x,y);c.fillStyle=f;c.beginPath();c.arc(a,q,Math.max(0.5,r*SC),0,7);c.fill()};
   const PAVE='#f6f3ec',ROAD='#6c6f75',BLK='#eef3e4',COMM='#f3e3d8',WATER='#8fc1d6',PARK='#9fcf8a',HOUSE='#6a9e63',DOCK='#2a8c9c',LM='#8f8aa8',PLAZA='#c9c3e6';
   const street=(pts,cap)=>{for(const [w,col] of [[2*(ROAD_HALF+SIDEWALK_W),PAVE],[2*ROAD_HALF,ROAD]]){c.strokeStyle=col;c.lineWidth=w*SC;c.lineCap=cap||'butt';c.lineJoin='miter';c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.stroke()}};
   const ringSt=(x,y,r)=>{const [a,q]=T(x,y);c.strokeStyle=PAVE;c.lineWidth=2*(ROAD_HALF+SIDEWALK_W)*SC;c.beginPath();c.arc(a,q,r*SC,0,7);c.stroke();c.strokeStyle=ROAD;c.lineWidth=2*ROAD_HALF*SC;c.beginPath();c.arc(a,q,r*SC,0,7);c.stroke()};
   const box=(x0,y0,x1,y1,f)=>{c.beginPath();const P=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];P.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();c.fillStyle=f;c.fill();c.strokeStyle='#2b2b2b';c.lineWidth=Math.max(0.5,SC*14);c.stroke()};
   const tag=(x,y,t,bg)=>LATE.push(()=>{const f=focus?15:10;c.font='bold '+f+'px sans-serif';const w=c.measureText(t).width+8;const [a,q]=T(x,y);c.fillStyle=bg;c.fillRect(a-w/2,q-f+1,w,f+5);c.fillStyle='#fff';c.fillText(t,a-w/2+4,q+2)});
   const hoodLab=(x,y,t)=>LATE.push(()=>{const [a,q]=T(x,y);c.font='bold 24px sans-serif';c.lineWidth=5;c.strokeStyle='rgba(255,255,255,0.92)';const w=c.measureText(t).width;c.strokeText(t,a-w/2,q);c.fillStyle='#222';c.fillText(t,a-w/2,q)});
   const trees=(x0,y0,x1,y1)=>{c.fillStyle='#3f7d3a';const st=240,ins=170;for(let x=x0+ins;x<=x1-ins;x+=st)for(const y of [y0+ins,y1-ins]){const [a,q]=T(x,y);c.beginPath();c.arc(a,q,Math.max(1.2,SC*70),0,7);c.fill()}for(let y=y0+ins+st;y<=y1-ins-st;y+=st)for(const x of [x0+ins,x1-ins]){const [a,q]=T(x,y);c.beginPath();c.arc(a,q,Math.max(1.2,SC*70),0,7);c.fill()}};
   const park=(x0,y0,x1,y1)=>{R(x0,y0,x1,y1,PARK);const m=Math.min(520,Math.min(x1-x0,y1-y0)*0.22);c.strokeStyle='#e9dfc4';c.lineWidth=Math.max(1,SC*70);const [a,q]=T(x0+m,y0+m);c.strokeRect(a,q,(x1-x0-2*m)*SC,(y1-y0-2*m)*SC);trees(x0,y0,x1,y1)};
   const S=sierraGeo(),hg=harborGeo(),E1=ROAD_HALF+SIDEWALK_W;
   const YC=Math.min(...grid.blocks.filter(b=>!spInPlan(b.cx/B,b.cy/B)).map(b=>b.y0))-SIDEWALK_W-ROAD_HALF;
   /* ---- SIERRA VISTA as a hood: its drive and a spine street cut it into blocks, each block drawn as the hoods' are ---- */
   const blk=(x0,y0,x1,y1,f)=>{const [a,q]=T(x0,y0);c.fillStyle=f||BLK;c.strokeStyle=PAVE;c.lineWidth=Math.max(1,SIDEWALK_W*SC*1.2);c.lineJoin='round';c.beginPath();c.rect(a,q,(x1-x0)*SC,(y1-y0)*SC);c.fill();c.stroke()};
   const st2=(pts)=>{c.strokeStyle=ROAD;c.lineWidth=2*ROAD_HALF*SC;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.stroke()};
   const ring2=(x,y,r)=>{const [a,q]=T(x,y);c.strokeStyle=ROAD;c.lineWidth=2*ROAD_HALF*SC;c.beginPath();c.arc(a,q,Math.max(1,r*SC),0,7);c.stroke();if(r>ROAD_HALF+60){c.fillStyle=PARK;c.beginPath();c.arc(a,q,(r-ROAD_HALF)*SC,0,7);c.fill()}};
   const star=(x,y)=>LATE.push(()=>{const [a,q]=T(x,y);c.fillStyle='#ffd400';c.strokeStyle='#111';c.lineWidth=1.5;c.beginPath();for(let k=0;k<10;k++){const r=k%2?(focus?6:3.5):(focus?13:8),t=-Math.PI/2+k*Math.PI/5;c.lineTo(a+r*Math.cos(t),q+r*Math.sin(t))}c.closePath();c.fill();c.stroke()});
   const dot=(x,y)=>LATE.push(()=>{const [a,q]=T(x,y);c.fillStyle='#00c2ff';c.strokeStyle='#111';c.lineWidth=1.5;c.beginPath();c.arc(a,q,focus?8:5,0,7);c.fill();c.stroke()});
   const GX=S.round.x,L2=-7636,L3=-11132,tc=S.tennis,I=ROAD_HALF+SIDEWALK_W;
   /* the game's own layout: four shelves (retaining walls at S.e), the one switchback drive up them (S.roads), the gate round and the turning circle */
   for(let k=0;k<4;k++)R(S.xw,S.e[k+1],S.xe,S.e[k],'#9fc596');   // the shelves are lawns and gardens
   st2([[GX,S.round.y],[GX,YC]]);   // the gate's road down to the Flats' top street
   for(let k=1;k<4;k++)R(S.xw,S.e[k]-SIDEWALK_W*0.35,S.xe,S.e[k]+SIDEWALK_W*0.35,'#b3a994');   // the retaining walls
   const RDS=S.roads.concat(S.ramps.map(m=>({x0:m.x-ROAD_HALF,x1:m.x+ROAD_HALF,y0:m.yN-10,y1:m.yS+10})));for(const r of RDS)R(r.x0-SIDEWALK_W,r.y0-SIDEWALK_W,r.x1+SIDEWALK_W,r.y1+(r.y1>=S.wallY-1?0:SIDEWALK_W),PAVE);
   {const [a,q]=T(S.circle.x,S.circle.y);c.fillStyle=PAVE;c.beginPath();c.arc(a,q,(S.circle.r+SIDEWALK_W)*SC,0,7);c.fill()}
   for(const r of RDS)R(r.x0,r.y0,r.x1,r.y1,ROAD);
   {const [a,q]=T(S.circle.x,S.circle.y);c.fillStyle=ROAD;c.beginPath();c.arc(a,q,S.circle.r*SC,0,7);c.fill()}
   /* the tennis court on the bottom shelf, west of the gate drive */
   R(tc.x0,tc.y0,tc.x1,tc.y1,'#5f9e7a');{const [a,q]=T(tc.x0+120,tc.y0+120);c.strokeStyle='#fff';c.lineWidth=1;c.strokeRect(a,q,(tc.x1-tc.x0-240)*SC,(tc.y1-tc.y0-240)*SC)}
   /* the lots as the game places them, each drawn at the city's house size (1.3) about its front's middle */
   const HK=1.3/1.6;
   for(const l of S.lots){const k=l.sc>2?1.8/2.2:HK,cx=(l.x0+l.x1)/2,w=(l.x1-l.x0)*k,dp=(l.yF-l.yB)*k,x0=cx-w/2,x1=cx+w/2,y1=l.yF,y0=l.yF-dp;
     if(l.i===15){R(S.xw+SIDEWALK_W,S.e[4]+SIDEWALK_W,S.court.x1+200,S.e[3]-SIDEWALK_W,COMM);box(x0,y0,x1,y1,LM);continue}
     if(l.i>15&&l.i<18){box(x0,y0,x1,y1,LM);continue}
     box(x0,y0,x1,y1,/Garage/.test(l.name)?'#4f7f4a':HOUSE);if(l.i<15)star(cx,(y0+y1)/2)}
   {const l=S.lots[15];tag((l.x0+l.x1)/2+B*0.1,l.yB-B*0.12,'Brenta Palladian Estate','rgba(60,40,90,0.88)')}
   tag(GX+B*0.38,S.wallY-B*0.06,'GATE','#555');hoodLab((S.xw+S.xe)/2,-10150,'Sierra Vista');
   /* ---- PELICAN HARBOR: the headland block (Sea Lion Point, the plaza, its two waterfront buildings), the quay block down the marina, Harbor Road between ---- */
   const hd=hg.head,RX=(hg.road.x0+hg.road.x1)/2;
   R(hg.quay.x0,hd.y1-200,hg.X0+40,YC-ROAD_HALF,'#8cb292');R(hd.x0,hg.round.y-hg.round.r-I,hg.X0+40,hg.basin.y0,'#8cb292');{const o=window._hg0.head;R(o.x0,o.y0,hg.X0+40,hd.y0,'#8cb292');R(hd.x1,hd.y0-10,hg.X0+40,YC-ROAD_HALF,'#8cb292')}   // (the game's harbour paving under it: the verge, as round every hood block)
   st2([[RX,hg.round.y],[RX,YC],[0,YC]]);ring2(hg.round.x,hg.round.y,hg.round.r);
   blk(hd.x0+SIDEWALK_W,hd.y0+SIDEWALK_W,RX+hg.round.r+I,hg.round.y-hg.round.r-I);
   {const pr=hg.park.rects;let x0=1e9,y0=1e9,x1=-1e9;for(const r of pr){x0=Math.min(x0,r.x0);y0=Math.min(y0,r.y0);x1=Math.max(x1,r.x1)}
    const py1=hg.round.y-hg.round.r-I-SIDEWALK_W;R(x0+SIDEWALK_W,y0+SIDEWALK_W,hg.bldg.x0-200,py1,PARK);trees(x0+SIDEWALK_W,y0+SIDEWALK_W,hg.bldg.x0-200,py1);
    R(hg.bldg.x0,y0+SIDEWALK_W,RX+hg.round.r+I-SIDEWALK_W,hg.bldg.y0-200,PARK);trees(hg.bldg.x0,y0+SIDEWALK_W,RX+hg.round.r+I-SIDEWALK_W,hg.bldg.y0-200)}
   const [h0,h1]=hg.house;box(h0.x0,h0.y0,h0.x1,h0.y1,DOCK);box(h1.x0,h1.y0,h1.x1,h1.y1,DOCK);
   blk(hg.quay.x0,hg.basin.y0+I,RX-I,hg.basin.y1);
   for(let y=hg.basin.y0+1400;y<hg.basin.y1-600;y+=1700)box(hg.quay.x0+60,y,RX-I-60,y+620,DOCK);
   R(hg.basin.x0,hg.basin.y0,hg.quay.x0,hg.basin.y1,'#7ab5d7');   // (the marina in the sea's own shallows colour: it is the sea, not a river)for(const f of hg.fingers){c.strokeStyle='#a0703f';c.lineWidth=Math.max(1.5,SC*130);const y=(f.y0+f.y1)/2;const [a,q]=T(f.x0,y),[b2]=T(Math.min(f.x1,hg.quay.x0),y);c.beginPath();c.moveTo(a,q);c.lineTo(b2,q);c.stroke()}
   star((h1.x0+h1.x1)/2,(h1.y0+h1.y1)/2+200);dot(hg.quay.x0+300,hg.basin.y0+3200);
   tag((h1.x0+h1.x1)/2+B*0.08,h1.y0+300,'Pelican Harbor House','#1b5e68');tag((h0.x0+h0.x1)/2-B*0.2,h0.y1+B*0.1,'Chandlery','#1b5e68');
   hoodLab((hg.basin.x0+hg.basin.x1)/2,(hg.basin.y0+hg.basin.y1)/2,'Pelican Harbor');
   /* ---- THE NORTH ROW: the rim landmarks across the Flats' top street, each a lot as every block is ---- */
   {const fp=mapFootprintsOf(grid).filter(f=>f[1].every(p=>p[1]<0&&p[0]>-0.6*B));let xR=0;
    const MK=0.6,mall=HOOD_RIM_SITES.find(q=>q.name==='Maritime Mall'),mcx=(mall.from+mall.to)/2,mY=YC-ROAD_HALF;
    const mX=x=>mcx+(x-mcx)*MK,mYf=y=>mY+(y-mY)*MK;
    for(const st of HOOD_RIM_SITES){if(st.axis!=='x')continue;let rs=[[st.from,st.to,st.at-st.depth]];if(st===mall)rs=[[mX(st.from+st.bump.a0),mX(st.from+st.bump.a1),mYf(st.at-st.bump.depth)]];xR=Math.max(xR,st.to);
      const sch=st.kind==='school',fm=st.name==='Pelican Fish Market';for(const [u0,u1,v0] of rs){R(u0,v0-SIDEWALK_W*0.6,u1,YC-ROAD_HALF,PAVE);R(u0+60,v0,u1-60,YC-E1,sch?PARK:COMM)}
      if(fm)box(st.from+400,st.at-st.depth+300,st.to-400,st.at-500,DOCK)}
    for(const [t,pts] of fp){const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length;const st=HOOD_RIM_SITES.find(q=>cx>=q.from&&cx<=q.to);const sch=st&&st.kind==='school',green=t==='hg'||t==='sg';const sm=st===mall;
      if(green)continue;c.beginPath();pts.forEach((p,i)=>{const [a,q]=sm?T(mX(p[0]),mYf(p[1])):T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();c.fillStyle=sch?'#f08c2e':LM;c.fill();c.strokeStyle='#2b2b2b';c.lineWidth=Math.max(0.5,SC*14);c.stroke()}
    st2([[0,YC],[xR+SIDEWALK_W,YC]]);
    for(const st of HOOD_RIM_SITES){if(st.axis!=='x')continue;const d=st===mall?st.bump.depth*MK:st.depth;const fm=st.name==='Pelican Fish Market';tag((st.from+st.to)/2,st.at-d*0.55,st.name,st.kind==='school'?'rgba(200,100,30,0.92)':fm?'#1b5e68':'rgba(60,40,90,0.88)')}}
   /* the gate round last, on the drive's foot */
   ring2(S.round.x,S.round.y,S.round.r);
   c.lineCap='round';}
  c.lineCap='round';c.lineJoin='round';
  for(const S of STREETS){c.strokeStyle='#6c6f75';c.lineWidth=S.w*2*SC;c.beginPath();for(let u=0;u<=S.C.len;u+=60){const q=S.C.at(Math.min(u,S.C.len),0);const [a,bq]=T(q.x,q.y);u?c.lineTo(a,bq):c.moveTo(a,bq)}c.stroke()}
  for(const [x,y] of P.rings){const [a,bq]=T(x,y);c.strokeStyle='#6c6f75';c.lineWidth=ROAD_HALF*2*SC;c.beginPath();c.arc(a,bq,(RR-ROAD_HALF)*SC,0,7);c.stroke()}
  /* THE FLATS as built: its grid streets, the blocks, every building's footprint (the game's own map footprints), its landmarks named */
  {const FB=grid.blocks.filter(b=>!spInPlan(b.cx/B,b.cy/B));const rect=(x0,y0,x1,y1,f)=>{const [a,q]=T(x0,y0);c.fillStyle=f;c.fillRect(a,q,(x1-x0)*SC,(y1-y0)*SC)};
   const e1=ROAD_HALF+SIDEWALK_W,BT=b=>{const t=mapBlockType(b);return t==='park'?'#9fcf8a':t==='commercial'?'#f3e3d8':'#eef3e4'};
   /* THE FLATS' STREETS FROM THE GAME'S OWN EDGES (grid.edges): merged parks and landmarks have swallowed the streets between them */
   {const M=grid.blockByIJ,fi=new Set(FB.map(b=>b.i+','+b.j)),inF=(i,j)=>fi.has(i+','+j);
    const nodeIn=n=>inF(n.i,n.j)||inF(n.i-1,n.j)||inF(n.i,n.j-1)||inF(n.i-1,n.j-1);
    const FE=grid.edges.filter(e=>nodeIn(e.a)&&nodeIn(e.b)),ek=new Set(FE.map(e=>e.a.i+','+e.a.j+'-'+e.b.i+','+e.b.j));
    /* the sidewalks: every block's ring, and every street's two sides */
    for(const b of FB)rect(b.x0-SIDEWALK_W,b.y0-SIDEWALK_W,b.x1+SIDEWALK_W,b.y1+SIDEWALK_W,'#f6f3ec');
    for(const e of FE){const x0=Math.min(e.a.x,e.b.x)-e1,x1=Math.max(e.a.x,e.b.x)+e1,y0=Math.min(e.a.y,e.b.y)-e1,y1=Math.max(e.a.y,e.b.y)+e1;rect(x0,y0,x1,y1,'#f6f3ec')}
    /* the coast row of beach houses west of the Flats is a block as every one is: its lot and its white sidewalk edge */
    {const ya=Math.min(...FB.map(b=>b.y0))-SIDEWALK_W,yb=Math.max(...FB.map(b=>b.y1))+SIDEWALK_W,xb=Math.min(...FB.map(b=>b.x0))-e1-ROAD_HALF-SIDEWALK_W*0.6;
     const [a,q]=T(-1560,ya);c.fillStyle='#eef3e4';c.strokeStyle='#f6f3ec';c.lineWidth=Math.max(1,SIDEWALK_W*SC*1.2);c.beginPath();c.rect(a,q,(xb+1560)*SC,(yb-ya)*SC);c.fill();c.stroke()}
    for(const e of FE){const x0=Math.min(e.a.x,e.b.x)-ROAD_HALF,x1=Math.max(e.a.x,e.b.x)+ROAD_HALF,y0=Math.min(e.a.y,e.b.y)-ROAD_HALF,y1=Math.max(e.a.y,e.b.y)+ROAD_HALF;rect(x0,y0,x1,y1,'#6c6f75')}
    for(const b of FB)rect(b.x0,b.y0,b.x1,b.y1,BT(b));
    /* the Flats' outer streets: drawn again once the plan's hoods are down round them (their verges must not cover them) */
    {const ni=FB.map(b=>b.i),nj=FB.map(b=>b.j),I0=Math.min(...ni),I1=Math.max(...ni)+1,J0=Math.min(...nj),J1=Math.max(...nj)+1;
     const RIM=FE.filter(e=>(e.a.i===e.b.i&&(e.a.i===I0||e.a.i===I1))||(e.a.j===e.b.j&&(e.a.j===J0||e.a.j===J1)));
     for(const e of RIM)RIMR.push([Math.min(e.a.x,e.b.x)-e1,Math.min(e.a.y,e.b.y)-e1,Math.max(e.a.x,e.b.x)+e1,Math.max(e.a.y,e.b.y)+e1]);
     RIMDRAW.push(()=>{const cx0=FB.reduce((m,b)=>Math.min(m,b.x0),1e9)-e1,cx1=FB.reduce((m,b)=>Math.max(m,b.x1),-1e9)+e1,cy0=FB.reduce((m,b)=>Math.min(m,b.y0),1e9)-e1,cy1=FB.reduce((m,b)=>Math.max(m,b.y1),-1e9)+e1;
      for(const e of RIM){const x0=Math.min(e.a.x,e.b.x),x1=Math.max(e.a.x,e.b.x),y0=Math.min(e.a.y,e.b.y),y1=Math.max(e.a.y,e.b.y);rect(Math.max(cx0,x0-e1),Math.max(cy0,y0-e1),Math.min(cx1,x1+e1),Math.min(cy1,y1+e1),'#f6f3ec')}   // (its inner side only: what lies outside brings its own edge)
      rect(cx0-e1-40,cy0-ROAD_HALF,cx0,cy0+ROAD_HALF,'#6c6f75');   // Harbor Road comes in from the west at the Flats' top corner: it runs on into the top street
      for(const e of FE){const x0=Math.min(e.a.x,e.b.x),x1=Math.max(e.a.x,e.b.x),y0=Math.min(e.a.y,e.b.y),y1=Math.max(e.a.y,e.b.y);rect(x0-ROAD_HALF,y0-ROAD_HALF,x1+ROAD_HALF,y1+ROAD_HALF,'#6c6f75')}})}
    /* a swallowed street: the two blocks' ground runs on across it, node to node */
    const has=(i0,j0,i1,j1)=>ek.has(i0+','+j0+'-'+i1+','+j1);
    for(const b of FB){const E=M.get((b.i+1)+','+b.j),S2=M.get(b.i+','+(b.j+1));
     const col=(o)=>mapBlockType(b)==='park'&&mapBlockType(o)==='park'?'#9fcf8a':mapBlockType(b)==='park'?BT(o):BT(b);
     if(E&&inF(E.i,E.j)&&!has(b.i+1,b.j,b.i+1,b.j+1))rect(b.x1-2,b.y0,E.x0+2,b.y1,col(E));
     if(S2&&inF(S2.i,S2.j)&&!has(b.i,b.j+1,b.i+1,b.j+1))rect(b.x0,b.y1-2,b.x1,S2.y0+2,col(S2))}
    /* a node with no street left at all: its square is the blocks' ground too */
    for(const b of FB){const i=b.i+1,j=b.j+1;if(!inF(i,j)||!inF(i-1,j)||!inF(i,j-1))continue;
     if(!has(i-1,j,i,j)&&!has(i,j,i+1,j)&&!has(i,j-1,i,j)&&!has(i,j,i,j+1)){const o=M.get(i+','+j);rect(b.x1-2,b.y1-2,o.x0+2,o.y0+2,mapBlockType(b)==='park'&&mapBlockType(o)==='park'?'#9fcf8a':BT(b))}}
    const vt=typeof vetTrailOf==='function'?vetTrailOf(grid):null;
    if(vt&&vt.segs){c.strokeStyle='#b08a5a';c.lineWidth=Math.max(1.5,VET_TRAIL.halfW*2*SC);c.lineCap='round';for(const g of vt.segs){const [a1,q1]=T(g.x0,g.y0),[a2,q2]=T(g.x1,g.y1);c.beginPath();c.moveTo(a1,q1);c.lineTo(a2,q2);c.stroke()}}}
   const stp2=Math.max(60,6/SC);const fx0=Math.min(...FB.map(b=>b.x0))-e1,fx1=Math.max(...FB.map(b=>b.x1))+e1,fy0=Math.min(...FB.map(b=>b.y0))-e1,fy1=Math.max(...FB.map(b=>b.y1))+e1;
   for(let y=Math.max(Y0,fy0);y<Math.min(Y1,fy1);y+=stp2)for(let x=Math.max(X0,fx0);x<Math.min(X1,fx1);x+=stp2){const w=riverWaterAt(grid,x+stp2/2,y+stp2/2)||(typeof harborWaterAt==='function'&&harborWaterAt(x+stp2/2,y+stp2/2,s.route.dateStr));if(w){c.fillStyle='#8fc1d6';const [a,q]=T(x,y);c.fillRect(a,q,stp2*SC+0.6,stp2*SC+0.6)}}
   const FT={h:'#6a9e63',s:'#c9864f',hg:'#dfe8cf',sg:'#ecd9c6'};
   for(const [t,pts] of mapFootprintsOf(grid)){if(pts.every(p=>p[1]<0))continue;c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();c.fillStyle=FT[t]||'#999';c.fill();if(t==='h'||t==='s'){c.strokeStyle='#2b2b2b';c.lineWidth=Math.max(0.4,SC*10);c.stroke()}}
   const LT=['#b9b2a6','#8f8aa8','#5f5a85'];for(const r of mapLandmarkFootprints()){rect(r[0],r[2],r[1],r[3],LT[r[4]]||'#999');const [a,q]=T(r[0],r[2]);c.strokeStyle='#222';c.lineWidth=Math.max(0.5,SC*14);c.strokeRect(a,q,(r[1]-r[0])*SC,(r[3]-r[2])*SC)}
   /* names: each landmark once, at the middle of the blocks it holds */
   const nm=new Map();for(const b of FB){const n=typeof hoodLandmarkAtIJ==='function'?hoodLandmarkAtIJ(b.i,b.j):null;if(!n)continue;const g2=mapLandmarkGroup(n);const k=g2?g2.name:n;const q=nm.get(k)||{x:0,y:0,n:0};q.x+=b.cx;q.y+=b.cy;q.n++;nm.set(k,q)}
   const fsz=focus==='The Flats'?15:10;c.font='bold '+fsz+'px sans-serif';
   const fxR=T(fx1,0)[0],fxL=T(fx0,0)[0];for(const [k,q] of nm){let [a,y]=T(q.x/q.n,q.y/q.n);const w=c.measureText(k).width+8;a=Math.max(fxL+w/2,Math.min(fxR-w/2,a));LATE.push(()=>{c.font='bold '+fsz+'px sans-serif';c.fillStyle='rgba(60,40,90,0.88)';c.fillRect(a-w/2,y-fsz+1,w,fsz+5);c.fillStyle='#fff';c.fillText(k,a-w/2+4,y+2)})}
   if(focus==='The Flats'&&typeof HOOD_SHOP_SITES!=='undefined'){c.font='bold 11px sans-serif';for(const [bi,v] of Object.entries(HOOD_SHOP_SITES)){const [i,j,ed,names]=v;const b=grid.blockByIJ?grid.blockByIJ.get(i+','+j):FB.find(q=>q.i===i&&q.j===j);if(!b)continue;const e=blockEdgesOf(b)[ed];const mx=e.ox+e.dv.x*e.len/2+e.rv.x*520,my=e.oy+e.dv.y*e.len/2+e.rv.y*520;const [a,y]=T(mx,my);const t=names.join(' · ');const w=c.measureText(t).width+6;c.fillStyle='rgba(255,255,255,0.85)';c.fillRect(a-w/2,y-11,w,15);c.fillStyle='#7a3a12';c.fillText(t,a-w/2+3,y+1)}}}

  const poly=(pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
  for(const b of L){if(b.gone)continue;const dim=focus&&b.hood!==focus;let f=b.type==='park'?'#9fcf8a':b.type==='commercial'?'#f3e3d8':'#eef3e4';if(!dim&&b.use&&COL[b.use]&&WHOLE.has(b.use))f=COL[b.use];else if(!dim&&(b.use==='plaza'||b.use==='greenway'))f=COL[b.use];else if(!dim&&b.use==='warehouse')f='#e2e2e2';else if(!dim&&b.use==='dock')f='#dff0f0';else if(dim)f='#d0cbc0';
  for(const f of RIMDRAW)f();
  /* the plan's streets run on into the Flats' outer streets: across its outer sidewalk, the two roads meet */
  {c.save();c.beginPath();for(const r of RIMR){const [a,q]=T(r[0],r[1]);c.rect(a,q,(r[2]-r[0])*SC,(r[3]-r[1])*SC)}c.clip();c.lineCap='butt';
   for(const S of STREETS){c.strokeStyle='#6c6f75';c.lineWidth=S.w*2*SC;c.beginPath();for(let u=0;u<=S.C.len;u+=60){const q=S.C.at(Math.min(u,S.C.len),0);const [a,bq]=T(q.x,q.y);u?c.lineTo(a,bq):c.moveTo(a,bq)}c.stroke()}c.restore();c.lineCap='round'}
  /* ...and where a plan street stops short of the Flats' outer street, it runs on straight to it */
  {const fl=grid.blocks.filter(b=>!spInPlan(b.cx/B,b.cy/B)),e1=ROAD_HALF+SIDEWALK_W,GX0=Math.min(...fl.map(b=>b.x0))-e1,GX1=Math.max(...fl.map(b=>b.x1))+e1,GY0=Math.min(...fl.map(b=>b.y0))-e1,GY1=Math.max(...fl.map(b=>b.y1))+e1,REACH=1600;
   c.lineCap='butt';for(const S of STREETS)for(const u of [0,S.C.len]){const q=S.C.at(u,0);let to=null;
    if(q.y>GY0&&q.y<GY1){if(q.x>GX1&&q.x<GX1+e1+REACH)to=[GX1,q.y];else if(q.x<GX0&&q.x>GX0-e1-REACH)to=[GX0,q.y]}
    if(!to&&q.x>GX0&&q.x<GX1){if(q.y>GY1&&q.y<GY1+e1+REACH)to=[q.x,GY1];else if(q.y<GY0&&q.y>GY0-e1-REACH)to=[q.x,GY0]}
    if(!to)continue;c.strokeStyle='#6c6f75';c.lineWidth=S.w*2*SC;const [a1,b1]=T(q.x,q.y),[a2,b2]=T(to[0],to[1]);c.beginPath();c.moveTo(a1,b1);c.lineTo(a2,b2);c.stroke()}c.lineCap='round'}
    poly(b.poly,f,dim?'#dcd7cc':'#f6f3ec',Math.max(1,SIDEWALK_W*SC*1.2));if(!dim&&WHOLE.has(b.use)&&b.type!=='park')poly(b.poly,null,'#222',Math.max(1,SC*20))}
  for(const o of (P.overs||[])){const G=spOverGeo(o,P);c.strokeStyle='#2c2e33';c.lineWidth=G.Wd*2*SC;c.lineCap='butt';c.beginPath();for(let u=G.s0;u<=G.s1;u+=60){const q=G.C.at(u,0);const [a,bq]=T(q.x,q.y);u>G.s0?c.lineTo(a,bq):c.moveTo(a,bq)}c.stroke();c.strokeStyle='#9aa0aa';c.lineWidth=G.Wr*2*SC;c.stroke();c.lineCap='round'}
  const lw=Math.max(0.5,SC*14);
  for(const p of parks){if(focus&&p.hood!==focus)continue;poly(p.path,null,'#e9dfc4',Math.max(1,SC*70));for(const t of p.trees){const [a,q]=T(t[0],t[1]);c.fillStyle='#3f7d3a';c.beginPath();c.arc(a,q,Math.max(1.2,SC*70),0,7);c.fill()}for(const t of p.benches){const [a,q]=T(t[0],t[1]);c.fillStyle='#7a4e2a';c.fillRect(a-Math.max(1.5,SC*50),q-Math.max(1,SC*20),Math.max(3,SC*100),Math.max(2,SC*40))}}
  if(FY&&FY.hall&&!(focus&&FY.b.hood!==focus)){for(const y of FY.yards)poly(y,'#a9a7a0','#555',lw);poly(FY.hall,'#3d6fb0','#111',lw)}
  for(const l of lots){if(focus&&l.hood!==focus)continue;poly(l.Q,'#9da1a8','#555',lw);if(l.lane){c.strokeStyle='#9da1a8';c.lineWidth=Math.max(1.5,SC*90);c.lineCap='butt';c.beginPath();c.moveTo(...T(...l.lane[0]));c.lineTo(...T(...l.lane[1]));c.stroke();c.lineCap='round'}}
  for(const o of units){if(focus&&o.hood!==focus)continue;poly(o.Q,o.svc?SVC[o.svc]:COL[o.use],'#2b2b2b',lw)}
  for(const o of corners){if(focus&&o.hood!==focus)continue;poly(o.poly,o.shop?'#8a4a22':'#2f5f2a','#111',lw)}
  const lab=(x,y,t,bg,fs)=>{c.font='bold '+fs+'px sans-serif';const w=c.measureText(t).width+8;const [a,q]=T(x,y);c.fillStyle=bg;c.fillRect(a-w/2,q-fs+1,w,fs+5);c.fillStyle='#fff';c.fillText(t,a-w/2+4,q+2)};
  const fs=focus?14:10;
  for(const o of units){if(focus&&o.hood!==focus)continue;if(o.svc)lab(o.mid[0]+o.nx*200,o.mid[1]+o.ny*200,o.svc==='Fire'?'FIRE':o.svc==='Police'?'POLICE':'POST',SVC[o.svc],fs);
    else if(o.tag){const [a,q]=T(o.mid[0]+o.nx*140,o.mid[1]+o.ny*140);c.fillStyle=o.tag==='walk'?'#ffd400':'#00c2ff';c.strokeStyle='#111';c.lineWidth=1.5;c.beginPath();if(o.tag==='walk'){for(let k=0;k<10;k++){const r=k%2?(focus?6:3.5):(focus?13:8),t=-Math.PI/2+k*Math.PI/5;c.lineTo(a+r*Math.cos(t),q+r*Math.sin(t))}}else c.arc(a,q,focus?8:5,0,7);c.closePath();c.fill();c.stroke()}}
  if(FY&&FY.hall&&!(focus&&FY.b.hood!==focus)){const c0=cen(FY.hall),U=FLEET_HALL_F4._frame.u;lab(c0[0]-U[0]*820,c0[1]-U[1]*820,'FLEET HEAVY','#24497a',focus?14:10)}
  /* THE FLATS' FLEET (the game's own lists): the Drone Hangar (FLEET_HALL_F8) in blue, and every charging depot the game builds
     (depotsOf: the Flats' seven and the plan's, depotPlanLots) as a numbered badge at its lot, the home depot gold */
  {const sz=focus?13:8;
    if(!focus||focus==='The Flats')for(const H of fleetHalls().filter(h=>h.id==='F8h')){const Q=[[0,0],[H.W,0],[H.W,H.D],[0,H.D]].map(([a,q])=>{const w=H.toWorld(a,q);return [w.x,w.y]});poly(Q,'#3d6fb0','#111',lw);const c0=cen(Q);lab(c0[0]+900,c0[1],'DRONE HANGAR','#24497a',focus?14:10)}
    for(const d of depotsOf(grid)){if(!d.cu||(focus&&HOODS[d.hoodIndex].n!==focus))continue;const [a,q]=T(d.cu.ux,d.cu.uy);c.beginPath();c.arc(a,q,sz,0,Math.PI*2);c.fillStyle=CHARGE_OWNED_START.includes(d.name)?'#d4a017':'#c2185b';c.fill();c.lineWidth=1.5;c.strokeStyle='#111';c.stroke();
      c.fillStyle='#fff';c.font='bold '+(sz+2)+'px sans-serif';c.textAlign='center';c.fillText(d.name.replace(/.* /,''),a,q+sz*0.45);c.textAlign='left'}}
  if(!focus){const EDGE_LANDS=[[[28891, 760, 33300, 2700], [[[34267, 2722], [33445, 3056], [32596, 2755], [31780, 2606], [30608, 2493], [28911, 2410], [28891, 770], [29795, 761], [31637, 826], [32330, 889], [32909, 1015], [33106, 1108], [33467, 1440]]], "DRIVE-IN", false], [[34700, -2760, 37800, -760], [[[37150, -250], [37250, 650], [37150, 650], [37150, 850], [36950, 850], [36950, 1050], [36750, 1150], [36450, 2050], [36150, 2050], [36150, 2150], [35650, 2250], [35650, 2050], [35450, 1950], [35450, 1750], [35350, 1750], [35350, 1550], [35150, 1450], [35050, 1050], [34950, 1050], [34950, 950], [34750, 850], [34750, 650], [34650, 650], [34650, -5350], [37850, -5350], [37850, -750], [37450, -650], [37450, -550], [37250, -450], [37250, -250]]], "NURSERY", false], [[38200, -3360, 41400, -760], [[[39450, -5350], [41450, -5350], [41450, 250], [41150, 350], [41150, 450], [40850, 450], [40850, 550], [40350, 650], [40350, 750], [40150, 850], [40150, 1050], [40050, 1050], [39550, 450], [39350, 450], [39350, 350], [39150, 350], [39150, 250], [38650, 250], [38650, -250], [38550, -250], [38550, -450], [38450, -450], [38350, -650], [38150, -650], [38150, -5350]]], "WATER TOWER", false], [[41800, -3360, 44000, -760], [[[43350, -5350], [44050, -5350], [44050, -750], [43550, -650], [43550, -550], [43350, -550], [43350, -450], [43050, -450], [43050, -350], [42850, -350], [42850, -250], [42650, -250], [42650, -150], [42350, -150], [42350, -50], [41750, 150], [41750, -5350]]], "OBSERVATORY", false], [[44381, -3560, 48400, -760], [[[44350, -1150], [44350, -5350], [48450, -5350], [48450, 50], [48050, -250], [48050, 650], [46250, 650], [46250, 750], [45850, 750], [45850, 850], [46150, 850], [45950, 1450], [45750, 1450], [45750, 1350], [45550, 1350], [45550, 1250], [45350, 1250], [45350, 1150], [45150, 1150], [45150, 1050], [44850, 1050], [44850, 950], [44450, 850], [44450, 750], [44650, 750], [44650, 650], [44350, 650]], [[47250, 2250], [47350, 2250], [47350, 2050], [47450, 2050], [47450, 1550], [47550, 1550], [47550, 1350], [47750, 1350], [47750, 1450], [47950, 1550], [47950, 2250], [47850, 2250], [47850, 2850], [47750, 2850], [47650, 3750], [46950, 3650]]], "SCOUT CAMP", false], [[49398, -2060, 54200, -760], [[[52850, -5350], [54250, -5350], [54250, -650], [54150, -650], [54150, -750], [53650, -750], [53650, -650], [53350, -550], [53350, -350], [53250, -350], [53250, -150], [53150, -150], [53050, 2050], [52550, 2050], [52550, 1950], [52150, 1950], [52150, 1850], [51850, 1850], [51850, 1750], [51150, 1650], [51150, 1550], [50950, 1550], [50950, 1450], [50650, 1450], [50650, 1350], [50450, 1350], [50450, 1250], [50150, 1250], [50050, 1050], [49850, 1050], [49850, 950], [49650, 950], [49650, 850], [49350, 850], [49350, -5350]]], "FERRIS TRAILHEAD", false], [[54461, -3760, 60400, -760], [[[54950, 450], [54950, 850], [54850, 850], [54850, 2250], [54750, 2250], [54750, 2450], [54450, 2450], [54450, 1950], [54550, 1950], [54550, 850], [54450, 850], [54450, -5350], [60450, -5350], [60450, -550], [60150, -650], [60150, -750], [59750, -750], [59750, -650], [59550, -650], [59550, -550], [59350, -450], [59350, -550], [59150, -550], [59150, -650], [58950, -650], [58950, -750], [58550, -750], [58550, -650], [58350, -650], [58350, -550], [58050, -350], [58050, 50], [55250, 50]]], "STABLES", false], [[60800, -4160, 64100, -760], [[[60750, -5350], [64150, -5350], [64150, 550], [63850, 650], [63850, 850], [63650, 850], [63550, 1050], [63350, 1050], [63150, 1350], [62950, 1350], [62850, 1550], [62650, 1550], [62650, 1650], [62450, 1650], [62450, 1750], [62050, 1750], [61850, 1450], [61650, 1450], [61650, 1350], [61450, 1350], [61450, 1250], [61050, 1250], [61050, 1050], [60950, 1050], [60950, 850], [60850, 850], [60850, 250], [60750, 250]]], "VINEYARD", false], [[64448, -3760, 68300, -760], [[[66250, 2650], [66450, 2750], [66450, 3050], [66250, 3050], [66250, 3150], [66150, 3150], [66050, 3350], [65850, 3350], [65750, 3550], [65550, 3550], [65550, 3650], [65350, 3650], [65350, 3750], [65150, 3750], [65150, 3850], [64950, 3850], [64950, 3950], [64750, 3950], [64750, 3650], [64650, 3650], [64650, 3050], [64550, 3050], [64450, 2150], [64550, 2150], [64950, 1650], [65150, 1650], [65150, 1550], [64350, 1550], [64350, -3850], [64450, -3850], [64450, -5350], [68350, -5350], [68350, 850], [68250, 850], [68250, 1050], [67950, 1250], [67950, 1450], [67650, 1650], [67650, 1850], [67350, 1750], [67350, 1550], [66750, 1050], [66650, 750], [66550, 750], [66550, 1550], [65350, 1550], [65350, 1650], [65750, 1950], [65750, 2150], [65850, 2150]]], "AMPHITHEATRE", false], [[68642, -4160, 107000, -760], [[[70050, 2950], [70050, 3150], [69950, 3150], [69950, 3350], [69750, 3450], [69750, 3650], [69550, 3650], [69450, 3450], [69250, 3450], [69050, 3150], [68850, 3150], [68850, 3050], [68650, 2950], [68650, 2750], [69050, 2450], [69050, 2250], [69350, 2050], [69350, 1850], [69550, 1750], [69650, 1350], [69750, 1350], [69850, 1050], [69950, 1050], [69950, 850], [68550, 850], [68550, -4250], [68650, -4250], [68650, -5350], [107050, -5350], [107050, -650], [106950, -650], [106950, 850], [104550, 850], [104550, 950], [104250, 1050], [103950, 1450], [103750, 1350], [103750, 1150], [103650, 1150], [103450, 850], [100750, 850], [100750, 950], [100550, 1050], [100550, 1250], [100050, 1650], [100050, 1850], [99650, 2150], [99650, 2350], [99550, 2350], [99450, 2550], [99350, 2550], [99350, 2350], [99450, 2350], [99450, 2150], [99550, 2150], [99550, 1850], [99650, 1850], [99650, 1650], [99750, 1650], [99750, 1450], [99850, 1450], [99850, 1250], [99950, 1250], [99950, 1050], [100050, 1050], [100150, 850], [93850, 850], [93850, 1650], [92050, 1650], [92050, 850], [90550, 850], [90550, 1650], [87850, 1550], [88350, 850], [86450, 850], [86350, 1150], [86050, 1350], [86050, 1550], [85950, 1550], [85650, 1950], [85550, 1950], [85450, 1750], [85250, 1750], [85150, 1550], [84950, 1550], [84850, 1350], [84650, 1350], [84550, 1150], [84350, 1150], [84250, 850], [81850, 850], [81750, 1050], [81550, 1050], [81250, 1450], [81050, 1450], [81050, 1550], [80750, 1750], [80750, 2050], [80850, 2050], [80950, 2550], [81050, 2550], [81150, 2750], [81350, 2750], [81350, 2850], [81850, 3250], [81850, 3450], [81650, 3550], [79050, 850], [76850, 850], [77550, 1650], [77250, 1750], [76650, 2450], [76450, 2450], [76450, 2550], [75750, 3150], [75750, 3850], [75850, 3850], [76050, 4150], [76250, 4150], [76250, 5450], [76050, 5450], [76050, 5550], [75850, 5650], [75750, 6050], [74750, 6050], [74750, 5950], [75150, 5650], [75150, 5450], [75250, 5450], [75250, 5050], [75150, 5050], [75150, 4850], [74950, 4750], [74950, 4550], [75050, 4550], [75150, 4250], [75250, 4250], [75250, 3850], [75150, 3850], [75150, 3650], [75050, 3650], [74850, 3350], [74650, 3350], [74450, 3050], [74250, 3050], [74050, 2750], [73850, 2750], [73650, 2450], [73450, 2450], [73250, 2150], [73050, 2150], [72950, 1950], [72750, 1950], [72750, 1850], [72550, 1750], [72550, 1650], [72750, 1550], [72750, 1350], [72850, 1350], [72850, 1150], [72950, 1150], [73050, 850], [71350, 850], [71250, 1150], [71050, 1250], [70850, 1850], [70650, 1950], [70550, 2350], [70350, 2450], [70250, 2850]], [[101550, 3850], [101550, 3950], [101250, 4150], [101250, 4350], [101050, 4450], [101050, 4650], [100750, 4850], [100750, 5050], [100550, 5150], [100550, 5350], [100350, 5450], [100350, 5650], [100250, 5650], [100150, 5950], [99850, 5950], [99850, 5850], [99350, 5750], [99350, 5650], [99850, 5750]], [[101050, 3050], [101150, 2650], [101550, 2350], [101550, 2150], [101650, 2150], [101650, 2050], [102050, 1750], [102050, 1550], [102150, 1550], [102250, 1850], [102650, 2150], [102750, 2550], [101950, 3250], [101950, 3450], [101850, 3450], [101650, 3750], [101550, 3750]], [[105850, 1750], [106150, 1650], [106150, 1550], [106450, 1450], [106450, 1350], [106650, 1350], [106650, 1450], [106850, 1550], [106850, 1750], [106750, 1750], [105550, 3050], [105350, 3050], [104850, 2450], [105050, 2450], [105250, 2150], [105450, 2150], [105450, 2050], [105550, 2050], [105650, 1850], [105850, 1850]]], "GOLF COURSE", false], [[110260, -760, 113260, 10600], [[[112250, 10650], [109350, 10650], [109350, 10550], [109650, 10450], [109850, 10150], [110050, 10150], [110050, 9950], [110150, 9950], [110150, 9750], [110250, 9750], [110250, 9450], [110150, 9450], [110150, 9150], [110050, 9150], [109950, 8950], [109750, 8950], [109750, 8850], [109150, 8850], [108950, 9150], [108750, 9150], [108750, 4950], [108850, 4950], [108850, 4750], [109050, 4650], [109050, 4450], [109250, 4350], [109250, 4150], [109450, 4050], [109450, 3850], [109650, 3750], [109650, 3550], [109850, 3450], [109950, 3050], [110150, 2950], [110250, 2350], [110150, 2350], [110050, 1950], [109850, 1950], [109850, 1850], [109650, 1850], [109650, 1750], [109050, 1850], [109050, 1950], [108850, 2050], [108850, 2250], [108750, 2250], [108750, 1850], [108650, 1850], [108550, 1250], [108450, 1250], [108450, 1150], [108050, 850], [108050, 650], [107850, 550], [107950, 50], [108050, 50], [107850, -550], [107650, -550], [107650, -650], [107450, -650], [107450, -750], [107050, -750], [107050, -650], [106950, -650], [106950, -950], [113350, -950], [113350, 10650]]], "HOMES", true], [[110260, 10943, 113060, 14400], [[[113750, 10950], [114050, 10950], [114050, 14450], [109950, 14450], [109950, 14350], [109750, 14350], [109750, 14250], [107850, 14150], [107850, 12850], [107750, 12850], [107650, 11550], [107950, 11450], [107950, 11350], [108150, 11350], [108150, 11250], [108350, 11250], [108350, 11150], [108550, 11150], [108550, 11050], [108750, 11050], [108750, 10850], [113150, 10850], [113150, 10950]]], "ORCHARD", false], [[110260, 15637, 113460, 18600], [[[107850, 15850], [107850, 15650], [108650, 15650], [108650, 15550], [113550, 15550], [113550, 15650], [114050, 15650], [114050, 18650], [108750, 18650], [108750, 18750], [108650, 18750], [108650, 18650], [107650, 18550], [107650, 17450], [107750, 17450], [107750, 16250], [107850, 16250]]], "QUARRY", false], [[110260, 18800, 111560, 20400], [[[110350, 18750], [114050, 18750], [114050, 20450], [109750, 20450], [109750, 20350], [110050, 20250], [110050, 20050], [110150, 20050], [110150, 19850], [110250, 19850], [110250, 19450], [110150, 19450], [110150, 19150], [110050, 19150], [109950, 18950], [109750, 18950], [109750, 18850], [109250, 18850], [109250, 18750]]], "MIRADOR TRAILHEAD", false], [[110260, 21161, 113060, 24639], [[[111450, 24650], [108650, 24650], [108650, 24550], [107850, 24650], [107850, 24550], [107750, 24550], [107750, 23550], [107650, 23550], [107650, 22550], [107550, 22550], [107550, 21550], [108250, 21550], [108250, 21450], [108450, 21450], [108650, 21150], [114050, 21150], [114050, 24650]]], "PETTING FARM", false], [[110260, 26053, 112460, 29755], [[[109050, 29850], [107950, 29750], [107950, 26150], [108050, 26150], [108050, 26050], [114050, 26050], [114050, 29750]]], "HANG-GLIDING", false], [[110260, 31192, 113260, 35345], [[[110850, 31150], [114050, 31150], [114050, 35350], [108550, 35350], [108550, 35150], [108450, 35150], [108450, 34650], [108350, 34650], [108350, 34050], [108250, 34050], [108250, 33450], [108150, 33450], [108150, 32650], [108050, 32650], [108050, 31250], [108550, 31250], [108550, 31150]]], "WATER WORKS", false], [[110260, 36843, 113460, 41800], [[[110150, 41650], [110150, 41450], [110050, 41450], [109950, 41250], [109750, 41250], [109750, 41150], [109250, 41150], [109250, 41250], [108750, 41350], [108650, 37050], [108150, 37150], [108150, 37250], [107850, 37250], [107850, 37350], [107550, 37350], [107550, 37450], [107250, 37450], [107250, 37550], [106950, 37550], [106950, 37650], [106450, 37750], [106450, 37850], [106250, 37850], [106250, 37950], [106050, 37950], [106050, 38050], [105750, 38050], [105750, 38150], [105550, 38150], [105550, 38250], [105350, 38250], [105350, 38350], [105150, 38350], [105150, 38450], [104550, 38650], [104450, 38850], [104250, 38850], [104250, 38950], [104050, 38950], [104050, 39050], [103750, 39050], [103750, 38950], [103550, 38850], [103550, 38650], [103350, 38550], [103250, 38250], [103450, 38250], [103450, 38150], [103650, 38150], [103650, 38050], [103950, 38050], [103950, 37950], [104150, 37950], [104150, 37850], [104350, 37850], [104350, 37750], [104550, 37750], [104550, 37650], [104850, 37650], [104850, 37550], [104950, 37550], [105050, 37850], [105150, 37850], [105150, 37750], [105450, 37750], [105450, 37650], [105850, 37650], [105850, 37550], [106650, 37450], [106650, 37350], [106950, 37350], [106950, 37250], [107750, 37150], [107750, 37050], [108050, 37050], [108050, 36950], [108450, 36950], [108450, 36850], [108650, 36850], [108650, 36750], [113550, 36750], [113550, 36850], [114050, 36850], [114050, 41850], [110250, 41850]]], "WIND FARM", false], [[110260, 43200, 111560, 45400], [[[110750, 43150], [114050, 43150], [114050, 45450], [108750, 45450], [108750, 43150]]], "RANGE LAKES TRAILHEAD", false], [[110260, 45800, 112860, 53765], [[[109850, 45750], [114050, 45750], [114050, 53750], [112950, 53750], [112950, 53850], [108650, 53850], [108650, 53650], [108350, 53450], [108450, 52850], [108550, 52850], [108450, 51850], [108650, 51750], [108650, 49650], [108550, 49650], [107550, 50750], [106550, 50650], [106650, 50450], [106850, 50450], [106950, 50250], [107150, 50250], [107150, 48950], [107050, 48950], [107050, 47850], [106950, 47850], [106850, 45950], [106750, 45950], [106750, 45350], [106650, 45350], [106650, 44950], [106550, 44950], [106550, 44550], [106450, 44550], [106350, 43950], [106850, 43850], [106850, 43750], [107050, 43750], [107050, 43650], [107650, 43550], [107650, 43450], [107850, 43450], [107850, 43350], [108050, 43350], [108050, 43250], [108350, 43250], [108350, 43150], [108750, 43050], [108750, 45750]]], "APIARY", false], [[110260, 55669, 113660, 64536], [[[108550, 55650], [114050, 55650], [114050, 64550], [108650, 64550], [108650, 63850], [108350, 63950], [108350, 64050], [108150, 64050], [108150, 64150], [107950, 64150], [107950, 64250], [107650, 64250], [107650, 64350], [107350, 64350], [107350, 64450], [107050, 64450], [107050, 64550], [106950, 64550], [106850, 64050], [106750, 64050], [106750, 63750], [106650, 63750], [106650, 63350], [106550, 63350], [106550, 63050], [106450, 63050], [106450, 62750], [106350, 62750], [106350, 62350], [106250, 62350], [106150, 61750], [107050, 61450], [107150, 62150], [107250, 62150], [107250, 62450], [107350, 62450], [107350, 62750], [107450, 62750], [107550, 63250], [108150, 63150], [108150, 63050], [108550, 63050], [108550, 62950], [108650, 62950], [108650, 61450], [108450, 61350], [108350, 60650], [108250, 60650], [108250, 60350], [108150, 60350], [107950, 59450], [107850, 59450], [107750, 58950], [107650, 58950], [107850, 58650], [108050, 58650], [108150, 58450], [108350, 58450], [108450, 58250], [108650, 58250], [108650, 56450], [108350, 56550], [108250, 56750], [108050, 56750], [107950, 56950], [107750, 56950], [107650, 57150], [107250, 57250], [107150, 57450], [106950, 57450], [106850, 56950], [107050, 56950], [107250, 56650], [107450, 56650], [107650, 56350], [107850, 56350], [107850, 56250], [107950, 56250], [108150, 55950], [108350, 55950]]], "SPORTS PARK", false], [[110260, 65569, 113660, 70339], [[[108550, 67750], [108750, 67750], [108750, 66150], [108650, 66150], [108650, 66250], [107950, 66350], [107950, 66450], [107650, 66450], [107650, 66550], [107350, 66550], [107350, 66650], [106950, 66650], [106950, 66750], [106650, 66750], [106650, 66850], [106350, 66850], [106350, 66950], [105950, 66950], [105950, 66750], [105850, 66750], [105850, 66450], [105950, 66450], [105950, 66350], [106350, 66350], [106350, 66250], [106650, 66250], [106650, 66150], [106950, 66150], [106950, 66050], [107250, 66050], [107250, 65950], [108150, 65750], [108150, 65650], [108350, 65650], [108350, 65550], [108550, 65550], [108650, 65950], [108750, 65950], [108750, 65550], [114050, 65550], [114050, 70350], [108750, 70350], [108750, 70250], [108550, 70350], [108150, 68750], [108050, 68750], [108050, 68850], [106950, 68950], [106950, 69050], [106450, 69050], [106450, 68650], [106350, 68650], [106450, 68350], [106850, 68350], [106850, 68250], [107150, 68250], [107150, 68150], [107450, 68150], [107450, 68050], [107850, 68050], [107850, 67950], [108150, 67950], [108150, 67850], [108550, 67850]]], "SPA HOTEL", false], [[110260, 77300, 113460, 81000], [[[112550, 77250], [114050, 77250], [114050, 81050], [107050, 81050], [106950, 80550], [108750, 80550], [108750, 78550], [109350, 78350], [109350, 78250], [109650, 78150], [109650, 78050], [109850, 78050], [109850, 77950], [110150, 77750], [110250, 77250]]], "CAMPGROUND", false], [[110260, 81200, 111560, 83000], [[[104750, 83050], [99950, 83050], [99950, 81150], [102150, 81150], [102150, 81550], [102250, 81550], [102250, 81750], [102350, 81750], [102550, 82050], [103150, 82050], [103150, 81950], [103350, 81950], [103350, 81850], [103550, 81750], [103550, 81550], [103650, 81550], [103650, 81150], [105550, 81150], [105750, 81850], [106050, 81950], [106050, 82050], [106650, 82050], [106650, 81950], [106850, 81950], [106950, 81650], [107050, 81650], [107050, 81150], [114050, 81150], [114050, 83050]]], "STORAGE", false], [[110260, 73645, 112060, 77050], [[[111450, 73550], [112150, 73550], [112150, 73650], [114050, 73650], [114050, 77050], [112150, 77050], [112150, 77150], [108650, 77150], [108650, 77050], [108450, 77050], [107550, 74050], [107650, 74050], [107650, 73950], [107950, 73950], [107950, 73850], [108250, 73850], [108250, 73750], [108550, 73750], [108650, 73550]]], "RADIO MAST", false], [[115857, 30521, 127051, 42546], [[[116186, 31171], [125734, 30521], [127051, 33121], [125405, 42221], [116515, 42546], [115857, 37671]]], "SOLAR FARM", false], [[117832, 16871, 133307, 29221], [[[119149, 22071], [123100, 22071], [127051, 21421], [129685, 18821], [131002, 16871], [132978, 17196], [133307, 20771], [131661, 25971], [127051, 28896], [120466, 29221], [117832, 26621], [118162, 23371]]], "BIKE PARK", false]];const K='#4f6b22',ew=Math.max(1,SC*40);for(const [r,ol,t,home] of EDGE_LANDS)for(const q of ol)poly(q,home?'rgba(240,214,170,0.92)':'rgba(214,226,170,0.92)',K,ew);for(const [r,ol,t] of EDGE_LANDS)lab((r[0]+r[2])/2,(r[1]+r[3])/2,t,'#5a7d2e',9)}   /* the edge lands: each site its edge block(s), the lawn behind and all the open land between, out to the streets' pavements (Sir, 2026-12-26: "the same for all the edge builds"); docs/city-plan.md */
  /* THE FLEET'S DEPOTS, PLANNED (Sir, 2026-12-31: "start fresh to assign where the depots should be"; the missions that unlock a vehicle are in the
     hood that houses it): each planned hall on the plan block it takes (blue, labelled), built or not -- the Warehouse District's site shed beside
     the Heavy Yard (forklift; Topping Out's site), the Market District's road bays on the coast (the pod; Beach Fest), Scooter Row's airstrip on the
     east edge lawn with its hangars on the block beside it (air taxi, delivery plane, cargo drone), and the Flats' own Marina road bays and airfield hangar */
  for(const [k,t] of [['plb36847,33545','SITE SHED (planned)'],['plb32037,75449','FLEET ROAD BAYS (planned)'],['plb105818,22700','FLEET HANGARS (planned)']]){const b=BL.find(q=>q.key===k);
    if(b&&(!focus||focus===b.hood)){poly(b.poly,'#a9cbee','#24497a',lw*1.6);const c0=cen(b.poly);lab(c0[0],c0[1],t,'#24497a',focus?14:10)}}
  if(!focus||focus==='Scooter Row'){poly([[110260,21161],[113060,21161],[113060,24639],[110260,24639]],'#8fa8c8','#24497a',lw);lab(111660,22900,'FLEET AIRSTRIP (planned)','#24497a',focus?14:10)}
  if(!focus||focus==='The Flats'){lab(1650,21331,'FLEET ROAD BAYS (planned)','#24497a',focus?14:10);lab(27990,20420,'AIRFIELD HANGAR (planned)','#24497a',focus?14:10)}
  if(!focus||focus==='The Flats'||focus==='Sugar Hill'||focus==='University'){lab(31841,13173,'GO-KARTS (planned)','#c0392b',focus?16:11);lab(28592,29940,'CAR WASH (planned)','#1f7a9c',focus?16:11)}   /* (Sir, 2026-12-26: the two leftover gaps) */
  for(const q of svc){if(!q.b||(focus&&q.b.hood!==focus))continue;lab(q.b.cx,q.b.cy,q.k==='School'&&q.b.hood==='Market Dist.'?'DRIFTWOOD ELEMENTARY':q.k.toUpperCase(),q.k==='School'?'#b85d10':q.k==='City Hall'?'#8a6a00':'#b02020',focus?16:11)}
  for(const b of L){if(focus&&b.hood!==focus)continue;const t={garage:'P',market:'MARKET',dorm:focus?'DORMS':''}[b.use];if(t)lab(b.cx,b.cy,t,b.use==='garage'?'#333':'#7a2a14',focus?14:10)}
  {const CB=L.filter(b=>b.use==='campus'&&(!focus||b.hood===focus));if(CB.length){const x=CB.reduce((a,b)=>a+b.cx,0)/CB.length,y=CB.reduce((a,b)=>a+b.cy,0)/CB.length;lab(x,y,'CAMPUS','#7a2a14',focus?18:11)}}
  if(!focus)for(const h0 of hoods){const h=h0;const nm=h0;const [a,q]=T(HC[h][0],HC[h][1]-B*0.9);c.font='bold 24px sans-serif';c.lineWidth=5;c.strokeStyle='rgba(255,255,255,0.92)';c.strokeText(nm,a-c.measureText(nm).width/2,q);c.fillStyle='#222';c.fillText(nm,a-c.measureText(nm).width/2,q)}
  /* BUILT, BUT NOT ON THE MAP BEFORE (Sir, 2026-12-22: "lets get all of these on our map"): each from the game's own plan of it */
  {const fs2=focus?12:9,R4=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
   const cityOK=(x,y)=>!focus||(focus==='The Flats'?!spInPlan(x/B,y/B):((hoodAtWorld(x,y)||{}).n===focus));
   const site=(Q,fill,t,bg)=>{const [x,y]=cen(Q);if(!cityOK(x,y))return;poly(Q,fill,'#222',lw);if(t)lab(x,y,t,bg,fs2)};
   const line=(pts,col,w,dash)=>{c.save();c.setLineDash(dash||[]);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.stroke();c.restore()};
   try{site(R4(SK_PLAN.X0,SK_PLAN.X1,SK_PLAN.Y0,SK_PLAN.Y1),'#b4bac0','SKATE PARK','#4d5560')}catch(e){}
   try{site(R4(FY_PLAN.X0,FY_PLAN.X1,FY_PLAN.Y0,FY_PLAN.Y1),'#c97a6a','FIRE TRAINING YARD','#a02a1e')}catch(e){}
   try{site(R4(PP_PLAN.X0,PP_PLAN.X1,PP_PLAN.Y0,PP_PLAN.Y1),'#cfe0a0','PAW POINT DOG PARK','#5f7d2a')}catch(e){}
   try{site(R4(GARDEN.ox+GARDEN.A0,GARDEN.ox+GARDEN.A1,GARDEN.oy+GARDEN.B0,GARDEN.oy+GARDEN.B1),'#9c7a4f','COMMUNITY GARDEN','#5f7d2a')}catch(e){}
   try{site(R4(CPL_PARK.X0,CPL_PARK.X1,CPL_PARK.Y0,CPL_PARK.Y1),'#a7d48e',"LETTERS' PARK",'#3f7d3a')}catch(e){}
   try{const A=SP_PLAN.AREA,Q=SP_PLAN.POST;site(R4(A.x0,A.x1,A.y0,A.y1),'#c9ccd2',null);site(R4(Q.x0,Q.x1,Q.y0,Q.y1),'#24497a','SECURITY POST','#24497a')}catch(e){}
   /* KICKSTAND WORKS: its yards, buildings and gates (kwbLayout, indSites) */
   try{const S=indSites().find(q=>q.name==='Kickstand Works'),K=kwbLayout();if(S&&K&&cityOK(...cen(S.yards[0]))){
     for(const Y of S.yards)poly(Y,'#a9a69c','#555',lw);
     for(const b of [...(K.blds||[]),K.hall,K.fc,K.dsp,K.link].filter(Boolean))if(b.Q)poly(b.Q,'#6b5a48','#222',lw);
     for(const G of S.gates||[]){const [a,q]=T(G.x,G.y);c.fillStyle='#f2c230';c.fillRect(a-3,q-3,6,6)}
     const all=S.yards.flat();lab(all.reduce((t,p)=>t+p[0],0)/all.length,Math.max(...all.map(p=>p[1]))+450,'KICKSTAND WORKS','#6b3a12',focus?14:10)}}catch(e){}
   /* GANTRY CEMETERY: its block, chapel and headstones (gcPlan) */
   try{const G=gcPlan.c;if(G&&cityOK(G.x,G.y)){poly(G.b.poly,'#b9c7a8','#555',lw);c.fillStyle='#6a6a64';for(const st of G.stones){const [a,q]=T(st.x,st.y);c.fillRect(a-0.8,q-0.8,1.6,1.6)}
     const [a,q]=T(G.x,G.y);c.fillStyle='#6a6a64';c.fillRect(a-4,q-4,8,8);lab(G.x,G.y-500,'GANTRY CEMETERY','#4d4d48',focus?13:10)}}catch(e){}
   /* THE FAIRGROUNDS (FAIR): the walled ground, its paths, the Ferris wheel, its two car parks */
   if(P._fair&&cityOK(53250,4000)){const f=P._fair,poly=Q=>{c.beginPath();Q.forEach((p,k)=>{const [a,q]=T(p[0],p[1]);k?c.lineTo(a,q):c.moveTo(a,q)})};
     for(const b of f.lots.concat(f.b)){poly(b.poly);c.closePath();c.fillStyle=b.fair==='fair'?'#a9cf93':'#a7abb1';c.fill()}
     c.lineJoin=c.lineCap='round';c.strokeStyle='#e3d3a8';for(const [Q,w] of fairPaths(P)){poly(Q);c.lineWidth=Math.max(1,w*SC);c.stroke()}
     c.fillStyle='#e3d3a8';for(const [x,y,r] of FAIR.plazas){const [a,q]=T(x,y);c.beginPath();c.arc(a,q,r*SC,0,Math.PI*2);c.fill()}
     frMarks(c,T);poly(f.poly);c.closePath();c.strokeStyle='#a8583f';c.lineWidth=focus?3:2;c.stroke();
     {const [a,q]=T(...fwAt(-FW.R,0)),[d,e]=T(...fwAt(FW.R,0));c.beginPath();c.moveTo(a,q);c.lineTo(d,e);c.strokeStyle='#c8322a';c.lineWidth=focus?5:3;c.stroke()}
     lab(53250,1900,'FAIRGROUNDS','#7a3a28',focus?15:11);if(focus)for(const [x,y,t] of [[50150,3600,'COASTER'],[50750,1290,'SWINGS'],[52240,3930,'BUMPER CARS'],[54760,4500,'GAMES ROW'],[55850,5450,'FOOD COURT'],[54370,1000,'SHOW BARN'],[53330,2700,'FERRIS WHEEL']])lab(x,y,t,'#4d3a6a',9);if(focus)for(const S of FAIR.lots)lab(S.at[0],S.at[1],'FAIR PARKING','#3c434c',10)}
   /* CAROUSEL LIGHTS at Ferris Field (clCarPlan) */
   try{const C=clCarPlan(grid);if(C&&cityOK(C.x,C.y)){const [a,q]=T(C.x,C.y);c.beginPath();c.arc(a,q,Math.max(3,CL_CAR.R*SC),0,Math.PI*2);c.fillStyle='#c8322a';c.fill();c.strokeStyle='#f4f2ec';c.lineWidth=1.5;c.stroke();lab(C.x,C.y+520,'CAROUSEL LIGHTS','#8a2420',focus?13:10)}}catch(e){}
   /* the plan's two test buildings (plLots) */
   try{for(const L of plLots(grid.plan)){const e=L.e,W2=(a,b)=>[L.ux+e.dv.x*a+e.rv.x*b,L.uy+e.dv.y*a+e.rv.y*b];const Q=[W2(0,0),W2(L.u.w,0),W2(L.u.w,-L.D),W2(0,-L.D)];site(Q,L.lib==='Sandpiper Bakery'?'#c9864f':'#6fa36a',focus?L.lib:null,'#5a3a1a');if(!focus&&cityOK(...cen(Q)))lab(cen(Q)[0],cen(Q)[1]-380,L.lib==='Sandpiper Bakery'?'BAKERY':'BUNGALOW','#5a3a1a',9)}}catch(e){}
   /* THE OVERPASSES: each deck over its span (spOverGeo: the curve, its open span fLo/fHi about the middle), the ramps lighter */
   try{for(const o of grid.plan.overs||[]){const G=spOverGeo(o,grid.plan),C=G.C,n=48,pts=[],deck=[];for(let i=0;i<=n;i++){const s=C.len*i/n,p=C.at(s,0);pts.push([p.x,p.y]);if(s>=G.H-G.fLo&&s<=G.H+G.fHi)deck.push([p.x,p.y])}
     if(!cityOK(pts[n>>1][0],pts[n>>1][1]))continue;line(pts,'#9aa0aa',Math.max(2,2*G.Wd*SC),[]);line(deck,'#3f4652',Math.max(2.5,2*G.Wd*SC),[]);line(deck,'#e8e6df',Math.max(0.8,G.Wd*SC*0.15),[]);
     const m=deck[deck.length>>1]||pts[n>>1];lab(m[0]+500,m[1]-500,'OVERPASS','#3f4652',focus?12:8)}}catch(e){}
  if(!focus){const b=L[171];if(b&&!b.gone){poly(b.poly,'rgba(242,201,76,0.55)','#8a6d12',Math.max(1,SC*40));lab(b.cx,b.cy,'GAS + DINER','#b5651d',9)}}   /* the town's gas station and diner, Scooter Row's avenue crossing by the overpass (Sir, 2026-12-26) */
   /* THE RACE COURSES: the Cone Slalom down Sierra Vista (CS_PLAN.path), the Foothill Scramble along the foothills (fsPlan) */
   try{if(!focus||focus==='The Flats'){const P0=CS_PLAN.path.map(p=>[p.x,p.y]);line(P0,'#d8322e',Math.max(2,SC*120),[6,4]);lab(P0[0][0],P0[0][1]-500,'CONE SLALOM','#d8322e',focus?12:9)}}catch(e){}
   try{if(!focus||focus==='The Flats'){const F=fsPlan().ss.filter((q,i)=>i%3===0).map(q=>[q.x,q.y]);line(F,'#e8742a',Math.max(2,SC*120),[6,4]);const m=F[F.length>>2];lab(m[0],m[1]-500,'FOOTHILL SCRAMBLE','#b3521a',focus?12:9)}}catch(e){}
   /* the plan's parks by name, on a hood's own map */
   if(focus&&focus!=='The Flats'&&focus!=='SEA')for(const b of grid.plan?plBlocks(grid.plan).list:[]){if(!b.park||!cityOK(b.cx,b.cy))continue;c.font='bold 11px sans-serif';const [a,q]=T(b.cx,b.cy),t=b.park.name,w=c.measureText(t).width+6;c.fillStyle='rgba(255,255,255,0.85)';c.fillRect(a-w/2,q-10,w,14);c.fillStyle='#2f5f2a';c.fillText(t,a-w/2+3,q+1)}
  }
  /* MOUNTAIN TRAILS (Sir, 2026-12-22: "lets plan for more trails in the mountains surrounding the city in a few key spots"): the trails
     already built solid brown (the foothills' benches and climbs: fhPlan; the east band's trail: eastGeo), the planned ones dashed green
     with their trailheads (MTN_PLAN: control points in blocks, a loop where one rings a lake). Planned, not built: each is sited here first */
  if(!focus||focus==='The Flats'||focus==='SEA'){
   const line=(pts,col,w,dash)=>{c.save();c.setLineDash(dash||[]);c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.stroke();c.restore()};
   const smooth=cp=>{const o=[];for(let i=0;i<cp.length-1;i++){const p0=cp[Math.max(0,i-1)],p1=cp[i],p2=cp[i+1],p3=cp[Math.min(cp.length-1,i+2)];for(let k=0;k<12;k++){const t=k/12,t2=t*t,t3=t2*t,f=(a,b,c2,d)=>0.5*(2*b+(c2-a)*t+(2*a-5*b+4*c2-d)*t2+(3*b-a-3*c2+d)*t3);o.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])])}}o.push(cp[cp.length-1]);return o};
   try{for(const t of fhPlan().trails)line(t.ss.map(q=>[q.x,q.y]),'#8b6a3e',Math.max(1.5,SC*200),[])}catch(e){}
   try{const G=eastGeo(grid);line(G.tr.x.map((x,i)=>[x,G.tr.y[i]]),'#8b6a3e',Math.max(1.5,SC*200),[])}catch(e){}
   const ringB=(cx,cy,rx,ry,rot,out)=>{const o=[],cs=Math.cos(rot),sn=Math.sin(rot);for(let k=0;k<=36;k++){const a=k/36*Math.PI*2,ex=Math.cos(a)*(rx*B+out),ey=Math.sin(a)*(ry*B+out);o.push([cx*B+ex*cs-ey*sn,cy*B+ex*sn+ey*cs])}return o};
   let PAL=null;try{const r=ncPalmaRing(northHillsTopY(-WG_COAST.EXT*B-B*WG_HILLS.SV_TOE),0);PAL=[r.reduce((t,q)=>t+q.x,0)/r.length/B,r.reduce((t,q)=>t+q.y,0)/r.length/B]}catch(e){PAL=[NC_PALMA.x,NC_PALMA.y]}
   const TW=NC_TARNS[0],TE=NC_TARNS[1],ML=NC_LAKES[0],L2=NC_LAKES[1],L3=NC_LAKES[2];
   let RR=[10.2,-2.4];try{RR=[31900/B,fhShelfY(5,31900)/B]}catch(e){}
   const MTN_PLAN=[
     {name:'High Plateau Traverse',head:RR,cp:[RR,[11.6,-3.9],[TW[0]-0.9,TW[1]+0.2],[TW[0],TW[1]+TW[3]+0.35],[TW[0]+1.1,TW[1]+0.1],[17.5,-5.5],[PAL[0]-NC_PALMA.rx-0.45,PAL[1]-0.2],[PAL[0],PAL[1]-NC_PALMA.ry-0.4],[PAL[0]+NC_PALMA.rx+0.45,PAL[1]-0.2],[28.5,-5.7],[TE[0]-0.8,TE[1]+0.1],[TE[0],TE[1]+TE[3]+0.3],[TE[0]+0.9,TE[1]],[33.6,-4.9]],end:'lookout'},
   ];
   for(const t of MTN_PLAN){const P2=smooth(t.cp.map(p=>[p[0]*B,p[1]*B]));line(P2,'#ffffff',Math.max(3,SC*320),[]);line(P2,'#19a35b',Math.max(2,SC*220),[7,4]);
     for(const L of [t.loop,...(t.loop2||[])].filter(Boolean)){const R=ringB(...L);line(R,'#ffffff',Math.max(3,SC*320),[]);line(R,'#19a35b',Math.max(2,SC*220),[7,4])}
     const [ha,hq]=T(t.head[0]*B,t.head[1]*B);c.fillStyle='#19a35b';c.strokeStyle='#fff';c.lineWidth=1.5;c.fillRect(ha-5,hq-5,10,10);c.strokeRect(ha-5,hq-5,10,10);
     if(t.end){const e=t.cp[t.cp.length-1],[ea,eq]=T(e[0]*B,e[1]*B);c.beginPath();c.moveTo(ea,eq-8);c.lineTo(ea+7,eq+5);c.lineTo(ea-7,eq+5);c.closePath();c.fillStyle='#19a35b';c.fill();c.stroke()}
     const m=t.cp[Math.floor(t.cp.length/2)];lab(m[0]*B,m[1]*B-420,t.name+' (planned)','#127a43',focus?13:10)}
  }
  overlay(c,T,SC,focus);
  if(title){c.fillStyle='#fff';c.fillRect(0,0,W,ty);c.fillStyle='#222';c.font='bold 26px sans-serif';c.fillText(title,16,38);if(sub){c.font='18px sans-serif';c.fillText(sub,16,74)}}
  const K=[[COL.house,'House'],['#2f5f2a','Corner house'],[COL.shop,'Shop'],['#8a4a22','Corner shop'],[COL.beach,'Beach shop'],[COL.warehouse,'Warehouse'],[COL.dock,'Waterfront'],[COL.apts,'Apartments'],[COL.hall,'Campus hall'],[COL.dorm,'Dorm'],
    [COL.tall,'Downtown: tallest'],[COL.tower,'Downtown: towers'],[COL.mid,'Mid-rise'],[COL.cityhall,'City Hall'],[COL.hospital,'Hospital'],[COL.school,'School'],[COL.market,'Market hall'],[COL.garage,'Parking garage'],['#3d6fb0','Fleet hall (yard grey)'],['#d4a017','Depot: his'],['#c2185b','Depot: for lease'],['#3f4652','Overpass deck'],['#d8322e','Race course (dashed)'],['#8b6a3e','Trail (built)'],['#19a35b','Trail (planned, dashed)'],['#9da1a8','Lot + service lane'],[SVC.Fire,'Fire station'],[SVC.Police,'Police'],[SVC.Post,'Post office'],['#ffd400','Walk-in shop (star)'],['#00c2ff','Pickup spot (dot)'],['#3f7d3a','Park: trees, path, benches'],[COL.plaza,'Plaza'],[COL.greenway,'Greenway']];
  /* THE STRAND (the plan, as the Flats' coast row and the South Bay's): beach houses all down the west coast and along the south,
     backs to the sand, on the boardwalk; the hoods' streets dead-end short of them, a walk-street gap at each end; gaps at the pier,
     the river mouth and the harbour. Each hood's stretch has its own coastal flavour. */
  {const gy=(grid.rows-1)*B,gx=(grid.cols-1)*B,e1=ROAD_HALF+SIDEWALK_W,D0=861,D1=1386;reseed(9191);
   const FLV={
     'University':   {tag:'SURF SHACKS',          w:[380,560],  g:90,  d:[0.75,1],  cols:['#3aa6a0','#e8c547','#e8775f','#6fb7d6']},
     'Meridian Hts.':{tag:'GLASS BEACH HOUSES',   w:[820,1150], g:200, d:[1,1.08],  cols:['#7d93a8','#8fa6b8'],edge:'#f4f7fa'},
     'Market Dist.': {tag:'BOARDWALK SHOP-HOUSES',w:[440,680],  g:0,   d:[0.95,1],  cols:['#d0845a','#c9a06a','#b86f4c']},
     'Little Harbor':{tag:'SHINGLE COTTAGES',     w:[420,620],  g:170, d:[0.8,0.95],cols:['#8c9aa3','#a3aeb3','#7f8e96']},
     'Palm Gardens': {tag:'MISSION VILLAS',       w:[900,1250], g:280, d:[1,1.1],   cols:['#e7b4a6','#efc9b8'],roof:'#b5523b'}};
   const DEF={tag:'',w:[500,1000],g:140,d:[1,1],cols:['#6a9e63']};
   const fl=(x,y)=>FLV[(hoodAtWorld(x,y)||{}).n]||DEF;
   const ends=[];for(const S of STREETS)for(const u of [0,S.C.len]){const q=S.C.at(u,0);ends.push([q.x,q.y,S.w])}
   const wet=(x0,y0,x1,y1)=>{for(let k=0;k<=4;k++)for(let m=0;m<=2;m++){const x=x0+(x1-x0)*k/4,y=y0+(y1-y0)*m/2;if(riverWaterAt(grid,x,y))return true}return false};
   const hb=(x0,y0,x1,y1,F,side)=>{const [a,q]=T(x0,y0),W=(x1-x0)*SC,H=(y1-y0)*SC;c.fillStyle=F.cols[Math.floor(rng()*F.cols.length)];c.fillRect(a,q,W,H);
     if(F.roof){c.fillStyle=F.roof;side==='w'?c.fillRect(a,q,W*0.35,H):c.fillRect(a,q+H*0.65,W,H*0.35)}
     c.strokeStyle=F.edge||'#2b2b2b';c.lineWidth=Math.max(F.edge?1:0.4,SC*(F.edge?30:10));c.strokeRect(a,q,W,H)};
   const runs=[];
   const row=(a0,a1,at,gap,put)=>{let u=a0;while(u<a1){const F=at(u),w=F.w[0]+rng()*(F.w[1]-F.w[0]);if(u+w>a1)break;const g=gap(u,u+w);if(g){u=g;continue}put(u,u+w,F);
     const r=runs[runs.length-1];if(r&&r.F===F&&r.side===put.side&&u-r.u1<2*B)r.u1=u+w;else runs.push({F,side:put.side,u0:u,u1:u+w});u+=w+F.g}};
   const PY=13*B;
   /* the west coast, from the Flats' last row down to the south corner */
   const HS={w:[],s:[]},HQ=[];const pw=(u0,u1,F)=>{const d=(D1-D0)*(F.d[0]+rng()*(F.d[1]-F.d[0]));HQ.push([-D0-d,u0,-D0,u1,F,'w']);HS.w.push([u0,u1])};pw.side='w';
   row(9*B+e1,gy-e1,u=>fl(1500,u),(u0,u1)=>{if(u1>PY-0.8*B&&u0<PY+0.8*B)return PY+0.8*B;
     for(const [x,y,w] of ends)if(x>500&&x<1400&&u1>y-w-60&&u0<y+w+60)return y+w+60;
     if(wet(-D1,u0,-D0,u1))return u1+200;return 0},pw);
   /* the south coast, behind the boardwalk, the harbour left clear */
   const ps=(u0,u1,F)=>{const d=(D1-D0)*(F.d[0]+rng()*(F.d[1]-F.d[0]));HQ.push([u0,gy+D0,u1,gy+D0+d,F,'s']);HS.s.push([u0,u1])};ps.side='s';
   row(e1,gx-e1,u=>fl(u,gy-1500),(u0,u1)=>{if(u1>HB0-0.2*B&&u0<HB1+0.2*B)return HB1+0.2*B;
     for(const [x,y,w] of ends)if(y>gy-1400&&y<gy-500&&u1>x-w-60&&u0<x+w+60)return x+w+60;
     if(wet(u0,gy+D0,u1,gy+D1))return u1+200;return 0},ps);
   /* THE BACK ALLEY: a lane down the street side of each row (the Strand's alleys), run on through the walk-street gaps and broken
      only at the pier, the river and the harbour; every house a driveway from its garage out to it */
   {const AC=400,AW=120,DW=95,DR='#cfc8b8',AL='#8a8d93',R=(x0,y0,x1,y1,f)=>{const [a,q]=T(Math.min(x0,x1),Math.min(y0,y1));c.fillStyle=f;c.fillRect(a,q,Math.abs(x1-x0)*SC,Math.abs(y1-y0)*SC)};
    for(const sd of ['w','s']){const L=HS[sd].sort((a,b)=>a[0]-b[0]);let seg=null;const segs=[];
     for(const h of L){if(seg&&h[0]-seg[1]<1.1*B)seg[1]=h[1];else{seg=[h[0],h[1]];segs.push(seg)}}
     /* the sidewalk the houses front onto (as the Flats' coast row), between their fronts and the alley */
     /* the row is a block as every hood's is: its lot, its sidewalk the white edge round it, out to the alley */
     const RING=SIDEWALK_W*0.6,blkR=(x0,y0,x1,y1)=>{const [a,q]=T(x0,y0);c.fillStyle='#eef3e4';c.strokeStyle='#f6f3ec';c.lineWidth=Math.max(1,SIDEWALK_W*SC*1.2);c.lineJoin='round';c.beginPath();c.rect(a,q,(x1-x0)*SC,(y1-y0)*SC);c.fill();c.stroke()};
     for(const g of segs)sd==='w'?blkR(-D1-150,g[0]-120,-AC-AW-RING,g[1]+120):blkR(g[0]-120,gy+AC+AW+RING,g[1]+120,gy+D1+150);
     for(const g of segs)sd==='w'?R(-AC-AW,g[0],-AC+AW,g[1],AL):R(g[0],gy+AC-AW,g[1],gy+AC+AW,AL);
     /* the dead-end streets reach the alley (cars in; the walk street goes on between the houses to the sand) */
     for(const g of segs)for(const [x,y,w] of ends){if(sd==='w'&&x>500&&x<1400&&y>g[0]-300&&y<g[1]+300)R(-AC,y-AW*1.3,x,y+AW*1.3,AL);
      if(sd==='s'&&y>gy-1900&&y<gy&&x>g[0]-300&&x<g[1]+300)R(x-AW*1.3,y,x+AW*1.3,gy+AC,AL)}
     for(const h of HQ)if(h[5]===sd)hb(...h);
     for(const h of L){const m=h[0]+(h[1]-h[0])*0.3;sd==='w'?R(-D0-10,m-DW,-AC-AW+10,m+DW,DR):R(m-DW,gy+AC+AW-10,m+DW,gy+D0+10,DR)}}}
   /* PIER PLAZA: where the pier lands, the Strand gives way to the beach's busiest stretch -- restaurants and shops round a plaza on the
      boardwalk, parking lots behind them off the hoods' street ends */
   {const R=(x0,y0,x1,y1,f)=>{const [a,q]=T(Math.min(x0,x1),Math.min(y0,y1));c.fillStyle=f;c.fillRect(a,q,Math.abs(x1-x0)*SC,Math.abs(y1-y0)*SC)};
    const ob=(x0,y0,x1,y1,f)=>{R(x0,y0,x1,y1,f);const [a,q]=T(x0,y0);c.strokeStyle='#2b2b2b';c.lineWidth=Math.max(0.5,SC*12);c.strokeRect(a,q,(x1-x0)*SC,(y1-y0)*SC)};
    let Y0=PY-0.75*B,Y1=PY+0.75*B;{let a=-1e9,b=1e9;for(const h of HS.w){if(h[1]<PY)a=Math.max(a,h[1]);if(h[0]>PY)b=Math.min(b,h[0])}if(a>-1e9)Y0=a+260;if(b<1e9)Y1=b-260}const XS=-1560,XE=560;
    {const [a,q]=T(XS,Y0);c.fillStyle='#f3e3d8';c.strokeStyle='#f6f3ec';c.lineWidth=Math.max(1,SIDEWALK_W*SC*1.2);c.lineJoin='round';c.beginPath();c.rect(a,q,(XE-XS)*SC,(Y1-Y0)*SC);c.fill();c.stroke()}
    R(XS,PY-0.13*B,-260,PY+0.13*B,'#d9d3ec');                                         // the plaza at the pier's foot
    for(const k of [-1,1]){const yA=k<0?Y0+140:PY+0.13*B+120,yB=k<0?PY-0.13*B-120:Y1-140,n=Math.max(2,Math.round((yB-yA)/560)),st=(yB-yA)/n;
     for(let i=0;i<n;i++){const ya=yA+i*st+30,yb=yA+(i+1)*st-30,rest=(i+(k>0?1:0))%2===0;
      ob(-1460,ya,-880,yb,rest?'#c9864f':'#d9a86c');if(rest)R(-1560,ya+40,-1460,yb-40,'#e8d9a8')}   // restaurants (a patio on the boardwalk side) and shops
     /* a parking lot behind them: its stalls in rows */
     const pa=k<0?Y0+160:PY+0.13*B+140,pb=k<0?PY-0.13*B-140:Y1-160;R(-700,pa,XE-120,pb,'#9a9da3');
     c.strokeStyle='#f4f4f4';c.lineWidth=Math.max(0.5,SC*25);for(let x=-640;x<XE-160;x+=260){for(const yy of [pa+60,pb-60]){const [a1,b1]=T(x,yy),[a2,b2]=T(x,yy+(yy<(pa+pb)/2?420:-420));c.beginPath();c.moveTo(a1,b1);c.lineTo(a2,b2);c.stroke()}}
     LATE.push(()=>lab((-700+XE-120)/2,(pa+pb)/2+60,'P','#2f5f9e',focus?14:10))}
    /* the lots off the dead-end streets */
    for(const [x,y,w] of ends)if(x>500&&x<1600&&y>Y0+200&&y<Y1-200)R(XE-140,y-160,x,y+160,'#8a8d93');
    LATE.push(()=>{lab((XS-260)/2,PY,'PIER PLAZA','rgba(60,40,90,0.88)',focus?13:9);lab(-1170,Y1-0.08*B,'restaurants · shops','#7a4a1a',focus?11:8)})}
   /* each stretch named on the sand */
   const EXT=B*WG_COAST.EXT,BO=B*WG_COAST.BOARD;const seen=new Set();
   for(const r of runs){if(!r.F.tag)continue;const k=r.F.tag+r.side;if(seen.has(k))continue;seen.add(k);const m=(r.u0+r.u1)/2;
     if(r.side==='w')lab(-EXT-BO-B*0.42,m,r.F.tag,'#6a3f14',focus?13:9);else lab(m,gy+EXT+BO+B*0.62,r.F.tag,'#6a3f14',focus?13:9)}
   lab(-EXT-B*0.3,gy*0.8,'THE STRAND','#7a4a1a',focus?14:10)}
  /* the high-end block: one unbroken run of boutiques round its fronts (shopfronts on every street, the corners included), a courtyard
     garden in the middle -- laid over its ordinary units */
  for(const b of LUXE){const P=b.poly,n=P.length;let A=0;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];A+=p[0]*q[1]-q[0]*p[1]}const sg=A>0?1:-1;
    const path=()=>{c.beginPath();P.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath()};
    c.save();path();c.clip();c.fillStyle='#efe3cf';path();c.fill();
    const quad=(pts,f)=>{c.beginPath();pts.forEach((p,i)=>{const [a,q]=T(p[0],p[1]);i?c.lineTo(a,q):c.moveTo(a,q)});c.closePath();c.fillStyle=f;c.fill()};
    for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],L2=Math.hypot(dx,dy);if(L2<300)continue;const ux=dx/L2,uy=dy/L2,nx=-uy*sg,ny=ux*sg,D=560;
      for(let u=40;u+300<L2;){const w=Math.min(520,L2-u-40);const x0=p[0]+ux*u,y0=p[1]+uy*u,x1=x0+ux*w,y1=y0+uy*w;
        quad([[x0,y0],[x1,y1],[x1+nx*D,y1+ny*D],[x0+nx*D,y0+ny*D]],'#2f4b6e');
        quad([[x0,y0],[x1,y1],[x1+nx*70,y1+ny*70],[x0+nx*70,y0+ny*70]],'#d8b45a');u+=w+70}}
    c.restore();{const [a,q]=T(b.cx,b.cy);c.fillStyle='#9fcf8a';c.beginPath();c.arc(a,q,Math.max(2,300*SC),0,7);c.fill()}}
  for(const b of LUXE)LATE.push(()=>lab(b.cx,b.cy,'HIGH-END SHOPS','#2f4b6e',focus?12:9));
  for(const f of LATE)f();
  const ky=H-KH+8;c.fillStyle='#fff';c.fillRect(0,ky-8,W,KH);c.lineWidth=1;c.font='bold 13px sans-serif';const per=Math.ceil(K.length/3),cw=(W-20)/per;
  K.forEach(([cl,t],i)=>{const x=12+(i%per)*cw,y=ky+Math.floor(i/per)*36;c.fillStyle=cl;c.fillRect(x,y,20,18);c.strokeStyle='#333';c.strokeRect(x,y,20,18);c.fillStyle='#222';c.fillText(t,x+26,y+14)});
  return cv.toDataURL('image/png')};
const png={};const all=L.map(b=>b.bb);const X0=Math.min(...all.map(q=>q[0]),...grid.blocks.map(b=>b.x0))-B*0.4,Y0=Math.min(...all.map(q=>q[1]),...grid.blocks.map(b=>b.y0))-B*0.4,X1=Math.max(...all.map(q=>q[2]))+B*0.4,Y1=Math.max(...all.map(q=>q[3]))+B*0.4;
png['plan_TheFlats.png']=(()=>{const FB=grid.blocks.filter(b=>!spInPlan(b.cx/B,b.cy/B));return draw(Math.min(...FB.map(b=>b.x0))-B*0.4,Math.min(...FB.map(b=>b.y0))-B*0.4,Math.max(...FB.map(b=>b.x1))+B*0.4,Math.max(...FB.map(b=>b.y1))+B*0.4,2200,'The Flats, as built: every house, shop and landmark','The Flats','Houses green, shops brown, the landmarks in purple and named; the named shops on their block edges')})();
  png['plan_northwest.png']=draw(-4.2*B,-6.2*B,9.5*B,1.2*B,2200,'The north-west: Pelican Harbor, Sierra Vista, the top of the Flats',null,'');
  png['plan_coast.png']=draw(-6.5*B,-8.4*B,42.2*B,32.5*B,2400,'The whole city, the Flats as built, the new seafront and harbour',null,'');
  png['plan_seafront.png']=draw(-0.5*B,24.2*B,35.5*B,31.5*B,2600,'The new Boardwalk: the seafront along the south coast','SEA','Beach and boardwalk the length of the coast, the pier, Shore Road, hotels and beach shops facing the sea, the lagoon walk to the east');
  png['plan_harbour.png']=draw(rxAt(25*B)-4*B,21.5*B,rxAt(25*B)+4*B,30.5*B,1800,'Little Harbor: the inner basin and the harbour','Little Harbor','The river widened into a basin through the hood, a lift bridge at the south street, the harbour at the mouth');
  png['plan_city.png']=draw(X0,Y0,X1,Math.max(Y1,31.5*B),2800,'City plan: every hood',null,'Downtown round the north roundabout (Scooter Row); each hood with its own character, a school, fire, police and post office');
{const x0=core.cx-B*4.2,y0=core.cy-B*2.6;png['plan_Downtown.png']=draw(x0,y0,core.cx+B*4.2,core.cy+B*3.6,1800,'Downtown (Scooter Row)',null,'Five tallest towers at the heart, towers round them, City Hall on the roundabout, two parking garages')}
const summ={};
for(const h of hoods){const HB=L.filter(b=>b.hood===h);const x0=Math.min(...HB.map(b=>b.bb[0]))-B*0.3,y0=Math.min(...HB.map(b=>b.bb[1]))-B*0.3,x1=Math.max(...HB.map(b=>b.bb[2]))+B*0.3,y1=Math.max(...HB.map(b=>b.bb[3]))+B*0.3;
  const S=stat[h];const u=units.filter(q=>q.hood===h);const cnt=k=>u.filter(q=>q.use===k).length;
  const parts=[['houses',cnt('house')+(S.corner&&0)],['shops',cnt('shop')+cnt('beach')],['warehouses',cnt('warehouse')],['waterfront',cnt('dock')],['apartment buildings',cnt('apts')],['dorms',cnt('dorm')],['corner buildings',corners.filter(q=>q.hood===h).length],['shop lots',lots.filter(q=>q.hood===h).length]].filter(q=>q[1]).map(q=>q[1]+' '+q[0]).join(', ');
  summ[h]={why:why[h]||'',parts};
  if(FY&&FY.b.hood===h)summ[h].fleet={block:FY.b.key,was:FY.was,hall:!!FY.hall};
  png['plan_'+h.replace(/[^A-Za-z]/g,'')+'.png']=draw(x0,y0,x1,y1,1800,h+': '+(why[h]||''),h,parts)}
return JSON.stringify({png,summ,svc:svc.map(q=>q.k+' '+(q.hood||q.b.hood))});})()
