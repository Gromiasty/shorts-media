// ---------------------------------------------------------------- words (indices into WORDS)
const I={RADAR:4,INSIDE:5,SHELL2:7,THE:8,PROBLEM:9,PLANES:10,FAST:12,OLD:13,TIMERS:17,GUESS:18,HEIGHT:20,CLOCK:23,HOPE:24,HOPE2:25,NOT:27,SYSTEM:30,NEW:31,PLAN:32,TINY:34,RADIO:35,NOSE:38,THE2:39,ITSELF:41,ANTENNA:44,IT:45,SENDS:46,WAVES:48,THEY:49,HIT:50,PLANE:52,BOUNCE:54,BACK:55,CLOSE:56,ENOUGH:57,BOOM:58,NO:59,TIMER:60,NO2:61,HIT2:62,NEEDED:63,ONE:64,CATCH:65,RADIOS:66,GLASS:69,TUBES:70,AND:71,CANNON:73,LAUNCH:74,TWENTY:76,THOUSAND:77,G:78,PLUS:79,SPIN:81,ALMOST:83,THIRTY:84,RPM:86,HERES:87,TRICK:89,TINY2:90,HEARING:91,PACKED:93,WAX:95,OIL:97,THEY2:98,SAY:99,NOTHING:100,WIGGLE:102,SO:103,BREAK:106,THE3:107,BATTERY:108,ASLEEP:110,SHOT:113,FIRST:114,PRICE:115,SEVEN:116,DOLLARS:119,LATER:120,EIGHTEEN:121,ALLIES:122,BANNED:123,LAND:126,A:127,DUD:128,COPIED:131,THEN:132,V1:134,CAME:135,ON:136,COAST:139,SHOT2:140,SEVENTEEN:144,SEVENTYFOUR:147,A2:148,HEARING2:149,AID:150,WITH:151,CANNON2:153,TWENTY2:154,G2:156,KNEW:160,WHEN:161,AND2:162,WHY:164};
for(const k in SHUT){const f=SHUT[k];SHUT[k]=x=>0.5*f(x);}   // blur halved (as in #10–#17)
const S=[];function shot(id,s,e,mode,name,f,ok){S.push({id,s,e,mode,name,ok,f:(t,lt)=>{f(t,lt);POST.length=0;O.clear();poolsBegin();poolsBegin2();poolsBegin3();f(t,lt);}});}
const PZ=window.PAUSE0;
const HOOKTXT='NO TIMER.<br>NO CONTACT.<br><b>HOW</b>?';
const kw=(i,t,d)=>sstep(ws(i)-(d||0.1),ws(i)+0.1,t);
const Q=(x,y)=>[x*U,y*OH/100];
const late=f=>POST.push(f);
const lab=(v,t,sub,side,a)=>O.label(v,t,sub,side,a);
function sv(tag,a,par){return svgEl(tag,a,par||SVG);}
function note(txt,x,y,k,red){const d=O.dim(txt,Q(x,y)[0],Q(x,y)[1],red);d.style.fontFamily='var(--f-pix)';d.style.fontSize='3.8cqw';d.style.opacity=k;return d;}
function aim(g,from,to){const d=to.clone().sub(from);g.position.copy(from);g.rotation.order='YXZ';g.rotation.set(Math.asin(clamp(d.y/Math.max(d.length(),1e-6),-1,1)),Math.atan2(-d.x,-d.z),0);}
const lp=(a,b,u)=>a.clone().lerp(b,u);
const whipIn=(lt,d,W0,A,Bk,type)=>{if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,Bk,(lt-0.36)/(d-0.36),type||'drift');};
const skyset=()=>{rig('d',0,0,60);};
const benchset=()=>{rig('i',BX0,-3,26);};
const rangeset=()=>{rig('d',RX,0,40);};
const coastset=()=>{rig('d',CX,4,50);};
const landset=()=>{rig('d',LX,0,36);};
const SKYP=V(0,10,0);
function chase(sp,pp,lt,d,back){const f=back?pp:sp,o=back?pp.clone().lerp(sp,0.55):sp.clone().lerp(pp,0.55);const s=back?1:-1,k=back?1.35:1;const A=KP(f.clone().add(V(s*5*k,-0.9,7.5*k)),o,44),Bk=KP(f.clone().add(V(s*3.8*k,-1.3,6.8*k)),o,44);mv(A,Bk,lt/d,'push');focusOn(f);}

// ---------------------------------------------------------------- 1: hook-gag — expectation: the shell is a porch lamp with a motion sensor; the cardboard target gets lit up ("click", "ding") and goes "oops"
function skyPlane(t,g,x0,y,sp,z){g.visible=true;g.rotation.order='YXZ';g.rotation.set(0,-PI/2,0);g.position.set(x0+sp*t,y,z||0);if(g.userData.prop)g.userData.prop.rotation.z=t*40;}
shot('1',0,1.5,'world','Klatka 1 (hook-gag): pocisk jak lampa z czujnikiem ruchu oświetla tekturowy cel, ten robi „oops”',(t,lt)=>{skyset();const u=clamp(lt/1.5,0,1);
  skyPlane(t,TG,3.5,10.2,1.6);TG.scale.setScalar(0.85);const tx=TG.position.x;
  SH.visible=true;LAMP.visible=true;const p=V(lerp(-10,-1.5,u),10.2,0);aim(SH,p,p.clone().add(V(1,0,0)));SH.userData.S.rotation.z=t*9;
  const on=sstep(0.42,0.5,u);CONE.visible=on>0;CONE.scale.setScalar(on);LAMP.userData.bulb.material.color.set(on>0?LINEAR('#fff2a0'):LINEAR('#777'));
  TG.userData.setFace(on>0.5&&u>0.62?'oops':'n');
  late(()=>{sparksAt(V(tx-1,10.6,1),t,0.9,{n:10,r:1.4});});
  const A=KP(V(1,10.2,23),V(0.2,8.4,0),50),Bk=KP(V(0.8,9.8,21),V(0.8,8.4,0),50);mv(A,Bk,lt/1.5,'drift');focusOn(V(0,10.2,0));O.hook(HOOKTXT);});
// 2: reality — calm sky, the same shell with a tiny radio ring on its nose, rings of waves, one quiet "pop" next to a real plane (no wreck)
shot('2',1.5,cut(I.THE),'world','Rzeczywistość: spokojne niebo, pierścień-antena na nosie, fale, cichy „pop” obok samolotu, samolot leci dalej',(t,lt)=>{skyset();const d=cut(I.THE)-1.5;
  skyPlane(t,PLN,-14,11,5.2,-2);PLN.scale.setScalar(0.8);const pp=PLN.position.clone();
  SH.visible=true;SH.userData.ring.visible=true;const sp=V(pp.x-7.5,10.6,0.5);aim(SH,sp,sp.clone().add(V(1,0.03,0)));SH.userData.S.rotation.z=t*7;
  waves(t,sp.clone().add(V(-2.1,0,0.1)),pp.clone().add(V(0,0,0.4)),{n:5,rate:1.5,sc:0.9});
  late(()=>burst(V(pp.x-4.8,10.8,1.2),t,1.5+0.95,{n:10,r:1.4,s:0.5,dur:0.6}));
  chase(sp,pp,lt,d);if(t<2.05)O.hook(HOOKTXT);});
