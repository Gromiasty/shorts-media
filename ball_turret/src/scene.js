// =====================================================================
// HOW IT WORKS #16 · THE GUNNER WHO FLEW INSIDE A BALL (B-17 ball turret)
// sets far apart: SKY (bomber in flight, 0) · CABIN (fuselage cutaway, 400) · FIELD (airfield in England, 800)
// no insignia, no unit markings, no nose art anywhere (brand safety)
// cartoon scale ×2: bomber ~46 m long, ball turret 2.4 m wide, the gunner is a ×0.72 character
// =====================================================================
const QI=new THREE.Quaternion();
const HY=new THREE.Group();scene.add(HY);HY.visible=false;
const frac=x=>x-Math.floor(x);
const yawTo=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z);
const DUST=pool(900,false,0.55),SPK=pool(600,true),LIFE=pool(700,false),DEB=pool(500,false),TRC=pool(400,true),CLD=pool(1400,false);
[DUST,CLD].forEach(p=>p.castShadow=false);NOPOST.push(SPK,TRC);SPK.material.fog=false;TRC.material.fog=false;
function poolsBegin3(){[DUST,SPK,LIFE,DEB,TRC,CLD].forEach(p=>p.i=0);}
function poolsEnd3(){[DUST,SPK,LIFE,DEB,TRC,CLD].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}

// ---------------------------------------------------------------- sky, fog, light rigs
const SKYC={};let SKYK=0;
function skyTex(k){k=Math.round(clamp(k,0,1)*8)/8;if(SKYC[k])return SKYC[k];const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');
  const mix=(a,b,u)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),u).getHexString();
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,mix('#2f74d0','#4f5f9a',k));gr.addColorStop(0.5,mix('#7fbcef','#e8a87a',k));gr.addColorStop(0.75,mix('#d6ecfa','#f7c27a',k));gr.addColorStop(1,mix('#eef6fb','#f2b66a',k));
  g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;SKYC[k]=t;return t;}
const FOGA=new THREE.Fog(LINEAR('#d4e8f6'),140,720),FOGS=new THREE.Fog(LINEAR('#cfe0ea'),70,420),FOGI=new THREE.Fog(LINEAR('#3a3630'),40,140),FOGE=new THREE.Fog(LINEAR('#f2cfa0'),140,700);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-0.0006;
// 'a' altitude day, 'e' altitude evening, 's' airfield day, 'i' cabin interior
function rig(kind,x,z,r,y){r=r||30;y=y||0;const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();sun.target.position.set(x,y,z);sun.target.updateMatrixWorld();
  if(kind==='a'||kind==='e'){const ev=kind==='e';sun.position.set(x+60,y+90,z+40);sun.color.copy(LINEAR(ev?'#ffd2a0':'#fff6e6'));sun.intensity=ev?1.0:1.05;hemi.color.copy(LINEAR(ev?'#ffd9b8':'#d6ecff'));hemi.groundColor.copy(LINEAR(ev?'#b89a8a':'#c9d6e0'));hemi.intensity=0.75;amb.intensity=0.16;scene.fog=ev?FOGE:FOGA;SKYK=ev?0.75:0;}
  else if(kind==='s'){sun.position.set(x+50,y+80,z+50);sun.color.copy(LINEAR('#fff1d6'));sun.intensity=1.0;hemi.color.copy(LINEAR('#bfe0ff'));hemi.groundColor.copy(LINEAR('#5f6a3a'));hemi.intensity=0.6;amb.intensity=0.12;scene.fog=FOGS;SKYK=0.1;}
  else{sun.position.set(x+30,y+40,z+12);sun.color.copy(LINEAR('#ffe8c8'));sun.intensity=0.85;hemi.color.copy(LINEAR('#e8e2d2'));hemi.groundColor.copy(LINEAR('#3a342c'));hemi.intensity=0.75;amb.intensity=0.18;scene.fog=FOGI;SKYK=0.2;}}

// ---------------------------------------------------------------- helpers
function B(par,w,h,d,c,x,y,z,rx,ry,rz,tex){const m=vbox(w,h,d,c,{tex:tex||NOISE});m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
function cyl(par,r,len,c,x,y,z,axis,seg){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg||10),vmat(c,NOISE));m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);if(axis==='z')m.rotation.x=PI/2;if(axis==='x')m.rotation.z=PI/2;par.add(m);return m;}
function wheel(par,x,y,z,r,th,c,hub){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);const s=r*1.414*0.98;
  B(g,th,s,s,c,0,0,0);B(g,th,s,s,c,0,0,0,PI/4);B(g,th*1.04,s*0.62,s*0.62,'#1d1e1b',0,0,0);B(g,th*1.08,s*0.34,s*0.34,hub||'#3a3d36',0,0,0,PI/4);return g;}
function textPlane(w,h,draw,ds){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:cvTex(Math.round(w*40),Math.round(h*40),draw),transparent:true,side:ds?THREE.DoubleSide:THREE.FrontSide}));}
function glow(par,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:LINEAR(c)}));m.position.set(x,y,z);par.add(m);return m;}
const MET='#b9bec0',MET2='#a7adb0',MET3='#c9cdcd',OD='#5f6347',GUNC='#2a2b2a',GLASS='#9fd0ec';

