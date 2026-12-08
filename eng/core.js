<script>
(function(){
'use strict';
const W=window.WORDS, DUR=window.DUR_TOTAL, CAMK=1.5;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const D2R=Math.PI/180, PI=Math.PI;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
const LINEAR=c=>new THREE.Color(c).convertSRGBToLinear();
const hs=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const ws=i=>W[i][1];
const we=i=>W[i][2];
const cut=i=>W[i][1]-0.12;


// ---------- renderer ----------
const frame=document.getElementById('frame'),cv=document.getElementById('cv');
const RENDER=document.body.classList.contains('render');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});window.RR=cv;
R.setPixelRatio(RENDER?1:Math.min(window.devicePixelRatio||1,2));
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setClearColor(0x000000,0);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(55,9/16,0.1,900);
const hemi=new THREE.HemisphereLight(0xffffff,0x4a6a3a,0.5);scene.add(hemi);
const amb=new THREE.AmbientLight(0xffffff,0.14);scene.add(amb);
const sun=new THREE.DirectionalLight(0xfff0d8,0.95);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:180});sun.shadow.bias=-0.0005;scene.add(sun,sun.target);
function sunAt(x,z,dim){sun.position.set(x+24,42,z+26);sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();sun.intensity=dim?0.45:0.95;hemi.intensity=dim?0.62:0.5;}

let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
function pxTex(draw,w=16,h=16){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipMapNearestFilter;t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const NOISE=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const v=212+Math.floor(rnd()*43);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const PLANK=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=222+Math.floor(rnd()*30);if(x===0||x===15)v-=55;if(y===15)v-=70;if((x===5||x===10)&&rnd()>0.25)v-=26;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const STONET=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=205+Math.floor(rnd()*45);if(y===0||x===0||y===8||(y<8&&x===8))v-=60;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const GRASST=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=210+Math.floor(rnd()*45);if(rnd()>0.9)v=255;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const STRAWT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=200+Math.floor(rnd()*55);if((x+y*3)%5===0)v-=40;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const VMAT={};
function vmat(col,tex,rep){const k=col+'|'+(tex?tex.uuid:'n')+'|'+(rep||1);if(VMAT[k])return VMAT[k];let t=tex||NOISE;if(rep&&rep!==1){t=t.clone();t.needsUpdate=true;t.repeat.set(1,rep);}return VMAT[k]=new THREE.MeshLambertMaterial({color:col,map:t});}
const BPFILL=new THREE.MeshBasicMaterial({color:LINEAR('#1a477e')});
const BPDARK=new THREE.MeshBasicMaterial({color:LINEAR('#0e2a50'),transparent:true,opacity:0.62,depthWrite:false});
const BPHOT=new THREE.MeshBasicMaterial({color:LINEAR('#ff4a3a'),transparent:true,opacity:0.22,depthWrite:false});
const BPWATER=new THREE.MeshBasicMaterial({color:LINEAR('#7fb7ef'),transparent:true,opacity:0.9});
const MACHINE=[],WORLDONLY=[],LINEMATS=[];
function lmat(o){const m=new THREE.LineMaterial(Object.assign({color:0xffffff,linewidth:3,transparent:true,opacity:1,depthTest:true},o));m.basePx=m.linewidth;LINEMATS.push(m);return m;}
const L_EDGE=lmat({linewidth:3});
const L_EDGE_R=lmat({linewidth:3.4,color:0xff4a3a});
const L_CON=lmat({linewidth:2,opacity:0.32,depthWrite:false});
function vbox(w,h,d,col,{tex=null,rep=1,machine=false,bpMat=null,shadow=true,mat=null,red=false}={}){
  const geo=new THREE.BoxGeometry(w,h,d);const m=new THREE.Mesh(geo,mat||vmat(col,tex,rep));m.castShadow=m.receiveShadow=shadow;
  if(machine){m.userData.lam=m.material;m.userData.bp=bpMat||BPFILL;MACHINE.push(m);
    const eg=new THREE.EdgesGeometry(geo,30);const lg=new THREE.LineSegmentsGeometry().setPositions(eg.attributes.position.array);const ls=new THREE.LineSegments2(lg,red?L_EDGE_R:L_EDGE);ls.visible=false;ls.userData.bpline='edge';ls.userData.n=eg.attributes.position.count/2;m.add(ls);}
  return m;}
function beamBetween(m,a,b){const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
function boxCon(m,w,h,d,ext){const x=w/2,y=h/2,z=d/2,e=ext,a=[];
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([i,j])=>{a.push(i*x,-y-e,j*z,i*x,y+e,j*z);a.push(-x-e,i*y,j*z,x+e,i*y,j*z);a.push(i*x,j*y,-z-e,i*x,j*y,z+e);});
  const g=new THREE.LineSegmentsGeometry().setPositions(a);const l=new THREE.LineSegments2(g,L_CON);l.visible=false;l.userData.bpline='con';l.userData.n=a.length/6;m.add(l);}
function cubes(list,{tex=NOISE,shadow=true,size=1}={}){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(size,size,size),new THREE.MeshLambertMaterial({map:tex}),list.length);
  const M=new THREE.Matrix4(),C=new THREE.Color();list.forEach(([x,y,z,c,s],i)=>{M.makeScale(s||1,s||1,s||1);M.setPosition(x,y,z);im.setMatrixAt(i,M);im.setColorAt(i,C.set(c));});
  im.castShadow=shadow;im.receiveShadow=true;return im;}
// static boxes of any size [x,y,z,w,h,d,color]
function boxesMesh(list,{tex=NOISE,shadow=true}={}){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({map:tex}),list.length);
  const M=new THREE.Matrix4(),C=new THREE.Color();list.forEach(([x,y,z,w,h,d,c],i)=>{M.makeScale(w,h,d);M.setPosition(x,y,z);im.setMatrixAt(i,M);im.setColorAt(i,C.set(c));});
  im.castShadow=shadow;im.receiveShadow=true;scene.add(im);WORLDONLY.push(im);return im;}

// ---------- dynamic pools ----------
function pool(n,basic,tr,col){const m=basic?new THREE.MeshBasicMaterial({color:0xffffff,transparent:!!tr,opacity:tr||1,depthWrite:!tr}):new THREE.MeshLambertMaterial({color:0xffffff,map:NOISE,transparent:!!tr,opacity:tr||1,depthWrite:!tr});
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),m,n);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);
  im.frustumCulled=false;im.castShadow=!basic&&!tr;im.receiveShadow=!basic;im.count=0;im.N=n;im.i=0;scene.add(im);WORLDONLY.push(im);return im;}