// 3: "The problem: planes are fast."
shot('3',cut(I.THE),cut(I.OLD),'world','„The problem: planes are fast.” – samolot przecina niebo, linie szybkości i etykieta',(t,lt)=>{skyset();const d=cut(I.OLD)-cut(I.THE);
  skyPlane(t,PLN,-60,12,30,0);PLN.scale.setScalar(1);const pp=PLN.position.clone();
  const A=KP(V(-6,9,24),V(pp.x,12,0),44),Bk=KP(V(pp.x-4,10,22),V(pp.x+4,12,0),40);const e=mv(A,Bk,lt/d,'whip');
  late(()=>{for(let i=0;i<8;i++){const q=(hs(i)-0.5)*7;const x=pp.x-5-hs(i*3)*9;_P.set(x,12+q*0.5+(hs(i*5)-0.5)*5,(hs(i*7)-0.5)*3);putQ(SPK,_P,QI,3.2,0.07,0.07,'#ffffff');}});
  focusOn(pp);if(t>ws(I.FAST)-0.2)lab(pp.clone().add(V(0,1.8,0)),'FAST',n('!'),-1,kw(I.FAST,t));});
// 4: "Old shells ran on timers." — the old shell carries a kitchen timer on the nose
shot('4',cut(I.OLD),cut(I.GUESS),'world','„Old shells ran on timers.” – stary pocisk z kuchennym minutnikiem na nosie',(t,lt)=>{skyset();const d=cut(I.GUESS)-cut(I.OLD);
  SH2.visible=true;EGG.visible=true;const p=V(0,10,0);aim(SH2,p,p.clone().add(V(1,0.15,0)));SH2.userData.S.rotation.z=t*4;EGG.userData.bell.position.x=Math.sin(t*20)*0.04;
  const A=KP(V(5,13,12),V(0,10.3,0),40),Bk=KP(V(-5,12.4,11),V(0,10.3,0),40);mv(A,Bk,lt/d,'push');focusOn(p);
  if(t>ws(I.TIMERS)-0.3){const q=SH2.localToWorld(V(0,0.9,-0.4));lab(q,'TIMER',null,1,kw(I.TIMERS,t,0.2));}});
// 5: "Guess the height, set the clock, hope." — the shell pops in empty sky, the plane long gone, the timer dings late
shot('5',cut(I.GUESS),cut(I.HOPE2),'world','„Guess the height, set the clock, hope.” – minutnik dzwoni w pustym niebie, samolot już daleko',(t,lt)=>{skyset();const d=cut(I.HOPE2)-cut(I.GUESS);
  const tt=ws(I.HOPE)-0.05;const sp=V(-0.2,9.9+lt*0.6,0);SH2.visible=true;aim(SH2,sp,sp.clone().add(V(1,0.2,0)));EGG.visible=t<tt+0.6;SH2.userData.S.rotation.z=t*4;
  if(t>tt)EGG.userData.bell.position.x=Math.sin((t-tt)*60)*0.12;
  skyPlane(lt,PLN,1.5,12.8,3.5,-3);PLN.scale.setScalar(0.5);
  late(()=>burst(SH2.position.clone().add(V(0,1.3,0)),t,tt,{n:8,r:1.0,s:0.45,dur:0.6}));
  const A=KP(V(0.5,10.8,16),V(0.5,10.4,0),44),Bk=KP(V(0,11.2,15),V(0.3,10.6,0),44);mv(A,Bk,lt/d,'drift');focusOn(SH2.position.clone());
  if(t>ws(I.HEIGHT)-0.1)lab(V(-1.4,13.4,0),'HEIGHT?',null,-1,kw(I.HEIGHT,t));if(t>ws(I.CLOCK)-0.1)lab(V(-1.6,11.6,0),'CLOCK',null,-1,kw(I.CLOCK,t));if(t>ws(I.HOPE)-0.1)lab(V(2.2,13.2,-1),'TOO LATE',null,1,kw(I.HOPE,t));});
// 6: "Hope is not a targeting system." — a sign "HOPE" at the range gets a red strike
shot('6',cut(I.HOPE2),cut(I.NEW),'world','„Hope is not a targeting system.” – tablica „HOPE” na poligonie dostaje czerwone przekreślenie',(t,lt)=>{rangeset();const d=cut(I.NEW)-cut(I.HOPE2);
  SIGN_H.visible=true;SIGN_H.position.set(RX+1.5,0,4);SIGN_H.rotation.y=-0.3;const k=kw(I.NOT,t,0.15);NOH.visible=k>0.1;NOH.scale.set(k,1,1);SIGN_H.rotation.z=0.02*Math.sin(t*5)*(1-k);
  CAN.visible=true;CAN.position.set(RX-5,0,-4);CAN.rotation.y=0.5;CAN.userData.BAR.rotation.x=0.6;
  const A=KP(V(RX+9,3.2,13),V(RX+1.5,3,4),44),Bk=KP(V(RX+6,2.8,11),V(RX+1.5,3,4),44);whipIn(lt,d,KP(V(RX+20,6,22),V(RX-5,3,-4),44),A,Bk,'push');focusOn(V(RX+1.5,3,4));
  if(t>ws(I.SYSTEM)-0.2)lab(V(RX-5,2.4,-4),'CANNON',null,-1,kw(I.SYSTEM,t,0.2));});

// ---------------------------------------------------------------- blueprint: shell cross-section (portrait, nose up)
const BPC=()=>{camSet(V(BX,6,30),V(BX,6,0),40);};
const BX2=-300;
function bpShell(t,o){o=o||{};const P=(x,y)=>Q(x,y).join(',');
  sv('polygon',{points:[P(40,24),P(50,9),P(60,24)].join(' '),fill:'#1a477e',stroke:o.hl==='body'?'#ff4a3a':'#fff','stroke-width':(o.hl==='body'?1.1:0.7)*U});
  sv('rect',{x:Q(40,24)[0],y:Q(40,24)[1],width:20*U,height:32*OH/100,fill:'#1a477e',stroke:o.hl==='body'?'#ff4a3a':'#fff','stroke-width':(o.hl==='body'?1.1:0.7)*U});
  sv('rect',{x:Q(39,52)[0],y:Q(39,52)[1],width:22*U,height:2.2*OH/100,fill:'#b87333',stroke:'#fff','stroke-width':0.4*U});
  const part=(x0,y0,x1,y1,k,txt)=>{if(k<=0)return;sv('rect',{x:Q(x0,y0)[0],y:Q(x0,y0)[1],width:(x1-x0)*U,height:(y1-y0)*OH/100,fill:'#143866',stroke:'#fff','stroke-width':0.5*U,opacity:k});};
  part(44,12,56,22,o.radio==null?1:o.radio);
  if(o.tubes==null||o.tubes>0)for(let i=0;i<3;i++)sv('rect',{x:Q(43.5+i*5,26)[0],y:Q(43.5+i*5,26)[1],width:3.2*U,height:6*OH/100,rx:1.4*U,fill:'#143866',stroke:'#9fd6e0','stroke-width':0.4*U,opacity:o.tubes==null?1:o.tubes});
  part(42,36,58,44,o.batt==null?1:o.batt);part(42,46,58,54,o.charge==null?1:o.charge);
  if(o.hlRadio){sv('rect',{x:Q(43,11)[0],y:Q(43,11)[1],width:14*U,height:12*OH/100,fill:'none',stroke:'#ff4a3a','stroke-width':0.8*U,'stroke-dasharray':`${1.6*U} ${1*U}`,opacity:o.hlRadio});}}
