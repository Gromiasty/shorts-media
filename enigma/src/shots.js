// ---------------------------------------------------------------- words (indices into WORDS)
const I={PRESS:5,KEY:7,LETTER:8,LIGHTS:10,PRESS2:12,AGAIN:14,DIFF:16,HERES:18,ELEC:21,MAZE:24,TEN:25,CABLES:26,SWAP:27,THREE:29,ROTORS:30,SCRAMBLE:31,AMIR:33,MIRROR:34,BOUNCES:35,BACK:38,
  AND:39,TURNS:43,ROTOR:45,SAME:46,NEW:48,EVERY:50,TIME:51,N159:52,QUINT:53,SETTINGS:54,NEWONES:55,DAY:58,AMIL:59,MILLION:60,SECOND:63,FIVE:64,YEARS:66,SO:67,BRITAIN:68,STOPPED:69,
  THEY:73,GUESSED:74,WORDS:76,EVERY2:77,MORNING:78,SAME2:79,MESSAGE:80,WEATHER:82,REPORT:83,BUT:84,WHERE:85,WEATHERQ:87,GIBB:91,THE:92,MIRROR2:93,FLAW:96,A2:97,NEVER:99,BECOMES:100,ITSELF:101,
  SLIDE:102,WORD:104,ALONG:105,ANY:106,TOP:109,ITSELF2:111,WRONG:112,SPOT:113,TURING:114,MACHINE:115,TESTED:116,GUESS:121,IMPOSSIBLE:122,DROPPED:124,FAST:126,POLAND:127,CRACKED:128,FIRST:130,
  BRITAIN2:131,SCALED:132,UP:134,THEYSAY:135,SHORTENED:138,WAR:140,YEARS2:142,PERFECT:143,MACHINE2:144,PRED:145,HUMANS:146,AND2:147};
for(const k in SHUT){const f=SHUT[k];SHUT[k]=x=>0.5*f(x);}   // blur halved (as in #10–#14)
const S=[];function shot(id,s,e,mode,name,f,ok){S.push({id,s,e,mode,name,f,ok});}
const PZ=window.PAUSE0;
const HOOKTXT='<b>159 QUINTILLION</b><br>SETTINGS. HOW?';
const kw=(i,t,d)=>sstep(ws(i)-(d||0.1),ws(i)+0.1,t);
const Q=(x,y)=>[x*U,y*OH/100];
const late=f=>POST.push(f);
const lab=(v,t,sub,side,a)=>O.label(v,t,sub,side,a);
const ES=EN.userData;
const KPF=(p,tg,fov,f)=>KP(tg.clone().add(p.clone().sub(tg).multiplyScalar(f||1.4)),tg,fov);
// ---------------------------------------------------------------- set dressers
function radioWorld(t,o){o=o||{};rig(o.morning?'m':'s',0,-2,26);EN.visible=true;CUPS.visible=true;CUPS.rotation.y=t*(o.morning?5:3);
  pose(PP.radio,{pos:RD.RAD.clone().add(V(0.4,0,0.9)),yaw:yawTo(RD.RAD.clone().add(V(0.4,0,0.9)),cam.position),face:'n',arms:'hold',sit:true,armR:[-1.2,0,0.2+0.15*Math.sin(t*7)]});PP.radio.sitting=true;
  late(()=>birds(t,0,-8,16));}
const OPP=RD.OP.clone();
function mixYaw(p,tg,k){const a=yawTo(p,tg),b=yawTo(p,cam.position);let d=b-a;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return a+d*k;}
function opYaw(){const m=V(0,0,0),c=cam.position.clone();const a=yawTo(OPP,m),b=yawTo(OPP,c);let d=b-a;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return a+d*0.6;}
function opType(t,o){o=o||{};const p=o.press||0;pose(PP.op,{pos:OPP,yaw:o.yaw!=null?o.yaw:opYaw(),face:o.face||'n',sit:true,look:o.look||0,armR:[-1.25-0.25*p,0,0.15],armL:[-1.1,0,-0.1],nod:o.nod||0});PP.op.sitting=true;}
// one key press: key goes down for 0.18 s after t0, the lamp stays lit until the key comes up
function press(t,t0,key,lamp){const e=t-t0;if(e<0||e>0.45)return 0;ES.press(key);ES.lamp(lamp,true);return 1-sstep(0.1,0.4,e);}
function hutWorld(t){rig('i',HX,-1,22);EN2.visible=true;EN2.position.set(HX-0.2,TBH,-0.1);EN2.rotation.y=0;CHALK.visible=true;STRIP.visible=true;
  pose(PP.tea,{pos:HT.TEA,yaw:yawTo(HT.TEA,cam.position),face:'n',arms:'hold'});PP.mug.visible=true;}
function hallWorld(t){rig('h',KX,-4,30);BOMBES.forEach(b=>{b.visible=true;b.userData.DR.forEach((d,i)=>d.rotation.z=t*(6+(i%5)*2.3)*(i%2?1:-1)+i);});}

// ---------------------------------------------------------------- 1: frame 1 — the hook gag: one key press, a fountain of letters, disco lamps
const GSRC=()=>EN.localToWorld(V(0,0.75,0.1));
function gagState(t,g){radioWorld(t);const u=g+0.35;opType(t,{face:u>0.15?'shock':'n',press:u>0&&u<0.4?1:0});
  if(u>0){ES.press('E');const ABCL=Object.keys(ES.LAMPS);ABCL.forEach((ch,i)=>{if(Math.floor(u*14+i*0.37)%3===0)ES.lamp(ch,true);});}
  late(()=>{confetti(t,GSRC(),u);if(u>0)for(let i=0;i<24;i++){const a=i/24*PI*2+u*3;const r=2.6+Math.sin(u*9+i)*0.3;const p=V(Math.cos(a)*r,3.2+0.4*Math.sin(i*1.7+u*6),Math.sin(a)*r);putQ(SPK,p,QI,0.22,0.22,0.22,DISCO[(i+Math.floor(u*8))%5]);}});}
shot('1',0,1.5,'world','Klatka 1 (hook-gag): jeden klawisz, fontanna liter jak konfetti, lampki jak dyskoteka',(t,lt)=>{gagState(t,lt);
  const A=KPF(V(4.4,2.5,3.8),V(0.2,2.3,0),50),B=KPF(V(4.0,2.45,3.4),V(0.2,2.4,0),50);mv(A,B,lt/1.1,'drift');
  if(lt>1.1){const C=KPF(V(4.0,2.45,3.4),V(-6,2.6,6),50);mv(B,C,(lt-1.1)/0.8,'whip');}focusOn(V(0.4,2,0.2));O.hook(HOOKTXT);});
// ---------------------------------------------------------------- 2: reality — the same machine, calm: one key, one lamp, ding
shot('2',1.5,cut(I.PRESS),'world','Rzeczywistość: ta sama maszyna w spokoju — jeden klawisz, jedna lampka, „ding”',(t,lt)=>{radioWorld(t);const d=cut(I.PRESS)-1.5;
  const p=press(t,1.78,'E','Q');opType(t,{press:p,face:'n',look:-0.2});
  const W0=KPF(V(-3.6,3.4,4.4),V(-6,2.6,6),48),A=KPF(V(3.4,3.2,2.4),V(0.2,1.9,0),40),B=KPF(V(3.0,3.0,2.1),V(0.2,1.9,0),40);
  if(lt<0.4)mv(W0,A,0.5+lt/0.4*0.5,'whip');else mv(A,B,(lt-0.4)/(d-0.4),'drift');focusOn(V(0.3,1.8,0));if(t<2.05)O.hook(HOOKTXT);});
