// ---------------------------------------------------------------- words (indices into WORDS)
const I={UNDER:6,BOMBER:8,KNEES:9,BACK:11,JOB:13,BE:15,SHORTEST:17,CREW:21,THEBALL:22,METER:27,WIDE:28,NO:29,PARACHUTE:33,THAT:34,UPSTAIRS:36,POINT:37,DOWN:41,CLIMB:42,LOCK:44,DOOR:46,
  THEN:47,SWINGS:50,PLANE:54,NOW:55,TWO:57,GUNS:59,FOLDED:60,LAWN:63,CHAIR:64,ENEMY:65,FIGHTERS:66,ANY:69,TURN:71,HEAD:73,NOR:74,TURN2:76,BODY:78,NOPE:79,EITHER:82,HERES:83,TRICK:85,DONT:87,
  AIMG:88,YOU:91,AIMB:92,BALL2:94,TWOH:95,HANDLES:96,PUSH:100,WHOLE:104,SPINS:106,PULL:107,TIPS:111,DOWN2:113,THEG:114,BESIDE:118,EARS:120,THES:121,SIGHT:122,FEET:126,AND:127,LEFT:129,FOOT:130,
  SETS:132,RANGE:134,HANDS:135,STEER:136,FOOT2:137,MEAS:138,THUMBS:139,FIRE:140,BASIC:141,GAMING:143,CHAIR2:144,WITHOUT:145,CHAIR3:147,ENG:148,MASTERS:149,TINY:151,WORST:153,SEAT:154,BEST:158,VIEW:159,SKY:162,BECAUSE:163};
for(const k in SHUT){const f=SHUT[k];SHUT[k]=x=>0.5*f(x);}   // blur halved (as in #10–#15)
const S=[];function shot(id,s,e,mode,name,f,ok){S.push({id,s,e,mode,name,f,ok});}
const PZ=window.PAUSE0;
const HOOKTXT='TWO GUNS.<br><b>ZERO LEGROOM.</b><br>HOW?';
const kw=(i,t,d)=>sstep(ws(i)-(d||0.1),ws(i)+0.1,t);
const Q=(x,y)=>[x*U,y*OH/100];
const late=f=>POST.push(f);
const lab=(v,t,sub,side,a)=>O.label(v,t,sub,side,a);
const KPF=(p,tg,fov,f)=>KP(tg.clone().add(p.clone().sub(tg).multiplyScalar(f||1.4)),tg,fov);

// ---------------------------------------------------------------- set dressers
let BOB=0;
function skyWorld(t,o){o=o||{};rig(o.eve?'e':'a',0,-3,44);PL.visible=true;BOB=0.25*Math.sin(t*0.9);PL.position.set(0,BOB,0);PL.rotation.set(0.01*Math.sin(t*0.7),0,0.012*Math.sin(t*0.6));
  propsSpin(PL,t);if(o.form!==false)FORM.forEach((p,i)=>{p.visible=true;p.position.y=[10,-8,20,6][i]+0.4*Math.sin(t*0.8+i);propsSpin(p,t+i);});
  PL.updateMatrixWorld(true);late(()=>{clouds(t,o.cs);if(o.lines)speedLines(t,o.lines);});}
// world centre of our ball turret (after skyWorld)
const TWC=()=>TU.ELV.getWorldPosition(V(0,0,0));
const TFW=()=>{const q=new THREE.Quaternion();TU.ELV.getWorldQuaternion(q);return V(0,0,1).applyQuaternion(q);};
// the gunner folded inside the ball: back on the rear wall, knees up, hands on the grips above his head
function gt(o){o=o||{};const c=PP.gt;pose(c,{pos:V(0,-1.38,-0.30),yaw:0,face:o.face||'n',sit:true,look:o.look||0,nod:o.nod||0});
  c.legL.rotation.x=-2.3;c.legR.rotation.x=-2.3;c.legL.rotation.z=0.12;c.legR.rotation.z=-0.12;c.body.rotation.x=-0.42+(o.lean||0);c.body.rotation.y=o.twist||0;
  const up=o.grip===false?0:1;c.armL.rotation.set(lerp(-0.5,-2.55,up),0,lerp(0.3,0.25,up));c.armR.rotation.set(lerp(-0.5,-2.55,up),0,lerp(-0.3,-0.25,up));
  if(o.arms)o.arms(c);c.sitting=true;c.used=true;}
// cutaway camera in front of the ball (guns frame the face)
function cutCam(a,b,x,type,o){o=o||{};const C=TWC(),F=TFW();const side=V(F.z,0,-F.x);
  const mk=(p)=>KP(C.clone().addScaledVector(F,p[0]).addScaledVector(side,p[1]).add(V(0,p[2],0)),C.clone().add(V(0,p[3]||0.15,0)),p[4]||42);
  mv(mk(a),mk(b),x,type||'drift');focusOn(C);}
function crewLine(t,o){o=o||{};rig('s',FX,0,30);PL2.visible=true;CHART.visible=true;SOCK.visible=true;SOCK.rotation.y=0.3*Math.sin(t*0.7);propsSpin(PL2,0,0);turSet(PL2.userData.TUR,0,0,false);
  const xs=[-12,-10.2,-8.4,-6.6,-4.0,-1.6,0.2,2.0,3.8];let ci=0;xs.forEach((x,i)=>{const p=V(FX+x,0,4.2);if(i===4){if(o.gunner!==false){const g=PP.gw;pose(g,{pos:p,yaw:yawTo(p,cam.position)*0.7,face:o.gface||'happy',arms:o.wave?'wave':'down',t});g.used=true;}return;}
    const c=PP.crew[ci++];if(!c)return;pose(c,{pos:p,yaw:yawTo(p,cam.position)*0.6,face:['n','sly','n','yuck','n','happy','n','sly'][ci-1],arms:(ci%3===0)?'hips':'down',nod:0.04*Math.sin(t*2+ci)});});
  const sp=V(FX+7.2,0,6.6);pose(PP.sgt,{pos:sp,yaw:mixYaw(sp,V(FX-4,0,4),cam.position,0.55),face:o.sface||'n',arms:'hold',armL:[-0.4,0,-0.2]});PP.clip.visible=true;
  late(()=>birds(t,FX,-10,22));}
function mixYaw(p,tg,cp,k){const a=yawTo(p,tg),b=yawTo(p,cp);let d=b-a;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return a+d*k;}
function cabin(t){rig('a',CX,0,14);CTUR.visible=true;CHUTE.visible=true;CSIGN.visible=true;WGUN.visible=true;WINLIGHT.visible=true;
  const p1=V(CX-1.1,0,-5);pose(PP.w1,{pos:p1,yaw:mixYaw(p1,V(CX-3,0,-5),cam.position,0.55),face:'sleep',arms:'hold',nod:0.15+0.05*Math.sin(t*1.3)});PP.w1.okBack=true;
  const p2=V(CX-0.9,0,5.2);pose(PP.w2,{pos:p2,yaw:yawTo(p2,cam.position),face:'happy',arms:'mouth',armR:[-2.0+0.2*Math.sin(t*3),0,0.35]});PP.bar.visible=true;}

// ---------------------------------------------------------------- 1: frame 1 — the hook gag: a gaming chair carousel where the turret should be
function gagState(t,g){skyWorld(t,{lines:24});TUR.visible=false;CHAIR.visible=true;const u=Math.max(0,g+0.3);
  CHAIR.userData.P.rotation.y=0.55+0.45*Math.sin(u*4.5);CHAIR.userData.P.position.x=0.6*Math.sin(u*4.5);CHAIR.userData.RGB.forEach((m,i)=>m.material.color.setHSL(frac(t*0.8+i*0.17),1,0.55));CHAIR.userData.MON.forEach((m,i)=>m.material.color.setHSL(frac(0.6+0.05*Math.sin(t*6+i)),0.9,0.5));
  const c=PP.gc;pose(c,{pos:V(0,-3.12,0.05),yaw:0,face:'happy',sit:true,arms:'hold',armL:[-1.1,0,0.1],armR:[-1.1+0.2*Math.sin(t*14),0,-0.1]});c.sitting=true;c.used=true;c.okFloat=true;
  PL.updateMatrixWorld(true);}