shot('7',cut(I.NEW),cut(I.THE2),'bp','FIG. 1: przekrój pocisku (nos do góry) – w nosie rośnie mały radiotelefon z numerem 1 i etykietą RADIO',(t,lt)=>{BPC();O.fig('1','PROXIMITY FUZE');const k=kw(I.RADIO,t,0.2);
  bpShell(t,{radio:sstep(ws(I.TINY)-0.2,ws(I.RADIO)+0.1,t),tubes:sstep(ws(I.RADIO),ws(I.NOSE),t)*0.001+0.0001,batt:0,charge:0.55,hlRadio:k});
  if(t>ws(I.RADIO)-0.1){const p=Q(56,17);O.ptnum(V(0,0,0).clone(),'1',0,0,0);const a=kw(I.RADIO,t,0.15);sv('circle',{cx:p[0]+7*U,cy:p[1]-3*U,r:3.4*U,fill:'#ff4a3a',opacity:a});const dd=O.dim('1',p[0]+7*U,p[1]-3*U);dd.style.fontSize='4.2cqw';dd.style.opacity=a;const L=O.dim('RADIO',Q(78,13)[0],Q(78,13)[1]);L.style.fontFamily='var(--f-pix)';L.style.opacity=a;}
  note('SMALL SIZE · BIG IDEA',50,60.5,sstep(0.4,0.7,lt/(cut(I.THE2)-cut(I.NEW))));});
shot('8',cut(I.THE2),cut(I.IT),'bp','FIG. 2: cały pocisk podświetlony na czerwono jako antena, fale rozchodzą się z korpusu',(t,lt)=>{BPC();O.fig('2','THE SHELL = ANTENNA');const k=kw(I.ANTENNA,t,0.3);
  bpShell(t,{hl:k>0.3?'body':null});
  for(let i=0;i<3;i++){const ph=frac(t*0.9-i/3);if(k>0.3){[-1,1].forEach(sd=>{sv('path',{d:`M${Q(50+sd*(11+ph*20),26)[0]},${Q(50,26)[1]} q${sd*3*U},${14*OH/100} 0,${28*OH/100}`,fill:'none',stroke:'#ff6a5c','stroke-width':0.6*U,opacity:(1-ph)*0.9});});}}
  if(t>ws(I.ANTENNA)-0.1){const a=kw(I.ANTENNA,t,0.15);const L=O.dim('ANTENNA',Q(80,34)[0],Q(80,34)[1],true);L.style.fontFamily='var(--f-pix)';L.style.opacity=a;O.line(Q(64,34),Q(70,34),'#ff6a5c',0.5);}});

// ---------------------------------------------------------------- waves and echo
shot('9',cut(I.IT),cut(I.THEY),'world','„It sends out waves.” – pocisk z pierścieniem wysyła fale do samolotu',(t,lt)=>{skyset();const d=cut(I.THEY)-cut(I.IT);
  const sp=V(-6+lt*3,10,0);SH.visible=true;SH.userData.ring.visible=true;aim(SH,sp,sp.clone().add(V(1,0,0)));SH.userData.S.rotation.z=t*7;
  skyPlane(0,PLN,sp.x+9,10.5,0,0);PLN.scale.setScalar(0.75);waves(t,sp.clone().add(V(2.2,0,0)),PLN.position.clone().add(V(-3,0,0)),{n:6,rate:1.4,sc:0.9});
  chase(sp,PLN.position.clone(),lt,d);
  if(t>ws(I.WAVES)-0.2)lab(sp.clone().add(V(3.4,1.4,0)),'WAVES',null,1,kw(I.WAVES,t,0.2));});
shot('10',cut(I.THEY),cut(I.CLOSE),'world','„They hit the plane and bounce back.” – fale uderzają w samolot i wracają niebieskie',(t,lt)=>{skyset();const d=cut(I.CLOSE)-cut(I.THEY);
  const sp=V(-2,10,0);SH.visible=true;SH.userData.ring.visible=true;aim(SH,sp,sp.clone().add(V(1,0,0)));
  skyPlane(lt,PLN,8,10.5,0.5,0);PLN.scale.setScalar(0.75);const pp=PLN.position.clone().add(V(-3,0,0));
  const back=sstep(ws(I.BOUNCE)-0.25,ws(I.BOUNCE)+0.1,t);
  if(back<0.5)waves(t,sp.clone().add(V(2.2,0,0)),pp,{n:5,rate:1.5,sc:0.9});else waves(t,sp.clone().add(V(2.2,0,0)),pp,{n:5,rate:1.5,sc:0.9,back:true,col:'#7fc8ff'});
  chase(sp,PLN.position.clone(),lt,d,true);
  if(t>ws(I.BOUNCE)-0.1)lab(V(3.5,12,0),'ECHO',n('!'),1,kw(I.BOUNCE,t));});
shot('11',cut(I.CLOSE),cut(I.NO),'world','„Close enough? Boom.” – odległość „CLOSE ENOUGH”, cichy biały puf przy samolocie, samolot cały',(t,lt)=>{skyset();const d=cut(I.NO)-cut(I.CLOSE);
  skyPlane(t,PLN,9,10.5,2,-1);PLN.scale.setScalar(0.75);const pp=PLN.position.clone();const sp=V(pp.x-8.5,10.3,0.4);SH.visible=SH.userData.S.visible=t<ws(I.BOOM)+0.02;aim(SH,sp,sp.clone().add(V(1,0,0)));SH.userData.ring.visible=true;
  late(()=>burst(V(pp.x-5.3,10.5,0.6),t,ws(I.BOOM),{n:14,r:2.6,s:0.8,dur:0.7}));late(()=>sparksAt(V(pp.x-5.3,10.5,1.2),t,ws(I.BOOM),{n:12,r:2}));
  const A=KP(V(pp.x-3,13,17),V(pp.x-4.5,10.4,0),42),Bk=KP(V(pp.x-4,12,15),V(pp.x-4.5,10.4,0),42);mv(A,Bk,lt/d,'drift');focusOn(V(pp.x-5,10.4,0));
  if(t>ws(I.CLOSE)-0.1&&t<ws(I.BOOM)+0.05){const a=P(sp.clone().add(V(2,0.4,0))),b=P(pp.clone().add(V(-3.2,0.4,0)));O.dimLine(a,b,sstep(ws(I.CLOSE),ws(I.ENOUGH)+0.2,t),'CLOSE ENOUGH',false);}});
