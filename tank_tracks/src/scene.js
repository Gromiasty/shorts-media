// =====================================================================
// HOW IT WORKS #19 · WHY A 30-TON TANK DOESN'T SINK IN MUD (tracks & ground pressure, WW2)
// sets far apart: PUD (0, giant custard bowl) · MUD (200, spring village road) · MARCH (400, road march column)
// no insignia, no stars, no crews shown, the tank never fires; victims of the gags: custard, spoon, boot, stiletto, mud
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
    awake:(c,W,H)=>{eyes(c,W,H,0.19,0.07,0);mouth(c,W,H,'o');},smug:(c,W,H)=>{lid(c,W,H);mouth(c,W,H,'smile');},
    angry:(c,W,H)=>{eyes(c,W,H,0.13,0.06,0.6);c.strokeStyle='#111';c.lineWidth=H*0.06;c.beginPath();c.moveTo(W*0.18,H*0.2);c.lineTo(W*0.42,H*0.3);c.moveTo(W*0.82,H*0.2);c.lineTo(W*0.58,H*0.3);c.stroke();mouth(c,W,H,'wavy');},
    scream:(c,W,H)=>{eyes(c,W,H,0.19,0.05,0);c.fillStyle='#4a1010';c.beginPath();c.ellipse(W*0.5,H*0.76,W*0.12,H*0.15,0,0,PI*2);c.fill();}};
  function eyes(c,W,H,r,p,dy){[0.3,0.7].forEach(ex=>{c.fillStyle='#fff';c.beginPath();c.arc(W*ex,H*0.4,H*r,0,PI*2);c.fill();c.strokeStyle='#111';c.lineWidth=H*0.03;c.stroke();c.fillStyle='#111';c.beginPath();c.arc(W*ex,H*(0.42+(dy||0)*0.03),H*p,0,PI*2);c.fill();});}
  function lid(c,W,H){c.strokeStyle='#111';c.lineWidth=H*0.05;[0.3,0.7].forEach(ex=>{c.beginPath();c.arc(W*ex,H*0.4,H*0.1,0.1*PI,0.9*PI);c.stroke();});}
  function x(c,cx,cy,r){c.strokeStyle='#111';c.lineWidth=r*0.5;c.beginPath();c.moveTo(cx-r,cy-r);c.lineTo(cx+r,cy+r);c.moveTo(cx+r,cy-r);c.lineTo(cx-r,cy+r);c.stroke();}
  function mouth(c,W,H,k){c.strokeStyle='#111';c.fillStyle='#4a1010';c.lineWidth=H*0.05;c.beginPath();
    if(k==='flat'){c.moveTo(W*0.38,H*0.74);c.lineTo(W*0.62,H*0.74);c.stroke();}else if(k==='smile'){c.arc(W*0.5,H*0.62,H*0.16,0.15*PI,0.85*PI);c.stroke();}
    else if(k==='o'){c.arc(W*0.5,H*0.74,H*0.1,0,PI*2);c.fill();}else{c.moveTo(W*0.36,H*0.74);for(let i=1;i<=4;i++)c.lineTo(W*(0.36+i*0.07),H*(0.74+(i%2?-0.04:0.04)));c.stroke();}}
  kinds.forEach(k=>{const m=textPlane(w,h,draw[k],true);m.visible=false;M[k]=m;g.add(m);});
  g.set=k=>{for(const q in M)M[q].visible=q===k;};g.set(kinds[0]);return g;}

// ---------------------------------------------------------------- textures
const STRIPET=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=150+Math.floor(rnd()*40);if(y%4===0)v-=70;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const MUDT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=196+Math.floor(rnd()*50);if(rnd()>0.92)v=150;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const BIRCHT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=236+Math.floor(rnd()*18);if((y*7+x*3)%11===0&&x>3&&x<13)v=40;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});

// ---------------------------------------------------------------- the tank (T-34-like silhouette, olive, no markings). Tracks: animated plate loops
const TRK={zf:-2.75,zb:2.75,y0:0.06,y1:0.98,r:0.46};
const TRKL=2*(TRK.zb-TRK.zf)+2*PI*TRK.r;const NPL=42;
function trackPos(s){s=((s%TRKL)+TRKL)%TRKL;const run=TRK.zb-TRK.zf,arc=PI*TRK.r,cy=(TRK.y0+TRK.y1)/2;
  if(s<run)return [TRK.zf+s,TRK.y0,0];s-=run;
  if(s<arc){const a=-PI/2+s/TRK.r;return [TRK.zb+Math.cos(a)*TRK.r,cy+Math.sin(a)*TRK.r,a+PI/2];}s-=arc;
  if(s<run)return [TRK.zb-s,TRK.y1,PI];s-=run;const a=PI/2+s/TRK.r;return [TRK.zf+Math.cos(a)*TRK.r,cy+Math.sin(a)*TRK.r,a+PI/2];}