const GC=()=>CHAIR.userData.C.localToWorld(V(0,-1.9,0.2));
shot('1',0,1.5,'world','Klatka 1 (hook-gag): fotel gamingowy z RGB kręci się pod bombowcem jak karuzela',(t,lt)=>{gagState(t,lt);
  const c=GC();const A=KP(c.clone().add(V(5.6,-0.7,4.4)),c,46),B=KP(c.clone().add(V(4.4,-0.5,3.6)),c,46);mv(A,B,lt/1.1,'drift');
  if(lt>1.1){const C2=KP(c.clone().add(V(4.4,-0.5,3.6)),c.clone().add(V(-7,1,2)),46);mv(B,C2,(lt-1.1)/0.8,'whip');}focusOn(c);O.hook(HOOKTXT);},['FLOAT']);
// ---------------------------------------------------------------- 2: reality — the tight steel ball, the gunner folded (window close-up)
shot('2',1.5,cut(I.UNDER),'world','Rzeczywistość: ciasna stalowa kula, strzelec zwinięty, kolana przy uszach (zbliżenie przez okno)',(t,lt)=>{skyWorld(t);const d=cut(I.UNDER)-1.5;
  turSet(TUR,0.0,0.05,false);gt({face:'yuck',grip:true});TUR.updateMatrixWorld(true);
  const C=TWC();const W0=KP(C.clone().add(V(-6,2.2,6)),C.clone().add(V(-9,1,2)),46),A=KP(C.clone().add(V(0.35,-0.5,6.4)),C.clone().add(V(0,0.05,0)),40),B=KP(C.clone().add(V(0.25,-0.4,5.5)),C.clone().add(V(0,0.05,0)),40);
  if(lt<0.4)mv(W0,A,0.5+lt/0.4*0.5,'whip');else mv(A,B,(lt-0.4)/(d-0.4),'push');focusOn(C);if(t<2.1)O.hook(HOOKTXT);});
// ---------------------------------------------------------------- 3: "Under a bomber." — pull out from the ball to the whole plane
shot('3',cut(I.UNDER),cut(I.KNEES),'world','„Under a bomber.” – odjazd od kuli do całego bombowca w chmurach',(t,lt)=>{skyWorld(t,{lines:20});const d=cut(I.KNEES)-cut(I.UNDER);
  turSet(TUR,0,0.05,false);gt({face:'yuck'});TUR.updateMatrixWorld(true);const C=TWC();
  const A=KP(C.clone().add(V(1.6,-0.6,5.4)),C,40),B=KP(V(26,-16,34),V(0,-2,-2),40);mv(A,B,lt/d,'pull');CAMST.fd=lerp(5,46,sstep(0,1,lt/d));
  if(t>ws(I.BOMBER)-0.1)lab(V(0,2.6,10),'B-17',n('BOMBER'),1,kw(I.BOMBER,t));});
// ---------------------------------------------------------------- 4: "Knees up. Back curled." — cutaway (front half removed), push in
shot('4',cut(I.KNEES),cut(I.JOB),'world','„Knees up. Back curled.” – przekrój kuli od przodu, strzelec zwinięty',(t,lt)=>{skyWorld(t);const d=cut(I.JOB)-cut(I.KNEES);
  turSet(TUR,0,0.0,true);gt({face:'pain',lean:-0.04*Math.sin(t*3)});TUR.updateMatrixWorld(true);
  cutCam([6.0,1.3,0.6],[5.0,0.9,0.4],lt/d,'push');const C=TWC();
  if(t>ws(I.KNEES)-0.1)lab(C.clone().add(V(0.05,-0.2,0.35)),'KNEES',n('UP'),1,kw(I.KNEES,t));
  if(t>ws(I.BACK)-0.1)lab(C.clone().add(V(-0.2,0.2,-0.6)),'BACK',n('CURLED'),-1,kw(I.BACK,t));});
// ---------------------------------------------------------------- 5: "Job requirement?" — the crew line-up on the airfield, the sergeant with a clipboard
shot('5',cut(I.JOB),cut(I.BE),'world','„Job requirement?” – szereg wysokich lotników przed tablicą wzrostu, sierżant z podkładką',(t,lt)=>{const d=cut(I.BE)-cut(I.JOB);
  const W0=KP(V(FX+14,3.6,22),V(FX+20,4,8),46),A=KP(V(FX+8,3.6,19),V(FX-2,2.6,4),46),B=KP(V(FX+5,3.4,18),V(FX-3,2.5,4),46);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,B,(lt-0.36)/(d-0.36),'drift');crewLine(t,{gunner:true,gface:'n',sface:'sly'});focusOn(V(FX-2,2,4));
  if(t>ws(I.JOB)+0.1)lab(V(FX+7.2,3.6,6.6),'JOB',n('REQ.'),1,kw(I.JOB,t,-0.2));});
// ---------------------------------------------------------------- 6: "Be the shortest guy on the crew." — crane down to the short gunner, he waves; chart line TURRET MAX
shot('6',cut(I.BE),cut(I.THEBALL),'world','„Be the shortest guy on the crew.” – kamera zjeżdża do najniższego, on macha; linia TURRET MAX',(t,lt)=>{const d=cut(I.THEBALL)-cut(I.BE);
  const A=KP(V(FX-2.4,4.2,13),V(FX-4,3.0,3.6),44),B=KP(V(FX-3.0,2.2,9.6),V(FX-4,1.5,3.8),44);mv(A,B,lt/d,'crane');
  crewLine(t,{gunner:true,gface:t>ws(I.SHORTEST)?'happy':'n',wave:t>ws(I.SHORTEST)+0.2,sface:'happy'});focusOn(V(FX-4,1.4,4.2));
  if(t>ws(I.SHORTEST)-0.1)lab(V(FX-4,2.1,4.2),'SHORTEST',null,1,kw(I.SHORTEST,t));});

