// ---------------------------------------------------------------- words (indices into WORDS)
const I={MUD:4,THIRTY:5,NO:9,A1:11,BOOT:12,SINKS1:13,A2:14,TRUCK:15,SINKS2:16,A3:17,STILETTO:18,HEEL:19,GONE:20,RUSSIAN:21,SOUP:26,WHEELS:27,SPIN:29,SO:30,THIRTY2:33,IT:36,HERES:37,TRICK:39,A4:40,CARRIES:42,ROAD:45,EACH:46,PLATE:48,LANDS:49,TAKES:50,LOAD:52,PICKED:55,BEHIND:57,BUT:58,ROAD2:60,SECRET:64,WEIGHT:65,PROBLEM:68,PRESSURE:69,PRESSURE2:71,WEIGHT2:73,DIVIDED:74,AREA:77,SMALL:81,DEEP:83,HOLE:84,BIG:85,SHALLOW:87,DENT:88,THIRTY3:89,SPREAD:91,FOUR:94,METERS:96,RESULT:97,ROUGHLY:98,PRESSURE3:100,MAN:103,WALKING:104,THAT:105,STILETTO2:106,OVER:108,FORTY:109,HARDER:111,EVEN:112,CUSTARD:113,SPOON:115,SINKS3:116,TANK3:117,ROLLS:118,STILL:119,FIGHTS:121,FEB:123,Y1944:124,THIRTYTWO:125,T34:126,MARCH:130,NINETEEN:131,STUCK:133,BROKE:135,SNOW:137,FOR:138,THATS:141};
for(const k in SHUT){const f=SHUT[k];SHUT[k]=x=>0.5*f(x);}   // blur halved (as in #10–#18)
const S=[];function shot(id,s,e,mode,name,f,ok){S.push({id,s,e,mode,name,ok,f:(t,lt)=>{f(t,lt);POST.length=0;O.clear();poolsBegin();poolsBegin2();poolsBegin3();f(t,lt);}});}
const PZ=window.PAUSE0;
const HOOKTXT='30 TONS.<br>NO SINKING.<br><b>HOW</b>?';
const kw=(i,t,d)=>sstep(ws(i)-(d||0.1),ws(i)+0.1,t);
const Q=(x,y)=>[x*U,y*OH/100];
const late=f=>POST.push(f);
const lab=(v,t,sub,side,a)=>O.label(v,t,sub,side,a);
function sv(tag,a,par){return svgEl(tag,a,par||SVG);}
function note(txt,x,y,k,red){const d=O.dim(txt,Q(x,y)[0],Q(x,y)[1],red);d.style.fontFamily='var(--f-pix)';d.style.fontSize='3.8cqw';d.style.opacity=k;return d;}
const whipIn=(lt,d,W0,A,Bk,type)=>{if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),type||'drift');};
const pudset=()=>{rig('i',0,0,40);scene.fog=null;};
const mudset=()=>{rig('d',MX,0,40);SKYK=0.12;};
const marchset=()=>{rig('d',AX,-40,70);SKYK=0.12;};
// place a tank: x,z, yaw (0 = facing -z), distance travelled (rolls the tracks), sink depth
function tank(g,x,z,yaw,d,sink,hl){g.visible=true;g.position.set(x,-(sink||0),z);g.rotation.set(0,yaw||0,0);g.userData.roll(d||0,hl);return g;}
const fwd=(yaw)=>V(-Math.sin(yaw),0,-Math.cos(yaw));
// draft progress for blueprint strokes (order 0..7: axes, contours, detail, hatch, dims, numbers, labels, red)
const dr=(lt,o)=>sstep(0.05+o*0.06,0.2+o*0.06,lt);

// ---------------------------------------------------------------- 1: hook-gag — expectation: the tank skates over a giant bowl of custard; the spoon next to it goes "plop" and sinks
function pudTank(t,x0,sp){const x=x0+sp*t;tank(TK,x,-1,-PI/2+0.12*Math.sin(t*3),sp*t,0);TK.rotation.z=0.05*Math.sin(t*5);return x;}
shot('1',0,1.6,'world','Klatka 1 (hook-gag): czołg sunie po misie budyniu jak po lodzie, łyżeczka obok robi „plop” i tonie',(t,lt)=>{pudset();
  const x=pudTank(t,-4.6,3.0);
  SPN.visible=true;const ts=0.75;const q=Math.max(0,t-ts);SPN.scale.setScalar(1.5);SPN.position.set(2.0,0.05-Math.min(4,q*q*7+q*1.4),3.8);SPN.rotation.set(-0.15-q*0.8,0.35,0.1*Math.sin(t*6));SPN.userData.face.set(t<0.45?'n':t<ts?'worry':'scream');
  late(()=>splat(V(2.0,0.1,3.8),t,ts+0.1,{n:18,v:4.5,c:'#f2c84b',s:0.34}));
  const A=KP(V(-1.4,12.5,21),V(-0.6,-3.6,-1),44),Bk=KP(V(-0.4,12,20),V(-0.2,-3.6,-1),44);mv(A,Bk,lt/1.6,'drift');focusOn(V(1.5,1,1));O.hook(HOOKTXT);});
// 2: reality — the same tank in a spring village, rolling on soft mud, shallow track prints; a deeper boot print beside
shot('2',1.6,cut(I.A1),'world','Rzeczywistość: ten sam czołg na rozmiękłej drodze we wsi, płytkie ślady gąsienic, obok głębszy ślad buta',(t,lt)=>{mudset();villageLife(t);const d=cut(I.A1)-1.6;
  const z=6-lt*1.6;tank(TK,MX,z,0,lt*1.6,0.04);trail(TK,8+lt*1.6);
  late(()=>{for(let i=0;i<4;i++){_P.set(MX+3.6+(i%2)*0.5,0.03,z+1+i*1.1);putQ(PART,_P,QI,0.45,0.05,0.8,'#3a2a18');}});
  const W0=KP(V(MX-14,7,z+16),V(MX-6,1,z),46),A=KP(V(MX+7.5,4.4,z-12),V(MX,0.4,z+0.5),46),Bk=KP(V(MX+6.5,4.0,z-11.2),V(MX,0.4,z+0.5),46);whipIn(lt,d,W0,A,Bk,'push');focusOn(V(MX,1.5,z));
  if(t<2.1)O.hook(HOOKTXT);else if(t>ws(I.THIRTY)-0.1)lab(V(MX,3.6,z),'30 TONS',null,1,kw(I.THIRTY,t));});