const TANKS=[];
function mkTank(o){o=o||{};const g=new THREE.Group();const C='#4d5b2f',C2='#3f4b26',MUDC='#6b5236';const T=new THREE.Group();g.add(T);
  // hull
  B(T,2.0,0.75,5.6,C,0,0.95,0);B(T,3.1,0.12,5.8,C2,0,1.36,0);                                 // lower hull + fenders
  B(T,3.0,0.55,4.4,C,0,1.68,0.45);                                                              // upper hull
  B(T,3.0,0.12,1.9,C,0,1.42,-2.75,-0.62);                                                       // sloped glacis
  B(T,3.0,0.12,1.0,C,0,1.55,2.9,0.9);                                                           // rear slope
  B(T,0.5,0.32,0.4,C2,-0.7,1.85,-2.05,-0.6);B(T,0.12,0.12,0.6,'#2a2e22',0.7,1.75,-2.2,PI/2-0.6); // driver hatch + hull MG stub
  B(T,0.9,0.12,0.9,'#353d22',0.6,1.98,1.6);B(T,0.9,0.12,0.9,'#353d22',-0.6,1.98,1.6);             // engine grilles
  for(let i=0;i<5;i++)B(T,0.06,0.04,0.8,'#252a1a',0.6+(i-2)*0.16,2.05,1.6);
  cyl(T,0.18,0.9,'#2e3324',1.2,1.86,2.7,'z',8);cyl(T,0.18,0.9,'#2e3324',-1.2,1.86,2.7,'z',8);   // exhausts
  B(T,0.5,0.5,1.2,'#5a5a4a',1.45,1.62,0.8);B(T,0.5,0.5,1.2,'#5a5a4a',-1.45,1.62,0.8);           // fuel drums on sides
  B(T,0.3,0.3,1.4,'#7a5a3a',1.45,1.6,-0.8);                                                     // log for unditching
  // turret
  const TU=new THREE.Group();TU.position.set(0,1.95,-0.3);T.add(TU);g.userData.TU=TU;
  B(TU,2.2,0.85,2.3,C,0,0.43,0);B(TU,1.8,0.25,2.0,C,0,0.95,0.05);B(TU,0.75,0.25,0.75,'#353d22',0.4,1.15,0.3);B(TU,0.75,0.25,0.75,'#353d22',-0.4,1.15,0.3);
  B(TU,0.6,0.55,0.5,C2,0,0.45,-1.25);cyl(TU,0.11,3.4,'#3a4226',0,0.45,-2.9,'z',10);cyl(TU,0.15,0.5,'#353d22',0,0.45,-1.6,'z',10);
  B(TU,0.12,0.5,0.12,'#2a2a2a',-0.85,1.3,0.7);                                                    // antenna base
  { const ant=B(TU,0.03,2.6,0.03,'#2a2a2a',-0.85,2.6,0.7);ant.rotation.x=0.15;}
  // mud on lower parts
  for(let i=0;i<14;i++){const sd=i%2?1:-1;B(T,0.2+hs(i)*0.4,0.12+hs(i*3)*0.2,0.3+hs(i*5)*0.6,MUDC,sd*(1.0+hs(i*7)*0.05),0.75+hs(i*9)*0.3,-2.6+hs(i*11)*5.2);}
  // wheels: 5 big road wheels (Christie, no return rollers), drive sprocket rear, idler front
  const WH=[];[-1,1].forEach(sd=>{const x=sd*1.27;
    for(let i=0;i<5;i++){const z=-2.2+i*1.1;const w=cyl(T,0.42,0.34,'#2c3022',x,0.5,z,'x',16);WH.push(w);cyl(T,0.2,0.36,'#4d5b2f',x,0.5,z,'x',10);}
    const sp=cyl(T,0.44,0.3,'#26291e',x,0.54,TRK.zb,'x',10);WH.push(sp);const id=cyl(T,0.4,0.3,'#26291e',x,0.54,TRK.zf,'x',10);WH.push(id);});
  g.userData.WH=WH;
  // tracks
  const PLM=[];
  if(!o.simple){const geo=new THREE.BoxGeometry(0.56,0.1,0.26);const mat=vmat('#3a3630',STRIPET);
    [-1,1].forEach(sd=>{const im=new THREE.InstancedMesh(geo,mat,NPL);im.castShadow=true;im.position.x=sd*1.27;T.add(im);PLM.push(im);});
    const gm=vmat('#55504a',NOISE);[-1,1].forEach(sd=>{const im=new THREE.InstancedMesh(new THREE.BoxGeometry(0.1,0.12,0.12),gm,NPL);im.position.x=sd*1.27;T.add(im);PLM.push(im);});
    const hl=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.2,0.34),new THREE.MeshBasicMaterial({color:LINEAR('#ffcc33')}));hl.visible=false;T.add(hl);g.userData.HL=hl;}
  else{[-1,1].forEach(sd=>{B(T,0.56,0.12,5.6,'#3a3630',sd*1.27,0.06,0,0,0,0,STRIPET);B(T,0.56,0.12,5.4,'#3a3630',sd*1.27,0.98,0,0,0,0,STRIPET);
      B(T,0.56,0.8,0.5,'#3a3630',sd*1.27,0.52,2.9);B(T,0.56,0.8,0.5,'#3a3630',sd*1.27,0.52,-2.9);});}
  const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=V(0,0,0),_s=V(1,1,1);
  g.userData.roll=(d,hlIdx)=>{ // d = distance travelled forward (m): bottom plates stay on the ground
    WH.forEach(w=>{w.rotation.x=0;w.rotation.z=PI/2;w.rotateY(-d/0.42);});
    if(!PLM.length)return;for(let i=0;i<NPL;i++){const p=trackPos(i*TRKL/NPL+d);_e.set(-p[2],0,0);_q.setFromEuler(_e);
      _p.set(0,p[1],p[0]);_m.compose(_p,_q,_s);PLM[0].setMatrixAt(i,_m);PLM[1].setMatrixAt(i,_m);_p.set(0,p[1]+(p[2]===PI?-0.08:0.08),p[0]);_m.compose(_p,_q,_s);PLM[2].setMatrixAt(i,_m);PLM[3].setMatrixAt(i,_m);
      if(i===hlIdx&&g.userData.HL){g.userData.HL.visible=true;g.userData.HL.position.set(1.27,p[1],p[0]);g.userData.HL.rotation.set(-p[2],0,0);}}
    PLM.forEach(m=>m.instanceMatrix.needsUpdate=true);};
  g.userData.roll(0);g.userData.T=T;TANKS.push(g);return g;}