// ---------------------------------------------------------------- BLUEPRINTS (2D sheet). The ball in side section: front to the right, gunner folded, guns past the ears
const BPC=()=>{camSet(V(BX,6,30),V(BX,6,0),40);};
const BC=[50,30],BR=24;   // ball centre (sheet %) and radius (width %)
function sv(tag,a,par){return svgEl(tag,a,par||SVG);}
function bpBall(k,o){o=o||{};const c=Q(BC[0],BC[1]),r=BR*U;const g=sv('g',{transform:`rotate(${o.rot||0} ${c[0]} ${c[1]})`,opacity:k});
  // construction lines: axes through the centre, running past the circle
  sv('line',{x1:c[0]-r*1.32,y1:c[1],x2:c[0]+r*1.32,y2:c[1],stroke:'#fff','stroke-width':0.25*U,'stroke-dasharray':`${2*U} ${1*U}`,opacity:0.5},g);
  sv('line',{x1:c[0],y1:c[1]-r*1.25,x2:c[0],y2:c[1]+r*1.25,stroke:'#fff','stroke-width':0.25*U,'stroke-dasharray':`${2*U} ${1*U}`,opacity:0.5},g);
  const L=2*PI*r;sv('circle',{cx:c[0],cy:c[1],r,fill:'#1a477e',stroke:'#fff','stroke-width':0.8*U,'stroke-dasharray':L,'stroke-dashoffset':L*(1-sstep(0,0.8,o.draw==null?1:o.draw))},g);
  sv('circle',{cx:c[0],cy:c[1],r:r-1.4*U,fill:'none',stroke:'#fff','stroke-width':0.25*U,opacity:0.5},g);
  // hatching of the shell section (top-left arc)
  for(let i=0;i<14;i++){const a=PI*1.05+i/14*PI*0.7;const x0=c[0]+Math.cos(a)*(r-1.4*U),y0=c[1]+Math.sin(a)*(r-1.4*U);sv('line',{x1:x0,y1:y0,x2:x0+1.2*U,y2:y0-1.2*U,stroke:'#fff','stroke-width':0.2*U,opacity:0.6},g);}
  if(o.man!==false)bpMan(g,c,o);
  // guns: receivers beside the head, barrels out to the right (through the shell)
  const gy=c[1]-7*U;const gk=o.guns==null?1:o.guns;if(gk>0){sv('rect',{x:c[0]-4*U,y:gy-1.6*U,width:12*U,height:3.2*U,fill:'#1a477e',stroke:o.gunRed?'#ff4a3a':'#fff','stroke-width':0.5*U,opacity:gk},g);
    sv('line',{x1:c[0]+8*U,y1:gy,x2:c[0]+8*U+(r+12*U)*gk,y2:gy,stroke:o.gunRed?'#ff4a3a':'#fff','stroke-width':1.1*U,'stroke-linecap':'round'},g);}
  // the window (front) and the sight hanging between the feet
  sv('path',{d:`M${c[0]+r*Math.cos(-0.45)},${c[1]+r*Math.sin(-0.45)} A${r},${r} 0 0 1 ${c[0]+r*Math.cos(0.55)},${c[1]+r*Math.sin(0.55)}`,fill:'none',stroke:'#9fc2ea','stroke-width':1.3*U,opacity:0.9},g);
  if(o.sight!==false){sv('line',{x1:c[0]+10*U,y1:c[1]-r+1.6*U,x2:c[0]+10*U,y2:c[1]-1*U,stroke:'#fff','stroke-width':0.4*U},g);sv('rect',{x:c[0]+8*U,y:c[1]-1*U,width:4*U,height:3*U,fill:o.sightRed?'#ff4a3a':'#1a477e',stroke:'#fff','stroke-width':0.4*U},g);}
  return g;}
// the folded gunner (side view, facing right): head under the guns, back on the rear wall, knees up, feet on the front wall
function bpMan(g,c,o){const u=U,P2=(x,y)=>`${c[0]+x*u},${c[1]+y*u}`;const st={fill:'#1a477e',stroke:'#fff','stroke-width':0.5*u,'stroke-linejoin':'round'};
  sv('polygon',Object.assign({points:[P2(-14,10),P2(-16,-2),P2(-8,-4),P2(-5,9)].join(' ')},st),g);            // torso (back curled)
  sv('rect',Object.assign({x:c[0]-14*u,y:c[1]-13*u,width:9*u,height:9*u,transform:`rotate(-18 ${c[0]-9.5*u} ${c[1]-8.5*u})`},st),g);   // head
  sv('polygon',Object.assign({points:[P2(-12,8),P2(-5,10),P2(5,-2),P2(1,-5)].join(' ')},st),g);              // thigh up
  sv('polygon',Object.assign({points:[P2(1,-5),P2(5,-2),P2(16,9),P2(13,11)].join(' ')},st),g);              // shin down to the front wall
  sv('rect',Object.assign({x:c[0]+12.5*u,y:c[1]+9*u,width:6*u,height:2.4*u,transform:`rotate(40 ${c[0]+15*u} ${c[1]+10*u})`},st),g);         // boot
  if(o.arms!==false){sv('polygon',Object.assign({points:[P2(-10,-2),P2(-7,-3),P2(0,-15),P2(-3,-16)].join(' ')},st),g);sv('rect',Object.assign({x:c[0]-2.6*u,y:c[1]-19*u,width:4*u,height:4*u},st),g);}}
function note(txt,x,y,k,red){const d=O.dim(txt,Q(x,y)[0],Q(x,y)[1],red);d.style.fontFamily='var(--f-pix)';d.style.fontSize='3.8cqw';d.style.opacity=k;return d;}
function rarc(a0,a1,k,rr){const c=Q(BC[0],BC[1]);if(k<=0)return;O.arc(c[0],c[1],(rr||BR+5)*U,a0,lerp(a0,a1,k),'#ff4a3a',1.0);}
shot('7',cut(I.THEBALL),cut(I.NO),'bp','FIG. 1: kula w przekroju, wymiar ok. 1 m; stempel 1 METER',(t,lt)=>{BPC();O.fig('1','THE BALL');
  const k=sstep(0,0.5,lt);bpBall(1,{draw:k,man:lt>0.35,guns:sstep(0.3,0.7,lt)});
  const c=Q(BC[0],BC[1]),y=c[1]+(BR+5)*U;const kd=sstep(ws(I.ABOUT=I.THEBALL+3)-0.1,ws(I.METER),t);
  if(kd>0)O.dimLine([c[0]-BR*U,y],[c[0]+BR*U,y],kd,'≈ '+n('1')+' M');
  if(t>ws(I.WIDE)+0.1)O.stamp(`${n('1')} METER`,sstep(ws(I.WIDE)+0.1,ws(I.WIDE)+0.25,t));});
// ---------------------------------------------------------------- 8: "No room for a parachute." — cabin cutaway: the gunner tries to push his parachute into the hatch, it pops back out
shot('8',cut(I.NO),cut(I.THAT),'world','„No room for a parachute.” – w kabinie strzelec wpycha spadochron do włazu, spadochron wyskakuje (boing)',(t,lt)=>{cabin(t);const d=cut(I.THAT)-cut(I.NO);
  turSet(CTUR,0,PI/2,false);CTUR.userData.DOOR.rotation.x=-1.9;
  const A=KP(V(CX+7.2,2.6,3.0),V(CX-0.2,1.0,0.2),44),B=KP(V(CX+6.2,2.3,2.4),V(CX-0.2,1.0,0.3),44);mv(A,B,lt/d,'drift');
  const tb=ws(I.PARACHUTE)+0.1,e=t-tb;const pop=e>0?Math.abs(Math.sin(Math.min(e,0.9)*7))*Math.exp(-e*3)*0.6:0;const push=sstep(ws(I.NO),tb,t);
  const p=V(CX+0.2,0,1.5);pose(PP.gw,{pos:p,yaw:yawTo(p,cam.position),face:e>0?'angry':'n',arms:'carry',armL:[-1.45+0.6*push,0,0.18],armR:[-1.45+0.6*push,0,-0.18]});PP.gw.used=true;PP.chute.visible=true;
  PP.chute.position.set(0,-0.35*push+pop*2.0,0);focusOn(V(CX,1.2,0.8));
  if(t>ws(I.PARACHUTE)-0.1)lab(V(CX+0.2,1.6,2.0),'PARACHUTE',null,1,kw(I.PARACHUTE,t));});
// ---------------------------------------------------------------- 9: "That stayed upstairs." — crane up to the parachute on its hook; the gunner waves it goodbye
shot('9',cut(I.THAT),cut(I.POINT),'world','„That stayed upstairs.” – spadochron na haku w kabinie, strzelec mu macha',(t,lt)=>{cabin(t);const d=cut(I.POINT)-cut(I.THAT);
  turSet(CTUR,0,PI/2,false);CTUR.userData.DOOR.rotation.x=-1.9;CHUTE.rotation.x=0.12*Math.sin(t*2.2);
  const A=KP(V(CX+5.8,1.6,1.8),V(CX-1.2,1.4,-0.6),44),B=KP(V(CX+5.2,3.4,1.2),V(CX-1.6,2.6,-1.2),44);mv(A,B,lt/d,'crane');
  const p=V(CX+0.4,0,-0.1);pose(PP.gw,{pos:p,yaw:mixYaw(p,V(CX-2,2,-1.6),cam.position,0.9),face:'sad',arms:'wave',t});PP.gw.used=true;focusOn(V(CX-1.8,2.2,-1.6));
  if(t>ws(I.UPSTAIRS)-0.1)lab(V(CX-1.8,1.9,-1.6),'UPSTAIRS',null,1,kw(I.UPSTAIRS,t));});
