// How It Works #27: A 40-Meter Tower Lost to Mud (Helepolis at Rhodes, 305 BC), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
const L = makeLook(Object.assign({bg: '#f1e2c8', fog: '#eddcc0', fogDensity: 0.012, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 27},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 55.65;
const PI = Math.PI;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -12, right: 12, top: 12, bottom: -12, near: 0.5, far: 60}); sun.shadow.bias = -0.0008;
const ENV = {
  day:   {bg: '#a9d8f0', fog: '#d6ecf2', sky: '#fff6e4', gnd: '#9a8a62', hi: 1.05, sun: '#ffe9c4', si: 1.35, fd: 0.010},
  warm:  {bg: '#f2c48a', fog: '#f1d2a4', sky: '#ffe6c0', gnd: '#8a7050', hi: 1.0, sun: '#ffc680', si: 1.5, fd: 0.014},
  night: {bg: '#141c34', fog: '#18223c', sky: '#a8b8f0', gnd: '#3a3a58', hi: 0.9, sun: '#b4c4ff', si: 1.6, fd: 0.016},
  dawn:  {bg: '#f4b8a0', fog: '#f4cdb8', sky: '#ffe0d0', gnd: '#8a6a5a', hi: 0.95, sun: '#ffb890', si: 1.4, fd: 0.014},
  sale:  {bg: '#bfe3f2', fog: '#e0f0f0', sky: '#fff8e8', gnd: '#a09068', hi: 1.1, sun: '#fff0c8', si: 1.4, fd: 0.008},
};
function env(name, o, sunOff = [6, 10, 7]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); scene.fog.density = e.fd; hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const plane = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-PI / 2, 0, 0], false);
const HIDE = -40;
const decal = (t, w, h) => { const m = mesh(scene, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, toneMapped: false}), [0, HIDE, 0], [0, 0, 0], false); m.layers.set(2); return m; };
const hideAt = (...ms) => ms.forEach(m => { m.position.y = HIDE; });
const tmat = t => new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide});

// ---------- textures ----------
const sandTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d9c08a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e4cd9c', 70, 60, 0.3); brush(g, w, h, '#c8ad76', 40, 30, 0.25);
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(120,95,55,0.35)'; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 5, 2 + rnd() * 3, 0, 0, 7); g.fill(); } }, [8, 8]);
const stoneTex = tex(512, 256, (g, w, h) => { g.fillStyle = '#d8cdb4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e4dac4', 50, 50, 0.3);
  for (let y = 0; y < h; y += 64) { line(g, 0, y, w, y, 4, 'rgba(110,90,60,0.55)'); for (let x = (y / 64 % 2) * 64; x < w; x += 128) line(g, x, y, x, y + 64, 4, 'rgba(110,90,60,0.55)'); } }, [4, 1]);
const ironTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#8d97a3'; g.fillRect(0, 0, w, h); brush(g, w, h, '#a2acb8', 40, 40, 0.3); g.strokeStyle = '#4c5560'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#4c5560'; for (const [x, y] of [[22, 22], [234, 22], [22, 234], [234, 234], [128, 22], [128, 234], [22, 128], [234, 128]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } });
const woodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#b98a58'; g.fillRect(0, 0, w, h); brush(g, w, h, '#c99a68', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(90,55,30,0.55)'); }, [3, 3]);
const mudTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#6b4a2b'; g.fillRect(0, 0, w, h); brush(g, w, h, '#7d5a36', 70, 60, 0.35); brush(g, w, h, '#523820', 50, 40, 0.3);
  g.strokeStyle = 'rgba(160,125,80,0.5)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 24; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.arc(x, y, 16 + rnd() * 12, PI * 1.1, PI * 1.8); g.stroke(); } }, [3, 3]);
const waterTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#4aa6d6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 9; i++) g.fillRect(rnd() * w, 0, 8 + rnd() * 8, h * (0.3 + rnd() * 0.5)); }, [1, 2]);
waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;
const tileTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#c9b48c'; g.fillRect(0, 0, w, h); for (let i = 0; i <= w; i += 64) { line(g, i, 0, i, h, 3, 'rgba(90,70,40,0.4)'); line(g, 0, i, w, i, 3, 'rgba(90,70,40,0.4)'); } }, [6, 6]);
const M_SAND = paint({map: sandTex}), M_STONE = paint({map: stoneTex}), M_IRON = paint({map: ironTex}), M_WOOD = paint({map: woodTex}), M_MUD = paint({map: mudTex}), M_WATER = paint({map: waterTex}), M_TILE = paint({map: tileTex});
const dotTex = (txt, col = '#cf3b2c', f = 70) => tex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = col; g.fillRect(8, 8, w - 16, h - 16); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(16, 16, w - 32, h - 32);
  g.font = PIX(f); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4); });
const sparkleTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff6c8'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, r = k % 2 ? 14 : 60; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fill(); });
const qTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = FONT(110); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#2a2320'; g.strokeText('?', 64, 70); g.fillStyle = '#ffe14a'; g.fillText('?', 64, 70); });
const bulbTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(64, 54, 6, 64, 54, 60); gr.addColorStop(0, 'rgba(255,250,200,1)'); gr.addColorStop(0.4, 'rgba(255,230,120,0.9)'); gr.addColorStop(1, 'rgba(255,230,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6b0'; g.strokeStyle = '#2a2320'; g.lineWidth = 5; g.beginPath(); g.arc(64, 54, 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6a6a72'; g.fillRect(52, 78, 24, 14); });
const puffTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(64, 64, 4, 64, 64, 60); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const flameTex = tex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff6b0'); gr.addColorStop(0.45, '#ffb030'); gr.addColorStop(1, 'rgba(230,60,20,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(64, 250); g.bezierCurveTo(-10, 120, 40, 40, 64, 4); g.bezierCurveTo(88, 40, 138, 120, 64, 250); g.fill(); });
const dropTex = tex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#7fd0ff'; g.strokeStyle = '#2a5a8a'; g.lineWidth = 4; g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 40, 32, 58); g.quadraticCurveTo(6, 40, 32, 6); g.fill(); g.stroke(); });
// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const demetrius = pp('demetrius', {...BASE, seed: 51, top: '#b3232d', topShade: '#8c1a24', hair: '#3a2416', face: 'smirk', cap: {type: 'helmet', color: '#d4a93c'}}, 1.0);
const diognetos = pp('diognetos', {...BASE, seed: 52, top: '#e8e0cc', topShade: '#cfc4a8', hair: '#d8d4cc', face: 'happy', cap: {type: 'laurel', color: '#5f8f3a'}, glasses: true}, 0.95);
const rhod = [['#2f5fa0', '#244a80', '#5a3a22', 'tired'], ['#e6d8b0', '#c8b88a', '#2a2018', 'shock'], ['#3f8a5a', '#2f6a44', '#8a5a2a', 'happy']]
  .map(([t, s, h, f], i) => pp('rhodian' + i, {...BASE, seed: 60 + i, top: t, topShade: s, hair: h, face: f, cap: i === 1 ? {type: 'helmet', color: '#9aa4aa'} : undefined}, 0.85));
const vendor = pp('vendor', {...BASE, seed: 70, top: '#d88a2a', topShade: '#b06c1c', hair: '#2a2018', face: 'happy', cap: {type: 'hood', color: '#d88a2a'}}, 0.85);
const vitr = pp('vitruvius', {...BASE, seed: 71, top: '#f4efe0', topShade: '#d6cfb8', hair: '#bdb6aa', face: 'smirk', cap: {type: 'laurel', color: '#6a9a3a'}}, 1.0);
const SOLD = []; for (let i = 0; i < 12; i++) SOLD.push(pp('soldier' + i, {...BASE, seed: 80 + i, top: ['#b3232d', '#8a6a3a', '#a85a2a', '#6a4a8a'][i % 4], topShade: ['#8c1a24', '#6e5228', '#84441e', '#523a6c'][i % 4],
  hair: ['#3a2416', '#6a4a2a', '#2a2018'][i % 3], face: ['tired', 'happy', 'tired', 'angry'][i % 4], cap: i % 3 ? {type: 'helmet', color: '#9a8f78'} : undefined}, 0.6));
const DIG = []; for (let i = 0; i < 3; i++) DIG.push(pp('digger' + i, {...BASE, seed: 90 + i, top: ['#7a6a4a', '#4a6a8a', '#8a5a4a'][i], topShade: ['#5e5238', '#385270', '#6c4638'][i], hair: '#2a2018', face: i === 1 ? 'tired' : 'happy'}, 0.9));
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];

// ---------- the Rhodes field (set A) ----------
const A = [0, 0, 0];
plane(A, 90, 70, M_SAND, 0);
const ROAD = mesh(scene, new THREE.PlaneGeometry(2.4, 30), M_TILE, [0, 0.01, -2], [-PI / 2, 0, 0], false);
const seaM = mat('sea', {color: '#2f86b8'}); plane([0, -0.25, -52], 220, 60, seaM);
plane([40, -0.2, -14], 50, 50, seaM);
// the city wall of Rhodes
function rhodesWall(o) {
  const g = grp(scene, o); const roof = mat('rRoof', {color: '#b8452f'});
  rb(g, 32, 3.0, 0.9, M_STONE, [0, 1.5, 0], 0.03);
  for (let x = -15.2; x <= 15.3; x += 1.1) rb(g, 0.6, 0.5, 0.4, M_STONE, [x, 3.25, 0.25], 0.02);
  for (const x of [-12, -6, 6, 12]) { cyl(g, 1.0, 1.1, 4.6, M_STONE, [x, 2.3, -0.1], [0, 0, 0], 20); cyl(g, 1.2, 1.2, 0.25, M_STONE, [x, 4.7, -0.1], [0, 0, 0], 20);
    mesh(g, new THREE.ConeGeometry(1.25, 1.1, 20), roof, [x, 5.5, -0.1]); }
  const dk = mat('gateD', {color: '#3a2a22'}); rb(g, 1.5, 2.0, 0.2, dk, [0, 1.0, 0.5], 0.02); cyl(g, 0.75, 0.75, 0.2, dk, [0, 2.0, 0.5], [PI / 2, 0, 0], 16);
  return g;
}
const WALL_A = rhodesWall(V(A, [0, 0, -7]));
// the city behind it
{ const wh = mat('house', {color: '#f4efe2'}), bl = mat('houseB', {color: '#3f78b8'}), dm = mat('dome', {color: '#4a86c4'});
  [[-11, -11, 1.9], [-8, -13, 2.4], [-5, -11.5, 1.6], [-2.4, -14, 2.9], [2.2, -12, 2.1], [5, -13.5, 2.6], [8.2, -11, 1.8], [11.5, -12.5, 2.3], [-14, -14, 2.7], [14.5, -14, 2.2]].forEach(([x, z, h], i) => {
    rb(wh && scene, 2.0, h, 1.8, wh, [x, h / 2, z], 0.04); rb(scene, 0.5, 0.9, 0.06, bl, [x, 0.45, z + 0.92], 0.01); if (i % 3 === 0) ball(scene, 0.8, dm, [x, h + 0.2, z], 14).scale.y = 0.7; });
  // a temple on the hill
  const tm = mat('temple', {color: '#efe6d0'}); rb(scene, 6.4, 0.3, 3.2, tm, [-1, 2.6, -19], 0.03);
  for (let i = 0; i < 6; i++) cyl(scene, 0.2, 0.22, 2.2, tm, [-3.4 + i * 1.08, 3.85, -17.8], [0, 0, 0], 12);
  mesh(scene, new THREE.ConeGeometry(3.6, 0.9, 4), mat('templeR', {color: '#c9644a'}), [-1, 5.4, -18.2], [0, PI / 4, 0]).scale.set(1, 1, 0.5);
  rb(scene, 5.4, 1.2, 4.2, mat('hill', {color: '#a8a070'}), [-1, 1.2, -19.6], 0.3); }
for (const [x, z, s] of [[-9, -2, 1.2], [9.5, -3, 1.0], [-13, -5, 1.1], [14, -5, 1.2]]) P.pine(scene, [x, 0, z], s);
// Demetrius' camp
{ const tent = mat('tent', {color: '#c9523a'}), tentW = mat('tentW', {color: '#f2e4c8'});
  for (const [x, z, s] of [[-10, 3.5, 1.1], [-7.5, 5.8, 0.9], [10.5, 4.5, 1.0]]) { mesh(scene, new THREE.ConeGeometry(1.5 * s, 1.9 * s, 4), tent, [x, 0.95 * s, z], [0, PI / 4, 0]); rb(scene, 1.5 * s, 0.1, 1.5 * s, tentW, [x, 0.05, z], 0.01); }
  P.flagpole(scene, [-10, 0, 1.9], 2.4); }
// the mud pit: grows from nothing
const MUD = cyl(scene, 1, 1, 0.09, M_MUD, [0, HIDE, -3.2], [0, 0, 0], 40);
const MUDC = [0, 0, -3.6];
const BUB = []; for (let i = 0; i < 9; i++) BUB.push(ball(scene, 0.12, mat('bub', {color: '#8a6a40'}), [0, HIDE, 0], 8));
const SPLAT = []; for (let i = 0; i < 16; i++) SPLAT.push(ball(scene, 0.1, mat('splat', {color: '#6b4a2b'}), [0, HIDE, 0], 8));
const DUST = []; for (let i = 0; i < 14; i++) DUST.push(decal(puffTex, 1, 1));
const DROPS = []; for (let i = 0; i < 16; i++) DROPS.push(decal(dropTex, 0.16, 0.16));
const SPARK = []; for (let i = 0; i < 8; i++) SPARK.push(decal(sparkleTex, 0.3, 0.3));
const FLAME = decal(flameTex, 1.6, 3.2);
const BULB = decal(bulbTex, 0.5, 0.5), QS = [decal(qTex, 0.5, 0.5), decal(qTex, 0.4, 0.4), decal(qTex, 0.4, 0.4)];
MOVERS.push(() => { MUD.position.y = HIDE; hideAt(...BUB, ...SPLAT, ...DUST, ...DROPS, ...SPARK, FLAME, BULB, ...QS); });
// water coming out of a hole in the wall
const HOLE_A = rb(scene, 1.0, 1.1, 0.08, mat('hole', {color: '#1a1410'}), [3, 0.7, -6.52], 0.02);
const STREAM = mesh(scene, new THREE.PlaneGeometry(0.9, 3.0), M_WATER, [3, 0.45, -5.0], [-1.25, 0, 0], false);
MOVERS.push(() => { hideAt(HOLE_A, STREAM); });

// ---------- Helepolis ----------
function helepolis(parent, at, s = 1) {
  const g = grp(parent, at, [0, 0, 0], s);
  const wood = mat('hW', {color: '#a8703c'}), dw = mat('hDW', {color: '#5e3a20'}), brass = mat('hBr', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), dk = mat('hPort', {color: '#241a14'}), roofM = mat('hRoof', {color: '#b8452f'});
  const wheels = [], arms = [], flaps = [];
  for (const x of [-1.8, 1.8]) for (const z of [-1.05, -0.35, 0.35, 1.05]) {
    const w = grp(g, [x, 0.55, z]); cyl(w, 0.55, 0.55, 0.26, dw, [0, 0, 0], [0, 0, PI / 2], 18);
    for (let k = 0; k < 3; k++) rb(w, 0.3, 0.09, 1.05, wood, [0, 0, 0], 0.02, [k * PI / 3, 0, 0]);
    cyl(w, 0.14, 0.14, 0.34, brass, [0, 0, 0], [0, 0, PI / 2], 10); wheels.push(w);
  }
  rb(g, 3.5, 0.4, 2.8, dw, [0, 1.05, 0], 0.03);
  for (let i = 0; i < 9; i++) {
    const w = 3.0 - 0.1 * i, d = 2.4 - 0.08 * i, y = 1.25 + i * 0.9 + 0.45;
    rb(g, w, 0.88, d, wood, [0, y, 0], 0.03);
    for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) rb(g, 0.12, 0.92, 0.12, dw, [px * w / 2, y, pz * d / 2], 0.02);
    const nf = Math.max(2, Math.round(w / 0.95));
    for (const sz of [-1, 1]) {
      for (let k = 0; k < nf; k++) panel(g, ironTex, w * 0.9 / nf, 0.78, [(k + 0.5 - nf / 2) * w * 0.9 / nf, y, sz * (d / 2 + 0.02)], [0, sz < 0 ? PI : 0, 0]);
      if (i < 7) {
        rb(g, 0.72, 0.36, 0.06, dk, [0, y + 0.02, sz * (d / 2 + 0.05)], 0.01);
        const arm = grp(g, [0, y - 0.1, sz * (d / 2 + 0.08)]); cyl(arm, 0.05, 0.05, 0.9, wood, [0, 0.45, 0], [0, 0, 0], 8); ball(arm, 0.09, dw, [0, 0.9, 0], 8); arm.userData.sz = sz; arm.rotation.x = -sz * 0.5; arms.push(arm);
        const fl = grp(g, [0, y + 0.22, sz * (d / 2 + 0.07)]); rb(fl, 0.78, 0.04, 0.22, dw, [0, 0, -0.1 * sz], 0.01); fl.userData.sz = sz; fl.rotation.x = -sz * 0.2; flaps.push(fl);
      }
    }
    for (const sx of [-1, 1]) panel(g, ironTex, d * 0.88 / 2, 0.78, [sx * (w / 2 + 0.02), y, -d * 0.22], [0, sx * PI / 2, 0]), panel(g, ironTex, d * 0.88 / 2, 0.78, [sx * (w / 2 + 0.02), y, d * 0.22], [0, sx * PI / 2, 0]);
  }
  const top = 1.25 + 9 * 0.9; mesh(g, new THREE.ConeGeometry(1.75, 1.0, 4), roofM, [0, top + 0.5, 0], [0, PI / 4, 0]);
  cyl(g, 0.03, 0.03, 1.4, dw, [0, top + 1.5, 0], [0, 0, 0], 6);
  const flag = grp(g, [0, top + 1.95, 0]); rb(flag, 0.8, 0.28, 0.03, mat('hFlag', {color: '#cf3b2c'}), [0.4, 0, 0], 0.01);
  const plate2 = panel(g, sign([['HELEPOLIS', '#2a2320', 78]], {w: 512, h: 128, bg: '#e8d9b0', size: 78}), 1.9, 0.5, [0, 1.25 + 1.5 * 0.9 + 0.45, (2.4 - 0.08 * 1.5) / 2 + 0.06], [0, 0, 0]);
  const plate = panel(g, sign([['HELEPOLIS', '#2a2320', 78]], {w: 512, h: 128, bg: '#e8d9b0', size: 78}), 1.9, 0.5, [0, 1.25 + 1.5 * 0.9 + 0.45, -(2.4 - 0.08 * 1.5) / 2 - 0.06], [0, PI, 0]);
  g.userData = {wheels, arms, flaps, flag, top};
  return g;
}
const TW = helepolis(scene, [0, 0, 5]);
const TWP = [0, 0, 0];   // where the tower stands (set per shot)
const towerAt = (x, y, z, o = {}) => { TW.position.set(x, y, z); TW.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); const u = TW.userData; u.wheels.forEach(w => { w.rotation.x = (o.spin || 0); }); u.arms.forEach(a => { a.rotation.x = -a.userData.sz * 0.5; }); u.flaps.forEach(f => { f.rotation.x = -f.userData.sz * 0.2; }); u.flag.rotation.y = 0.3 * Math.sin((o.t || 0) * 7); u.flag.rotation.z = o.flagDrop || 0; };
MOVERS.push(() => { TW.position.y = HIDE; });
const SIGN_OOO = panel(scene, sign([['OUT OF', '#cf3b2c', 96], ['ORDER', '#cf3b2c', 96]], {w: 512, h: 256, bg: '#f6efdc', size: 96}), 1.5, 0.75, [0, HIDE, 0], [0, 0, 0]);
const SIGN_SORRY = panel(scene, sign([['SORRY', '#2a2320', 120]], {w: 512, h: 160, bg: '#ffffff', size: 120}), 1.1, 0.34, [0, HIDE, 0], [0, 0, 0]);
MOVERS.push(() => { hideAt(SIGN_OOO, SIGN_SORRY); });