// ---------------------------------------------------------------- the ball turret: azimuth yoke (TUR) → elevation ball (ELV) → shell halves, window, guns, sight, handles, pedal
function buildTurret(){const TUR=new THREE.Group();const ELV=new THREE.Group();TUR.add(ELV);const R=1.2,WA=0.6;
  // smooth steel ball: sphere geometry with its pole on +z (the window). glass cap 0..WA, steel front ring WA..90°, back half 90..180° (+ painted inside for the cutaway)
  const SG=(t0,t1,seg)=>{const g=new THREE.SphereGeometry(R,48,seg||16,0,PI*2,t0,t1-t0);g.rotateX(PI/2);return g;};
  const mSteel=new THREE.MeshLambertMaterial({color:LINEAR('#b4babd'),map:NOISE});const mIn=new THREE.MeshLambertMaterial({color:LINEAR('#7f8c66'),map:NOISE,side:THREE.BackSide});
  const shF=new THREE.Group();ELV.add(shF);const front=new THREE.Mesh(SG(WA,PI/2,14),mSteel);front.castShadow=front.receiveShadow=true;shF.add(front);
  const shB=new THREE.Group();ELV.add(shB);const back=new THREE.Mesh(SG(PI/2,PI,18),mSteel);back.castShadow=back.receiveShadow=true;shB.add(back);shB.add(new THREE.Mesh(SG(PI/2-0.02,PI,18),mIn));
  const gl=new THREE.Mesh(SG(0,WA+0.01,8),new THREE.MeshLambertMaterial({color:LINEAR('#cfe9f8'),transparent:true,opacity:0.18,depthWrite:false}));ELV.add(gl);
  // panel lines and rivets (dark bands): equator, a vertical seam, the window frame with 20 bolts
  const RIV=new THREE.Group();ELV.add(RIV);const band=(r,tube,c,rx,ry,par,arc)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,tube,6,64,arc||PI*2),new THREE.MeshLambertMaterial({color:LINEAR(c)}));m.rotation.set(rx||0,ry||0,0);(par||ELV).add(m);return m;};
  const zf=R*Math.cos(WA),rf=R*Math.sin(WA);const fr=band(rf,0.06,'#5f666a',0,0,RIV);fr.position.z=zf;
  for(let i=0;i<20;i++){const a=i/20*PI*2;const m=B(RIV,0.07,0.07,0.07,'#3d4346',Math.cos(a)*(rf+0.1),Math.sin(a)*(rf+0.1),zf-0.06);}
  // glass mullions: one vertical + one horizontal thin bar across the window (as on the real turret)
[-1,1].forEach(sx=>{const m=band(R+0.005,0.025,'#7d8487',PI/2,0,shF,PI/2-WA);m.rotation.z=sx>0?0:PI/2+WA;});   // equator seam, split front/back
  // gun slots: dark sleeves where the barrels leave the shell
  [-1,1].forEach(sx=>{const p=V(sx*0.78,0.32,0);p.z=Math.sqrt(R*R-p.x*p.x-p.y*p.y);const m=cyl(shF,0.17,0.24,'#2c3033',p.x,p.y,p.z-0.04,'z',12);});
  // cutaway edge: red ring at z=0 (only in the section shots)
  const CUT=new THREE.Group();ELV.add(CUT);const cr=new THREE.Mesh(new THREE.TorusGeometry(R,0.05,6,64),new THREE.MeshBasicMaterial({color:LINEAR('#e8402c')}));CUT.add(cr);CUT.visible=false;
  // the two .50 guns: receivers inside beside the head, barrels out through the slots
  const GUNS=new THREE.Group();ELV.add(GUNS);[-1,1].forEach(sx=>{B(GUNS,0.22,0.24,1.0,GUNC,sx*0.78,0.32,0.15);cyl(GUNS,0.07,2.3,GUNC,sx*0.78,0.32,1.75,'z',8);cyl(GUNS,0.12,0.7,'#3a3b3a',sx*0.78,0.32,1.1,'z',8);
    B(GUNS,0.18,0.06,0.06,'#141414',sx*0.78,0.32,2.92);});
  // ammo boxes riding on top, the hatch door at the back
  [-1,1].forEach(sx=>B(ELV,0.5,0.34,0.7,OD,sx*0.48,1.22,-0.1));const DOOR=new THREE.Group();const DA=0.42;DOOR.position.set(0,R*Math.sin(DA),-R*Math.cos(DA));ELV.add(DOOR);{const dm=new THREE.Mesh(SG(PI-DA,PI,6),new THREE.MeshLambertMaterial({color:LINEAR('#9ea4a6'),map:NOISE,side:THREE.DoubleSide}));dm.scale.setScalar(1.01);dm.position.copy(DOOR.position).multiplyScalar(-1);DOOR.add(dm);B(DOOR,0.22,0.1,0.1,'#3a3b3a',0,-0.8,-0.02);}
  // inside: reflector sight hanging from the top between the feet, two hand grips above the head, the range pedal at the left foot
  const SIGHT=new THREE.Group();SIGHT.position.set(0,0.0,0.62);ELV.add(SIGHT);B(SIGHT,0.05,0.3,0.05,'#3a3b3a',0,-0.15,0);B(SIGHT,0.3,0.24,0.26,'#2c2e30',0,-0.42,0);
  const SGL=new THREE.Mesh(new THREE.PlaneGeometry(0.26,0.2),new THREE.MeshBasicMaterial({color:LINEAR('#ffdf6a'),transparent:true,opacity:0.55,side:THREE.DoubleSide}));SGL.position.set(0,-0.24,0.02);SGL.rotation.x=-0.6;SIGHT.add(SGL);
  const GRIP=new THREE.Group();GRIP.position.set(0,0.82,0.02);ELV.add(GRIP);B(GRIP,0.86,0.06,0.06,'#3a3b3a',0,0,0);[-1,1].forEach(sx=>{B(GRIP,0.07,0.26,0.07,'#3a3b3a',sx*0.4,-0.13,0);B(GRIP,0.11,0.24,0.11,'#6b3b22',sx*0.4,-0.32,0);B(GRIP,0.06,0.06,0.06,'#cf3b2c',sx*0.4,-0.2,0.07);});
  B(ELV,0.74,0.08,0.62,'#3a3b3a',0,-0.9,-0.36);B(ELV,0.74,0.5,0.08,'#4a3a2a',0,-0.6,-0.72,-0.35);   // seat pan + leather back pad
  const PEDAL=new THREE.Group();PEDAL.position.set(-0.3,-0.62,0.72);ELV.add(PEDAL);B(PEDAL,0.26,0.05,0.36,'#2c2e30',0,0,0);
  // azimuth yoke + ring (part of TUR, stays level)
  B(TUR,0.16,1.3,0.3,'#7d8386',-1.3,0.55,0);B(TUR,0.16,1.3,0.3,'#7d8386',1.3,0.55,0);B(TUR,2.76,0.16,0.4,'#7d8386',0,1.2,0);[-1,1].forEach(sx=>cyl(TUR,0.12,0.4,'#5d6366',sx*1.3,0.02,0,'x',8));
  cyl(TUR,1.05,0.2,'#8e9496',0,1.32,0,null,16);
  TUR.userData={ELV,shB,shF,gl,GUNS,DOOR,SIGHT,SGL,GRIP,PEDAL,RIV,CUT};return TUR;}