const TK=own(mkTank()),TK2=own(mkTank());
const COL=[];for(let i=0;i<12;i++)COL.push(own(mkTank({simple:true})));

// snowshoes: two big wooden ovals with lattice, under the tracks of TK
const SNOW=new THREE.Group();TK.userData.T.add(SNOW);SNOW.visible=false;
[-1,1].forEach(sd=>{const g=new THREE.Group();g.position.set(sd*1.45,0.02,0);SNOW.add(g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1,0.09,8,36),vmat('#b98a4e',PLANK));ring.rotation.x=PI/2;ring.scale.set(1.1,4.4,1);g.add(ring);
  for(let i=-6;i<=6;i++){const z=i*0.62;const w=2*1.1*Math.sqrt(Math.max(0,1-(z/4.4)**2));if(w>0.1)B(g,w,0.05,0.07,'#e8dcc0',0,0,z);}
  for(const x of[-0.6,0,0.6]){B(g,0.07,0.05,7.6*Math.sqrt(1-(x/1.1)**2),'#e8dcc0',x,0.01,0);}
  B(g,1.0,0.08,0.4,'#6a4a2a',0,0.1,-1.6);B(g,1.0,0.08,0.4,'#6a4a2a',0,0.1,1.6);});

// ---------------------------------------------------------------- props with faces: spoon, boot, stiletto, truck, mud blob
function mkSpoon(){const g=new THREE.Group();const M='#c9ced6';
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,PI*2,PI/2,PI/2),vmat(M,NOISE));bowl.scale.set(0.9,0.35,1.3);bowl.position.set(0,0.35,0);g.add(bowl);
  B(g,0.28,0.12,4.2,M,0,0.75,3.1,-0.25);const f=objFace(1.4,1.4,['n','worry','scream','ok']);f.position.set(0,1.25,0.6);f.rotation.x=-0.2;g.add(f);g.userData.face=f;
  const flag=new THREE.Group();flag.position.set(0,1.6,4.8);g.add(flag);B(flag,0.06,2.2,0.06,'#8a6a42',0,1.0,0);B(flag,1.2,0.8,0.04,'#ffffff',0.62,1.7,0);flag.visible=false;g.userData.flag=flag;return g;}
const SPN=own(mkSpoon());
function mkBoot(){const g=new THREE.Group();const C='#3d4a35';B(g,0.9,2.0,1.0,C,0,1.0,0.2);B(g,0.95,0.6,2.0,C,0,0.3,-0.3);B(g,1.0,0.12,2.1,'#2a2a22',0,0.05,-0.3);B(g,0.98,0.18,1.04,'#a33b2a',0,1.95,0.2);
  const f=objFace(0.85,0.85,['n','worry','scream']);f.position.set(0,1.25,-0.32);f.rotation.y=PI;g.add(f);g.userData.face=f;return g;}