const PART=pool(1600,false),ARW=pool(1400,false),RAIN=pool(1800,true,0.38);
const _M=new THREE.Matrix4(),_Q=new THREE.Quaternion(),_E=new THREE.Euler(),_S=V(1,1,1),_P=V(0,0,0);
const CC={};const col=h=>CC[h]||(CC[h]=new THREE.Color(h));
function putQ(p,pos,q,sx,sy,sz,c){if(p.i>=p.N)return;_S.set(sx,sy,sz);_M.compose(pos,q,_S);p.setMatrixAt(p.i,_M);p.setColorAt(p.i,col(c));p.i++;}
function part(x,y,z,s,c,r){_E.set((r||0)*0.5,r||0,0);_Q.setFromEuler(_E);_P.set(x,y,z);putQ(PART,_P,_Q,s,s,s,c);}
function poolsBegin(){PART.i=0;ARW.i=0;RAIN.i=0;}
function poolsEnd(){[PART,ARW,RAIN].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}
const XA=V(1,0,0),_d=V(0,0,0),_q2=new THREE.Quaternion();
// arrow (kind 'a' longbow arrow, 'b' crossbow bolt) with tip at pos, pointing along dir
function arrow(pos,dir,kind){_d.copy(dir).normalize();_Q.setFromUnitVectors(XA,_d);const bolt=kind==='b';
  const L=bolt?0.66:1.15,th=bolt?0.1:0.085;const c=pos.clone().addScaledVector(_d,-L/2);
  putQ(ARW,c,_Q,L,th,th,bolt?'#8a5a32':'#d9b07a');
  const h=pos.clone().addScaledVector(_d,-0.05);putQ(ARW,h,_Q,0.14,th*1.9,th*1.9,'#9aa1ab');
  const f=pos.clone().addScaledVector(_d,-L+0.13);const fc=bolt?'#6b4a2a':'#f4f1ea';
  putQ(ARW,f,_Q,0.3,bolt?0.2:0.26,0.03,fc);putQ(ARW,f,_Q,0.3,0.03,bolt?0.2:0.26,bolt?'#6b4a2a':'#c0392b');}
const bez=(A,C,B,t)=>V((1-t)*(1-t)*A.x+2*(1-t)*t*C.x+t*t*B.x,(1-t)*(1-t)*A.y+2*(1-t)*t*C.y+t*t*B.y,(1-t)*(1-t)*A.z+2*(1-t)*t*C.z+t*t*B.z);
function flight(A,B,peak,u){const C=A.clone().lerp(B,0.5);C.y+=peak;const p=bez(A,C,B,u);const p2=bez(A,C,B,Math.min(1,u+0.01));const p1=bez(A,C,B,Math.max(0,u-0.01));return [p,p2.sub(p1)];}
function rain(t,cx,cy,cz,sx,sz,n){for(let i=0;i<n;i++){const H=14;const y=cy+H-((t*16+hs(i+40)*H)%H);const x=cx+(hs(i+10)-0.5)*sx+(t*0.8)%1*0.3,z=cz+(hs(i+20)-0.5)*sz;
  _P.set(x,y,z);_Q.set(0,0,0.05,1).normalize();putQ(RAIN,_P,_Q,0.035,0.55,0.035,'#dfe9f3');}}


// ---------- characters ----------
function faceTex(skin,beard,kind){return pxTex((g)=>{g.fillStyle=skin;g.fillRect(0,0,16,16);
  const K='#1b1420',px=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1);},rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
  if(beard){rect(2,10,12,6,beard);rect(1,8,2,6,beard);rect(13,8,2,6,beard);}
  if(kind==='happy'){[[3,7],[4,6],[5,7],[10,7],[11,6],[12,7]].forEach(([x,y])=>px(x,y,K));rect(5,11,6,2,'#5a1e1e');rect(6,13,4,1,'#5a1e1e');}
  else if(kind==='shock'){rect(3,5,3,3,'#fff');rect(10,5,3,3,'#fff');px(4,6,K);px(11,6,K);rect(6,10,4,4,'#5a1e1e');}
  else if(kind==='pain'){[[3,5],[5,7],[5,5],[3,7],[4,6],[10,5],[12,7],[12,5],[10,7],[11,6]].forEach(([x,y])=>px(x,y,K));rect(5,11,6,1,'#5a1e1e');px(5,12,'#5a1e1e');px(10,12,'#5a1e1e');}
  else if(kind==='angry'){rect(3,6,2,2,K);rect(11,6,2,2,K);[[2,4],[3,4],[4,5],[5,5],[13,4],[12,4],[11,5],[10,5]].forEach(([x,y])=>px(x,y,K));rect(5,12,6,1,'#5a1e1e');px(5,11,'#5a1e1e');px(10,11,'#5a1e1e');}
  else if(kind==='sad'){rect(4,6,2,2,K);rect(10,6,2,2,K);px(3,5,K);px(12,5,K);rect(6,12,4,1,'#5a1e1e');px(5,13,'#5a1e1e');px(10,13,'#5a1e1e');rect(4,8,1,2,'#7fc8ff');}
  else if(kind==='sly'){rect(3,6,3,1,K);rect(10,6,3,1,K);px(5,7,K);px(12,7,K);rect(5,11,6,1,'#5a1e1e');px(11,10,'#5a1e1e');}
  else if(kind==='yuck'){rect(3,6,3,1,K);rect(10,6,3,1,K);px(4,5,K);px(11,5,K);rect(5,11,6,2,'#5a1e1e');rect(7,12,3,3,'#e0607a');}
  else if(kind==='sleep'){rect(3,7,3,1,K);rect(10,7,3,1,K);rect(6,11,4,1,'#5a1e1e');}
  else{rect(4,6,2,2,K);rect(10,6,2,2,K);rect(6,11,4,1,'#5a1e1e');}});}