// ---------------------------------------------------------------- 3: press a key, letter one lights up (macro over the keyboard)
const T_K1=ws(I.KEY)-0.05,T_K2=ws(I.AGAIN)-0.05;
shot('3',cut(I.PRESS),cut(I.PRESS2),'world','„Press a key. Letter one lights up.” – zbliżenie: A w dół, zapala się G',(t,lt)=>{radioWorld(t);const d=cut(I.PRESS2)-cut(I.PRESS);
  const p=press(t,T_K1,'A','G');opType(t,{press:p});
  const k=ES.keyPos('A'),l=ES.lampPos('G');const c=k.clone().lerp(l,0.5);const A=KP(c.clone().add(V(1.7,1.5,1.1)),c,40),B=KP(c.clone().add(V(1.45,1.3,0.95)),c,40);mv(A,B,lt/d,'push');focusOn(c);
  if(t>ws(I.KEY)-0.1)lab(k,'KEY',n('A'),1,kw(I.KEY,t));
  if(t>ws(I.LIGHTS)-0.1)lab(l,'LAMP',n('G'),-1,kw(I.LIGHTS,t));},['BACK']);   // macro: the operator's head is out of frame / only his shoulder is visible
// ---------------------------------------------------------------- 4: press it again — a different letter (orbit, operator shocked)
shot('4',cut(I.PRESS2),cut(I.HERES),'world','„Press it again. A different letter.” – znowu A, tym razem T; orbita, operator „shock”',(t,lt)=>{radioWorld(t);const d=cut(I.HERES)-cut(I.PRESS2);
  const p=press(t,T_K2,'A','T');if(t>T_K2+0.45)ES.lamp('T',true);orbit(V(0.5,2.0,0.2),6.6,0.95,0.55,1.4,lt/d,44,V(0,0.1,0));opType(t,{press:p,face:t>ws(I.DIFF)-0.1?'shock':'n'});
  focusOn(V(0.8,2.2,0.3));if(t>ws(I.DIFF)-0.1)lab(ES.lampPos('T'),'LAMP',n('T'),-1,kw(I.DIFF,t));});

// ---------------------------------------------------------------- BLUEPRINTS (2D sheet). FIG.1 the maze: plugs → rotor 3 → rotor 2 → rotor 1 → mirror → back
const BPC=()=>{camSet(V(BX,6,30),V(BX,6,0),40);};
const BAR=[{x:15,n:'PLUGS'},{x:32,n:'ROTOR 3'},{x:47,n:'ROTOR 2'},{x:62,n:'ROTOR 1'},{x:78,n:'MIRROR'}];
const Y0=15,Y1=44;const ry=r=>Y0+(Y1-Y0)*(r+0.5)/26;
// path rows: in at A(0) → plugs swap to J(9) → 17 → 4 → 21 → mirror → 11 → 2 → 19 → plugs → G(6)
const FWD=[0,9,17,4,21],RET=[11,2,19,6,6];
function sheetBars(k,hi){BAR.forEach((b,i)=>{const a=Q(b.x-3,Y0-1.4),c=Q(b.x+3,Y1+1.4);const on=hi==null||hi.includes(i);
    svgEl('rect',{x:a[0],y:a[1],width:c[0]-a[0],height:c[1]-a[1],fill:on?'#1a477e':'#173d6c',stroke:'#fff','stroke-width':(on?0.5:0.3)*U,opacity:k*(on?1:0.55)});
    for(let r=0;r<26;r++){const p=Q(b.x,ry(r));svgEl('circle',{cx:p[0]-3*U,cy:p[1],r:0.35*U,fill:'#fff',opacity:0.6*k});svgEl('circle',{cx:p[0]+3*U,cy:p[1],r:0.35*U,fill:'#fff',opacity:0.6*k});}
    const l=O.dim(b.n,Q(b.x,Y1+3.6)[0],Q(b.x,Y1+3.6)[1]);l.style.fontFamily='var(--f-pix)';l.style.fontSize='2.9cqw';l.style.opacity=k*(on?1:0.6);});
  // construction lines: rails run past both ends
  [Y0-1.4,Y1+1.4].forEach(y=>{const a=Q(9,y),b=Q(84,y);svgEl('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#fff','stroke-width':0.2*U,opacity:0.3*k});});
  // key and lamp under the plugboard
  const kp=Q(9,53),lp=Q(23,53);svgEl('rect',{x:kp[0]-3*U,y:kp[1]-3*U,width:6*U,height:6*U,rx:1.4*U,fill:'#1a477e',stroke:'#fff','stroke-width':0.5*U,opacity:k});
  svgEl('circle',{cx:lp[0],cy:lp[1],r:3.2*U,fill:'#1a477e',stroke:'#fff','stroke-width':0.5*U,opacity:k});
  const a1=O.dim('A',kp[0],kp[1]);a1.style.opacity=k;const g1=O.dim('G',lp[0],lp[1]);g1.style.opacity=k;
  }
// polyline of the whole path (forward then back), in sheet %
function pathPts(){const P0=[];P0.push([9,68]);P0.push([9,ry(FWD[0])]);P0.push([BAR[0].x-3,ry(FWD[0])]);
  for(let i=0;i<5;i++){const b=BAR[i];P0.push([b.x-3,ry(i===0?FWD[0]:FWD[i-1]*0+FWD[i-1])]);}
  return P0;}
function route(){// explicit list of [x,y%] points: in from the key, cross each bar (the wire inside a bar jumps rows), bounce at the mirror, come back
  const pts=[[9,50],[9,ry(0)],[BAR[0].x-3,ry(0)]];let r=0;
  for(let i=0;i<4;i++){const b=BAR[i];const r2=FWD[i+1];pts.push([b.x-3,ry(r)]);pts.push([b.x+3,ry(r2)]);r=r2;const nx=BAR[i+1].x-3;pts.push([nx,ry(r)]);}
  const mid=pts.length;pts.push([BAR[4].x+1.5,ry(r)]);pts.push([BAR[4].x+1.5,ry(RET[0])]);pts.push([BAR[4].x-3,ry(RET[0])]);r=RET[0];
  for(let i=3;i>=0;i--){const b=BAR[i];const nx=b.x+3;pts.push([nx,ry(r)]);const r2=RET[4-i];pts.push([b.x-3,ry(r2)]);r=r2;}
  pts.push([23,ry(r)]);pts.push([23,50]);return {pts,mid};}
const RT=route();
function drawRoute(k0,k1,col,w){// draw path between fractions k0..k1 of its length
  const P0=RT.pts.map(p=>Q(p[0],p[1]));const L=[0];for(let i=1;i<P0.length;i++)L.push(L[i-1]+Math.hypot(P0[i][0]-P0[i-1][0],P0[i][1]-P0[i-1][1]));const T0=L[L.length-1];
  const a=k0*T0,b=k1*T0;const out=[];for(let i=0;i<P0.length;i++){if(L[i]>=a&&L[i]<=b)out.push(P0[i]);}
  const at=s=>{for(let i=1;i<P0.length;i++)if(L[i]>=s){const u=(s-L[i-1])/Math.max(1e-6,L[i]-L[i-1]);return [lerp(P0[i-1][0],P0[i][0],u),lerp(P0[i-1][1],P0[i][1],u)];}return P0[P0.length-1];};
  const pts=[at(a),...out,at(b)];svgEl('polyline',{points:pts.map(p=>p.join(',')).join(' '),fill:'none',stroke:col,'stroke-width':(w||0.8)*U,'stroke-linejoin':'round','stroke-linecap':'round'});return at(b);}