const BOOT=own(mkBoot());
function mkHeel(){const g=new THREE.Group();const C='#d0312d';B(g,0.7,0.12,1.9,C,0,1.05,-0.5,0.5);B(g,0.7,0.5,0.8,C,0,0.35,-1.45);B(g,0.68,0.12,0.9,C,0,1.45,0.6,-0.05);
  B(g,0.12,1.5,0.12,'#1a1a1a',0,0.75,0.95);B(g,0.6,0.5,0.08,C,0,1.7,1.0);
  const f=objFace(0.7,0.7,['n','worry','scream']);f.position.set(0,0.42,-1.86);f.rotation.y=PI;g.add(f);g.userData.face=f;return g;}
const HEEL=own(mkHeel());
function mkTruck(){const g=new THREE.Group();const C='#5d5a3c',C2='#4a4830';
  B(g,2.3,0.25,6.4,'#2a2a22',0,0.95,0.3);B(g,2.2,1.1,1.8,C,0,1.6,-2.3);B(g,1.6,0.3,1.8,C2,0,2.25,-2.3);B(g,2.3,1.7,1.5,C,0,2.0,-0.75);B(g,2.0,0.6,0.08,'#9fd3ea',0,2.4,-1.52);
  B(g,2.4,0.9,3.4,'#6b6544',0,1.5,1.8);for(let i=0;i<4;i++)B(g,0.12,1.0,0.12,'#5a3a22',-1.15+(i%2)*2.3,2.4,0.4+Math.floor(i/2)*2.8);B(g,2.6,0.12,3.6,'#7f7a52',0,2.95,1.8);
  const W=[];[[-1.15,-2.3],[1.15,-2.3],[-1.15,1.3],[1.15,1.3],[-1.15,2.5],[1.15,2.5]].forEach(([x,z])=>{const w=cyl(g,0.55,0.35,'#1f1f1c',x,0.55,z,'x',14);cyl(g,0.24,0.37,'#77775a',x,0.55,z,'x',8);W.push(w);});g.userData.W=W;
  B(g,1.0,0.4,0.1,'#2a2a22',0,1.4,-3.22);[-0.75,0.75].forEach(x=>{const l=glow(g,0.3,0.3,0.1,'#fff2c0',x,1.75,-3.23);});
  const f=objFace(1.8,1.0,['n','worry','scream']);f.position.set(0,1.65,-3.27);f.rotation.y=PI;g.add(f);g.userData.face=f;return g;}
const TRUCK=own(mkTruck());
function mkBlob(){const g=new THREE.Group();const C='#5e4630';B(g,2.2,1.0,1.6,C,0,0.5,0);B(g,1.6,0.7,1.2,C,0,1.2,0);B(g,1.0,0.5,0.9,C,0.1,1.75,0);
  [[-1.2,0.9],[1.25,0.8]].forEach(([x,y])=>{B(g,0.7,0.35,0.4,C,x,y,0,0,0,x<0?0.6:-0.6);});
  const f=objFace(1.2,0.9,['angry','smug']);f.position.set(0,1.25,0.62);g.add(f);g.userData.face=f;return g;}
const BLOB=own(mkBlob());
// cart wheel (spinning in mud) + plank road sample
function mkCart(){const g=new THREE.Group();B(g,1.8,0.5,3.0,'#8a6a42',0,1.3,0,0,0,0,PLANK);B(g,1.9,0.5,0.1,'#7a5a34',0,1.65,-1.5);B(g,1.9,0.5,0.1,'#7a5a34',0,1.65,1.5);
  const W=[];[-1,1].forEach(sd=>{const w=new THREE.Group();w.position.set(sd*1.05,0.75,0.3);g.add(w);const rim=new THREE.Mesh(new THREE.TorusGeometry(0.72,0.08,6,18),vmat('#5a3a22',NOISE));rim.rotation.y=PI/2;w.add(rim);
    for(let k=0;k<6;k++){const sp=B(w,0.06,1.35,0.08,'#6b4a2a',0,0,0);sp.rotation.x=k*PI/6;}cyl(w,0.16,0.2,'#4a3020',0,0,0,'x',8);W.push(w);});
  B(g,0.12,0.12,2.6,'#6b4a2a',0,1.0,-2.6);g.userData.W=W;return g;}
const CART=own(mkCart());
const PLATES=own(new THREE.Group());for(let i=0;i<6;i++)B(PLATES,0.56,0.1,0.26,'#3a3630',0,0.05,i*0.3,0,0,0,STRIPET);