const KINDS=['n','happy','shock','pain','angry','sad','sly','yuck','sleep'];
const ALLCH=[];
function makeChar(o){
  const g=new THREE.Group(),c={root:g},skin=o.skin||'#efbf98';
  const legL=vbox(0.36,0.85,0.36,o.legs||'#3b3a46');legL.geometry.translate(0,-0.42,0);legL.position.set(-0.2,0.85,0);
  const legR=vbox(0.36,0.85,0.36,o.legs||'#3b3a46');legR.geometry.translate(0,-0.42,0);legR.position.set(0.2,0.85,0);
  const body=new THREE.Group();body.position.y=0.85;g.add(legL,legR,body);c.lift=0;
  if(o.sandal){c.lift=0.2;[legL,legR].forEach(l=>{const s=vbox(0.46,0.2,0.56,'#8a5a32',{tex:PLANK});s.position.set(0,-0.95,0.05);l.add(s);const st=vbox(0.4,0.07,0.16,'#4a3020');st.position.set(0,-0.78,0.1);l.add(st);const st2=vbox(0.4,0.07,0.12,'#4a3020');st2.position.set(0,-0.62,-0.05);l.add(st2);});}
  const torso=vbox(0.86,0.95,0.48,o.tunic||'#f4f1ea');torso.position.y=0.48;body.add(torso);
  const belt=vbox(0.9,0.12,0.52,o.belt||'#5a3a22');belt.position.y=0.1;body.add(belt);
  if(o.cross){const a=vbox(0.18,0.62,0.04,o.cross);a.position.set(0,0.52,0.25);body.add(a);const b=vbox(0.56,0.16,0.04,o.cross);b.position.set(0,0.6,0.25);body.add(b);}
  if(o.toga){const tg=vbox(0.94,1.0,0.54,o.toga);tg.position.y=0.5;body.add(tg);const sk=vbox(0.92,0.62,0.52,o.toga);sk.position.y=-0.28;body.add(sk);
    const sh=vbox(0.3,1.25,0.58,o.toga);sh.position.set(0.12,0.5,0);sh.rotation.z=-0.62;body.add(sh);if(o.stripe){const s=vbox(0.1,1.27,0.6,o.stripe);s.position.set(0.26,0.53,0.0);s.rotation.z=-0.62;body.add(s);const s2=vbox(0.94,0.08,0.54,o.stripe);s2.position.y=-0.56;body.add(s2);}}
  if(o.towel){const tw=vbox(0.26,1.15,0.56,'#f7f4ec');tw.position.set(-0.1,0.5,0);tw.rotation.z=0.6;body.add(tw);}
  if(o.trim){const tr=vbox(0.2,0.95,0.5,o.trim);tr.position.y=0.48;body.add(tr);}
  if(o.quiver){const q=vbox(0.24,0.7,0.24,'#6b4a2a');q.position.set(0.32,0.62,-0.32);q.rotation.z=-0.35;body.add(q);
    for(let i=0;i<4;i++){const f=vbox(0.06,0.2,0.06,i%2?'#f4f1ea':'#c0392b');f.position.set(0.47+i*0.04-0.06,1.05-i*0.02,-0.32+(i%2?0.05:-0.05));f.rotation.z=-0.35;body.add(f);}}
  const head=new THREE.Group();head.position.y=0.95;body.add(head);
  const faces={};KINDS.forEach(k=>faces[k]=new THREE.MeshLambertMaterial({map:faceTex(skin,o.beard,k)}));
  const sm=new THREE.MeshLambertMaterial({color:skin});
  const hm=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.78,0.78),[sm,sm,sm,sm,faces.n,sm]);hm.position.y=0.41;hm.castShadow=true;head.add(hm);
  if(o.hair){const hr=vbox(0.82,0.2,0.82,o.hair);hr.position.y=0.84;head.add(hr);const hb=vbox(0.82,0.5,0.12,o.hair);hb.position.set(0,0.6,-0.36);head.add(hb);}
  const hat=new THREE.Group();head.add(hat);c.hat=hat;
  if(o.hat==='cap'){const h=vbox(0.88,0.24,0.88,o.capc);h.position.y=0.86;hat.add(h);const t=vbox(0.62,0.2,0.62,o.capc);t.position.y=1.06;hat.add(t);
    const b=vbox(0.92,0.08,0.3,o.capc2||'#5a3a22');b.position.set(0,0.76,0.38);hat.add(b);const f=vbox(0.06,0.42,0.06,'#f4f1ea');f.position.set(-0.32,1.14,-0.1);f.rotation.z=0.5;hat.add(f);}
  if(o.hat==='kettle'){const h=vbox(0.86,0.34,0.86,'#9aa1ab');h.position.y=0.9;hat.add(h);const b=vbox(1.22,0.07,1.22,'#8d939e');b.position.y=0.74;hat.add(b);const t=vbox(0.12,0.14,0.86,'#b9bec7');t.position.y=1.12;hat.add(t);}
  if(o.hat==='mitre'){const m1=vbox(0.7,0.9,0.3,'#f4f1ea');m1.position.set(0,1.18,0.12);hat.add(m1);const m2=vbox(0.7,0.9,0.3,'#f4f1ea');m2.position.set(0,1.18,-0.12);hat.add(m2);
    const t=vbox(0.5,0.3,0.6,'#f4f1ea');t.position.y=1.72;hat.add(t);const bd=vbox(0.74,0.14,0.64,'#e6b543');bd.position.y=0.84;hat.add(bd);const v=vbox(0.12,0.8,0.05,'#e6b543');v.position.set(0,1.2,0.28);hat.add(v);}
  if(o.hat==='bigcap'){const h=vbox(0.92,0.3,0.92,o.capc);h.position.y=0.9;hat.add(h);const b=vbox(1.1,0.08,1.1,o.capc);b.position.y=0.78;hat.add(b);const f=vbox(0.12,0.4,0.12,'#efe9dc');f.position.set(0.3,1.2,0);f.rotation.z=-0.4;hat.add(f);}
  if(o.hat==='laurel'){for(let i=0;i<10;i++){const a=i/10*PI*2;const l=vbox(0.18,0.1,0.12,i%2?'#4a8f3c':'#5aa04a');l.position.set(Math.cos(a)*0.42,0.82,Math.sin(a)*0.42);l.rotation.y=-a;hat.add(l);}}
  if(o.hat==='pileus'){const h=vbox(0.84,0.22,0.84,o.capc||'#8a6a42');h.position.y=0.86;hat.add(h);const t=vbox(0.56,0.24,0.56,o.capc||'#8a6a42');t.position.y=1.06;hat.add(t);const u=vbox(0.28,0.16,0.28,o.capc||'#8a6a42');u.position.y=1.24;hat.add(u);}
  if(o.cape){const cp=vbox(0.95,1.35,0.08,o.cape);cp.position.set(0,0.3,-0.3);cp.rotation.x=0.12;body.add(cp);}
  const arm=(sx,big)=>{const p=new THREE.Group();p.position.set(sx*(big?0.66:0.56),0.86,0);body.add(p);const k=big?1.75:1;
    const a=vbox(0.26*k,0.72,0.26*k,o.sleeve||o.tunic);a.position.y=-0.32;p.add(a);
    if(big){const bc=vbox(0.5,0.3,0.5,skin);bc.position.set(0,-0.18,0.0);p.add(bc);}
    const hnd=vbox(0.26*(big?1.3:1),0.2,0.26*(big?1.3:1),skin);hnd.position.y=-0.78;p.add(hnd);p.userData.hand=hnd;return p;};
  Object.assign(c,{legL,legR,body,head,armL:arm(-1,o.bigArm),armR:arm(1,false)});
  c.face=k=>{hm.material[4]=faces[k]||faces.n;};
  c.props=[];
  c.reset=()=>{g.position.set(0,-80,0);g.rotation.set(0,0,0);body.rotation.set(0,0,0);body.position.y=0.85;head.rotation.set(0,0,0);legL.rotation.set(0,0,0);legR.rotation.set(0,0,0);
    c.armL.rotation.set(0,0,0.08);c.armR.rotation.set(0,0,-0.08);c.face('n');c.props.forEach(p=>p.visible=false);hat.position.set(0,0,0);hat.rotation.set(0,0,0);};
  if(o.extra)o.extra(c,{head,body,hat,hm,skin});
  scene.add(g);ALLCH.push(c);return c;}
