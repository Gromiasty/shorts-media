// =====================================================================
// HOW IT WORKS #18 · WHY THIS SHELL CARRIED A TINY RADAR (VT proximity fuze, WW2)
// sets far apart: SKY (0) · BENCH (200) · RANGE (400, cannon) · COAST (600) · LAND (800)
// no insignia, no roundels, no markings (brand safety); no wreck, no fire, no people hit; only the shell, the plane (a cardboard target in the gag) and cartoon puffs
// forward direction of every model is -z
// =====================================================================
const QI=new THREE.Quaternion();
const HY=new THREE.Group();scene.add(HY);HY.visible=false;
const frac=x=>x-Math.floor(x);
const yawTo=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z);
const DYN=[];                                   // dynamic groups hidden by park()
const own=g=>{scene.add(g);WORLDONLY.push(g);DYN.push(g);g.visible=false;return g;};

const PUF=pool(700,false,0.9),SPK=pool(500,true),DUST=pool(300,false,0.55);
[PUF,DUST].forEach(p=>p.castShadow=false);NOPOST.push(SPK);SPK.material.fog=false;
function poolsBegin3(){[PUF,SPK,DUST].forEach(p=>p.i=0);}
function poolsEnd3(){[PUF,SPK,DUST].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}

// ---------------------------------------------------------------- sky, fog, light rigs
const SKYC={};let SKYK=0;
function skyTex(k){k=Math.round(clamp(k,0,1)*8)/8;if(SKYC[k])return SKYC[k];const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');
  const mix=(a,b,u)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),u).getHexString();
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,mix('#2f74d0','#4f5f9a',k));gr.addColorStop(0.5,mix('#7fbcef','#e8a87a',k));gr.addColorStop(0.78,mix('#d6ecfa','#f7c27a',k));gr.addColorStop(1,mix('#f6efe0','#f9d9a0',k));
  g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;SKYC[k]=t;return t;}
const FOGD=new THREE.Fog(LINEAR('#cfe2ee'),120,520);
Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-0.0006;
function rig(kind,x,z,r){r=r||30;const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();
  sun.position.set(x+60,90,z+50);sun.color.copy(LINEAR(kind==='i'?'#fff0d8':'#fff4e0'));sun.intensity=kind==='i'?0.8:1.05;hemi.color.copy(LINEAR('#d6ecff'));hemi.groundColor.copy(LINEAR('#6a7a4a'));hemi.intensity=kind==='i'?0.8:0.62;amb.intensity=0.14;scene.fog=FOGD;SKYK=kind==='e'?0.45:0;sun.castShadow=true;}

// ---------------------------------------------------------------- helpers
function B(par,w,h,d,c,x,y,z,rx,ry,rz,tex){const m=vbox(w,h,d,c,{tex:tex||NOISE});m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
function cyl(par,r,len,c,x,y,z,axis,seg){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg||14),vmat(c,NOISE));m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);if(axis==='z')m.rotation.x=PI/2;if(axis==='x')m.rotation.z=PI/2;par.add(m);return m;}
function glow(par,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:LINEAR(c)}));m.position.set(x,y,z);par.add(m);return m;}
function textPlane(w,h,draw,ds){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:cvTex(Math.round(w*60),Math.round(h*60),draw),transparent:true,side:ds?THREE.DoubleSide:THREE.FrontSide}));}
// cartoon face on an object: planes per kind, f.set(kind)
function objFace(w,h,kinds){const g=new THREE.Group();const M={};
  const draw={n:(c,W,H)=>{eyes(c,W,H,0.12,0.04,0);mouth(c,W,H,'flat');},oops:(c,W,H)=>{eyes(c,W,H,0.17,0.05,0);mouth(c,W,H,'o');},worry:(c,W,H)=>{eyes(c,W,H,0.15,0.05,-0.8);mouth(c,W,H,'wavy');},
    ow:(c,W,H)=>{x(c,W*0.3,H*0.4,H*0.11);x(c,W*0.7,H*0.4,H*0.11);mouth(c,W,H,'o');},ok:(c,W,H)=>{eyes(c,W,H,0.13,0.05,0);mouth(c,W,H,'smile');},sleep:(c,W,H)=>{lid(c,W,H);mouth(c,W,H,'flat');},
    awake:(c,W,H)=>{eyes(c,W,H,0.19,0.07,0);mouth(c,W,H,'o');},smug:(c,W,H)=>{lid(c,W,H);mouth(c,W,H,'smile');}};
  function eyes(c,W,H,r,p,dy){[0.3,0.7].forEach(ex=>{c.fillStyle='#fff';c.beginPath();c.arc(W*ex,H*0.4,H*r,0,PI*2);c.fill();c.strokeStyle='#111';c.lineWidth=H*0.03;c.stroke();c.fillStyle='#111';c.beginPath();c.arc(W*ex,H*(0.42+(dy||0)*0.03),H*p,0,PI*2);c.fill();});}
  function lid(c,W,H){c.strokeStyle='#111';c.lineWidth=H*0.05;[0.3,0.7].forEach(ex=>{c.beginPath();c.arc(W*ex,H*0.4,H*0.1,0.1*PI,0.9*PI);c.stroke();});}
  function x(c,cx,cy,r){c.strokeStyle='#111';c.lineWidth=r*0.5;c.beginPath();c.moveTo(cx-r,cy-r);c.lineTo(cx+r,cy+r);c.moveTo(cx+r,cy-r);c.lineTo(cx-r,cy+r);c.stroke();}
  function mouth(c,W,H,k){c.strokeStyle='#111';c.fillStyle='#4a1010';c.lineWidth=H*0.05;c.beginPath();
    if(k==='flat'){c.moveTo(W*0.38,H*0.74);c.lineTo(W*0.62,H*0.74);c.stroke();}else if(k==='smile'){c.arc(W*0.5,H*0.62,H*0.16,0.15*PI,0.85*PI);c.stroke();}
    else if(k==='o'){c.arc(W*0.5,H*0.74,H*0.1,0,PI*2);c.fill();}else{c.moveTo(W*0.36,H*0.74);for(let i=1;i<=4;i++)c.lineTo(W*(0.36+i*0.07),H*(0.74+(i%2?-0.04:0.04)));c.stroke();}}
  kinds.forEach(k=>{const m=textPlane(w,h,draw[k],true);m.visible=false;M[k]=m;g.add(m);});
  g.set=k=>{for(const q in M)M[q].visible=q===k;};g.set(kinds[0]);return g;}