// set azimuth / elevation; cut = hide the front half (cutaway for the macro shots)
function turSet(T,az,el,cut){T.rotation.y=az||0;T.userData.ELV.rotation.x=el||0;T.userData.shF.visible=!cut;T.userData.gl.visible=!cut;T.userData.RIV.visible=!cut;T.userData.CUT.visible=!!cut;}

// ---------------------------------------------------------------- the bomber (voxel B-17, bare metal, nose +z). gear only when parked
function buildB17(o){o=o||{};const g=new THREE.Group();const L=[];const P=(x,y,z,w,h,d,c)=>L.push([x,y,z,w,h,d,c]);
  // fuselage: mid section, nose taper, glass nose, tail cone
  for(let z=-14;z<8;z+=2){const v=hs(z*3.1);P(0,0,z+1,4.2,4.6,2.02,v<0.5?MET:MET3);P(0,-2.32,z+1,3.6,0.1,2.02,MET2);}
  [[8,3.9,4.3],[10,3.6,4.0],[12,3.3,3.7],[14,3.0,3.3],[16,2.6,2.9]].forEach(([z,w,h])=>P(0,-0.1,z+1,w,h,2.02,MET));
  P(0,1.5,12,2.6,1.1,4,'#565a3e');                    // anti-glare panel
  for(let z=-26;z<-14;z+=2){const k=(-14-z)/12;P(0,0.4*k,z+1,lerp(4.0,1.4,k),lerp(4.4,1.6,k),2.02,MET);}
  P(0,0.2,-26.8,1.2,1.3,1.4,'#8e9496');               // tail gun position
  // dorsal fin + rudder (stepped), horizontal tail
  for(let i=0;i<7;i++){const z=-12-i*2.1,h=1.2+i*1.25;P(0,2.2+h/2,z,0.4,h,2.2,i%2?MET:MET3);}P(0,7.4,-25.5,0.42,3.4,2.6,MET3);
  P(0,1.0,-24,20,0.4,4.2,MET);P(0,1.0,-21.6,12,0.38,1.2,MET3);
  // wings: stepped chord, slight dihedral; 4 engine nacelles
  for(let s=-1;s<=1;s+=2)for(let i=0;i<8;i++){const x=s*(2.1+i*3.9+1.95),ch=lerp(8.2,3.6,i/7),zc=lerp(5,3.2,i/7),y=-0.9+i*0.12;P(x,y,zc,4.0,0.7,ch,i%2?MET:MET3);}
  const ENG=[-14.5,-7.4,7.4,14.5];ENG.forEach(x=>{const y=-0.6+Math.abs(x)*0.03;P(x,y,10.2,2.2,2.0,5.4,MET2);P(x,y-0.2,6.4,1.8,1.4,3,MET2);});
  // cockpit and top turret glass, waist windows, radio-room hatch, cheek windows
  P(0,2.45,12.4,2.4,0.7,2.6,GLASS);P(0,-0.1,18.4,2.3,2.4,1.3,GLASS);P(0,-0.4,19.2,1.6,1.6,0.6,'#bfe2f6');
  P(0,2.6,9.2,1.6,0.9,1.6,GLASS);[-1,1].forEach(s=>{P(s*2.12,0.5,-7,0.1,1.4,2.4,GLASS);P(s*2.12,0.5,-11.2,0.1,1.4,2.4,GLASS);P(s*1.95,0.4,15.2,0.1,1.0,1.4,GLASS);});
  P(0,2.34,2,1.6,0.1,1.6,'#8e9496');for(let z=-12;z<8;z+=1.0)P(0,2.32,z,0.06,0.06,0.9,'#8a9092');
  const body=boxesIn(L,NOISE,g);
  // cowlings (round) + propellers
  const PROPS=[];ENG.forEach(x=>{const y=-0.6+Math.abs(x)*0.03;cyl(g,1.25,1.6,'#3f4446',x,y,13.4,'z',12);cyl(g,0.75,0.5,'#2a2d2e',x,y,14.25,'z',10);
    const pr=new THREE.Group();pr.position.set(x,y,14.6);g.add(pr);B(pr,0.5,0.5,0.4,'#2a2b2a',0,0,0);for(let k=0;k<3;k++){const b=new THREE.Group();b.rotation.z=k/3*PI*2;pr.add(b);B(b,0.34,2.0,0.08,'#1f2020',0,1.15,0);B(b,0.36,0.3,0.09,'#e0c040',0,2.0,0);}
    const disc=new THREE.Mesh(new THREE.CircleGeometry(2.3,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.12,depthWrite:false}));disc.position.set(x,y,14.66);g.add(disc);PROPS.push(pr);});
  // the dorsal .50s, tail guns, chin turret guns (dark), antennas
  [-1,1].forEach(s=>{cyl(g,0.06,1.8,GUNC,s*0.25,3.1,9.2+0.9,'z',6);cyl(g,0.06,1.6,GUNC,s*0.25,0.2,-28.1,'z',6);cyl(g,0.06,1.5,GUNC,s*0.3,-1.6,19.4,'z',6);});
  B(g,0.08,1.6,0.08,'#3a3b3a',0,3.1,4);
  // ball turret mount behind the wings
  const TUR=buildTurret();TUR.position.set(0,-3.3,-3);g.add(TUR);
  if(o.gear){[-7.4,7.4].forEach(x=>{B(g,0.3,3.2,0.3,'#6d7375',x,-2.8,9.6);wheel(g,x,-4.0,9.6,1.0,0.7,'#1d1e1b');});B(g,0.25,2.2,0.25,'#6d7375',0,-2.6,-22);wheel(g,0,-3.6,-22,0.55,0.4,'#1d1e1b');}
  scene.add(g);WORLDONLY.push(g);g.userData={PROPS,TUR};return g;}
