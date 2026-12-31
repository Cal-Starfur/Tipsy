/* THE FAIRGROUNDS, proposed (docs/city-plan/fairgrounds.png): drawn over render.js's own map. Put this before render.js's body, call
   window.__ov(c, T, SC) at the end of its draw(), and draw(47700, -2350, 58000, 9750, 1900, title, 'Sugar Hill', ''). World units. */
window.__ov=(c,T,SC)=>{
const NB=[{"i": 223, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 3}, "area": 0.14, "svc": [], "poly": [[47568, 1324], [47602, 1310], [48009, 1636], [47638, 3760], [46933, 3623], [47285, 2252], [47420, 2058], [47482, 1876], [47481, 1595]]}, {"i": 224, "type": "commercial", "hood": "Sugar Hill", "use": null, "units": {"shop": 21}, "area": 0.31, "svc": [], "poly": [[49448, 801], [49398, 756], [49453, 736], [53112, 737], [53005, 2093], [52960, 2114], [52196, 1922], [51173, 1600], [50200, 1202]]}, {"i": 225, "type": "commercial", "hood": "Sugar Hill", "use": "mid", "units": {}, "area": 0.51, "svc": [], "poly": [[49362, 2481], [49407, 2452], [50308, 2849], [51338, 3217], [51094, 5978], [49790, 5805], [49993, 4180], [49109, 4003]]}, {"i": 226, "type": "park", "hood": "Sugar Hill", "park": "Ferris Field", "use": null, "units": {}, "area": 0.35, "svc": [], "poly": [[52785, 3636], [52833, 3594], [54145, 3852], [53918, 6287], [52569, 6134]]}, {"i": 227, "type": "commercial", "hood": "Old Town", "use": null, "units": {"shop": 11}, "area": 0.17, "svc": [], "poly": [[55611, 4029], [56285, 4081], [56320, 4115], [56174, 5460], [56003, 6576], [55433, 6490], [55401, 6456]]}, {"i": 228, "type": "housing", "hood": "Sugar Hill", "use": "plaza", "units": {}, "area": 0.05, "svc": [], "poly": [[54793, 2397], [54749, 2441], [54492, 2403], [54461, 2370], [54596, 778], [54634, 736], [54834, 738], [54864, 776]]}, {"i": 229, "type": "park", "hood": "Old Town", "park": "Chapel Yard", "use": null, "units": {}, "area": 0.33, "svc": [], "poly": [[56303, 1555], [56350, 1511], [59414, 1526], [59537, 1253], [59612, 1543], [59214, 1959], [58992, 2345], [58887, 2632], [57937, 2665], [56262, 2600]]}, {"i": 230, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 2}, "area": 0.17, "svc": [], "poly": [[57586, 6041], [57801, 4163], [58979, 4107], [59013, 4080], [59014, 3928], [59305, 4412]]}, {"i": 232, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 8}, "area": 0.19, "svc": [], "poly": [[63790, 736], [63824, 757], [63749, 828], [63211, 1247], [62643, 1603], [62219, 1814], [61997, 1616], [61619, 1373], [61052, 1193], [60935, 770], [60983, 736]]}, {"i": 288, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 8}, "area": 0.27, "svc": [], "poly": [[60495, 5317], [60541, 5330], [61097, 7591], [58637, 7076]]}, {"i": 290, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 17}, "area": 0.33, "svc": [], "poly": [[61578, 9193], [61641, 9293], [61732, 9615], [61004, 9917], [60457, 10363], [60237, 10925], [59863, 12478], [59219, 12352], [59349, 11758], [60118, 8922]]}, {"i": 292, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 5}, "area": 0.24, "svc": [], "poly": [[62279, 10985], [62334, 11001], [62739, 11806], [63279, 12719], [63270, 12771], [62790, 12858], [62475, 12873], [61815, 12836], [61322, 12753], [61686, 11262], [61762, 11197]]}, {"i": 303, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 2}, "area": 0.09, "svc": [], "poly": [[52761, 10153], [52816, 10121], [53937, 10384], [52460, 11405], [52398, 11406], [52383, 11367]]}, {"i": 304, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 6}, "area": 0.27, "svc": [], "poly": [[53196, 8698], [53168, 8653], [53409, 7718], [55065, 7924], [55731, 8044], [55426, 9365], [55370, 9414], [55182, 9145]]}, {"i": 305, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 4}, "area": 0.32, "svc": [], "poly": [[51277, 9895], [51179, 10304], [50859, 11221], [49675, 11002], [49008, 10810], [48608, 10650], [49072, 9441]]}, {"i": 402, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 3}, "area": 0.08, "svc": [], "poly": [[44406, 772], [44381, 739], [44670, 721], [44567, 572], [44604, 548], [46113, 849], [46151, 893], [45957, 1495]]}, {"i": 403, "type": "park", "hood": "Sugar Hill", "park": "Pier's End", "use": null, "units": {}, "area": 0.08, "svc": [], "poly": [[44799, 815], [44767, 761], [44818, 736], [46190, 749], [45866, 1829], [45804, 1816]]}, {"i": 512, "type": "housing", "hood": "Sugar Hill", "use": "school", "units": {}, "area": 0.16, "svc": ["School"], "poly": [[45842, 9091], [45293, 8716], [45461, 8413], [47583, 9061], [47616, 9098], [47263, 9991]]}, {"i": 514, "type": "housing", "hood": "Old Town", "use": null, "units": {"house": 18}, "area": 0.55, "svc": [], "poly": [[57762, 12036], [57710, 12071], [56382, 11863], [56343, 11831], [57195, 8283], [58635, 8583], [58672, 8616]]}, {"i": 667, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 1}, "area": 0.07, "svc": [], "poly": [[49551, 7326], [49601, 7288], [50755, 7434], [49974, 8118], [49434, 7993]]}, {"i": 718, "type": "housing", "hood": "Sugar Hill", "use": null, "units": {"house": 8}, "area": 0.43, "svc": [], "poly": [[48354, 5376], [48140, 6848], [47986, 7635], [46019, 7037], [46582, 5084]]}],P=(pts)=>{c.beginPath();pts.forEach((p,i)=>{const q=T(p[0],p[1]);i?c.lineTo(...q):c.moveTo(...q)});c.closePath()};
const fill=(pts,f,s,w)=>{P(pts);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke()}};
const circ=(x,y,r,f,s,w)=>{const q=T(x,y);c.beginPath();c.arc(q[0],q[1],r*SC,0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke()}};
const line=(pts,col,w,dash)=>{c.beginPath();pts.forEach((p,i)=>{const q=T(p[0],p[1]);i?c.lineTo(...q):c.moveTo(...q)});c.strokeStyle=col;c.lineWidth=w*SC;c.lineJoin='round';c.lineCap='round';c.setLineDash(dash?dash.map(d=>d*SC):[]);c.stroke();c.setLineDash([])};
const rot=(x,y,w,h,a)=>{const C=Math.cos(a),S=Math.sin(a);return [[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>[x+(u*C-v*S)/2,y+(u*S+v*C)/2])};
const lab=(x,y,t,bg,fs=17,fg='#fff')=>{c.font='bold '+fs+'px sans-serif';const L=t.split('\n'),w=Math.max(...L.map(l=>c.measureText(l).width))+12,q=T(x,y),h=L.length*(fs+4)+5;c.fillStyle=bg;c.fillRect(q[0]-w/2,q[1]-h/2,w,h);c.fillStyle=fg;c.textAlign='center';L.forEach((l,i)=>c.fillText(l,q[0],q[1]-h/2+(i+1)*(fs+4)-2));c.textAlign='left'};
/* the top street and the trailhead (built), which this map leaves out */
fill([[40000,-368],[70000,-368],[70000,368],[40000,368]],'#6b6e76');line([[40000,0],[70000,0]],'rgba(255,255,255,.6)',22,[160,160]);
fill([[49500,-1950],[54100,-1950],[54100,-420],[49500,-420]],'#97bf7d');fill([[50100,-1750],[51900,-1750],[51900,-620],[50100,-620]],'#5f636b');
for(let i=0;i<10;i++){line([[50250+i*165,-1750],[50250+i*165,-1450]],'#fff',16);line([[50250+i*165,-620],[50250+i*165,-920]],'#fff',16)}
line([[53176,-400],[53250,-1000],[52900,-1500],[53100,-2200]],'#a87f4a',130);fill(rot(52500,-1100,420,300,0),'#9a5a34','#333');
lab(51000,-1185,'TRAILHEAD CAR PARK\n(there now)','#454a52',15);lab(52640,-640,'Snack hut (there now)','#7a4a2a',14);lab(53600,-1750,'Ferris Climb','#7a5a2a',14);
/* the ground */
const F=[[49400,760],[54850,740],[54800,2400],[54960,2700],[54990,3650],[55400,3990],[56285,4060],[56320,4115],[56174,5460],[56003,6576],[55433,6490],[53918,6287],[52569,6134],[51094,5978],[49790,5805],[49993,4180],[49109,4003],[49330,2520]];
/* no pavement round it (Sir: "No side walk that should be a wall around the park"): the wall stands at the kerb, OUT its line, the fair's own ground up to it */
const PW=SIDEWALK_W,off=(p,d)=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}const g=a>0?1:-1;return p.map((b,i)=>{const o=p[(i-1+p.length)%p.length],e=p[(i+1)%p.length],n=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]);return [(v[1]-u[1])/l*g,-(v[0]-u[0])/l*g]},m=n(o,b),k=n(b,e),z=1+m[0]*k[0]+m[1]*k[1];return [b[0]+(m[0]+k[0])*d/z,b[1]+(m[1]+k[1])*d/z]})};
const F0=[[49400,760],[54860,740],[54860,2500],[54990,3650],[55400,3990],[56310,4070],[56174,5460],[56003,6576],[53918,6287],[52569,6134],[51094,5978],[49790,5805],[49993,4180],[49109,4003],[49330,2520]],OUT=off(F0,PW);
c.save();P(off(F0,PW+120));c.fillStyle='#6b6e76';c.strokeStyle='#6b6e76';c.lineWidth=200*SC;c.lineJoin='round';c.fill();c.stroke();c.restore();
fill(OUT,'#a4cc82');
/* the streets that go, faint */
c.save();P(OUT);c.clip();const old=[[[48600,900],[49700,1900],[51800,2850],[53900,3330],[55600,3500]],[[53900,200],[53650,3300]],[[52000,3000],[51750,6200]],[[54950,3400],[54600,6500]]];
for(const o of old)line(o,'rgba(107,110,118,.30)',560,[260,170]);
/* its own paths */
const path=(pts,w)=>{line(pts,'#c9ae7c',w+50)},top=(pts,w)=>line(pts,'#ecdcb4',w);
const W=[[[[53220,6700],[53250,5100]],420],[[[53250,4300],[53330,3080]],380],
 [[[49550,2050],[50600,2560],[51900,2900],[53330,3080],[54700,3260]],420],
 [[[50650,2600],[51250,2000],[51450,400]],280],[[[53330,3080],[53900,2250],[53900,1350],[53300,1130],[51420,1150]],240],
 [[[51880,2900],[51780,4300],[51820,5680],[53240,5830],[54750,5980]],300],[[[54700,3260],[54760,4500],[54640,6000]],340],
 [[[51800,4600],[53250,4700],[54760,4740]],260],[[[49600,5010],[49900,5070],[50050,5640],[50700,5700],[51820,5700]],200],[[[54640,6000],[55500,6120],[55850,5350],[55930,4500],[54760,4420]],200],[[[55880,4960],[56700,5030]],220]];