// ---------------------------------------------------------------- the shell: olive body, copper band, fuze cap + antenna ring at the nose (forward = -z)
function mkShell(o){o=o||{};const g=new THREE.Group();const S=new THREE.Group();g.add(S);
  cyl(S,0.55,2.2,o.col||'#6f7a3c',0,0,0.3,'z',18);cyl(S,0.58,0.22,'#b87333',0,0,1.05,'z',18);
  const nose=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.15,18),vmat('#8d8f44',NOISE));nose.rotation.x=-PI/2;nose.position.z=-1.35;nose.castShadow=true;S.add(nose);
  cyl(S,0.14,0.34,'#d7b13a',0,0,-2.0,'z',10);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.66,0.05,8,28),new THREE.MeshBasicMaterial({color:LINEAR('#ffd23a')}));ring.position.z=-0.8;S.add(ring);g.userData.ring=ring;ring.visible=false;
  g.userData.S=S;g.userData.fx=new THREE.Group();g.add(g.userData.fx);return g;}
const SH=own(mkShell()),SH2=own(mkShell()),SHB=own(mkShell());
// porch-lamp on the nose (hook-gag) and the egg timer (old fuze)
const LAMP=new THREE.Group();SH.add(LAMP);
{cyl(LAMP,0.1,0.5,'#4a4a50',0,0.62,-0.5,'y',8);const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,10),new THREE.MeshBasicMaterial({color:LINEAR('#fff2a0')}));bulb.position.set(0,1.0,-0.5);LAMP.add(bulb);LAMP.userData.bulb=bulb;
  [-1,0,1].forEach(i=>B(LAMP,0.04,0.7,0.04,'#222',i*0.18,1.0,-0.5));B(LAMP,0.6,0.06,0.6,'#222',0,1.38,-0.5);}
const CONE=new THREE.Mesh(new THREE.ConeGeometry(3.2,13,24,1,true),new THREE.MeshBasicMaterial({color:LINEAR('#fff2a0'),transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
CONE.rotation.x=PI/2;CONE.position.set(0,0.9,-7.0);CONE.visible=false;SH.add(CONE);NOPOST.push(CONE);
const EGG=new THREE.Group();SH2.add(EGG);
{cyl(EGG,0.5,0.45,'#e6e0d0',0,0.85,-0.4,'y',16);cyl(EGG,0.36,0.05,'#c8321f',0,1.1,-0.4,'y',16);B(EGG,0.1,0.28,0.1,'#222',0,1.28,-0.4);const bell=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),vmat('#d7b13a',NOISE));bell.position.set(0,1.5,-0.4);EGG.add(bell);EGG.userData.bell=bell;}

// ---------------------------------------------------------------- planes (grey target, cardboard target, small drone), forward = -z
function mkPlane(o){o=o||{};const g=new THREE.Group();const c=o.col||'#8a9099',c2=o.col2||'#5a626c';
  B(g,1.3,1.2,6,c,0,0,0);B(g,1.0,0.9,2.0,c,0,0,-3.4);B(g,9,0.18,1.7,c,0,-0.1,-0.2);B(g,3.4,0.16,1.0,c,0,0.1,2.7);B(g,0.18,1.5,1.2,c2,0,0.9,2.8);B(g,1.0,0.5,1.2,'#9fd3ea',0,0.75,-1.0);
  const pr=new THREE.Group();pr.position.set(0,0,-4.4);g.add(pr);B(pr,0.2,3.2,0.12,'#2a2a2e',0,0,0);B(pr,3.2,0.2,0.12,'#2a2a2e',0,0,0);g.userData.prop=pr;
  if(o.tape){[-1.5,1.2].forEach(z=>B(g,1.36,1.26,0.4,'#eadcb2',0,0,z));B(g,0.5,0.02,9.2,'#eadcb2',0,0.0,-0.2).scale.set(1,1,0.001);}
  if(o.face){const f=objFace(2.2,1.3,['n','oops','ow']);f.position.set(0.67,0.05,-1.0);f.rotation.y=PI/2;g.add(f);g.userData.face=f;const f2=objFace(2.2,1.3,['n','oops','ow']);f2.position.set(-0.67,0.05,-1.0);f2.rotation.y=-PI/2;g.add(f2);g.userData.face2=f2;
    const set=g.userData.setFace=k=>{f.set(k);f2.set(k);};}
  return g;}
const PLN=own(mkPlane()),TG=own(mkPlane({col:'#c9a46b',col2:'#b08a52',tape:true,face:true})),DRN=own(mkPlane({col:'#4a4f57',col2:'#383c43'}));DRN.scale.setScalar(0.5);

// ---------------------------------------------------------------- radio waves: rings that travel from A to B (and optionally back)
const RINGS=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.RingGeometry(0.86,1.0,40),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:0.8,side:THREE.DoubleSide,depthWrite:false}));m.visible=false;scene.add(m);WORLDONLY.push(m);NOPOST.push(m);RINGS.push(m);}
function waves(t,a,b,o){o=o||{};const n=o.n||5,rate=o.rate||1.6,sc=o.sc||1;const col=o.col||'#ffe27a',off=o.off||0;const d=b.clone().sub(a);const L=d.length();
  for(let i=0;i<n;i++){const m=RINGS[(o.slot||0)+i];if(!m)continue;const u=frac(t*rate-i/n+off);const p=a.clone().lerp(b,o.back?1-u:u);m.position.copy(p);m.lookAt(p.clone().add(d));
    const s=sc*(0.5+u*2.2);m.scale.setScalar(s);m.material.color.set(col);m.material.opacity=0.85*(1-u*0.75);m.visible=true;}}