// ---------- props for the little scenes ----------
const TORCH = grp(scene, [0, HIDE, 0]); cyl(TORCH, 0.02, 0.02, 0.4, mat('stick', {color: '#6a4a2a'}), [0, 0, 0], [0, 0, 0], 6); const TFL = ball(TORCH, 0.08, glow('#ffb030', 1.3), [0, 0.24, 0], 8);
const LADDER = grp(scene, [0, HIDE, 0]); for (const x of [-0.12, 0.12]) rb(LADDER, 0.03, 1.4, 0.03, mat('ladd', {color: '#8a5a2a'}), [x, 0.7, 0], 0.005); for (let i = 0; i < 6; i++) rb(LADDER, 0.26, 0.025, 0.025, mat('ladd', {}), [0, 0.15 + i * 0.22, 0], 0.005);
const ARROWS = []; for (let i = 0; i < 6; i++) { const a = grp(scene, [0, HIDE, 0]); cyl(a, 0.012, 0.012, 0.5, mat('arrow', {color: '#7a5a3a'}), [0, 0, 0], [0, 0, PI / 2], 5); cyl(a, 0.0, 0.035, 0.1, mat('arrowH', {color: '#9aa4aa'}), [0.28, 0, 0], [0, 0, -PI / 2], 6); ARROWS.push(a); }
MOVERS.push(() => { hideAt(TORCH, LADDER, ...ARROWS); });
const MEASURE = grp(scene, [0, HIDE, 0]); cyl(MEASURE, 0.03, 0.03, 10.4, mat('meas', {color: '#cf3b2c'}), [0, 5.2, 0], [0, 0, 0], 6);
for (let i = 0; i <= 10; i++) rb(MEASURE, 0.4, 0.03, 0.03, mat('meas', {}), [0.2, i + 0.1, 0], 0.005);
MOVERS.push(() => { MEASURE.position.y = HIDE; });
// the stall (Rhodes sells the gear)
const STALL = grp(scene, [0, HIDE, 0]); P.table(STALL, [0, 0, 0], 2.0, 0.9, 0.7, '#8a5a3a');
{ const awn = mat('awn', {color: '#d88a2a'}); for (const x of [-0.95, 0.95]) cyl(STALL, 0.03, 0.03, 1.5, mat('stick', {}), [x, 0.75, -0.4], [0, 0, 0], 6);
  for (let i = 0; i < 6; i++) rb(STALL, 0.34, 0.04, 0.9, mat(i % 2 ? 'awn' : 'awn2', {color: i % 2 ? '#d88a2a' : '#f6efdc'}), [-0.85 + i * 0.34, 1.5, -0.4], 0.005, [0.25, 0, 0]);
  panel(STALL, sign([['EVERYTHING', '#cf3b2c', 70], ['MUST GO', '#cf3b2c', 70]], {w: 512, h: 256, bg: '#f6efdc', size: 70}), 1.2, 0.6, [0, 1.1, 0.1], [0, 0, 0]);
  const wl = grp(STALL, [-0.4, 0.72, 0.05]); cyl(wl, 0.28, 0.28, 0.08, mat('hDW', {}), [0, 0.28, 0], [PI / 2, 0, 0], 16); cyl(wl, 0.06, 0.06, 0.1, mat('hBr', {}), [0, 0.28, 0], [PI / 2, 0, 0], 8);
  panel(STALL, dotTex('-50%', '#cf3b2c', 56), 0.34, 0.17, [-0.4, 0.78, 0.3], [-0.3, 0, 0]);
  rb(STALL, 0.5, 0.06, 0.3, mat('hIron2', {color: '#8e98a4'}), [0.4, 0.73, 0.1], 0.01); rb(STALL, 0.4, 0.05, 0.25, mat('hIron2', {}), [0.4, 0.79, 0.12], 0.01); }
MOVERS.push(() => { STALL.position.y = HIDE; });
// the Colossus of Rhodes (rises behind the wall)
const COLO = grp(scene, [8, 0, -11]); { const br = mat('bronze', {color: '#c9894a', metalness: 0.4, roughness: 0.4}), stn = mat('colP', {color: '#efe6d0'});
  rb(COLO, 3.2, 1.2, 3.0, stn, [0, 0.6, 0], 0.05); for (const x of [-0.7, 0.7]) cyl(COLO, 0.5, 0.42, 3.0, br, [x, 2.7, 0], [0, 0, 0], 14);
  rb(COLO, 2.1, 2.2, 1.2, br, [0, 5.3, 0], 0.2); cyl(COLO, 0.26, 0.3, 1.8, br, [-1.35, 5.4, 0], [0, 0, 0.15], 10); cyl(COLO, 0.26, 0.3, 2.6, br, [1.45, 6.4, 0], [0, 0, -0.4], 10);
  ball(COLO, 0.34, glow('#ffd36a', 1.3), [2.2, 7.9, 0], 12); ball(COLO, 0.62, br, [0, 7.0, 0], 14);
  for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.38; rb(COLO, 0.1, 0.8, 0.06, glow('#ffd36a', 1.2), [Math.cos(a) * 0.95, 7.0 + Math.sin(a) * 0.95 + 0.2, 0], 0.01, [0, 0, a + PI / 2]); } }
MOVERS.push(() => { COLO.position.y = HIDE; });
const HERO = grp(scene, [0, HIDE, 0]); { ball(HERO, 0.8, M_MUD, [0, 0.25, 0], 14).scale.set(1, 0.4, 1); cyl(HERO, 0.03, 0.03, 1.4, mat('stick', {}), [0.2, 0.7, 0.1], [0, 0, 0], 6);
  panel(HERO, sign([['HERO', '#2a2320', 110]], {w: 384, h: 160, bg: '#e6b543', size: 110}), 0.9, 0.38, [0.2, 1.3, 0.14], [0, 0, 0]); cyl(HERO, 0.2, 0.2, 0.04, mat('hBr', {}), [-0.45, 0.62, 0.1], [PI / 2, 0, 0], 16); }
