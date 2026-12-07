// =====================================================================
// HOW IT WORKS #17 · WHY BRITAIN SPUN A 4-TON DRUM BACKWARDS (Wallis "Upkeep" bouncing bomb)
// sets far apart: LAKE (reservoir + dam, 0) · GARDEN (Wallis's garden, 400) · BEACH (Reculver test range, 800)
// no insignia, no roundels, no markings anywhere (brand safety); the dam never breaks on screen
// cartoon scale: bomber ~22 m long / 30 m span, drum 3.0 m long × 2.5 m wide, flies 18 m above the water
// =====================================================================
const QI=new THREE.Quaternion();
const HY=new THREE.Group();scene.add(HY);HY.visible=false;
const frac=x=>x-Math.floor(x);
const yawTo=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z);

const DUST=pool(900,false,0.55),SPK=pool(500,true),LIFE=pool(500,false),DEB=pool(400,false),WAT=pool(1600,false),CLD=pool(500,false),BEAM=pool(40,true,0.22);
[DUST,CLD,WAT,BEAM].forEach(p=>p.castShadow=false);NOPOST.push(SPK,BEAM);SPK.material.fog=false;BEAM.material.depthWrite=false;
function poolsBegin3(){[DUST,SPK,LIFE,DEB,WAT,CLD,BEAM].forEach(p=>p.i=0);}
function poolsEnd3(){[DUST,SPK,LIFE,DEB,WAT,CLD,BEAM].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}

// ---------------------------------------------------------------- sky (day → evening → night), fog, light rigs
const SKYC={};let SKYK=0;
function skyTex(k){k=Math.round(clamp(k,0,1)*8)/8;if(SKYC[k])return SKYC[k];const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');
  const mix=(a,b,u)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),u).getHexString();const e=Math.min(1,k/0.6),n=Math.max(0,(k-0.6)/0.4);
  const col=(d,ev,ni)=>mix(mix(d,ev,e),ni,n);
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,col('#2f74d0','#4f5f9a','#0b1430'));gr.addColorStop(0.5,col('#7fbcef','#e8a87a','#1d2d5a'));gr.addColorStop(0.78,col('#d6ecfa','#f7c27a','#2f4274'));gr.addColorStop(1,col('#eef6fb','#f2b66a','#3a4f82'));
  g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;SKYC[k]=t;return t;}
const FOGD=new THREE.Fog(LINEAR('#cfe2ee'),120,520),FOGN=new THREE.Fog(LINEAR('#1d2a4e'),90,420),FOGU=new THREE.Fog(LINEAR('#1f5a6a'),4,46),FOGB=new THREE.Fog(LINEAR('#d8e6ea'),90,460);
Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-0.0006;
// 'd' day, 'n' night (moonlight), 'u' underwater, 'b' beach (bright, hazy)
function rig(kind,x,z,r){r=r||30;const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();
  if(kind==='d'||kind==='b'){sun.position.set(x+60,90,z+50);sun.color.copy(LINEAR('#fff4e0'));sun.intensity=1.05;hemi.color.copy(LINEAR('#d6ecff'));hemi.groundColor.copy(LINEAR('#6a7a4a'));hemi.intensity=0.62;amb.intensity=0.14;scene.fog=kind==='b'?FOGB:FOGD;SKYK=kind==='b'?0.08:0;sun.castShadow=true;}
  else if(kind==='n'){sun.position.set(x-60,80,z+40);sun.color.copy(LINEAR('#9fb6ff'));sun.intensity=0.42;hemi.color.copy(LINEAR('#4a5f9a'));hemi.groundColor.copy(LINEAR('#1a2030'));hemi.intensity=0.55;amb.intensity=0.2;scene.fog=FOGN;SKYK=1;sun.castShadow=true;}
  else{sun.position.set(x+10,80,z+10);sun.color.copy(LINEAR('#bfe8f0'));sun.intensity=0.5;hemi.color.copy(LINEAR('#9fd6e0'));hemi.groundColor.copy(LINEAR('#2a4a40'));hemi.intensity=0.8;amb.intensity=0.25;scene.fog=FOGU;SKYK=0;sun.castShadow=false;}}

// ---------------------------------------------------------------- helpers
function B(par,w,h,d,c,x,y,z,rx,ry,rz,tex){const m=vbox(w,h,d,c,{tex:tex||NOISE});m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
function cyl(par,r,len,c,x,y,z,axis,seg){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg||12),vmat(c,NOISE));m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);if(axis==='z')m.rotation.x=PI/2;if(axis==='x')m.rotation.z=PI/2;par.add(m);return m;}
function textPlane(w,h,draw,ds){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:cvTex(Math.round(w*60),Math.round(h*60),draw),transparent:true,side:ds?THREE.DoubleSide:THREE.FrontSide}));}
function glow(par,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:LINEAR(c)}));m.position.set(x,y,z);par.add(m);return m;}
function water(L,x0,x1,z0,z1,y,step,cols){for(let x=x0;x<x1;x+=step)for(let z=z0;z<z1;z+=step){const r=hs(x*0.71+z*1.37);L.push([x+step/2,y-0.1,z+step/2,step,0.2,step,cols[r<0.35?0:r<0.7?1:r<0.9?2:3]]);}}
const WCOL=['#3f86b0','#4790b8','#3a7ca6','#56a0c4'],SEAC=['#4f93ad','#5a9db5','#4688a2','#6aaabf'];