// ---------------------------------------------------------------- custard bowl set (PUD) at x=0
const CUST=new THREE.Mesh(new THREE.CylinderGeometry(17,17,0.4,48),new THREE.MeshLambertMaterial({color:LINEAR('#f2c84b')}));CUST.position.set(0,-0.2,0);CUST.receiveShadow=true;scene.add(CUST);WORLDONLY.push(CUST);
{ const bw=new THREE.Mesh(new THREE.CylinderGeometry(18.2,12,9,48,1,true),new THREE.MeshLambertMaterial({color:LINEAR('#f4f1ea'),side:THREE.DoubleSide}));bw.position.set(0,-4.2,0);bw.receiveShadow=true;scene.add(bw);WORLDONLY.push(bw);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(18.2,0.35,8,64),vmat('#3a7cc6',NOISE));rim.rotation.x=PI/2;rim.position.y=0.3;scene.add(rim);WORLDONLY.push(rim);
  const L=[];
  for(let x=-60;x<=60;x+=4)for(let z=-60;z<=60;z+=4)L.push([x,-8.7,z,4,0.6,4,((x+z)/4&1)?'#d84a3a':'#f4eee0']);   // tablecloth check
  L.push([0,10,-62,140,40,1,'#e7d9b8']);                                                                       // kitchen wall
  L.push([-26,16,-61,18,12,0.6,'#9fd3ea'],[-26,16,-60.6,0.6,12,0.4,'#f4f1ea'],[-26,16,-60.6,18,0.6,0.4,'#f4f1ea']);  // window
  for(let i=0;i<5;i++)L.push([10+i*7,12,-60.5,4.5,0.6,1.6,'#8a6a42'],[10+i*7,14.2,-60.5,3,3.8,2,['#c8321f','#3a7cc6','#e8b93a','#5fa043','#9a6ad8'][i]]); // shelf jars
  L.push([34,-1,-30,10,15,10,'#f4f1ea'],[34,7,-30,10.6,1.2,10.6,'#c8321f'],[34,1,-24.9,7,3,0.3,'#f2c84b']);          // giant custard-powder tin
  for(let i=0;i<4;i++)L.push([-30+i*3,-7.5+(i%2)*1.2,22+i,2.4,2.4,2.4,'#fbfbf6']);                                   // sugar cubes
  L.push([-40,-6,-8,4,5,4,'#e2d2b0'],[-40,-3.2,-8,4.6,0.8,4.6,'#c9a86a']);                                         // cup
  L.push([24,-7.8,26,22,0.8,1.6,'#c9ced6'],[12,-7.6,26,4,1.2,3.4,'#c9ced6']);                                     // giant fork-ish cutlery
  boxesIn(L,NOISE,null,false);
}
// custard ripples (static) + drips on the rim
{ const L=[];for(let i=0;i<40;i++){const a=hs(i)*PI*2,r=3+hs(i*3)*13;L.push([Math.cos(a)*r,0.01,Math.sin(a)*r,1.6+hs(i*5)*2,0.03,0.4,'#f4cf5c']);}
  for(let i=0;i<18;i++){const a=i/18*PI*2;L.push([Math.cos(a)*18.3,-0.4-hs(i)*1.2,Math.sin(a)*18.3,0.6,1.4+hs(i)*2,0.6,'#f2c84b']);}boxesIn(L,NOISE,null,false);}

// ---------------------------------------------------------------- MUD village (200): spring road, izbas, birches, fences, puddles, leftover snow
const MX=200,AX=400;
const MUDCOL=(x,z)=>{const r=hs(x*13.1+z*7.7);return r<0.3?'#6b5236':r<0.6?'#5e4630':r<0.85?'#735a3c':'#7d6444';};
const GRS=(x,z)=>{const r=hs(x*11+z*5);return r<0.3?'#6d8f3e':r<0.6?'#78994a':r<0.85?'#8a8a4c':'#7a6a46';};
function birch(L,x,z,h){for(let y=0;y<h;y++)L.push([x,y+0.5,z,0.7,1,0.7,'#f1efe8']);for(let y=1;y<h;y+=2)L.push([x+0.36,y+0.5,z,0.05,0.18,0.5,'#222']);
  for(let i=0;i<22;i++){const a=hs(i+x*3)*PI*2,r=hs(i*7+z)*2.4,yy=h-2+hs(i*5+x)*4;L.push([x+Math.cos(a)*r,yy,z+Math.sin(a)*r,1,1,1,i%3?'#9cc45a':'#b5d46e']);}}