// ---------------------------------------------------------------- 10: "Point the guns straight down." — under the plane: the empty ball tips until the guns point at the ground
shot('10',cut(I.POINT),cut(I.CLIMB),'world','„Point the guns straight down.” – pod samolotem pusta kula obraca się lufami w dół',(t,lt)=>{skyWorld(t);const d=cut(I.CLIMB)-cut(I.POINT);
  const el=PI/2*sstep(ws(I.POINT)+0.1,ws(I.DOWN)+0.2,t);turSet(TUR,0,el,false);TUR.updateMatrixWorld(true);const C=V(0,-3.3+BOB,-3);
  const W0=KP(V(-14,-8,24),V(-20,-6,2),46),A=KP(V(9.5,-6.4,9.5),C.clone().add(V(0,-0.8,0)),42),B=KP(V(8.6,-6.0,8.4),C.clone().add(V(0,-0.8,0)),42);
  if(lt<0.36)mv(W0,A,0.5+lt/0.36*0.5,'whip');else mv(A,B,(lt-0.36)/(d-0.36),'drift');focusOn(C);
  if(t>ws(I.DOWN)-0.05)lab(C.clone().add(V(0,-2.6,1.0)),'GUNS',n('DOWN'),1,kw(I.DOWN,t,0.05));});
// ---------------------------------------------------------------- 11: "Climb in. Lock the door." — cabin: the gunner lowers himself through the hatch, the door closes, click
shot('11',cut(I.CLIMB),cut(I.THEN),'world','„Climb in. Lock the door.” – strzelec wchodzi przez właz do kuli, drzwiczki się zamykają (klik)',(t,lt)=>{cabin(t);const d=cut(I.THEN)-cut(I.CLIMB);
  turSet(CTUR,0,PI/2,false);const kin=sstep(ws(I.CLIMB),ws(I.LOCK)-0.1,t),kd=sstep(ws(I.LOCK),ws(I.DOOR)+0.2,t);CTUR.userData.DOOR.rotation.x=lerp(-1.9,0,kd);
  const A=KP(V(CX+4.6,3.0,3.6),V(CX,0.4,0.3),44),B=KP(V(CX+4.0,2.2,3.0),V(CX,0.0,0.3),44);mv(A,B,lt/d,'push');
  const p=V(CX,lerp(0,-1.55,kin),0.6);pose(PP.gw,{pos:p,yaw:yawTo(p,cam.position),face:kd>0.6?'happy':'n',arms:'up'});PP.gw.used=true;PP.gw.okFloat=true;PP.gw.root.visible=kd<0.85;
  focusOn(V(CX,0.2,0.4));if(t>ws(I.LOCK)-0.1)lab(V(CX,0.2,0.3),'LOCK',n('CLICK'),1,kw(I.LOCK,t));},['FLOAT']);
// ---------------------------------------------------------------- 12: "Then the ball swings you under the plane." — the ball turns guns-level again, now with him inside (orbit)
shot('12',cut(I.THEN),cut(I.NOW),'world','„Then the ball swings you under the plane.” – kula wraca do poziomu ze strzelcem w środku (orbita)',(t,lt)=>{skyWorld(t);const d=cut(I.NOW)-cut(I.THEN);
  const k=sstep(ws(I.SWINGS)-0.1,ws(I.PLANE)+0.1,t);turSet(TUR,0,PI/2*(1-k),false);gt({face:k>0.2&&k<0.95?'shock':'yuck'});TUR.updateMatrixWorld(true);const C=V(0,-3.3+BOB,-3);
  orbit(C,7.4,0.95,0.35,-1.2,lt/d,42,V(0,0.0,0));focusOn(C);},['FLOAT']);   // ball tipped guns-down: he lies on the rear wall
// ---------------------------------------------------------------- 13: "Now aim two machine guns." — straight on: the face behind the window, a gun on each side
shot('13',cut(I.NOW),cut(I.FOLDED),'world','„Now aim two machine guns.” – na wprost: twarz za szybą, lufa z każdej strony',(t,lt)=>{skyWorld(t);const d=cut(I.FOLDED)-cut(I.NOW);
  turSet(TUR,0,0,false);gt({face:'n'});TUR.updateMatrixWorld(true);cutCam([7.2,0.8,-0.2,0.1,38],[6.0,0.6,-0.1,0.1,38],lt/d,'push');const C=TWC();
  if(t>ws(I.TWO)-0.1)lab(C.clone().add(V(0.78,0.32,2.4)),n('2')+'× .50',n('GUNS'),1,kw(I.TWO,t));});
// ---------------------------------------------------------------- 14: "Folded like a lawn chair." — cutaway; a folded lawn chair pops up next to him for comparison
const LAWN=new THREE.Group();scene.add(LAWN);WORLDONLY.push(LAWN);
{const c1='#d9c27a',c2='#3a8f6a';B(LAWN,0.08,1.4,0.08,c1,-0.4,0,0,0.5);B(LAWN,0.08,1.4,0.08,c1,0.4,0,0,0.5);B(LAWN,0.08,1.4,0.08,c1,-0.4,0,0,-0.5);B(LAWN,0.08,1.4,0.08,c1,0.4,0,0,-0.5);
  for(let i=0;i<6;i++)B(LAWN,0.8,0.08,0.06,i%2?c2:'#e9e4d6',0,-0.5+i*0.2,0.08+(i<3?-0.1:0.1)*0.0);}
shot('14',cut(I.FOLDED),cut(I.ENEMY),'world','„Folded like a lawn chair.” – przekrój; obok wyskakuje złożony leżak do porównania',(t,lt)=>{skyWorld(t);const d=cut(I.ENEMY)-cut(I.FOLDED);
  turSet(TUR,0,0,true);gt({face:'sad'});TUR.updateMatrixWorld(true);cutCam([6.2,-1.2,0.5],[5.4,-0.9,0.3],lt/d,'drift');const C=TWC();
  const k=sstep(ws(I.LAWN)-0.2,ws(I.LAWN)+0.1,t);LAWN.visible=k>0;{const F=TFW(),SD=V(F.z,0,-F.x);LAWN.position.copy(C).addScaledVector(F,2.0).addScaledVector(SD,-0.8).add(V(0,-0.7+0.12*Math.sin(t*3),0));}LAWN.scale.setScalar(0.01+0.6*k*(1+0.15*Math.sin(Math.min(1,k)*PI)));LAWN.rotation.set(0,0.5,0.15*Math.sin(t*2));
});
// ---------------------------------------------------------------- 15: "Enemy fighters attack from any direction." — wide orbit, three fighters come in from three sides (arrows)
const FPATH=[[V(-90,40,20),V(-14,12,8)],[V(100,0,30),V(18,-4,10)],[V(10,-80,40),V(2,-16,14)]];
function fighters(t,t0,o){o=o||{};FIG.forEach((f,i)=>{const [a,b]=FPATH[i];const u=clamp((t-t0-i*0.25)/2.4,0,1.1);f.visible=true;const p=a.clone().lerp(b,u);f.position.copy(p);f.lookAt(b.clone().add(b.clone().sub(a)));f.rotateZ(0.4*Math.sin(t*1.3+i));f.userData.pr.rotation.z=t*40;});}
shot('15',cut(I.ENEMY),cut(I.TURN),'world','„Enemy fighters attack from any direction.” – szeroka orbita, trzy myśliwce nadlatują z trzech stron (strzałki)',(t,lt)=>{skyWorld(t,{lines:16});const d=cut(I.TURN)-cut(I.ENEMY);
  turSet(TUR,0.6*Math.sin(t*2),0.1,false);gt({face:'shock'});fighters(t,cut(I.ENEMY)-0.6);const C=V(0,-2,-2);orbit(C,78,0.5,0.2,6,lt/d,48);focusOn(C);
  late(()=>{FIG.forEach((f,i)=>{if(t<ws(I.FIGHTERS)+i*0.3)return;const p=P(f.position),q=P(C);const k=sstep(ws(I.FIGHTERS)+i*0.3,ws(I.FIGHTERS)+i*0.3+0.4,t);if(!isFinite(p[0]))return;O.arrow(p,[lerp(p[0],q[0],0.55),lerp(p[1],q[1],0.55)],'#ff4a3a',1.0,k);});});
  if(t>ws(I.ANY)-0.1){const c=O.cnt([['FROM',n('360°')]]);c.style.opacity=kw(I.ANY,t);}});