// ---------------------------------------------------------------- the drum (Upkeep): steel cylinder, end rings, the spin drive boss; DRUM.userData.S spins (backspin = +x rotation)
function buildDrum(o){o=o||{};const g=new THREE.Group();const S=new THREE.Group();g.add(S);const R=1.25,L=3.0;
  const body=new THREE.Mesh(new THREE.CylinderGeometry(R,R,L,28),new THREE.MeshLambertMaterial({color:LINEAR(o.col||'#5d6266'),map:NOISE}));body.rotation.z=PI/2;body.castShadow=body.receiveShadow=true;S.add(body);
  [-1,1].forEach(s=>{const rg=new THREE.Mesh(new THREE.CylinderGeometry(R+0.06,R+0.06,0.16,28),new THREE.MeshLambertMaterial({color:LINEAR('#3d4246')}));rg.rotation.z=PI/2;rg.position.x=s*(L/2-0.08);rg.castShadow=true;S.add(rg);
    const bo=cyl(S,0.38,0.3,'#2c3033',s*(L/2+0.1),0,0,'x',14);
    // three stripes on each end so the spin reads on screen
    for(let k=0;k<3;k++){const st=new THREE.Group();st.rotation.x=k/3*PI*2;S.add(st);B(st,0.05,0.9,0.22,k?'#e9e4d6':'#cf3b2c',s*(L/2+0.02),0.62,0);}});
  for(let k=0;k<4;k++){const st=new THREE.Group();st.rotation.x=k/4*PI*2;S.add(st);B(st,L*0.92,0.06,0.1,'#43484c',0,R+0.01,0);}
  if(o.shell){const sh=new THREE.Group();g.add(sh);const SH=[];   // wooden casing turning it into a ball (Highball-like prototype)
    for(let i=0;i<14;i++){const a=i/14*PI*2;const p=new THREE.Group();p.rotation.x=a;sh.add(p);const pl=B(p,L+0.9,0.2,1.2,i%2?'#a77a46':'#9a6e3c',0,1.75,0,0,0,0,PLANK);SH.push(p);}
    [-1,1].forEach(s=>{const cap=new THREE.Mesh(new THREE.SphereGeometry(1.8,16,10,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:LINEAR('#9a6e3c'),map:PLANK}));cap.rotation.z=-s*PI/2;cap.position.x=s*(L/2+0.35);cap.scale.set(1,0.5,1);sh.add(cap);SH.push(cap);});
    g.userData.SH=SH;g.userData.shell=sh;}
  g.userData.S=S;scene.add(g);WORLDONLY.push(g);return g;}