function handW(c,side){const h=(side==='L'?c.armL:c.armR).userData.hand;return h.getWorldPosition(V(0,0,0));}
const BRICKT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=208+Math.floor(rnd()*40);if(y%4===3)v-=70;if(((y>>2)%2===0?x===7:x===15)&&y%4!==3)v-=60;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const TILET=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=228+Math.floor(rnd()*24);if(x===0||y===0)v-=48;if(Math.abs((x+y*0.6)%11-5)<0.6&&rnd()>0.3)v-=22;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const ROOFT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=210+Math.floor(rnd()*35);if(x%4===0)v-=55;if(y%8===7)v-=40;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const LOGT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=200+Math.floor(rnd()*40);if(x%3===0)v-=50;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}});
const RINGT=pxTex((g)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);let v=d>7?150:(Math.floor(d)%2?225:200);g.fillStyle=`rgb(${v},${v-20},${v-50})`;g.fillRect(x,y,1,1);}});
const STEAM=pool(1800,true,0.26),SMOKE=pool(500,true,0.55),FIRE=pool(700,true,0.92),COIN=pool(300,false);
FIRE.material.transparent=false;FIRE.material.depthWrite=true;
function poolsBegin2(){STEAM.i=SMOKE.i=FIRE.i=COIN.i=0;}
function poolsEnd2(){[STEAM,SMOKE,FIRE,COIN].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}

function puff(p,x,y,z,s,c,r){_E.set(r||0,(r||0)*1.3,0);_Q.setFromEuler(_E);_P.set(x,y,z);putQ(p,_P,_Q,s,s,s,c);}
function steam(t,x,y,z,sx,sz,n,h,sd,sc){sc=sc||1;for(let i=0;i<n;i++){const ph=(t*0.42+hs(i*3.1+sd))%1;const px=x+(hs(i+sd)-0.5)*sx+Math.sin(t*1.3+i)*0.15*ph,pz=z+(hs(i*7+sd)-0.5)*sz;
  const s=(0.1+0.3*ph)*(1-sstep(0.75,1,ph))*sc;if(s<0.02)continue;puff(STEAM,px,y+ph*h,pz,s,ph<0.3?'#ffffff':'#f2f6fa',t+i);}}
function smoke(t,x,y,z,n,h,sd){for(let i=0;i<n;i++){const ph=(t*0.3+hs(i*2.3+sd))%1;const s=(0.3+0.9*ph)*(1-sstep(0.8,1,ph));puff(SMOKE,x+Math.sin(ph*4+i)*0.5*ph+ph*1.4,y+ph*h,z+(hs(i+sd)-0.5)*0.8*ph,s,ph<0.3?'#6b6b70':'#9a9aa0',t*0.5+i);}}
function fire(t,x,y,z,sx,sz,n,h,sd){const C=['#fff2a0','#ffd23a','#ff9a1e','#ff6a1c','#e8401c'];for(let i=0;i<n;i++){const ph=(t*1.6+hs(i*1.7+sd))%1;const s=(0.32-0.26*ph);
  puff(FIRE,x+(hs(i+sd)-0.5)*sx*(1-ph*0.6),y+ph*h,z+(hs(i*5+sd)-0.5)*sz*(1-ph*0.6),s,C[Math.min(4,Math.floor(ph*5))],t*3+i);}}
function coins(t,from,to,n,t0,dur,sd){for(let i=0;i<n;i++){const u=(t-t0-i*dur/n*0.8)/0.6;if(u<0||u>1)continue;const p=from.clone().lerp(to,u);p.y+=Math.sin(u*PI)*1.2;p.x+=(hs(i+sd)-0.5)*0.3;
  _E.set(t*6+i,t*4,0);_Q.setFromEuler(_E);putQ(COIN,p,_Q,0.2,0.05,0.2,'#f0c33c');}}
function ground(L,x0,x1,z0,z1,fn){for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const c=fn(x,z);if(c)L.push([x,-0.5,z,c]);}}
function pave(x,z){const r=hs(x*911+z*77);return r<0.35?'#cfc4ae':r<0.7?'#c4b89f':r<0.9?'#d8cdb8':'#b8ab92';}
function cypress(L,x,z,h){for(let y=0;y<2;y++)L.push([x,y+0.5,z,'#5a3a22']);for(let y=2;y<h;y++){const r=y<h-2?1:0;for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++){if(r&&Math.abs(dx)+Math.abs(dz)>1&&y>h-4)continue;L.push([x+dx,y+0.5,z+dz,hs(x+dx*3+y*7+dz)>0.5?'#2f5a2a':'#3a6b30']);}}}
function olive(L,x,z){for(let y=0;y<3;y++)L.push([x,y+0.5,z,'#6b5a42']);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=0;dy<2;dy++){if(Math.abs(dx)+Math.abs(dz)+dy>3)continue;L.push([x+dx,3.5+dy,z+dz,hs(dx*5+dz*3+dy+x)>0.5?'#7a9a5a':'#8aa86a']);}}
function addStatic(L,tex,shadow,par){const m=voxMerge(THREE,L,tex);m.castShadow=shadow!==false;(par||scene).add(m);WORLDONLY.push(m);return m;}
function boxesIn(list,tex,par,shadow){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({map:tex||NOISE}),list.length);
  const M=new THREE.Matrix4(),C=new THREE.Color();list.forEach(([x,y,z,w,h,d,c],i)=>{M.makeScale(w,h,d);M.setPosition(x,y,z);im.setMatrixAt(i,M);im.setColorAt(i,C.set(c));});
  im.castShadow=shadow!==false;im.receiveShadow=true;(par||scene).add(im);if(!par)WORLDONLY.push(im);return im;}
function rotBox(par,w,h,d,c,x,y,z,ry,rz,tex){const m=vbox(w,h,d,c,{tex:tex||NOISE});m.position.set(x,y,z);m.rotation.set(0,ry||0,rz||0);par.add(m);return m;}
const TEXTS=[];
function cvTex(w,h,draw){const c=document.createElement('canvas');c.width=w*8;c.height=h*8;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();
  const redraw=()=>{const g=c.getContext('2d');g.setTransform(8,0,0,8,0,0);draw(g,w,h);t.needsUpdate=true;};redraw();TEXTS.push(redraw);return t;}