// ---------------------------------------------------------------- 16: "Turn your head? No room." — cutaway: he turns his head, bonk on the gun
shot('16',cut(I.TURN),cut(I.TURN2),'world','„Turn your head? No room.” – przekrój: obraca głowę, „bonk” o karabin',(t,lt)=>{skyWorld(t);const d=cut(I.TURN2)-cut(I.TURN);
  turSet(TUR,0,0,true);const tb=ws(I.NOR),e=t-tb;const look=t<tb?0.55*sstep(ws(I.TURN),tb,t):0.55*Math.max(0,Math.cos(Math.min(e,0.6)*9))*Math.exp(-e*4);
  gt({face:e>0?'pain':'n',look});TUR.updateMatrixWorld(true);cutCam([5.6,0.9,0.5],[4.9,0.6,0.4],lt/d,'push');const C=TWC();
  if(e>0&&e<0.5)late(()=>{for(let i=0;i<5;i++){const a=i/5*PI*2+t*6;putQ(SPK,C.clone().add(V(0.5+Math.cos(a)*0.3,0.55+Math.sin(a)*0.3,0.2)),QI,0.06,0.06,0.06,'#ffe27a');}});
  if(t>ws(I.HEAD)-0.1)lab(C.clone().add(V(0.0,0.35,0.0)),'HEAD',n('360°?'),1,kw(I.HEAD,t));},['BACK']);
// ---------------------------------------------------------------- 17: "Turn your body? Nope. No room either." — orbit; he twists, stuck, sweat
shot('17',cut(I.TURN2),cut(I.HERES),'world','„Turn your body? Nope. No room either.” – orbita; próbuje się obrócić, utknął, pot',(t,lt)=>{skyWorld(t);const d=cut(I.HERES)-cut(I.TURN2);
  turSet(TUR,0,0,true);const tw=0.18*Math.sin(t*13)*sstep(ws(I.BODY),ws(I.NOPE),t)*(1-sstep(ws(I.NOPE)+0.4,ws(I.EITHER),t));
  gt({face:t>ws(I.NOPE)?'sad':'angry',twist:tw});TUR.updateMatrixWorld(true);const C=TWC();const F=TFW();
  const a0=Math.atan2(F.x,F.z);orbit(C,5.6,a0+0.42,a0-0.22,0.6,lt/d,42,V(0,0.1,0));focusOn(C);
  if(t>ws(I.NOPE)-0.1)late(()=>O.sweat(C.clone().add(V(0,1.05,-0.1)),t));});

// ---------------------------------------------------------------- 18: FIG. 2 "Here's the trick: you don't aim the guns." — guns bolted to the ball (red bolts), a swivel arc crossed out
shot('18',cut(I.HERES),cut(I.YOU),'bp','FIG. 2: karabiny przykręcone do kuli; łuk „obrotu karabinu” przekreślony',(t,lt)=>{BPC();O.fig('2','THE TRICK');bpBall(1,{draw:1});
  const c=Q(BC[0],BC[1]);const gy=c[1]-7*U;
  [0,1].forEach(i=>{const k=sstep(ws(I.TRICK)+i*0.25,ws(I.TRICK)+i*0.25+0.2,t);sv('circle',{cx:c[0]+(i?6:-2)*U,cy:gy,r:1.4*U,fill:'#ff4a3a',opacity:k});});
  const ka=sstep(ws(I.AIMG)-0.2,ws(I.AIMG)+0.2,t);if(ka>0){const px=c[0]+8*U;O.arc(px,gy,20*U,-0.5,lerp(-0.5,0.5,ka),'#ffffff',0.6);}
  const kx=sstep(ws(I.GUNS+31)-0.1,ws(I.GUNS+31)+0.15,t);if(kx>0){const m=[c[0]+30*U,gy];O.line([m[0]-4*U,m[1]-4*U],[m[0]+4*U,m[1]+4*U],'#ff4a3a',1.2).setAttribute('opacity',kx);O.line([m[0]-4*U,m[1]+4*U],[m[0]+4*U,m[1]-4*U],'#ff4a3a',1.2).setAttribute('opacity',kx);}
  note('BOLTED',BC[0]+4,BC[1]-22,sstep(ws(I.TRICK)+0.3,ws(I.TRICK)+0.6,t));});
// ---------------------------------------------------------------- 19: FIG. 2 "You aim the ball." — the whole ball turns, guns follow; stamp AIM = BALL
shot('19',cut(I.YOU),cut(I.TWOH),'bp','FIG. 2: cała kula się obraca, karabiny razem z nią; stempel AIM = BALL',(t,lt)=>{BPC();O.fig('2','THE TRICK');
  const k=sstep(ws(I.AIMB)-0.1,ws(I.BALL2)+0.3,t);const rot=-28*Math.sin(k*PI*1.5);bpBall(1,{draw:1,rot,gunRed:true});rarc(-0.4,0.4,k);
  if(t>ws(I.BALL2)+0.25)O.stamp(`AIM = BALL`,sstep(ws(I.BALL2)+0.25,ws(I.BALL2)+0.4,t));});
// ---------------------------------------------------------------- 20: "Two handles above your head." — cutaway, hands up on the two grips
shot('20',cut(I.TWOH),cut(I.PUSH),'world','„Two handles above your head.” – przekrój, ręce w górze na dwóch uchwytach',(t,lt)=>{skyWorld(t);const d=cut(I.PUSH)-cut(I.TWOH);
  turSet(TUR,0,0,true);gt({face:'sly',nod:-0.15});TUR.updateMatrixWorld(true);cutCam([5.0,-0.7,0.55,0.45],[4.5,-0.6,0.5,0.45],lt/d,'push');const C=TWC();
  if(t>ws(I.HANDLES)-0.1)lab(TU.GRIP.localToWorld(V(0.4,-0.3,0)),'HANDLES',n('×2'),1,kw(I.HANDLES,t));});
// ---------------------------------------------------------------- 21: "Push them, and the whole ball spins." — outside: the ball spins all the way round (orbit, speed lines)
shot('21',cut(I.PUSH),cut(I.PULL),'world','„Push them, and the whole ball spins.” – kula obraca się dookoła (360°)',(t,lt)=>{skyWorld(t,{lines:18});const d=cut(I.PULL)-cut(I.PUSH);
  const k=sstep(ws(I.WHOLE)-0.2,ws(I.SPINS)+0.4,t);turSet(TUR,k*PI*2,0.05,false);gt({face:k>0.1&&k<0.95?'happy':'n'});TUR.updateMatrixWorld(true);const C=V(0,-3.3+BOB,-3);
  orbit(C,8.8,-0.9,-0.4,-1.6,lt/d,42);focusOn(C);
  if(k>0.02){const c=O.cnt([['SPIN',n(Math.round(k*360)+'°')]]);}},['BACK']);   // the ball turns a full circle: his back passes the lens for a moment
// ---------------------------------------------------------------- 22: FIG. 3 "Pull them, and it tips straight down." — elevation 0° → 90°
shot('22',cut(I.PULL),cut(I.THEG),'bp','FIG. 3: pociągnij – kula przechyla się od 0° do 90° (lufy w dół)',(t,lt)=>{BPC();O.fig('3','TILT');
  const k=sstep(ws(I.TIPS)-0.2,ws(I.DOWN2)+0.2,t);bpBall(1,{draw:1,rot:90*k,gunRed:true});rarc(-0.3,-0.3+PI/2*k,k,BR+16);
  const c=Q(BC[0],BC[1]);O.line([c[0]+BR*U,c[1]],[c[0]+(BR+20)*U,c[1]],'#ffffff',0.4);note(n('0°'),BC[0]+BR+18,BC[1]-2.5,sstep(0,0.3,lt));
  if(k>0.9){note(n('90°'),BC[0]+6,BC[1]+BR+13,sstep(0.9,1,k),true);}});
