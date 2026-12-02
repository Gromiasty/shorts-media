// =====================================================================
// HOW IT WORKS #15 · THE UNBREAKABLE CODE THAT WEATHER REPORTS BROKE (Enigma)
// sets far apart: RADIO (signal post + weather hut, 0) · HUT (British code hut, 400) · HALL (rows of Turing machines, 800) · WARSAW (1932 office, 1200)
// no flags, eagles or insignia anywhere (brand safety)
// =====================================================================
const QI=new THREE.Quaternion();
const HY=new THREE.Group();scene.add(HY);HY.visible=false;
const frac=x=>x-Math.floor(x);
const yawTo=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z);
const DUST=pool(900,false,0.55),SPK=pool(500,true),LIFE=pool(700,false),DEB=pool(500,false),WEB=pool(200,true);
[DUST].forEach(p=>p.castShadow=false);NOPOST.push(DUST,SPK,WEB);SPK.material.fog=false;
function poolsBegin3(){[DUST,SPK,LIFE,DEB,WEB].forEach(p=>p.i=0);}
function poolsEnd3(){[DUST,SPK,LIFE,DEB,WEB].forEach(p=>{p.count=p.i;p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true;});}

// ---------------------------------------------------------------- sky, fog, light rigs
const SKYC={};let SKYK=0;
function skyTex(k){k=Math.round(clamp(k,0,1)*8)/8;if(SKYC[k])return SKYC[k];const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');
  const mix=(a,b,u)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),u).getHexString();
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,mix('#3f86d8','#5b6f9a',k));gr.addColorStop(0.55,mix('#93c9f0','#e8b48a',k));gr.addColorStop(0.85,mix('#f6e2b8','#f7c27a',k));gr.addColorStop(1,mix('#f1d9a8','#f2b66a',k));
  g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;SKYC[k]=t;return t;}
const FOGS=new THREE.Fog(LINEAR('#c9dbe6'),70,420),FOGM=new THREE.Fog(LINEAR('#e9c7a2'),60,360),FOGI=new THREE.Fog(LINEAR('#3a3028'),30,120),FOGH=new THREE.Fog(LINEAR('#2b2a2e'),35,150);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:260});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-0.0006;
// 's' summer day, 'm' early morning, 'i' warm interior (hut, office), 'h' hall (cool lamps)
function rig(kind,x,z,r){r=r||30;const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();
  if(kind==='s'){sun.position.set(x+50,80,z+50);sun.color.copy(LINEAR('#fff1d6'));sun.intensity=1.0;hemi.color.copy(LINEAR('#bfe0ff'));hemi.groundColor.copy(LINEAR('#5f6a3a'));hemi.intensity=0.6;amb.intensity=0.12;scene.fog=FOGS;SKYK=0;}
  else if(kind==='m'){sun.position.set(x+80,26,z+30);sun.color.copy(LINEAR('#ffc98a'));sun.intensity=1.05;hemi.color.copy(LINEAR('#ffd9b0'));hemi.groundColor.copy(LINEAR('#5a5236'));hemi.intensity=0.55;amb.intensity=0.12;scene.fog=FOGM;SKYK=0.85;}
  else if(kind==='h'){sun.position.set(x+10,40,z+25);sun.color.copy(LINEAR('#e8eeff'));sun.intensity=0.75;hemi.color.copy(LINEAR('#d8e2f0'));hemi.groundColor.copy(LINEAR('#34302c'));hemi.intensity=0.7;amb.intensity=0.16;scene.fog=FOGH;SKYK=0.4;}
  else{sun.position.set(x+18,38,z+30);sun.color.copy(LINEAR('#ffd9a0'));sun.intensity=0.8;hemi.color.copy(LINEAR('#ffe2b8'));hemi.groundColor.copy(LINEAR('#3a2e24'));hemi.intensity=0.72;amb.intensity=0.16;scene.fog=FOGI;SKYK=0.5;}}

// ---------------------------------------------------------------- helpers
function B(par,w,h,d,c,x,y,z,rx,ry,rz,tex){const m=vbox(w,h,d,c,{tex:tex||NOISE});m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
function wheel(par,x,y,z,r,th,c,hub){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);const s=r*1.414*0.98;
  B(g,th,s,s,c,0,0,0);B(g,th,s,s,c,0,0,0,PI/4);B(g,th*1.04,s*0.62,s*0.62,'#1d1e1b',0,0,0);B(g,th*1.08,s*0.34,s*0.34,hub||'#3a3d36',0,0,0,PI/4);return g;}
function textPlane(w,h,draw,ds){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:cvTex(Math.round(w*40),Math.round(h*40),draw),transparent:true,side:ds?THREE.DoubleSide:THREE.FrontSide}));}
function basicPlane(w,h,tex){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));}
const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// letter textures (8× canvas): key cap, lamp off, lamp on, rotor window, confetti tile
function glyph(bg,fg,ring,round){return ch=>cvTex(16,16,(g,w,h)=>{g.clearRect(0,0,w,h);if(bg){g.fillStyle=bg;if(round){g.beginPath();g.arc(w/2,h/2,w*0.47,0,PI*2);g.fill();}else g.fillRect(0,0,w,h);}
  if(ring){g.strokeStyle=ring;g.lineWidth=w*0.07;g.beginPath();g.arc(w/2,h/2,w*0.43,0,PI*2);g.stroke();}
  g.fillStyle=fg;g.font=`${h*0.62}px "Archivo Black"`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,w/2,h*0.54);});}