// ---------------------------------------------------------------- cannon (forward -z), barrel elevates with BAR.rotation.x
function mkCannon(){const g=new THREE.Group();const BAR=new THREE.Group();BAR.position.set(0,1.5,0);g.add(BAR);
  cyl(BAR,0.5,4.4,'#3d4348',0,0,-1.2,'z',16);cyl(BAR,0.65,0.7,'#2c3033',0,0,-3.3,'z',16);cyl(BAR,0.6,0.5,'#2c3033',0,0,0.9,'z',16);
  B(g,2.4,0.5,3.2,'#6a5a42',0,0.7,0.6);B(g,0.4,1.4,2.0,'#6a5a42',-1.0,1.0,0.2);B(g,0.4,1.4,2.0,'#6a5a42',1.0,1.0,0.2);
  [-1.45,1.45].forEach(x=>{cyl(g,1.05,0.4,'#5a3a22',x,1.05,0.4,'x',16);cyl(g,0.25,0.5,'#2c3033',x,1.05,0.4,'x',8);});g.userData.BAR=BAR;return g;}
const CAN=own(mkCannon()),CAN2=own(mkCannon());

// ---------------------------------------------------------------- glass tube with a face, a helmet, a jar of wax and oil
function mkTube(){const g=new THREE.Group();
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,1.5,16),new THREE.MeshLambertMaterial({color:LINEAR('#bfe8f0'),transparent:true,opacity:0.38,depthWrite:false}));gl.position.y=0.85;g.add(gl);
  const top=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,10,0,PI*2,0,PI/2),gl.material);top.position.y=1.6;g.add(top);
  cyl(g,0.07,1.1,'#ffb347',0,0.85,0,'y',8).material=new THREE.MeshBasicMaterial({color:LINEAR('#ffb347')});cyl(g,0.46,0.22,'#2a2a2e',0,0.1,0,'y',16);
  for(let i=0;i<5;i++){const a=i/5*PI*2;B(g,0.05,0.35,0.05,'#aaa',Math.cos(a)*0.28,-0.2,Math.sin(a)*0.28);}
  const f=objFace(0.9,0.9,['n','worry','ow','ok']);f.position.set(0,0.95,0.44);g.add(f);g.userData.face=f;
  const hel=new THREE.Group();g.add(hel);B(hel,0.95,0.24,0.95,'#e8a23a',0,1.9,0);B(hel,0.5,0.18,0.5,'#e8a23a',0,2.1,0);hel.visible=false;g.userData.hel=hel;return g;}
const TB=own(mkTube()),TB2=own(mkTube());
function mkJar(){const g=new THREE.Group();
  const gl=new THREE.Mesh(new THREE.BoxGeometry(3,3.6,3),new THREE.MeshLambertMaterial({color:LINEAR('#d8f0f4'),transparent:true,opacity:0.22,depthWrite:false}));gl.position.y=1.8;g.add(gl);
  const wax=new THREE.Mesh(new THREE.BoxGeometry(2.8,2.2,2.8),new THREE.MeshLambertMaterial({color:LINEAR('#e8c24a'),transparent:true,opacity:0.62,depthWrite:false}));wax.position.y=1.3;g.add(wax);
  const oil=new THREE.Mesh(new THREE.BoxGeometry(2.8,0.9,2.8),new THREE.MeshLambertMaterial({color:LINEAR('#5a3a14'),transparent:true,opacity:0.7,depthWrite:false}));oil.position.y=2.85;g.add(oil);
  B(g,3.2,0.3,3.2,'#8a6a42',0,3.75,0);g.userData.wax=wax;g.userData.oil=oil;return g;}