const KM=(()=>{const P0=RT.pts.map(p=>Q(p[0],p[1]));let L=0,Lm=0;for(let i=1;i<P0.length;i++){const d=Math.hypot(P0[i][0]-P0[i-1][0],P0[i][1]-P0[i-1][1]);L+=d;if(i<=RT.mid)Lm+=d;}return ()=>Lm/L;})();
function spark(p,t){for(let i=0;i<6;i++){const a=i/6*PI*2+t*8;svgEl('line',{x1:p[0],y1:p[1],x2:p[0]+Math.cos(a)*2.2*U,y2:p[1]+Math.sin(a)*2.2*U,stroke:'#ffd060','stroke-width':0.4*U});}}
function lampGlow(k){if(k<=0)return;const lp=Q(23,53);svgEl('circle',{cx:lp[0],cy:lp[1],r:5.2*U,fill:'#ffd451',opacity:0.35*k});svgEl('circle',{cx:lp[0],cy:lp[1],r:3.2*U,fill:'#ffd451',opacity:0.9*k});const g=O.dim('G',lp[0],lp[1]);g.style.color='#3a2a08';g.style.opacity=k;}
function note(txt,x,y,k){const d=O.dim(txt,Q(x,y)[0],Q(x,y)[1]);d.style.fontFamily='var(--f-pix)';d.style.fontSize='3.6cqw';d.style.opacity=k;return d;}
shot('5',cut(I.HERES),cut(I.TEN),'bp','FIG. 1: labirynt — prąd z klawisza A przez całą drogę do lampki; stempel MAZE',(t,lt)=>{BPC();O.fig('1','THE MAZE');
  const kd=sstep(0,0.55,lt);sheetBars(kd);const kp=sstep(ws(I.ELEC)-0.1,ws(I.MAZE)+0.4,t);if(kp>0){const e=drawRoute(0,kp,'#ffffff',0.7);spark(e,t);}
  note('ELECTRICITY',70,10,sstep(ws(I.ELEC)-0.1,ws(I.ELEC)+0.3,t));
  if(t>ws(I.MAZE)+0.35)O.stamp('MAZE',sstep(ws(I.MAZE)+0.35,ws(I.MAZE)+0.5,t));});
shot('6',cut(I.TEN),cut(I.THREE),'bp','FIG. 1: łącznica — 10 kabli zamienia litery w parach (A ↔ J)',(t,lt)=>{BPC();O.fig('1','THE MAZE');sheetBars(1,[0]);
  const k=sstep(ws(I.CABLES)-0.1,ws(I.SWAP)+0.3,t);const b=BAR[0];
  [[0,9],[3,14],[6,19],[11,22],[1,24]].forEach(([r0,r1],i)=>{const a=Q(b.x-3,ry(r0)),c=Q(b.x+3,ry(r1)),a2=Q(b.x-3,ry(r1)),c2=Q(b.x+3,ry(r0));const kk=clamp(k*5-i,0,1);if(kk<=0)return;
    svgEl('line',{x1:a[0],y1:a[1],x2:lerp(a[0],c[0],kk),y2:lerp(a[1],c[1],kk),stroke:i?'#fff':'#ff4a3a','stroke-width':(i?0.4:0.7)*U});svgEl('line',{x1:a2[0],y1:a2[1],x2:lerp(a2[0],c2[0],kk),y2:lerp(a2[1],c2[1],kk),stroke:'#fff','stroke-width':0.4*U,opacity:0.7});});
  const ka=sstep(ws(I.SWAP)-0.1,ws(I.SWAP)+0.3,t);const pa=Q(b.x-6,ry(0)),pj=Q(b.x+7,ry(9));const da=O.dim('A',pa[0],pa[1],true);da.style.opacity=ka;const dj=O.dim('J',pj[0],pj[1],true);dj.style.opacity=ka;
  note(n('10')+' CABLES',70,10,sstep(ws(I.TEN)-0.1,ws(I.TEN)+0.3,t));});
shot('7',cut(I.THREE),cut(I.AMIR),'bp','FIG. 1: trzy wirniki mieszają drogę (skoki między rzędami)',(t,lt)=>{BPC();O.fig('1','THE MAZE');sheetBars(1,[1,2,3]);
  const k=sstep(ws(I.THREE)-0.1,ws(I.THEM=I.SCRAMBLE+1)+0.2,t);const e=drawRoute(0,lerp(0.07,KM()-0.03,k),'#ffffff',0.8);if(k<1)spark(e,t);
  [1,2,3].forEach((i,j)=>{const kk=sstep(ws(I.ROTORS)-0.1+j*0.18,ws(I.ROTORS)+0.15+j*0.18,t);const p=Q(BAR[i].x,Y0-4.2);svgEl('circle',{cx:p[0],cy:p[1],r:3*U,fill:'#ff4a3a',opacity:kk});const d=O.dim(String(j+1),p[0],p[1]);d.style.fontSize='4cqw';d.style.opacity=kk;});
  });
shot('8',cut(I.AMIR),cut(I.AND),'bp','FIG. 1: lustro odbija prąd z powrotem — czerwona droga do lampki G; stempel A → G',(t,lt)=>{BPC();O.fig('1','THE MAZE');sheetBars(1,[4]);
  drawRoute(0,KM()-0.03,'#ffffff',0.8);const k=sstep(ws(I.BOUNCES)-0.2,ws(I.BACK)+0.35,t);const e=drawRoute(KM()-0.03,lerp(KM()-0.03,1,k),'#ff4a3a',1.0);if(k<1&&k>0)spark(e,t);
  lampGlow(sstep(0.96,1,k));if(t>ws(I.BACK)+0.45)O.stamp(`A <span class="num">→</span> G`,sstep(ws(I.BACK)+0.45,ws(I.BACK)+0.6,t));});
// ---------------------------------------------------------------- 9: every key press turns a rotor (macro on the rotor windows)
shot('9',cut(I.AND),cut(I.SAME),'world','„And every key press turns a rotor.” – zbliżenie okienek wirników: A → B → C przy każdym naciśnięciu',(t,lt)=>{radioWorld(t);const d=cut(I.SAME)-cut(I.AND);
  const presses=[cut(I.AND)+0.3,ws(I.TURNS)-0.05,ws(I.ROTOR)];let st=0;presses.forEach(x=>{if(t>x)st++;});ES.setRot(2,ABC[st]);ES.setRot(1,'D');ES.setRot(0,'Q');
  const wpos=EN.userData.ROT[2].win.getWorldPosition(V(0,0,0));const A=KP(wpos.clone().add(V(1.35,0.75,0.55)),wpos.clone().add(V(0,-0.05,0)),38),B=KP(wpos.clone().add(V(1.15,0.65,0.45)),wpos.clone().add(V(0,-0.05,0)),38);mv(A,B,lt/d,'push');focusOn(wpos);
  presses.forEach(x=>press(t,x-0.08,'A','GTX'[Math.min(2,st)]));opType(t,{});
  if(t>ws(I.TURNS)-0.1)lab(wpos,'ROTOR',n('+1'),1,kw(I.TURNS,t));},['BACK']);
// ---------------------------------------------------------------- 10: same letter, new code, every time (typing AAAA → GTXM)
const AAAA=[ws(I.SAME),ws(I.NEW),ws(I.EVERY),ws(I.TIME)];const OUT='GTXM';
shot('10',cut(I.SAME),cut(I.N159),'world','„Same letter, new code. Every time.” – A, A, A, A → G, T, X, M; licznik TYPED / OUT',(t,lt)=>{radioWorld(t);const d=cut(I.N159)-cut(I.SAME);
  let p=0;AAAA.forEach((x,i)=>{p=Math.max(p,press(t,x-0.05,'A',OUT[i]));});const nn=AAAA.filter(x=>t>x-0.05).length;
  const A=KPF(V(3.9,3.0,-2.6),V(0.4,1.9,0.1),44),B=KPF(V(3.6,2.9,-2.2),V(0.4,1.9,0.1),44);mv(A,B,lt/d,'drift');opType(t,{press:p,face:nn>=3?'sly':'n'});focusOn(V(0.5,1.9,0.1));
  if(nn)O.cnt([['TYPED',n('AAAA'.slice(0,nn))],['OUT',n(OUT.slice(0,nn))]]);});