// 3: "A boot sinks." — a lone rubber boot (with a face) steps into the mud and sinks: slurp
shot('3',cut(I.A1),cut(I.A2),'world','„A boot sinks.” – kalosz z miną wchodzi w błoto i zapada się po cholewę',(t,lt)=>{mudset();villageLife(t,{vil:false});const d=cut(I.A2)-cut(I.A1);
  const ts=ws(I.SINKS1)-0.15;const q=clamp((t-ts)/0.5,0,1);BOOT.visible=true;BOOT.position.set(MX+3,lerp(0.6,0,sstep(0,0.3,lt))-1.5*sstep(0,1,q),2);BOOT.rotation.set(0,PI-0.4,0.05*q);BOOT.userData.face.set(t<ts?'n':q<0.4?'worry':'scream');
  late(()=>splat(V(MX+3,0.1,2),t,ts+0.05,{n:12,v:3}));
  const A=KP(V(MX+0.6,3.0,8.0),V(MX+3,-0.2,2),44),Bk=KP(V(MX+1.2,2.8,7.4),V(MX+3,-0.3,2),44);mv(A,Bk,lt/d,'push');focusOn(V(MX+3,0.8,2));
  if(t>ws(I.SINKS1)-0.1)lab(V(MX+3.2,1.6,2),'BOOT',null,1,kw(I.SINKS1,t));});
// 4: "A truck sinks." — a cargo truck spins its wheels and sinks to the axles, mud flying
shot('4',cut(I.A2),cut(I.A3),'world','„A truck sinks.” – ciężarówka buksuje i zapada się po osie, błoto leci spod kół',(t,lt)=>{mudset();villageLife(t);const d=cut(I.A3)-cut(I.A2);
  const q=sstep(ws(I.TRUCK),ws(I.SINKS2)+0.3,t);TRUCK.visible=true;TRUCK.position.set(MX-1,-0.75*q,-6);TRUCK.rotation.set(0.06*q,2.3,0.04*q);TRUCK.userData.W.forEach(w=>{w.rotation.x=t*14;});TRUCK.userData.face.set(q<0.2?'n':q<0.6?'worry':'scream');
  late(()=>{for(let i=0;i<3;i++){const tt=frac(t*3+i/3);splat(TRUCK.localToWorld(V(i%2?-1.15:1.15,0.3,2.5)),tt,0,{n:6,v:5,dur:1});}});
  const A=KP(V(MX-12,5.5,3.5),V(MX-1,-0.6,-6),46),Bk=KP(V(MX-11,5.0,2.5),V(MX-1,-0.6,-6),46);mv(A,Bk,lt/d,'drift');focusOn(V(MX-1,1.2,-6));});
// 5: "A stiletto heel? Gone." — the red heel pokes in and vanishes with a plop
shot('5',cut(I.A3),cut(I.RUSSIAN),'world','„A stiletto heel? Gone.” – czerwona szpilka wbija obcas i znika w błocie z „plop”',(t,lt)=>{mudset();villageLife(t,{vil:false});const d=cut(I.RUSSIAN)-cut(I.A3);
  const t1=ws(I.HEEL),t2=ws(I.GONE)-0.05;const y=-0.5*sstep(t1,t1+0.2,t)-3*sstep(t2,t2+0.35,t);HEEL.visible=true;HEEL.position.set(MX+2,y+0.3,4);HEEL.rotation.set(-0.18*sstep(t1,t1+0.2,t),0.6+PI,0);HEEL.userData.face.set(t<t1?'n':t<t2?'worry':'scream');
  late(()=>{splat(V(MX+2,0.1,4.9),t,t1+0.1,{n:6,v:2});splat(V(MX+2,0.1,4),t,t2+0.2,{n:16,v:4});});
  const A=KP(V(MX+5.8,3.0,9.6),V(MX+2,-0.2,4),40),Bk=KP(V(MX+5.0,2.7,8.8),V(MX+2,-0.3,4),40);mv(A,Bk,lt/d,'push');focusOn(V(MX+2,0.8,4));
  if(t>t1-0.1)lab(V(MX+2.2,2.3,4),'STILETTO',null,-1,kw(I.HEEL,t));});
// 6: "Russian spring turns roads into soup." — crane up over the village road
shot('6',cut(I.RUSSIAN),cut(I.WHEELS),'world','„Russian spring turns roads into soup.” – kamera z dźwigu nad wiejską drogą, kałuże, dym z kominów',(t,lt)=>{mudset();villageLife(t);const d=cut(I.WHEELS)-cut(I.RUSSIAN);
  TRUCK.visible=true;TRUCK.position.set(MX-1,-0.75,-6);TRUCK.rotation.set(0.06,2.3,0.04);TRUCK.userData.face.set('worry');
  const A=KP(V(MX+4,3,24),V(MX,1.5,4),52),Bk=KP(V(MX+5,15,26),V(MX,0,0),52);mv(A,Bk,lt/d,'crane');focusOn(V(MX,0,4));
  if(t>ws(I.SOUP)-0.15)lab(V(MX+1,0.2,8),'MUD SEASON',null,1,kw(I.SOUP,t,0.15));});
// 7: "Wheels just spin." — cart wheels spin on the spot, flinging mud
shot('7',cut(I.WHEELS),cut(I.SO),'world','„Wheels just spin.” – koła wozu kręcą się w miejscu i rzucają błotem',(t,lt)=>{mudset();villageLife(t);const d=cut(I.SO)-cut(I.WHEELS);
  CART.visible=true;CART.position.set(MX+1.5,-0.35,10);CART.rotation.set(0,0.4,0);CART.userData.W.forEach(w=>w.rotation.x=-t*16);
  late(()=>{[-1,1].forEach(sd=>{const p=CART.localToWorld(V(sd*1.05,0.2,0.9));for(let k=0;k<3;k++)splat(p,frac(t*2.5+k/3),0,{n:5,v:4.5,dur:1,s:0.22});});});
  orbit(V(MX+1.5,0.8,10),6.2,0.9,0.35,2.0,lt/d,44);focusOn(V(MX+1.5,0.8,10));
  if(t>ws(I.SPIN)-0.1)lab(V(MX+2.6,1.8,10),'SPIN',null,1,kw(I.SPIN,t));});