shot('12',cut(I.NO),cut(I.ONE),'world','„No timer. No hit needed.” – minutnik odlatuje w dal, napis NO HIT NEEDED',(t,lt)=>{skyset();const d=cut(I.ONE)-cut(I.NO);
  SH2.visible=true;SH2.userData.ring.visible=true;EGG.visible=true;const p=V(0,10,0);aim(SH2,p,p.clone().add(V(1,0.1,0)));SH2.userData.S.rotation.z=t*5;
  const e=Math.max(0,t-ws(I.TIMER)+0.15);if(e>0){EGG.position.set(e*3,e*2.5-e*e*5,e*4);EGG.rotation.set(e*6,e*4,e*3);}
  const A=KP(V(7,12,13),V(0,10.5,0),42),Bk=KP(V(2,11,12),V(0.5,10.5,0),42);mv(A,Bk,lt/d,'pull');focusOn(p);
  if(t>ws(I.NO2)-0.1)O.stamp('NO HIT NEEDED',sstep(0,0.3,t-ws(I.NO2)+0.1));});

// ---------------------------------------------------------------- the glass tube and its troubles
shot('13',cut(I.ONE),cut(I.AND),'world','„One catch. Radios run on glass tubes.” – szklana lampa na stole, mina „worry”',(t,lt)=>{benchset();const d=cut(I.AND)-cut(I.ONE);
  TB.visible=true;TB.position.set(BX0,0.35,-3);TB.scale.setScalar(1.7);TB.userData.face.set(t>ws(I.GLASS)-0.2?'worry':'n');TB.userData.hel.visible=false;
  const A=KP(V(BX0+5,3.6,5),V(BX0,2.0,-3),42),Bk=KP(V(BX0+2.2,2.8,2.6),V(BX0,2.0,-3),42);whipIn(lt,d,KP(V(BX0-9,5,6),V(BX0,2,-3),42),A,Bk,'push');focusOn(V(BX0,2,-3));
  if(t>ws(I.RADIOS)-0.1)lab(V(BX0,4.4,-3),'GLASS TUBE',null,1,kw(I.RADIOS,t));});
shot('14',cut(I.AND),cut(I.PLUS),'world','„And a cannon launch is twenty thousand g.” – armata strzela, licznik 20 000 G, pocisk wylatuje',(t,lt)=>{rangeset();const d=cut(I.PLUS)-cut(I.AND);
  CAN.visible=true;CAN.position.set(RX,0,0);CAN.rotation.y=0;CAN.userData.BAR.rotation.x=0.55;const tf=ws(I.LAUNCH)+0.05;const mz=V(RX,1.5+Math.sin(0.55)*3.4,-Math.cos(0.55)*3.4);
  const rec=Math.max(0,1-(t-tf)*4);CAN.position.z=t>tf?rec*0.6:0;
  if(t>tf){const e=t-tf;SH.visible=true;SH.scale.setScalar(1.5);const p=mz.clone().add(V(0,e*9*Math.sin(0.55)-e*e*2.5,-e*9*Math.cos(0.55)));aim(SH,p,p.clone().add(V(0,Math.sin(0.55)-e*0.25,-Math.cos(0.55))));SH.userData.S.rotation.z=t*20;}
  late(()=>burst(mz.clone().add(V(0,0.2,-0.6)),t,tf,{n:16,r:3.2,s:1.2,dur:0.9,c:'#e8e2d4'}));late(()=>sparksAt(mz.clone().add(V(0,0,-0.4)),t,tf,{n:12,r:2.2}));
  const A=KP(V(RX+8,3.2,10),V(RX,3.5,-2),44),Bk=KP(V(RX+5,3.5,8),V(RX,4.5,-4),44);whipIn(lt,d,KP(V(RX-9,6,9),V(RX,3,-2),44),A,Bk,'drift');focusOn(mz);
  if(t>ws(I.TWENTY)-0.3){const g=Math.round(20000*sstep(ws(I.TWENTY)-0.3,ws(I.G),t));O.cnt([['G-FORCE',n(String(g).replace(/\B(?=(\d{3})+(?!\d))/g,','))]]);}});
shot('15',cut(I.PLUS),cut(I.HERES),'world','„Plus a spin of almost thirty thousand rpm.” – pocisk kręci się jak wiertło, licznik RPM',(t,lt)=>{skyset();const d=cut(I.HERES)-cut(I.PLUS);
  SHB.visible=true;SHB.userData.ring.visible=false;const p=V(0,10,0);aim(SHB,p,p.clone().add(V(0.4,0.05,-1)));SHB.userData.S.rotation.z=t*t*0.6+t*30;
  late(()=>{for(let i=0;i<10;i++){const a=t*14+i/10*PI*2;_P.set(Math.cos(a)*1.0,10+Math.sin(a)*1.0,0.8+((i*3)%5)*0.3-1.4);putQ(SPK,_P,QI,0.07,0.07,0.9,'#ffffff');}});
  const A=KP(V(7,11,10),V(0,10,0),40),Bk=KP(V(-4,10.5,10),V(0,10,0),40);orbit(p,10,0.6,-0.5,0.8,lt/d,40);focusOn(p);
  if(t>ws(I.ALMOST)-0.3){const r=Math.round(28000*sstep(ws(I.ALMOST)-0.3,ws(I.RPM),t));O.cnt([['SPIN RPM',n(String(r).replace(/\B(?=(\d{3})+(?!\d))/g,','))]]);}});
// 16: "Here's the trick:" — a tiny helmet pops onto the tube
shot('16',cut(I.HERES),cut(I.TINY2),'world','„Here’s the trick:” – tuba zakłada żółty kask, pop',(t,lt)=>{benchset();const d=cut(I.TINY2)-cut(I.HERES);
  TB.visible=true;TB.position.set(BX0,0.35,-3);TB.scale.setScalar(1.7);const kh=kw(I.TRICK,t,0.1);TB.userData.hel.visible=kh>0.5;TB.userData.hel.position.y=(1-kh)*2;TB.userData.face.set(kh>0.5?'ok':'worry');
  late(()=>burst(V(BX0,4.6,-3),t,ws(I.TRICK)-0.1,{n:10,r:1.4,s:0.5,dur:0.6}));
  const A=KP(V(BX0-4,3.4,4.5),V(BX0,2.2,-3),42),Bk=KP(V(BX0+3,3.0,4.2),V(BX0,2.2,-3),42);mv(A,Bk,lt/d,'drift');rack(V(BX0-3,1,2),V(BX0,2.2,-3),sstep(0,0.4,lt/d));
  if(t>ws(I.TRICK)-0.1)O.stamp('THE TRICK',sstep(0,0.3,t-ws(I.TRICK)+0.1));});