const mk=f=>{const o={};for(const ch of ABC)o[ch]=f(ch);return o;};
const T_KEY=mk(glyph('#1d1d1b','#f3efe2','#bfb9a8',true)),T_LOFF=mk(glyph('#2c2b27','#8c887c',null,true)),T_LON=mk(glyph('#ffd451','#3a2a08',null,true)),T_WIN=mk(glyph('#efe9d6','#1d1b16'));
const TILEC=['#e6b543','#cf3b2c','#4f8fd8','#62b35a','#efe9d6','#b05ad0'];const T_TILE=TILEC.map(c=>mk(glyph(c,c==='#efe9d6'?'#1d1b16':'#ffffff')));

// ---------------------------------------------------------------- the machine (cartoon scale ×~4): keyboard, lamp board, 3 rotors, mirror at the left end, plugboard in front
function buildEnigma(o){o=o||{};const g=new THREE.Group();const WOOD='#6b4426',WD2='#5a3820',BLK='#1c1c1a',MET='#7f837a';
  B(g,1.7,0.5,1.35,WOOD,0,0.25,0,0,0,0,PLANK);B(g,1.6,0.04,1.25,BLK,0,0.51,0);                       // wooden case + black top plate
  const lid=new THREE.Group();lid.position.set(0,0.5,-0.68);g.add(lid);B(lid,1.7,0.9,0.06,WD2,0,0.45,-0.03,0,0,0,PLANK);B(lid,1.5,0.7,0.02,'#3a2a1a',0,0.45,0.01);g.userData.lid=lid;   // open lid behind
  B(g,0.3,0.06,0.2,MET,-0.62,0.03,0.68);B(g,0.3,0.06,0.2,MET,0.62,0.03,0.68);B(g,0.08,0.16,0.04,'#a9a493',0,0.38,0.69);   // hinges + latch
  const KEYS={},LAMPS={};const rows=['QWERTZUIO','ASDFGHJK','PYXCVBNML'];
  rows.forEach((r,ri)=>{const n0=r.length;for(let i=0;i<n0;i++){const ch=r[i];const x=(i-(n0-1)/2)*0.16+(ri===1?0:0),z=0.56-ri*0.13;
    const k=new THREE.Group();k.position.set(x,0.53,z);g.add(k);B(k,0.03,0.06,0.03,MET,0,0.02,0);const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.025,14),vmat('#2a2a27'));cap.position.y=0.06;k.add(cap);
    const tp=new THREE.Mesh(new THREE.PlaneGeometry(0.115,0.115),new THREE.MeshLambertMaterial({map:T_KEY[ch],transparent:true}));tp.rotation.x=-PI/2;tp.position.y=0.074;k.add(tp);KEYS[ch]=k;
    const lz=0.13-ri*0.11;const lp=new THREE.Group();lp.position.set(x,0.53,lz);g.add(lp);B(lp,0.13,0.03,0.11,'#141413',0,0.015,0);
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(0.1,0.1),new THREE.MeshBasicMaterial({map:T_LOFF[ch],transparent:true}));gl.rotation.x=-PI/2;gl.position.y=0.033;lp.add(gl);lp.userData.gl=gl;lp.userData.ch=ch;LAMPS[ch]=lp;}});
  g.userData.KEYS=KEYS;g.userData.LAMPS=LAMPS;
  // rotors: three wheels with knurled finger rims sticking out of the top, windows show the letters
  const ROT=[];B(g,0.9,0.06,0.3,'#2b2b28',0.12,0.55,-0.36);
  for(let i=0;i<3;i++){const x=-0.18+i*0.3;const r=new THREE.Group();r.position.set(x,0.5,-0.36);g.add(r);const w=wheel(r,0,0,0,0.19,0.1,'#3a3a35','#8a8a80');
    for(let k=0;k<12;k++){const a=k/12*PI*2;B(w,0.12,0.04,0.025,'#555550',0,Math.cos(a)*0.2,Math.sin(a)*0.2,a);}            // finger notches
    const win=new THREE.Mesh(new THREE.PlaneGeometry(0.1,0.1),new THREE.MeshLambertMaterial({map:T_WIN.A}));win.position.set(x+0.1,0.6,-0.2);win.rotation.x=-0.5;g.add(win);B(g,0.13,0.02,0.13,MET,x+0.1,0.585,-0.205,-0.5);
    ROT.push({w,win,ch:'A'});}
  B(g,0.22,0.3,0.32,'#4a4a44',-0.56,0.6,-0.36);B(g,0.18,0.2,0.04,MET,-0.56,0.64,-0.19);                                      // mirror (reflector) housing at the left end
  g.userData.ROT=ROT;g.userData.setRot=(i,ch)=>{const R0=ROT[i];if(R0.ch===ch)return;R0.ch=ch;R0.win.material.map=T_WIN[ch];R0.w.rotation.x=ABC.indexOf(ch)/26*PI*2;};
  // plugboard on the front face: 2×13 socket pairs, 10 cables hanging in loops
  const PB=new THREE.Group();PB.position.set(0,0.2,0.68);g.add(PB);B(PB,1.5,0.32,0.02,'#2a2a27',0,0,0);
  for(let r=0;r<2;r++)for(let i=0;i<13;i++){const x=(i-6)*0.11,y=0.07-r*0.13;B(PB,0.05,0.05,0.02,'#c9c2a8',x,y,0.015);B(PB,0.018,0.018,0.03,'#0c0c0b',x-0.012,y,0.02);B(PB,0.018,0.018,0.03,'#0c0c0b',x+0.012,y,0.02);}
  const CAB=[[0,1,5,0],[2,0,9,1],[3,1,11,1],[4,0,7,1],[6,0,12,0],[8,1,1,0],[10,0,3,1],[12,1,6,1],[5,1,9,0],[1,1,2,1]];
  CAB.forEach(([i0,r0,i1,r1],c)=>{const a=V((i0-6)*0.11,0.07-r0*0.13,0.04),b=V((i1-6)*0.11,0.07-r1*0.13,0.04);const sag=0.18+0.06*(c%3);
    for(let k=0;k<=12;k++){const u=k/12;const p=a.clone().lerp(b,u);p.y-=Math.sin(PI*u)*sag;p.z+=Math.sin(PI*u)*0.05;B(PB,0.03,0.03,0.03,c<2?'#b8322a':'#151514',p.x,p.y,p.z);}
    [a,b].forEach(p=>B(PB,0.04,0.04,0.05,'#2a2a27',p.x,p.y,p.z));});
  g.userData.PB=PB;
  // a tiny battery switch and a spare-lamp box
  B(g,0.1,0.05,0.1,'#8a8070',0.7,0.53,-0.55);B(g,0.18,0.08,0.12,'#3a3a35',-0.7,0.54,-0.56);
  g.userData.press=ch=>{const k=g.userData.KEYS[ch];if(k)k.position.y=0.53-0.035;};
  g.userData.lamp=(ch,on)=>{const l=g.userData.LAMPS[ch];if(l)l.userData.gl.material.map=on?T_LON[ch]:T_LOFF[ch];};
  g.userData.keyPos=ch=>g.userData.KEYS[ch].localToWorld(V(0,0.08,0));g.userData.lampPos=ch=>g.userData.LAMPS[ch].localToWorld(V(0,0.04,0));
  g.userData.reset=()=>{for(const ch in g.userData.KEYS){g.userData.KEYS[ch].position.y=0.53;g.userData.lamp(ch,false);}};
  scene.add(g);WORLDONLY.push(g);return g;}