MOVERS.push(() => { HERO.position.y = HIDE; });

// ---------- the night wall (set N) ----------
const N = [400, 0, 0];
plane(N, 60, 40, mat('nGnd', {color: '#4a4a62'}));
const WALL_N = rhodesWall(N);
const HOLE_N = rb(scene, 1.1, 1.2, 0.2, mat('hole', {}), [N[0] + 1.5, 0.75, N[2] - 0.5], 0.02);
const RUBBLE = []; for (let i = 0; i < 8; i++) RUBBLE.push(rb(scene, 0.16, 0.12, 0.14, M_STONE, [N[0] + 1.5 + (i - 4) * 0.12, HIDE, N[2] - 1.0 - (i % 3) * 0.2], 0.02));
const MOON = ball(scene, 0.7, glow('#fff3c8', 1.3), V(N, [-3, 7, 8]), 16);
const NTORCH = [-1.6, 4.2].map(x => { const t = grp(scene, V(N, [x, 0, -1.2])); cyl(t, 0.03, 0.03, 1.1, mat('stick', {}), [0, 0.55, 0], [0, 0, 0], 6); ball(t, 0.1, glow('#ffb030', 1.3), [0, 1.15, 0], 8); return t; });

const STARS = []; for (let i = 0; i < 10; i++) STARS.push(decal(sparkleTex, 0.25, 0.25));
MOVERS.push(() => { hideAt(...RUBBLE, ...STARS); });
function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }
const BUCKET_UP = P.bucket(scene, [0, HIDE, 0], 2.2);
MOVERS.push(() => { BUCKET_UP.position.y = HIDE; });
// ---------- shots ----------
let shots = [];
function view(o, a, b, k) { const g = mix(a.slice(0, 3), b.slice(0, 3), k), d = a[3] + (b[3] - a[3]) * k, az = (a[4] + (b[4] - a[4]) * k) * PI / 180, el = (a[5] + (b[5] - a[5]) * k) * PI / 180;
  camera.position.set(o[0] + g[0] + Math.sin(az) * Math.cos(el) * d, o[1] + g[1] + Math.sin(el) * d, o[2] + g[2] + Math.cos(az) * Math.cos(el) * d); camera.lookAt(o[0] + g[0], o[1] + g[1], o[2] + g[2]); }
const WH = 0.22, WA = 0.75;
function whip(t, s) {
  let a = 0;
  if (s.whipIn) { const u = at(t, s.from, s.from + WH); a += WA * s.whipIn * Math.pow(1 - u, 3); }
  if (s.whipOut) { const u = at(t, s.to - WH, s.to); a -= WA * s.whipOut * Math.pow(u, 3); }
  if (a) camera.rotateY(a);
}
function S(from, to, set, envName, fn, o = {}) { const z = o.zoom ? {...o.zoom, creep: (o.zoom.creep ?? 0.18) * 0.5, punches: (o.zoom.punches || []).map(([a, b, c]) => [a, b * 0.5, c])} : {creep: 0.09};
  shots.push({from, to, fade: o.fade, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); env(envName, set, o.sun); fn(t, k);
    ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); whip(t, this); }}); }