shot('17',cut(I.TINY2),cut(I.PACKED),'world','„Tiny hearing-aid tubes,” – aparat słuchowy i malutka lampa obok',(t,lt)=>{benchset();const d=cut(I.PACKED)-cut(I.TINY2);
  HA.visible=true;HA.position.set(BX0-1.4,0.35,-3);HA.rotation.y=-0.4;TB.visible=true;TB.position.set(BX0+1.6,0.35,-3);TB.scale.setScalar(0.8);TB.userData.face.set('ok');
  const A=KP(V(BX0+2.5,4.6,9.5),V(BX0,0.5,-3),42),Bk=KP(V(BX0-1.5,4,9),V(BX0,0.5,-3),42);mv(A,Bk,lt/d,'push');focusOn(V(BX0,1.4,-3));
  if(t>ws(I.HEARING)-0.1)lab(V(BX0-2.2,2.7,-3),'HEARING AID',null,-1,kw(I.HEARING,t));if(t>ws(I.TINY2)+0.2)lab(V(BX0+2,2.0,-3),'TINY TUBE',null,1,kw(I.TINY2,t,-0.1));});
shot('18',cut(I.PACKED),cut(I.NOTHING),'world','„packed in wax and oil, they say.” – słoik z woskiem i olejem, lampa w środku w kasku',(t,lt)=>{benchset();const d=cut(I.NOTHING)-cut(I.PACKED);
  JAR.visible=true;JAR.position.set(BX0,0.35,-3);TB2.visible=true;TB2.parent!==JAR&&JAR.add(TB2);TB2.position.set(0,0.3,0);TB2.scale.setScalar(0.9);TB2.userData.hel.visible=true;TB2.userData.face.set('ok');
  const kwx=sstep(ws(I.WAX)-0.2,ws(I.WAX)+0.6,t),koil=sstep(ws(I.OIL)-0.2,ws(I.OIL)+0.4,t);JAR.userData.wax.scale.y=Math.max(0.05,kwx);JAR.userData.wax.position.y=0.2+1.1*Math.max(0.05,kwx);JAR.userData.oil.scale.y=Math.max(0.02,koil);JAR.userData.oil.position.y=3.3-0.45*Math.max(0.02,koil)*2+0.45;
  const A=KP(V(BX0+6,4.2,6),V(BX0,2.0,-3),42),Bk=KP(V(BX0-4,4.5,6.4),V(BX0,2.0,-3),42);mv(A,Bk,lt/d,'drift');focusOn(V(BX0,2,-3));
  if(t>ws(I.WAX)-0.1)lab(V(BX0+1.5,1.6,-1.5),'WAX',null,1,kw(I.WAX,t));if(t>ws(I.OIL)-0.1)lab(V(BX0+1.5,3.0,-1.5),'OIL',null,1,kw(I.OIL,t));});
shot('19',cut(I.NOTHING),cut(I.THE3),'world','„Nothing can wiggle, so nothing can break.” – słoik trzęsie się, lampa w środku stoi nieruchomo z miną „ok”',(t,lt)=>{benchset();const d=cut(I.THE3)-cut(I.NOTHING);
  const sh=sstep(ws(I.WIGGLE)-0.3,ws(I.WIGGLE),t)*(1-sstep(ws(I.BREAK),ws(I.BREAK)+0.4,t));JAR.visible=true;JAR.position.set(BX0+Math.sin(t*55)*0.18*sh,0.35+Math.abs(Math.sin(t*37))*0.12*sh,-3);JAR.rotation.z=Math.sin(t*41)*0.06*sh;
  TB2.visible=true;JAR.add(TB2);TB2.position.set(0,0.3,0);TB2.scale.setScalar(0.9);TB2.userData.hel.visible=true;TB2.userData.face.set(sh>0.5?'ok':'smug'===0?'n':'ok');
  late(()=>{if(sh>0.1)for(let i=0;i<6;i++){const a=t*20+i;_P.set(BX0+Math.cos(a)*2.8,0.7+((t*6+i)%1)*1.2,-3+Math.sin(a)*2.8);putQ(SPK,_P,QI,0.12,0.12,0.12,'#ffffff');}});
  const A=KP(V(BX0-5,3.6,6),V(BX0,2.2,-3),42),Bk=KP(V(BX0+4.5,3.4,6),V(BX0,2.2,-3),42);mv(A,Bk,lt/d,'drift');focusOn(V(BX0,2.2,-3));
  if(t>ws(I.BREAK)-0.1)O.stamp('0 BROKEN',sstep(0,0.3,t-ws(I.BREAK)+0.1));});
shot('20',cut(I.THE3),cut(I.FIRST),'world','„The battery stays asleep until the shot.” – bateria w czapce nocnej, Z-ki; przy „shot” błysk i otwarte oczy',(t,lt)=>{benchset();const d=cut(I.FIRST)-cut(I.THE3);
  BAT.visible=true;BAT.position.set(BX0,0.35,-3);BAT.scale.setScalar(1.3);const aw=t>ws(I.SHOT)-0.02;BAT.userData.face.set(aw?'awake':'sleep');BAT.userData.cap.visible=BAT.userData.pom.visible=!aw||t<ws(I.SHOT)+0.1;
  BAT.userData.Z.forEach((z,i)=>{const ph=frac(t*0.5+i/3);z.visible=!aw;z.position.set(0.9+ph*0.9,3.4+ph*2.2,0.2);z.scale.setScalar(0.6+ph*0.8);z.material.opacity=1-ph;z.quaternion.copy(cam.quaternion);});
  FLASHM.visible=t>ws(I.SHOT)&&t<ws(I.SHOT)+0.18;FLASHM.position.set(BX0,2.6,-1);FLASHM.scale.setScalar(5*(t-ws(I.SHOT))/0.18+0.5);FLASHM.material.opacity=0.8*(1-(t-ws(I.SHOT))/0.18);
  late(()=>sparksAt(V(BX0,2.6,-1),t,ws(I.SHOT),{n:12,r:2.4}));
  const A=KP(V(BX0+4,3.6,6),V(BX0,2.2,-3),42),Bk=KP(V(BX0+2,3.2,5),V(BX0,2.4,-3),42);mv(A,Bk,lt/d,'push');focusOn(V(BX0,2.2,-3));
  if(t>ws(I.BATTERY)-0.1)lab(V(BX0+1.2,2.0,-3),'BATTERY',null,1,kw(I.BATTERY,t));});

