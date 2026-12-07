// ---------------------------------------------------------------- words (indices into WORDS)
const I={ON:6,THE:8,DAM:11,NETS:15,TORP:16,STUCK:17,ENG:18,BARNES:19,PLAN:23,STEP:24,BORROW:26,MARBLES:29,HE:30,FLICKED:31,TUB:36,SKIPPED:38,BRASS0:39,SKEPT:42,SO:43,SCALED:45,FOUR:48,TONS:49,
  TEST:50,SHELL:54,SHATTERED:55,ONW:56,HE2:58,DITCHED:59,THEB:62,DRUM:65,BOUNCING:67,CATCH:68,DROP:69,EXACTLY:72,SIXTY:73,FEET:74,NIGHT:76,ALTI:77,LOW:81,SOL:82,TWO:83,FLASH:84,WHEN:85,BEAMS:87,MEET:88,
  SIXTY2:94,FEET2:95,ONE:96,WEIRD:98,SPIN:100,DRUM2:102,BACKW:103,N500:104,MINUTE:107,WHY:108,HERES:110,TRICK:112,BACKSPIN:113,KISS:116,SKIP:120,INSTEAD:121,SMASH:123,THEN:125,HITS:127,WALL:130,KEEPS:132,SPINNING:133,
  IT:134,HUGS:135,CONCRETE:137,CRAWLS:139,DOWN:140,UNDER:141,AT:142,N30:143,FEET3:144,PRESSURE:146,SETS:147,OFF:149,A:150,STONE:152,WITH:153,HOMEWORK:154,FOUR2:155,TONS2:156,TESTED:157,MARBLES2:159,AND:160};
for(const k in SHUT){const f=SHUT[k];SHUT[k]=x=>0.5*f(x);}   // blur halved (as in #10–#16)
const S=[];function shot(id,s,e,mode,name,f,ok){S.push({id,s,e,mode,name,ok,f:(t,lt)=>{f(t,lt);POST.length=0;O.clear();poolsBegin();poolsBegin2();poolsBegin3();f(t,lt);}});}
const PZ=window.PAUSE0;
const HOOKTXT='4 TONS.<br>WHY MAKE IT<br><b>SKIP</b>?';
const kw=(i,t,d)=>sstep(ws(i)-(d||0.1),ws(i)+0.1,t);
const Q=(x,y)=>[x*U,y*OH/100];
const late=f=>POST.push(f);
const lab=(v,t,sub,side,a)=>O.label(v,t,sub,side,a);
const UWBG=new THREE.Color(LINEAR('#1f5a6a'));
function sv(tag,a,par){return svgEl(tag,a,par||SVG);}
function note(txt,x,y,k,red){const d=O.dim(txt,Q(x,y)[0],Q(x,y)[1],red);d.style.fontFamily='var(--f-pix)';d.style.fontSize='3.8cqw';d.style.opacity=k;return d;}
function mixYaw(p,tg,cp,k){const a=yawTo(p,tg),b=yawTo(p,cp);let d=b-a;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return a+d*k;}

// ---------------------------------------------------------------- extra lake props built here: jetty on the near shore, the torpedo with a face
const JX=26,JZ=34;{const L=[];for(let x=-3;x<=3;x+=1)for(let z=-5;z<=5;z+=1)L.push([JX+x,0.5,JZ+z,1.0,0.16,0.98,(x+z)%2?'#9a7a52':'#8a6a42']);
  for(let x=-3;x<=3;x+=3)for(let z=-5;z<=5;z+=5)L.push([JX+x,-1,JZ+z,0.3,3.2,0.3,'#5a3a22']);L.push([JX+2.2,0.9,JZ-4,0.5,0.6,0.5,'#6a5a3a']);boxesIn(L,NOISE);}
const TORP=new THREE.Group();scene.add(TORP);WORLDONLY.push(TORP);
{cyl(TORP,0.55,6,'#6f777c',0,0,0,'z',16);const nose=new THREE.Mesh(new THREE.SphereGeometry(0.55,16,10),vmat('#6f777c',NOISE));nose.position.z=-3;TORP.add(nose);cyl(TORP,0.2,0.6,'#3a3d40',0,0,3.2,'z',8);
 [0,PI/2].forEach(a=>{const f=new THREE.Group();f.rotation.z=a;f.position.z=2.8;TORP.add(f);B(f,1.6,0.08,0.6,'#4a5054',0,0,0);});
 const face=textPlane(1.2,0.8,(g,w,h)=>{g.fillStyle='#fff';[0.3,0.7].forEach(x=>{g.beginPath();g.arc(w*x,h*0.38,h*0.2,0,PI*2);g.fill();});g.fillStyle='#111';[0.32,0.72].forEach(x=>{g.beginPath();g.arc(w*x,h*0.42,h*0.09,0,PI*2);g.fill();});
   g.strokeStyle='#111';g.lineWidth=h*0.06;g.beginPath();g.arc(w*0.5,h*0.95,h*0.22,PI*1.15,PI*1.85);g.stroke();g.strokeStyle='#7fc8ff';g.beginPath();g.moveTo(w*0.2,h*0.6);g.lineTo(w*0.2,h*0.8);g.stroke();});
 face.position.set(0.56,0.05,-1.9);face.rotation.y=PI/2;TORP.add(face);TORP.visible=false;}

// ---------------------------------------------------------------- set dressers
function lakeDay(t){rig('d',0,-60,60);late(()=>ducks(t,-30,10));}
function bomberAt(z,y,dr){PL.visible=true;PL.position.set(0,y||20,z);PL.rotation.set(0,PI,0);propsSpin(PL,TT);PL.userData.DR.visible=dr!==false;PL.updateMatrixWorld(true);}
let TT=0;
// skipping drum along -z (or along -x when dirx): sets FDR position + backspin, splashes at each impact
function skipDrum(D,t,o){const h=hopPath(t,o);const p=h.p.clone();if(o.dirx){const d=p.z-o.z0;p.z=o.zc;p.x=o.x0+d;}
  D.visible=true;D.position.set(p.x,p.y+1.0,p.z);D.rotation.y=o.dirx?PI/2:0;D.userData.S.rotation.x=(o.spin==null?1:o.spin)*t*52;
  late(()=>{let tt=t,z=o.z0;for(let i=0;i<o.hops.length&&i<h.hop+1;i++){const d=o.hops[i][0]/o.v;tt-=d;z-=o.hops[i][0];if(tt<0)break;const q=o.dirx?V(o.x0+(z-o.z0),0,o.zc):V(o.x||0,0,z);splash(q,tt,o.size||1.2,i*7);}});return h;}

// ---------------------------------------------------------------- 1: frame 1 — the gag: the drum skips like a pebble 12×, over the nets, SWISH into a basketball hoop on the dam
const GAG={z0:-46,v:58,hops:[[5.2,1.2],[5.0,1.1],[4.8,1.0],[4.6,0.9],[4.4,0.8],[4.2,0.7],[4.0,0.6],[3.9,0.6],[3.8,0.5],[3.7,0.5]]};
const RIM=()=>V(0,DH+0.8+8.2,DZ-1+1.0);
function gagState(t){lakeDay(t);HOOP.visible=true;NET.visible=true;FDR.visible=true;FDR.scale.setScalar(0.62);const tH=GAG.hops.reduce((a,h)=>a+h[0],0)/GAG.v;
  if(t<tH){skipDrum(FDR,t,Object.assign({size:0.7},GAG));return FDR.position.clone();}
  const u=clamp((t-tH)/0.42,0,1);const a=V(0,1,GAG.z0-GAG.hops.reduce((a,h)=>a+h[0],0)),b=RIM().add(V(0,1.6,0));const p=a.clone().lerp(b,u);p.y=lerp(a.y,b.y,u)+9*u*(1-u);
  if(u>=1)p.y=b.y-Math.min(3.2,(t-tH-0.42)*9);FDR.position.copy(p);FDR.scale.setScalar(0.62);FDR.userData.S.rotation.x=t*52;
  late(()=>{const tt=t-tH-0.42;if(tt>0&&tt<0.6)for(let i=0;i<14;i++){const a2=i/14*PI*2+t*8;_P.copy(RIM()).add(V(Math.cos(a2)*(1.2+tt*6),0.4+tt*3,Math.sin(a2)*(1.2+tt*6)));putQ(SPK,_P,QI,0.2,0.2,0.2,i%2?'#ffe27a':'#ffffff');}});return p;}