function signTex(text,bg,fg,sub){return cvTex(64,32,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#5a3a22';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='14px "Archivo Black"';g.fillText(text,w/2,sub?h/2-4:h/2+1);if(sub){g.font='700 7px "Silkscreen"';g.fillText(sub,w/2,h/2+9);}});}

const POST=[];
function pose(c,o){const p=o.pos;c.root.position.set(p.x,p.y+(c.lift||0)+(o.dy||0),p.z);c.root.rotation.y=o.yaw||0;c.face(o.face||'n');c.head.rotation.y=o.look||0;c.head.rotation.x=o.nod||0;
  const t=o.t||0,a=o.arms||'down';
  if(o.walk!=null){const s=Math.sin(o.walk)*0.55;c.legL.rotation.x=s;c.legR.rotation.x=-s;c.armL.rotation.x=-s*0.6;c.armR.rotation.x=s*0.6;}
  if(o.hop!=null){const h=Math.abs(Math.sin(o.hop));c.root.position.y+=h*0.45;c.legL.rotation.x=-1.25;c.legR.rotation.x=0.15*Math.sin(o.hop*2);
    c.armL.rotation.set(0,0,-1.6+0.5*Math.sin(o.hop*2));c.armR.rotation.set(0,0,1.6-0.5*Math.sin(o.hop*2+1));c.body.rotation.z=0.12*Math.sin(o.hop);return;}
  if(o.kneel){c.legL.rotation.x=-1.4;c.legR.rotation.x=-1.4;c.body.position.y=0.85-0.62;c.body.rotation.x=0.55;c.root.position.y-=0.0;}
  if(o.sit){c.legL.rotation.x=-PI/2;c.legR.rotation.x=-PI/2;c.body.position.y=0.85-0.0;}
  if(a==='up'){c.armL.rotation.set(0,0,-2.6);c.armR.rotation.set(0,0,2.6);}
  else if(a==='open'){c.armL.rotation.set(-0.3,0,-1.25);c.armR.rotation.set(-0.3,0,1.25);}
  else if(a==='point'){c.armR.rotation.set(-PI/2+(o.aim||0),0,0.1);}
  else if(a==='carry'){c.armL.rotation.set(-1.45,0,0.18);c.armR.rotation.set(-1.45,0,-0.18);}
  else if(a==='hold'){c.armR.rotation.set(-1.0,0,0.15);}
  else if(a==='hips'){c.armL.rotation.set(0,0,-0.55);c.armR.rotation.set(0,0,0.55);}
  else if(a==='wave'){c.armR.rotation.set(0,0,2.5+0.35*Math.sin(t*9));}
  else if(a==='mouth'){c.armR.rotation.set(-2.1,0,0.35);}
  if(o.armR)c.armR.rotation.set(...o.armR);if(o.armL)c.armL.rotation.set(...o.armL);}
function attach(obj,c,side,off){POST.push(()=>{const h=(side==='L'?c.armL:c.armR).userData.hand;h.updateMatrixWorld();obj.position.copy(h.getWorldPosition(V(0,0,0))).add(off||V(0,-0.12,0));obj.rotation.set(0,c.root.rotation.y,0);});}
const BX=-300;
const BPX=new THREE.Group();scene.add(BPX);BPX.visible=false;
const L_DASH=lmat({linewidth:2.4,dashed:true,dashSize:0.22,gapSize:0.12,opacity:0.75});L_DASH.defines.USE_DASH='';
const L_RED=lmat({linewidth:5,color:0xff4a3a,dashed:true,dashSize:0.32,gapSize:0.16});L_RED.defines.USE_DASH='';
const L_GRID=lmat({linewidth:2,opacity:0.2,depthWrite:false});
function line2(pts,mat,par){const g=new THREE.LineGeometry();const a=[];pts.forEach(p=>a.push(p.x,p.y,p.z));g.setPositions(a);const l=new THREE.Line2(g,mat);l.computeLineDistances();(par||BPX).add(l);l.userData.nseg=pts.length-1;return l;}
{const a=[];for(let i=-24;i<=24;i+=1){a.push(BX+i,-0.32,-12,BX+i,-0.32,12);}for(let j=-12;j<=12;j+=1){a.push(BX-24,-0.32,j,BX+24,-0.32,j);}
 BPX.add(new THREE.LineSegments2(new THREE.LineSegmentsGeometry().setPositions(a),L_GRID));
 const gp=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshBasicMaterial({color:LINEAR('#163f72')}));gp.rotation.x=-PI/2;gp.position.set(BX,-0.33,0);BPX.add(gp);}
// =====================================================================

const FIT={tg:V(0,0,0)};

// ---------- overlay ----------
const ov=document.getElementById('ov');const NS='http://www.w3.org/2000/svg';
let OW=1,OH=1,U=1,SVG;
function P(v){const p=v.clone().project(cam);return [(p.x+1)/2*OW,(1-p.y)/2*OH];}
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;ov.appendChild(e);return e;}
function svgEl(tag,attrs,par){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(par||SVG).appendChild(e);return e;}
const n=s=>`<span class="num">${s}</span>`;
const O={
  clear(){ov.innerHTML='';SVG=svgEl('svg',{viewBox:`0 0 ${OW} ${OH}`},ov);},
  hook(html){el('div','hook',html);},
  kar(t){if(t<HOOK_END)return;let ci=-1;for(let i=0;i<CH.length;i++){const c=CH[i];const s=W[c[0]][1],e=(i+1<CH.length?W[CH[i+1][0]][1]:DUR);if(t>=s-0.05&&t<e)ci=i;}
    if(ci<0)return;const c=CH[ci].filter(i=>!skipWord(i));if(!c.length)return;let cur=c[0];c.forEach(i=>{if(t>=W[i][1]-0.03)cur=i;});
    el('div','kar',c.map(i=>{const w=W[i][0].replace(/(\d[\d,]*)/g,'<span class="num">$1</span>');return i===cur?`<b>${w}</b>`:w;}).join(' '));},
  label(v,t,sub,side,a){const p=P(v);if(!isFinite(p[0]))return;const d=el('div','lab',`${t}${sub?`<small>${sub}</small>`:''}`);d.style.opacity=a==null?1:a;
    const w=d.offsetWidth;let lx=side>0?p[0]+12*U:p[0]-12*U-w;lx=clamp(lx,5*U,OW*0.85-w);let ly=clamp(p[1]-14*U,OH*0.17,OH*0.52);d.style.left=lx+'px';d.style.top=ly+'px';
    const ex=lx+(side>0?0:w);svgEl('line',{x1:p[0],y1:p[1],x2:ex,y2:ly,stroke:'#cf3b2c','stroke-width':0.7*U,'stroke-linecap':'round',opacity:d.style.opacity});
    svgEl('circle',{cx:p[0],cy:p[1],r:1.2*U,fill:'#cf3b2c',opacity:d.style.opacity});},
  stamp(html,k){ov.querySelectorAll('.figtag').forEach(e=>e.remove());const s=el('div','stamp',html);const sc=k<1?1.6-0.6*sstep(0,1,k):1;s.style.transform=`translateX(-50%) rotate(-3deg) scale(${sc})`;s.style.opacity=sstep(0,0.4,k);},
  cnt(items){const d=el('div','cnt'+(items.length>1?' two':''),items.map(([a,b])=>`<div>${a}<span>${b}</span></div>`).join(''));return d;},
  dim(text,x,y,red){const d=el('div','dim'+(red?' r':''),text);d.style.left=x+'px';d.style.top=y+'px';return d;},
  line(a,b,c,w,extra){return svgEl('line',Object.assign({x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:c,'stroke-width':w*U,'stroke-linecap':'round'},extra||{}));},
  arrow(a,b,c,w,k){k=k==null?1:k;if(k<=0)return;const bb=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];O.line(a,bb,c,w);const ang=Math.atan2(bb[1]-a[1],bb[0]-a[0]),s=3.4*U;
    svgEl('path',{d:`M${bb[0]-s*Math.cos(ang-0.45)},${bb[1]-s*Math.sin(ang-0.45)}L${bb[0]},${bb[1]}L${bb[0]-s*Math.cos(ang+0.45)},${bb[1]-s*Math.sin(ang+0.45)}Z`,fill:c});},
  arc(cx,cy,r,a0,a1,c,w){const pts=[];for(let i=0;i<=30;i++){const a=lerp(a0,a1,i/30);pts.push(`${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`);}
    svgEl('polyline',{points:pts.join(' '),fill:'none',stroke:c,'stroke-width':w*U,'stroke-linecap':'round'});
    const a=a1,ex=cx+r*Math.cos(a),ey=cy+r*Math.sin(a),tg=a+(a1>a0?PI/2:-PI/2),s=3.2*U;
    svgEl('path',{d:`M${ex-s*Math.cos(tg-0.5)},${ey-s*Math.sin(tg-0.5)}L${ex},${ey}L${ex-s*Math.cos(tg+0.5)},${ey-s*Math.sin(tg+0.5)}Z`,fill:c});},
  ptnum(v,nn,dx,dy,a){const p=P(v),q=[p[0]+dx*U,p[1]+dy*U];const g=svgEl('g',{opacity:a==null?1:a});O.line(p,q,'#ffffff',0.4).remove();svgEl('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:'#fff','stroke-width':0.4*U},g);
    svgEl('circle',{cx:q[0],cy:q[1],r:3.4*U,fill:'#ff4a3a'},g);const d=O.dim(nn,q[0],q[1]);d.style.fontSize='4.2cqw';d.style.opacity=a==null?1:a;},
  fig(nn,name){if(ov.querySelector('.stamp'))return;el('div','figtag',`FIG. ${n(nn)} · ${name}<small>HOW IT WORKS ${n('#13')}</small>`);},
  dimLine(a,b,k,txt,red){const ang=Math.atan2(b[1]-a[1],b[0]-a[0])+PI/2,c=Math.cos(ang)*2.4*U,s=Math.sin(ang)*2.4*U;const bb=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];const col=red?'#ff6a5c':'#ffffff';
    O.line(a,bb,col,0.5);O.line([a[0]-c,a[1]-s],[a[0]+c,a[1]+s],col,0.5);if(k>0.98){O.line([b[0]-c,b[1]-s],[b[0]+c,b[1]+s],col,0.5);if(txt)O.dim(txt,(a[0]+b[0])/2+c*2.6,(a[1]+b[1])/2+s*2.6,red);}},
  speed(v,dirv){const p=P(v),q=P(v.clone().add(dirv));const ang=Math.atan2(q[1]-p[1],q[0]-p[0]);for(let i=-2;i<=2;i++){const off=i*2.4*U;const nx=-Math.sin(ang)*off,ny=Math.cos(ang)*off,len=(10+(2-Math.abs(i))*5)*U;
    O.line([p[0]-Math.cos(ang)*5*U+nx,p[1]-Math.sin(ang)*5*U+ny],[p[0]-Math.cos(ang)*(5*U+len)+nx,p[1]-Math.sin(ang)*(5*U+len)+ny],'#ffffff',0.9);}},
  sweat(v,t){const p=P(v);for(let i=0;i<3;i++){const ph=((t*1.6)+i/3)%1;svgEl('path',{d:`M${p[0]+(i-1)*4*U},${p[1]+ph*6*U-2*U} q${1.2*U},${2*U} 0,${2.8*U} q${-1.2*U},${-0.8*U} 0,${-2.8*U}`,fill:'#7fc8ff',stroke:'#fff','stroke-width':0.3*U,opacity:1-ph});}},
};