function propsSpin(pl,t,sp){pl.userData.PROPS.forEach((p,i)=>p.rotation.z=t*(sp==null?38:sp)+i);}

// ---------------------------------------------------------------- generic fighter (no markings): dark green top, grey belly, yellow nose
function buildFighter(){const g=new THREE.Group();const L=[];const P=(x,y,z,w,h,d,c)=>L.push([x,y,z,w,h,d,c]);
  P(0,0,0,1.5,1.6,9,'#4d5648');P(0,-0.5,0,1.3,0.6,8.6,'#9aa4a8');P(0,0.2,4.9,1.4,1.4,0.9,'#d9b13a');P(0,0.95,0.6,0.9,0.6,2.0,GLASS);P(0,0.2,-5.2,0.8,1.0,2.0,'#4d5648');
  P(0,1.4,-5.6,0.24,2.0,1.6,'#4d5648');P(0,0.2,-5.6,5.6,0.2,1.4,'#4d5648');for(let s=-1;s<=1;s+=2){P(s*3.2,-0.3,1.0,5.0,0.3,2.6,'#4d5648');P(s*6.6,-0.15,0.8,2.2,0.25,1.8,'#4d5648');}
  boxesIn(L,NOISE,g);const pr=new THREE.Group();pr.position.set(0,0.2,5.45);g.add(pr);for(let k=0;k<3;k++){const b=new THREE.Group();b.rotation.z=k/3*PI*2;pr.add(b);B(b,0.24,1.4,0.06,'#1f2020',0,0.8,0);}
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.6,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.12,depthWrite:false}));disc.position.set(0,0.2,5.5);g.add(disc);
  g.userData.pr=pr;g.scale.setScalar(1.25);scene.add(g);WORLDONLY.push(g);return g;}

// ---------------------------------------------------------------- people
function hatF(kind,col,band){return (c,{hat})=>{
  if(kind==='flight'){B(hat,0.9,0.34,0.9,col,0,0.86,-0.02);[-1,1].forEach(s=>B(hat,0.1,0.46,0.42,col,s*0.45,0.5,0.02));B(hat,0.92,0.08,0.94,'#e9dcc0',0,0.7,0);
    B(hat,0.66,0.13,0.08,'#2a2a28',0,0.84,0.46);[-1,1].forEach(s=>B(hat,0.22,0.15,0.06,'#8ab0c8',s*0.17,0.84,0.5));}
  else if(kind==='side'){B(hat,0.5,0.22,0.84,col,0,0.9,0);B(hat,0.56,0.1,0.88,col,0,0.8,0);}
  else if(kind==='peak'){B(hat,0.96,0.24,0.96,col,0,0.93,0);B(hat,0.86,0.12,0.86,band||'#3a3020',0,0.8,0);B(hat,0.7,0.05,0.3,'#1e1c18',0,0.75,0.47);}
  else if(kind==='hair'){B(hat,0.86,0.18,0.86,col,0,0.86,-0.02);B(hat,0.86,0.36,0.14,col,0,0.62,-0.43);}
  else if(kind==='phones'){B(hat,0.86,0.18,0.86,col,0,0.86,-0.02);B(hat,0.06,0.14,0.94,'#1b1a18',0,1.0,0,PI/2);[-1,1].forEach(s=>B(hat,0.12,0.32,0.32,'#e33b8a',s*0.46,0.5,0));B(hat,0.04,0.04,0.36,'#1b1a18',-0.4,0.36,0.3);}
  if(band==='glasses'){[-1,1].forEach(s=>{B(c.head,0.24,0.03,0.03,'#1b1a18',s*0.17,0.56,0.41);B(c.head,0.03,0.16,0.03,'#1b1a18',s*0.17+0.11,0.48,0.41);B(c.head,0.03,0.16,0.03,'#1b1a18',s*0.17-0.11,0.48,0.41);B(c.head,0.24,0.03,0.03,'#1b1a18',s*0.17,0.4,0.41);});}};}