const ws = i => WORDS[i].s;
const strip = w => w.replace(/[.,?!:"]+/g, '');
const wi = (w, n = 1) => { let c = 0; for (let i = 0; i < WORDS.length; i++) if (strip(WORDS[i].w).toLowerCase() === w.toLowerCase() && ++c === n) return i; throw new Error('no word ' + w); };
const word = (w, n = 1) => ws(wi(w, n));
const bounce = (t, t0, a = 0.08) => t < t0 ? 0 : a * Math.abs(Math.sin((t - t0) * 14)) * Math.exp(-(t - t0) * 5);
const wn = (w, near) => { let best = null; WORDS.forEach(x => { if (strip(x.w).toLowerCase() === w.toLowerCase() && (best === null || Math.abs(x.s - near) < Math.abs(best - near))) best = x.s; }); if (best === null) throw new Error('no word ' + w); return best; };
const wsb = (w, n = 1) => word(w, n) - 0.12;   // a cut a hair before the word

// ---------- effects ----------
const dustAt = (t, p, n = 8, size = 0.9, spread = 1.4) => DUST.forEach((d, i) => { if (i >= n) { d.position.y = HIDE; return; } const q = (t * 0.9 + i / n) % 1;
  d.position.set(p[0] + Math.sin(i * 5.1) * spread, p[1] + 0.2 + q * 0.9, p[2] + Math.cos(i * 3.7) * 0.8 + q * 0.5); d.scale.setScalar(size * (0.5 + q)); d.material.opacity = 0.65 * (1 - q); d.quaternion.copy(camera.quaternion); });
const mud = (m, t = 0) => { MUD.position.set(MUDC[0], 0.045, MUDC[2]); MUD.scale.set(3.6 * m + 0.001, 1, 3.0 * m + 0.001);
  BUB.forEach((b, i) => { if (m < 0.2) { b.position.y = HIDE; return; } const q = (t * 0.7 + i / 9) % 1; b.position.set(MUDC[0] + Math.sin(i * 2.3) * 2.6 * m, 0.1, MUDC[2] + Math.cos(i * 1.9) * 2.0 * m); b.scale.setScalar(Math.sin(q * PI) * 1.3 + 0.01); }); };
const splat = (t, t0, o, spread = 1.6) => SPLAT.forEach((s, i) => { const dt = t - t0; if (dt < 0 || dt > 1.1) { s.position.y = HIDE; return; } const a = i * 2.4, v = 2.2 + (i % 4) * 0.5;
  s.position.set(o[0] + Math.cos(a) * dt * spread, o[1] + v * dt - 4.9 * dt * dt, o[2] + Math.sin(a) * dt * spread * 0.6 + 0.4 * dt); if (s.position.y < 0.05) s.position.y = HIDE; });
const drops = (t, o, n = 14, h = 2.0, spread = 0.5) => DROPS.forEach((d, i) => { if (i >= n) { d.position.y = HIDE; return; } const q = (t * 1.3 + i / n) % 1;
  d.position.set(o[0] + Math.sin(i * 4.1) * spread, o[1] + h * (1 - q), o[2] + Math.cos(i * 2.9) * spread * 0.5); d.quaternion.copy(camera.quaternion); });
const sparks = (t, o, t0, n = 6, r = 0.5) => SPARK.forEach((s, i) => { const dt = t - t0; if (i >= n || dt < 0 || dt > 0.5) { s.position.y = HIDE; return; } const a = i * 1.05;
  s.position.set(o[0] + Math.cos(a) * r * dt * 2, o[1] + Math.sin(a) * r * dt * 2 + 0.1, o[2] + 0.05); s.scale.setScalar(Math.sin(dt / 0.5 * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
const stream = (t, on) => { if (!on) { hideAt(HOLE_A, STREAM); return; } HOLE_A.position.set(3, 0.7, -6.52); STREAM.position.set(3, 0.5, -5.0); waterTex.offset.y = -t * 1.6; };
const setTower = (z, t, o = {}) => { towerAt(0, o.y || 0, z, {...o, spin: o.spin ?? z / 0.55, t}); };
const twFront = z => V([0, 0, z], [0, 0, -1.6]);       // the middle of the tower's front

// =====================================================================================
// 1. HOOK (expectation): the tower launches like a rocket.
S(0, wsb('mud') + 0.2, A, 'day', (t, k) => {
  const y = 1.6 + 3.2 * k; setTower(2, t, {y, rx: 0.03});
  FLAME.position.set(0, y - 1.4 + 0.2 * Math.sin(t * 40), 2.1); FLAME.scale.set(1.3 + 0.2 * Math.sin(t * 50), 1.8 + 0.3 * Math.sin(t * 37), 1); FLAME.quaternion.copy(camera.quaternion);
  dustAt(t, [0, 0.2, 2.6], 14, 2.2, 2.6);
  view([0, 0, 2], [0, y - 0.8, 0, 19, 12, 5], [0, y - 0.4, 0, 21, 6, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, 2], fade: 0});
// 2. HOOK (reality): the same tower, stuck in mud, wheels spinning, OUT OF ORDER.
S(wsb('mud') + 0.2, 3.2, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.6, t, {y: -1.7, rx: 0.1, rz: 0.04, spin: t * 30}); splat(t, 1.75, [-1.8, 0.2, -2.2]); splat(t, 2.05, [1.8, 0.2, -2.0]);
  const u = ease(at(t, 2.45, 2.7)); SIGN_OOO.position.set(0.2, 6.0 - 0.5 * (1 - u), 0.3); SIGN_OOO.scale.setScalar(1.5 * u + 0.01); SIGN_OOO.quaternion.copy(camera.quaternion); sparks(t, [0.3, 6.0, 0.4], 2.45, 6, 0.9);
  view([0, 3.5, -2.6], [0, 0.8, 0, 14.5, -14, 8], [0, 1.0, 0, 13, -6, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[2.45, 0.1, 0.2]]}, focusOn: () => [0, 4, -2.6], fade: 0});
// 3. "Three hundred five B.C." Demetrius brings the tower.
S(3.2, wsb('biggest'), A, 'day', (t, k) => {
  place(demetrius, A, [-0.25, 0, 3.2]); L.act(demetrius, {face: 'smirk', wave: t > word('Demetrius') ? 110 + 15 * Math.sin(t * 6) : undefined});
  setTower(-4.0 + 2.2 * k, t, {}); dustAt(t, [0, 0, -3.4 + 2.2 * k], 6, 1.2);
  view([0, 0, 3.2], [0.4, 0.8, 0, 3.6, -16, 4], [0.3, 0.8, 0, 3.0, -8, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.25, 0.5, 3.2]), whipIn: 1});
// 4. "...the biggest siege tower of its day, to Rhodes": wide, tower rolls toward the city.
S(wsb('biggest'), wsb('Forty'), A, 'day', (t, k) => {
  setTower(6 - 6 * k, t, {}); dustAt(t, [0, 0, 6.8 - 6 * k], 8, 1.4);
  place(demetrius, A, [-3.6, 0, 3.2]); L.act(demetrius, {face: 'smirk', reach: V(A, [-1.5, 1.0, 1.0])});
  view([0, 0, 0], [0, 4.0, -2, 27, -30, 10], [0, 4.6, -3, 22, -16, 9], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, -1], fade: 0.1});
// 5. "Forty meters tall." A measuring pole shoots up beside the tower.
S(wsb('Forty'), wsb('One'), A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); MEASURE.position.set(-2.4, 0, 0.6); MEASURE.scale.y = Math.max(0.02, ease(at(t, word('Forty'), word('tall') + 0.1)));
  place(rhod[0], A, [-1.6, 0, 1.6]); L.act(rhod[0], {face: 'shock', wave: 100});
  view([0, 0, 0], [0, 1.4, 0, 9.5, -16, 4], [0, 5.2, 0, 17, -8, 3], ease(k));
}, {zoom: {start: 1.0, punches: [[word('tall'), 0.1, 0.2]]}, focusOn: () => [0, 4, 0], whipIn: -1});
// 6. "One hundred fifty tons." Low on the wheels, the ground squashes down.
S(wsb('One'), wsb('Iron'), A, 'day', (t, k) => {
  setTower(0.5 - 0.8 * k, t, {}); dustAt(t, [0, 0, 1.0 - 0.8 * k], 10, 1.2, 1.8);
  view([0, 0, 0.2], [0.4, 1.7, 0, 7.4, -48, 4], [-0.2, 1.8, 0, 6.6, -30, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('tons'), 0.1, 0.2]]}, focusOn: () => [0.5, 1.0, 0], whipIn: 1});
// 7. "Iron plates." Close on the riveted iron, a glint.
S(wsb('Iron'), wsb('Catapults'), A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); sparks(t, [0.5, 3.3, 1.35], word('plates'), 6, 0.6);
  view([0, 0, 1.2], [0.3, 3.1, 0, 4.6, 14, 3], [0.7, 3.2, 0, 3.8, 24, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0.4, 3.1, 1.3], fade: 0.1});
// 8. "Catapults on seven floors." The arms swing floor by floor.
S(wsb('Catapults'), wsb('Three', 2), A, 'day', (t, k) => {
  setTower(7, t, {spin: 0}); const tw = TW.userData;
  tw.arms.forEach((a, i) => { const fl = Math.floor(i / 2), sz = a.userData.sz, t0 = word('Catapults') + 0.1 + fl * 0.18; a.rotation.x = -sz * (0.5 - 2.0 * Math.sin(Math.min(1, Math.max(0, (t - t0) / 0.3)) * PI) * 0.8); tw.flaps[i].rotation.x = -sz * (t > t0 - 0.05 ? -0.9 : 0.2); });
  view([0, 0, 7], [0, 4.6, -1.3, 11.5, -14, 5], [0, 4.4, -1.3, 9.5, 12, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4.2, 5.7], whipIn: -1});
// 9. "Three thousand four hundred men to push it." The pushing crowd behind.
S(wsb('Three', 2), wn('The', 14.5) - 0.12, A, 'day', (t, k) => {
  setTower(0, t, {spin: t * 4}); dustAt(t, [0, 0, 3.4], 12, 1.0, 2.4);
  SOLD.forEach((s, i) => { place(s, A, [-1.9 + (i % 6) * 0.76, 0, 3.3 + Math.floor(i / 6) * 0.9]); L.act(s, {face: i % 3 ? 'tired' : 'angry', lean: 12, reach: V(A, [-1.9 + (i % 6) * 0.76, 0.5, 1.9])}); });
  view([0, 0, 3.4], [0, 1.6, 0, 6.2, 22, 12], [0, 1.9, 0, 5.4, 6, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('thousand'), 0.1, 0.2]]}, focusOn: () => [0, 1.2, 3.8], fade: 0.1});
// 10. "The Greeks called it City Taker." The name plate.
S(wn('The', 14.5) - 0.12, wsb('Rhodes', 2) - 0.1, A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); place(demetrius, A, [1.5, 0, 3.4]); L.act(demetrius, {face: 'smirk', reach: V(A, [1.0, 1.0, 2.9])});
  view([0, 0, 1.3], [0, 2.4, 0, 6.6, -6, 2], [0, 2.5, 0, 5.4, 8, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Taker'), 0.1, 0.2]]}, focusOn: () => [0, 2.4, 1.3]});
// 11. "Rhodes has walls. Walls are not enough." Three Rhodians on the wall, the tower looming behind them.
S(wsb('Rhodes', 2) - 0.1, wsb('You'), A, 'day', (t, k) => {
  setTower(-1.0, t, {spin: 0}); rhod.forEach((r, i) => { place(r, A, [-0.9 + i * 0.9, 3.0, -7.25]); L.act(r, {face: t > wn('Walls', 17.2) ? 'shock' : 'tired', tilt: 4 * Math.sin(t * 2 + i)}); });
  view([0, 0, -7], [0, 3.9, 0, 5.2, 180, 3], [0, 4.2, 0, 4.4, 186, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 3.5, -7]), whipIn: 1});
// 12. "You can't burn iron." A torch flies at the plates and gives up.
S(wsb('You'), wsb('You', 2), A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); const tt = at(t, word('burn') - 0.3, word('burn') + 0.35), hit = wn('iron', 19.0);
  place(rhod[2], A, [0.0, 0, -5.0]); L.act(rhod[2], {face: t > hit ? 'tired' : 'angry', wave: t < word('burn') - 0.25 ? 100 : undefined});
  const pz = -4.8 + 1.4 * tt, py = 0.8 + 0.7 * Math.sin(tt * PI) - 0.1 * tt; TORCH.position.set(0, t > hit + 0.3 ? HIDE : py, pz); TORCH.rotation.x = tt * 6; TFL.scale.setScalar(t > hit ? Math.max(0.01, 1 - (t - hit) * 4) : 1);
  sparks(t, [0.1, 0.9, -3.35], hit, 6, 0.5);
  view([0, 0, -3.8], [0, 1.2, 0, 6.2, 80, 6], [0, 1.3, 0, 5.4, 98, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 1.0, -4.0], fade: 0.1});
// 13. "You can't climb forty meters." The ladder is a joke.
S(wsb('You', 2), wsb('So'), A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); LADDER.position.set(0.5, 0, -3.5); LADDER.rotation.set(0.12, 0, 0);
  place(rhod[1], A, [-0.5, 0, -4.1]); L.act(rhod[1], {face: 'shock', reach: V(A, [0.0, 0.9, -3.7]), reachL: V(A, [0.0, 0.6, -3.7])});
  view([0, 0, -3.0], [0, 1.4, 0, 7.0, 88, 3], [0, 4.6, 0, 16, 84, 14], ease(k));
}, {zoom: {start: 1.0, punches: [[word('forty', 2), 0.1, 0.2]]}, focusOn: () => [0, 2.0, -3.7], whipIn: -1});
// 14. "So how do you stop it?" Question marks over the Rhodians.
S(wsb('So'), wsb('Arrows'), A, 'day', (t, k) => {
  setTower(-1.0, t, {spin: 0}); rhod.forEach((r, i) => { place(r, A, [-0.9 + i * 0.9, 3.0, -7.25]); L.act(r, {face: 'tired', tilt: 6 * Math.sin(t * 4 + i)}); });
  QS.forEach((q, i) => { q.position.set(-0.9 + i * 0.9, 4.0 + 0.1 * Math.sin(t * 6 + i) + (i === 1 ? 0.15 : 0), -7.05); q.scale.setScalar(Math.min(1, (t - word('stop') + 0.7 + i * 0.1) * 3) * (i === 1 ? 1.3 : 1)); q.quaternion.copy(camera.quaternion); });
  view([0, 0, -7], [0, 3.9, 0, 4.4, 176, 3], [0, 3.9, 0, 3.6, 184, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('stop'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 3.5, -7]), whipIn: 1});
// 15. "Arrows bounce off."
S(wsb('Arrows'), wn('The', 23.8) - 0.1, A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); ARROWS.forEach((a, i) => { const t0 = word('Arrows') + i * 0.1, u = at(t, t0, t0 + 0.25), v = at(t, t0 + 0.25, t0 + 0.8);
    const z = -5.6 + 2.2 * u + 0.9 * v, y = 1.0 + 0.5 * i * 0.3 + 0.9 * Math.sin(v * PI) - 0.9 * v * v * 0.5; a.position.set(-0.4 + 0.25 * i, t < t0 ? HIDE : y, z); a.rotation.set(0, PI / 2, u < 1 ? 0.2 : 0.2 + v * 6); });
  sparks(t, [0.0, 1.3, -3.4], word('Arrows') + 0.25, 6, 0.6);
  view([0, 0, -3.8], [0, 1.5, 0, 6.4, 82, 6], [0, 1.6, 0, 5.6, 96, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 1.3, -4.2], fade: 0.1});