// ---------- camera ----------
const SAFE={x0:-0.88,x1:0.68,y0:-0.48,y1:0.84};
function fitCam(pts,dir,fov,zoom){cam.fov=fov||55;cam.updateProjectionMatrix();const d=dir.clone().normalize();
  const c=V(0,0,0);pts.forEach(p=>c.add(p));c.multiplyScalar(1/pts.length);
  const place=(ctr,dist)=>{cam.position.copy(ctr).addScaledVector(d,dist);cam.lookAt(ctr);cam.updateMatrixWorld();};
  const box=()=>{let a=[9,9,-9,-9];pts.forEach(p=>{const q=p.clone().project(cam);a=[Math.min(a[0],q.x),Math.min(a[1],q.y),Math.max(a[2],q.x),Math.max(a[3],q.y)];});return a;};
  let ctr=c.clone(),hi=600;
  for(let it=0;it<7;it++){let lo=1;hi=600;for(let i=0;i<34;i++){const m=(lo+hi)/2;place(ctr,m);const b=box();const ok=(b[2]-b[0])<=SAFE.x1-SAFE.x0&&(b[3]-b[1])<=SAFE.y1-SAFE.y0&&b[0]>-1.5;if(ok)hi=m;else lo=m;}
    place(ctr,hi);const b=box();const dx=((b[0]+b[2])/2-(SAFE.x0+SAFE.x1)/2),dy=((b[1]+b[3])/2-(SAFE.y0+SAFE.y1)/2);
    const hh=Math.tan(cam.fov*D2R/2)*hi,hw=hh*cam.aspect;const right=V(1,0,0).applyQuaternion(cam.quaternion),up=V(0,1,0).applyQuaternion(cam.quaternion);
    ctr.addScaledVector(right,dx*hw).addScaledVector(up,dy*hh);}
  FIT.tg=ctr.clone();place(ctr,hi*CAMK*(zoom||1));if(cam.position.y<0.6){cam.position.y=0.6;cam.lookAt(ctr);cam.updateMatrixWorld();}}