// ---------------------------------------------------------------- 23: "The guns sit right beside your ears." — cutaway close on the head between the guns; a test burst, he winces
shot('23',cut(I.THEG),cut(I.THES),'world','„The guns sit right beside your ears.” – zbliżenie: głowa między karabinami, krótka seria, grymas',(t,lt)=>{skyWorld(t);const d=cut(I.THES)-cut(I.THEG);
  turSet(TUR,0,0,true);const fire=t>ws(I.EARS)-0.05&&t<ws(I.EARS)+0.45;gt({face:fire?'pain':'n',grip:true});TUR.updateMatrixWorld(true);cutCam([5.4,0.2,0.5,0.35,38],[4.8,0.15,0.45,0.35,38],lt/d,'push');const C=TWC();
  if(fire)late(()=>{[-1,1].forEach(s=>{const m=TU.GUNS.localToWorld(V(s*0.78,0.32,3.0));for(let i=0;i<4;i++)putQ(SPK,m.clone().add(V((hs(i+t*50)-0.5)*0.4,(hs(i*3+t*40)-0.5)*0.4,0.3)),QI,0.18,0.18,0.18,i%2?'#fff2a0':'#ffb84a');});});
  if(t>ws(I.BESIDE)-0.1)lab(TU.GUNS.localToWorld(V(0.78,0.32,0.4)),'GUN',null,1,kw(I.BESIDE,t));
  if(t>ws(I.EARS)-0.1)lab(C.clone().add(V(-0.35,0.35,0.05)),'EAR',null,-1,kw(I.EARS,t));},['BACK']);
// ---------------------------------------------------------------- 24: "The sight hangs between your feet." — low cutaway angle, the reflector sight glows between his boots
shot('24',cut(I.THES),cut(I.AND),'world','„The sight hangs between your feet.” – celownik świeci między butami',(t,lt)=>{skyWorld(t);const d=cut(I.AND)-cut(I.THES);
  turSet(TUR,0,0,true);gt({face:'sly'});TU.SGL.material.opacity=0.55+0.3*Math.sin(t*6);TUR.updateMatrixWorld(true);cutCam([5.0,1.2,-0.6,-0.1],[4.4,1.0,-0.4,0.0],lt/d,'drift');
  if(t>ws(I.SIGHT)-0.1)lab(TU.SIGHT.localToWorld(V(0,-0.78,0)),'SIGHT',null,1,kw(I.SIGHT,t));
  if(t>ws(I.FEET)-0.1)lab(TU.PEDAL.localToWorld(V(0.3,0.1,0)),'FEET',null,-1,kw(I.FEET,t));});
// ---------------------------------------------------------------- 25: FIG. 4 "And your left foot? It sets the range." — pedal + the reticle ring changes size
shot('25',cut(I.AND),cut(I.HANDS),'bp','FIG. 4: lewa stopa na pedale, pierścień celownika zmienia rozmiar (zasięg)',(t,lt)=>{BPC();O.fig('4','RANGE');
  const c=Q(50,22);const kp=sstep(ws(I.SETS)-0.1,ws(I.RANGE)+0.3,t);const press=Math.sin(kp*PI*2)*0.5+0.5*kp;
  // the sight glass with its ring and a target plane silhouette
  sv('rect',{x:c[0]-24*U,y:c[1]-14*U,width:48*U,height:28*U,fill:'#1a477e',stroke:'#fff','stroke-width':0.7*U,rx:2*U});
  sv('line',{x1:c[0]-24*U,y1:c[1],x2:c[0]+24*U,y2:c[1],stroke:'#fff','stroke-width':0.25*U,'stroke-dasharray':`${2*U} ${1*U}`,opacity:0.5});sv('line',{x1:c[0],y1:c[1]-14*U,x2:c[0],y2:c[1]+14*U,stroke:'#fff','stroke-width':0.25*U,'stroke-dasharray':`${2*U} ${1*U}`,opacity:0.5});
  const rr=lerp(11,5,press)*U;sv('circle',{cx:c[0],cy:c[1],r:rr,fill:'none',stroke:'#ff4a3a','stroke-width':0.9*U});sv('circle',{cx:c[0],cy:c[1],r:0.8*U,fill:'#ff4a3a'});
  const fs=lerp(1.0,0.45,press);sv('path',{d:`M${c[0]-9*U*fs},${c[1]} L${c[0]+9*U*fs},${c[1]} M${c[0]},${c[1]-1.5*U*fs} L${c[0]},${c[1]+1.5*U*fs} M${c[0]-3*U*fs},${c[1]+5*U*fs} L${c[0]+3*U*fs},${c[1]+5*U*fs} M${c[0]},${c[1]} L${c[0]},${c[1]+5*U*fs}`,stroke:'#ffffff','stroke-width':0.9*U,'stroke-linecap':'round',fill:'none'});
  // the pedal under the left boot
  const pd=Q(34,45);const ang=-12+18*press;sv('g',{transform:`rotate(${ang} ${pd[0]} ${pd[1]})`}).innerHTML=`<rect x="${pd[0]-9*U}" y="${pd[1]-1.4*U}" width="${18*U}" height="${2.8*U}" fill="#1a477e" stroke="#fff" stroke-width="${0.5*U}"/><polygon points="${pd[0]-7*U},${pd[1]-1.4*U} ${pd[0]+6*U},${pd[1]-1.4*U} ${pd[0]+7*U},${pd[1]-7*U} ${pd[0]-2*U},${pd[1]-9*U} ${pd[0]-7*U},${pd[1]-6*U}" fill="#1a477e" stroke="#fff" stroke-width="${0.5*U}"/>`;
  sv('circle',{cx:pd[0]-9*U,cy:pd[1],r:1.0*U,fill:'none',stroke:'#fff','stroke-width':0.4*U});
  if(kp>0)O.arrow([pd[0]+12*U,pd[1]],[c[0]+15*U,c[1]+16*U],'#ff4a3a',0.8,sstep(0,0.5,kp));
  note('LEFT FOOT',30,52,kw(I.LEFT,t));if(t>ws(I.RANGE)-0.1)O.stamp('RANGE',sstep(ws(I.RANGE)-0.1,ws(I.RANGE)+0.1,t));});
// ---------------------------------------------------------------- 26: FIG. 4 "Hands steer. Foot measures." — two rows: HANDS → STEER, FOOT → RANGE (red arrows)
shot('26',cut(I.HANDS),cut(I.THUMBS),'bp','FIG. 4: dwa rzędy – RĘCE → STER, STOPA → ZASIĘG',(t,lt)=>{BPC();O.fig('4','RANGE');
  [[I.HANDS,'HANDS','STEER',18],[I.FOOT2,'FOOT','RANGE',34]].forEach(([wi,a,b,y],i)=>{const k=kw(wi,t,0.2);if(k<=0)return;
    const p=Q(16,y),q=Q(62,y);sv('rect',{x:p[0]-12*U,y:p[1]-6*U,width:30*U,height:12*U,fill:'#1a477e',stroke:'#fff','stroke-width':0.5*U,opacity:k});const d1=O.dim(a,p[0]+3*U,p[1]);d1.style.fontFamily='var(--f-pix)';d1.style.opacity=k;
    O.arrow([p[0]+19*U,p[1]],[q[0]-13*U,q[1]],'#ff4a3a',1.0,k);sv('rect',{x:q[0]-12*U,y:q[1]-6*U,width:30*U,height:12*U,fill:'none',stroke:'#fff','stroke-width':0.5*U,'stroke-dasharray':`${1.5*U} ${1*U}`,opacity:k});const d2=O.dim(b,q[0]+3*U,q[1]);d2.style.fontFamily='var(--f-pix)';d2.style.opacity=k;});
  note('1',4,18,kw(I.HANDS,t,0.2),true);note('2',4,34,kw(I.FOOT2,t,0.2),true);});