// ---------------------------------------------------------------- price, banned over land, the dud, V-1
shot('21',cut(I.FIRST),cut(I.LATER),'world','„First price: seven hundred thirty-two dollars.” – metka cenowa $732 kołysze się na pocisku',(t,lt)=>{benchset();const d=cut(I.LATER)-cut(I.FIRST);
  SHB.visible=true;SHB.userData.ring.visible=true;SHB.position.set(BX0,1.4,-3);SHB.rotation.set(0,-PI/2,0);SHB.rotation.order='YXZ';SHB.scale.setScalar(1.2);
  TAG.visible=true;TAG.position.set(BX0+0.8,2.6,-0.4);TAG.rotation.set(0,0,Math.sin(t*3)*0.12);TAG.userData.a.visible=true;TAG.userData.b.visible=false;TAG.scale.setScalar(1.0);
  const A=KP(V(BX0-0.5,3.8,6.5),V(BX0+0.6,2.2,-3),40),Bk=KP(V(BX0+2.5,3.6,6.8),V(BX0+0.6,2.4,-3),40);whipIn(lt,d,KP(V(BX0-12,6,4),V(BX0,2.2,-3),40),A,Bk,'push');focusOn(V(BX0+0.8,2.6,-0.4));});
shot('22',cut(I.LATER),cut(I.ALLIES),'world','„Later: eighteen.” – metka przewraca się na $18, czerwony stempel -97% jak w wyprzedaży',(t,lt)=>{benchset();const d=cut(I.ALLIES)-cut(I.LATER);
  SHB.visible=true;SHB.userData.ring.visible=true;SHB.position.set(BX0,1.4,-3);SHB.rotation.order='YXZ';SHB.rotation.set(0,-PI/2,0);SHB.scale.setScalar(1.2);
  TAG.visible=true;TAG.position.set(BX0+0.8,2.6,-0.4);const fl=sstep(ws(I.EIGHTEEN)-0.25,ws(I.EIGHTEEN),t);TAG.rotation.set(0,0,Math.sin(t*3)*0.12);TAG.rotation.y=fl*PI*2;TAG.userData.a.visible=fl<0.25;TAG.userData.b.visible=fl>=0.25;
  late(()=>burst(V(BX0+0.8,2.8,-0.2),t,ws(I.EIGHTEEN),{n:10,r:1.8,s:0.4,dur:0.6,c:'#9fe0a0'}));
  const A=KP(V(BX0+2,3.5,4.5),V(BX0+0.8,2.6,-0.4),38),Bk=KP(V(BX0+3.2,3.2,3.6),V(BX0+0.8,2.6,-0.4),38);mv(A,Bk,lt/d,'drift');focusOn(V(BX0+0.8,2.6,-0.4));
  if(t>ws(I.EIGHTEEN)){O.stamp('-97%',sstep(0,0.25,t-ws(I.EIGHTEEN)));}});
shot('23',cut(I.ALLIES),cut(I.A),'world','„Allies banned it over land.” – znak „OVER LAND” dostaje przekreślone czerwone kółko',(t,lt)=>{landset();const d=cut(I.A)-cut(I.ALLIES);
  SIGN_L.visible=true;SIGN_L.position.set(LX,0,2);SIGN_L.rotation.y=-0.25;const k=kw(I.BANNED,t,0.15);NOX.visible=k>0.05;NOX.scale.setScalar(0.2+0.8*k);
  CAN2.visible=true;CAN2.position.set(LX-9,0,-6);CAN2.rotation.y=0.9;CAN2.userData.BAR.rotation.x=0.45;
  const A=KP(V(LX+8,3.6,12),V(LX,3.4,2),44),Bk=KP(V(LX+4,3.4,10),V(LX,3.4,2),44);whipIn(lt,d,KP(V(LX+20,8,16),V(LX,3,2),44),A,Bk,'pull');focusOn(V(LX,3.4,2));});
shot('24',cut(I.A),cut(I.THEN),'world','„A dud could be copied.” – niewypał leży w trawie, szpieg z aparatem robi błysk (bez ofiar, bez ognia)',(t,lt)=>{landset();const d=cut(I.THEN)-cut(I.A);
  DUD.visible=true;DUD.position.set(LX,0.6,0);DUD.rotation.order='YXZ';DUD.rotation.set(0.12,0.9,0);DUD.scale.setScalar(1.3);
  const wk=clamp(lt/0.8,0,1);const sp=V(lerp(LX+9,LX+4.2,wk),0,lerp(6,3.6,wk));pose(PP.spy,{pos:sp,yaw:yawTo(sp,V(LX+8,2,12)),walk:wk<1?t*9:null,face:'sly',arms:'carry',t});
  PHOTO.visible=true;PHOTO.position.set(sp.x-0.2,1.9,sp.z+0.5);PHOTO.rotation.y=yawTo(sp,DUD.position)+PI;
  const fl=ws(I.COPIED)-0.05;FLASHM.visible=t>fl&&t<fl+0.15;FLASHM.position.copy(PHOTO.position).add(V(-0.2,0.2,-0.6));FLASHM.scale.setScalar(2.6*(t-fl)/0.15+0.2);FLASHM.material.opacity=0.85*(1-(t-fl)/0.15);
  const A=KP(V(LX+7,2.6,9.5),V(LX+1.5,1.2,2),42),Bk=KP(V(LX+5,2.2,7.5),V(LX+1.5,1.2,2),42);mv(A,Bk,lt/d,'push');focusOn(V(LX+1.5,1.0,2));
  if(t>ws(I.DUD)-0.1)lab(DUD.position.clone().add(V(0,1.2,0)),'DUD',null,-1,kw(I.DUD,t));if(t>ws(I.COPIED)-0.1)O.stamp('COPIED?',sstep(0,0.25,t-ws(I.COPIED)+0.1));});
shot('25',cut(I.THEN),cut(I.ON),'world','„Then the V-1s came.” – mała dron-sylwetka nad morzem, etykieta V-1',(t,lt)=>{coastset();const d=cut(I.ON)-cut(I.THEN);
  DRN.visible=true;DRN.rotation.order='YXZ';DRN.rotation.set(0,-PI/2,0);DRN.position.set(CX-9.5+lt*8,8,-8);DRN.scale.setScalar(1.0);
  const A=KP(V(CX-9,5,18),V(CX-9,8,-8),44),Bk=KP(V(CX-3,5.5,18),V(CX-4,8,-8),44);mv(A,Bk,lt/d,'whip');focusOn(DRN.position);
  if(t>ws(I.V1)-0.1)lab(DRN.position.clone().add(V(0,1.6,0)),'V-1',null,1,kw(I.V1,t));});