function prop(c,side,build){const h=(side==='L'?c.armL:c.armR).userData.hand;const g=new THREE.Group();h.add(g);build(g);c.props.push(g);g.visible=false;return g;}
// the gunner: sheepskin jacket, fleece collar, leather flying helmet with goggles — small (×0.72). Three copies: in the turret, in the gag chair, free in the world
const GLOOK=(extra)=>({tunic:'#7a5232',legs:'#5a4a36',belt:'#3a2a1c',sleeve:'#7a5232',skin:'#f0c4a0',extra:(c,o)=>{hatF('flight','#5a3a22')(c,o);B(c.body,0.9,0.16,0.52,'#e9dcc0',0,0.92,0);if(extra)extra(c,o);}});
const PP={};
PP.gt=makeChar(GLOOK());PP.gt.name='gunner (turret)';PP.gt.hero=true;PP.gt.root.scale.setScalar(0.72);
PP.gc=makeChar(GLOOK((c,o)=>hatF('phones','#5a3a22')(c,o)));PP.gc.name='gunner (chair)';PP.gc.hero=true;PP.gc.root.scale.setScalar(0.72);
PP.gw=makeChar(GLOOK());PP.gw.name='gunner';PP.gw.hero=true;PP.gw.root.scale.setScalar(0.72);
const PARENTED=[PP.gt,PP.gc];
// crew: leather A-2 jackets, olive trousers, crush caps / side caps; heights vary
const CREWC=[['#6b4a2e','#5c5a44','#5a5a44','peak'],['#5e4128','#575544','#4f5a44','side'],['#6f5034','#5c5a44','#5a5a44','peak'],['#61442a','#4f4d3c','#5a5a44','side'],
  ['#6b4a2e','#5c5a44','#5a5a44','hair'],['#5e4128','#575544','#4f5a44','peak'],['#6f5034','#5c5a44','#5a5a44','side'],['#61442a','#4f4d3c','#5a5a44','peak']];
const SKINS=['#f2c8a4','#efbf98','#e8b48e','#f0c4a0','#d9a47c','#f2c8a4','#e3b08a','#efbf98'];
PP.crew=CREWC.map(([j,l,h,k],i)=>{const c=makeChar({tunic:j,legs:l,belt:'#3a2a1c',sleeve:j,skin:SKINS[i],extra:hatF(k,k==='hair'?['#3a2a1c','#7a4a22','#1d1a16'][i%3]:h)});c.name='airman'+i;c.root.scale.setScalar([1.12,1.18,1.08,1.2,1.1,1.16,1.06,1.14][i]);return c;});
PP.sgt=makeChar({tunic:'#5c5a44',legs:'#5c5a44',belt:'#3a2a1c',sleeve:'#5c5a44',skin:'#efbf98',extra:hatF('peak','#5a5a44','#3a3020')});PP.sgt.name='sergeant';PP.sgt.hero=true;PP.sgt.root.scale.setScalar(1.1);
PP.clip=prop(PP.sgt,'R',g=>{B(g,0.5,0.66,0.06,'#8a6a42',0,-0.12,0.22,-0.4);B(g,0.42,0.5,0.02,'#efeadc',0,-0.14,0.26,-0.4);});
PP.eng=makeChar({tunic:'#e9e4d6',legs:'#4a4a50',belt:'#2a2a2e',sleeve:'#e9e4d6',skin:'#eebf98',extra:(c,o)=>{hatF('hair','#3a2a1c','glasses')(c,o);B(c.body,0.1,0.5,0.03,'#2a3a5a',0,0.62,0.26);}});PP.eng.name='engineer';PP.eng.hero=true;
PP.tape=prop(PP.eng,'R',g=>{B(g,0.3,0.3,0.14,'#e0b43a',0,-0.12,0.16);});
PP.w1=makeChar({tunic:'#6b4a2e',legs:'#5c5a44',belt:'#3a2a1c',sleeve:'#6b4a2e',skin:'#e8b48e',extra:hatF('flight','#4a3220')});PP.w1.name='waist gunner 1';
PP.w2=makeChar({tunic:'#5e4128',legs:'#575544',belt:'#3a2a1c',sleeve:'#5e4128',skin:'#f2c8a4',extra:hatF('flight','#5a3a22')});PP.w2.name='waist gunner 2';
PP.bar=prop(PP.w2,'R',g=>{B(g,0.14,0.36,0.08,'#6a3a1a',0,-0.12,0.16);B(g,0.15,0.18,0.09,'#efe9d6',0,-0.02,0.16);});
PP.chute=prop(PP.gw,'R',g=>{B(g,0.9,1.1,0.4,'#7d7a5a',0,-0.1,0.4);B(g,0.7,0.12,0.44,'#5a5844',0,0.2,0.4);B(g,0.2,0.2,0.1,'#c9c2a8',0,-0.1,0.62);});

// ---------------------------------------------------------------- SKY (x≈0): our bomber, formation, clouds, ground far below, fighters
const PL=buildB17();const TUR=PL.userData.TUR,TU=TUR.userData;
TU.ELV.add(PP.gt.root);
const FORM=[[-62,10,-44],[58,-8,-52],[-26,20,-120],[-44,6,96]].map(([x,y,z])=>{const p=buildB17();p.position.set(x,y,z);return p;});
const FIG=[buildFighter(),buildFighter(),buildFighter()];
{const L=[];for(let x=-1400;x<=1400;x+=100)for(let z=-1400;z<=1400;z+=100){const r=hs(x*0.37+z*0.11);L.push([x,-320,z,100,2,100,r<0.3?'#7f9a4c':r<0.55?'#94a85a':r<0.75?'#b8a66a':r<0.9?'#6f8a42':'#a8b070']);}
  for(let i=0;i<40;i++)L.push([-1400+i*70,-318,hs(i)*600-300,8,2,1400,'#8a8a78']);boxesIn(L,NOISE,null,false);}