// ---------------------------------------------------------------- 11: 159 quintillion settings (pull out from the machine to the whole clearing)
shot('11',cut(I.N159),cut(I.NEWONES),'world','„159 quintillion settings.” – odjazd z maszyny na całą polanę; licznik z pełną liczbą',(t,lt)=>{radioWorld(t);const d=cut(I.NEWONES)-cut(I.N159);
  const A=KPF(V(2.2,2.6,1.6),V(0.2,1.8,0),40),B=KPF(V(12,9,13),V(0,1.6,-2),46);mv(A,B,lt/1.6,'pull');opType(t,{face:'shock',look:0.2});focusOn(V(0.2,1.8,0));
  late(()=>{for(let i=0;i<3;i++)ES.setRot(i,ABC[Math.floor(t*(9+i*5))%26]);});
  const k=sstep(ws(I.N159)-0.1,ws(I.N159)+0.3,t);if(k>0){const c=el('div','cnt');c.style.opacity=k;c.innerHTML=`<div>SETTINGS<span style="font-size:0.72em">${n('158,962,555,')}<br>${n('217,826,360,000')}</span></div>`;}});
// ---------------------------------------------------------------- 12: new ones every day — the officer tears today's key sheet out of the book
shot('12',cut(I.NEWONES),cut(I.AMIL),'world','„New ones every day.” – oficer wyrywa kartkę z księgi kluczy, kartka leci; etykieta NEW KEY / DAILY',(t,lt)=>{radioWorld(t);const d=cut(I.AMIL)-cut(I.NEWONES);
  const op=V(2.6,0,-1.9);const A=KPF(V(5.6,3.0,2.6),V(2.2,2.4,-1.6),44),B=KPF(V(5.1,2.9,2.0),V(2.2,2.5,-1.7),44);mv(A,B,lt/d,'push');focusOn(op.clone().add(V(0,2.5,0)));
  const tr=ws(I.DAY)-0.15;pose(PP.off,{pos:op,yaw:yawTo(op,cam.position),face:t>tr?'sly':'n',armR:[-1.3,0,0.2],armL:[t>tr?-2.2:-1.2,0,t>tr?-0.6:-0.2]});PP.book.visible=true;opType(t,{face:'n'});
  const u=t-tr;if(u>0){const h=handW(PP.off,'L');late(()=>{const p=h.clone().add(V(0.6*u,1.2*u-1.4*u*u,0.8*u));_E.set(u*5,u*7,0.4);_Q.setFromEuler(_E);putQ(DEB,p,_Q,0.42,0.02,0.55,'#efeadc');});}
  if(t>ws(I.DAY)-0.1)lab(op.clone().add(V(0,3.6,0)),'NEW KEY',n('DAILY'),1,kw(I.DAY,t));});
// ---------------------------------------------------------------- 13: a million tries a second? five million years. (HUT: the clerk brute-forces, beard grows, calendar flips; pause)
const CLP=HT.CLERK;
shot('13',cut(I.AMIL),cut(I.SO),'world','„A million tries a second? Five million years.” – urzędnik kręci wirnikami, kalendarz leci, rośnie broda, pajęczyna; pauza: patrzy w kamerę',(t,lt)=>{hutWorld(t);const d=cut(I.SO)-cut(I.AMIL);
  const g=sstep(ws(I.FIVE)-0.2,ws(I.YEARS)+0.3,t);const p=t>PZ[0]-0.05;
  const A=KPF(V(HX+2.6,3.2,5.6),V(HX-0.2,2.4,0.2),46),B=KPF(V(HX+2.2,3.0,4.6),V(HX-0.2,2.5,0.4),46);mv(A,B,lt/d,'push');focusOn(CLP.clone().add(V(0,2.6,0)));
  pose(PP.clerk,{pos:CLP,yaw:p?yawTo(CLP,cam.position):mixYaw(CLP,V(HX-0.2,0,-0.1),0.7),face:p?'sad':(g>0.3?'pain':'angry'),sit:true,armR:[p?-0.5:-1.3+0.3*Math.sin(t*30),0,0.2],armL:[p?-0.5:-1.3+0.3*Math.sin(t*30+1.4),0,-0.2]});PP.clerk.sitting=true;
  if(!p)for(let i=0;i<3;i++)EN2.userData.setRot(i,ABC[Math.floor(t*(17+i*7))%26]);
  PP.beard.visible=g>0.02;PP.beard.scale.set(1,0.05+1.55*g,1);
  const ci=Math.min(7,Math.floor(g*8));CAL.forEach((c,i)=>c.visible=i===ci&&lt>0);
  if(g>0&&g<1)late(()=>{for(let i=0;i<5;i++){const u=frac(t*3+i/5);const p0=V(HX-1.6,3.6,-5.7).add(V(u*2.4*(hs(i)-0.3),-u*3.2,u*2));_E.set(u*7,u*5,0);_Q.setFromEuler(_E);putQ(DEB,p0,_Q,0.8,0.02,1.0,'#f2eee2');}});
  if(g>0.5)late(()=>{const h=PP.clerk.head.getWorldPosition(V(0,0,0)).add(V(0,0.6,0));const m=V(HX-0.6,TBH+0.9,-0.4);const k=sstep(0.5,1,g);for(let i=0;i<7;i++){const a=V(HX-1.2+i*0.25,TBH+1.2+i*0.12,-0.4);const b=h.clone().lerp(a,0.3);
    const q=new THREE.Quaternion().setFromUnitVectors(V(1,0,0),a.clone().sub(h).normalize());putQ(WEB,h.clone().lerp(a,0.5*k),q,h.distanceTo(a)*k,0.015,0.015,'#f2f0e8');}});
  if(t>ws(I.AMIL)-0.1&&t<ws(I.FIVE)-0.15)O.cnt([['TRIES',n('1,000,000')+'/S']]);
  if(t>ws(I.FIVE)-0.15){const yrs=Math.round(5e6*sstep(ws(I.FIVE)-0.15,ws(I.YEARS)+0.25,t));O.cnt([['YEARS',n(yrs.toLocaleString('en-US'))]]);}});