const JAR=own(mkJar());
// hearing aid (beige crescent + earpiece) with a tiny cannon on it
function mkHA(){const g=new THREE.Group();const arc=new THREE.Mesh(new THREE.TorusGeometry(1.2,0.24,10,22,PI),vmat('#e9c9a2',NOISE));arc.rotation.z=0;arc.position.y=0.6;g.add(arc);
  B(g,0.9,1.2,0.7,'#e9c9a2',1.2,0.5,0);B(g,0.3,0.3,0.3,'#8a6a52',1.2,0.1,0.4);cyl(g,0.2,0.7,'#d7b13a',-1.2,0.35,0,'y',10);
  const bar=new THREE.Group();bar.position.set(0.6,1.5,0);g.add(bar);cyl(bar,0.2,1.8,'#3d4348',-0.5,0,0,'x',12);g.userData.bar=bar;return g;}
const HA=own(mkHA());
// battery with a nightcap
function mkBat(){const g=new THREE.Group();B(g,1.6,2.1,1.2,'#2f6bd0',0,1.05,0);B(g,0.5,0.25,0.5,'#c0c4cc',0,2.2,0);B(g,1.62,0.3,1.22,'#c8321f',0,1.5,0);
  const f=objFace(1.2,1.2,['sleep','awake','smug']);f.position.set(0,0.75,0.62);g.add(f);g.userData.face=f;
  const cap=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.1,10),vmat('#c8321f',NOISE));cap.position.set(0.15,2.9,0);cap.rotation.z=-0.3;g.add(cap);const pom=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),vmat('#fff',NOISE));pom.position.set(0.5,3.4,0);g.add(pom);g.userData.cap=cap;g.userData.pom=pom;
  g.userData.Z=[0,1,2].map(i=>{const z=textPlane(0.7,0.7,(c,W,H)=>{c.fillStyle='#fff';c.strokeStyle='#143866';c.lineWidth=2;c.font='bold 30px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';c.strokeText('Z',W/2,H/2);c.fillText('Z',W/2,H/2);},true);g.add(z);return z;});return g;}
const BAT=own(mkBat());
// price tag (two sides: $732 / $18)
function mkTag(){const g=new THREE.Group();const mk=(txt,bg,fg)=>textPlane(3.2,2.0,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#5a3a22';c.lineWidth=1.5;c.strokeRect(1,1,W-2,H-2);c.fillStyle=fg;c.font='34px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+1);},true);
  const a=mk('$732','#f4ead0','#c8321f'),b=mk('$18','#f4ead0','#2f8f46');g.add(a,b);b.visible=false;g.userData.a=a;g.userData.b=b;B(g,0.06,1.6,0.06,'#999',0,1.7,0);
  const hole=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.04,6,10),vmat('#999',NOISE));hole.position.set(-1.35,0.75,0.02);g.add(hole);return g;}
const TAG=own(mkTag());
// signs
const mkSign=(txt,bg,fg,w,h)=>{const g=new THREE.Group();B(g,0.25,3.2,0.25,'#5a3a22',0,1.6,0);const p=textPlane(w||5,h||2.4,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#5a3a22';c.lineWidth=2;c.strokeRect(1,1,W-2,H-2);c.fillStyle=fg;c.font='28px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+1);},true);p.position.set(0,3.4,0.15);g.add(p);return g;};
const SIGN_H=own(mkSign('HOPE','#f4ead0','#143866')),SIGN_L=own(mkSign('OVER LAND','#f4ead0','#143866',6,2.4));
const NOX=new THREE.Group();SIGN_L.add(NOX);{const ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,0.22,8,28),new THREE.MeshBasicMaterial({color:LINEAR('#d8261c')}));ring.position.set(0,3.4,0.4);NOX.add(ring);const bar=new THREE.Mesh(new THREE.BoxGeometry(3.8,0.4,0.2),ring.material);bar.position.set(0,3.4,0.4);bar.rotation.z=PI/4;NOX.add(bar);}
const NOH=new THREE.Group();SIGN_H.add(NOH);{const m=new THREE.MeshBasicMaterial({color:LINEAR('#d8261c')});const bar=new THREE.Mesh(new THREE.BoxGeometry(5.6,0.3,0.2),m);bar.position.set(0,3.4,0.4);bar.rotation.z=0.4;NOH.add(bar);}
// the dud lying on the grass + the spy
const DUD=own(mkShell({col:'#5f6a35'}));
const PP={spy:makeChar({tunic:'#7a6a52',legs:'#3a3a44',hat:'bigcap',capc:'#4a3d30',hair:'#222'})};
const PHOTO=new THREE.Group();scene.add(PHOTO);PHOTO.visible=false;{B(PHOTO,0.9,0.6,0.5,'#222',0,0,0);cyl(PHOTO,0.22,0.3,'#555',0,0,0.35,'z',10);glow(PHOTO,0.2,0.12,0.05,'#fff7c0',0.25,0.4,0);}
WORLDONLY.push(PHOTO);
const FLASHM=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.9,depthWrite:false}));FLASHM.visible=false;scene.add(FLASHM);NOPOST.push(FLASHM);WORLDONLY.push(FLASHM);