// 16. "The tower rolls closer every hour." The tower creeps to the wall as the sun swings.
S(wn('The', 23.8) - 0.1, wsb('Rhodes', 3) - 0.1, A, 'warm', (t, k) => {
  setTower(2.0 - 3.5 * k, t, {}); dustAt(t, [0, 0, 2.8 - 3.5 * k], 8, 1.2);
  view([0, 0, -2], [0, 3.4, 0, 18, -26 + 40 * k, 8], [0, 3.6, 0, 14, 14, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, -2], sun: [-8 + 14 * 0.5, 7, 7]});
// 17. "Rhodes is out of ideas." Shrugs and a blank bubble.
S(wsb('Rhodes', 3) - 0.1, wsb('Here\'s'), A, 'warm', (t, k) => {
  rhod.forEach((r, i) => { place(r, A, [-4.2 + i * 0.7, 0, -5.4]); L.act(r, {face: i === 1 ? 'tired' : 'shock', tilt: 8 * Math.sin(t * 3 + i * 2), bob: 0.01 * Math.sin(t * 5 + i)}); });
  QS.forEach((q, i) => { q.position.set(-4.2 + i * 0.7, 0.95, -5.3); q.scale.setScalar(0.7); q.quaternion.copy(camera.quaternion); });
  view([-3.5, 0, -5.4], [0, 0.55, 0, 3.4, 22, 6], [0, 0.55, 0, 2.9, 8, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-3.5, 0.5, -5.4]), whipIn: -1, fade: 0.1});
// 18. "Here's the trick: don't fight it." The architect has an idea.
S(wsb('Here\'s'), wsb('Drown'), A, 'day', (t, k) => {
  place(diognetos, A, [-3.5, 0, -4.6]); L.act(diognetos, {face: t > word('trick') ? 'smirk' : 'tired', reachL: t > word('trick') ? V(A, [-3.2, 1.25, -4.5]) : undefined});
  const u = Math.min(1, Math.max(0, (t - word('trick')) * 4)); BULB.position.set(-3.4, 1.4 + 0.05 * Math.sin(t * 8), -4.5); BULB.scale.setScalar(u * 1.6 + 0.01); BULB.quaternion.copy(camera.quaternion);
  rhod.forEach((r, i) => { place(r, A, [-5.0 + i * 1.5, 0, -5.4]); L.act(r, {face: 'happy', wave: t > word('fight') ? 120 : undefined}); });
  view([-3.5, 0, -4.6], [0, 0.8, 0, 3.6, 16, 4], [0, 0.85, 0, 3.0, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2]]}, focusOn: () => V(A, [-3.5, 0.8, -4.6]), fade: 0.1});
// 19. "Drown the road." Water pours onto the road, a puddle starts.
S(wsb('Drown'), wsb('Vitruvius'), A, 'day', (t, k) => {
  mud(0.18 + 0.3 * k, t); drops(t, [0, 0.0, -3.4], 14, 3.0, 0.7); BUCKET_UP.position.set(0, 3.0, -3.4);
  place(rhod[0], A, [-1.6, 0, -2.0]); L.act(rhod[0], {face: 'happy', wave: 110});
  view([0, 0, -3.4], [0, 1.0, 0, 6.0, 16, 38], [0, 0.4, 0, 5.2, 4, 46], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('road'), 0.1, 0.2]]}, focusOn: () => [0, 0.5, -3.4], whipIn: 1});
// 20. "Vitruvius says they dug through their own wall at night." Night set: diggers, a hole opens.
S(wsb('Vitruvius'), wsb('Water'), N, 'night', (t, k) => {
  const open = ease(at(t, word('dug'), word('night') + 0.2));
  HOLE_N.position.set(N[0] + 1.5, 0.75, N[2] - 0.5); HOLE_N.scale.set(open + 0.01, open + 0.01, 1);
  RUBBLE.forEach((r, i) => { r.position.y = open > 0.3 ? 0.07 + 0.01 * i : HIDE; });
  place(vitr, N, [-2.1, 0, -3.4]); L.act(vitr, {face: 'smirk', reachL: V(N, [-1.7, 1.1, -3.3])});
  DIG.forEach((d, i) => { place(d, N, [0.4 + i * 1.2, 0, -1.9]); const sw = Math.max(0, Math.sin(t * 7 + i * 2)); L.act(d, {face: i === 1 ? 'tired' : 'happy', reach: V(N, [1.4, 0.4 + 0.9 * sw, -0.6]), lean: 10 * sw}); });
  NTORCH.forEach((tt, i) => { tt.position.set(...V(N, [-1.6 + i * 5.8, 0, -1.2])); });
  STARS.forEach((s, i) => { s.position.set(...V(N, [-6 + i * 1.4, 6.2 + 0.6 * Math.sin(i * 3), 3])); s.scale.setScalar(0.6 + 0.5 * Math.sin(t * 3 + i)); s.quaternion.copy(camera.quaternion); });
  view(N, [0.6, 1.0, -1.2, 4.2, 184, 6], [1.0, 1.0, -1.2, 3.4, 170, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('night'), 0.1, 0.2]]}, focusOn: () => V(N, [1.2, 0.9, -1.5]), whipIn: 1});
// 21. "Water, mud and sewage flood the field." Outside: the stream gushes, the mud pit grows.
S(wsb('Water'), wsb('Morning'), A, 'day', (t, k) => {
  stream(t, true); mud(ease(at(t, word('Water'), word('field') + 0.5)), t); drops(t, [3, 0.3, -4.6], 10, 1.2, 0.4);
  view([3, 0, -5.4], [0, 0.6, 0, 4.6, 8 - 30 * k, 14], [-0.6, 0.5, 0.6, 6.2, -26, 22], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('mud', 2), 0.1, 0.2], [word('sewage'), 0.1, 0.2]]}, focusOn: () => [3, 0.5, -5.2], whipIn: -1});
// 22. "Morning." Dawn over the fresh mud, a Rhodian waves from the wall.
S(wsb('Morning'), wn('The', 36.5) - 0.1, A, 'dawn', (t, k) => {
  stream(t, true); mud(1, t); place(rhod[1], A, [-1.6, 3.0, -7.25]); L.act(rhod[1], {face: 'smirk', wave: 100 + 20 * Math.sin(t * 6)});
  view([0, 0, -4], [0, 2.2, 0, 11, 8, 6], [0, 2.4, 0, 9.5, -6, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 2, -5], sun: [-9, 6, -4], fade: 0.1});
// 23. "The tower rolls in."
S(wn('The', 36.5) - 0.1, wsb('One', 2), A, 'day', (t, k) => {
  mud(1, t); setTower(5.0 - 5.0 * k, t, {}); dustAt(t, [0, 0, 5.8 - 5.0 * k], 8, 1.4); stream(t, true);
  view([0, 0, 0], [0, 3.6, 0, 22, -24, 9], [0, 3.4, -1, 17, -10, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, 0], whipIn: 1, fade: 0.1});
// 24. "One hundred fifty tons, on soft ground." The wheels meet the mud.
S(wsb('One', 2), wn('It', 40.6) - 0.12, A, 'day', (t, k) => {
  mud(1, t); const u = at(t, word('soft') - 0.2, word('ground') + 0.3); setTower(-0.1 - 1.4 * k, t, {y: -0.35 * ease(u), rx: 0.03 * u}); stream(t, true);
  view([0, 0, -1.4], [0.8, 1.2, 0, 7.6, -52, 4], [0.4, 1.3, 0, 6.8, -34, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('ground'), 0.1, 0.2]]}, focusOn: () => [0, 1.0, -1.6], fade: 0.1});
// 25. "It sinks."
S(wn('It', 40.6) - 0.12, wsb('Wheels'), A, 'day', (t, k) => {
  mud(1, t); const u = ease(k); setTower(-1.5 - 0.9 * k, t, {y: -0.35 - 1.1 * u, rx: 0.04 + 0.08 * u, spin: 4 * t});
  splat(t, word('sinks'), [0.0, 0.1, -1.8], 1.2); view([0, 0, -2], [0, 1.4, 0, 8.4, -34, 4], [0, 1.6, 0, 7.4, -22, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('sinks'), 0.12, 0.2]]}, focusOn: () => [0, 2, -2], fade: 0.1});