// ---------------------------------------------------------------- people: hats, props
function hatF(kind,col,band){return (c,{hat})=>{
  if(kind==='peak'){B(hat,0.92,0.24,0.92,col,0,0.93,0);B(hat,0.86,0.12,0.86,band||'#2a2a28',0,0.8,0);B(hat,0.7,0.05,0.3,'#1e1c18',0,0.75,0.47);}
  else if(kind==='side'){B(hat,0.5,0.22,0.84,col,0,0.9,0);B(hat,0.56,0.1,0.88,col,0,0.8,0);}
  else if(kind==='phones'){B(hat,0.06,0.12,0.9,'#2a2a28',0,1.0,0,PI/2);[-1,1].forEach(s=>B(hat,0.12,0.3,0.3,'#1b1a18',s*0.45,0.5,0));}
  else if(kind==='wren'){B(hat,0.9,0.18,0.9,col,0,0.86,0);B(hat,1.0,0.06,1.0,col,0,0.78,0);B(hat,0.92,0.06,0.92,'#e9e4d6',0,0.82,0);}
  else if(kind==='hair'){B(hat,0.86,0.18,0.86,col,0,0.86,-0.02);B(hat,0.86,0.36,0.14,col,0,0.62,-0.43);}
  else if(kind==='bun'){B(hat,0.86,0.18,0.86,col,0,0.86,-0.02);B(hat,0.86,0.4,0.14,col,0,0.6,-0.43);B(hat,0.34,0.3,0.3,col,0,0.86,-0.5);}
  if(band==='glasses'){[-1,1].forEach(s=>{B(c.head,0.24,0.03,0.03,'#1b1a18',s*0.17,0.56,0.41);B(c.head,0.03,0.16,0.03,'#1b1a18',s*0.17+0.11,0.48,0.41);B(c.head,0.03,0.16,0.03,'#1b1a18',s*0.17-0.11,0.48,0.41);B(c.head,0.24,0.03,0.03,'#1b1a18',s*0.17,0.4,0.41);});}};}