// ---------------------------------------------------------------- the bomber: generic four-engine, green/brown top, black belly, open bay with the V-arms that hold and spin the drum; two belly lamps
function buildBomber(){const g=new THREE.Group();const L=[];const P2=(x,y,z,w,h,d,c)=>L.push([x,y,z,w,h,d,c]);const G1='#4c5438',G2='#5d4c34',BL='#1d1e21';
  for(let z=-10;z<10;z+=2){const v=hs(z*3.1);P2(0,0.4,z+1,2.6,1.6,2.02,v<0.5?G1:G2);P2(0,-0.9,z+1,2.6,1.0,2.02,BL);}
  [[10,2.4,2.4],[12,2.0,2.1]].forEach(([z,w,h])=>{P2(0,0.1,z+1,w,h*0.6,2.02,G1);P2(0,-0.7,z+1,w,h*0.4,2.02,BL);});
  P2(0,0.0,14.3,1.7,1.7,1.2,'#9fd0ec');P2(0,1.45,7.6,1.5,0.8,2.6,'#9fd0ec');P2(0,1.5,-2,1.3,0.9,1.4,'#9fd0ec');
  for(let z=-16;z<-10;z+=2)P2(0,0.2,z+1,lerp(2.4,1.2,(-10-z)/6),lerp(2.4,1.2,(-10-z)/6),2.02,(z/2)%2?G1:BL);
  P2(0,0.2,-16.6,1.2,1.3,1.2,'#9fd0ec');
  P2(0,0.6,-15,11,0.36,2.6,G1);[-1,1].forEach(s=>{P2(s*5.5,1.6,-15,0.36,3.6,2.6,G2);P2(s*5.5,1.6,-15,0.38,1.6,3.0,G2);});
  for(let s=-1;s<=1;s+=2)for(let i=0;i<7;i++){const x=s*(1.3+i*2.0+1.0),ch=lerp(5.2,2.6,i/6),zc=lerp(2.6,1.6,i/6);P2(x,0.1+i*0.05,zc,2.02,0.45,ch,i%2?G1:G2);P2(x,-0.16+i*0.05,zc,2.02,0.1,ch,BL);}
  const ENG=[-8.2,-3.8,3.8,8.2];ENG.forEach(x=>{P2(x,0.0,4.6,1.3,1.2,3.6,BL);P2(x,0.0,6.3,1.1,1.0,0.6,'#2a2b2a');});
  // bay: open, the drum hangs across the fuselage between two V-arms
  P2(-1.6,-1.5,-1,0.2,0.5,4.6,BL);P2(1.6,-1.5,-1,0.2,0.5,4.6,BL);
  boxesIn(L,NOISE,g);
  const ARMS=[];[-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*1.7,-1.4,-1);g.add(a);B(a,0.18,1.6,0.3,'#3a3d40',0,-0.7,-0.45,0.45);B(a,0.18,1.6,0.3,'#3a3d40',0,-0.7,0.45,-0.45);cyl(a,0.22,0.3,'#2a2c2e',-s*0.1,-1.5,0,'x',10);ARMS.push(a);});
  const BELT=new THREE.Group();BELT.position.set(1.95,-2.9,-1);g.add(BELT);cyl(BELT,0.3,0.5,'#2a2c2e',0,0,0,'x',10);B(BELT,0.1,1.5,0.14,'#151617',0,0.75,0.0);   // hydraulic motor + belt
  const PROPS=[];ENG.forEach(x=>{const pr=new THREE.Group();pr.position.set(x,0,6.7);g.add(pr);for(let k=0;k<3;k++){const b=new THREE.Group();b.rotation.z=k/3*PI*2;pr.add(b);B(b,0.26,1.7,0.08,'#151617',0,0.9,0);}
    const disc=new THREE.Mesh(new THREE.CircleGeometry(1.9,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.1,depthWrite:false}));disc.position.set(x,0,6.76);g.add(disc);PROPS.push(pr);});
  // the two lamps: one under the nose, one behind the bay; both tilted so their beams cross 18 m below
  const LAMPS=[];[[0,-1.45,8.4],[0,-1.45,-6.2]].forEach(p=>{const l=new THREE.Group();l.position.set(...p);g.add(l);B(l,0.5,0.3,0.5,'#2a2c2e',0,0,0);const gl=glow(l,0.36,0.06,0.36,'#fff3b0',0,-0.17,0);LAMPS.push({l,gl});});
  const DR=buildDrum();g.add(DR);DR.position.set(0,-2.9,-1);
  scene.add(g);WORLDONLY.push(g);g.userData={PROPS,ARMS,LAMPS,DR,BELT};return g;}
function propsSpin(pl,t){pl.userData.PROPS.forEach((p,i)=>p.rotation.z=t*36+i);}

// ---------------------------------------------------------------- people
function hatF(kind,col,band){return (c,{hat})=>{
  if(kind==='peak'){B(hat,0.96,0.24,0.96,col,0,0.93,0);B(hat,0.86,0.12,0.86,band||'#1e1c18',0,0.8,0);B(hat,0.7,0.05,0.3,'#1e1c18',0,0.75,0.47);B(hat,0.18,0.12,0.04,'#d8b84a',0,0.92,0.49);}
  else if(kind==='hair'){B(hat,0.86,0.18,0.86,col,0,0.86,-0.02);B(hat,0.86,0.36,0.14,col,0,0.62,-0.43);[-1,1].forEach(s=>B(hat,0.08,0.3,0.4,col,s*0.43,0.62,-0.1));}
  else if(kind==='flight'){B(hat,0.9,0.34,0.9,col,0,0.86,-0.02);[-1,1].forEach(s=>B(hat,0.1,0.46,0.42,col,s*0.45,0.5,0.02));}
  if(band==='glasses'){[-1,1].forEach(s=>{B(c.head,0.26,0.035,0.03,'#1b1a18',s*0.17,0.57,0.41);B(c.head,0.035,0.18,0.03,'#1b1a18',s*0.17+0.12,0.48,0.41);B(c.head,0.035,0.18,0.03,'#1b1a18',s*0.17-0.12,0.48,0.41);B(c.head,0.26,0.035,0.03,'#1b1a18',s*0.17,0.39,0.41);});B(c.head,0.1,0.03,0.03,'#1b1a18',0,0.55,0.41);}
  if(band==='tash')B(c.head,0.44,0.08,0.04,'#5a4a3a',0,0.32,0.41);};}