// 26. "Wheels first, then pride." The wheels vanish, the flag droops, a SORRY flag pops up.
S(wsb('Wheels'), wsb('Stuck'), A, 'day', (t, k) => {
  mud(1, t); const u = ease(at(t, word('Wheels'), word('then') + 0.2)); setTower(-2.4, t, {y: -1.15 - 0.55 * u, rx: 0.1 + 0.02 * u, rz: 0.03, spin: 8 * t, flagDrop: -1.3 * ease(at(t, word('pride') - 0.2, word('pride') + 0.3))});
  const v = ease(at(t, word('pride'), word('pride') + 0.25)); SIGN_SORRY.position.set(0.1, 7.3 + 0.2 * v, 0.2); SIGN_SORRY.scale.setScalar(v * 1.9 + 0.01); SIGN_SORRY.quaternion.copy(camera.quaternion);
  sparks(t, [0.1, 7.5, 0.3], word('pride'), 6, 0.8); splat(t, word('first'), [-1.8, 0.2, -2.4], 1.0);
  view([0, 0, -2.4], [0, 1.2, 0, 8.5, -22, 10], [0, 4.4, 0, 15, -12, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: t => [0, 1.8 + 3.8 * ease(at(t, wsb('Wheels'), wsb('Stuck'))), -2.4], fade: 0.1});
// 27. "Stuck." The tilted tower, dead still, bubbles.
S(wsb('Stuck'), wsb('Demetrius', 2), A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3}); place(rhod[2], A, [-2.6, 0, -0.5]); L.act(rhod[2], {face: 'shock'});
  SIGN_OOO.position.set(0.0, 5.4, -3.2); SIGN_OOO.scale.setScalar(1.2); SIGN_OOO.quaternion.copy(camera.quaternion);
  view([0, 0, -2.5], [0, 3.6, 0, 16, -8, 6], [0, 3.6, 0, 12.5, -4, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Stuck'), 0.12, 0.2]]}, focusOn: () => [0, 3.8, -2.5], fade: 0});
// 28. "Demetrius gives up and leaves everything behind." He walks away, the army trails after.
S(wsb('Demetrius', 2), wsb('Rhodes', 4) - 0.05, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  const dx = -1.0 - k * 5.2; place(demetrius, A, [dx, 0, 3.2]); L.act(demetrius, {face: 'tired', walk: t * 8, tilt: 6});
  SOLD.slice(0, 6).forEach((s, i) => { place(s, A, [dx - 1.0 - i * 0.55, 0, 3.0 + (i % 2) * 0.5]); L.act(s, {face: 'tired', walk: t * 8 + i}); });
  view([dx, 0, 3.2], [1.6, 1.1, 0, 6.2, 24, 4], [1.0, 1.1, 0, 5.6, 34, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: t => V(A, [-1.0 - 5.2 * at(t, wsb('Demetrius', 2), wsb('Rhodes', 4) - 0.05), 0.6, 3.2]), whipIn: 1, fade: 0.1});
// 29. "Rhodes sells the gear..." The stall, the vendor, a wheel at -50%.
S(wsb('Rhodes', 4) - 0.05, word('builds') - 0.15, A, 'sale', (t, k) => {
  STALL.position.set(...V(A, [0, 0, 3.0])); STALL.rotation.set(0, 0, 0); place(vendor, A, [0.2, 0, 2.2]); L.act(vendor, {face: 'happy', wave: 100 + 25 * Math.sin(t * 9)});
  place(rhod[0], A, [-1.5, 0, 3.8]); L.act(rhod[0], {face: 'happy', reach: V(A, [-0.5, 0.9, 3.2])});
  view([0, 0, 3.0], [0, 1.0, 0, 4.4, 14, 8], [0.4, 1.0, 0, 3.7, -8, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('gear'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1, 3.0]), whipIn: 1});
// 29b. "...and builds a giant statue." The Colossus rises behind the wall.
S(word('builds') - 0.15, wn('Forty', 49.1) - 0.12, A, 'sale', (t, k) => {
  const rise = ease(at(t, word('builds') - 0.1, word('builds') + 0.5)); COLO.position.set(...V(A, [8, -8.5 + 8.5 * rise, -11]));
  view([8, 0, -9], [0, 3.8 + 1.5 * rise, 0, 20, -22, 6], [0, 4.2 + 1.5 * rise, 0, 17, -10, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [8, 4, -11], whipIn: -1});
// 30. "Forty meters of tower, beaten by a puddle." Crane out from the stuck tower.
S(wn('Forty', 49.1) - 0.12, wsb('Engineers'), A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  view([0, 0, -2.5], [0, 3.4, 0, 8.5, -6, 4], [0, 3.4, 0, 22, -26, 18], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 3.6, -2.5], whipIn: -1, fade: 0.1});
// 31. "Engineers. Masters of overkill." Demetrius facepalms, the stuck tower behind him.
S(wsb('Engineers'), wn('And', 54.1) - 0.05, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  place(demetrius, A, [-0.3, 0, 3.0]); L.act(demetrius, {face: t > word('Masters') ? 'tired' : 'shock', reach: V(A, [-0.3, 1.35, 3.1]), tilt: -4});
  view([0, 0, 0], [-0.2, 0.9, 2.6, 3.4, 6, 2], [-0.2, 1.0, 2.6, 2.7, -4, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('overkill'), 0.1, 0.2]]}, focusOn: () => V(A, [-0.3, 0.8, 3.0]), whipIn: 1, fade: 0.1});
// 32. "And the hero of Rhodes? Well." The mud, wearing a medal. Loop.
S(wn('And', 54.1) - 0.05, SEC, A, 'day', (t, k) => {
  HERO.position.set(...V(A, [0, 0, 0])); sparks(t, [0.5, 1.7, 0.2], word('hero'), 6, 0.7); sparks(t, [-0.4, 1.0, 0.2], word('Well'), 6, 0.7);
  for (const [i, r] of rhod.entries()) { place(r, A, [-1.2 + i * 1.2, 0, -1.4]); L.act(r, {face: 'happy', wave: 120 + 20 * Math.sin(t * 8 + i)}); }
  view([0, 0, 0], [0, 0.9, 0, 5.4, 14, 8], [0, 1.0, 0, 4.4, -6, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Well'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 0.6, 0]), whipIn: 1, fade: 0});
// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.4, lines: [['150 TONS.', '#ffffff'], ['ONE PUDDLE.', '#e6b543']]};
const STAMPS = [{t: word('thousand') - 0.05, to: word('thousand') + 0.95, text: '3,400 MEN', words: ['Three', 'thousand']},
  {t: word('tons'), to: word('tons') + 0.9, text: '150 TONS', words: ['tons.']},
  {t: word('Taker'), to: word('Taker') + 0.9, text: 'CITY TAKER', words: ['Taker."']},
  {t: word('trick'), to: word('trick') + 0.8, text: 'DROWN IT', words: ['Drown']},
  {t: word('ground'), to: word('ground') + 0.8, text: 'SOFT', words: ['ground.']},
  {t: word('Stuck'), to: word('Stuck') + 0.7, text: 'STUCK', words: ['Stuck.']},
  {t: word('overkill') - 0.1, to: word('overkill') + 0.9, text: 'OVERKILL', words: ['overkill.']}];
const LABELS = [
  {from: 3.2, to: word('brings') + 0.4, text: '305 BC', sub: 'RHODES', at: () => V(A, [-0.25, 1.2, 3.2])},
  {from: word('Forty'), to: word('One') - 0.05, text: '40 M', sub: 'TALL', at: () => V(A, [-2.4, 10.4, 0.6])},
  {from: word('Catapults') + 0.3, to: word('Three', 2) - 0.1, text: '7 FLOORS', sub: 'CATAPULTS', at: () => V(A, [0, 7.6, -2.2])},
  {from: word('Vitruvius'), to: word('Vitruvius') + 1.6, text: 'VITRUVIUS', sub: 'SAYS', at: () => V(N, [-2.1, 1.0, -3.4])},
  {from: word('Water'), to: word('mud', 2), text: 'WATER', sub: 'FROM THE CITY', at: () => V(A, [3.0, 1.2, -5.0])},
  {from: word('mud', 2), to: word('sewage') - 0.1, text: 'MUD', sub: 'SOFT GROUND', at: () => V(A, [1.0, 0.2, -3.6])},
  {from: word('sewage'), to: word('field') + 0.4, text: 'SEWAGE', sub: 'YES, REALLY', at: () => V(A, [-1.4, 0.2, -3.2])},
  {from: word('statue') - 0.6, to: wn('Forty', 49.1) - 0.05, text: 'COLOSSUS', sub: 'OF RHODES', at: () => V(A, [8, 8.6, -11])},
  {from: word('hero') - 0.2, to: SEC, text: 'HERO', sub: 'MUD', at: () => V(A, [0.5, 1.3, 0.2])},
];
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.6) skip.add(i); }); });
const groups = []; { let g = []; WORDS.forEach((w, i) => { if (skip.has(i)) { if (g.length) groups.push(g); g = []; return; } g.push(i); const end = /[.,?!:]$/.test(w.w); const gap = WORDS[i + 1] ? WORDS[i + 1].s - w.e : 9; if (end || g.length >= 3 || gap > 0.3 || g.map(j => WORDS[j].w).join(' ').length >= 15) { groups.push(g); g = []; } }); if (g.length) groups.push(g); }
const clean = s => s.replace(/[.,:]$/, '').replace(/\.\.\.$/, '...').toUpperCase();
function karaoke(g, t) {
  const gi = groups.findIndex((gr, j) => t >= WORDS[gr[0]].s - 0.05 && t < (groups[j + 1] ? Math.min(WORDS[groups[j + 1][0]].s - 0.05, WORDS[gr[gr.length - 1]].e + 0.6) : WORDS[gr[gr.length - 1]].e + 0.6));
  if (gi < 0) return; const gr = groups[gi];
  const size = Math.round(W * 0.092); g.font = FONT(size); g.textBaseline = 'top'; g.lineJoin = 'round';
  const parts = gr.map(i => clean(WORDS[i].w)); const space = size * 0.3;
  const widths = parts.map(p => g.measureText(p).width); let total = widths.reduce((a, b) => a + b, 0) + space * (parts.length - 1);
  let lines = [[0, parts.length]]; const maxW = W * 0.9;
  if (total > maxW && parts.length > 1) lines = [[0, Math.ceil(parts.length / 2)], [Math.ceil(parts.length / 2), parts.length]];
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((x, y) => x + y, 0) + space * (b - a - 1); let x = (W - lw) / 2; const y = H * 0.6 + li * size * 1.12;
    const sc = Math.min(1, maxW / lw); g.save(); if (sc < 1) { g.translate(W / 2, y); g.scale(sc, sc); g.translate(-W / 2, -y); }
    for (let j = a; j < b; j++) { const w = WORDS[gr[j]], active = t >= w.s - 0.03 && t < w.e + 0.08;
      g.lineWidth = W * 0.036; g.strokeStyle = '#000'; g.strokeText(parts[j], x, y); g.fillStyle = active ? '#e6b543' : '#ffffff'; g.fillText(parts[j], x, y); x += widths[j] + space; }
    g.restore();
  });
}
function hook(g, t) {
  if (t >= HOOK.to) return; const size = Math.round(W * 0.115), pop = Math.min(1, t / 0.12);
  g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  g.translate(W / 2, H * 0.58); g.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop);
  const mw = Math.max(...HOOK.lines.map(([s]) => g.measureText(s).width)); if (mw > W * 0.9) g.scale(W * 0.9 / mw, W * 0.9 / mw);
  HOOK.lines.forEach(([s, c], i) => { g.lineWidth = W * 0.044; g.strokeStyle = '#000'; g.strokeText(s, 0, i * size * 1.05); g.fillStyle = c; g.fillText(s, 0, i * size * 1.05); });
  g.restore();
}
function stamp(g, t) {
  const s = STAMPS.find(s => t >= s.t && t < s.to); if (!s) return; const u = Math.min(1, (t - s.t) / 0.12), sc = 1.6 - 0.6 * (1 - Math.pow(1 - u, 3));
  g.save(); g.translate(W / 2, H * 0.36); g.rotate(-0.1); g.scale(sc, sc); g.font = PIX(Math.round(W * 0.1)); g.textAlign = 'center'; g.textBaseline = 'middle';
  const q = W / 1080, w = g.measureText(s.text).width + 70 * q, h = W * 0.15;
  g.fillStyle = '#cf3b2c'; g.fillRect(-w / 2, -h / 2, w, h); g.lineWidth = 10 * q; g.strokeStyle = '#ffffff'; g.strokeRect(-w / 2 + 12 * q, -h / 2 + 12 * q, w - 24 * q, h - 24 * q);
  g.fillStyle = '#ffffff'; g.fillText(s.text, 0, 6 * q); g.restore();
}
function label(g, t) {
  for (const l of LABELS) { if (t < l.from || t >= l.to) continue; const p = new THREE.Vector3(...l.at()).project(camera); if (p.z > 1) continue;
    const x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H, u = Math.min(1, (t - l.from) / 0.15);
    const big = Math.round(W * 0.056), small = Math.round(W * 0.04), q = W / 1080; g.save(); g.globalAlpha = u;
    const isNum = /\d/.test(l.text); g.font = isNum ? FONT(big) : PIX(big); const tw = Math.max(g.measureText(l.text).width, (g.font = PIX(small), g.measureText(l.sub).width)) + 40 * q;
    let bx = Math.min(W * 0.95 - tw, Math.max(W * 0.05, x - tw / 2)), by = Math.max(H * 0.12, y - 260 * q);
    g.strokeStyle = '#ffffff'; g.lineWidth = 5 * q; g.beginPath(); g.moveTo(x, y); g.lineTo(bx + tw / 2, by + (l.sub ? 130 : 80) * q); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 9 * q, 0, 7); g.fill();
    const bh = (l.sub ? 130 : 80) * q; g.fillStyle = '#cf3b2c'; g.fillRect(bx, by, tw, bh); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'top';
    g.font = isNum ? FONT(big) : PIX(big); g.fillText(l.text, bx + tw / 2, by + 12 * q); if (l.sub) { g.font = PIX(small); g.fillText(l.sub, bx + tw / 2, by + 80 * q); }
    g.restore(); }
}
const blurC = document.createElement('canvas'); blurC.width = W; blurC.height = H; const bg2 = blurC.getContext('2d');
function whipBlur(g, t) {
  let v = 0; for (const s of shots) { if (s.whipIn && t >= s.from && t < s.from + WH) v = Math.max(v, Math.pow(1 - at(t, s.from, s.from + WH), 2)); if (s.whipOut && t >= s.to - WH && t < s.to) v = Math.max(v, Math.pow(at(t, s.to - WH, s.to), 2)); }
  if (v < 0.02) return; bg2.clearRect(0, 0, W, H); bg2.drawImage(g.canvas, 0, 0); const n = 8, d = v * 140 * W / 1080;
  g.globalAlpha = 1 / n; for (let i = 0; i < n; i++) g.drawImage(blurC, (i / (n - 1) - 0.5) * d, 0); g.globalAlpha = 1;
}
function overlay(t, g) { if (globalThis.NO_OVERLAY) return; whipBlur(g, t); label(g, t); stamp(g, t); hook(g, t); karaoke(g, t); }