shot('1',0,1.4,'world','Klatka 1 (hook-gag): walec odbija się po jeziorze jak kaczka, przeskakuje sieci i wpada do kosza na koronie tamy (SWISH)',(t,lt)=>{TT=t;const p=gagState(t);
  const A=KP(p.clone().add(V(6.5,1.9,8.0)),p.clone().add(V(0,0.5,-2.5)),46),B=KP(V(11,13,-102),RIM().add(V(0,-2.5,0)),46);mv(A,B,sstep(0.72,1.2,lt),'drift');focusOn(p);O.hook(HOOKTXT);});
// ---------------------------------------------------------------- 2: reality — the 4-ton drum: three heavy hops with big fountains; the bomber pulls away above
const REAL={z0:-6,v:26,hops:[[16,3.2],[12,2.2],[9,1.3],[6,0.6]],size:1.7};
shot('2',1.4,cut(I.THE),'world','Rzeczywistość: ciężki 4-tonowy walec robi trzy ciężkie odbicia z fontannami; bombowiec odlatuje nad nim',(t,lt)=>{TT=t;lakeDay(t);NET.visible=true;const d=cut(I.THE)-1.4;
  bomberAt(-10-40*lt,21,false);const h=skipDrum(FDR,Math.max(0,lt-0.25),REAL);const c=FDR.position.clone();
  const W0=KP(V(16,9,-92),V(-12,14,-120),48),A=KP(c.clone().add(V(12,2.6,6)),c.clone().add(V(0,0.8,-3)),46),Bk=KP(c.clone().add(V(11,3.0,5)),c.clone().add(V(0,0.8,-3)),46);
  if(lt<0.38)mv(W0,A,0.5+lt/0.38*0.5,'whip');else mv(A,Bk,(lt-0.38)/(d-0.38),'drift');focusOn(c);if(t<2.1)O.hook(HOOKTXT);});
// ---------------------------------------------------------------- 3: "The target: a dam, guarded by underwater nets." — crane up over the net buoys to the dam
shot('3',cut(I.THE),cut(I.TORP),'world','„The target: a dam, guarded by underwater nets.” – kamera wznosi się nad bojami sieci, w tle tama',(t,lt)=>{TT=t;lakeDay(t);NET.visible=true;const d=cut(I.TORP)-cut(I.THE);
  const A=KP(V(22,2.6,-66),V(0,2,-104),46),Bk=KP(V(30,14,-60),V(0,6,-128),46);mv(A,Bk,lt/d,'crane');focusOn(V(0,4,-118));
  if(t>ws(I.DAM)-0.1)lab(V(-6,DH+2,DZ+1),'DAM',null,-1,kw(I.DAM,t));if(t>ws(I.NETS)-0.1)lab(V(-8,0.8,NZ),'NETS',null,-1,kw(I.NETS,t));});
// ---------------------------------------------------------------- 4: "Torpedoes? Stuck." — underwater: a torpedo with a face caught in the net, wriggling
shot('4',cut(I.TORP),cut(I.ENG),'world','„Torpedoes? Stuck.” – pod wodą: torpeda z miną utknęła w sieci, wierci się',(t,lt)=>{TT=t;rig('u',0,NZ,20);NET.visible=true;TORP.visible=true;const d=cut(I.ENG)-cut(I.TORP);
  const st=sstep(ws(I.TORP)-0.2,ws(I.TORP)+0.3,t);TORP.position.set(0,-4.5,NZ+3.6-0.0*st+(1-st)*6);TORP.rotation.set(0,0,0.06*Math.sin(t*16)*sstep(ws(I.STUCK)-0.2,ws(I.STUCK),t));
  const W0=KP(V(40,14,-60),V(0,4,-128),46),A=KP(V(7.5,-3.6,NZ+9),V(0,-4.5,NZ+1.6),44),Bk=KP(V(6.6,-3.9,NZ+8),V(0,-4.5,NZ+1.6),44);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'push');focusOn(V(0,-4.5,NZ+2));
  late(()=>{scene.background=UWBG;for(let i=0;i<20;i++){const ph=frac(t*0.6+hs(i));_P.set((hs(i*3)-0.5)*10,-9+ph*9,NZ+2+(hs(i*5)-0.5)*8);putQ(SPK,_P,QI,0.08,0.08,0.08,'#cfeff5');}});
  if(t>ws(I.STUCK)-0.1)lab(V(0.4,-3.4,NZ+1.2),'STUCK',null,1,kw(I.STUCK,t));},['FLOAT']);

// ---------------------------------------------------------------- GARDEN
function garden(t){rig('d',GX,0,20);late(()=>birds(t,GX,-10,9));}
// 5: "Engineer Barnes Wallis had a plan." — Wallis at his potting table, a light bulb pops above his head
shot('5',cut(I.ENG),cut(I.STEP),'world','„Engineer Barnes Wallis had a plan.” – Wallis przy stoliku w ogrodzie, nad głową zapala się żarówka',(t,lt)=>{TT=t;garden(t);JAR.visible=true;const d=cut(I.STEP)-cut(I.ENG);
  const p=V(GX-2.4,0,0.6);pose(PP.bw,{pos:p,yaw:yawTo(p,cam.position)*0.85,face:t>ws(I.PLAN)?'happy':'n',arms:t>ws(I.PLAN)?'point':'down',aim:-0.9,nod:t>ws(I.PLAN)?-0.12:0});
  const W0=KP(V(GX+10,4,8),V(GX+16,3,0),46),A=KP(V(GX+3.6,2.6,9.6),V(GX-2.4,1.9,0.6),44),Bk=KP(V(GX+2.4,2.4,8.0),V(GX-2.4,1.9,0.6),44);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'push');focusOn(p.clone().add(V(0,1.8,0)));
  const kb=sstep(ws(I.PLAN)-0.15,ws(I.PLAN)+0.15,t);BULB.visible=kb>0;BULB.position.copy(p).add(V(0,3.5+0.08*Math.sin(t*6),0));BULB.scale.setScalar(0.01+kb*(1+0.2*Math.sin(Math.min(1,kb)*PI)));
  if(t>ws(I.BARNES)-0.1)lab(p.clone().add(V(0.5,2.7,0)),'B. WALLIS','ENGINEER',1,kw(I.BARNES,t));});
// 6: "Step one: borrow his daughter’s marbles." — he tiptoes to the jar with the heart sticker and takes it, sly
shot('6',cut(I.STEP),cut(I.HE),'world','„Step one: borrow his daughter’s marbles.” – skrada się do słoika z serduszkiem i go zabiera (mina „sly”)',(t,lt)=>{TT=t;garden(t);const d=cut(I.HE)-cut(I.STEP);
  const tk=ws(I.BORROW)+0.25,k=sstep(cut(I.STEP),tk,t);const p=V(lerp(GX-0.6,GX-2.2,k),0,lerp(1.4,0.4,k));const took=t>tk;
  pose(PP.bw,{pos:p,yaw:mixYaw(p,V(GX-3,0,-0.9),cam.position,0.65),face:'sly',walk:k<1?t*9:null,arms:took?'carry':'down',armL:took?[-0.4,0,0.1]:undefined});
  JAR.visible=!took;PP.jar.visible=took;
  const A=KP(V(GX+2.6,2.3,6.6),V(GX-2.4,1.4,-0.2),42),Bk=KP(V(GX+1.6,2.0,5.6),V(GX-2.4,1.3,-0.1),42);mv(A,Bk,lt/d,'drift');focusOn(V(GX-2.4,1.3,0));
  if(t>ws(I.MARBLES)-0.1)lab(took?p.clone().add(V(0.6,1.4,0.4)):V(GX-3.0,1.9,-0.9),'MARBLES',null,1,kw(I.MARBLES,t));});