// 8: "So how does thirty tons cross it?" — the tank rolls through the soup; orbit
shot('8',cut(I.SO),cut(I.HERES),'world','„So how does thirty tons cross it?” – czołg wjeżdża w rozmiękłą drogę, orbita wokół',(t,lt)=>{mudset();villageLife(t);const d=cut(I.HERES)-cut(I.SO);
  const z=4-lt*1.4;tank(TK,MX,z,0,lt*1.4,0.04);trail(TK,10+lt*1.4);
  late(()=>{[-1,1].forEach(sd=>{splat(V(MX+sd*1.27,0.2,z+2.9),frac(t*2),0,{n:4,v:2.5,dur:1,s:0.2});});});
  orbit(V(MX,1.2,z),13,-0.9,-0.2,4.6,lt/d,44,V(0,-0.6,0));focusOn(V(MX,1.5,z));
  if(t>ws(I.THIRTY2)-0.1)lab(V(MX,3.7,z),'30 TONS',n('?'),1,kw(I.THIRTY2,t));});

// ---------------------------------------------------------------- blueprints (SVG over the cyanotype paper)
const BPC=()=>{camSet(V(BX,6,30),V(BX,6,0),40);};
// side view of the tank, centre (cx,cy) in %, scale k (width ≈ 70% at k=1)
function bpTankSide(lt,cx,cy,k,o){o=o||{};const P=(x,y)=>Q(cx+x*k,cy+y*k*0.5625).join(',');const S=(x)=>x*k*U;const w=(a)=>a*U;
  const fill='#1a477e',st='#fff';const a1=dr(lt,1),a2=dr(lt,2),a0=dr(lt,0);
  // axes
  sv('line',{x1:Q(cx-40*k,cy)[0],y1:Q(cx,cy+8*k*0.5625)[1],x2:Q(cx+40*k,cy)[0],y2:Q(cx,cy+8*k*0.5625)[1],stroke:'#fff','stroke-width':w(0.3),'stroke-dasharray':`${w(2)} ${w(1)}`,opacity:0.6*a0});
  // track loop (stadium)
  const tl=-30,tr=30,yt=-1.5,yb=7.5;const r=(yb-yt)/2;
  sv('path',{d:`M${P(tl,yb)} L${P(tr,yb)} A${S(r)} ${S(r)} 0 0 0 ${P(tr,yt)} L${P(tl,yt)} A${S(r)} ${S(r)} 0 0 0 ${P(tl,yb)} Z`,fill:'#0e2a50',stroke:st,'stroke-width':w(0.7),opacity:a1});
  for(let i=0;i<=24;i++){const x=tl+i*2.5;sv('line',{x1:Q(cx+x*k,0)[0],y1:Q(0,cy+yb*k*0.5625)[1]-w(0.9),x2:Q(cx+x*k,0)[0],y2:Q(0,cy+yb*k*0.5625)[1]+w(0.9),stroke:'#fff','stroke-width':w(0.25),opacity:a2*0.8});}
  // wheels
  for(let i=0;i<5;i++){const x=-22+i*11;const c=Q(cx+x*k,cy+3*k*0.5625);sv('circle',{cx:c[0],cy:c[1],r:S(4.4),fill:fill,stroke:st,'stroke-width':w(0.6),opacity:a1});sv('circle',{cx:c[0],cy:c[1],r:S(1.4),fill:'none',stroke:st,'stroke-width':w(0.4),opacity:a2});}
  [[tr,3],[tl,3]].forEach(([x,y])=>{const c=Q(cx+x*k,cy+y*k*0.5625);sv('circle',{cx:c[0],cy:c[1],r:S(3.6),fill:fill,stroke:st,'stroke-width':w(0.6),opacity:a1});});
  // hull + turret + gun
  sv('polygon',{points:[P(-36,-2),P(-27,-10),P(24,-10),P(33,-4),P(33,-2)].join(' '),fill:fill,stroke:st,'stroke-width':w(0.7),opacity:a1});
  sv('polygon',{points:[P(-12,-10),P(-9,-17),P(9,-17),P(13,-10)].join(' '),fill:fill,stroke:st,'stroke-width':w(0.7),opacity:a1});
  sv('rect',{x:Q(cx-44*k,0)[0],y:Q(0,cy-14.6*k*0.5625)[1],width:S(33),height:S(1.6),fill:fill,stroke:st,'stroke-width':w(0.5),opacity:a1});
  // ground hatch
  const gy=Q(0,cy+yb*k*0.5625)[1]+w(1.2);sv('line',{x1:Q(cx-44*k,0)[0],y1:gy,x2:Q(cx+44*k,0)[0],y2:gy,stroke:'#fff','stroke-width':w(0.5),opacity:a1});
  for(let i=0;i<30;i++){const x=Q(cx-44*k+i*3*k,0)[0];sv('line',{x1:x,y1:gy,x2:x-w(2),y2:gy+w(2.2),stroke:'#fff','stroke-width':w(0.25),opacity:0.6*dr(lt,3)});}
  if(o.red){sv('path',{d:`M${P(tl,yb)} L${P(tr,yb)}`,stroke:'#ff4a3a','stroke-width':w(1.6),fill:'none',opacity:o.red});}
  return {gy,bl:Q(cx+tl*k,cy+yb*k*0.5625),br:Q(cx+tr*k,cy+yb*k*0.5625)};}
shot('9',cut(I.HERES),cut(I.EACH),'bp','FIG. 1: czołg z boku – gąsienica jako pętla, dolny odcinek na czerwono: „droga, którą wiezie ze sobą”',(t,lt)=>{BPC();O.fig('1','TANK TRACK');
  const r=kw(I.CARRIES,t,0.2);const g=bpTankSide(lt,50,30,1,{red:r});
  if(t>ws(I.CARRIES)-0.1){const a=r;const L=O.dim('ITS OWN ROAD',(g.bl[0]+g.br[0])/2,g.gy+U*5,true);L.style.fontFamily='var(--f-pix)';L.style.opacity=a;}
  // a short dashed arrow showing the loop direction
  if(lt>0.6){O.arc(Q(50,30)[0],Q(50,30)[1]+U*2,U*36,PI*0.15,PI*0.85,'#ffffff',0.4);}
  note('5 ROAD WHEELS · NO RETURN ROLLERS',50,48,dr(lt,6));});