function izba(L,x,z,ry){const w=6,d=7,h=3.4;for(let y=0;y<5;y++){L.push([x,0.35+y*0.68,z-d/2,w+0.6,0.66,0.7,'#7a5434'],[x,0.35+y*0.68,z+d/2,w+0.6,0.66,0.7,'#7a5434'],[x-w/2,0.35+y*0.68,z,0.7,0.66,d,'#6e4a2c'],[x+w/2,0.35+y*0.68,z,0.7,0.66,d,'#6e4a2c']);}
  for(let k=0;k<5;k++){const ww=w+1.4-k*1.5;if(ww<0.6)break;L.push([x,h+0.4+k*0.7,z,ww,0.7,d+1.2,k%2?'#8a7a5a':'#7d6d4e']);}
  L.push([x-1.6,1.9,z+d/2+0.4,1.3,1.3,0.2,'#9fd3ea'],[x-1.6,1.9,z+d/2+0.45,1.7,1.7,0.1,'#3a7cc6'],[x+1.6,1.9,z+d/2+0.4,1.3,1.3,0.2,'#9fd3ea'],[x+1.6,1.9,z+d/2+0.45,1.7,1.7,0.1,'#3a7cc6'],
    [x-1.6,2.85,z+d/2+0.5,1.9,0.25,0.15,'#f4f1ea'],[x+1.6,2.85,z+d/2+0.5,1.9,0.25,0.15,'#f4f1ea'],[x+1.5,h+2.2,z-1,0.8,2.2,0.8,'#8d6a50']);}
function fence(L,x0,x1,z){for(let x=x0;x<=x1;x+=1.2)L.push([x,0.8,z,0.2,1.6,0.2,'#7a5a3a']);L.push([(x0+x1)/2,1.2,z,x1-x0,0.14,0.12,'#8a6a42'],[(x0+x1)/2,0.6,z,x1-x0,0.14,0.12,'#8a6a42']);}
const CHIM=[];
{ const c=MX,L=[];
  ground(L,c-40,c+40,-40,30,(x,z)=>Math.abs(x-c)<9?MUDCOL(x,z):GRS(x,z));addStatic(L,MUDT,false);
  const R=[];for(let z=-40;z<30;z+=1){[-2.6,2.6].forEach(dx=>R.push([c+dx,0.01,z+0.5,0.7,0.03,1,'#4a3622']));}           // ruts
  for(let i=0;i<14;i++){const x=c-7+hs(i)*14,z=-36+hs(i*3)*62,w=1.5+hs(i*5)*3;R.push([x,0.02,z,w,0.02,w*0.7,'#4f4a40']);}  // puddles (sky-grey)
  for(let i=0;i<16;i++){const x=c+(hs(i*7)>0.5?1:-1)*(12+hs(i*3)*24),z=-36+hs(i*9)*60;if(Math.abs(x-c)>17)R.push([x,0.1,z,1.2+hs(i)*1.6,0.2,0.8+hs(i*5)*1.2,'#e6eaec']);} // snow patches
  boxesIn(R,NOISE,null,false);
  const H=[];izba(H,c-16,-14);izba(H,c+17,-20);izba(H,c-18,8);izba(H,c+19,4);fence(H,c-26,c-10,-4);fence(H,c+10,c+28,-9);fence(H,c+10,c+26,14);
  [[-14,-26,11],[13,-28,12],[-26,18,10],[28,20,11],[-30,-6,9],[31,-2,10],[-10,24,9],[12,26,10]].forEach(([dx,z,h])=>birch(H,c+dx,z,h));
  // well with sweep (shadoof), haystacks, woodpile, cart, signpost, telegraph poles
  H.push([c+12,0.6,-2,2,1.2,2,'#6e4a2c'],[c+12,2.5,-2,0.3,5,0.3,'#7a5a3a'],[c+12,0.2,-2,1.4,0.3,1.4,'#3a5a7a']);{for(let k=0;k<8;k++)H.push([c+12-3+k*0.9,4.6+k*0.5,-2,1,0.22,0.22,'#8a6a42']);}
  for(let i=0;i<3;i++){const x=c-28+i*5,z=-30;for(let y=0;y<4;y++)H.push([x,0.6+y*1.1,z,3.4-y*0.8,1.1,3.4-y*0.8,y%2?'#d9bf6a':'#cdb05a']);}
  for(let y=0;y<3;y++)for(let i=0;i<5;i++)H.push([c-11+i*0.55,0.3+y*0.55,-9.6,0.5,0.5,2.2,'#a07850']);
  for(let z=-40;z<30;z+=14)H.push([c+10,4,z,0.3,8,0.3,'#6a4a2a'],[c+10,7.6,z,2,0.2,0.2,'#6a4a2a']);
  boxesIn(H,NOISE,null,true);
  CHIM.push(V(c-14.5,5.6,-15),V(c+18.5,5.6,-21),V(c-16.5,5.6,7),V(c+20.5,5.6,3));
  const BG=[];for(let i=0;i<12;i++){const h=6+hs(i*3)*6;BG.push([c-80+i*14,h/2-0.5,-70,14,h,10,i%2?'#7d9a6a':'#88a676']);}
  for(let i=0;i<40;i++){const x=c-70+i*3.6,z=-60-hs(i)*6,h=8+hs(i*5)*6;BG.push([x,h/2,z,1.2,h,1.2,'#e8e6e0'],[x,h,z,3.4,3,3.4,'#a9c87a']);}
  boxesIn(BG,NOISE,null,false);
}
// ---------------------------------------------------------------- MARCH road (400): long muddy road along z, birch forest, telegraph poles, date post
{ const c=AX,L=[];ground(L,c-26,c+26,-150,40,(x,z)=>Math.abs(x-c)<7?MUDCOL(x,z):GRS(x,z));addStatic(L,MUDT,false);
  const R=[];for(let z=-150;z<40;z++){[-2.2,2.2].forEach(dx=>R.push([c+dx,0.01,z+0.5,0.8,0.03,1,'#4a3622']));}
  for(let i=0;i<24;i++){const x=c-6+hs(i)*12,z=-148+hs(i*3)*186,w=1.5+hs(i*5)*3;R.push([x,0.02,z,w,0.02,w*0.7,'#4f4a40']);}
  for(let i=0;i<20;i++){const x=c+(hs(i*7)>0.5?1:-1)*(10+hs(i*3)*14),z=-150+hs(i*9)*186;R.push([x,0.1,z,2+hs(i)*3,0.2,1.2+hs(i*5)*2,'#eef2f4']);}
  boxesIn(R,NOISE,null,false);
  const H=[];for(let i=0;i<34;i++){const sd=i%2?1:-1;birch(H,c+sd*(11+hs(i*3)*12),-150+i*5.6,9+Math.floor(hs(i)*4));}
  for(let z=-150;z<40;z+=16)H.push([c+9,4,z,0.3,8,0.3,'#6a4a2a'],[c+9,7.6,z,2,0.2,0.2,'#6a4a2a']);
  boxesIn(H,NOISE,null,true);
}
const DATE=own(new THREE.Group());{B(DATE,0.3,3.4,0.3,'#6a4a2a',0,1.7,0);const p=textPlane(3.6,2.2,(c,W,H)=>{c.fillStyle='#f4ead0';c.fillRect(0,0,W,H);c.strokeStyle='#5a3a22';c.lineWidth=3;c.strokeRect(2,2,W-4,H-4);c.fillStyle='#143866';c.textAlign='center';c.textBaseline='middle';c.font='40px "Archivo Black"';c.fillText('FEB',W/2,H*0.32);c.font='58px "Archivo Black"';c.fillText('1944',W/2,H*0.7);},true);p.position.set(0,3.6,0.2);DATE.add(p);}