function prop(c,side,build){const h=(side==='L'?c.armL:c.armR).userData.hand;const g=new THREE.Group();h.add(g);build(g);c.props.push(g);g.visible=false;return g;}
const PP={};
// Barnes Wallis: grey three-piece suit, white hair, round glasses, tie
PP.bw=makeChar({tunic:'#666c74',legs:'#5a6068',belt:'#4a4f56',sleeve:'#666c74',skin:'#efc4a0',extra:(c,o)=>{hatF('hair','#e9e6de','glasses')(c,o);B(c.body,0.16,0.56,0.03,'#7a2a2a',0,0.6,0.26);B(c.body,0.4,0.2,0.03,'#f2efe6',0,0.84,0.25);}});PP.bw.name='Wallis';PP.bw.hero=true;
PP.cat=prop(PP.bw,'R',g=>{B(g,0.08,0.5,0.08,'#7a5232',0,-0.05,0.18);B(g,0.4,0.08,0.08,'#7a5232',0,0.22,0.18);[-1,1].forEach(s=>B(g,0.04,0.04,0.25,'#c9a56a',s*0.18,0.24,0.3));});   // little catapult
PP.marble=prop(PP.bw,'L',g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(0.11,12,8),new THREE.MeshLambertMaterial({color:LINEAR('#4fa0e6')}));m.position.set(0,-0.15,0.18);g.add(m);});
PP.jar=prop(PP.bw,'R',g=>{B(g,0.42,0.52,0.42,'#bfe4f2',0,-0.16,0.24);B(g,0.44,0.08,0.44,'#c9a56a',0,0.14,0.24);for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,6),new THREE.MeshLambertMaterial({color:LINEAR(['#e6503a','#4fa0e6','#4ac06a','#e6b543'][i%4])}));m.position.set((hs(i)-0.5)*0.26,-0.32+(i%3)*0.1,0.24+(hs(i*3)-0.5)*0.26);g.add(m);}});
PP.stone=prop(PP.bw,'R',g=>{B(g,0.3,0.08,0.24,'#8a8a84',0,-0.12,0.2);});
PP.plank=prop(PP.bw,'R',g=>{B(g,1.6,0.14,0.36,'#a77a46',0.4,-0.1,0.2,0,0,0.3,PLANK);});
// the brass: three officers in blue-grey, peaked caps, moustaches, medal ribbons
const BRASSC=[['#55657a','#efbf98'],['#4f5e72','#e8b48e'],['#5a6a80','#f0c4a0']];
PP.brass=BRASSC.map(([u,sk],i)=>{const c=makeChar({tunic:u,legs:u,belt:'#2e3440',sleeve:u,skin:sk,extra:(c,o)=>{hatF('peak',u,'#1e1c18')(c,o);hatF('none',u,'tash')(c,o);B(c.body,0.3,0.1,0.03,i%2?'#cf3b2c':'#3a6ab0',0.2,0.75,0.25);B(c.body,0.3,0.1,0.03,'#e6b543',0.2,0.66,0.25);}});c.name='officer'+i;c.root.scale.setScalar([1.1,1.05,1.14][i]);return c;});
PP.brass[1].hero=true;
PP.tea=prop(PP.brass[2],'R',g=>{B(g,0.18,0.2,0.18,'#f2efe6',0,-0.12,0.18);B(g,0.32,0.03,0.32,'#f2efe6',0,-0.22,0.18);});
PP.crew=makeChar({tunic:'#6b4a2e',legs:'#4f4d3c',belt:'#3a2a1c',sleeve:'#6b4a2e',skin:'#f2c8a4',extra:hatF('flight','#4a3220')});PP.crew.name='airman';