function prop(c,side,build){const h=(side==='L'?c.armL:c.armR).userData.hand;const g=new THREE.Group();h.add(g);build(g);c.props.push(g);g.visible=false;return g;}
const GER={tunic:'#6d7163',legs:'#4c4f46',belt:'#2a2620',sleeve:'#6d7163'};
const PP={};
PP.op=makeChar(Object.assign({},GER,{extra:hatF('side','#575b52')}));PP.op.name='operator';PP.op.hero=true;
PP.radio=makeChar(Object.assign({},GER,{skin:'#e8b48e',extra:hatF('phones')}));PP.radio.name='radioman';
PP.off=makeChar(Object.assign({},GER,{tunic:'#5d6157',sleeve:'#5d6157',skin:'#f0c4a0',extra:hatF('peak','#4c5049')}));PP.off.name='officer';
PP.book=prop(PP.off,'R',g=>{B(g,0.5,0.62,0.08,'#8a2a22',0,-0.12,0.22,-0.4);B(g,0.44,0.56,0.02,'#efeadc',0,-0.1,0.27,-0.4);});
// British: the clerk (cardigan, tie, glasses), the tea clerk, two Wrens, the engineer
const BRIT={tunic:'#8a6a44',legs:'#4a4038',belt:'#4a4038',sleeve:'#8a6a44'};
PP.clerk=makeChar(Object.assign({},BRIT,{skin:'#f2c8a4',extra:(c,o)=>{hatF('hair','#6a4a2a','glasses')(c,o);B(c.body,0.1,0.5,0.03,'#7a2a22',0,0.62,0.36);}}));PP.clerk.name='clerk';PP.clerk.hero=true;
PP.beard=new THREE.Group();PP.clerk.head.add(PP.beard);B(PP.beard,0.66,1,0.14,'#e9e4d6',0,-0.5,0.36);PP.beard.position.set(0,0.1,0.06);PP.beard.visible=false;
PP.tea=makeChar({tunic:'#5a6a78',legs:'#3a3a40',belt:'#2a2a2e',sleeve:'#5a6a78',skin:'#efbf98',extra:hatF('hair','#2a2420')});PP.tea.name='tea clerk';PP.tea.hero=true;
PP.mug=prop(PP.tea,'R',g=>{B(g,0.24,0.26,0.24,'#efe9d6',0,-0.08,0.2);B(g,0.06,0.14,0.12,'#efe9d6',0.15,-0.06,0.2);B(g,0.2,0.02,0.2,'#7a4a22',0,0.05,0.2);});
PP.stampP=prop(PP.tea,'L',g=>{B(g,0.1,0.3,0.1,'#6b4426',0,0.02,0.16);B(g,0.26,0.1,0.18,'#2a2a27',0,-0.16,0.16);B(g,0.24,0.03,0.16,'#cf3b2c',0,-0.22,0.16);});
PP.chalk=prop(PP.clerk,'R',g=>{B(g,0.05,0.05,0.2,'#f5f2e6',0,-0.1,0.2);});
PP.wren1=makeChar({tunic:'#1f2a44',legs:'#1f2a44',belt:'#141a2c',sleeve:'#1f2a44',skin:'#f2c8a4',extra:(c,o)=>{hatF('bun','#3a2618')(c,o);hatF('wren','#1a223a')(c,o);}});PP.wren1.name='wren1';PP.wren1.hero=true;
PP.wren2=makeChar({tunic:'#1f2a44',legs:'#1f2a44',belt:'#141a2c',sleeve:'#1f2a44',skin:'#e3b08a',extra:(c,o)=>{hatF('bun','#7a4a22')(c,o);hatF('wren','#1a223a')(c,o);}});PP.wren2.name='wren2';
PP.eng=makeChar({tunic:'#6a5a48',legs:'#3f3a34',belt:'#2a2620',sleeve:'#6a5a48',skin:'#eebf98',extra:(c,o)=>{hatF('hair','#3a2a1c')(c,o);B(c.body,0.1,0.5,0.03,'#2a3a5a',0,0.62,0.36);}});PP.eng.name='engineer';PP.eng.hero=true;
// Warsaw 1932: three mathematicians in suits
PP.m=[['#2f2f33','#2a1d14',true],['#3a3530','#5a3a20',false],['#2c3340','#1d1a16',true]].map(([s,h,gl],i)=>{const c=makeChar({tunic:s,legs:s,belt:'#1a1a1a',sleeve:s,skin:['#f2c8a4','#efbf98','#e8b48e'][i],extra:(cc,o)=>{hatF('hair',h,gl?'glasses':null)(cc,o);B(cc.body,0.1,0.5,0.03,'#e9e4d6',0,0.62,0.355);B(cc.body,0.08,0.44,0.03,['#7a2a22','#2a3a5a','#4a5a2a'][i],0,0.6,0.37);}});c.name='mathematician'+i;return c;});