// 10: "Each steel plate lands, takes the load, and gets picked up behind." — low close-up beside the track, one plate glows gold
shot('10',cut(I.EACH),cut(I.BUT),'world','„Each steel plate lands, takes the load…” – zbliżenie gąsienicy, jedna złota płytka ląduje, niesie ciężar, jest podnoszona z tyłu',(t,lt)=>{mudset();villageLife(t,{vil:false});const d=cut(I.BUT)-cut(I.EACH);
  const v=2.9,dd=v*(t-ws(I.LANDS));const z0=2;tank(TK,MX,z0-(dd+20),0,dd,0.04,0);trail(TK,14);
  const zc=TK.position.z;const tg=V(MX+1.3,0.6,zc+0.3);
  const A=KP(V(MX+9.5,2.6,zc-1.4),V(MX+1.3,-0.4,zc),46),Bk=KP(V(MX+9.0,2.4,zc+0.8),V(MX+1.3,-0.4,zc),46);
  // camera travels with the tank
  mv(A,Bk,lt/d,'drift');focusOn(V(MX+1.3,0.5,zc));
  const hl=TK.userData.HL.position;const hp=TK.localToWorld(V(1.27,hl.y+0.3,hl.z));
  if(t>ws(I.LANDS)-0.15&&t<ws(I.LOAD)-0.1)lab(hp,'LANDS',null,1,kw(I.LANDS,t));
  else if(t>=ws(I.LOAD)-0.1&&t<ws(I.PICKED)-0.1){lab(hp,'LOAD',n('↓'),1,1);}
  else if(t>=ws(I.PICKED)-0.1)lab(hp,'PICKED UP',null,-1,kw(I.PICKED,t));});
// 11: "But the road alone isn't the secret." — six loose track plates on the mud; a hen walks over them, they don't sink — but no tank on them
shot('11',cut(I.BUT),cut(I.WEIGHT),'world','„But the road alone isn\'t the secret.” – luźne płytki gąsienicy na błocie, kura po nich przechodzi',(t,lt)=>{mudset();villageLife(t);const d=cut(I.WEIGHT)-cut(I.BUT);
  PLATES.visible=true;PLATES.position.set(MX+3,0,6);PLATES.rotation.y=0.3;
  const h=HENS[0];const u=clamp(lt/d,0,1);h.position.set(MX+3+lerp(-0.2,0.6,u),0.1,lerp(5.6,8.2,u));h.rotation.y=PI+0.3;h.children[1].position.y=0.8-0.12*Math.max(0,Math.sin(t*10));
  const A=KP(V(MX+8.5,3.6,12.5),V(MX+3,-0.6,6.8),44),Bk=KP(V(MX+7.6,3.2,11.6),V(MX+3,-0.6,6.8),44);mv(A,Bk,lt/d,'push');focusOn(V(MX+3,0.3,6.8));
  if(t>ws(I.ROAD2)-0.1)lab(V(MX+3.3,0.4,6.4),'ROAD',n('?'),-1,kw(I.ROAD2,t));});
// 12: FIG. 2 "Weight isn't the problem. Pressure is."
function bpWeight(lt,cx,cy,wd,lbl,o){o=o||{};const a1=dr(lt,1);const x0=Q(cx-wd/2,0)[0],y0=Q(0,cy)[1];const W=wd*U,H=o.h||U*16;
  sv('rect',{x:x0,y:y0,width:W,height:H,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.7,opacity:a1});
  for(let i=0;i<6;i++)sv('line',{x1:x0+i*W/6,y1:y0+H,x2:x0+i*W/6+W/6,y2:y0,stroke:'#fff','stroke-width':U*0.2,opacity:0.5*dr(lt,3)});
  if(lbl){const d=O.dim(lbl,Q(cx,0)[0],y0+H/2);d.style.opacity=dr(lt,6);}return {x0,y0,W,H};}
shot('12',cut(I.WEIGHT),cut(I.PRESSURE2),'bp','FIG. 2: blok „30 t” przekreślony (waga to nie problem), czerwony stempel PRESSURE',(t,lt)=>{BPC();O.fig('2','WEIGHT VS PRESSURE');
  const b=bpWeight(lt,50,22,40,'30 t');const ys=Q(0,22)[1]+b.H;const gy=ys+U*2;
  sv('line',{x1:U*8,y1:gy,x2:U*92,y2:gy,stroke:'#fff','stroke-width':U*0.5,opacity:dr(lt,1)});
  for(let i=0;i<28;i++)sv('line',{x1:U*(8+i*3),y1:gy,x2:U*(6+i*3),y2:gy+U*2.2,stroke:'#fff','stroke-width':U*0.25,opacity:0.6*dr(lt,3)});
  const k=sstep(ws(I.PROBLEM)-0.2,ws(I.PROBLEM)+0.2,t);if(k>0){sv('line',{x1:b.x0-U*2,y1:Q(0,22)[1]+b.H+U*2,x2:lerp(b.x0-U*2,b.x0+b.W+U*2,k),y2:lerp(Q(0,22)[1]+b.H+U*2,Q(0,22)[1]-U*2,k),stroke:'#ffffff','stroke-width':U*1.1,opacity:0.85});
    {const d=note('NOT THE PROBLEM',50,44,k);d.style.fontSize='5cqw';}}
  if(t>ws(I.PRESSURE)-0.1)O.stamp('PRESSURE',sstep(0,0.3,t-ws(I.PRESSURE)+0.1));});