// ---------------------------------------------------------------- 14: so Britain stopped guessing the settings — the clerk shoves the box of rotors off the desk
shot('14',cut(I.SO),cut(I.THEY),'world','„So Britain stopped guessing the settings.” – urzędnik spycha pudło z wirnikami z biurka; mina „angry” → „sly”',(t,lt)=>{hutWorld(t);const d=cut(I.THEY)-cut(I.SO);
  const W0=KPF(V(HX+5.4,3.6,6),V(HX+6,2.4,0),46),A=KPF(V(HX-3.4,3.1,4.4),V(HX+0.2,2.2,0.4),46),B=KPF(V(HX-2.9,3.0,3.9),V(HX+0.2,2.2,0.4),46);
  if(lt<0.35)mv(W0,A,0.5+lt/0.35*0.5,'whip');else mv(A,B,(lt-0.35)/(d-0.35),'drift');focusOn(CLP.clone().add(V(0,2.5,0)));
  const ts=ws(I.STOPPED)-0.05,u=t-ts;pose(PP.clerk,{pos:CLP.clone().add(V(0.2,0,0)),yaw:yawTo(CLP,cam.position),face:t>ws(I.SETTINGS+18)?'sly':'angry',armL:[u>0&&u<0.5?-1.5:-0.4,0,u>0&&u<0.5?-0.9:-0.1],armR:[-0.4,0,0.1],sit:true});PP.clerk.sitting=true;
  RBOX.visible=true;const bx=V(HX-1.3,TBH,0.3);if(u>0){const v=Math.min(u,0.9);bx.x-=2.2*v;if(bx.x<HX-1.65){const f=v-0.15;bx.y=Math.max(0,TBH-4.9*f*f);RBOX.rotation.z=Math.min(1.4,f*4);}}else RBOX.rotation.z=0;RBOX.position.copy(bx);
  if(u>0.35&&u<1.2)late(()=>{for(let i=0;i<10;i++){const e=u-0.35;const p=V(HX-2.4+(hs(i)-0.5)*1.4,0.1+e*(1+hs(i*3)*2)-3*e*e,0.3+(hs(i*5)-0.5)*1.4);if(p.y>0.05)putQ(DUST,p,QI,0.2+e*0.4,0.2+e*0.4,0.2+e*0.4,'#c9b99a');}});
  if(t>ws(I.STOPPED)-0.1)lab(bx.clone().add(V(0,0.6,0)),'GUESSING',n('✗'),-1,kw(I.STOPPED,t));});
// ---------------------------------------------------------------- 15: they guessed the words — the clerk writes WETTER? on the chalkboard (rack focus)
shot('15',cut(I.THEY),cut(I.EVERY2),'world','„They guessed the words.” – urzędnik pisze kredą WETTER? na tablicy; rack focus',(t,lt)=>{hutWorld(t);const d=cut(I.EVERY2)-cut(I.THEY);
  const bp=V(HT.BOARD.x,0,HT.BOARD.z);const cp=bp.clone().add(V(2.7,0,1.6));const A=KPF(bp.clone().add(V(3.2,3.0,8.2)),bp.clone().add(V(0.6,2.6,0)),44),B=KPF(bp.clone().add(V(2.8,2.9,7.4)),bp.clone().add(V(0.6,2.7,0)),44);
  mv(A,B,lt/d,'push');rack(cp.clone().add(V(0,2.6,0)),bp.clone().add(V(0,2.9,0)),sstep(ws(I.GUESSED),ws(I.WORDS),t));
  const k=sstep(ws(I.GUESSED)-0.1,ws(I.WORDS)+0.3,t);CHALKTXT.scale.x=Math.max(0.001,k);CHALKTXT.position.x=-1.8*(1-k);
  pose(PP.clerk,{pos:cp,yaw:yawTo(cp,cam.position)*0.4+yawTo(cp,bp)*0.6,face:k>0.9?'sly':'n',armR:[-2.1+0.2*Math.sin(t*14),0,0.3]});PP.chalk.visible=true;});
// ---------------------------------------------------------------- 16: every morning, same message: the weather report (RADIO, sunrise; stack of identical sheets grows; operator yawns)
const STACK=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.72),new THREE.MeshLambertMaterial({map:SHEET}));m.rotation.x=-PI/2;m.rotation.z=(hs(i)-0.5)*0.25;m.visible=false;scene.add(m);WORLDONLY.push(m);STACK.push(m);}
function stack(n){STACK.forEach((m,i)=>{m.visible=i<n;m.position.set(0.95+(hs(i*3)-0.5)*0.06,TBH+0.01+i*0.02,0.95+(hs(i*5)-0.5)*0.06);});}
shot('16',cut(I.EVERY2),cut(I.BUT),'world','„Every morning, same message: the weather report.” – świt, wiatromierz się kręci, operator ziewa, rośnie stos identycznych kartek WETTER',(t,lt)=>{radioWorld(t,{morning:true});const d=cut(I.BUT)-cut(I.EVERY2);
  const nS=1+Math.floor(13*sstep(ws(I.EVERY2),ws(I.REPORT)+0.3,t));stack(nS);
  const A=KPF(V(3.4,3.6,4.2),V(0.6,1.7,0.6),44),B=KPF(V(3.0,3.3,3.6),V(0.7,1.7,0.7),44);mv(A,B,lt/d,'drift');focusOn(V(0.9,1.6,0.9));
  const yawn=t>ws(I.SAME2)&&t<ws(I.WEATHER);opType(t,{face:yawn?'sleep':'n',press:(Math.floor(t*7)%2)*(!yawn?1:0)});if(yawn)PP.op.armL.rotation.set(-2.8,0,-0.3);
  if(t>ws(I.MORNING)-0.1&&t<ws(I.WEATHER)-0.15)lab(V(0.95,TBH+0.4,0.95),'EVERY DAY',n('06:00'),1,kw(I.MORNING,t));
  if(t>ws(I.WEATHER)-0.15)lab(V(0.95,TBH+0.4,0.95),'WETTER',null,1,kw(I.WEATHER,t,0.15));});
// ---------------------------------------------------------------- 17: but where does "weather" sit in the gibberish? (HUT: tea clerk stamps SAME AS YESTERDAY, then the cipher strip)
const SAMEP=textPlane(1.3,0.42,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#cf3b2c';g.lineWidth=h*0.08;g.strokeRect(h*0.06,h*0.06,w-h*0.12,h-h*0.12);g.fillStyle='#cf3b2c';g.font=`${h*0.28}px "Silkscreen"`;g.textAlign='center';g.textBaseline='middle';g.fillText('SAME AS',w/2,h*0.33);g.fillText('YESTERDAY',w/2,h*0.68);});
SAMEP.rotation.x=-PI/2;SAMEP.rotation.z=0.12;scene.add(SAMEP);WORLDONLY.push(SAMEP);
const PAPER=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.6),new THREE.MeshLambertMaterial({map:SHEET}));PAPER.rotation.x=-PI/2;scene.add(PAPER);WORLDONLY.push(PAPER);
shot('17',cut(I.BUT),cut(I.THE),'world','„But where does weather sit in the gibberish?” – urzędniczka z herbatą stempluje SAME AS YESTERDAY, kamera przesuwa się na pasek szyfru; etykieta WHERE?',(t,lt)=>{hutWorld(t);const d=cut(I.THE)-cut(I.BUT);
  const tp=V(HX+3.0,0,0.6);const pp=V(HX+3.4,TBH+0.03,-0.45);PAPER.visible=true;PAPER.position.copy(pp);const ts=ws(I.BUT)+0.08;SAMEP.visible=t>ts+0.12;SAMEP.position.copy(pp).add(V(0,0.01,0.25));
  const A=KPF(V(HX+5.6,3.6,4.4),V(HX+3.2,2.0,-0.4),42),B=KPF(V(HX+5.4,4.8,3.6),V(HX+3.2,4.4,-5.6),46);const sw=ws(I.WEATHERQ)-0.3-cut(I.BUT);
  if(lt<sw)mv(A,A,0,'drift');else mv(A,B,(lt-sw)/(d-sw),'push');focusOn(lt<sw?tp.clone().add(V(0,2.4,0)):V(HX+3.2,4.6,-5.6));
  const u=t-ts;pose(PP.tea,{pos:tp,yaw:yawTo(tp,cam.position),face:u>0.1?'yuck':'n',armR:[-1.5,0,0.2],armL:[u>-0.2&&u<0.25?-0.9-0.5*Math.sin(clamp(u+0.2,0,0.45)/0.45*PI):-0.6,0,-0.3]});PP.mug.visible=true;PP.stampP.visible=true;
  if(t>ws(I.WEATHERQ)-0.1)lab(V(HX+3.2,4.65,-5.5),'WETTER',n('WHERE?'),1,kw(I.WEATHERQ,t));});