// ---------------------------------------------------------------- LAKE (x≈0): reservoir, dam at z=-130 (face towards +z), towers, net line, wooded hills; lakebed at -14
const DZ=-130,DH=11;   // dam face plane z, crown height above water
const LK={};
{const L=[],T=[];
  water(L,-160,160,DZ+2,90,0,4,WCOL);
  // lakebed (seen in the underwater shots)
  for(let x=-60;x<60;x+=4)for(let z=DZ;z<20;z+=4){const r=hs(x*1.3+z*0.7);L.push([x+2,-12-Math.min(2,(z-DZ)*-0.0)+(r-0.5)*0.6,z+2,4,1,4,r<0.4?'#5a6a4a':r<0.8?'#6a6a52':'#4a5a44']);}
  // banks + hills on both sides and far behind the camera side
  for(let x=-220;x<=220;x+=6)for(let z=-200;z<=120;z+=6){const inLake=Math.abs(x)<150&&z>DZ&&z<90;if(inLake)continue;const behind=z<DZ-10;
    const d=Math.max(0,Math.abs(x)-150)+Math.max(0,z-90);const h=behind?(-4-Math.max(0,30-Math.abs(x)*0.4)*0.0):Math.min(26,2+d*0.35+hs(x*0.3+z*0.7)*6);const r=hs(x*1.1+z*2.3);
    L.push([x,h/2-2,z,6,h+4,6,behind?(r<0.5?'#6f8a42':'#7d9550'):(h>14?(r<0.5?'#5f7a3c':'#6a8442'):(r<0.4?'#6f8a42':r<0.8?'#78924a':'#8a9a58'))]);}
  // valley below the dam (behind it): river and fields
  for(let z=-200;z<DZ-6;z+=4)L.push([0,-5.8,z,8,0.2,4,'#4790b8']);
  // the dam: curved gravity wall, stepped face, crown walkway with arches, two towers, sluice house
  for(let x=-150;x<=150;x+=3){const bend=-(x*x)/3200;const z=DZ+bend;
    for(let y=-14;y<DH;y+=2){const th=lerp(9,3.2,(y+14)/(DH+14));L.push([x,y+1,z-th/2,3.02,2.02,th,(Math.floor((y+14)/2)+Math.floor(x/3))%2?'#b4ad9c':'#a9a291']);}
    L.push([x,DH+0.4,z-1.6,3.02,0.8,3.6,'#c4bdaa']);if(Math.round(x/3)%2===0)L.push([x,DH+1.1,z+0.1,1.2,0.8,0.3,'#9a9384']);
    if(Math.round(x/3)%4===0)L.push([x,DH-1.4,z+0.1,1.0,1.4,0.3,'#7a7466']);}
  [-40,40].forEach(x=>{const z=DZ-(x*x)/3200;T.push([x,DH+4,z-1.2,5,8,5,'#c4bdaa']);T.push([x,DH+8.6,z-1.2,5.8,1.2,5.8,'#9a5a3a']);T.push([x,DH+9.8,z-1.2,3.6,1.2,3.6,'#9a5a3a']);
    T.push([x,DH+4.5,z+1.32,1.4,2.2,0.2,'#2a2c30']);});
  // trees on the hills (two kinds), a farm, sheep (white dots), fences
  for(let i=0;i<140;i++){const side=i%2?1:-1;const x=side*(156+hs(i*3.3)*60),z=-120+hs(i*7.1)*200;const h=4+hs(i*5)*5;const y=Math.min(26,2+(Math.abs(x)-150)*0.35)-1;
    T.push([x,y+h/2,z,0.7,h,0.7,'#4a3a2a']);T.push([x,y+h+1.2,z,3.4+hs(i)*1.6,3.2,3.4,hs(i*7)<0.5?'#3f6a34':'#4a7a3c']);}
  T.push([170,18,40,8,5,6,'#d9d2c0']);T.push([170,21.6,40,8.6,2.2,6.6,'#7a3a2a']);
  for(let i=0;i<10;i++)T.push([160+hs(i*9)*30,9+hs(i*4)*3,70+hs(i*5)*20,1.2,0.8,0.7,'#f2efe6']);
  LK.st=boxesIn(L,NOISE);LK.props=boxesIn(T,NOISE);}
// torpedo nets: buoys on a line at z=NZ, net hanging to -10 (only drawn as a grid of thin dark bars)
const NZ=-100;const NET=new THREE.Group();scene.add(NET);WORLDONLY.push(NET);
{const L=[];for(let x=-60;x<=60;x+=2){L.push([x,0.35,NZ,1.4,1.0,1.4,x%4?'#e36a2a':'#e9e4d6']);L.push([x,-5,NZ,0.08,10,0.08,'#2a2c2e']);}
 for(let y=-10;y<=0;y+=1.2)L.push([0,y,NZ,120,0.08,0.08,'#2a2c2e']);boxesIn(L,NOISE,NET);}
// the gag: a basketball hoop on the dam crown, centre
const HOOP=new THREE.Group();scene.add(HOOP);WORLDONLY.push(HOOP);HOOP.position.set(0,DH+0.8,DZ-1.0);
{B(HOOP,0.4,9,0.4,'#e9e4d6',0,4.5,-1.4);B(HOOP,6,3.8,0.3,'#f2efe6',0,9.6,-1.0);B(HOOP,2.4,1.6,0.32,'#cf3b2c',0,9.2,-0.98);B(HOOP,2.0,1.2,0.34,'#f2efe6',0,9.2,-0.97);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(1.8,0.12,8,24),new THREE.MeshLambertMaterial({color:LINEAR('#e36a2a')}));rim.rotation.x=PI/2;rim.position.set(0,8.2,1.0);HOOP.add(rim);
 for(let i=0;i<10;i++){const a=i/10*PI*2;B(HOOP,0.05,1.8,0.05,'#f2efe6',Math.cos(a)*1.5,7.3,1.0+Math.sin(a)*1.5);}}