// ---------------------------------------------------------------- villagers + animals (life loops)
const VIL={
  man:makeChar({tunic:'#6a5a44',legs:'#3a3a44',hat:'bigcap',capc:'#4a3d30',hair:'#5a3a22',beard:'#5a3a22'}),
  wom:makeChar({tunic:'#a33b2a',legs:'#5a4a3a',hat:'pileus',capc:'#e8d9b8',skin:'#f0c8a0'}),
  old:makeChar({tunic:'#4a5a6a',legs:'#2e2e36',hat:'bigcap',capc:'#6a6a6a',beard:'#dddddd'}),
  walker:makeChar({tunic:'#7a6a52',legs:'#3a3a44',hat:'bigcap',capc:'#3a3226',hair:'#3a2a1a'})};
Object.values(VIL).forEach(c=>{c.okBack=true;});VIL.walker.okBack=false;VIL.walker.name='walker';VIL.walker.hero=true;
const PAIL=new THREE.Group();scene.add(PAIL);B(PAIL,0.5,0.5,0.5,'#9aa1ab',0,0,0);WORLDONLY.push(PAIL);
function mkHen(c){const g=new THREE.Group();B(g,0.5,0.45,0.7,c,0,0.45,0);B(g,0.3,0.35,0.3,c,0,0.8,-0.35);B(g,0.12,0.12,0.18,'#e8a23a',0,0.78,-0.56);B(g,0.08,0.18,0.18,'#d33',0,1.02,-0.35);B(g,0.06,0.3,0.06,'#e8a23a',0.1,0.15,0);B(g,0.06,0.3,0.06,'#e8a23a',-0.1,0.15,0);scene.add(g);WORLDONLY.push(g);return g;}
function mkGoose(){const g=new THREE.Group();B(g,0.6,0.5,0.95,'#f4f4f0',0,0.55,0);B(g,0.2,0.7,0.2,'#f4f4f0',0,1.0,-0.4);B(g,0.24,0.24,0.3,'#f4f4f0',0,1.38,-0.48);B(g,0.12,0.1,0.26,'#e8a23a',0,1.34,-0.7);B(g,0.08,0.3,0.08,'#e8a23a',0.12,0.15,0);B(g,0.08,0.3,0.08,'#e8a23a',-0.12,0.15,0);scene.add(g);WORLDONLY.push(g);return g;}
const HENS=[mkHen('#f4f1ea'),mkHen('#b5651d'),mkHen('#f4f1ea'),mkHen('#8a5a34')],GEESE=[mkGoose(),mkGoose(),mkGoose()];
const CROWS=[];for(let i=0;i<5;i++){const g=new THREE.Group();B(g,0.5,0.25,0.25,'#1e1e22',0,0,0);B(g,0.25,0.06,0.9,'#1e1e22',0,0.05,0);scene.add(g);WORLDONLY.push(g);CROWS.push(g);}
// village life: call in every MUD shot (deterministic from t)
function villageLife(t,o){o=o||{};const c=MX;
  if(o.vil!==false){pose(VIL.wom,{pos:V(c-12,0,-6.5),yaw:0.9+Math.sin(t*0.6)*0.3,walk:t*5,arms:'carry',t});PAIL.position.set(c-12+Math.sin(0.9)*0.7,1.05,-6.5+Math.cos(0.9)*0.7);
    pose(VIL.old,{pos:V(c+13.5,0,-6),yaw:-0.6,face:'happy',arms:'hips',nod:0.1*Math.sin(t*2),t});
    const ch=frac(t*0.8);pose(VIL.man,{pos:V(c-10,0,-11),yaw:0.5,arms:'up',t});VIL.man.armL.rotation.x=-0.6*Math.sin(ch*PI);VIL.man.armR.rotation.x=-0.6*Math.sin(ch*PI);}
  HENS.forEach((h,i)=>{const a=t*0.7+i*1.7;h.position.set(c+8+Math.sin(a)*2.2+i*0.6,0,6+Math.cos(a*0.8)*2+i);h.rotation.y=a+PI/2;h.children[1].position.y=0.8-0.15*Math.max(0,Math.sin(t*9+i));});
  GEESE.forEach((g,i)=>{const u=frac(t*0.05+i*0.08);g.position.set(c-13+i*1.4+u*4,0,14+i*0.9-u*2);g.rotation.y=-PI/2+0.3;g.children[1].rotation.x=0.2*Math.sin(t*3+i);});
  CROWS.forEach((g,i)=>{const a=t*0.5+i*1.3;g.position.set(c+Math.cos(a)*18,16+i*1.2+Math.sin(t*2+i),-20+Math.sin(a)*12);g.rotation.y=-a;g.children[1].rotation.z=0.5*Math.sin(t*12+i);});
  late(()=>{CHIM.forEach((p,i)=>smoke(t,p.x,p.y,p.z,6,6,i*7));});}