// 13: FIG. 3 formula — P = W ÷ A; the area under the block lights red
shot('13',cut(I.PRESSURE2),cut(I.SMALL),'bp','FIG. 3: wzór P = W ÷ A, blok na powierzchni, czerwone pole styku',(t,lt)=>{BPC();O.fig('3','P = W ÷ A');
  const b=bpWeight(lt,50,24,30,'W');const ys=Q(0,24)[1]+b.H;
  const ka=kw(I.AREA,t,0.2);sv('rect',{x:b.x0,y:ys,width:b.W,height:U*1.8,fill:'#ff4a3a','fill-opacity':0.22,stroke:'#ff4a3a','stroke-width':U*0.6,opacity:ka});
  sv('line',{x1:U*8,y1:ys+U*1.8,x2:U*92,y2:ys+U*1.8,stroke:'#fff','stroke-width':U*0.5,opacity:dr(lt,1)});
  if(ka>0){const d=O.dim('A = AREA',U*50,ys+U*7,true);d.style.fontFamily='var(--f-pix)';d.style.opacity=ka;}
  // the formula, term by term
  const f1=kw(I.PRESSURE2,t,0.2),f2=kw(I.WEIGHT2,t,0.2),f3=kw(I.AREA,t,0.2);
  const F=O.dim(`<span style="opacity:${f1}">P</span> <span style="opacity:${f2}">= W</span> <span style="opacity:${f3}">÷ A</span>`,U*50,Q(0,15)[1]);F.style.fontSize='13cqw';
  if(f2>0)O.arrow([U*50,Q(0,24)[1]-U*1],[U*50,Q(0,24)[1]+b.H*0.4],'#ffffff',0.7,f2);});
// 14: FIG. 4 A/B — same weight on a pin (deep hole) vs on a plate (shallow dent)
shot('14',cut(I.SMALL),cut(I.THIRTY3),'bp','FIG. 4: A/B – ten sam ciężar na szpilce wbija się głęboko, na płycie tylko płytko',(t,lt)=>{BPC();O.fig('4','SMALL VS BIG AREA');
  const gy=Q(0,40)[1];const ds=U*16*sstep(ws(I.DEEP)-0.2,ws(I.HOLE)+0.2,t),db_=U*1.4*sstep(ws(I.SHALLOW)-0.2,ws(I.DENT)+0.2,t);
  sv('line',{x1:U*6,y1:gy,x2:U*94,y2:gy,stroke:'#fff','stroke-width':U*0.5,opacity:dr(lt,1)});
  for(let i=0;i<30;i++)sv('line',{x1:U*(6+i*3),y1:gy,x2:U*(4+i*3),y2:gy+U*2.2,stroke:'#fff','stroke-width':U*0.25,opacity:0.6*dr(lt,3)});
  sv('line',{x1:U*50,y1:Q(0,10)[1],x2:U*50,y2:Q(0,56)[1],stroke:'#fff','stroke-width':U*0.3,'stroke-dasharray':`${U*2} ${U*1}`,opacity:0.6*dr(lt,0)});
  // left: block on a pin
  const L0=Q(16,0)[0];const bh=U*12,bw=U*22;const ly=gy-U*16-bh+ds;
  sv('rect',{x:L0,y:ly,width:bw,height:bh,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.6,opacity:dr(lt,1)});sv('rect',{x:L0+bw/2-U*1,y:ly+bh,width:U*2,height:U*16,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.5,opacity:dr(lt,1)});
  if(ds>1){sv('rect',{x:L0+bw/2-U*1.4,y:gy,width:U*2.8,height:ds,fill:'#0e2a50',stroke:'#ff4a3a','stroke-width':U*0.5});O.dimLine([L0+bw/2+U*4,gy],[L0+bw/2+U*4,gy+ds],1,null,true);}
  // right: same block on a wide plate
  const R0=Q(62,0)[0];const ry=gy-U*3-bh+db_;
  sv('rect',{x:R0,y:ry,width:bw,height:bh,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.6,opacity:dr(lt,1)});sv('rect',{x:R0-U*6,y:ry+bh,width:bw+U*12,height:U*3,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.5,opacity:dr(lt,1)});
  [[L0+bw/2,ly+bh/2,'W'],[R0+bw/2,ry+bh/2,'W']].forEach(([x,y,s])=>{const d=O.dim(s,x,y);d.style.opacity=dr(lt,5);});
  const ks=kw(I.SMALL,t),kb=kw(I.BIG,t);note('SMALL AREA',28,49,ks);note('DEEP HOLE',28,53,kw(I.DEEP,t));note('BIG AREA',73,49,kb);note('SHALLOW DENT',73,53,kw(I.SHALLOW,t));});
// 15: FIG. 5 top view — the two track footprints, ≈ 4 m²
shot('15',cut(I.THIRTY3),cut(I.RESULT),'bp','FIG. 5: czołg z góry, dwa czerwone odciski gąsienic, licznik ≈ 4 m²',(t,lt)=>{BPC();O.fig('5','FOOTPRINT');
  const cx=50,cy=31;const P=(x,y)=>Q(cx+x,cy+y*0.5625).join(',');const a1=dr(lt,1);
  sv('polygon',{points:[P(-17,-34),P(17,-34),P(17,34),P(-17,34)].join(' '),fill:'#1a477e',stroke:'#fff','stroke-width':U*0.7,opacity:a1});
  sv('circle',{cx:Q(cx,0)[0],cy:Q(0,cy-4*0.5625)[1],r:U*9,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.7,opacity:a1});
  sv('rect',{x:Q(cx-1,0)[0],y:Q(0,cy-48*0.5625)[1],width:U*2,height:U*20,fill:'#1a477e',stroke:'#fff','stroke-width':U*0.5,opacity:a1});
  const kr=sstep(ws(I.SPREAD)-0.2,ws(I.SPREAD)+0.3,t);
  [-1,1].forEach(sd=>{const x0=Q(cx+sd*20-4.5,0)[0];sv('rect',{x:x0,y:Q(0,cy-30*0.5625)[1],width:U*9,height:U*60*0.5625*U/U,fill:'#ff4a3a','fill-opacity':0.22*kr,stroke:kr>0.05?'#ff4a3a':'#fff','stroke-width':U*0.6,opacity:a1});
    for(let i=0;i<20;i++){const y=Q(0,cy-30*0.5625+i*3*0.5625)[1];sv('line',{x1:x0,y1:y,x2:x0+U*9,y2:y,stroke:'#fff','stroke-width':U*0.2,opacity:0.5*dr(lt,3)});}});
  O.dimLine([Q(cx+28,0)[0],Q(0,cy-30*0.5625)[1]],[Q(cx+28,0)[0],Q(0,cy+30*0.5625)[1]],dr(lt,4),'',false);
  note('ONLY THE TRACKS TOUCH',50,58,dr(lt,6));
  if(t>ws(I.FOUR)-0.15)O.cnt([['CONTACT',n('≈ 4 m²')]]);});