// ---------------------------------------------------------------- set dressers (static)
const BX0=200,RX=400,CX=600,LX=800;
{ // sky: voxel clouds on a ring around the origin
  const L=[];for(let i=0;i<46;i++){const a=hs(i)*PI*2,r=70+hs(i*3)*120,cx=Math.cos(a)*r,cz=-Math.abs(Math.sin(a))*r-35,cy=-18+hs(i*7)*70,w=4+Math.floor(hs(i*5)*6);
    for(let k=0;k<w;k++)for(let j=0;j<2;j++){L.push([cx+k*3-w*1.5,cy+j*1.5,cz+(hs(k+i)-0.5)*3,3.4,1.8,3.4,'#fbfdff']);}}
  boxesIn(L,NOISE,null,false);
}
{ // bench: lab floor, back wall, long bench with a poster
  const L=[];ground(L,BX0-18,BX0+18,-14,10,(x,z)=>((x+z)&1)?'#c9bfa8':'#b8ad94');addStatic(L,NOISE,false);
  boxesIn([[BX0,0.1,-3,16,0.5,7,'#8a6a42'],[BX0-7.4,-0.6,-3,0.8,1.6,6.4,'#6a4a2a'],[BX0+7.4,-0.6,-3,0.8,1.6,6.4,'#6a4a2a'],[BX0,6,-14,40,14,0.6,'#d9d2c0'],[BX0-12,3.2,-13.2,6,0.4,1.4,'#6a4a2a'],[BX0+12,3.2,-13.2,6,0.4,1.4,'#6a4a2a'],[BX0+12,5,-13.4,1.4,1.6,0.8,'#2f6bd0'],[BX0-12,4.8,-13.4,1.2,1.2,0.8,'#c8321f']],NOISE);
}
{ // range: grass, sandy track, sea behind
  const L=[];ground(L,RX-24,RX+24,-30,24,(x,z)=>{const r=hs(x*13+z*7);return r<0.3?'#6fae4a':r<0.65?'#7cba55':r<0.9?'#69a845':'#8ac864';});addStatic(L,GRASST,false);
  const W=[];for(let x=RX-60;x<RX+60;x+=6)for(let z=-130;z<-32;z+=6)W.push([x+3,-0.7,z+3,6,0.2,6,['#3f86b0','#4790b8','#3a7ca6','#56a0c4'][Math.floor(hs(x*0.7+z*1.3)*4)]]);boxesIn(W,NOISE,null,false);
  const T=[];cypress(T,RX-20,-18,9);cypress(T,RX+22,-14,10);olive(T,RX+16,10);olive(T,RX-22,8);addStatic(T,NOISE,true);
}
{ // coast: sand + cliff + sea
  const L=[];ground(L,CX-26,CX+26,-6,26,(x,z)=>{const r=hs(x*7+z*13);return z>10?(r<0.5?'#7cba55':'#6fae4a'):(r<0.5?'#e6d3a0':'#dcc690');});
  for(let x=CX-26;x<=CX+26;x++)for(let z=14;z<=26;z++){if(z>20&&hs(x+z*3)>0.4)L.push([x,0.5,z,'#8d8a80']);if(z>23)L.push([x,1.5,z,'#9a968a']);}
  addStatic(L,NOISE,true);const W=[];for(let x=CX-90;x<CX+90;x+=6)for(let z=-140;z<-6;z+=6)W.push([x+3,-0.7,z+3,6,0.2,6,['#3f86b0','#4790b8','#3a7ca6','#56a0c4'][Math.floor(hs(x*0.7+z*1.3)*4)]]);boxesIn(W,NOISE,null,false);
}
{ // land: green, a little fence, trees
  const L=[];ground(L,LX-24,LX+24,-24,24,(x,z)=>{const r=hs(x*11+z*5);return r<0.3?'#5fa040':r<0.7?'#6bae48':'#78bc54';});addStatic(L,GRASST,false);
  const T=[];cypress(T,LX-18,-12,8);cypress(T,LX+18,-16,9);olive(T,LX+14,14);olive(T,LX-16,12);addStatic(T,NOISE,true);
  const F=[];for(let x=-20;x<=20;x+=2){F.push([LX+x,0.7,-20,0.3,1.4,0.3,'#8a6a42']);}F.push([LX,1.2,-20,40,0.25,0.2,'#8a6a42'],[LX,0.6,-20,40,0.25,0.2,'#8a6a42']);boxesIn(F,NOISE);
}