function hideLife(){HENS.forEach(h=>h.position.set(0,-80,0));GEESE.forEach(h=>h.position.set(0,-80,0));CROWS.forEach(h=>h.position.set(0,-80,0));PAIL.position.set(0,-80,0);}

// ---------------------------------------------------------------- trails (track imprints) behind a tank, mud splatter helpers
const TRAILS=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.58,0.03,1),vmat('#3e2c1c',STRIPET));m.receiveShadow=true;scene.add(m);WORLDONLY.push(m);TRAILS.push(m);}
function trail(tank,len,k){const p=tank.position,ry=tank.rotation.y;[-1,1].forEach((sd,i)=>{const m=TRAILS[(k||0)*2+i];m.visible=true;const L=Math.max(0.1,len);
  const ox=Math.cos(ry)*sd*1.27,oz=-Math.sin(ry)*sd*1.27;const bx=Math.sin(ry)*(2.8+L/2),bz=Math.cos(ry)*(2.8+L/2);
  m.position.set(p.x+ox+bx,0.005,p.z+oz+bz);m.rotation.set(0,ry,0);m.scale.set(1,1,L);});}
function splat(p,t,t0,o){o=o||{};const q=t-t0;if(q<0||q>(o.dur||0.8))return;const n=o.n||14;for(let i=0;i<n;i++){const a=hs(i)*PI*2,sp=(o.v||4)*(0.5+hs(i*3)*0.7);
  const x=p.x+Math.cos(a)*sp*q*0.6,z=p.z+Math.sin(a)*sp*q*0.6,y=p.y+sp*q*(0.8+hs(i*5))-4.9*q*q;if(y<0)continue;part(x,y,z,(o.s||0.28)*(0.6+hs(i*7)*0.6),o.c||'#5e4630',q*6+i);}}