// ---------------------------------------------------------------- 27: "Thumbs fire." — outside: a burst of tracers, the fighter jinks away puffing smoke (cartoon)
shot('27',cut(I.THUMBS),cut(I.BASIC),'world','„Thumbs fire.” – seria smugowa, myśliwiec robi unik i ucieka z dymkiem',(t,lt)=>{skyWorld(t,{lines:14});const d=cut(I.BASIC)-cut(I.THUMBS);
  turSet(TUR,-0.5,0.12,false);gt({face:'angry'});TUR.updateMatrixWorld(true);const C=TWC();const F=TFW();
  const f=FIG[0];f.visible=true;const e=t-ws(I.FIRE);const fp=C.clone().addScaledVector(F,48).add(V(0,-2.5+(e>0?e*6:0),0)).add(V(e>0?e*e*30:0,0,0));f.position.copy(fp);f.lookAt(C);f.rotateZ(e>0?1.0:0.2);f.userData.pr.rotation.z=t*40;
  const SD=V(F.z,0,-F.x);const A=KP(C.clone().addScaledVector(F,18).addScaledVector(SD,-24).add(V(0,-7,0)),C.clone().addScaledVector(F,40).add(V(0,-3,0)),48),B=KP(C.clone().addScaledVector(F,20).addScaledVector(SD,-22).add(V(0,-6.5,0)),C.clone().addScaledVector(F,40).add(V(0,-3,0)),48);mv(A,B,lt/d,'drift');focusOn(C.clone().addScaledVector(F,8));
  late(()=>{if(t>ws(I.THUMBS)&&t<ws(I.FIRE)+0.6)[-1,1].forEach((s,i)=>tracers(t,TU.GUNS.localToWorld(V(s*0.78,0.32,3.0)),F,6,i*0.5));if(e>0)puffSmoke(t,fp,10,3);});
  if(t>ws(I.FIRE)-0.1)lab(C.clone().add(V(0,0.9,0)),'THUMBS',n('FIRE'),1,kw(I.FIRE,t));},['BACK']);
// ---------------------------------------------------------------- 28: "Basically a gaming chair." — callback to the gag (held through the comic pause)
shot('28',cut(I.BASIC),cut(I.WITHOUT),'world','„Basically a gaming chair.” – powrót gagu: fotel gamingowy, strzelec zadowolony (pauza komediowa)',(t,lt)=>{gagState(t,0.4+lt*0.6);const c=GC();
  const A=KP(c.clone().add(V(5.2,-0.6,4.0)),c,44),B=KP(c.clone().add(V(4.6,-0.5,3.5)),c,44);mv(A,B,lt/2,'drift');focusOn(c);
  if(t>PZ[0])PP.gc.face('n');},['FLOAT']);
// ---------------------------------------------------------------- 29: "Without the chair." — hard cut: the folded gunner, deadpan, looking straight at us
shot('29',cut(I.WITHOUT),cut(I.ENG),'world','„Without the chair.” – ostre cięcie: zwinięty strzelec, kamienna twarz, patrzy w kamerę',(t,lt)=>{skyWorld(t);const d=cut(I.ENG)-cut(I.WITHOUT);
  turSet(TUR,0,0,true);gt({face:'n'});TUR.updateMatrixWorld(true);cutCam([5.4,0.0,0.3],[5.25,0.0,0.3],lt/d,'drift');});
// ---------------------------------------------------------------- 30: "Engineers. Masters of tiny spaces." — field: the engineer measures the gunner with a tape, proud
shot('30',cut(I.ENG),cut(I.WORST),'world','„Engineers. Masters of tiny spaces.” – inżynier mierzy strzelca taśmą, dumny',(t,lt)=>{rig('s',FX,0,30);PL2.visible=true;CHART.visible=true;SOCK.visible=true;turSet(PL2.userData.TUR,0,0,false);const d=cut(I.WORST)-cut(I.ENG);
  const gp=V(FX-3.4,0,4.2),ep=V(FX-5.6,0,4.8);
  pose(PP.gw,{pos:gp,yaw:yawTo(gp,cam.position)*0.8,face:'sad',arms:'down'});PP.gw.used=true;
  pose(PP.eng,{pos:ep,yaw:mixYaw(ep,gp,cam.position,0.6),face:t>ws(I.MASTERS)?'happy':'sly',arms:'point',aim:0.3});PP.tape.visible=true;
  const A=KP(V(FX+3.6,3.2,17),V(FX-3.0,1.8,4.4),44),B=KP(V(FX+2.6,2.9,15.4),V(FX-3.0,1.7,4.4),44);mv(A,B,lt/d,'push');focusOn(V(FX-3.2,1.6,4.4));
  late(()=>{const a=PP.eng.armR.userData.hand.getWorldPosition(V(0,0,0)),b=gp.clone().add(V(0,1.95,0.3));const k=sstep(ws(I.ENG),ws(I.ENG)+0.6,t);for(let i=0;i<16;i++){const p=a.clone().lerp(b,i/16*k);putQ(LIFE,p,QI,0.12,0.04,0.12,'#e6b543');}});
  if(t>ws(I.TINY)-0.1)lab(gp.clone().add(V(0,2.2,0)),'TINY',n('SPACE'),-1,kw(I.TINY,t));});
// ---------------------------------------------------------------- 31: "Worst seat in the bomber." — wide formation shot, the ball hangs under the belly
shot('31',cut(I.WORST),cut(I.BEST),'world','„Worst seat in the bomber.” – szeroki plan formacji, kula pod brzuchem',(t,lt)=>{skyWorld(t,{lines:10});const d=cut(I.BEST)-cut(I.WORST);
  turSet(TUR,0,0.05,false);gt({face:'sad'});TUR.updateMatrixWorld(true);const C=TWC();
  const A=KP(V(30,-14,-30),V(0,-1,0),46),B=KP(V(26,-12,-24),V(0,-1.5,-1),46);mv(A,B,lt/d,'drift');focusOn(C);
  if(t>ws(I.SEAT)-0.1)lab(C,'WORST',n('SEAT'),1,kw(I.SEAT,t));});
// ---------------------------------------------------------------- 32: "Best view in the sky." — evening; low camera beside the ball looking out over the clouds, he grins
shot('32',cut(I.BEST),cut(I.BECAUSE),'world','„Best view in the sky.” – wieczór; kamera przy kuli, widok na chmury i formację, strzelec się uśmiecha',(t,lt)=>{skyWorld(t,{eve:true,lines:8});const d=cut(I.BECAUSE)-cut(I.BEST);
  turSet(TUR,0,0.05,false);gt({face:'happy'});TUR.updateMatrixWorld(true);const C=TWC();const F=TFW();const SD=V(F.z,0,-F.x);
  const A=KP(C.clone().addScaledVector(F,6.4).addScaledVector(SD,1.4).add(V(0,-1.0,0)),C.clone().add(V(0,0.4,0)),40),B=KP(C.clone().addScaledVector(F,5.8).addScaledVector(SD,0.9).add(V(0,-0.8,0)),C.clone().add(V(0,0.4,0)),40);mv(A,B,lt/d,'drift');focusOn(C);
  if(t>ws(I.VIEW)-0.1)lab(C.clone().add(V(0,1.1,0)),'BEST',n('VIEW'),1,kw(I.VIEW,t));});