// ---------------------------------------------------------------- FIG. 2 the flaw: the mirror never sends a letter back to itself
shot('18',cut(I.THE),cut(I.A2),'bp','FIG. 2: wada lustra — droga nie może wrócić tą samą literą; stempel FLAW',(t,lt)=>{BPC();O.fig('2','THE FLAW');sheetBars(1,[4]);drawRoute(0,1,'#ffffff',0.6);
  const k=sstep(ws(I.MIRROR2)-0.1,ws(I.FLAW)+0.2,t);const mp=Q(BAR[4].x,ry(21)),bp0=Q(BAR[4].x-3,ry(21));
  if(k>0){svgEl('path',{d:`M${bp0[0]},${bp0[1]} q${5*U},${-3*U} ${0},${-6*U}`,fill:'none',stroke:'#ff4a3a','stroke-width':0.8*U,'stroke-dasharray':`${1.4*U},${1*U}`,opacity:k});
    const c=[mp[0]+1*U,mp[1]-3*U];const s=2.4*U*k;O.line([c[0]-s,c[1]-s],[c[0]+s,c[1]+s],'#ff4a3a',1.1);O.line([c[0]-s,c[1]+s],[c[0]+s,c[1]-s],'#ff4a3a',1.1);}
  note('SAME ROW BACK?',66,10,sstep(ws(I.MIRROR2)-0.1,ws(I.MIRROR2)+0.3,t));if(t>ws(I.FLAW)+0.2)O.stamp('FLAW',sstep(ws(I.FLAW)+0.2,ws(I.FLAW)+0.35,t));});
shot('19',cut(I.A2),cut(I.SLIDE),'bp','„A letter never becomes itself.” – tablica A→A, B→B, W→W przekreślone; stempel A ≠ A',(t,lt)=>{BPC();O.fig('2','THE FLAW');
  const rows=[['A','A'],['B','B'],['W','W'],['E','E']];rows.forEach(([a,b],i)=>{const k=sstep(ws(I.NEVER)-0.3+i*0.22,ws(I.NEVER)+i*0.22,t);const y=16+i*11;
    const pa=Q(28,y),pb=Q(56,y);O.arrow([pa[0]+6*U,pa[1]],[pb[0]-6*U,pb[1]],'#fff',0.6,k);[pa,pb].forEach((p,j)=>{svgEl('rect',{x:p[0]-5*U,y:p[1]-5*U,width:10*U,height:10*U,fill:'#1a477e',stroke:'#fff','stroke-width':0.5*U,opacity:k});const d=O.dim(j?b:a,p[0],p[1]);d.style.fontSize='7cqw';d.style.opacity=k;});
    const kx=sstep(ws(I.BECOMES)-0.1+i*0.12,ws(I.BECOMES)+0.15+i*0.12,t);if(kx>0){const c=Q(42,y),s=5*U*kx;O.line([c[0]-s,c[1]-s],[c[0]+s,c[1]+s],'#ff4a3a',1.2);O.line([c[0]-s,c[1]+s],[c[0]+s,c[1]-s],'#ff4a3a',1.2);}});
  note('NEVER ITSELF',46,55,sstep(ws(I.ITSELF)-0.2,ws(I.ITSELF)+0.2,t));if(t>ws(I.ITSELF)+0.25)O.stamp(`A <span class="num">≠</span> A`,sstep(ws(I.ITSELF)+0.25,ws(I.ITSELF)+0.4,t));});
// ---------------------------------------------------------------- FIG. 3 slide the guess along the cipher (a game show: red X + buzz, green frame + ding)
const CROW='QBLTWLDAHRYEOE',CRIB='WETTER';const CW=6.3,CX0=6.5;
function tile(x,y,ch,k,col,bd){const p=Q(x,y);svgEl('rect',{x:p[0]-2.8*U,y:p[1]-3.4*U,width:5.6*U,height:6.8*U,rx:0.6*U,fill:col||'#1a477e',stroke:bd||'#fff','stroke-width':(bd?0.9:0.45)*U,opacity:k});const d=O.dim(ch,p[0],p[1]);d.style.fontSize='5.4cqw';d.style.opacity=k;}
function cribRow(off,k,hl){CROW.split('').forEach((c,i)=>tile(CX0+i*CW,28,c,k));
  CRIB.split('').forEach((c,i)=>{const x=CX0+(off+i)*CW;const hit=CROW[Math.round(off)+i]===c&&Math.abs(off-Math.round(off))<0.02;tile(x,40,c,k,hl==='ok'?'#1f6b3a':(hit&&hl==='x'?'#8a1f18':'#245a96'),hl==='ok'?'#7dff9a':null);
    if(hit&&hl==='x'){const p=Q(x,34),s=3*U;O.line([p[0]-s,p[1]-s],[p[0]+s,p[1]+s],'#ff4a3a',1.1);O.line([p[0]-s,p[1]+s],[p[0]+s,p[1]-s],'#ff4a3a',1.1);}});
  const l1=note('CIPHER',CX0+1.5,21,k);l1.style.fontSize='3cqw';const l2=note('GUESS',CX0+(off)*CW+1,47,k);l2.style.fontSize='3cqw';}
const ST20=[ws(I.SLIDE),ws(I.WORD),ws(I.ALONG)];
shot('20',cut(I.SLIDE),cut(I.ANY),'bp','FIG. 3: zgadnięte słowo WETTER przesuwa się pod szyfrem pozycja po pozycji',(t,lt)=>{BPC();O.fig('3','SLIDE IT');
  let off=0;ST20.forEach((x,i)=>{off+=sstep(x,x+0.22,t);});cribRow(off,sstep(0,0.4,lt),null);
  note('SLIDE →',46,53,sstep(ws(I.SLIDE)-0.1,ws(I.SLIDE)+0.3,t));});
const T_BUZZ=ws(I.TOP),T_GOOD=ws(I.SPOT)+0.12;
shot('21',cut(I.ANY),cut(I.TURING),'bp','„Any letter on top of itself? Wrong spot.” – pozycja 4: W nad W i R nad R = czerwone X; przesunięcie na 5 = zielona ramka',(t,lt)=>{BPC();O.fig('3','SLIDE IT');
  const off=3+sstep(cut(I.ANY),cut(I.ANY)+0.25,t)+sstep(T_GOOD-0.25,T_GOOD,t);const hl=t>=T_GOOD?'ok':(t>T_BUZZ-0.1?'x':null);cribRow(off,1,hl);
  if(t>=T_GOOD){const p=Q(CX0+5*CW+15.7,50);note('NO CLASH',58,53,sstep(T_GOOD,T_GOOD+0.25,t));}
  if(t>ws(I.WRONG)&&t<T_GOOD)O.stamp('WRONG SPOT',sstep(ws(I.WRONG),ws(I.WRONG)+0.15,t));});
// ---------------------------------------------------------------- 22: Turing's machine tested rotor settings against the guess (HALL: fly along the row, drums spin)
shot('22',cut(I.TURING),cut(I.IMPOSSIBLE),'world','„Turing’s machine tested rotor settings against the guess.” – przelot wzdłuż rzędu maszyn, bębny się kręcą; Wren i inżynier',(t,lt)=>{hallWorld(t);const d=cut(I.IMPOSSIBLE)-cut(I.TURING);
  const A=KPF(V(KX+9,3.0,5.2),V(KX+2,1.8,-3),46),B=KPF(V(KX-2,3.0,4.0),V(KX-8,1.8,-3),46);mv(A,B,lt/d,'push');
  const wp=V(KX+0.8,0,-1.6),ep=V(KX-5.2,0,-1.0);pose(PP.wren1,{pos:wp,yaw:yawTo(wp,cam.position),face:'n',armR:[-1.4,0,0.1+0.1*Math.sin(t*6)]});
  pose(PP.eng,{pos:ep,yaw:yawTo(ep,cam.position),face:'sly',arms:'hold'});pose(PP.wren2,{pos:V(KX+9.6,0,-7.4),yaw:yawTo(V(KX+9.6,0,-7.4),cam.position),face:'n',arms:'hold'});
  focusOn(lerp(0,1,lt/d)<0.5?wp.clone().add(V(0,2.4,0)):ep.clone().add(V(0,2.4,0)));
  if(t>ws(I.MACHINE)-0.1)lab(V(KX-3.6,2.7,-2.6),'BOMBE',n('1940'),1,kw(I.MACHINE,t));});