// ---------------------------------------------------------------- RADIO (x≈0): clearing in a forest, tent with the machine, radio truck, weather station
const RD={TABLE:V(0,0,0),OP:V(1.75,0,0.35),RAD:V(-2.2,0,-1.6),WX:V(7.5,0,-4.5),TRUCK:V(-8,0,-6)};
const TBH=1.2;   // table height
const EN=buildEnigma();EN.position.set(0,TBH,0);EN.rotation.y=PI/2;     // machine front faces +x (the operator)
{const L=[],T=[];
  for(let x=-56;x<=56;x+=4)for(let z=-60;z<=44;z+=4){const r=hs(x*7.1+z*3.3);const path=Math.abs(z-6+x*0.15)<2&&x>-30;L.push([x,-0.5,z,4,1,4,path?(r<0.5?'#8a7a58':'#7f7050'):(r<0.3?'#6f8a42':r<0.6?'#78924a':r<0.85?'#68813e':'#80985a')]);}
  // tent: four poles, sloped canvas roof, back wall, table, stools, crates
  [[-2.4,-2.4],[2.4,-2.4],[-2.4,2.6]].forEach(([x,z])=>T.push([x,1.9,z,0.14,3.8,0.14,'#5a4228']));
  T.push([0,3.85,0.1,5.4,0.12,5.6,'#7d7a5a']);T.push([0,4.35,0.1,0.4,0.9,5.6,'#6e6b4e']);T.push([0,2.2,-2.55,5.2,3.4,0.1,'#76734f']);
  T.push([0,TBH-0.06,0,2.2,0.12,2.6,'#7a5a36']);[[-0.9,-1.1],[0.9,-1.1],[-0.9,1.1],[0.9,1.1]].forEach(([x,z])=>T.push([x,(TBH-0.12)/2,z,0.12,TBH-0.12,0.12,'#5a4228']));
  T.push([RD.OP.x,0.42,RD.OP.z,0.7,0.84,0.7,'#5a4228']);T.push([RD.RAD.x+0.4,0.42,RD.RAD.z+0.9,0.7,0.84,0.7,'#5a4228']);
  T.push([RD.RAD.x,TBH-0.06,RD.RAD.z,1.6,0.12,1.2,'#6e5232']);T.push([RD.RAD.x,(TBH-0.12)/2,RD.RAD.z,1.4,TBH-0.12,0.1,'#5a4228']);
  T.push([RD.RAD.x,TBH+0.4,RD.RAD.z-0.2,1.3,0.7,0.6,'#4a5040']);for(let i=0;i<5;i++)T.push([RD.RAD.x-0.45+i*0.22,TBH+0.5,RD.RAD.z+0.11,0.12,0.12,0.04,'#c9c2a8']);T.push([RD.RAD.x+0.35,TBH+0.3,RD.RAD.z+0.11,0.3,0.2,0.04,'#1d1d1b']);
  T.push([1.1,TBH+0.03,-0.9,0.6,0.04,0.45,'#efeadc']);T.push([1.15,TBH+0.06,-0.85,0.6,0.04,0.45,'#e3ddcc']);T.push([0.95,TBH+0.06,0.95,0.3,0.25,0.3,'#3a3a35']);   // message pads, a field telephone
  [[-1.8,0.4,2.2],[-1.0,0.4,2.4],[-1.4,1.15,2.3]].forEach(([x,y,z],i)=>T.push([x,y,z,0.8,0.75,0.6,i%2?'#5d6157':'#4f5348']));
  // weather station: white louvred hut on legs, rain gauge, a mast with a wind cup (cups animated)
  const wx=RD.WX;[[-0.45,-0.35],[0.45,-0.35],[-0.45,0.35],[0.45,0.35]].forEach(([x,z])=>T.push([wx.x+x,0.7,wx.z+z,0.1,1.4,0.1,'#e9e4d6']));
  T.push([wx.x,1.85,wx.z,1.2,0.9,0.9,'#f2efe6']);T.push([wx.x,2.38,wx.z,1.4,0.12,1.1,'#e9e4d6']);for(let i=0;i<5;i++)T.push([wx.x,1.5+i*0.16,wx.z+0.46,1.1,0.05,0.04,'#cfcabc']);
  T.push([wx.x+2.0,0.45,wx.z+0.6,0.3,0.9,0.3,'#8a8a80']);T.push([wx.x-1.6,2.8,wx.z-0.3,0.14,5.6,0.14,'#6a6a62']);
  // radio truck with antenna mast and a cable to the tent
  const tr=RD.TRUCK;T.push([tr.x,1.4,tr.z,2.4,2.0,4.6,'#4f5348']);T.push([tr.x,1.1,tr.z+3.1,2.3,1.4,1.6,'#5d6157']);T.push([tr.x,2.0,tr.z+3.0,2.0,0.6,1.2,'#9fb2c0']);
  [[-1.1,-1.3],[1.1,-1.3],[-1.1,2.9],[1.1,2.9]].forEach(([x,z])=>T.push([tr.x+x,0.45,tr.z+z,0.4,0.9,0.9,'#1d1e1b']));T.push([tr.x+0.6,6,tr.z-1.2,0.12,8,0.12,'#7a7a72']);
  for(let k=0;k<14;k++){const u=k/14;T.push([lerp(tr.x+0.6,-2.4,u),lerp(9.6,3.6,u)-Math.sin(PI*u)*1.2,lerp(tr.z-1.2,-2.4,u),0.08,0.08,0.08,'#1b1a18']);}
  // woodpile, jerrycans, washing line with a towel, a bicycle frame
  for(let i=0;i<9;i++)T.push([5.6+(i%3)*0.5,0.25+Math.floor(i/3)*0.45,4.2,0.42,0.42,1.6,i%2?'#7a5a36':'#6e5232']);
  [[-4.6,0.35,3.6],[-4.1,0.35,3.7]].forEach(([x,y,z])=>T.push([x,y,z,0.36,0.7,0.5,'#5c6440']));
  T.push([-6,1.5,1,0.1,3,0.1,'#5a4228']);T.push([-3.5,1.5,1.4,0.1,3,0.1,'#5a4228']);T.push([-4.75,2.9,1.2,2.6,0.03,0.03,'#e9e4d6']);T.push([-5.2,2.5,1.2,0.6,0.8,0.04,'#c9c2a8']);T.push([-4.3,2.55,1.2,0.5,0.7,0.04,'#8aa0b0']);
  // forest ring
  for(let i=0;i<44;i++){const a=i/44*PI*2+hs(i)*0.1,r=24+hs(i*3)*12;const x=Math.cos(a)*r,z=Math.sin(a)*r-6,h=6+hs(i*5)*5;if(z>20)continue;
    T.push([x,h/2,z,0.8,h,0.8,'#4a3a2a']);T.push([x,h+1.2,z,3.6+hs(i)*1.6,3.2,3.6,hs(i*7)<0.5?'#2f5a2c':'#3d6a34']);T.push([x,h+3,z,2.4,1.8,2.4,'#4a7a3c']);}
  for(let i=0;i<30;i++)T.push([-110+i*8,2+hs(i)*3,-90,8,4+hs(i*2)*6,6,'#5f7a5a']);
  RD.ground=boxesIn(L,NOISE);RD.props=boxesIn(T,NOISE);}