W.forEach(([p,w])=>path(p,w));W.forEach(([p,w])=>top(p,w));circ(53250,4700,560,'#c9ae7c');circ(53250,4700,535,'#ecdcb4');circ(53330,3080,790,'#c9ae7c');circ(53330,3080,765,'#ecdcb4');
c.restore();
/* the lawn for the band */
fill([[52680,5190],[53000,5230],[53000,5640],[52620,5590]],'#86bd66','#5b8f42',2);
/* THE RIDES */
circ(53250,4700,392,'#f1e3c0','#24302a',3);circ(53250,4700,272,'#c8342a','#7e1d20',3);for(let i=0;i<8;i++){const a=i*Math.PI/4;fill([[53250,4700],[53250+262*Math.cos(a),4700+262*Math.sin(a)],[53250+262*Math.cos(a+.39),4700+262*Math.sin(a+.39)]],'#f4ead2')}
/* the big wheel (at the middle of the midway: Sir, "We need a Ferris wheel where the fountain is planned") */
fill(rot(53330,3080,1400,480,.1),'#d5c8a8','#8a7a55',3);{const w=rot(53330,3080,1240,150,.1);fill(w,'#d94c86','#7b1f48',3);for(let i=0;i<9;i++){const u=-560+i*140;circ(53330+u*Math.cos(.1),3080+u*Math.sin(.1),62,['#f2c23c','#3f8fd0','#58b36a'][i%3],'#333',1.5)}}
/* the coaster */
{const R=[[49500,2950],[49900,2800],[50350,3080],[50950,3330],[51150,3700],[51000,4500],[50930,5150],[50550,5120],[50300,4700],[50480,4100],[50150,3720],[49620,3750],[49400,3350]];
 const sm=[];for(let i=0;i<R.length;i++){const a=R[(i-1+R.length)%R.length],b=R[i],d=R[(i+1)%R.length],e=R[(i+2)%R.length];for(let k=0;k<8;k++){const t=k/8,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);sm.push([f(0),f(1)])}}sm.push(sm[0]);
 line(sm,'#8a5a30',150);line(sm,'#e8c08a',95);line(sm,'#b8322a',30);fill(rot(50760,5380,520,190,.1),'#b8322a','#5e1512',2)}