const PL=buildBomber();
// a lone tea cup the hook drum knocks over? no: ducks on the lake (LIFE pool) — background life
function ducks(t,cx,cz){for(let i=0;i<6;i++){const x=cx+(hs(i*3)-0.5)*40+Math.sin(t*0.3+i)*2,z=cz+(hs(i*7)-0.5)*30;_P.set(x,0.3,z);putQ(LIFE,_P,QI,0.6,0.4,0.9,'#5a4a32');_P.set(x,0.75,z+0.4);putQ(LIFE,_P,QI,0.3,0.3,0.3,'#3a7a4a');}}
function birds(t,cx,cz,y,col){for(let i=0;i<7;i++){const a=t*0.5+i*0.9;const x=cx+Math.cos(a)*(18+i*3),z=cz+Math.sin(a)*(14+i*2);const f=Math.sin(t*12+i)*0.5;_P.set(x,y+i*0.8+Math.sin(t+i),z);_E.set(0,-a,f);_Q.setFromEuler(_E);putQ(LIFE,_P,_Q,0.9,0.08,0.25,col||'#2a2622');}}
// splash: white/blue cubes in a crown + column; k = time since impact
function splash(p,k,size,sd){if(k<0||k>1.6)return;const n=40;for(let i=0;i<n;i++){const a=i/n*PI*2+hs(i+sd)*0.3;const v=size*(0.6+hs(i*3+sd)*0.7);const up=size*(1.2+hs(i*5+sd)*1.4);
  const x=p.x+Math.cos(a)*v*k*1.6,z=p.z+Math.sin(a)*v*k*1.6,y=Math.max(0,p.y+up*k*2.2-4.9*k*k*size*0.6);const s=0.25*size*(1-k/1.8);if(s<=0)continue;_P.set(x,y,z);putQ(WAT,_P,QI,s,s,s,i%3?'#f2f8fb':'#cfe6f2');}
  const ring=Math.min(1,k*1.5);for(let i=0;i<24;i++){const a=i/24*PI*2;_P.set(p.x+Math.cos(a)*size*2.2*ring,0.12,p.z+Math.sin(a)*size*2.2*ring);putQ(WAT,_P,QI,0.6*size*(1-k/1.6),0.12,0.6*size*(1-k/1.6),'#e9f4fa');}}
// skipping path: list of hops [x0..]; returns position along -z with bounces; spin read from it
function hopPath(t,o){// o: {z0,v,hops:[[len,h],...],y0}
  let z=o.z0,tt=t;const v=o.v;for(let i=0;i<o.hops.length;i++){const [len,h]=o.hops[i];const d=len/v;if(tt<d){const u=tt/d;return {p:V(o.x||0,o.y0!=null&&i===0?lerp(o.y0,0,u*u)+4*h*u*(1-u)*(o.y0?0:1):4*h*u*(1-u),z-len*u),hop:i,u,impact:i};}tt-=d;z-=len;}
  return {p:V(o.x||0,0,z),hop:o.hops.length,u:1,impact:o.hops.length,rest:tt};}

// ---------------------------------------------------------------- GARDEN (x≈400): lawn, brick wall, shed, rose bushes, the garden tub, potting table with the marble jar
const GX=400;const GD={TUB:V(GX+2.5,0,1.5),TABLE:V(GX-3.4,0,-1.2)};
{const L=[],T=[];
  for(let x=-50;x<=50;x+=2)for(let z=-40;z<=40;z+=2){const r=hs(x*7.1+z*3.3);L.push([GX+x,-0.5,z,2,1,2,r<0.3?'#6f9a42':r<0.6?'#78a24a':r<0.85?'#68913e':'#80a85a']);}
  for(let x=-14;x<=14;x+=1){T.push([GX+x,1.0,-8,1,2.0,0.6,(Math.floor(x))%2?'#a5523a':'#9a4a34']);T.push([GX+x,2.15,-8,1.02,0.3,0.8,'#8a8a80']);}
  for(let z=-8;z<=10;z+=1)T.push([GX-14,1.0,z,0.6,2.0,1,(z%2)?'#a5523a':'#9a4a34']);
  T.push([GX+9,1.6,-5.5,5,3.2,4,'#7a5a3a']);T.push([GX+9,3.6,-5.5,5.6,0.8,4.6,'#4a4a50']);T.push([GX+9,1.2,-3.45,1.2,2.2,0.1,'#5a3a22']);T.push([GX+7.4,2.0,-3.45,1.0,0.8,0.1,'#bfe4f2']);
  // potting table + shelf with flower pots
  T.push([GX-3.4,1.0,-1.2,3.2,0.16,1.4,'#8a6a42']);[[-1.4,-0.5],[1.4,-0.5],[-1.4,0.5],[1.4,0.5]].forEach(([dx,dz])=>T.push([GX-3.4+dx,0.5,-1.2+dz,0.14,1.0,0.14,'#6a4a2a']));
  for(let i=0;i<3;i++)T.push([GX-4.6+i*0.5,1.3,-1.6,0.32,0.4,0.32,'#c0623a']);T.push([GX-2.2,1.2,-1.6,0.9,0.24,0.5,'#6a7a8a']);
  // rose bushes, apple tree, bird bath, watering can, wheelbarrow
  for(let i=0;i<8;i++){const x=GX-12+i*1.6;T.push([x,0.6,-6.6,1.2,1.2,1.0,'#3f6a34']);T.push([x+(hs(i)-0.5)*0.6,1.2,-6.3,0.3,0.3,0.3,i%2?'#e6503a':'#f2a0b0']);}
  T.push([GX-9,2.2,4,0.8,4.4,0.8,'#5a3a22']);T.push([GX-9,5.4,4,4.6,3.4,4.6,'#4a7a3c']);for(let i=0;i<6;i++)T.push([GX-9+(hs(i)-0.5)*3.6,4.4+hs(i*3)*1.6,4+(hs(i*5)-0.5)*3.6+2.3*(i%2?1:-1)*0,0.4,0.4,0.4,'#cf3b2c']);
  T.push([GX+6,0.5,5,0.5,1.0,0.5,'#bdb6a4']);T.push([GX+6,1.05,5,1.4,0.2,1.4,'#bdb6a4']);T.push([GX+6,1.12,5,1.1,0.06,1.1,'#7fbcef']);
  T.push([GX+4.4,0.3,3.6,0.6,0.6,0.4,'#5a7a5a']);T.push([GX+4.75,0.55,3.6,0.4,0.08,0.08,'#5a7a5a']);
  // the tub: half barrel with staves and iron hoops, water inside
  for(let i=0;i<20;i++){const a=i/20*PI*2;T.push([GD.TUB.x+Math.cos(a)*1.35,0.55,GD.TUB.z+Math.sin(a)*1.35,0.42,1.1,0.42,i%2?'#8a5a32':'#7a4e2a']);}
  for(let i=0;i<20;i++){const a=i/20*PI*2;T.push([GD.TUB.x+Math.cos(a)*1.4,0.3,GD.TUB.z+Math.sin(a)*1.4,0.44,0.1,0.44,'#3a3a3a']);T.push([GD.TUB.x+Math.cos(a)*1.4,0.85,GD.TUB.z+Math.sin(a)*1.4,0.44,0.1,0.44,'#3a3a3a']);}
  for(let x=-1;x<=1;x+=1)for(let z=-1;z<=1;z+=1)T.push([GD.TUB.x+x*0.8,0.98,GD.TUB.z+z*0.8,0.82,0.06,0.82,'#5aa0c8']);
  GD.st=boxesIn(L,NOISE);GD.props=boxesIn(T,NOISE);}