// ---------------------------------------------------------------- extra detail (static dressing, behind/beside the action)
{ // SKY: contrail, balloons, bird flocks, far cloud bank, far hills, far planes, lighthouse island
  const L=[];
  for(let i=0;i<80;i++)L.push([-150+i*4,44+i*0.2,-130,4,0.6,0.6,'#ffffff']);                 // contrail
  for(let k=0;k<3;k++){const bx=[-34,30,52][k],by=[19,26,15][k],bz=[-48,-70,-40][k],c=['#e24a3a','#f0b73a','#3a8ee0'][k];
    for(let y=0;y<5;y++){const w=y<1?2:y<4?4:3;L.push([bx,by+y*1.2,bz,w*1.2,1.2,w*1.2,y%2?'#fff3d8':c]);}
    L.push([bx,by-1.8,bz,1.4,0.8,1.4,'#6a4a2a']);for(const dx of[-0.9,0.9])L.push([bx+dx,by-0.6,bz,0.15,1.6,0.15,'#444']);}
  for(let f=0;f<5;f++){const fx=-60+f*28,fy=18+hs(f)*10,fz=-30-hs(f*3)*22;for(let b=0;b<7;b++){const o=(b>>1)+1,sd=b%2?1:-1;if(b===0){L.push([fx,fy,fz,0.7,0.25,0.25,'#2a2a30']);continue;}L.push([fx+sd*o*0.9,fy-o*0.35,fz+o*0.5,0.9,0.18,0.25,'#2a2a30']);}}

  
  for(let i=0;i<3;i++){const px=-40+i*45,py=34+i*3,pz=-110;L.push([px,py,pz,4,0.5,0.6,'#9aa6b4'],[px,py,pz,0.6,0.5,3.5,'#9aa6b4'],[px+1.7,py+0.6,pz,0.5,1,0.4,'#9aa6b4']);}
  boxesIn(L,NOISE,null,false);
}
{ // BENCH: shelves with bottles, pegboard, chalkboard, clock, crates, barrels, coil, scope
  const L=[],c=BX0;
  const W='#d9d2c0';
  L.push([c-15,5.3,-13.3,9,0.35,0.9,'#6a4a2a'],[c-15,7.4,-13.3,9,0.35,0.9,'#6a4a2a'],[c+15,5.3,-13.3,9,0.35,0.9,'#6a4a2a'],[c+15,7.4,-13.3,9,0.35,0.9,'#6a4a2a']);
  const cols=['#4aa8d8','#e2563c','#5fc37a','#e8b93a','#9a6ad8'];
  for(const sx of[-15,15])for(const sy of[5.3,7.4])for(let i=0;i<7;i++){const h=0.9+hs(i*3+sx+sy)*1.1;L.push([c+sx-3.6+i*1.2,sy+0.2+h/2,-13.3,0.55,h,0.55,cols[(i+Math.floor(sy))%5]],[c+sx-3.6+i*1.2,sy+0.2+h+0.2,-13.3,0.3,0.4,0.3,'#bbb']);}
  L.push([c-8,9.6,-13.6,7,4.4,0.2,'#7a5a34'],[c-8,9.6,-13.5,6.4,3.8,0.2,'#2c4a3c']);                    // chalkboard
  for(let i=0;i<7;i++)L.push([c-10.4+i*0.8,9.6+Math.sin(i*0.9)*0.9,-13.38,0.55,0.12,0.05,'#f4f4f0']);
  L.push([c-9,8.2,-13.38,3,0.12,0.05,'#f4f4f0'],[c-6.6,10.9,-13.38,1.4,0.12,0.05,'#f4f4f0']);
  L.push([c+8,9.8,-13.6,5.2,4,0.2,'#c9a86a']);                                                          // pegboard with tool outlines
  for(let i=0;i<6;i++)L.push([c+6+i*0.8,10.3-(i%2)*0.5,-13.45,0.22,1.7+(i%3)*0.4,0.1,'#4a4a52'],[c+6+i*0.8,11.2-(i%2)*0.5+(i%3)*0.2,-13.45,0.7,0.35,0.1,'#4a4a52']);
  for(let a=0;a<12;a++){const an=a/12*Math.PI*2;L.push([c+22+Math.cos(an)*1.7,11.3+Math.sin(an)*1.7,-13.5,0.35,0.35,0.15,a%3?'#222':'#c33']);} L.push([c+22,11.3,-13.4,0.2,1.3,0.12,'#222'],[c+22.4,11.3,-13.4,1,0.2,0.12,'#c33']);   // wall clock
  for(const sx of[-17,17]){L.push([c+sx,0.9,-9,2.4,2.4,2.4,'#b98a4e'],[c+sx+1.2,0.4,-6.5,2,1.4,2,'#a9783e'],[c+sx,3.2,-9,2.4,2.2,2.4,'#c9985a']);}
  for(let b=0;b<2;b++){const x=c-19+b*38,z=-4;for(let y=0;y<3;y++)L.push([x,0.5+y*0.8,z,1.5-y*0.05,0.8,1.5,y===1?'#7a4a2a':'#8a5a34']);}
  L.push([c+13,1.3,-5,1.3,0.2,1.3,'#444'],[c+13,2.3,-5,0.35,2.1,0.35,'#888'],[c+13,3.6,-5,1.6,0.7,1.6,'#c8d0d8'],[c+13,4.3,-5,0.8,0.6,0.8,'#e8eef4']);  // coil
  L.push([c+15,1.1,-3,2.6,1.9,1.6,'#3a4a40'],[c+15,1.3,-2.15,2,1.2,0.1,'#0d1a14'],[c+15.8,0.6,-2.1,0.35,0.35,0.15,'#d33'],[c+14.2,0.6,-2.1,0.35,0.35,0.15,'#e8b93a']); // oscilloscope
  for(let i=0;i<5;i++)L.push([c-13+i*0.35,0.65,-5,0.3,0.3,0.3,i%2?'#888':'#b87333']);                      // loose gears/bolts
  boxesIn(L,NOISE,null,false);
}
{ // RANGE: sandbag wall, crates, tents, flags, targets, rocks, bushes, hills, far ship
  const L=[],c=RX;
  for(let r=0;r<3;r++)for(let i=0;i<10;i++)L.push([c-16+i*1.5+(r%2)*0.7,0.35+r*0.7,-9,1.4,0.7,1,'#c8b27a']);          // sandbag wall left-back
  for(let r=0;r<2;r++)for(let i=0;i<6;i++)L.push([c+12+i*1.5+(r%2)*0.7,0.35+r*0.7,-12,1.4,0.7,1,'#c8b27a']);
  for(let i=0;i<4;i++){L.push([c-11+i*1.7,0.8,-13,1.5,1.5,1.5,['#8a5a34','#9a6a3e'][i%2]]);L.push([c-11+i*1.7,0.8,-13.78,1.1,0.2,0.05,'#d9d2c0']);}
  L.push([c+18,2,-4,5,3.6,5,'#d9cfa8'],[c+18,3.8,-4,5.4,0.4,5.4,'#b83a2a'],[c+18,2.4,-1.4,2,2,0.15,'#6a4a2a']);       // small tent-hut
  for(const fx of[-14,14]){L.push([c+fx,4,6,0.2,8,0.2,'#d8d8d8'],[c+fx+0.9,7.2,6,1.8,1.2,0.1,fx<0?'#e24a3a':'#3a8ee0']);}  // flag poles
  for(let i=0;i<3;i++){L.push([c+9+i*2.2,1.2,8,0.3,2.4,0.3,'#6a4a2a'],[c+9+i*2.2,2.6,8,1.6,1.6,0.15,'#f5f5f5'],[c+9+i*2.2,2.6,8.1,1.1,1.1,0.1,'#d33'],[c+9+i*2.2,2.6,8.15,0.5,0.5,0.1,'#f5f5f5']);} // archery-style rings
  for(let i=0;i<12;i++){const x=c-26+hs(i)*52,z=-18-hs(i*3)*10,w=1+hs(i*5)*2;L.push([x,w/2,z,w*1.6,w,w*1.2,'#8d8a80']);}
  for(let i=0;i<14;i++){const x=c-26+hs(i*7)*52,z=3+hs(i*9)*18;if(Math.abs(x-c)<6)continue;L.push([x,0.5,z,1.6,1,1.6,'#4f8f3a'],[x,1.1,z,1,0.8,1,'#5fa043']);}
  for(let i=0;i<10;i++){const h=4+hs(i*3)*5;L.push([c-60+i*13,h/2-0.5,-75,14,h,10,i%2?'#8fb4a0':'#9cbfae'],[c-60+i*13,h-0.2,-75,7,2,6,'#a9c9b8']);}                    // hills
  for(let i=0;i<4;i++){const x=c-30+i*20,y=0.4;L.push([x,y,-70,6,1.4,2.4,'#444a52'],[x+1,y+1.4,-70,2,1.2,1.6,'#d9d2c0'],[x+1,y+3,-70,0.3,3,0.3,'#555']);} // far ships
  boxesIn(L,NOISE,null,false);
}
{ // COAST: lighthouse, sandbag nests, crates, buoys, ships, rocks, flag, seagull perches
  const L=[],c=CX;
  for(let y=0;y<9;y++){const w=3.4-y*0.2;L.push([c+22,1+y*1.3+0.65,18,w,1.3,w,y%2?'#f4f4f0':'#d33']);}
  L.push([c+22,12.8,18,2.4,1.2,2.4,'#222'],[c+22,12.8,18,1.4,0.9,1.4,'#fff6a8'],[c+22,14,18,3,0.5,3,'#444'],[c+22,14.8,18,1,0.9,1,'#d33']);
  for(let r=0;r<2;r++)for(let i=0;i<5;i++)L.push([c-12+i*1.5+(r%2)*0.7,0.35+r*0.7,12,1.4,0.7,1,'#d7c595']);
  for(let r=0;r<2;r++)for(let i=0;i<5;i++)L.push([c+12+i*1.5+(r%2)*0.7,0.35+r*0.7,14,1.4,0.7,1,'#d7c595']);
  for(let i=0;i<5;i++)L.push([c-20+i*0.1,0.8+i*0.1,6+i*1.6,1.6,1.6,1.6,['#8a5a34','#9a6a3e'][i%2]]);
  for(let i=0;i<7;i++){const x=c-24+hs(i)*48,z=-6-hs(i*3)*20;L.push([x,0.1,z,1.2,1.4,1.2,i%2?'#d33':'#e8b93a'],[x,0.9,z,0.3,0.6,0.3,'#222']);}            // buoys
  for(let i=0;i<3;i++){const x=c-40+i*38,z=-45-i*12;L.push([x,0.5,z,9,2,3,'#565c66'],[x+1,2.1,z,3,1.8,2.2,'#d9d2c0'],[x+1,3.5,z,0.4,3,0.4,'#444'],[x-3,2.1,z,1.6,1.4,1.6,'#444'],[x-4,2.3,z,2.4,0.4,0.4,'#333']);} // ships
  for(let i=0;i<9;i++){const x=c-23+hs(i*5)*46,z=15+hs(i*3)*8;L.push([x,1.2+hs(i)*0.8,z,1.4+hs(i*7)*1.4,1.6,1.4,'#8d8a80']);}
  L.push([c-22,3,10,0.2,6,0.2,'#d8d8d8'],[c-21,5.4,10,1.8,1.1,0.1,'#e24a3a']);
  boxesIn(L,NOISE,null,false);
}
{ // LAND: barn, silo, windmill, hay bales, farmhouse, more trees, road, crops
  const L=[],c=LX;
  L.push([c-16,3,-18,10,6,7,'#b8402e'],[c-16,6.4,-18,10.4,1.2,7.4,'#8a2a1e'],[c-16,8.2,-18,7,2.4,6.8,'#a53a28'],[c-16,2,-14.4,3,4,0.15,'#d9d2c0'],[c-16,4.5,-14.4,3.6,0.35,0.15,'#d9d2c0']);  // barn
  for(let y=0;y<6;y++)L.push([c-8,y*1.4+0.7,-19,3,1.4,3,y%2?'#b5b9c0':'#a2a7ae']);L.push([c-8,8.8,-19,3.4,1,3.4,'#6a6f78'],[c-8,9.6,-19,2,1,2,'#555a62']); // silo
  L.push([c+20,0.8,-14,4,1.6,3,'#d9d2c0'],[c+20,2.2,-14,4.4,1.2,3.4,'#b83a2a']);
  L.push([c+20,6,-8,0.8,12,0.8,'#8a6a42']);for(let a=0;a<4;a++){const an=a*Math.PI/2+0.4;for(let k=1;k<=4;k++)L.push([c+20+Math.cos(an)*k*1.3,12+Math.sin(an)*k*1.3,-7.4,1.1,0.9,0.15,'#f2ede0']);} // windmill
  for(let i=0;i<6;i++){const x=c-22+hs(i)*44,z=10+hs(i*3)*10;L.push([x,0.7,z,2,1.4,1.4,'#e0c25a'],[x,1.5,z,2,0.2,1.4,'#c9a63c']);}
  for(let i=0;i<8;i++)L.push([c-24+i*6.5,0.2,-8,4,0.3,2.4,'#c9a63c']);                                            // crop rows
  for(let i=0;i<10;i++)for(let k=0;k<2;k++)L.push([c-24+i*5,0.15,22+k*1.6,0.9,0.5,0.9,'#d9b83a']);
  for(let x=-24;x<=24;x++)L.push([c+x,-0.45,-26,1,0.1,3,'#9a8a6a']);                                              // road
  boxesIn(L,NOISE,null,false);
  const T=[];cypress(T,c-22,-6,7);cypress(T,c+24,2,8);olive(T,c+6,-12);olive(T,c-6,-14);olive(T,c+22,16);olive(T,c-24,18);addStatic(T,NOISE,true);
}