// 7: "He flicked them across a garden tub. They skipped." — catapult, three marbles skip across the water of the tub
shot('7',cut(I.HE),cut(I.BRASS0),'world','„He flicked them across a garden tub. They skipped.” – proca, trzy kulki odbijają się po wodzie w balii',(t,lt)=>{TT=t;garden(t);JAR.visible=false;const d=cut(I.BRASS0)-cut(I.HE);
  const C=GD.TUB.clone();const p=C.clone().add(V(-2.6,0,0.9));pose(PP.bw,{pos:p,yaw:mixYaw(p,C,cam.position,0.55),face:t>ws(I.SKIPPED)?'happy':'n',arms:'hold',armR:[-1.3,0,0.15],armL:[-1.1,0,-0.2]});PP.cat.visible=true;
  GMAR.forEach((m,i)=>{const t0=ws(I.FLICKED)+i*0.3,e=t-t0;m.visible=e>0;if(e<=0)return;const u=Math.min(1,e/0.9);const x=lerp(C.x-1.3,C.x+1.2,u);
    const hops=[0,0.3,0.6,0.85,1];let y=1.05;for(let k=0;k<4;k++){if(u>=hops[k]&&u<hops[k+1]){const v=(u-hops[k])/(hops[k+1]-hops[k]);y=1.05+[0.55,0.35,0.2,0.1][k]*4*v*(1-v);}}
    m.position.set(x,y,C.z+(i-1)*0.4);if(u>=1)m.visible=false;
    late(()=>{for(let k=1;k<4;k++){const tk=t0+hops[k]*0.9,q=t-tk;if(q>0&&q<0.4)for(let j=0;j<6;j++){const a=j/6*PI*2;_P.set(lerp(C.x-1.3,C.x+1.2,hops[k])+Math.cos(a)*q*0.8,1.05+q*0.6-q*q*3,C.z+(i-1)*0.4+Math.sin(a)*q*0.8);putQ(WAT,_P,QI,0.08,0.08,0.08,'#e9f4fa');}}});});
  orbit(C.clone().add(V(-1.3,1.0,0.4)),8.6,0.75,0.25,2.4,lt/d,44);focusOn(C.clone().add(V(-1.2,1,0.4)));
  if(t>ws(I.TUB)-0.1)lab(C.clone().add(V(0.8,1.2,0)),'TUB',null,1,kw(I.TUB,t));});

// ---------------------------------------------------------------- BEACH
function beach(t){rig('b',BXX,0,30);BIG.visible=true;TROL.visible=true;late(()=>birds(t,BXX-20,-20,14,'#f2efe6'));}
function brass(t,o){o=o||{};(o.at||[[BXX+1.0,7.0],[BXX+2.6,7.4],[BXX+4.2,7.0]]).forEach(([x,z],i)=>{const c=PP.brass[i];const p=V(x,0,z);
  const f=o.faces?o.faces[i]:['sly','n','yuck'][i];const a=o.arms?o.arms[i]:['hips','hips','mouth'][i];
  pose(c,{pos:p,yaw:mixYaw(p,o.look||V(BXX-1.2,0,8.8),cam.position,o.k==null?0.6:o.k),face:f,arms:a,hop:o.hop?o.hop(i):null,nod:0.03*Math.sin(t*1.7+i)});});PP.tea.visible=!o.hop&&(!o.arms||o.arms[2]==='mouth');}
// 8: "The brass was skeptical." — three officers, arms on hips, one sipping tea; Wallis holds up a marble
shot('8',cut(I.BRASS0),cut(I.SO),'world','„The brass was skeptical.” – trzech oficerów z rękami na biodrach, jeden pije herbatę; Wallis pokazuje kulkę',(t,lt)=>{TT=t;beach(t);const d=cut(I.SO)-cut(I.BRASS0);
  brass(t,{});const p=V(BXX-1.4,0,8.8);pose(PP.bw,{pos:p,yaw:mixYaw(p,V(BXX+2.6,0,7.2),cam.position,0.5),face:'happy',arms:'point',aim:0.4});PP.marble.visible=true;
  const W0=KP(V(BXX+12,5,20),V(BXX+18,6,0),46),A=KP(V(BXX+3.4,2.6,17.6),V(BXX+1.6,1.8,7.6),44),Bk=KP(V(BXX+2.6,2.4,16.0),V(BXX+1.6,1.8,7.6),44);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'drift');focusOn(V(BXX+2,1.8,7.4));
  if(t>ws(I.SKEPT)-0.1)lab(V(BXX+2.6,3.4,7.4),'THE BRASS',null,1,kw(I.SKEPT,t));});
// 9: "So he scaled it up. Four tons." — the marble on the trolley swells into the 4-ton drum, the officers jump back
shot('9',cut(I.SO),cut(I.TEST),'world','„So he scaled it up. Four tons.” – kulka na wózku rośnie w 4-tonowy walec, oficerowie odskakują; stempel 4 TONS',(t,lt)=>{TT=t;beach(t);const d=cut(I.TEST)-cut(I.SO);
  const k=sstep(ws(I.SCALED)-0.1,ws(I.FOUR)+0.1,t);BIG.scale.setScalar(lerp(0.12,1,k*k));BIG.position.set(BXX-13,lerp(0.62,1.55,k),11);BTAG.visible=t>ws(I.TONS);
  const jump=t>ws(I.FOUR)-0.1&&t<ws(I.FOUR)+0.7;brass(t,{faces:['shock','shock','shock'],arms:['open','open','open'],hop:jump?(i=>(t-ws(I.FOUR))*14+i):null,look:V(BXX-13,1,11),k:0.55,at:[[BXX-9.0,14.6],[BXX-7.6,15.4],[BXX-6.2,14.8]]});
  const A=KP(V(BXX-9.6,1.5,16.2),V(BXX-13,0.8,11),40),Bk=KP(V(BXX-4.6,3.6,25.5),V(BXX-10,1.7,12.4),48);mv(A,Bk,lt/d,'pull');focusOn(V(BXX-12,1.4,11));
  if(t>ws(I.TONS))O.stamp(`${n('4')} TONS`,sstep(ws(I.TONS),ws(I.TONS)+0.15,t));},['FLOAT']);   // officers jump back on purpose
// 10: "Test one: the wooden shell shattered. On water." — the bomber over the sea drops the drum in its wooden shell; on the water the shell bursts into planks
const SX0=BXX+60,SZ=-34;
shot('10',cut(I.TEST),cut(I.HE2),'world','„Test one: the wooden shell shattered. On water.” – zrzut walca w drewnianej skorupie; skorupa rozpada się na deski',(t,lt)=>{TT=t;beach(t);const d=cut(I.HE2)-cut(I.TEST);
  const tr=ws(I.TEST)+0.45,ti=ws(I.SHATTERED)-0.05;PL.visible=true;PL.position.set(SX0-30*(t-cut(I.TEST))-20,21,SZ);PL.rotation.set(0,-PI/2,0);propsSpin(PL,t);PL.userData.DR.visible=t<tr;PL.updateMatrixWorld(true);
  SDR.visible=t>=tr;const xr=SX0-30*(tr-cut(I.TEST))-20;const u=clamp((t-tr)/(ti-tr),0,1);const xi=xr-20;
  if(t<ti){SDR.position.set(lerp(xr,xi,u),lerp(18.1,1.6,u*u),SZ);SDR.rotation.set(0,PI/2,0);SDR.userData.S.rotation.x=u*3;}
  else{const e=t-ti;SDR.position.set(xi-e*9,Math.max(1.0,1.6-e*0.5),SZ);SDR.userData.S.rotation.x=3+e*10;SDR.userData.SH.forEach((p,i)=>{const a=i/SDR.userData.SH.length*PI*2;p.position.set((hs(i)-0.5)*e*6,Math.cos(a)*e*7+e*4-6*e*e,Math.sin(a)*e*7);p.rotation.set(e*6*hs(i*3),e*5*hs(i*7),e*4);});
    late(()=>splash(V(xi,0,SZ),e*0.9,1.8,3));}
  const tgp=SDR.visible?SDR.position.clone():PL.position.clone().add(V(0,-2,0));const A=KP(V(xi+34,4.0,SZ+50),tgp,40),Bk=KP(V(xi+30,3.6,SZ+46),tgp,40);mv(A,Bk,lt/d,'drift');focusOn(tgp);
  if(t>ws(I.SHELL)-0.1&&t<ti)lab(SDR.position.clone().add(V(0,2.2,0)),'WOODEN',n('SHELL'),1,kw(I.SHELL,t));
  if(t>ws(I.ONW))brass(t,{faces:['pain','sad','yuck'],arms:['mouth','hips','mouth'],look:V(xi,1,SZ)});});
// 11: "He ditched the shell." — Wallis tosses a plank over his shoulder, unbothered
shot('11',cut(I.HE2),cut(I.THEB),'world','„He ditched the shell.” – Wallis wyrzuca deskę przez ramię, bez przejęcia',(t,lt)=>{TT=t;beach(t);const d=cut(I.THEB)-cut(I.HE2);
  const p=V(BXX-1.6,0,9.4);const tt=ws(I.DITCHED)+0.1;const sw=sstep(tt-0.2,tt+0.15,t);pose(PP.bw,{pos:p,yaw:yawTo(p,cam.position)*0.9,face:t>tt+0.2?'sly':'n',arms:'hold',armR:[-1.0-1.8*sw,0,0.2]});PP.plank.visible=t<tt+0.1;
  if(t>tt+0.1)late(()=>{const e=t-tt-0.1;_P.copy(p).add(V(-0.6-e*3,3.2+e*4-9*e*e,-1.2-e*5));_E.set(e*8,e*3,e*6);_Q.setFromEuler(_E);putQ(DEB,_P,_Q,1.6,0.14,0.36,'#a77a46');});
  brass(t,{faces:['n','sly','n'],look:p});
  const A=KP(V(BXX+1.8,2.2,15.2),V(BXX-1.0,1.9,8.8),40),Bk=KP(V(BXX+1.2,2.1,14.0),V(BXX-1.2,1.9,8.8),40);mv(A,Bk,lt/d,'push');focusOn(p.clone().add(V(0,1.9,0)));});