// the marble jar on the table (own object: it disappears), with a heart sticker
const JAR=new THREE.Group();scene.add(JAR);WORLDONLY.push(JAR);JAR.position.set(GX-3.0,1.08,-0.9);
{B(JAR,0.6,0.7,0.6,'#bfe4f2',0,0.35,0);B(JAR,0.62,0.1,0.62,'#c9a56a',0,0.74,0);for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,6),new THREE.MeshLambertMaterial({color:LINEAR(['#e6503a','#4fa0e6','#4ac06a','#e6b543'][i%4])}));m.position.set((hs(i)-0.5)*0.4,0.12+(i%4)*0.12,(hs(i*3)-0.5)*0.4);JAR.add(m);}
 const st=textPlane(0.4,0.4,(g,w,h)=>{g.fillStyle='#f7c6d6';g.beginPath();g.arc(w/2,h/2,w*0.48,0,PI*2);g.fill();g.fillStyle='#e6503a';g.font=`${h*0.6}px "Archivo Black"`;g.textAlign='center';g.textBaseline='middle';g.fillText('♥',w/2,h*0.55);});st.position.set(0,0.38,0.31);JAR.add(st);}
const GMAR=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.16,12,8),new THREE.MeshLambertMaterial({color:LINEAR(['#4fa0e6','#e6503a','#4ac06a'][i])}));m.castShadow=true;scene.add(m);WORLDONLY.push(m);GMAR.push(m);}
const BULB=new THREE.Group();scene.add(BULB);WORLDONLY.push(BULB);{glow(BULB,0.5,0.6,0.5,'#ffe27a',0,0.3,0);B(BULB,0.3,0.2,0.3,'#8a8a84',0,-0.1,0);}

// ---------------------------------------------------------------- BEACH (x≈800): shingle beach, sea towards -z, observer post (sandbags, table, binoculars), the twin towers of Reculver far left, gulls; the big drum on a trolley
const BXX=800;const BD={POST:V(BXX,0,6),SEA:V(BXX,0,-30)};
{const L=[],T=[];
  water(L,BXX-200,BXX+200,-260,-6,0,4,SEAC);
  for(let x=-200;x<=200;x+=4)for(let z=-6;z<=60;z+=4){const r=hs(x*1.7+z*2.9);const h=Math.min(3,Math.max(0,(z-22)*0.08));L.push([BXX+x,h-0.5,z,4,1,4,z<6?(r<0.5?'#d8c9a0':'#cdbd92'):(r<0.4?'#b3a690':r<0.8?'#a89a84':'#8a9a58')]);}
  // groynes (wooden breakwaters) into the sea
  [-40,-10,30,60].forEach(x=>{for(let z=-24;z<=4;z+=1.2)T.push([BXX+x,0.4,z,0.5,1.2,1.0,'#6a4a2a']);});
  // the observer post: sandbags in a U, a table with a map, a flag pole (plain pennant)
  for(let i=0;i<16;i++){const a=i/15*PI;T.push([BXX+Math.cos(a)*5.4,0.4+((i%2)*0.0),8-Math.sin(a)*3.2+0.6,1.2,0.6,0.8,'#b0a07a']);T.push([BXX+Math.cos(a)*5.4,1.0,8-Math.sin(a)*3.2+0.6,1.1,0.6,0.7,'#a8986e']);}
  T.push([BXX+3.6,1.0,9.6,2.4,0.14,1.2,'#7a5a3a']);[[-1,-0.4],[1,-0.4],[-1,0.4],[1,0.4]].forEach(([dx,dz])=>T.push([BXX+3.6+dx,0.5,9.6+dz,0.12,1.0,0.12,'#5a3a22']));T.push([BXX+3.6,1.1,9.6,1.6,0.04,0.9,'#efe9d6']);
  T.push([BXX+9,4,13,0.2,8,0.2,'#e9e4d6']);
  // Reculver: two square towers of the old church on a low cliff, far left
  [[-130,-2],[-124,-2]].forEach(([x,z])=>{T.push([BXX+x,9,z+12,4.5,18,4.5,'#c9c2ae']);T.push([BXX+x,19.5,z+12,3.2,3,3.2,'#c9c2ae']);T.push([BXX+x,22,z+12,0.6,2.6,0.6,'#6a6a62']);});
  T.push([BXX-127,5,10,8,10,6,'#c9c2ae']);for(let x=-160;x<=-100;x+=4)T.push([BXX+x,1.5,12,4,5,8,'#9a8a6a']);
  // huts, a lorry, cable drum, crates
  T.push([BXX+22,2,20,8,4,5,'#6a6f5a']);T.push([BXX+22,4.4,20,8.6,0.8,5.6,'#4a4a50']);T.push([BXX+14,1.2,18,3,1.6,6,'#5d6145']);T.push([BXX+14,1.6,21.6,2.4,2.2,1.4,'#5d6145']);
  for(let i=0;i<6;i++)T.push([BXX-28+(i%3)*1.1,0.45+Math.floor(i/3)*0.9,22,1.0,0.9,1.0,'#8a6a42']);
  BD.st=boxesIn(L,NOISE);BD.props=boxesIn(T,NOISE);}