// 16: "Result: roughly the pressure of a man walking." — a villager walks beside the slowly rolling tank; similar prints; stamp ≈ SAME
shot('16',cut(I.RESULT),cut(I.THAT),'world','„Result: roughly the pressure of a man walking.” – chłop idzie obok toczącego się czołgu, podobne odciski, stempel ≈ SAME',(t,lt)=>{mudset();villageLife(t,{vil:false});const d=cut(I.THAT)-cut(I.RESULT);
  const z=2-lt*1.1;tank(TK,MX-1.2,z,0,lt*1.1,0.04);trail(TK,10);
  pose(VIL.walker,{pos:V(MX+2.6,-0.03,z-0.6),yaw:PI,walk:t*6.5,face:'happy',look:-0.3,t});
  late(()=>{for(let i=0;i<5;i++){_P.set(MX+2.6+((i%2)?0.22:-0.22),0.02,z+0.4+i*0.9);putQ(PART,_P,QI,0.34,0.04,0.6,'#3a2a18');}});
  const A=KP(V(MX+7.5,3.6,z-9.5),V(MX+0.6,1.0,z),46),Bk=KP(V(MX+6.5,3.2,z-8.6),V(MX+0.6,1.0,z),46);mv(A,Bk,lt/d,'push');focusOn(V(MX+1.5,1.4,z));
  if(t>ws(I.PRESSURE3)-0.1&&t<ws(I.WALKING))lab(V(MX-1.2,3.7,z),'TANK',null,-1,kw(I.PRESSURE3,t));
  if(t>ws(I.MAN)-0.1&&t<ws(I.WALKING)+0.1)lab(V(MX+2.6,3.2,z-0.6),'MAN',null,1,kw(I.MAN,t));
  if(t>ws(I.WALKING)-0.05)O.stamp('≈ SAME',sstep(0,0.3,t-ws(I.WALKING)+0.05));});
// 17: FIG. 6 bars — tank ≈ man walking, stiletto heel over forty times higher (bar runs off the sheet)
shot('17',cut(I.THAT),cut(I.EVEN),'bp','FIG. 6: słupki nacisku – czołg ≈ człowiek, szpilka ponad 40× wyżej (słupek wychodzi poza arkusz)',(t,lt)=>{BPC();O.fig('6','GROUND PRESSURE');
  const gy=Q(0,50)[1];sv('line',{x1:U*8,y1:gy,x2:U*92,y2:gy,stroke:'#fff','stroke-width':U*0.6,opacity:dr(lt,1)});
  const unit=U*6;const bars=[['TANK',1.0,20],['MAN',1.0,44],['HEEL',46,72]];
  bars.forEach(([nm,v,x],i)=>{let h=unit*v;if(i===2)h=unit*Math.min(v,46)*sstep(ws(I.OVER)-0.2,ws(I.HARDER)+0.2,t);const top=Math.max(gy-h,Q(0,9)[1]);
    sv('rect',{x:U*(x-6),y:top,width:U*12,height:gy-top,fill:i===2?'#ff4a3a':'#1a477e','fill-opacity':i===2?0.25:1,stroke:i===2?'#ff4a3a':'#fff','stroke-width':U*0.6,opacity:dr(lt,1)});
    const d=O.dim(nm,U*x,gy+U*4);d.style.fontFamily='var(--f-pix)';d.style.fontSize='4.4cqw';d.style.opacity=dr(lt,6);
    if(i===2&&gy-h<Q(0,9)[1])O.arrow([U*x,Q(0,12)[1]],[U*x,Q(0,7)[1]],'#ff6a5c',0.8,1);});
  O.line([U*14,gy-unit-U*2],[U*50,gy-unit-U*2],'#ffffff',0.3,{'stroke-dasharray':`${U*1.5} ${U}`});note('≈',32,44.5,dr(lt,6));
  if(t>ws(I.FORTY)-0.1){const d=O.dim('OVER '+n('40×'),U*72,Q(0,30)[1],true);d.style.fontSize='7cqw';d.style.opacity=kw(I.FORTY,t);}});
// 18: "Even custard agrees. Spoon: sinks. Tank: rolls." — back to the bowl; the spoon sinks, the tank rolls past; the spoon waves a white flag
shot('18',cut(I.EVEN),cut(I.STILL),'world','„Even custard agrees. Spoon: sinks. Tank: rolls.” – łyżeczka tonie, czołg przejeżdża, łyżeczka macha białą flagą',(t,lt)=>{pudset();const d=cut(I.STILL)-cut(I.EVEN);
  const ts=ws(I.SINKS3)-0.1;const q=Math.max(0,t-ts);SPN.visible=true;SPN.position.set(-1,0.05-Math.min(3.2,q*q*6+q*1.5),3);SPN.rotation.set(-0.15-Math.min(1,q)*0.7,-0.4,0);SPN.userData.face.set(t<ts-0.4?'n':t<ts?'worry':'scream');
  const fl=SPN.userData.flag;fl.visible=t>ws(I.ROLLS);if(fl.visible){fl.position.set(0,1.6+Math.min(3,q*q*6+q*1.5)/1.0,4.8);fl.rotation.set(0.5,0,0.3*Math.sin(t*9));}
  const tx=-9+sstep(ws(I.TANK3)-0.3,DUR,t)*0+ (t-cut(I.EVEN))*3.2;tank(TK,tx,-3,-PI/2,(t-cut(I.EVEN))*3.2,0);TK.rotation.z=0;
  late(()=>splat(V(-1,0.1,3),t,ts+0.1,{n:16,v:4,c:'#f2c84b',s:0.3}));
  const A=KP(V(-3,4.6,15),V(-0.5,0.4,0),46),Bk=KP(V(-1.5,4.2,13.8),V(0.5,0.4,0),46);mv(A,Bk,lt/d,'drift');focusOn(V(-0.5,0.8,2));
  if(t>ws(I.SPOON)-0.1&&t<ws(I.TANK3)-0.1)lab(V(-1,1.8,3),'SPOON',null,-1,kw(I.SPOON,t));
  if(t>ws(I.TANK3)-0.1)lab(V(TK.position.x,3.8,-3),'TANK',null,1,kw(I.TANK3,t));});