const ride=(x,y,w,h,a,f)=>fill(rot(x,y,w,h,a),f,'#333',2);
circ(50200,1420,0,'');circ(50750,1290,330,'#d5c8a8','#8a7a55',2);circ(50750,1290,240,'#3f8fd0','#1f4f7c',3);for(let i=0;i<12;i++)circ(50750+290*Math.cos(i*.524),1290+290*Math.sin(i*.524),28,'#f2c23c','#333',1);
for(const [x,y] of [[52050,1480],[52050,1860],[52560,1370],[52560,1980],[53080,1480],[53080,1860]])ride(x,y,170,110,.1,'#9a6a3c');
ride(54370,1500,560,1000,.03,'#e8a13c');for(let k=0;k<5;k++)line([[54130,1080+k*210],[54610,1095+k*210]],'#fbe6b4',50);
ride(52230,3930,560,760,.12,'#6b5bb5');ride(52230,3930,440,640,.12,'#8e80d0');
/* the stalls on the games row, both sides, and the food on the east block */
const ST=['#c8342a','#f4ead2','#3f8fd0','#f2c23c','#58b36a'];
for(let i=0;i<7;i++){ride(54390-i*14,3880+i*265,190,205,.08,ST[i%5]);if(i!==3&&i!==0)ride(55130-i*16,3900+i*262,190,205,.08,ST[(i+2)%5])}
for(const i of [0,1,3,4])ride(56090-i*32,4330+i*400,200,290,.09,['#d97a2b','#f2c23c'][i%2]);
for(let i=0;i<4;i++)for(let j=0;j<2;j++)circ(55500+j*190-i*25,4830+i*270,58,'#fff','#a33',3);
for(let i=0;i<4;i++)ride(49780+i*0,1120+i*0,0,0,0,'#fff');
ride(49900,1130,420,260,.02,'#7d8fa0');ride(51420,5830,0,0,0,'#fff');ride(51420,5440,360,190,.1,'#7d8fa0');
/* trees */
for(const [x,y] of [[52000,1180],[53650,1050],[53600,1750],[51900,2380],[52350,2450],[54250,2480],[50100,2050],[51400,2480],[52450,3330],[52650,4420],[52560,4900],[53950,4250],[53900,5100],[53700,5500],[52250,4700],[52250,5250],[50080,4500],[51300,4900],[53950,5850],[52100,5950],[55300,4350],[55300,6250]])circ(x,y,85,'#3f7d3a');
/* the fence and its gates */
{const w=(col,W)=>{P(OUT);c.strokeStyle=col;c.lineWidth=W*SC;c.lineJoin='miter';c.stroke()};w('#5e3a2c',96);w('#b5654a',72);w('#ecdcc0',26);
 for(let i=0;i<OUT.length;i++){const a=OUT[i],b=OUT[(i+1)%OUT.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/420));for(let k=0;k<n;k++)fill(rot(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,120,120,Math.atan2(b[1]-a[1],b[0]-a[0])),'#ecdcc0','#5e3a2c',2)}}