// ---------------------------------------------------------------- helpers used by shots
function park(){DYN.forEach(g=>g.visible=false);RINGS.forEach(r=>r.visible=false);PHOTO.visible=false;FLASHM.visible=false;CONE.visible=false;LAMP.visible=false;EGG.visible=false;NOX.visible=false;NOH.visible=false;
  [SH,SH2,SHB,DUD].forEach(s=>{s.scale.setScalar(1);s.rotation.set(0,0,0);s.userData.S.rotation.set(0,0,0);s.userData.ring.visible=false;});}
// cartoon burst of puffs (no fire): n puffs flying out from p, started at t0
function burst(p,t,t0,o){o=o||{};const q=t-t0;if(q<0||q>(o.dur||0.7))return;const n=o.n||12,u=q/(o.dur||0.7);for(let i=0;i<n;i++){const a=i/n*PI*2+hs(i)*0.6,e=(hs(i*3)-0.5)*PI*0.9;const r=(o.r||2.2)*Math.sqrt(u)*(0.5+hs(i*7)*0.7);
  puff(PUF,p.x+Math.cos(a)*Math.cos(e)*r,p.y+Math.sin(e)*r,p.z+Math.sin(a)*Math.cos(e)*r,(o.s||0.9)*(1-u*0.6)*(0.7+hs(i*5)*0.6),o.c||'#ffffff',t+i);}}
function sparksAt(p,t,t0,o){o=o||{};const q=t-t0;if(q<0||q>0.5)return;for(let i=0;i<(o.n||10);i++){const a=i/(o.n||10)*PI*2;const r=(o.r||1.6)*q*2;_P.set(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*0.8,p.z);putQ(SPK,_P,QI,0.16,0.16,0.16,i%2?'#ffe27a':'#ffffff');}}