shot('26',cut(I.ON),cut(I.SEVENTEEN),'world','„On the English coast, shot down went from…” – armaty na wybrzeżu, puf w niebie, dron znika w obłoku',(t,lt)=>{coastset();const d=cut(I.SEVENTEEN)-cut(I.ON);
  CAN.visible=true;CAN.position.set(CX-4,0,3);CAN.rotation.y=0.4;CAN.userData.BAR.rotation.x=0.5;CAN2.visible=true;CAN2.position.set(CX+5,0,5);CAN2.rotation.y=-0.3;CAN2.userData.BAR.rotation.x=0.45;
  const tp=ws(I.SHOT2)+0.1;DRN.visible=t<tp;DRN.rotation.order='YXZ';DRN.rotation.set(0,-PI/2,0);DRN.position.set(CX-14+(t-cut(I.ON))*7,11,-10);DRN.scale.setScalar(0.7);
  late(()=>burst(V(CX-14+(tp-cut(I.ON))*7,11,-10),t,tp,{n:14,r:3.0,s:1.0,dur:0.8}));late(()=>{[CAN,CAN2].forEach((c,i)=>{const q=frac(t*1.2+i*0.5);if(q<0.2)burst(V(c.position.x,2.4,c.position.z-3),q+1,1,{n:6,r:1.6,s:0.7,dur:0.5,c:'#e8e2d4'});});});
  const A=KP(V(CX+8,4.5,20),V(CX,3.6,2),48),Bk=KP(V(CX+5,4.5,19),V(CX-2,5,-2),48);mv(A,Bk,lt/d,'pull');focusOn(V(CX,4,4));});
shot('27',cut(I.SEVENTEEN),cut(I.A2),'world','licznik 17% → 74%: armaty strzelają coraz skuteczniej, dron znika w pufie',(t,lt)=>{coastset();const d=cut(I.A2)-cut(I.SEVENTEEN);
  CAN.visible=true;CAN.position.set(CX-4,0,3);CAN.rotation.y=0.4;CAN.userData.BAR.rotation.x=0.5;CAN2.visible=true;CAN2.position.set(CX+5,0,5);CAN2.rotation.y=-0.3;CAN2.userData.BAR.rotation.x=0.45;
  late(()=>{for(let k=0;k<4;k++){const tp=cut(I.SEVENTEEN)+0.2+k*0.9;burst(V(CX-10+k*5,10+(k%2)*2,-8),t,tp,{n:10,r:2.4,s:0.8,dur:0.7});}});
  const A=KP(V(CX-8,4.5,20),V(CX,3.2,-2),50),Bk=KP(V(CX+9,5,20),V(CX,3.8,-2),50);mv(A,Bk,lt/d,'drift');focusOn(V(CX,4.5,-2));
  const k=sstep(ws(I.SEVENTEEN),ws(I.SEVENTYFOUR)+0.2,t);O.cnt([['BEFORE',n('17%')],['AFTER',k>0.5?n('74%'):n('17%')]]);});
// ---------------------------------------------------------------- punch-line: a hearing aid with a cannon
shot('28',cut(I.A2),cut(I.TWENTY2),'world','„A hearing aid. With a cannon.” – aparat słuchowy z lufą robi „pfft” (cisza komediowa)',(t,lt)=>{benchset();const d=cut(I.TWENTY2)-cut(I.A2);
  HA.visible=true;HA.position.set(BX0,0.35,-3);HA.rotation.y=-0.5;HA.scale.setScalar(1.8);const tf=ws(I.CANNON2)+0.05;HA.userData.bar.position.x=0.6+Math.max(0,1-(t-tf)*6)*(t>tf?-0.3:0);
  const mzp=HA.localToWorld(V(-1.5,1.5,0));late(()=>burst(mzp,t,tf,{n:8,r:1.2,s:0.5,dur:0.6}));
  const A=KP(V(BX0+5,4.5,9),V(BX0,2.4,-3),42),Bk=KP(V(BX0-3,4,8.5),V(BX0,2.4,-3),42);mv(A,Bk,lt/d,'drift');focusOn(V(BX0,2.4,-3));
  if(t>ws(I.AID)-0.1)lab(HA.localToWorld(V(1.4,1.4,0)),'HEARING AID',null,1,kw(I.AID,t));if(t>ws(I.CANNON2)-0.1)lab(mzp.clone().add(V(0,0.8,0)),'CANNON',null,-1,kw(I.CANNON2,t));});
shot('29',cut(I.TWENTY2),cut(I.AND2),'world','„Twenty thousand g, and it still knew when.” – pocisk z pierścieniem, fale, cichy puf; licznik 20 000 G',(t,lt)=>{skyset();const d=cut(I.AND2)-cut(I.TWENTY2);
  skyPlane(t,PLN,9,10.5,2,-1);PLN.scale.setScalar(0.75);const pp=PLN.position.clone();const sp=V(pp.x-8.5,10.3,0.4);aim(SH,sp,sp.clone().add(V(1,0,0)));SH.visible=t<ws(I.KNEW)+0.03;SH.userData.ring.visible=true;SH.userData.S.rotation.z=t*7;
  waves(t,sp.clone().add(V(2.1,0,0)),pp.clone().add(V(-3,0,0.5)),{n:5,rate:1.5,sc:0.9});late(()=>burst(V(pp.x-5.3,10.5,0.6),t,ws(I.KNEW),{n:14,r:2.6,s:0.8,dur:0.7}));
  chase(sp,pp,lt,d);
  O.cnt([['G-FORCE',n('20,000')]]);});
shot('30',cut(I.AND2),DUR+1,'world','„And that’s why…” – pętla: pocisk znów leci w stronę celu jak w klatce 1, kamera wraca do pierwszego kadru',(t,lt)=>{skyset();const d=DUR-cut(I.AND2);
  skyPlane(lt,TG,3.5,10.2,1.6);TG.scale.setScalar(0.85);SH.visible=true;SH.userData.ring.visible=false;const u=clamp(lt/d,0,1);const p=V(lerp(-7,-4.5,u),10.2,0);aim(SH,p,p.clone().add(V(1,0,0)));SH.userData.S.rotation.z=t*9;TG.userData.setFace('n');
  const A=KP(V(1.4,10.4,24),V(0.2,8.4,0),50),Bk=KP(V(1,10.2,23),V(0.2,8.4,0),50);mv(A,Bk,lt/d,'drift');focusOn(V(0,10.2,0));});