// 12: "The bare steel drum kept bouncing." — the bare drum skips across the sea (follow from the side)
const SEA={x0:BXX+40,zc:-30,z0:0,v:26,dirx:true,hops:[[13,2.6],[11,2.0],[9.5,1.5],[8,1.1],[7,0.8],[6,0.5]],size:1.5};
shot('12',cut(I.THEB),cut(I.CATCH),'world','„The bare steel drum kept bouncing.” – goły stalowy walec odbija się po morzu (kamera z boku)',(t,lt)=>{TT=t;beach(t);const d=cut(I.CATCH)-cut(I.THEB);
  skipDrum(FDR,Math.max(0,lt-0.1),SEA);const c=FDR.position.clone();
  const W0=KP(V(BXX+2,3,14),V(BXX-6,4,10),44),A=KP(c.clone().add(V(4,2.2,19)),c.clone().add(V(-1.2,0.6,0)),42),Bk=KP(c.clone().add(V(3,2.4,17)),c.clone().add(V(-1.2,0.6,0)),42);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'drift');focusOn(c);
  if(t>ws(I.DRUM)-0.1)lab(c.clone().add(V(0,2.2,0)),'STEEL',n('DRUM'),1,kw(I.DRUM,t));});

// ---------------------------------------------------------------- BLUEPRINTS (2D sheets)
const BPC=()=>{camSet(V(BX,6,30),V(BX,6,0),40);};
// bomber silhouette, side view, nose to the left (flying left); s = scale (width %)
function bpPlane(x,y,s,o){o=o||{};const u=U*s,X=v=>x*U+v*u,Y=v=>y*OH/100+v*u;const st={fill:'#1a477e',stroke:'#fff','stroke-width':0.45*U,'stroke-linejoin':'round'};const g=sv('g',{});
  sv('polygon',Object.assign({points:[[-11,-1],[-9,-2.2],[8,-2.0],[12,-1.4],[12,1.0],[8,1.4],[-9,1.6],[-11.5,0.6]].map(([a,b])=>X(a)+','+Y(b)).join(' ')},st),g);
  sv('polygon',Object.assign({points:[[9,-1.8],[10.5,-6],[12.6,-6],[12.6,-1.2]].map(([a,b])=>X(a)+','+Y(b)).join(' ')},st),g);
  sv('polygon',Object.assign({points:[[-3,-0.4],[3,-0.4],[2.2,0.4],[-2.6,0.4]].map(([a,b])=>X(a)+','+Y(b)).join(' ')},st),g);
  sv('rect',Object.assign({x:X(-7),y:Y(-0.9),width:2.6*u,height:1.4*u},st),g);sv('rect',Object.assign({x:X(-10.2),y:Y(-1.6),width:1.4*u,height:1.2*u,fill:'#9fc2ea'},{stroke:'#fff','stroke-width':0.3*U}),g);
  if(o.drum!==false){sv('circle',{cx:X(0),cy:Y(2.9),r:1.25*u,fill:'#1a477e',stroke:o.drumRed?'#ff4a3a':'#fff','stroke-width':0.5*U},g);}
  return g;}
function water2(y,k,amp){const p=[];for(let i=0;i<=40;i++){const x=i/40*100;p.push(`${x*U},${y*OH/100+Math.sin(i*1.3+TT*3)*(amp||0.35)*U}`);}sv('polyline',{points:p.join(' '),fill:'none',stroke:'#9fc2ea','stroke-width':0.6*U,opacity:k});
  sv('rect',{x:0,y:y*OH/100+0.6*U,width:100*U,height:(56-y)*OH/100,fill:'#0e2a50',opacity:0.55*k});}
// 13: FIG. 1 "Catch: drop it at exactly sixty feet. At night." — plane over the water, a 60 FT dimension, a moon
shot('13',cut(I.CATCH),cut(I.ALTI),'bp','FIG. 1: zrzut z wysokości dokładnie 60 stóp, w nocy (wymiar 60 FT, księżyc)',(t,lt)=>{TT=t;BPC();O.fig('1','THE CATCH');
  const yw=46,py=18;water2(yw,sstep(0,0.4,lt));bpPlane(46,py,2.0);
  const kd=sstep(ws(I.DROP)-0.1,ws(I.SIXTY),t);if(kd>0)O.dimLine([66*U,(py+2.9*2.0*U/(OH/100))*OH/100],[66*U,yw*OH/100],kd,'60 FT');
  note('EXACTLY',80,30,kw(I.EXACTLY,t));if(t>ws(I.SIXTY)+0.15)O.stamp(`${n('60')} FT`,sstep(ws(I.SIXTY)+0.15,ws(I.SIXTY)+0.3,t));
  const km=kw(I.NIGHT,t,0.2);if(km>0){const c=Q(84,9);sv('circle',{cx:c[0],cy:c[1],r:5*U,fill:'#fff',opacity:km});sv('circle',{cx:c[0]+2*U,cy:c[1]-1*U,r:4.4*U,fill:'#143866',opacity:km});note('NIGHT',76,16,km);}});
// 14: FIG. 1 "Altimeters couldn't read that low." — an altimeter dial, the needle wobbles, stamp TOO LOW
shot('14',cut(I.ALTI),cut(I.SOL),'bp','FIG. 1: wysokościomierz – wskazówka się chwieje, nie czyta tak nisko; stempel TOO LOW',(t,lt)=>{TT=t;BPC();O.fig('1','ALTIMETER');
  const c=Q(50,28),r=24*U;sv('circle',{cx:c[0],cy:c[1],r,fill:'#1a477e',stroke:'#fff','stroke-width':0.8*U});sv('circle',{cx:c[0],cy:c[1],r:r-2*U,fill:'none',stroke:'#fff','stroke-width':0.25*U,opacity:0.5});
  for(let i=0;i<10;i++){const a=-PI/2+i/10*PI*2;sv('line',{x1:c[0]+Math.cos(a)*(r-1.5*U),y1:c[1]+Math.sin(a)*(r-1.5*U),x2:c[0]+Math.cos(a)*(r-4*U),y2:c[1]+Math.sin(a)*(r-4*U),stroke:'#fff','stroke-width':0.5*U});
    const d=O.dim(String(i),c[0]+Math.cos(a)*(r-7.5*U),c[1]+Math.sin(a)*(r-7.5*U));d.style.fontSize='4.4cqw';}
  const ang=-PI/2+0.25*Math.sin(t*11)+0.12*Math.sin(t*23)+lerp(0,0.4,sstep(0,1,lt));sv('line',{x1:c[0],y1:c[1],x2:c[0]+Math.cos(ang)*(r-5*U),y2:c[1]+Math.sin(ang)*(r-5*U),stroke:'#ff4a3a','stroke-width':1.0*U,'stroke-linecap':'round'});sv('circle',{cx:c[0],cy:c[1],r:1.4*U,fill:'#fff'});
  note('FEET ×100',50,40,sstep(0,0.3,lt));if(t>ws(I.LOW)-0.05)O.stamp('TOO LOW',sstep(ws(I.LOW)-0.05,ws(I.LOW)+0.1,t));});

// ---------------------------------------------------------------- NIGHT: the two lamps
function lampsOn(k1,k2,zc){const L=PL.userData.LAMPS;const tgt=V(0,0,zc);[k1,k2].forEach((k,i)=>{L[i].gl.visible=k>0.5;if(k<=0.5)return;const a=L[i].gl.getWorldPosition(V(0,0,0));const dir=tgt.clone().sub(a);const len=dir.length();dir.normalize();
  _Q.setFromUnitVectors(V(0,1,0),dir);_P.copy(a).addScaledVector(dir,len/2);putQ(BEAM,_P,_Q,0.5+0.0,len,0.5,'#fff3b0');_P.copy(a).addScaledVector(dir,len*0.75);putQ(BEAM,_P,_Q,1.1,len*0.5,1.1,'#fff3b0');
  const s=tgt.clone().add(V(0,0.15,(i?1:-1)*0.0));putQ(SPK,s,QI,2.4,0.06,2.4,'#fff6c0');});}