const BOXP=(x0,x1,y0,y1,z0,z1)=>{const a=[];[x0,x1].forEach(x=>[y0,y1].forEach(y=>[z0,z1].forEach(z=>a.push(V(x,y,z)))));return a;};
const push=(lt,d,a)=>lerp(a||1.06,1.0,sstep(0,1,lt/d));
const CHB=(x,y,z)=>BOXP(x-0.5,x+0.5,y,y+2.8,z-0.4,z+0.4);
const ARB=(x,y,z)=>BOXP(x-2.0,x+0.7,y,y+3.1,z-0.5,z+0.5); // archer incl. bow

// ---------------------------------------------------------------- mode switching
let MODE='world';
function setMode(m,draw){MODE=m;const bp=m==='bp';
  WORLDONLY.forEach(o=>o.visible=!bp);
  scene.traverse(o=>{if(o.userData&&o.userData.bpline){o.visible=bp;const k=o.userData.bpline==='con'?sstep(0,0.45,draw):sstep(0.3,0.85,draw);
     o.geometry.instanceCount=bp?Math.max(0,Math.floor(k*o.userData.n+0.0001)):Infinity;if(bp&&k<=0)o.visible=false;}});
  MACHINE.forEach(mm=>{mm.material=bp?mm.userData.bp:mm.userData.lam;mm.castShadow=!bp;});
  BPX.visible=bp;HY.visible=bp;sun.castShadow=!bp;ALLCH.forEach(c=>c.root.visible=!bp);
  document.getElementById('sky').style.opacity=bp?0:1;document.getElementById('bpbg').style.opacity=bp?1:0;
  L_DASH.opacity=0.75*sstep(0.15,0.6,draw);L_CON.opacity=0.32;L_RED.opacity=sstep(0.7,1,draw);L_GRID.opacity=0.2*sstep(0,0.4,draw);}
function bpCam(pts,dir,zoom,fov){fitCam(pts,dir,fov||55,(zoom||1)*0.8);}




// ---------------------------------------------------------------- #08 engine: film camera (guidelines 2b) + DOF / motion-blur post
// post: outline + cheap AO + grade (voxpost) + depth-of-field gather; opacity < 1 = accumulation of motion-blur sub-frames
function makePost2(){
  const size=new THREE.Vector2();let W=0,Hh=0,rtC,rtN,q;const nm=new THREE.MeshNormalMaterial();
  const fs=`#include <packing>
  varying vec2 vUv;
  uniform sampler2D tCol,tN,tD;uniform vec2 px;uniform float near,far,focus,cocK,cocMax,opacity,hh,dof;
  float lz(vec2 uv){return -perspectiveDepthToViewZ(texture2D(tD,uv).x,near,far);}
  vec3 nn(vec2 uv){return texture2D(tN,uv).xyz*2.-1.;}
  float cocZ(float z){return dof*min(cocMax,cocK*abs(1./focus-1./z));}
  void main(){
   float zc=lz(vUv);float coc=cocZ(zc);vec3 col=texture2D(tCol,vUv).rgb;
   if(coc>.6){float wsum=1.;
    for(int i=0;i<30;i++){float th=float(i)*2.39996,rr=coc*sqrt((float(i)+.5)/30.);vec2 u=vUv+vec2(cos(th),sin(th))*rr*px;
     float zs=lz(u);float cs=cocZ(zs);float w=zs>=zc?1.:smoothstep(rr*.5,rr,cs);col+=texture2D(tCol,u).rgb*w;wsum+=w;}
    col/=wsum;}
   float sharp=1.-smoothstep(1.,5.,coc);
   if(zc<far*.98){
    vec3 nc=nn(vUv);float e=0.;vec2 dirs[4];dirs[0]=vec2(1.,0.);dirs[1]=vec2(0.,1.);dirs[2]=vec2(.7071,.7071);dirs[3]=vec2(.7071,-.7071);
    float thr=.0035*zc;
    for(int i=0;i<4;i++){vec2 o=dirs[i]*px*1.6;float lap=lz(vUv+o)+lz(vUv-o)-2.*zc;e=max(e,smoothstep(thr,thr*2.2,lap));
     vec2 on=dirs[i]*px*1.2;float dn=max(1.-dot(nc,nn(vUv+on)),1.-dot(nc,nn(vUv-on)));float zn=abs(lz(vUv+on)-zc);
     e=max(e,smoothstep(.30,.55,dn)*(1.-smoothstep(thr,thr*3.,zn))*.85);}
    float occ=0.;float r=9.*(hh/1920.)/max(zc*.08,1.);
    for(int i=0;i<12;i++){float th=float(i)*2.39996,rr=r*sqrt((float(i)+.5)/12.);float zs=lz(vUv+vec2(cos(th),sin(th))*px*rr);float d=zc-zs;occ+=smoothstep(.02,.35,d)*(1.-smoothstep(1.2,3.,d));}
    occ=clamp(occ/12.*1.6,0.,1.);
    col*=1.-.9*occ*.6*sharp;
    vec3 line=mix(col*.52,vec3(.10,.08,.12),.28);col=mix(col,line,e*sharp);}
   vec3 lin=pow(max(col,0.),vec3(2.2));float l=dot(lin,vec3(.2126,.7152,.0722));lin=mix(vec3(l),lin,.6);
   float shd=1.-min(1.,l*4.);lin+=vec3(-.006,.0,.012)*shd;float hil=max(0.,l-.3);lin+=vec3(.05,.012,-.035)*hil;
   vec2 d=vUv-.5;d.x*=.7;lin*=1.-.42*smoothstep(.22,.8,length(d));
   col=pow(lin,vec3(1./2.2));col=mix(col,col*col*(3.-2.*col),.12);
   col+=(fract(sin(dot(floor(vUv*vec2(hh*.5625,hh)),vec2(12.9898,78.233)))*43758.5453)-.5)*.035;
   gl_FragColor=vec4(col,opacity);}`;
  function setup(w,h){W=w;Hh=h;
    rtC=new THREE.WebGLMultisampleRenderTarget(w,h,{format:THREE.RGBAFormat});rtC.samples=4;rtC.texture.encoding=THREE.sRGBEncoding;
    rtN=new THREE.WebGLRenderTarget(w,h);rtN.depthTexture=new THREE.DepthTexture(w,h);rtN.depthTexture.type=THREE.UnsignedIntType;
    const mat=new THREE.ShaderMaterial({uniforms:{tCol:{value:rtC.texture},tN:{value:rtN.texture},tD:{value:rtN.depthTexture},px:{value:new THREE.Vector2(1/w,1/h)},
      near:{value:cam.near},far:{value:cam.far},focus:{value:5},cocK:{value:8*h/960},cocMax:{value:5*h/960},opacity:{value:1},hh:{value:h},dof:{value:1}},
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fs,depthTest:false,depthWrite:false,transparent:true,blending:THREE.NormalBlending});
    q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);q.frustumCulled=false;q.scene=new THREE.Scene();q.scene.add(q);q.cam=new THREE.Camera();}
  return {render(focus,opacity,clear,dof){
    R.getDrawingBufferSize(size);if(size.x!==W||size.y!==Hh)setup(size.x,size.y);
    const u=q.material.uniforms;u.focus.value=Math.max(0.5,focus);u.opacity.value=opacity;u.near.value=cam.near;u.far.value=cam.far;u.dof.value=dof==null?1:dof;
    const ac=R.autoClear;R.autoClear=false;R.setRenderTarget(rtC);R.setClearColor(0x000000,1);R.clear();R.render(scene,cam);
    const sa=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const bg=scene.background;scene.background=null;scene.overrideMaterial=nm;
    NOPOST.forEach(o=>{o.userData.v0=o.visible;o.visible=false;});R.setRenderTarget(rtN);R.setClearColor(0x8080ff,1);R.clear();R.render(scene,cam);NOPOST.forEach(o=>o.visible=o.userData.v0);
    scene.overrideMaterial=null;scene.background=bg;R.shadowMap.autoUpdate=sa;
    R.setRenderTarget(null);if(clear){R.setClearColor(0x000000,1);R.clear();}R.render(q.scene,q.cam);R.autoClear=ac;}};}