// ---------------------------------------------------------------- karaoke
const CH=[];{let cur=[];W.forEach((w,i)=>{cur.push(i);const p=/[.,:?…—!]$/.test(w[0]);if(p||cur.length===3){CH.push(cur);cur=[];}});if(cur.length)CH.push(cur);}
const HOOK_END=2.1;
const SKIP=new Set();
const skipWord=i=>i<7||SKIP.has(i);
window.POSTRESET=()=>{};
function resetAll(){SH.userData.S.visible=true;SH.scale.setScalar(1);POST.length=0;scene.fog=null;document.getElementById('fade').style.opacity=0;poolsBegin();poolsBegin2();poolsBegin3();park();
  TG.userData.setFace('n');TB.parent!==scene&&scene.add(TB);TB.rotation.set(0,0,0);TB.scale.setScalar(1);TB.userData.hel.visible=false;TB2.rotation.set(0,0,0);TB2.userData.hel.visible=false;TB2.visible=false;
  JAR.position.set(0,-80,0);JAR.rotation.set(0,0,0);EGG.position.set(0,0,0);EGG.rotation.set(0,0,0);TAG.rotation.set(0,0,0);BAT.userData.cap.visible=true;BAT.userData.pom.visible=true;BAT.userData.Z.forEach(z=>z.visible=false);
  SH.position.set(0,-80,0);PLN.position.set(0,-80,0);TG.position.set(0,-80,0);HA.userData.bar.position.x=0.6;HA.rotation.set(0,0,0);CAN.rotation.set(0,0,0);CAN.position.y=0;CAN2.rotation.set(0,0,0);CAN2.position.y=0;
  ALLCH.forEach(c=>{c.reset();c.root.visible=true;});}

// ---------------------------------------------------------------- events for procedural SFX + samples
const DURX=DUR;
window.EV=(()=>{const E=[];const add=(t,type,gain,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),type,gain},ex||{}));};
  S.forEach((s,i)=>{if(i===0)return;const pm=S[i-1].mode;if(s.mode==='bp'&&pm!=='bp'){add(s.s,'paper',0.4);add(s.s+0.05,'pen',0.35,{d:0.45});add(s.s+0.25,'ruler',0.3,{d:0.4});}
    else if(s.mode==='world'&&pm==='bp')add(s.s-0.05,'whoosh',0.4,{d:0.3});else if(s.mode==='bp')add(s.s,'pen',0.3,{d:0.3});});
  [cut(I.THE),cut(I.OLD),cut(I.IT),cut(I.CLOSE),cut(I.ONE),cut(I.AND),cut(I.PLUS),cut(I.FIRST),cut(I.ALLIES),cut(I.THEN),cut(I.A2),cut(I.AND2)].forEach(t=>add(t+0.18,'whoosh',0.45,{d:0.45}));
  [ws(I.NO2),ws(I.TRICK),ws(I.BREAK),ws(I.EIGHTEEN),ws(I.COPIED)].forEach(t=>add(t,'stamp',0.6));
  [ws(I.HEIGHT),ws(I.TINY),ws(I.RADIO),ws(I.ANTENNA),ws(I.WAVES),ws(I.GLASS),ws(I.ALMOST),ws(I.WAX),ws(I.OIL),ws(I.BATTERY),ws(I.PRICE),ws(I.DUD),ws(I.V1),ws(I.AID)].forEach(t=>add(t,'pop',0.35));
  for(let i=0;i<8;i++)add(ws(I.SPIN)+i*0.18,'tick',0.3);
  add(ws(I.CLOSE),'ding',0.4);
  return E.sort((a,b)=>a.t-b.t);})();
window.SFX=(()=>{const E=[];const a=(t,f,stem,db,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),f,stem,db:db||0},ex||{}));};
  a(0.62,'click','com',-6);a(0.66,'ding','com',-8);a(1.05,'ow','com',-14,{len:0.4});         // gag: lamp click, ding, oops
  a(1.5+0.95,'pop','com',-6);a(1.5+0.97,'slide_whoosh','com',-30);                                  // reality: quiet pop
  a(ws(I.FAST)-0.45,'slide_whoosh','act',-8);
  a(ws(I.TIMERS)-0.15,'tick','com',-8);a(ws(I.HOPE)-0.05,'ding','com',-4);a(ws(I.HOPE)+0.4,'huh','com',-10);
  a(ws(I.NOT)-0.05,'sign_flip','com',-8);a(ws(I.NOT)+0.1,'stamp','com',-8);
  a(ws(I.BOOM),'pop','com',-4);a(ws(I.BOOM)+0.02,'pfft','com',-8);
  a(ws(I.TIMER)-0.05,'boing','com',-8);a(ws(I.TIMER)+0.5,'ding','com',-14);
  a(ws(I.GLASS)+0.1,'squeak','com',-8);
  a(ws(I.LAUNCH)+0.05,'cannon','act',-4);a(ws(I.LAUNCH)+0.4,'wave','act',-12,{len:1.0});
  a(ws(I.ALMOST),'drill','act',-10,{len:2.0});
  a(ws(I.TRICK)-0.1,'pop','com',-4);a(ws(I.TRICK)+0.1,'yay_small','com',-10,{len:0.6});
  a(ws(I.WAX),'pour','com',-8,{len:0.9});a(ws(I.OIL),'drip','com',-8);
  a(ws(I.WIGGLE)-0.3,'wood_rattle','act',-8,{len:1.4});a(ws(I.BREAK)+0.1,'ding','com',-8);
  a(ws(I.ASLEEP),'yawn','com',-10,{len:1.2});a(ws(I.SHOT),'cannon','act',-6);a(ws(I.SHOT)+0.1,'gasp','com',-6);
  a(ws(I.PRICE),'sign_flip','com',-8);a(ws(I.EIGHTEEN)-0.2,'slide_whoosh','com',-30);a(ws(I.EIGHTEEN),'coins','com',-8);a(ws(I.EIGHTEEN),'ding','com',-6);
  a(ws(I.BANNED)+0.05,'strike','com',-6);a(ws(I.COPIED)-0.05,'click','com',-4);a(ws(I.COPIED),'scan','com',-8);
  a(ws(I.V1),'brrr','act',-8,{len:1.2});a(ws(I.SHOT2)+0.1,'pop','act',-4);
  [0.2,1.1,2.0,2.9].forEach((o,k)=>{a(cut(I.SEVENTEEN)+o,'pop','act',-6-k);a(cut(I.SEVENTEEN)+o-0.15,'cannon','act',-12);});
  a(ws(I.CANNON2)+0.05,'pfft','com',-4);a(ws(I.CANNON2)+0.07,'pop','com',-6);
  a(PZ[0]+0.02,'crickets','com',-4,{len:0.4});
  a(ws(I.KNEW)-0.02,'pop','com',-4);a(ws(I.KNEW)+0.5,'ding','com',-8);
  return E;})();
window.SEGS=S.map(s=>({id:s.id,s:+s.s.toFixed(3),e:+s.e.toFixed(3),mode:s.mode}));
window.PAUSE=window.PAUSE0;
window.STORY={};window.NOTOK=null;
// objects whose visibility is managed per shot must not be re-shown by setMode
{const OWN=new Set([SH,SH2,SHB,PLN,TG,DRN,CAN,CAN2,TB,TB2,JAR,HA,BAT,TAG,SIGN_H,SIGN_L,DUD,PHOTO,FLASHM,...RINGS]);for(let i=WORLDONLY.length-1;i>=0;i--)if(OWN.has(WORLDONLY[i]))WORLDONLY.splice(i,1);}