const CUPS=new THREE.Group();CUPS.position.set(RD.WX.x-1.6,5.7,RD.WX.z-0.3);scene.add(CUPS);WORLDONLY.push(CUPS);
for(let i=0;i<3;i++){const a=i/3*PI*2;B(CUPS,0.9,0.05,0.05,'#6a6a62',Math.cos(a)*0.45,0,Math.sin(a)*0.45,0,-a,0);B(CUPS,0.2,0.2,0.2,'#e9e4d6',Math.cos(a)*0.9,0,Math.sin(a)*0.9);}
// sheets of the weather report (stack grows), confetti letters for the gag
const SHEET=cvTex(24,32,(g,w,h)=>{g.fillStyle='#f2eee2';g.fillRect(0,0,w,h);g.fillStyle='#2a2620';g.font=`${h*0.09}px "Silkscreen"`;g.fillText('WETTER',w*0.12,h*0.16);
  for(let r=0;r<6;r++){g.font=`${h*0.07}px "Archivo Black"`;g.fillText(['0600','BEWOELKT','WIND W 3','TEMP 12','SICHT 8','KEINE'][r],w*0.12,h*(0.3+r*0.11));}});
const CONF=[];for(let i=0;i<46;i++){const ch=ABC[Math.floor(hs(i*3.1)*26)],c=Math.floor(hs(i*5.7)*TILEC.length);const m=basicPlane(0.32,0.32,T_TILE[c][ch]);m.visible=false;scene.add(m);CONF.push(m);}
function confetti(t,src,u){if(u<0)return;CONF.forEach((m,i)=>{const t0=(i/CONF.length)*1.05;const e=u-t0;if(e<0||e>1.4)return;const a=hs(i*2.3)*PI*2,sp=2.2+hs(i*4.1)*2.6;
  const p=src.clone().add(V(Math.cos(a)*sp*1.1*e,(3.4+hs(i)*1.6)*e-4.9*e*e,Math.sin(a)*sp*1.1*e));if(p.y<0.05)return;m.visible=true;m.position.copy(p);m.quaternion.copy(cam.quaternion);m.rotateZ(e*6*(hs(i)-0.5));});}
const DISCO=['#ff4a3a','#ffd451','#4f8fd8','#62b35a','#d05ad0'];

// ---------------------------------------------------------------- HUT (x≈400): a British code hut — wooden walls, chalkboard, cipher strip, tea, a calendar
const HX=400;const HT={DESK:V(HX,0,0),CLERK:V(HX+0.2,0,1.2),TEA:V(HX+3.6,0,0.8),BOARD:V(HX-3.2,0,-3.4)};
{const L=[],T=[];
  for(let x=-14;x<=14;x+=2)for(let z=-10;z<=16;z+=2){const r=hs(x*3+z*5);L.push([HX+x,-0.5,z,2,1,2,r<0.5?'#7a5a3a':'#704f32']);}
  for(let x=-12;x<=12;x+=1.5)T.push([HX+x,3.2,-6,1.5,6.4,0.3,hs(x)<0.5?'#8a7050':'#806648']);for(let z=-6;z<=8;z+=1.5){T.push([HX-12,3.2,z,0.3,6.4,1.5,'#806648']);T.push([HX+12,3.2,z,0.3,6.4,1.5,'#8a7050']);}
  for(let x=-12;x<=12;x+=1.5)T.push([HX+x,0.25,-5.8,1.4,0.5,0.1,'#5a3e26']);
  T.push([HX+6,4,-5.8,3,2,0.1,'#bfd8ea']);T.push([HX+6,4,-5.75,0.1,2,0.12,'#5a3e26']);T.push([HX+6,4,-5.75,3,0.1,0.12,'#5a3e26']);       // window
  for(let x=-11;x<=11;x+=5.5)T.push([HX+x,6.4,1,0.4,0.4,14,'#4a3a2a']);
  // desk with papers, tea cups, ashtray, desk lamp, a stack of decrypt forms
  T.push([HX,TBH-0.06,0,3.2,0.12,1.6,'#7a5a36']);[[-1.4,-0.6],[1.4,-0.6],[-1.4,0.6],[1.4,0.6]].forEach(([x,z])=>T.push([HX+x,(TBH-0.12)/2,z,0.12,TBH-0.12,0.12,'#5a4228']));
  for(let i=0;i<6;i++)T.push([HX-1.1+(i%3)*0.12,TBH+0.03+i*0.035,-0.3,0.6,0.035,0.8,i%2?'#efeadc':'#e3ddcc']);
  [[0.9,0.3],[1.25,-0.35]].forEach(([x,z])=>{T.push([HX+x,TBH+0.12,z,0.22,0.24,0.22,'#efe9d6']);T.push([HX+x,TBH+0.01,z,0.36,0.03,0.36,'#efe9d6']);});
  T.push([HX-0.4,TBH+0.4,-0.6,0.1,0.8,0.1,'#2c2a26']);T.push([HX-0.3,TBH+0.85,-0.5,0.5,0.25,0.35,'#2f4a38']);
  T.push([HX+0.2,0.42,1.25,0.7,0.84,0.7,'#5a4228']);
  // tea table on the right with a kettle and cups, filing cabinets on the left
  T.push([HX+3.6,TBH-0.06,-0.6,1.6,0.12,1.2,'#6e5232']);T.push([HX+3.6,(TBH-0.12)/2,-0.6,1.4,TBH-0.12,0.1,'#5a4228']);T.push([HX+3.3,TBH+0.22,-0.7,0.4,0.42,0.4,'#c9c2a8']);T.push([HX+3.9,TBH+0.1,-0.5,0.2,0.2,0.2,'#efe9d6']);
  for(let i=0;i<3;i++){T.push([HX-6+i*1.0,1.3,-5.2,0.9,2.6,0.9,'#6a6e64']);for(let j=0;j<4;j++)T.push([HX-6+i*1.0,0.4+j*0.6,-4.74,0.6,0.08,0.04,'#c9c2a8']);}
  T.push([HX+8,1.0,-3,1.4,2,1.4,'#5a4a3a']);T.push([HX+8,2.4,-3,0.5,0.8,0.5,'#6a7a5a']);   // a stove and a potted plant
  HT.ground=boxesIn(L,NOISE);HT.props=boxesIn(T,NOISE);}