// 15: "Solution? Two flashlights." — night over the lake: two lamps under the bomber switch on, click, click
shot('15',cut(I.SOL),cut(I.WHEN),'world','„Solution? Two flashlights.” – noc nad jeziorem: dwie lampy pod bombowcem zapalają się (klik, klik)',(t,lt)=>{TT=t;rig('n',0,-40,50);NET.visible=false;const d=cut(I.WHEN)-cut(I.SOL);
  const z=-20-24*lt;bomberAt(z,20.9,true);late(()=>lampsOn(sstep(ws(I.TWO),ws(I.TWO)+0.05,t),sstep(ws(I.FLASH)+0.2,ws(I.FLASH)+0.25,t),z+1.1));
  const W0=KP(V(-30,8,-70),V(-40,12,-90),46),A=KP(V(19,3.2,z+15),V(0,11,z),46),Bk=KP(V(18,3.0,z+12),V(0,10,z-2),46);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'drift');focusOn(V(0,14,z));
  if(t>ws(I.FLASH)-0.1)lab(V(0,17.6,z-2),n('2'),'LAMPS',1,kw(I.FLASH,t));});
// 16: FIG. 2 "When the beams meet on the water, you're at sixty feet." — the plane sinks; the two spots slide together and merge
shot('16',cut(I.WHEN),cut(I.ONE),'bp','FIG. 2: samolot się zniża, dwie plamy światła zbiegają się w jedną = 60 FT',(t,lt)=>{TT=t;BPC();O.fig('2','TWO LAMPS');
  const yw=46,Dc=26;const k=sstep(ws(I.WHEN),ws(I.MEET)+0.1,t);const py=lerp(8,yw-Dc,k);const px=48;bpPlane(px,py,2.0,{drum:true});water2(yw,1);
  const ly=py*OH/100+1.8*2*U,lx=[px*U-8*U,px*U+12*U],cx=px*U+2*U;const Yw=yw*OH/100,Dpx=Dc*OH/100;
  lx.forEach((x0,i)=>{const xw=x0+(cx-x0)*((Yw-ly)/Dpx);sv('polygon',{points:`${x0-0.6*U},${ly} ${x0+0.6*U},${ly} ${xw+1.6*U},${Yw} ${xw-1.6*U},${Yw}`,fill:'#fff3b0',opacity:0.35});
    sv('line',{x1:x0,y1:ly,x2:xw,y2:Yw,stroke:'#fff','stroke-width':0.3*U,'stroke-dasharray':`${1.5*U} ${1*U}`});sv('ellipse',{cx:xw,cy:Yw,rx:3*U,ry:0.9*U,fill:'#fff3b0',opacity:0.9});});
  note('LAMP 1',px-14,py-4,sstep(0,0.3,lt));note('LAMP 2',px+16,py-4,sstep(0,0.3,lt));
  if(t>ws(I.MEET))note('MEET',px+2,yw+4,kw(I.MEET,t),true);
  if(t>ws(I.SIXTY2)-0.05)O.stamp(`${n('60')} FT`,sstep(ws(I.SIXTY2)-0.05,ws(I.SIXTY2)+0.1,t));});
// 17: "One more weird rule: spin the drum." — under the bomb bay: the motor and belt start, the drum begins to turn
shot('17',cut(I.ONE),cut(I.BACKW),'world','„One more weird rule: spin the drum.” – pod lukiem bombowym: silnik i pas ruszają, walec zaczyna się kręcić',(t,lt)=>{TT=t;lakeDay(t);const d=cut(I.BACKW)-cut(I.ONE);
  const z=-10-20*lt;bomberAt(z,24,true);const e=Math.max(0,t-ws(I.SPIN)+0.1);PL.userData.DR.userData.S.rotation.x=e*e*14;PL.updateMatrixWorld(true);const C=PL.userData.DR.getWorldPosition(V(0,0,0));
  const A=KP(C.clone().add(V(7.2,-2.6,4.6)),C.clone().add(V(0,0.4,0)),42),Bk=KP(C.clone().add(V(6.2,-2.2,3.4)),C.clone().add(V(0,0.4,0)),42);mv(A,Bk,lt/d,'drift');focusOn(C);
  if(t>ws(I.WEIRD)-0.1)lab(C.clone().add(V(0,2.2,0)),'WEIRD',n('RULE'),-1,kw(I.WEIRD,t));if(t>ws(I.SPIN)-0.1)lab(C.clone().add(V(1.6,-1.2,0)),'SPIN',null,1,kw(I.SPIN,t));});
// 18: FIG. 3 "Backwards. 500 times a minute." — the drum side-on: flight arrow left, red backspin arrow, RPM counter
shot('18',cut(I.BACKW),cut(I.WHY),'bp','FIG. 3: walec z boku – lot w lewo, czerwona strzałka wstecznej rotacji, licznik 500 RPM',(t,lt)=>{TT=t;BPC();O.fig('3','BACKSPIN');
  const c=Q(50,29),r=16*U;sv('circle',{cx:c[0],cy:c[1],r,fill:'#1a477e',stroke:'#fff','stroke-width':0.8*U});const rot=Math.max(0,t-ws(I.BACKW))*Math.max(0,t-ws(I.BACKW))*30;
  for(let i=0;i<3;i++){const a=rot+i/3*PI*2;sv('line',{x1:c[0],y1:c[1],x2:c[0]+Math.cos(a)*(r-1*U),y2:c[1]+Math.sin(a)*(r-1*U),stroke:'#fff','stroke-width':0.5*U,opacity:0.7});}sv('circle',{cx:c[0],cy:c[1],r:3*U,fill:'#143866',stroke:'#fff','stroke-width':0.5*U});
  O.arrow([c[0]+8*U,c[1]+r+5*U],[c[0]-22*U,c[1]+r+5*U],'#ffffff',0.7,sstep(0,0.3,lt));note('FLIGHT',72,(c[1]+r+5*U)/OH*100,sstep(0,0.3,lt));
  const ka=kw(I.BACKW,t,0.2);if(ka>0){O.arc(c[0],c[1],r+4*U,-PI*0.9,-PI*0.9+PI*1.4*ka,'#ff4a3a',1.0);const ae=-PI*0.9+PI*1.4*ka;const ex=c[0]+Math.cos(ae)*(r+4*U),ey=c[1]+Math.sin(ae)*(r+4*U);
    O.arrow([ex-Math.sin(ae)*-2*U,ey+Math.cos(ae)*-2*U],[ex,ey],'#ff4a3a',1.0,1);}
  if(t>ws(I.N500)-0.4){const rpm=Math.round(500*sstep(ws(I.N500)-0.4,ws(I.N500)+0.4,t));O.cnt([['RPM',n(String(rpm))]]);}});
// 19: "Why backwards?" — the brass, all three: question faces straight at camera
shot('19',cut(I.WHY),cut(I.HERES),'world','„Why backwards?” – trzej oficerowie z pytającą miną patrzą w kamerę',(t,lt)=>{TT=t;beach(t);const d=cut(I.HERES)-cut(I.WHY);
  brass(t,{faces:['shock','n','shock'],arms:['open','hips','open'],k:1});
  const A=KP(V(BXX+2.6,2.4,13.4),V(BXX+2.6,2.3,7.2),42),Bk=KP(V(BXX+2.6,2.3,12.2),V(BXX+2.6,2.3,7.2),42);mv(A,Bk,lt/d,'push');focusOn(V(BXX+2.6,2.3,7.2));
  late(()=>{PP.brass.forEach((c,i)=>{const p=P(c.head.getWorldPosition(V(0,0,0)).add(V(0,1.5,0)));const q=O.dim('?',p[0],p[1]);q.style.fontSize='11cqw';q.style.opacity=sstep(ws(I.WHY)+i*0.15,ws(I.WHY)+i*0.15+0.15,t);});});});