const BIG=buildDrum({});BIG.position.set(BXX-13,1.55,11);   // the 4-ton drum on the beach (scaled from a marble in shot 9)
const TROL=new THREE.Group();scene.add(TROL);WORLDONLY.push(TROL);TROL.position.set(BXX-13,0,11);{B(TROL,3.6,0.3,2.2,'#4a4f56',0,0.3,0);[-1,1].forEach(s=>[-1,1].forEach(r=>cyl(TROL,0.3,0.24,'#1d1e1b',s*1.4,0.3,r*1.15,'z',10)));}
const BMAR=new THREE.Mesh(new THREE.SphereGeometry(0.16,12,8),new THREE.MeshLambertMaterial({color:LINEAR('#4fa0e6')}));BMAR.castShadow=true;scene.add(BMAR);WORLDONLY.push(BMAR);
const SDR=buildDrum({shell:true});   // test drop with the wooden shell
const FDR=buildDrum({});             // free drum (skipping at the lake / beach)
const BTAG=textPlane(2.4,1.0,(g,w,h)=>{g.fillStyle='#efe9d6';g.fillRect(0,0,w,h);g.strokeStyle='#1d1b16';g.lineWidth=h*0.06;g.strokeRect(h*0.05,h*0.05,w-h*0.1,h*0.9);g.fillStyle='#1d1b16';g.font=`${h*0.42}px "Archivo Black"`;g.textAlign='center';g.textBaseline='middle';g.fillText('4 TONS',w/2,h*0.54);},true);
BTAG.position.set(BXX-13,3.6,12.3);scene.add(BTAG);WORLDONLY.push(BTAG);
// homework: a stack of exercise books + papers next to Wallis on the lake shore (puenta)
const HW=new THREE.Group();scene.add(HW);WORLDONLY.push(HW);{for(let i=0;i<14;i++)B(HW,0.9+hs(i)*0.2,0.14,0.7,i%3?'#efe9d6':'#3a6ab0',(hs(i*3)-0.5)*0.15,0.07+i*0.15,(hs(i*5)-0.5)*0.12,0,(hs(i*7)-0.5)*0.4,0);
 const lb=textPlane(1.2,0.4,(g,w,h)=>{g.fillStyle='#cf3b2c';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`${h*0.55}px "Silkscreen"`;g.textAlign='center';g.textBaseline='middle';g.fillText('MATHS',w/2,h*0.55);});lb.position.set(0,2.3,0.4);HW.add(lb);}
const SST=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.08,0.26),vmat('#8a8a84',NOISE));SST.castShadow=true;scene.add(SST);WORLDONLY.push(SST);   // skipping stone

function park(){[NET,HOOP,JAR,BULB,BIG,TROL,BMAR,SDR,FDR,BTAG,HW,SST,...GMAR].forEach(g=>g.visible=false);PL.visible=false;PL.userData.LAMPS.forEach(L=>L.gl.visible=false);
  PL.userData.DR.visible=true;BIG.scale.setScalar(1);BIG.userData.S.rotation.x=0;FDR.userData.S.rotation.x=0;
  if(SDR.userData.SH)SDR.userData.SH.forEach((p,i)=>{p.position.set(0,0,0);p.visible=true;});}
scene.traverse(o=>{if(o.isInstancedMesh)o.frustumCulled=false;});