// collision check (make_chk.mjs calls window.chkAll()); the 3D cat is checked as a box too
function _chk(t) {
  const out = [], meshes = [], catMeshes = new Set(); scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || catMeshes.has(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry', 'TorusGeometry', 'ConeGeometry'].includes(gt)) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 30) return; meshes.push([m, bb]); });
  const cam3 = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam3)) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of [...ALL]) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.6, w = h * 0.12, d = h * 0.05;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 11) continue;
      out.push(NAMES.get(p) + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  return [...new Set(out)];
}
window.chkAll = () => { const res = []; for (let t = 0.1; t < SEC; t += 0.25) { const i = shots.findIndex(s => t < s.to); const s = shots[i < 0 ? shots.length - 1 : i]; world(t); s.camera(t, at(t, s.from, s.to)); const c = _chk(t); if (c.length) res.push(t.toFixed(2) + ' ' + c.join(' | ')); } return res; };
function world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
window.QA_IGNORE = [...SPLAT, ...BUB, TFL, MUD, ...TW.userData.wheels, ...TW.userData.arms, ...TW.userData.flaps, TW.userData.flag, ...ARROWS, HOLE_N, HOLE_A, ...RUBBLE, COLO, LADDER];   // mud spray, bubbles, torch flame and the mud pit are effects/ground
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