// ---------------------------------------------------------------- FIG. 4: impossible ones dropped out. fast. (a list of rotor settings crossed out; one stays green)
const LST=[];for(let i=0;i<24;i++)LST.push(ABC[(i*7)%26]+ABC[(i*11+3)%26]+ABC[(i*5+9)%26]);const KEEPI=17;
shot('23',cut(I.IMPOSSIBLE),cut(I.POLAND),'bp','FIG. 4: lista ustawień wirników skreślana w tempie; zostaje jedno (zielone); stempel FOUND',(t,lt)=>{BPC();O.fig('4','CROSS OUT');
  const t0=ws(I.IMPOSSIBLE),t1=ws(I.FAST);LST.forEach((s,i)=>{const col=i%4,row=Math.floor(i/4);const x=14+col*19,y=15+row*7;const p=Q(x,y);const kx=sstep(t0+i*(t1-t0)/26,t0+i*(t1-t0)/26+0.12,t);
    const keep=i===KEEPI;const d=O.dim(s,p[0],p[1],false);d.style.fontSize='5cqw';d.style.opacity=keep?1:1-0.55*kx;
    if(!keep&&kx>0)O.line([p[0]-7*U,p[1]],[p[0]-7*U+14*U*kx,p[1]],'#ff4a3a',0.8);
    if(keep&&t>t1-0.1){svgEl('rect',{x:p[0]-8*U,y:p[1]-3.6*U,width:16*U,height:7.2*U,fill:'none',stroke:'#7dff9a','stroke-width':0.8*U});}});
  if(t>t1+0.1)O.stamp('FOUND',sstep(t1+0.1,t1+0.25,t));});
// ---------------------------------------------------------------- 24: Poland cracked it first (WARSAW 1932: three mathematicians, light table)
shot('24',cut(I.POLAND),cut(I.BRITAIN2),'world','„Poland cracked it first.” – Warszawa 1932: trzech matematyków przy stole z podświetlaną płytą; jeden triumfuje',(t,lt)=>{rig('i',WX,0,20);EN3.visible=true;EN3.position.set(WX-1.0,TBH,-0.1);EN3.rotation.y=0.3;
  const d=cut(I.BRITAIN2)-cut(I.POLAND);const A=KPF(V(WX+1.6,3.4,6.0),V(WX,2.0,0),44),B=KPF(V(WX+1.0,3.2,5.0),V(WX,2.1,0),44);mv(A,B,lt/d,'push');focusOn(V(WX,2.4,1.4));
  const P3=[V(WX-1.4,0,1.5),V(WX+0.2,0,1.8),V(WX+1.8,0,1.4)];P3.forEach((p,i)=>pose(PP.m[i],{pos:p,yaw:yawTo(p,cam.position),face:i===1&&t>ws(I.CRACKED)?'happy':(i===0?'sly':'n'),arms:i===1&&t>ws(I.CRACKED)?'up':(i===2?'hold':'down')}));
  if(t>ws(I.POLAND)-0.1)lab(V(WX,4.2,0),'WARSAW',n('1932'),1,kw(I.POLAND,t));});
// ---------------------------------------------------------------- 25: Britain scaled it up (HALL: crane up over both rows)
shot('25',cut(I.BRITAIN2),cut(I.THEYSAY),'world','„Britain scaled it up.” – dźwig w górę nad dwoma rzędami maszyn; etykieta 200+ MACHINES',(t,lt)=>{hallWorld(t);const d=cut(I.THEYSAY)-cut(I.BRITAIN2);
  const W0=KPF(V(WX+1,3.2,5),V(WX+6,2.4,0),44);const A=KPF(V(KX+4,3.0,7),V(KX,2.0,-5),48),B=KPF(V(KX+10,15,13),V(KX,0.5,-5),50);if(lt<0.3)mv(KPF(V(KX-6,3.0,7),V(KX-10,2.0,-5),48),A,0.5+lt/0.3*0.5,'whip');else mv(A,B,(lt-0.3)/(d-0.3),'crane');
  pose(PP.wren1,{pos:V(KX+0.8,0,-1.6),yaw:yawTo(V(KX+0.8,0,-1.6),cam.position),face:'happy',arms:'hold'});pose(PP.wren2,{pos:V(KX-4.6,0,-7.6),yaw:yawTo(V(KX-4.6,0,-7.6),cam.position),face:'n',arms:'hold'});
  focusOn(V(KX,1.4,-5));if(t>ws(I.SCALED)-0.1)lab(V(KX+1,3.2,-6),n('200+'),'MACHINES',1,kw(I.SCALED,t));});
// ---------------------------------------------------------------- 26: they say it shortened the war by years (HUT: the clerk tears calendar pages, they fly; label THEY SAY / 2 YEARS?)
shot('26',cut(I.THEYSAY),cut(I.PERFECT),'world','„They say it shortened the war by years.” – urzędnik zrywa kartki kalendarza, kartki fruwają; etykieta THEY SAY',(t,lt)=>{hutWorld(t);const d=cut(I.PERFECT)-cut(I.THEYSAY);
  const cp=V(HX-1.6,0,-4.0);const A=KPF(V(HX+1.2,3.4,3.6),V(HX-1.6,3.0,-5.2),44),B=KPF(V(HX+0.8,3.3,2.8),V(HX-1.6,3.1,-5.2),44);mv(A,B,lt/d,'drift');focusOn(V(HX-1.6,3.2,-5.4));
  const k=sstep(ws(I.SHORTENED)-0.2,ws(I.YEARS2)+0.3,t);const ci=Math.min(7,Math.floor(k*3));CAL.forEach((c,i)=>{c.visible=i===ci;});
  pose(PP.clerk,{pos:cp.clone().add(V(1.1,0,0.4)),yaw:yawTo(cp.clone().add(V(1.1,0,0.4)),cam.position),face:k>0.5?'happy':'n',armL:[-2.4+0.6*Math.sin(t*16)*(k>0&&k<1?1:0),0,-0.4],armR:[-0.3,0,0.1]});
  if(k>0)late(()=>{for(let i=0;i<8;i++){const u=frac(t*1.6+i/8);const p0=V(HX-1.6,3.6,-5.7).add(V((hs(i)-0.2)*3*u,1.2*u-1.8*u*u*2,u*2.6));if(p0.y<0.1)continue;_E.set(u*7+i,u*5,i);_Q.setFromEuler(_E);putQ(DEB,p0,_Q,0.8,0.02,1.0,'#f2eee2');}});
  if(t>ws(I.SHORTENED)-0.1)lab(V(HX-1.6,4.4,-5.6),'THEY SAY',n('2 YEARS?'),1,kw(I.SHORTENED,t));});