const NOPOST=[];
// camera state written by the shot functions
const CAMST={shut:0,fd:null,tg:V(0,0,0),dof:1};
function camSet(pos,tg,fov){cam.fov=fov||cam.fov;cam.updateProjectionMatrix();cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(tg);cam.updateMatrixWorld();CAMST.tg.copy(tg);}
// key framing through fitCam (safe zone + CAMK) without leaving the camera there
function KF(pts,dir,fov,zoom){fitCam(pts,dir,fov,zoom);return {pos:cam.position.clone(),tg:FIT.tg.clone(),fov:cam.fov};}
function KP(pos,tg,fov){return {pos:pos.clone(),tg:tg.clone(),fov:fov||50};}
const EASE={pull:x=>1-(1-x)*(1-x),push:x=>sstep(0,1,x),drift:x=>x,whip:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
  fly:x=>{const p=.8;return x<p?x*x/p:1-(1-x)*(1-x)/(1-p)/1*(1-p)/(1-p)*(1)-0+0;},crane:x=>sstep(0,1,x)};
EASE.fly=x=>{const p=.8;return x<p?x*x/p:1-(1-x)*(1-x)/(1-p);};
const SHUT={pull:x=>.016*(1-x),push:x=>.005*4*x*(1-x),drift:x=>.004,whip:x=>.06*Math.sin(PI*x),
  fly:x=>{const p=.8;const sp=x<p?2*x/p:2*(1-x)/(1-p);return Math.min(.034,.012*sp);},crane:x=>.012*4*x*(1-x)};
// move between two key framings A→B, x = 0..1 progress
function mv(A,B,x,type){x=clamp(x,0,1);const e=EASE[type](x);const pos=A.pos.clone().lerp(B.pos,e),tg=A.tg.clone().lerp(B.tg,e);camSet(pos,tg,lerp(A.fov,B.fov,e));
  CAMST.shut=Math.max(CAMST.shut,x>0&&x<1?SHUT[type](x):0);return e;}
// orbit around c: azimuth a0→a1 (rad), radius r, height y above c.y, looking at c
function orbit(c,r,a0,a1,y,x,fov,tgOff){x=clamp(x,0,1);const e=sstep(0,1,x);const a=lerp(a0,a1,e);const pos=V(c.x+Math.sin(a)*r,c.y+y,c.z+Math.cos(a)*r);
  camSet(pos,tgOff?c.clone().add(tgOff):c,fov||46);CAMST.shut=Math.max(CAMST.shut,x>0&&x<1?.005*4*x*(1-x)*1.0:0);return a;}
// focus helpers
const focusOn=p=>{CAMST.fd=cam.position.distanceTo(p);};
const rack=(a,b,k)=>{CAMST.fd=lerp(cam.position.distanceTo(a),cam.position.distanceTo(b),sstep(0,1,k));};
// right arm points at a world point (draw hand to the nock)
const _aimM=new THREE.Matrix4(),_aimQ=new THREE.Quaternion();
function armTo(c,side,p){const arm=side==='L'?c.armL:c.armR;arm.parent.updateMatrixWorld(true);const sh=arm.getWorldPosition(V(0,0,0));const d=p.clone().sub(sh).normalize();
  const inv=new THREE.Quaternion();arm.parent.getWorldQuaternion(inv).invert();const dl=d.applyQuaternion(inv);arm.quaternion.setFromUnitVectors(V(0,-1,0),dl);}
// bow held in the left hand, vertical, back facing the character's forward (+z) — call after pose()
function holdBow(c,b,d,o){o=o||{};const hnd=c.armL.userData.hand;b.visible=true;c.root.updateMatrixWorld(true);
  const wq=new THREE.Quaternion();c.root.getWorldQuaternion(wq);let fwd=V(0,0,1).applyQuaternion(wq),up=V(0,1,0);if(o.el){const f2=fwd.clone().multiplyScalar(Math.cos(o.el)).addScaledVector(up,Math.sin(o.el));up=up.clone().multiplyScalar(Math.cos(o.el)).addScaledVector(fwd,-Math.sin(o.el));fwd=f2;}if(o.tilt)up.applyAxisAngle(fwd,o.tilt);const zb=V(0,0,0).crossVectors(fwd,up);
  const m=new THREE.Matrix4().makeBasis(fwd,up,zb);const q=new THREE.Quaternion().setFromRotationMatrix(m);const hq=new THREE.Quaternion();hnd.getWorldQuaternion(hq);
  b.quaternion.copy(hq.invert().multiply(q));b.position.set(0,-0.05,0);b.set(d||0);b.updateMatrixWorld(true);return b;}
const nockW=b=>{b.updateMatrixWorld(true);return b.localToWorld(b.nock.clone());};
const bowFwd=b=>{b.updateMatrixWorld(true);return b.localToWorld(V(1,0,0)).sub(b.localToWorld(V(0,0,0))).normalize();};
// archer: aim pose (left arm forward to the bow, right hand to the nock), arrow on the string while drawn
function archer(c,b,o){pose(c,Object.assign({arms:'down'},o.pose||{}));c.armL.rotation.set(-PI/2-(o.elev||0),0,0.05);if(o.twist)c.body.rotation.y=o.twist;
  holdBow(c,b,o.d||0,{tilt:o.tilt,el:o.elev});const nk=nockW(b);armTo(c,'R',nk);
  if(o.arrow!==false&&(o.d||0)>0.02){const f=bowFwd(b);arr(nk.clone().addScaledVector(f,1.12),f);}return {nock:nk,fwd:bowFwd(b)};}
let SKYBG=null;