// 19: "Still, mud fights back." — an angry mud blob climbs onto the track; mud clods fly
shot('19',cut(I.STILL),cut(I.FEB),'world','„Still, mud fights back.” – rozzłoszczony glut błota wspina się na gąsienicę, grudy błota fruwają',(t,lt)=>{mudset();villageLife(t,{vil:false});const d=cut(I.FEB)-cut(I.STILL);
  const z=-2-lt*0.6;tank(TK,MX,z,0,lt*0.6,0.15);trail(TK,8);
  BLOB.visible=true;const k=sstep(0,0.6,lt);BLOB.position.set(MX+2.0,-1.6+1.6*k,z-4.0);BLOB.rotation.set(0,2.31,0.1*Math.sin(t*6));BLOB.scale.setScalar(0.95);BLOB.userData.face.set(t>ws(I.FIGHTS)?'angry':'smug');
  late(()=>{for(let k2=0;k2<3;k2++)splat(V(MX+1.27,0.6,z+2.8),frac(t*2.4+k2/3),0,{n:5,v:3.5,dur:1,s:0.26});});
  const A=KP(V(MX+7.2,2.4,z-9),V(MX+1.2,1.0,z-2),44),Bk=KP(V(MX+6.2,2.2,z-8.2),V(MX+1.2,1.0,z-2),44);mv(A,Bk,lt/d,'push');focusOn(V(MX+2.0,1,z-4.0));});
// 20: "February 1944: thirty-two T-34s on a road march." — crane over a column on a muddy forest road; the date is a road sign
function column(t,stuck){const out=[];for(let i=0;i<12;i++){const z=-10-i*11+(stuck?0:t*1.2%11*0);const st=stuck&&[1,2,4,5,7,8,10,11].includes(i);
  const g=COL[i];g.visible=true;g.position.set(AX+(hs(i)-0.5)*1.6,st?-0.6-hs(i*3)*0.5:0,z+(stuck?0:t*1.4));g.rotation.set(st?-0.12-hs(i*5)*0.1:0,(hs(i*7)-0.5)*(st?0.6:0.1),st?(hs(i*9)-0.5)*0.25:0);out.push(g);}return out;}
shot('20',cut(I.FEB),cut(I.NINETEEN),'world','„February 1944: thirty-two T-34s on a road march.” – kolumna czołgów na błotnistej leśnej drodze, tablica FEB 1944',(t,lt)=>{marchset();const d=cut(I.NINETEEN)-cut(I.FEB);
  column(lt,false);DATE.visible=true;DATE.position.set(AX-5.5,0,6);DATE.rotation.y=0.6;
  const A=KP(V(AX-9,3.5,16),V(AX-5.5,3.2,6),46),Bk=KP(V(AX-14,22,22),V(AX,0,-30),50);mv(A,Bk,lt/d,'crane');focusOn(lt<d*0.4?V(AX-5.5,3.5,6):V(AX,0,-30));
  if(t>ws(I.THIRTYTWO)-0.1)O.cnt([['T-34s',n('32')]]);});
// 21: "Nineteen got stuck or broke down." — the same column: many nose-down in the mud, steam from two engines; counter 19 / 32
shot('21',cut(I.NINETEEN),cut(I.SNOW),'world','„Nineteen got stuck or broke down.” – ta sama kolumna, większość w błocie po nadkola, para z silników, licznik 19/32 (pauza ze świerszczami)',(t,lt)=>{marchset();const d=cut(I.SNOW)-cut(I.NINETEEN);
  const cs=column(lt,true);late(()=>{[2,7].forEach((i,k)=>steam(t,cs[i].position.x,2.4,cs[i].position.z+2.6,1,1,6,3,k*5));});
  const A=KP(V(AX+12,16,10),V(AX,0,-24),48),Bk=KP(V(AX+10,14,6),V(AX,0,-30),48);mv(A,Bk,lt/d,'drift');focusOn(V(AX,0,-26));
  if(t>ws(I.NINETEEN)-0.1){const k=sstep(ws(I.NINETEEN),ws(I.BROKE)+0.3,t);O.cnt([['STUCK OR BROKEN',n(Math.round(lerp(0,19,k))+' / 32')]]);}});
// 22: punch-line "Snowshoes. For thirty tons." — the tank wears giant snowshoes; orbit
shot('22',cut(I.SNOW),cut(I.THATS),'world','„Snowshoes. For thirty tons.” – czołg w gigantycznych rakietach śnieżnych, orbita (werdykt)',(t,lt)=>{mudset();villageLife(t);const d=cut(I.THATS)-cut(I.SNOW);
  tank(TK,MX,0,0.3,0,-0.08);SNOW.visible=true;
  orbit(V(MX,1.4,0),14,0.5,1.25,5.5,lt/d,44,V(0,-0.8,0));focusOn(V(MX,1.2,0));
  if(t>ws(I.SNOW)-0.05&&t<ws(I.FOR))lab(V(MX+1.8,0.2,-3),'SNOWSHOES',null,1,kw(I.SNOW,t,0.05));
  if(t>ws(I.FOR)-0.1)lab(V(MX,3.8,0),'30 TONS',null,-1,kw(I.FOR,t));});
// 23: loop — "That's why…" back into frame 1 (the custard bowl)
shot('23',cut(I.THATS),DUR+1,'world','„That\'s why…” – pętla: czołg znów sunie po budyniu jak w klatce 1',(t,lt)=>{pudset();const d=DUR-cut(I.THATS);
  pudTank(lt-1.0,-4.6,3.0);SPN.visible=true;SPN.scale.setScalar(1.5);SPN.position.set(2.0,0.05,3.8);SPN.rotation.set(-0.15,0.35,0);SPN.userData.face.set('n');
  const A=KP(V(-2.4,13,22),V(-1.0,-3.6,-1),44),Bk=KP(V(-1.4,12.5,21),V(-0.6,-3.6,-1),44);mv(A,Bk,lt/d,'drift');focusOn(V(1.5,1,1));});