// clouds: puffs of white blocks, drifting backwards (the bomber flies forward); deterministic
const CLOUDS=[];for(let i=0;i<70;i++){const lay=i<40?0:1;const x=(hs(i*3.7)-0.5)*(lay?900:420),y=lay?-70-hs(i*1.3)*30:-36+hs(i*2.1)*70,z=(hs(i*5.3)-0.5)*1200;
  const n=6+Math.floor(hs(i*7.7)*6),sc=lay?16:6+hs(i*9.1)*7;const parts=[];for(let k=0;k<n;k++)parts.push([(hs(i*11+k)-0.5)*sc*2.2,(hs(i*13+k)-0.3)*sc*0.7,(hs(i*17+k)-0.5)*sc*1.6,sc*(0.7+hs(i*19+k)*0.6)]);CLOUDS.push({x,y,z,parts});}
function clouds(t,sp){const D=1200;CLOUDS.forEach(c=>{let z=c.z-t*(sp==null?28:sp);z=((z+D/2)%D+D)%D-D/2;if(Math.abs(c.x)<12&&Math.abs(c.y)<10&&Math.abs(z)<40)return;
  c.parts.forEach(([dx,dy,dz,s],k)=>{_P.set(c.x+dx,c.y+dy,z+dz);if(_P.distanceTo(cam.position)<s+6)return;putQ(CLD,_P,QI,s,s*0.62,s,k%3===0?'#ffffff':k%3===1?'#f2f6fa':'#e6eef5');});});}
function speedLines(t,n){for(let i=0;i<(n||30);i++){const ph=frac(t*2.4+hs(i*3.3));const x=(hs(i*5.1)-0.5)*60,y=(hs(i*7.3)-0.5)*24;_P.set(x,y,40-ph*90);putQ(SPK,_P,QI,0.05,0.05,3.2,'#ffffff');}}
// tracers: from the turret guns towards a point, short yellow streaks, cartoon rate
function tracers(t,from,dir,n,sd){for(let i=0;i<n;i++){const ph=frac(t*3.2+i/n+(sd||0));const p=from.clone().addScaledVector(dir,4+ph*70);_Q.setFromUnitVectors(V(0,0,1),dir);putQ(TRC,p,_Q,0.16,0.16,2.2,i%2?'#ffe27a':'#ffb84a');}}
function puffSmoke(t,p,n,sd){for(let i=0;i<n;i++){const ph=frac(t*0.8+hs(i+sd));const s=0.8+2.2*ph;_P.set(p.x+(hs(i*3)-0.5)*2,p.y+ph*2,p.z-ph*14);putQ(DUST,_P,QI,s,s,s,'#4a4a48');}}

// ---------------------------------------------------------------- GAG: the gaming chair carousel that hangs where the turret should be
const CHAIR=new THREE.Group();PL.add(CHAIR);CHAIR.position.set(0,-2.3,-3);
{cyl(CHAIR,0.18,1.6,'#3a3b3a',0,-0.8,0);const P=new THREE.Group();P.position.y=-1.6;CHAIR.add(P);CHAIR.userData.P=P;
  cyl(P,2.2,0.2,'#2a2a2e',0,0,0,null,20);
  const C=new THREE.Group();C.position.y=-0.1;P.add(C);
  // seat hangs under the disc: seat (top at -2.45), tall racing backrest up to the disc, red side bolsters, RGB strips
  B(C,1.25,0.3,1.2,'#1d1d22',0,-2.6,0.1);B(C,1.25,2.0,0.3,'#1d1d22',0,-1.45,-0.62);B(C,0.28,2.0,0.34,'#cf3b2c',-0.52,-1.45,-0.6);B(C,0.28,2.0,0.34,'#cf3b2c',0.52,-1.45,-0.6);B(C,0.7,0.4,0.32,'#cf3b2c',0,-0.7,-0.58);
  const RGB=[];[-1,1].forEach(s=>{B(C,0.22,0.12,1.1,'#1d1d22',s*0.74,-2.0,0.1);B(C,0.12,0.5,0.12,'#1d1d22',s*0.74,-2.3,0.1);RGB.push(glow(C,0.06,0.06,1.12,'#ff3ad0',s*0.74,-1.92,0.1));RGB.push(glow(C,0.06,1.9,0.06,'#3ad0ff',s*0.68,-1.45,-0.8));});
  RGB.push(glow(C,1.3,0.06,0.06,'#ffd23a',0,-2.44,0.72));
  // three monitors hanging from the disc in front, snack bowl, soda can, little golden guns on the arm rests
  const MON=[];[-1,0,1].forEach(k=>{const m=new THREE.Group();m.position.set(k*1.1,-2.3,1.8);m.rotation.order="YXZ";m.rotation.y=PI+k*0.4;m.rotation.x=0.25;C.add(m);B(m,1.0,0.66,0.08,'#141416',0,0,0);const sc=glow(m,0.9,0.56,0.02,'#3a7bff',0,0,0.05);MON.push(sc);RGB.push(glow(m,0.62,0.05,0.02,'#ff3ad0',0,0.12,-0.05));RGB.push(glow(m,0.05,0.3,0.02,'#3ad0ff',0.22,-0.05,-0.05));RGB.push(glow(m,0.05,0.3,0.02,'#3ad0ff',-0.22,-0.05,-0.05));B(m,0.06,0.4,0.06,'#141416',0,-0.5,-0.02);});B(C,3.4,0.07,0.07,'#141416',0,-2.78,1.8);[-1,1].forEach(sx=>B(C,0.07,0.07,1.0,'#141416',sx*0.95,-2.78,1.3));
  B(C,0.42,0.16,0.42,'#e6b543',0.98,-1.86,0.45);for(let i=0;i<6;i++)B(C,0.12,0.06,0.12,'#f2c860',0.98+(hs(i)-0.5)*0.24,-1.76,0.45+(hs(i*3)-0.5)*0.24);
  B(C,0.16,0.3,0.16,'#cf3b2c',-0.98,-1.8,0.5);
  [-1,1].forEach(s=>cyl(C,0.05,1.0,'#e6b543',s*0.74,-1.85,0.9,'z',6));
  CHAIR.userData={P,C,RGB,MON};}