// 20: FIG. 4 "Here's the trick: Backspin makes it kiss the water and skip," — contact point, surface moves forward, the drum rides up
shot('20',cut(I.HERES),cut(I.INSTEAD),'bp','FIG. 4: punkt styku – spód walca jedzie „do przodu”, walec muska wodę i wyskakuje; stempel SKIP',(t,lt)=>{TT=t;BPC();O.fig('4','THE TRICK');
  const yw=40;water2(yw,1,0.25);const k=sstep(ws(I.KISS)-0.3,ws(I.SKIP)+0.2,t);const r=10*U;const x=lerp(78,22,sstep(0,1,lt/(cut(I.INSTEAD)-cut(I.HERES))))*U;
  const yy=yw*OH/100-r+ (x<50*U? -Math.sin(clamp((50*U-x)/(28*U),0,1)*PI)*14*U*sstep(ws(I.KISS),ws(I.SKIP),t):0);
  sv('circle',{cx:x,cy:yy,r,fill:'#1a477e',stroke:'#fff','stroke-width':0.7*U});const rot=t*12;for(let i=0;i<3;i++){const a=rot+i/3*PI*2;sv('line',{x1:x,y1:yy,x2:x+Math.cos(a)*(r-0.8*U),y2:yy+Math.sin(a)*(r-0.8*U),stroke:'#fff','stroke-width':0.4*U,opacity:0.7});}
  O.arc(x,yy,r+2.6*U,-PI*0.85,PI*0.15,'#ff4a3a',0.8);
  const kk=kw(I.KISS,t,0.2);if(kk>0){sv('circle',{cx:50*U,cy:yw*OH/100,r:1.2*U,fill:'#ff4a3a',opacity:kk});note('KISS',50,yw+5,kk,true);}
  const kp=sstep(ws(I.KISS),ws(I.SKIP),t);if(kp>0){const p=[];for(let i=0;i<=20;i++){const u=i/20;p.push(`${(50-u*28)*U},${yw*OH/100-r-Math.sin(u*PI)*14*U}`);}sv('polyline',{points:p.join(' '),fill:'none',stroke:'#fff','stroke-width':0.4*U,'stroke-dasharray':`${1.5*U} ${1*U}`,opacity:kp});}
  if(t>ws(I.SKIP))O.stamp('SKIP',sstep(ws(I.SKIP),ws(I.SKIP)+0.15,t));});
// 21: "instead of smashing in." — world: a drum with no spin hits the water steep and plunges, big fountain, red X
shot('21',cut(I.INSTEAD),cut(I.THEN),'world','„instead of smashing in.” – walec bez rotacji wbija się w wodę z wielką fontanną (czerwony X)',(t,lt)=>{TT=t;lakeDay(t);const d=cut(I.THEN)-cut(I.INSTEAD);
  const ti=ws(I.SMASH)+0.05;const u=clamp((t-cut(I.INSTEAD))/(ti-cut(I.INSTEAD)),0,1);FDR.visible=true;FDR.userData.S.rotation.x=0;
  if(t<ti)FDR.position.set(0,lerp(9,0.6,u*u),lerp(-20,-34,u));else FDR.position.set(0,0.6-Math.min(4,(t-ti)*5),-34-(t-ti)*2);
  late(()=>splash(V(0,0,-34),(t-ti)*0.8,2.6,11));
  const W0=KP(V(-40,9,-40),V(-50,9,-60),46),A=KP(V(16,3,-22),V(0,3,-32),46),Bk=KP(V(15,3.2,-24),V(0,3.4,-34),46);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),'drift');focusOn(V(0,2,-34));
  if(t>ws(I.INSTEAD))lab(V(0,4.2,-30),'NO',n('SPIN'),1,kw(I.INSTEAD,t,0.0));
  if(t>ti+0.05)late(()=>{const p=P(V(0,3,-34));const k=sstep(ti+0.05,ti+0.2,t);O.line([p[0]-7*U,p[1]-7*U],[p[0]+7*U,p[1]+7*U],'#ff4a3a',2.0).setAttribute('opacity',k);O.line([p[0]-7*U,p[1]+7*U],[p[0]+7*U,p[1]-7*U],'#ff4a3a',2.0).setAttribute('opacity',k);});});
// 22: "Then it hits the dam wall, and keeps spinning." — the last hop, bonk on the concrete, the drum spins against the wall
const LAST={z0:DZ+40,v:24,hops:[[20,2.2],[17.5,1.1]],size:1.4};
shot('22',cut(I.THEN),cut(I.IT),'world','„Then it hits the dam wall, and keeps spinning.” – ostatni skok, uderzenie w tamę, walec kręci się przy ścianie',(t,lt)=>{TT=t;lakeDay(t);NET.visible=false;const d=cut(I.IT)-cut(I.THEN);
  const h=skipDrum(FDR,Math.max(0,lt),Object.assign({},LAST));if(h.rest!=null){FDR.position.set(0,0.95+0.08*Math.sin(t*9),DZ+1.25);FDR.userData.S.rotation.x=t*52;}
  const C=V(0,1,DZ+2);const A=KP(V(18,4.2,DZ+50),V(0,1.5,DZ+22),44),Bk=KP(V(12,3.0,DZ+12),V(0,2.2,DZ+1),44);mv(A,Bk,lt/d,'drift');focusOn(FDR.position);
  late(()=>{if(h.rest!=null)for(let i=0;i<10;i++){const a=t*14+i/10*PI*2;_P.set(1.9,1.0+Math.cos(a)*1.8,DZ+1.25+Math.sin(a)*1.8);putQ(SPK,_P,QI,0.06,0.06,0.5,'#ffffff');}});
  if(t>ws(I.HITS)+0.2)lab(V(4,DH-1,DZ+0.4),'WALL',null,1,kw(I.HITS,t,-0.2));if(t>ws(I.SPINNING)-0.1)lab(V(-2.4,3.2,DZ+1.4),'STILL',n('SPINNING'),-1,kw(I.SPINNING,t));});
// FIG. 5: dam in section; the drum hugs the upstream face and crawls down; depth scale to 30 FT
const WX=62;function bpDam(k){const wf=WX*U;sv('polygon',{points:`${wf},${10*OH/100} ${wf+12*U},${10*OH/100} ${96*U},${52*OH/100} ${wf},${52*OH/100}`,fill:'#1a477e',stroke:'#fff','stroke-width':0.7*U,opacity:k});
  for(let i=0;i<9;i++){const y=(14+i*4.4)*OH/100;sv('line',{x1:wf+1*U,y1:y,x2:wf+4*U,y2:y-3*U,stroke:'#fff','stroke-width':0.2*U,opacity:0.6*k});}
  sv('rect',{x:4*U,y:16*OH/100,width:wf-4*U,height:36*OH/100,fill:'#0e2a50',opacity:0.6*k});const p=[];for(let i=0;i<=30;i++){const x=4+i/30*(WX-4);p.push(`${x*U},${16*OH/100+Math.sin(i*1.4+TT*3)*0.3*U}`);}sv('polyline',{points:p.join(' '),fill:'none',stroke:'#9fc2ea','stroke-width':0.6*U,opacity:k});
  sv('line',{x1:8*U,y1:16*OH/100,x2:8*U,y2:46*OH/100,stroke:'#fff','stroke-width':0.4*U,opacity:k});[0,10,20,30].forEach((f,i)=>{const y=(16+f)*OH/100;sv('line',{x1:6*U,y1:y,x2:10*U,y2:y,stroke:'#fff','stroke-width':0.4*U,opacity:k});const dd=O.dim(n(String(f)),13.5*U,y);dd.style.fontSize='4cqw';dd.style.opacity=k;});
  note('FT',8,13,k);note('DAM',80,6,k);}
function bpDrumAt(y,t,red){const r=5.5*U,x=WX*U-r-0.3*U,yy=y*OH/100;sv('circle',{cx:x,cy:yy,r,fill:'#1a477e',stroke:red?'#ff4a3a':'#fff','stroke-width':0.6*U});const rot=t*14;for(let i=0;i<3;i++){const a=rot+i/3*PI*2;sv('line',{x1:x,y1:yy,x2:x+Math.cos(a)*(r-0.5*U),y2:yy+Math.sin(a)*(r-0.5*U),stroke:'#fff','stroke-width':0.35*U,opacity:0.7});}
  O.arc(x,yy,r+1.8*U,PI*0.2,PI*1.3,'#ff4a3a',0.7);return [x,yy,r];}
// 23: FIG. 5 "It hugs the concrete and crawls down. Underwater."
shot('23',cut(I.IT),cut(I.AT),'bp','FIG. 5: tama w przekroju – walec przylega do ściany i zjeżdża w dół pod wodę',(t,lt)=>{TT=t;BPC();O.fig('5','THE WALL');bpDam(1);
  const y=lerp(14,34,sstep(ws(I.CRAWLS)-0.2,ws(I.UNDER)+0.6,t));const [x,yy,r]=bpDrumAt(y,t);
  const kh=kw(I.HUGS,t,0.2);if(kh>0)O.arrow([x-r-10*U,yy],[x-r-1.5*U,yy],'#ff4a3a',1.0,kh);note('HUGS',x/U-r/U-14,yy/OH*100-4,kh);
  if(t>ws(I.CRAWLS))O.arrow([x-r-4*U,yy-6*U],[x-r-4*U,yy+4*U],'#ffffff',0.6,kw(I.CRAWLS,t));});