// ---------------------------------------------------------------- 33: "Because this man..." — whip back into frame 1 (loop)
shot('33',cut(I.BECAUSE),DUR,'world','„Because this man…” – whip do klatki 1 (pętla)',(t,lt)=>{const d=DUR-cut(I.BECAUSE);const sw=0.5;
  if(lt<sw){skyWorld(t,{eve:true});turSet(TUR,-0.45,0.05,false);gt({face:'happy'});TUR.updateMatrixWorld(true);const C=TWC();const A=KP(C.clone().add(V(4.6,-0.8,3.0)),C,44),B=KP(C.clone().add(V(4.6,-0.8,3.0)),C.clone().add(V(7,1,-2)),44);mv(A,B,lt/sw*0.5,'whip');focusOn(C);}
  else{const g=-(d-lt)-0.02;gagState(t,g);const c=GC();const A=KP(c.clone().add(V(5.6,-0.7,4.4)),c.clone().add(V(-7,1,2)),46),B=KP(c.clone().add(V(5.6,-0.7,4.4)),c,46);mv(A,B,0.5+0.5*(lt-sw)/(d-sw),'whip');focusOn(c);}},['FLOAT','BACK']);   // whip blur

// ---------------------------------------------------------------- karaoke
const CH=[];{let cur=[];W.forEach((w,i)=>{cur.push(i);const p=/[.,:?…—!]$/.test(w[0]);if(p||cur.length===3){CH.push(cur);cur=[];}});if(cur.length)CH.push(cur);}
const HOOK_END=2.1;
const SKIP=new Set([]);
const skipWord=i=>i<I.UNDER||SKIP.has(i);
window.POSTRESET=()=>{};
function resetAll(){POST.length=0;scene.fog=null;document.getElementById('fade').style.opacity=0;poolsBegin();poolsBegin2();poolsBegin3();park();LAWN.visible=false;
  ALLCH.forEach(c=>{c.reset();c.sitting=false;c.okFloat=false;c.used=false;c.root.visible=true;});PP.w1.okBack=false;CHUTE.rotation.set(0,0,0);
  POST.push(()=>{PARENTED.forEach(c=>{if(!c.used)c.root.visible=false;});});}

// ---------------------------------------------------------------- events for procedural SFX + samples
const DURX=DUR;
window.EV=(()=>{const E=[];const add=(t,type,gain,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),type,gain},ex||{}));};
  S.forEach((s,i)=>{if(i===0)return;const pm=S[i-1].mode;if(s.mode==='bp'&&pm!=='bp'){add(s.s,'paper',0.4);add(s.s+0.05,'pen',0.35,{d:0.45});add(s.s+0.25,'ruler',0.3,{d:0.4});}
    else if(s.mode==='world'&&pm==='bp')add(s.s-0.05,'whoosh',0.4,{d:0.3});else if(s.mode==='bp')add(s.s,'pen',0.3,{d:0.3});});
  [[1.5,0.5],[cut(I.JOB)+0.18,0.45],[cut(I.POINT)+0.18,0.45],[cut(I.BECAUSE)+0.25,0.5],[cut(I.UNDER)+0.3,0.35]].forEach(([t,g])=>add(t,'whoosh',g,{d:0.45}));
  [ws(I.WIDE)+0.1,ws(I.BALL2)+0.25,ws(I.RANGE)-0.1].forEach(t=>add(t,'stamp',0.6));
  [ws(I.LOCK)+0.25].forEach(t=>add(t,'click',0.6,{pitch:0.8}));
  for(let i=0;i<8;i++)add(ws(I.WHOLE)+i*0.12,'tick',0.45);for(let i=0;i<6;i++)add(ws(I.TIPS)-0.1+i*0.1,'tick',0.45);for(let i=0;i<5;i++)add(ws(I.POINT)+0.1+i*0.14,'tick',0.4);
  [ws(I.KNEES),ws(I.BACK),ws(I.SHORTEST),ws(I.PARACHUTE),ws(I.UPSTAIRS),ws(I.TWO),ws(I.LAWN),ws(I.HANDLES),ws(I.SIGHT),ws(I.FEET),ws(I.SEAT),ws(I.VIEW),ws(I.TINY)].forEach(t=>add(t,'pop',0.35));
  add(cut(I.THEN),'rumble',0.35,{d:2.0});
  return E.sort((a,b)=>a.t-b.t);})();
window.SFX=(()=>{const E=[];const a=(t,f,stem,db,ex)=>{if(t<0||t>DURX-0.05)return;E.push(Object.assign({t:+t.toFixed(3),f,stem,db:db||0},ex||{}));};
  // gag: carousel "weee", pops and a ding; reality: a squeak of a cramped leather jacket
  a(0.0,'boing','com',-4);for(let i=0;i<5;i++)a(0.1+i*0.25,'pop','com',-8);a(0.3,'whistle','com',-10,{len:0.9});a(1.55,'squeak','com',-4);a(1.75,'squelch','com',-8);
  a(ws(I.SHORTEST)+0.2,'yay_small','com',-8,{len:0.8});a(ws(I.JOB),'sign_flip','com',-8);
  a(ws(I.PARACHUTE)+0.1,'boing','com',-2);a(ws(I.UPSTAIRS)-0.2,'huh','com',-8);
  a(ws(I.POINT),'crank','act',-6,{len:1.3});a(ws(I.CLIMB),'scrape','act',-8,{len:0.8});a(ws(I.SWINGS),'crank','act',-6,{len:1.4});a(ws(I.SWINGS)+0.4,'gasp','com',-8);
  a(ws(I.LAWN)-0.1,'plop','com',-4);a(ws(I.ENEMY),'slide_whoosh','act',-6);a(ws(I.ANY),'slide_whoosh','act',-8);
  a(ws(I.NOR)+0.02,'bonk','com',-2);a(ws(I.NOR)+0.1,'ow','com',-8);a(ws(I.NOPE),'squeak','com',-6);a(ws(I.EITHER),'grumble','com',-8,{len:0.8});
  a(ws(I.SPINS)-0.3,'wind_tumble','act',-8,{len:1.2});a(ws(I.EARS)-0.05,'tok','act',-4);a(ws(I.EARS)+0.12,'tok','act',-5);a(ws(I.EARS)+0.24,'tok','act',-6);a(ws(I.EARS)+0.3,'ow','com',-10);
  for(let i=0;i<7;i++)a(ws(I.FIRE)-0.2+i*0.09,'tok','act',-4-i*0.5);a(ws(I.FIRE)+0.4,'pfft','com',-4);
  a(ws(I.GAMING),'ding','com',-8);a(PZ[0]+0.02,'crickets','com',-4,{len:0.5});a(ws(I.CHAIR3)+0.1,'facepalm','com',-8);
  a(ws(I.MASTERS),'tick','com',-6);a(ws(I.BEST),'crowd_ooh','com',-10,{len:1.2});
  return E;})();
window.SEGS=S.map(s=>({id:s.id,s:+s.s.toFixed(3),e:+s.e.toFixed(3),mode:s.mode}));
window.PAUSE=window.PAUSE0;
window.STORY={};window.NOTOK=null;
window.DBG=()=>{const v=o=>{let p=o,a=[];while(p){a.push(p.visible?1:0);p=p.parent;}return a.join('');};return JSON.stringify({twc:TWC().toArray().map(x=>+x.toFixed(2)),cam:cam.position.toArray().map(x=>+x.toFixed(2)),shB:[TU.shB.count,v(TU.shB)],gt:[PP.gt.root.getWorldPosition(V(0,0,0)).toArray().map(x=>+x.toFixed(2)),v(PP.gt.head)],plv:v(PL),tur:TUR.position.toArray()});};
// objects whose visibility is managed per shot (park() hides them, shots show them) must not be re-shown by setMode
{const OWN=new Set([CTUR,CHUTE,CSIGN,WGUN,WINLIGHT,CHART,SOCK,FIGF,LAWN,PL,PL2,...FIG,...FORM]);for(let i=WORLDONLY.length-1;i>=0;i--)if(OWN.has(WORLDONLY[i]))WORLDONLY.splice(i,1);}