CHAIR.visible=false;
PP.gc.root.position.set(0,0,0);CHAIR.userData.C.add(PP.gc.root);

// ---------------------------------------------------------------- CABIN (x≈400): fuselage cutaway at the waist — floor, ribs, waist guns, the ball's top in the floor, the parachute on its hook
const CX=400;const CB={HATCH:V(CX,0,0)};
const CTUR=buildTurret();CTUR.position.set(CX,-0.95,0);scene.add(CTUR);WORLDONLY.push(CTUR);
{const L=[];const P=(x,y,z,w,h,d,c)=>L.push([CX+x,y,z,w,h,d,c]);
  for(let z=-10;z<=10;z+=1){if(Math.abs(z)<=1.5)continue;P(0,-0.1,z,4.0,0.2,1.0,(z%2)?'#7a6a52':'#70624c');}P(-1.6,-0.1,0,0.8,0.2,3,'#70624c');P(1.6,-0.1,0,0.8,0.2,3,'#70624c');
  for(let z=-10;z<=10;z+=1.4){for(let a=0;a<=9;a++){const an=PI*0.5+a/9*PI*0.95;const x=Math.cos(an)*2.3,y=2.1+Math.sin(an)*2.3;P(x,y,z,0.22,0.22,0.16,'#9aa0a2');}}
  for(let a=0;a<=9;a++){const an=PI*0.5+a/9*PI*0.95;const x=Math.cos(an)*2.4,y=2.1+Math.sin(an)*2.4;P(x,y,0,0.16,0.62,20.6,a%2?'#aeb4b6':'#a2a8aa');}
  P(-1.2,-0.4,0,2.6,0.6,20.6,'#8e9496');P(0,-1.3,0,4.6,1.2,20.6,'#b9bec0');
  P(-2.0,1.6,-5,0.3,1.4,2.2,GLASS);P(0,2.1,-10.2,4.6,4.6,0.3,'#8e9496');P(-0.4,1.3,-10.0,1.0,2.4,0.1,'#5d6366');
  for(let i=0;i<4;i++)P(-1.4+i*0.5,0.35,-8.4,0.45,0.5,0.6,OD);P(-1.6,0.3,6,0.8,0.6,1.6,OD);P(-1.6,0.9,6,0.8,0.6,1.6,'#565a3e');
  for(let i=0;i<3;i++)P(-1.85,1.6+i*0.0,3+i*0.6,0.3,1.4,0.3,'#e0b43a');
  P(-2.05,2.3,-1.6,0.12,0.12,0.5,'#3a3b3a');P(-2.15,3.0,-1.6,0.06,1.6,0.06,'#3a3b3a');
  P(-2.0,1.0,8.5,0.2,0.6,1.4,'#2f4a38');P(-1.9,2.6,8.5,0.2,0.3,1.2,'#cf3b2c');
  CB.st=boxesIn(L,NOISE);}
const WGUN=new THREE.Group();WGUN.position.set(CX-1.9,1.8,-5);scene.add(WGUN);WORLDONLY.push(WGUN);cyl(WGUN,0.06,2.0,GUNC,-0.7,0,0,'x',6);B(WGUN,0.6,0.26,0.24,GUNC,0.3,0,0);
const CHUTE=new THREE.Group();CHUTE.position.set(CX-2.0,2.4,-1.6);scene.add(CHUTE);WORLDONLY.push(CHUTE);B(CHUTE,0.4,1.1,0.9,'#7d7a5a',0.2,-0.7,0);B(CHUTE,0.44,0.12,0.7,'#5a5844',0.2,-0.4,0);B(CHUTE,0.1,0.2,0.2,'#c9c2a8',0.42,-0.7,0);
const CSIGN=textPlane(1.6,0.5,(g,w,h)=>{g.fillStyle='#e9e4d6';g.fillRect(0,0,w,h);g.strokeStyle='#cf3b2c';g.lineWidth=h*0.08;g.strokeRect(h*0.06,h*0.06,w-h*0.12,h*0.88);g.fillStyle='#1d1b16';g.font=`${h*0.42}px "Archivo Black"`;g.textAlign='center';g.textBaseline='middle';g.fillText('PARACHUTE',w/2,h*0.54);});
CSIGN.position.set(CX-2.1,3.35,-1.6);CSIGN.rotation.y=PI/2;scene.add(CSIGN);WORLDONLY.push(CSIGN);
const WINLIGHT=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.2),new THREE.MeshBasicMaterial({color:LINEAR('#cfe8fa')}));WINLIGHT.position.set(CX-2.14,1.6,-5);WINLIGHT.rotation.y=PI/2;scene.add(WINLIGHT);WORLDONLY.push(WINLIGHT);