// 24: FIG. 5 "At thirty feet, water pressure sets it off." — to the 30 FT mark, pressure arrows squeeze in; stamp 30 FT
shot('24',cut(I.AT),cut(I.SETS),'bp','FIG. 5: na 30 stopach ciśnienie wody uruchamia zapalnik (strzałki ciśnienia), stempel 30 FT',(t,lt)=>{TT=t;BPC();O.fig('5','THE WALL');bpDam(1);
  const y=lerp(34,46,sstep(cut(I.AT),ws(I.FEET3),t));const red=t>ws(I.PRESSURE);const [x,yy,r]=bpDrumAt(y,t,red);
  if(t>ws(I.N30))O.stamp(`${n('30')} FT`,sstep(ws(I.N30),ws(I.N30)+0.15,t));
  const kp=kw(I.PRESSURE,t,0.2);if(kp>0)for(let i=0;i<6;i++){const a=PI*0.5+i/5*PI;const d1=r+9*U,d2=r+2*U;O.arrow([x+Math.cos(a)*d1,yy+Math.sin(a)*d1],[x+Math.cos(a)*d2,yy+Math.sin(a)*d2],'#ff4a3a',0.7,kp);}
  if(kp>0)note('PRESSURE',30,52,kp);});
// 25: "sets it off." — world: a giant white water column climbs above the dam crown (the dam itself is not shown breaking)
shot('25',cut(I.SETS),PZ[0],'world','„sets it off.” – za koroną tamy wyrasta ogromny słup wody (bez pokazywania zniszczeń), kaczki uciekają',(t,lt)=>{TT=t;lakeDay(t);const d=PZ[0]-cut(I.SETS);
  const t0=cut(I.SETS)+0.05,e=t-t0;FDR.visible=false;
  late(()=>{if(e>0){const H=Math.min(55,e*120);for(let i=0;i<420;i++){const f=hs(i*1.7),y=f*H,a=hs(i*3.1)*PI*2,rr=1.5+f*f*12+hs(i*5)*2.5;_P.set(Math.cos(a)*rr,y,DZ+3+Math.sin(a)*rr*0.6);const s=(1.0+hs(i*7)*1.6)*(1.2-0.5*f);putQ(WAT,_P,QI,s,s,s,i%4===0?'#bfe0f0':i%3?'#f6fbfd':'#e2f0f7');}
    for(let i=0;i<7;i++){const a=t*2+i;_P.set(-20+e*30*Math.cos(i),6+e*12+i,-40+i*4);putQ(LIFE,_P,QI,0.9,0.1,0.3,'#3a3a32');}}});
  const A=KP(V(46,9,DZ+86),V(0,14,DZ),46),Bk=KP(V(42,8,DZ+80),V(0,18,DZ),46);mv(A,Bk,lt/d,'pull');focusOn(V(0,10,DZ));});
// 26: pause + "A skipping stone." — on the jetty: Wallis looks at us, deadpan (crickets), then skips a flat stone
const JP=()=>V(JX,0.58,JZ);
shot('26',PZ[0],cut(I.WITH),'world','Pauza + „A skipping stone.” – Wallis na pomoście patrzy w kamerę (świerszcze), potem puszcza kaczkę',(t,lt)=>{TT=t;lakeDay(t);const d=cut(I.WITH)-PZ[0];
  const p=JP();const tf=ws(I.STONE)-0.1;const sw=sstep(tf-0.25,tf,t);pose(PP.bw,{pos:p,yaw:yawTo(p,cam.position)*(t<ws(I.A)?1:0.6),face:t<ws(I.A)?'n':'happy',arms:'hold',armR:[-0.6-1.0*sw,0,0.6]});PP.stone.visible=t<tf;
  if(t>tf){SST.visible=true;const e=t-tf;const x=p.x-1-e*14,z=p.z-2-e*16;const hb=Math.abs(Math.sin(e*14))*0.6*Math.exp(-e);SST.position.set(x,0.1+hb,z);SST.rotation.y=e*20;
    late(()=>{for(let k=1;k<6;k++){const tk=k*PI/14,q=e-tk;if(q>0&&q<0.4){const xx=p.x-1-tk*14,zz=p.z-2-tk*16;for(let j=0;j<8;j++){const a=j/8*PI*2;_P.set(xx+Math.cos(a)*q*2,0.12,zz+Math.sin(a)*q*2);putQ(WAT,_P,QI,0.12,0.06,0.12,'#e9f4fa');}}}});}
  const A=KP(V(JX+6,2.6,JZ+8.6),V(JX,2.0,JZ),40),Bk=KP(V(JX+5.4,2.5,JZ+7.8),V(JX-0.6,1.9,JZ-0.4),40);mv(A,Bk,lt/d,'drift');focusOn(p.clone().add(V(0,1.9,0)));});
// 27: "With homework." — a tall stack of maths books thuds down next to him; he pats it
shot('27',cut(I.WITH),cut(I.FOUR2),'world','„With homework.” – obok spada wysoki stos zeszytów z matematyką, Wallis go poklepuje',(t,lt)=>{TT=t;lakeDay(t);const d=cut(I.FOUR2)-cut(I.WITH);
  const p=JP();const tl=ws(I.HOMEWORK);const fall=clamp((t-cut(I.WITH))/(tl-cut(I.WITH)),0,1);HW.visible=true;HW.position.set(p.x-1.6,lerp(9,0.58,fall*fall),p.z+0.2);HW.rotation.set(0,0.3,0);
  pose(PP.bw,{pos:p,yaw:yawTo(p,cam.position)*0.8,face:t>tl?'sly':'shock',arms:t>tl+0.1?'hold':'down',armR:t>tl+0.1?[-0.4,0,1.1+0.15*Math.sin(t*10)]:undefined});
  late(()=>{const e=t-tl;if(e>0&&e<0.5)for(let i=0;i<10;i++){const a=i/10*PI*2;_P.set(p.x-1.6+Math.cos(a)*e*3,0.7+e*0.6,p.z+0.2+Math.sin(a)*e*3);putQ(DUST,_P,QI,0.4,0.4,0.4,'#d9d2c0');}});
  const A=KP(V(JX+4.4,2.4,JZ+7.4),V(JX-0.8,1.9,JZ),40),Bk=KP(V(JX+3.8,2.3,JZ+6.6),V(JX-0.8,1.9,JZ),40);mv(A,Bk,lt/d,'push');focusOn(p.clone().add(V(-0.8,1.8,0)));
  if(t>tl-0.1)lab(V(p.x-1.6,2.8,p.z+0.2),'HOME','WORK',-1,kw(I.HOMEWORK,t));});
// 28: "Four tons, tested with marbles." — beach: a marble rolls up and stops nose to nose with the 4-ton drum
shot('28',cut(I.FOUR2),cut(I.AND),'world','„Four tons, tested with marbles.” – plaża: kulka toczy się i staje naprzeciw 4-tonowego walca',(t,lt)=>{TT=t;beach(t);const d=cut(I.AND)-cut(I.FOUR2);
  const k=sstep(cut(I.FOUR2),ws(I.TESTED)+0.2,t);BMAR.visible=true;BMAR.position.set(lerp(BXX-5.5,BXX-13,k),0.16,12.9);BMAR.rotation.z=k*20;
  const A=KP(V(BXX-7.6,0.9,18.4),V(BXX-12.4,1.1,11.8),42),Bk=KP(V(BXX-8.4,0.8,17.4),V(BXX-12.6,1.0,11.8),42);mv(A,Bk,lt/d,'drift');focusOn(V(BXX-12.8,0.6,12.6));
  if(t>ws(I.TONS2)-0.1)lab(V(BXX-13,3.0,11),n('4'),'TONS',-1,kw(I.TONS2,t));if(t>ws(I.MARBLES2)-0.1)lab(BMAR.position.clone().add(V(0,0.6,0)),'MARBLE',null,1,kw(I.MARBLES2,t));});