// chalkboard with "WETTER?" (written by the clerk), the long cipher strip on the wall, the calendar (pages flip)
const CHALK=new THREE.Group();CHALK.position.set(HT.BOARD.x,0,HT.BOARD.z);scene.add(CHALK);WORLDONLY.push(CHALK);
B(CHALK,4.0,2.4,0.12,'#24322a',0,2.6,0);B(CHALK,4.2,0.14,0.2,'#6b4426',0,1.35,0.04);B(CHALK,4.2,0.14,0.14,'#6b4426',0,3.85,0);[-1,1].forEach(s=>B(CHALK,0.14,2.6,0.14,'#6b4426',s*2.06,2.6,0));
const CHALKTXT=textPlane(3.6,1.2,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(240,238,226,0.92)';g.font=`${h*0.6}px "Archivo Black"`;g.textAlign='center';g.textBaseline='middle';g.fillText('WETTER?',w/2,h*0.52);});
CHALKTXT.position.set(0,2.9,0.08);CHALK.add(CHALKTXT);
const CIPHER='QBLTWLDAHRYEOEFPTWYBLENDPMKOXLDFAMUDWIJDXRJZ';
const STRIP=textPlane(9,0.6,(g,w,h)=>{g.fillStyle='#efe9d6';g.fillRect(0,0,w,h);g.fillStyle='#1d1b16';g.font=`${h*0.6}px "Archivo Black"`;g.textBaseline='middle';for(let i=0;i<CIPHER.length&&i<34;i++)g.fillText(CIPHER[i],w*0.012+i*w*0.029,h*0.54);});
STRIP.position.set(HX+3.2,4.6,-5.6);scene.add(STRIP);WORLDONLY.push(STRIP);
const CAL=[];for(let y=0;y<8;y++){const p=textPlane(1.0,1.3,(g,w,h)=>{g.fillStyle='#f2eee2';g.fillRect(0,0,w,h);g.fillStyle='#cf3b2c';g.fillRect(0,0,w,h*0.24);g.fillStyle='#fff';g.font=`${h*0.13}px "Silkscreen"`;g.textAlign='center';g.fillText(['JAN','APR','JUL','OCT','JAN','MAY','AUG','NOV'][y],w/2,h*0.17);
  g.fillStyle='#1d1b16';g.font=`${h*0.34}px "Archivo Black"`;g.fillText(String([1,14,9,23,5,30,17,2][y]),w/2,h*0.62);g.font=`${h*0.13}px "Archivo Black"`;g.fillText(['1941','1999','2525','3000','9999','50000','999999','5000000'][y],w/2,h*0.86);});
  p.position.set(HX-1.6,3.6,-5.8);p.visible=false;scene.add(p);WORLDONLY.push(p);CAL.push(p);}
// a cardboard box of spare rotors on the desk for the brute-force gag
const RBOX=new THREE.Group();scene.add(RBOX);WORLDONLY.push(RBOX);B(RBOX,0.8,0.3,0.6,'#a07a4a',0,0.15,0);for(let i=0;i<3;i++)wheel(RBOX,-0.22+i*0.22,0.38,0,0.16,0.08,'#3a3a35','#8a8a80');
const EN2=buildEnigma();   // a captured machine on the clerk's desk
// ---------------------------------------------------------------- HALL (x≈800): rows of Turing's machines (\"bombes\"), drums spin
const KX=800;const BOMBES=[];
function buildBombe(){const g=new THREE.Group();B(g,3.2,2.6,0.9,'#2a2c2e',0,1.3,0);B(g,3.3,0.12,1.0,'#1a1b1c',0,2.66,0);B(g,3.3,0.2,1.0,'#1a1b1c',0,0.1,0);
  const DR=[];const cols=['#b8322a','#2b2b2b','#d8d2c0'];for(let bank=0;bank<3;bank++)for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-1.2+bank*1.08+c*0.22-0.24,y=0.75+r*0.65;
    const d=new THREE.Group();d.position.set(x+0.1,y,0.48);g.add(d);const s=0.19;B(d,s,s,0.08,cols[r],0,0,0);B(d,s,s,0.08,cols[r],0,0,0,0,0,PI/4);B(d,0.05,0.08,0.09,'#efe9d6',0,0.06,0.01);DR.push(d);}
  for(let i=0;i<8;i++)B(g,0.05,0.4,0.04,'#c9a046',-1.5+i*0.4,2.35,0.47);
  B(g,0.5,0.3,0.1,'#3a3d3f',1.25,0.4,0.46);B(g,0.12,0.12,0.03,'#ff4a3a',1.15,0.42,0.52);B(g,0.12,0.12,0.03,'#62b35a',1.35,0.42,0.52);
  g.userData.DR=DR;scene.add(g);WORLDONLY.push(g);return g;}