// ---------------------------------------------------------------- FIELD (x≈800): English airfield — hardstand, parked bomber with gear, height chart, crew line-up, tower, hangar, jeep
const FX=800;const FD={LINE:V(FX,0,6),CHART:V(FX-4,0,2)};
const PL2=buildB17({gear:true});PL2.position.set(FX+6,5.0,-22);PL2.rotation.y=-0.5;
{const L=[],T=[];
  for(let x=-70;x<=70;x+=4)for(let z=-80;z<=40;z+=4){const r=hs(x*7.1+z*3.3);const conc=Math.hypot(x-6,z+18)<22;L.push([FX+x,-0.5,z,4,1,4,conc?(r<0.5?'#b7b3a6':'#aeaa9c'):(r<0.3?'#6f8a42':r<0.6?'#78924a':r<0.85?'#68813e':'#80985a')]);}
  for(let z=-80;z<=40;z+=4)L.push([FX-40,-0.48,z,8,1,4,'#9e9a8c']);
  // height chart board on two posts
  T.push([FX-5.4,1.9,1.6,0.2,3.8,0.2,'#5a4228']);T.push([FX-2.6,1.9,1.6,0.2,3.8,0.2,'#5a4228']);
  // control tower (2 floors, balcony, glass), hangar (stepped barrel roof), fuel bowser, jeep, sandbags, bicycles, windsock
  const tw=[FX+30,-30];T.push([tw[0],2.5,tw[1],8,5,6,'#d9d2c0']);T.push([tw[0],6.5,tw[1],7,3,5,'#d9d2c0']);T.push([tw[0],6.7,tw[1]+2.6,6.6,1.6,0.1,GLASS]);T.push([tw[0],5.05,tw[1]+3.4,8.4,0.2,1.6,'#8a8a80']);T.push([tw[0],8.2,tw[1],7.6,0.3,5.6,'#6a6a62']);
  for(let i=0;i<7;i++){const a=i/6*PI;T.push([FX-36+Math.cos(a)*10,Math.sin(a)*8+0.5,-42,3.2,1.6,24,i%2?'#7b7f6a':'#6f735e']);}T.push([FX-36,4,-30,18,8,0.4,'#5d6150']);
  T.push([FX+20,1.4,8,2.4,2.0,6,'#5d6145']);T.push([FX+20,1.6,11.6,2.3,2.2,1.6,'#5d6145']);
  T.push([FX+12,0.9,14,2.0,0.8,3.4,'#5f6347']);T.push([FX+12,1.5,13.2,1.8,0.1,0.1,'#3a3b3a']);
  for(let i=0;i<10;i++)T.push([FX-12+(i%5)*1.0,0.25+Math.floor(i/5)*0.45,14+(i%2)*0.2,0.95,0.45,0.6,'#b0a07a']);
  [[FX+8,10],[FX+9.4,10.3]].forEach(([x,z])=>{T.push([x,0.7,z,0.08,0.8,1.6,'#2a2a28']);});
  T.push([FX+40,3,-6,0.2,6,0.2,'#e9e4d6']);
  // trees, distant bombers, hedges
  for(let i=0;i<40;i++){const a=i/40*PI*2,r=60+hs(i*3)*20;const x=FX+Math.cos(a)*r,z=Math.sin(a)*r-20,h=5+hs(i*5)*5;if(z>30)continue;T.push([x,h/2,z,0.8,h,0.8,'#4a3a2a']);T.push([x,h+1.4,z,4+hs(i)*2,3.6,4,hs(i*7)<0.5?'#3f6a34':'#4a7a3c']);}
  for(let i=0;i<20;i++)T.push([FX-70+i*7,0.8,30,6,1.6,1.2,'#4a6a34']);
  FD.st=boxesIn(L,NOISE);FD.props=boxesIn(T,NOISE);}
const CHART=textPlane(2.6,3.6,(g,w,h)=>{g.fillStyle='#efe9d6';g.fillRect(0,0,w,h);g.fillStyle='#1d1b16';g.font=`${h*0.05}px "Archivo Black"`;
  for(let i=0;i<=12;i++){const y=h*(0.04+i*0.075);g.fillRect(0,y,w*(i%2?0.18:0.32),h*0.006);}
  [['7 FT',0],['6 FT',2],['5 FT',4],['4 FT',6],['3 FT',8]].forEach(([s,i])=>g.fillText(s,w*0.36,h*(0.06+i*0.075)));
  g.fillStyle='#cf3b2c';g.fillRect(0,h*0.32,w,h*0.012);g.font=`${h*0.045}px "Silkscreen"`;g.fillText('TURRET MAX',w*0.36,h*0.36);});
CHART.position.set(FX-4,1.9,1.72);scene.add(CHART);WORLDONLY.push(CHART);
const SOCK=new THREE.Group();SOCK.position.set(FX+40,6,-6);scene.add(SOCK);WORLDONLY.push(SOCK);for(let i=0;i<5;i++)B(SOCK,0.6-i*0.06,0.6-i*0.06,0.8,i%2?'#e9e4d6':'#e36a2a',0,0,-0.5-i*0.8);
const FIGF=buildFighter();   // not used on the field (kept for symmetry of park())

function park(){TUR.visible=true;[CHAIR,CTUR,CHUTE,CSIGN,WGUN,WINLIGHT,CHART,SOCK,FIGF].forEach(g=>g.visible=false);FIG.forEach(f=>f.visible=false);FORM.forEach(p=>p.visible=false);PL.visible=false;PL2.visible=false;
  turSet(TUR,0,0,false);turSet(CTUR,0,0,false);TU.DOOR.rotation.x=0;CTUR.userData.DOOR.rotation.x=0;TU.PEDAL.rotation.x=0;TU.SGL.material.opacity=0.55;}
function birds(t,cx,cz,y){for(let i=0;i<6;i++){const a=t*0.5+i*0.9;const x=cx+Math.cos(a)*(18+i*3),z=cz+Math.sin(a)*(14+i*2);const f=Math.sin(t*12+i)*0.5;_P.set(x,y+i*0.8+Math.sin(t+i),z);_E.set(0,-a,f);_Q.setFromEuler(_E);putQ(LIFE,_P,_Q,0.9,0.08,0.25,'#2a2622');}}
scene.traverse(o=>{if(o.isInstancedMesh)o.frustumCulled=false;});