// 29: "And that's why…" — whip back into frame 1 (loop)
shot('29',cut(I.AND),DUR,'world','„And that’s why…” – whip do klatki 1 (pętla)',(t,lt)=>{TT=t;const d=DUR-cut(I.AND);const sw=0.45;
  if(lt<sw){beach(t);BMAR.visible=true;BMAR.position.set(BXX-13,0.16,12.9);const A=KP(V(BXX-8.4,0.8,17.4),V(BXX-12.6,1.0,11.8),42),Bk=KP(V(BXX-8.4,0.8,17.4),V(BXX-1,2,8),42);mv(A,Bk,lt/sw*0.5,'whip');focusOn(V(BXX-12.8,0.6,12.6));}
  else{const g=Math.max(0,(lt-sw)-(d-sw))+0.0;const tg=Math.max(0,(lt-sw)/(d-sw))*0.02;const p=gagState(tg);const A=KP(p.clone().add(V(7.5,2.2,8.5)),p.clone().add(V(-12,3,4)),46),Bk=KP(p.clone().add(V(7.5,2.2,8.5)),p.clone().add(V(0,0.6,-7)),46);mv(A,Bk,0.5+0.5*(lt-sw)/(d-sw),'whip');focusOn(p);}});

// ---------------------------------------------------------------- karaoke
const CH=[];{let cur=[];W.forEach((w,i)=>{cur.push(i);const p=/[.,:?…—!]$/.test(w[0]);if(p||cur.length===3){CH.push(cur);cur=[];}});if(cur.length)CH.push(cur);}
const HOOK_END=2.1;
const SKIP=new Set([I.FOUR,I.TONS,I.SIXTY,I.FEET,I.SIXTY2,I.FEET2,I.N30,I.FEET3]);
const skipWord=i=>i<I.ON||SKIP.has(i);
window.POSTRESET=()=>{};
function resetAll(){POST.length=0;scene.fog=null;document.getElementById('fade').style.opacity=0;poolsBegin();poolsBegin2();poolsBegin3();park();TORP.visible=false;FDR.scale.setScalar(1);FDR.rotation.set(0,0,0);SDR.rotation.set(0,0,0);
  ALLCH.forEach(c=>{c.reset();c.sitting=false;c.okFloat=false;c.root.visible=true;});}

// ---------------------------------------------------------------- events for procedural SFX + samples
const DURX=DUR;
window.EV=(()=>{const E=[];const add=(t,type,gain,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),type,gain},ex||{}));};
  S.forEach((s,i)=>{if(i===0)return;const pm=S[i-1].mode;if(s.mode==='bp'&&pm!=='bp'){add(s.s,'paper',0.4);add(s.s+0.05,'pen',0.35,{d:0.45});add(s.s+0.25,'ruler',0.3,{d:0.4});}
    else if(s.mode==='world'&&pm==='bp')add(s.s-0.05,'whoosh',0.4,{d:0.3});else if(s.mode==='bp')add(s.s,'pen',0.3,{d:0.3});});
  [1.4,cut(I.TORP)+0.18,cut(I.ENG)+0.18,cut(I.BRASS0)+0.18,cut(I.THEB)+0.18,cut(I.SOL)+0.18,cut(I.INSTEAD)+0.18,cut(I.AND)+0.2].forEach(t=>add(t,'whoosh',0.45,{d:0.45}));
  [ws(I.TONS),ws(I.SIXTY)+0.15,ws(I.LOW)-0.05,ws(I.SIXTY2)-0.05,ws(I.SKIP),ws(I.N30)].forEach(t=>add(t,'stamp',0.6));
  [ws(I.TWO),ws(I.FLASH)+0.2].forEach(t=>add(t,'click',0.7,{pitch:0.8}));
  for(let i=0;i<8;i++)add(ws(I.N500)-0.4+i*0.1,'tick',0.4);for(let i=0;i<6;i++)add(ws(I.SPIN)+i*0.12,'tick',0.35);
  [ws(I.DAM),ws(I.NETS),ws(I.STUCK),ws(I.BARNES),ws(I.MARBLES),ws(I.TUB),ws(I.SKEPT),ws(I.SHELL),ws(I.DRUM),ws(I.FLASH),ws(I.WEIRD),ws(I.SPIN),ws(I.INSTEAD),ws(I.HITS)+0.2,ws(I.SPINNING),ws(I.HUGS),ws(I.HOMEWORK),ws(I.TONS2),ws(I.MARBLES2)].forEach(t=>add(t,'pop',0.35));
  add(ws(I.PLAN),'ding',0.5);
  return E.sort((a,b)=>a.t-b.t);})();
window.SFX=(()=>{const E=[];const a=(t,f,stem,db,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),f,stem,db:db||0},ex||{}));};
  // gag: light plops per hop, a whistle, swish into the hoop, a ding and a tiny cheer
  const tH=GAG.hops.reduce((x,h)=>x+h[0],0)/GAG.v;{let tt=0;GAG.hops.forEach((h,i)=>{tt+=h[0]/GAG.v;a(tt,'plop','com',-10-i*0.4);});}a(0.05,'whistle','com',-10,{len:0.9});a(tH+0.42,'strike','com',-6);a(tH+0.45,'yay_small','com',-8,{len:0.8});
  // reality: heavy splashes
  {let tt=1.4+0.25;REAL.hops.forEach((h,i)=>{tt+=h[0]/REAL.v;a(tt,'splash','act',-2-i*2);});}a(1.42,'thud','act',-6);
  a(ws(I.STUCK),'squeak','com',-6);a(ws(I.STUCK)+0.2,'grumble','com',-10,{len:0.6});
  a(ws(I.BORROW)+0.25,'clack','com',-8);a(ws(I.MARBLES),'sign_flip','com',-10);
  for(let i=0;i<3;i++){a(ws(I.FLICKED)+i*0.3,'twang','com',-10);for(let k=1;k<4;k++)a(ws(I.FLICKED)+i*0.3+[0,0.27,0.54,0.765][k],'plop','com',-14);}a(ws(I.SKIPPED),'yay_small','com',-10,{len:0.8});
  a(ws(I.SKEPT)-0.2,'sip','com',-8);a(ws(I.SKEPT)+0.3,'huh','com',-8);
  a(ws(I.SCALED),'bubble','com',-6,{len:1.0});a(ws(I.FOUR),'gasp','com',-6);a(ws(I.FOUR)+0.1,'boing','com',-8);
  a(ws(I.SHATTERED)-0.05,'splash','act',-2);a(ws(I.SHATTERED),'wood_break','act',-2);a(ws(I.ONW)+0.1,'facepalm','com',-8);
  a(ws(I.DITCHED)+0.2,'slide_whoosh','com',-10);a(ws(I.DITCHED)+0.8,'clatter','com',-12,{len:0.6});
  {let tt=cut(I.THEB)+0.1;SEA.hops.forEach((h,i)=>{tt+=h[0]/SEA.v;a(tt,'splash','act',-4-i*1.5);});}
  a(ws(I.LOW),'huh','com',-10);
  a(ws(I.SPIN),'crank','act',-6,{len:1.4});a(ws(I.SPIN)+0.3,'wind_tumble','act',-10,{len:1.2});
  a(ws(I.WHY)+0.05,'huh','com',-6);
  a(ws(I.SMASH)+0.05,'splash','act',0);a(ws(I.SMASH)+0.08,'wave','act',-6,{len:1.2});
  {let tt=cut(I.THEN);LAST.hops.forEach((h,i)=>{tt+=h[0]/LAST.v;if(i<LAST.hops.length-1)a(tt,'splash','act',-4);else a(tt,'bonk','com',-2);});}
  a(ws(I.OFF)-0.15,'boom_slow','act',-6);a(ws(I.OFF)-0.1,'wave','act',-2,{len:1.4});a(ws(I.OFF)+0.2,'water_rush','act',-6,{len:1.2});
  a(PZ[0]+0.02,'crickets','com',-4,{len:0.45});
  for(let k=1;k<6;k++)a(ws(I.STONE)-0.1+k*PI/14,'plop','com',-12-k);
  a(ws(I.HOMEWORK),'thud','com',-2);a(ws(I.HOMEWORK)+0.3,'paper','com',-8);
  a(cut(I.FOUR2),'ball_roll','com',-8,{len:1.2});a(ws(I.MARBLES2),'tick','com',-8);
  return E;})();
window.SEGS=S.map(s=>({id:s.id,s:+s.s.toFixed(3),e:+s.e.toFixed(3),mode:s.mode}));
window.PAUSE=window.PAUSE0;
window.STORY={};window.NOTOK=null;
// objects whose visibility is managed per shot must not be re-shown by setMode
{const OWN=new Set([NET,HOOP,JAR,BULB,BIG,TROL,BMAR,SDR,FDR,BTAG,HW,SST,TORP,PL,...GMAR]);for(let i=WORLDONLY.length-1;i>=0;i--)if(OWN.has(WORLDONLY[i]))WORLDONLY.splice(i,1);}