for(let r=0;r<2;r++)for(let i=0;i<6;i++){const b=buildBombe();b.position.set(KX-12+i*4.4,0,-3-r*6);b.rotation.y=0;b.userData.k=r*6+i;BOMBES.push(b);}
{const L=[],T=[];for(let x=-30;x<=30;x+=2)for(let z=-22;z<=14;z+=2)L.push([KX+x,-0.5,z,2,1,2,hs(x+z*3)<0.5?'#5a5650':'#524e48']);
  for(let x=-30;x<=30;x+=2)T.push([KX+x,4.5,-18,2,9,0.6,hs(x)<0.5?'#7a7468':'#706a5e']);for(let z=-18;z<=12;z+=2){T.push([KX-30,4.5,z,0.6,9,2,'#706a5e']);T.push([KX+30,4.5,z,0.6,9,2,'#7a7468']);}
  for(let x=-24;x<=24;x+=8)T.push([KX+x,6.2,-17.6,4,2.4,0.2,'#a8bccc']);
  for(let x=-14;x<=14;x+=7){T.push([KX+x,8.6,-4,0.1,0.8,0.1,'#2a2a28']);T.push([KX+x,8.1,-4,1.2,0.25,0.5,'#2f3a30']);}
  T.push([KX+14,TBH-0.06,4,2.4,0.12,1.2,'#7a5a36']);T.push([KX+14,(TBH-0.12)/2,4,2.2,TBH-0.12,0.1,'#5a4228']);for(let i=0;i<5;i++)T.push([KX+13.2+i*0.04,TBH+0.03+i*0.04,4,0.6,0.04,0.8,'#efeadc']);
  T.push([KX+10,0.6,6,1.2,1.2,0.8,'#5a5650']);T.push([KX-16,0.5,5,1.6,1,1,'#3a3d3f']);
  KX_G=boxesIn(L,NOISE);boxesIn(T,NOISE);}
var KX_G;
// ---------------------------------------------------------------- WARSAW (x≈1200): 1932 office — desk with a home-made copy of the machine, light table with punched sheets
const WX=1200;const WD={DESK:V(WX,0,0)};
{const L=[],T=[];for(let x=-12;x<=12;x+=2)for(let z=-8;z<=14;z+=2)L.push([WX+x,-0.5,z,2,1,2,hs(x*3+z)<0.5?'#6a4a30':'#62442c']);
  for(let x=-12;x<=12;x+=1.5)T.push([WX+x,3.2,-5,1.5,6.4,0.3,hs(x)<0.5?'#b8a88a':'#ae9e80']);for(let z=-5;z<=8;z+=1.5){T.push([WX-12,3.2,z,0.3,6.4,1.5,'#ae9e80']);T.push([WX+12,3.2,z,0.3,6.4,1.5,'#b8a88a']);}
  T.push([WX+5,4,-4.8,2.6,2.2,0.1,'#cfe0ea']);T.push([WX+5,4,-4.75,0.1,2.2,0.12,'#4a3220']);
  T.push([WX,TBH-0.06,0,3.6,0.12,1.8,'#5a3a22']);[[-1.6,-0.7],[1.6,-0.7],[-1.6,0.7],[1.6,0.7]].forEach(([x,z])=>T.push([WX+x,(TBH-0.12)/2,z,0.12,TBH-0.12,0.12,'#3e2818']));
  T.push([WX+1.2,TBH+0.06,0.1,1.2,0.12,0.9,'#f7f2d0']);for(let i=0;i<5;i++)for(let j=0;j<4;j++)T.push([WX+0.8+i*0.2,TBH+0.13,-0.2+j*0.2,0.06,0.02,0.06,'#3a3a35']);   // light table + punched sheet
  for(let i=0;i<4;i++)T.push([WX-1.3+i*0.05,TBH+0.03+i*0.03,0.3,0.5,0.03,0.7,'#efeadc']);
  for(let i=0;i<5;i++){T.push([WX-8,1+i*1.1,-4.4,2.4,0.1,0.8,'#5a3a22']);for(let j=0;j<7;j++)T.push([WX-9+j*0.32,1.35+i*1.1,-4.4,0.22,0.6,0.5,['#7a2a22','#2a3a5a','#4a5a2a','#8a7a5a'][(i+j)%4]]);}
  T.push([WX+8,1.2,-3.5,1.4,2.4,1.0,'#3a3530']);T.push([WX+8,2.6,-3.5,0.6,0.4,0.6,'#c9a046']);   // a safe with a brass lamp
  WD.ground=boxesIn(L,NOISE);WD.props=boxesIn(T,NOISE);}
const EN3=buildEnigma();
function park(){[EN,EN2,EN3,RBOX,CHALK,STRIP,CUPS].forEach(g=>g.visible=false);CAL.forEach(p=>p.visible=false);CONF.forEach(m=>m.visible=false);BOMBES.forEach(b=>b.visible=false);
  [EN,EN2,EN3].forEach(e=>{e.userData.reset();});PP.beard.visible=false;}
function birds(t,cx,cz,y){for(let i=0;i<6;i++){const a=t*0.5+i*0.9;const x=cx+Math.cos(a)*(18+i*3),z=cz+Math.sin(a)*(14+i*2);const f=Math.sin(t*12+i)*0.5;_P.set(x,y+i*0.8+Math.sin(t+i),z);_E.set(0,-a,f);_Q.setFromEuler(_E);putQ(LIFE,_P,_Q,0.9,0.08,0.25,'#2a2622');}}