// ---------------------------------------------------------------- karaoke
const CH=[];{let cur=[];W.forEach((w,i)=>{if(i===126&&cur.length){CH.push(cur);cur=[];}cur.push(i);const p=/[.,:?…—!]$/.test(w[0]);if(p||cur.length===3){CH.push(cur);cur=[];}});if(cur.length)CH.push(cur);}
const HOOK_END=2.1;
const SKIP=new Set([69,70]);
const skipWord=i=>i<5||SKIP.has(i);
window.POSTRESET=()=>{};
function park(){DYN.forEach(g=>g.visible=false);TRAILS.forEach(m=>m.visible=false);SNOW.visible=false;}
function resetAll(){POST.length=0;scene.fog=null;document.getElementById('fade').style.opacity=0;poolsBegin();poolsBegin2();poolsBegin3();park();hideLife();
  TANKS.forEach(g=>{g.position.set(0,-80,0);g.rotation.set(0,0,0);if(g.userData.HL)g.userData.HL.visible=false;});
  SPN.userData.flag.visible=false;[SPN,BOOT,HEEL,TRUCK,BLOB,CART,PLATES,DATE].forEach(o=>{o.position.set(0,-80,0);o.rotation.set(0,0,0);o.scale.setScalar(1);});
  ALLCH.forEach(c=>{c.reset();c.root.visible=true;});}

// ---------------------------------------------------------------- events for procedural SFX + samples
const DURX=DUR;
window.EV=(()=>{const E=[];const add=(t,type,gain,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),type,gain},ex||{}));};
  S.forEach((s,i)=>{if(i===0)return;const pm=S[i-1].mode;if(s.mode==='bp'&&pm!=='bp'){add(s.s,'paper',0.4);add(s.s+0.05,'pen',0.35,{d:0.45});add(s.s+0.25,'ruler',0.3,{d:0.4});}
    else if(s.mode==='world'&&pm==='bp')add(s.s-0.05,'whoosh',0.4,{d:0.3});else if(s.mode==='bp')add(s.s,'pen',0.3,{d:0.3});});
  [1.6,cut(I.A1),cut(I.A2),cut(I.A3),cut(I.RUSSIAN),cut(I.WHEELS),cut(I.SO),cut(I.BUT),cut(I.STILL),cut(I.FEB),cut(I.SNOW)].forEach(t=>add(t+0.15,'whoosh',0.45,{d:0.45}));
  [ws(I.PRESSURE),ws(I.WALKING)].forEach(t=>add(t,'stamp',0.6));
  [ws(I.THIRTY),ws(I.SPIN),ws(I.CARRIES),ws(I.LANDS),ws(I.LOAD),ws(I.PICKED),ws(I.ROAD2),ws(I.AREA),ws(I.FOUR),ws(I.MAN),ws(I.FORTY),ws(I.SNOW),ws(I.THIRTYTWO)].forEach(t=>add(t,'pop',0.35));
  for(let i=0;i<10;i++)add(ws(I.NINETEEN)+i*0.16,'tick',0.3);
  // track clank while the tank rolls (action stem)
  [[1.6,cut(I.A1)],[cut(I.SO),cut(I.HERES)],[cut(I.EACH),cut(I.BUT)],[cut(I.RESULT),cut(I.THAT)],[cut(I.STILL),cut(I.FEB)]].forEach(([a,b])=>{for(let t=a+0.1;t<b-0.1;t+=0.28)add(t,'click',0.18);add(a+0.05,'rumble',0.35,{d:b-a-0.1});});
  return E.sort((a,b)=>a.t-b.t);})();
window.SFX=(()=>{const E=[];const a=(t,f,stem,db,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),f,stem,db:db||0},ex||{}));};
  a(0.05,'slide_whoosh','com',-10);a(0.5,'boing','com',-8);a(0.85,'plop','com',-2);a(0.95,'mud_gloop','com',-8);        // gag: skate, boing, plop
  a(1.65,'squelch','act',-8);
  a(ws(I.SINKS1)-0.1,'squelch','com',-2);a(ws(I.SINKS1)+0.1,'gasp','com',-12,{len:0.5});
  a(ws(I.TRUCK),'brrr','act',-10,{len:1.4});a(ws(I.SINKS2)-0.1,'mud_gloop','com',-4);
  a(ws(I.HEEL)+0.05,'tok','com',-6);a(ws(I.GONE)+0.05,'plop','com',0);a(ws(I.GONE)+0.2,'huh','com',-12);
  a(ws(I.SOUP)-0.1,'bubble','com',-8);
  a(ws(I.WHEELS),'crank','act',-8,{len:1.0});a(ws(I.SPIN),'squelch','com',-6);
  a(ws(I.TRICK)-0.1,'pop','com',-4);a(ws(I.TRICK)+0.1,'yay_small','com',-12,{len:0.6});
  a(ws(I.LANDS),'clack','act',-4);a(ws(I.LOAD),'thud','act',-6);a(ws(I.PICKED),'clack','act',-6);
  a(ws(I.ROAD2)+0.1,'tweet','com',-12,{len:0.5});
  a(ws(I.PROBLEM)-0.05,'strike','com',-8);
  a(ws(I.DEEP),'thunk','com',-6);a(ws(I.SHALLOW),'tok','com',-8);
  a(ws(I.WALKING)+0.1,'ding','com',-8);
  a(ws(I.OVER),'slide_whoosh','com',-14);a(ws(I.HARDER),'boing','com',-6);
  a(ws(I.SINKS3)-0.05,'plop','com',-2);a(ws(I.ROLLS),'huh','com',-12);a(ws(I.ROLLS)+0.2,'facepalm','com',-14,{len:0.5});
  a(ws(I.FIGHTS)-0.1,'grumble','com',-6,{len:1.0});a(ws(I.FIGHTS)+0.2,'mud_gloop','com',-6);
  a(ws(I.MARCH)-0.3,'brrr','act',-12,{len:1.5});
  a(ws(I.STUCK),'mud_gloop','act',-6);a(ws(I.BROKE),'fizzle','act',-8);a(ws(I.BROKE)+0.1,'steam_hiss','act',-14,{len:0.6});
  a(PZ[0]+0.02,'crickets','com',-4,{len:0.4});
  a(ws(I.SNOW)+0.05,'boing','com',-6);a(ws(I.THATS)-0.1,'slide_whoosh','com',-12);
  return E;})();
window.SEGS=S.map(s=>({id:s.id,s:+s.s.toFixed(3),e:+s.e.toFixed(3),mode:s.mode}));
window.PAUSE=window.PAUSE0;
window.STORY={};window.NOTOK=null;
// objects whose visibility is managed per shot must not be re-shown by setMode
{const OWN=new Set([...DYN,...TRAILS]);for(let i=WORLDONLY.length-1;i>=0;i--)if(OWN.has(WORLDONLY[i]))WORLDONLY.splice(i,1);}