// ---------------------------------------------------------------- 27: perfect machine. predictable humans. (RADIO: orbit around the machine; the operator yawns and types WETTER again)
shot('27',cut(I.PERFECT),cut(I.AND2),'world','„Perfect machine. Predictable humans.” – orbita wokół maszyny; operator ziewa i znów zaczyna od pogody',(t,lt)=>{radioWorld(t,{morning:true});stack(14);const d=cut(I.AND2)-cut(I.PERFECT);
  orbit(V(0.4,1.9,0.2),7.4,0.35,1.05,1.5,lt/d,42,V(0,0.1,0));const yawn=t>ws(I.PRED)-0.05;opType(t,{face:yawn?'sleep':'n',press:yawn?0:(Math.floor(t*6)%2)});if(yawn)PP.op.armL.rotation.set(-2.8,0,-0.3);
  focusOn(V(0.6,2.0,0.3));if(!yawn)late(()=>{for(let i=0;i<5;i++){const a=t*4+i*1.3;putQ(SPK,EN.localToWorld(V(Math.cos(a)*0.7,0.7+0.1*Math.sin(a*2),Math.sin(a)*0.5)),QI,0.06,0.06,0.06,'#fff6c8');}});
  if(t>ws(I.HUMANS)-0.1)lab(OPP.clone().add(V(0,3.3,0)),'WETTER',n('AGAIN'),1,kw(I.HUMANS,t));});
// ---------------------------------------------------------------- 28: and that is how... — whip back into frame 1 (loop)
shot('28',cut(I.AND2),DUR,'world','„And that is how…” – whip do klatki 1 (pętla)',(t,lt)=>{const d=DUR-cut(I.AND2);const sw=0.5;
  if(lt<sw){radioWorld(t,{morning:true});stack(14);opType(t,{face:'sleep'});const A=KPF(V(5.2,3.4,1.6),V(0.4,1.9,0.2),42),B=KPF(V(4.4,2.5,3.8),V(-6,2.6,6),50);mv(A,B,lt/sw*0.5,'whip');focusOn(V(0.4,2,0.2));}
  else{const g=-(d-lt)-0.02;gagState(t,g);const A=KPF(V(4.4,2.5,3.8),V(-6,2.6,6),50),B=KPF(V(4.4,2.5,3.8),V(0.2,2.3,0),50);mv(A,B,0.5+0.5*(lt-sw)/(d-sw),'whip');focusOn(V(0.4,2,0.2));}});

// ---------------------------------------------------------------- karaoke
const CH=[];{let cur=[];W.forEach((w,i)=>{cur.push(i);const p=/[.,:?…—!]$/.test(w[0]);if(p||cur.length===3){CH.push(cur);cur=[];}});if(cur.length)CH.push(cur);}
const HOOK_END=2.05;
const SKIP=new Set([]);
const skipWord=i=>i<I.PRESS||SKIP.has(i);
window.POSTRESET=()=>{};
function resetAll(){POST.length=0;scene.fog=null;document.getElementById('fade').style.opacity=0;poolsBegin();poolsBegin2();poolsBegin3();park();
  ALLCH.forEach(c=>{c.reset();c.sitting=false;c.okFloat=false;});CHALKTXT.scale.x=1;CHALKTXT.position.x=0;RBOX.rotation.set(0,0,0);STACK.forEach(m=>m.visible=false);SAMEP.visible=false;PAPER.visible=false;
  [EN,EN2,EN3].forEach(e=>{for(let i=0;i<3;i++)e.userData.setRot(i,'A');});}

// ---------------------------------------------------------------- events for procedural SFX + samples
const DURX=DUR;
window.EV=(()=>{const E=[];const add=(t,type,gain,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),type,gain},ex||{}));};
  S.forEach((s,i)=>{if(i===0)return;const pm=S[i-1].mode;if(s.mode==='bp'&&pm!=='bp'){add(s.s,'paper',0.4);add(s.s+0.05,'pen',0.35,{d:0.45});add(s.s+0.25,'ruler',0.3,{d:0.4});}
    else if(s.mode==='world'&&pm==='bp')add(s.s-0.05,'whoosh',0.4,{d:0.3});else if(s.mode==='bp')add(s.s,'pen',0.3,{d:0.3});});
  [[1.1+0.4,0.5],[cut(I.SO)+0.15,0.45],[cut(I.BRITAIN2)+0.15,0.45],[cut(I.AND2)+0.25,0.5],[DUR-0.6,0.35]].forEach(([t,g])=>add(t,'whoosh',g,{d:0.45}));
  [ws(I.MAZE)+0.35,ws(I.BACK)+0.45,ws(I.FLAW)+0.2,ws(I.ITSELF)+0.25,ws(I.WRONG),ws(I.FAST)+0.1].forEach(t=>add(t,'stamp',0.6));
  [ws(I.KEY)-0.05,ws(I.AGAIN)-0.05,...AAAA.map(x=>x-0.05),ws(I.TURNS)-0.05,ws(I.ROTOR)-0.08].forEach(t=>add(t,'click',0.5,{pitch:0.8}));
  [ws(I.TURNS)-0.05,ws(I.ROTOR)].forEach(t=>add(t+0.03,'tick',0.6));
  ST20.forEach(x=>add(x,'tick',0.5));add(cut(I.ANY)+0.05,'tick',0.5);add(T_GOOD-0.2,'tick',0.5);
  for(let i=0;i<10;i++)add(ws(I.ELEC)+i*0.12,'pen',0.25,{d:0.1});
  const t0=ws(I.IMPOSSIBLE),t1=ws(I.FAST);for(let i=0;i<24;i++)if(i!==KEEPI)add(t0+i*(t1-t0)/26+0.03,'pen',0.3,{d:0.08});
  add(cut(I.TURING),'rumble',0.5,{d:2.6});add(cut(I.BRITAIN2),'rumble',0.5,{d:1.2});
  return E.sort((a,b)=>a.t-b.t);})();
window.SFX=(()=>{const E=[];const a=(t,f,stem,db,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),f,stem,db:db||0},ex||{}));};
  // gag: one clack, then a fountain of pops + boing; reality: one click + ding
  a(0.0,'clack','com',-2);a(0.05,'boing','com',-4);for(let i=0;i<8;i++)a(0.1+i*0.12,'pop','com',-6-i*0.5);a(1.78,'click','com',-4);a(1.82,'ding','com',-6);
  a(ws(I.LIGHTS),'ding','com',-10);a(ws(I.DIFF),'ding','com',-10);a(ws(I.DIFF)+0.1,'huh','com',-6);
  a(ws(I.N159)-0.05,'tick','com',-4);a(ws(I.DAY)-0.15,'paper','act',-2);
  a(ws(I.AMIL)-0.1,'crank','act',-6,{len:2.3});a(ws(I.FIVE),'yawn','com',-10,{len:0.9});a(PZ[0]+0.02,'crickets','com',-4,{len:0.5});
  a(ws(I.STOPPED)+0.35,'clatter','act',-4);a(ws(I.GUESSED),'scan','com',-10,{len:0.8});
  a(ws(I.SAME2),'yawn','com',-6,{len:1.0});a(ws(I.MORNING)-0.2,'tweet','com',-10);
  a(ws(I.BUT)+0.2,'stamp','com',0);a(ws(I.BUT)+0.5,'sip','com',-6);
  a(ws(I.TOP)-0.05,'BUZZ','com',-2);a(T_GOOD,'ding','com',-4);
  a(ws(I.CRACKED),'yay_small','com',-8,{len:0.8});a(ws(I.SHORTENED),'paper','act',-4);a(ws(I.PRED),'yawn','com',-6,{len:1.0});
  return E;})();
window.SEGS=S.map(s=>({id:s.id,s:+s.s.toFixed(3),e:+s.e.toFixed(3),mode:s.mode}));
window.PAUSE=window.PAUSE0;
window.STORY={};window.NOTOK=null;