const gate=(x,y,w,h,a,t,lx,ly)=>{fill(rot(x,y,w,h,a),'#f2c23c','#5b4200',3);lab(lx,ly,t,'#111',17,'#f2c23c')};
const G=(x,y)=>{let best=1e9,o=null;for(let i=0;i<OUT.length;i++){const a=OUT[i],b=OUT[(i+1)%OUT.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy))),q=[a[0]+dx*t,a[1]+dy*t],d=Math.hypot(q[0]-x,q[1]-y);if(d<best){best=d;o=[q[0],q[1],Math.atan2(dy,dx)]}}return o};
{let g=G(53230,6400);gate(g[0],g[1],640,190,g[2],'MAIN GATE',g[0]+760,g[1]-190);g=G(51450,500);gate(g[0],g[1],480,190,g[2],'NORTH GATE',g[0],g[1]+260);g=G(56500,5010);gate(g[0],g[1],440,190,g[2],'EAST GATE',g[0]+60,g[1]+400);g=G(49700,5020);gate(g[0],g[1],320,190,g[2],'DELIVERIES',g[0]-120,g[1]-330)}
for(const [x,y] of [[49450,1500],[49150,2650],[50400,5900],[51500,6060],[54350,6420],[55250,6540],[56280,6400],[56380,4120],[52500,640],[54300,640],[54960,2000]])circ(x,y,85,'#3f7d3a');
/* PARKING: the block south, and the small one south west */
const park=(b,ang0)=>{fill(b,'#5f636b','#33363c',4);const cx=b.reduce((q,p)=>q+p[0],0)/b.length,cy=b.reduce((q,p)=>q+p[1],0)/b.length;
 const ins=(x,y)=>{let k=false;for(let a=0,z=b.length-1;a<b.length;z=a++)if((b[a][1]>y)!==(b[z][1]>y)&&x<(b[z][0]-b[a][0])*(y-b[a][1])/(b[z][1]-b[a][1])+b[a][0])k=!k;return k};const BW=130,BD=275,AI=290;
 const lay=(v0,u0,ang)=>{const C=Math.cos(ang),S=Math.sin(ang),out=[];for(let v=-2600+v0,k=0;v<2600;v+=k++%2?BD+AI:BD)for(let u=-2400+u0;u<2400;u+=BW){const W=(a,d)=>[cx+a*C-d*S,cy+a*S+d*C];
   if(Math.abs(u+BW/2-0)<0)continue;const g=[W(u-150,v-70),W(u+BW+150,v-70),W(u+BW+150,v+BD+70),W(u-150,v+BD+70)],lo=[W(u,v+(k%2?-AI:BD+AI)),W(u+BW,v+(k%2?-AI:BD+AI))];if(g.every(p=>ins(...p)))out.push([W(u,v),W(u+BW,v),W(u+BW,v+BD),W(u,v+BD)])}return out};
 let best=[],ba=0;for(const da of [-.06,0,.06])for(let v=0;v<2*BD+AI;v+=40)for(let u=0;u<BW;u+=45){const o=lay(v,u,ang0+da);if(o.length>best.length){best=o;ba=ang0+da}}
 best.forEach((q,n)=>{fill(q,null,'rgba(255,255,255,.85)',1.5);if((n*7919)%10<6)fill(rot((q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2,BW*.68,BD*.8,ba),['#c94b3f','#3f6fae','#e8e8e8','#4d9a63','#d9a53c'][n*13%5])});return best.length};
const SWL=[[49480,7100],[51950,7420],[51760,8680],[49270,8110]];
fill([[49230,6880],[52190,7240],[51990,8930],[48990,8300]],'#f6f3ea');
const P304=[[53400,7720],[55000,7920],[55731,8040],[55430,9130],[53190,8640]];
{const b=NB.find(q=>q.i===304).poly;fill(b,'#f6f3ea','#f6f3ea',30)}
const n1=park(P304,.14),n2=park(SWL,.13);window.__n=[n1,n2];
for(let k=1;k<6;k++)fill(rot(53410+k*9,6660+k*165,520,90,.1),'#fff');
lab(54450,8400,'FAIR PARKING, EAST  '+n1+' cars','#1f4f9c',21);lab(50620,7890,'FAIR PARKING, WEST  '+n2+' cars','#1f4f9c',21);
/* the names */
lab(53250,4700,'CAROUSEL\n(there now)','#8c1f1f',16);lab(53330,3440,'FERRIS WHEEL','#a02562',20);lab(50250,3420,'ROLLER COASTER','#7a4a1c',20);lab(50750,1290,'SWING RIDE','#1f4f7c',15);lab(54370,1500,'SHOW BARN','#a8641a',16);lab(52230,3930,'BUMPER\nCARS','#4a3b96',15);
lab(54760,5230,'GAMES ROW','#8c1f1f',18);lab(55720,4660,'FOOD\nCOURT','#b05a14',16);lab(52760,5430,'BAND LAWN','#3f7a2c',14);lab(52560,1640,'PICNIC LAWN','#3f7a2c',14);lab(51350,2760,'THE MIDWAY','#6b5320',19);lab(49950,1350,'Toilets, first aid','#4d5c6a',13);lab(51420,5440,'Toilets','#4d5c6a',13);
lab(48650,0,'TOP STREET (open)','#454a52',14);lab(51500,6860,'street stays open','#454a52',14);
};
