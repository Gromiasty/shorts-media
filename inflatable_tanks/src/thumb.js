// How It Works #24: This Tank Weighed 93 Pounds (the Ghost Army's inflatable tanks), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
const L = makeLook(Object.assign({bg: '#bcdcee', fog: '#d6e6ea', fogDensity: 0.010, exposure: 0.95, focus: 2.5, blur: 5.0, bloom: [0.22, 0.45, 0.95], seed: 24},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 49.81;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#7c8a6a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60}); sun.shadow.bias = -0.0008;
const ENV = {
  day:   {bg: '#a9d4ee', fog: '#cfe2ea', sky: '#fff6df', gnd: '#7c9a6a', hi: 1.0, sun: '#ffe6b8', si: 1.55, fd: 0.010},
  hero:  {bg: '#f0a868', fog: '#e8b07a', sky: '#ffd2a0', gnd: '#6a4a3a', hi: 0.85, sun: '#ff9a50', si: 1.9, fd: 0.016},
  dusk:  {bg: '#f2c48e', fog: '#f0cfa4', sky: '#ffe2c0', gnd: '#7a6a7a', hi: 0.95, sun: '#ffb070', si: 1.4, fd: 0.010},
  night: {bg: '#2a3658', fog: '#34406a', sky: '#b0c0f4', gnd: '#5a5670', hi: 1.3, sun: '#b8c8ff', si: 1.4, fd: 0.016},
  tent:  {bg: '#3a3428', fog: '#3a3428', sky: '#ffdca0', gnd: '#5a4a3a', hi: 0.9, sun: '#ffd08a', si: 1.2, fd: 0.012},
  bar:   {bg: '#5a3a2a', fog: '#5a3a2a', sky: '#ffe0b0', gnd: '#6a4a34', hi: 1.0, sun: '#ffcc88', si: 1.1, fd: 0.010},
  map:   {bg: '#2e2a26', fog: '#2e2a26', sky: '#fff2d8', gnd: '#6a5a48', hi: 1.0, sun: '#fff0d0', si: 1.25, fd: 0.006},
  desk:  {bg: '#2a2622', fog: '#2a2622', sky: '#fff0d4', gnd: '#5a4a3a', hi: 0.9, sun: '#ffe2b0', si: 1.3, fd: 0.006},
  far:   {bg: '#a9d4ee', fog: '#cfe2ea', sky: '#fff6df', gnd: '#7c9a6a', hi: 1.0, sun: '#ffe6b8', si: 1.55, fd: 0.003},
};
function env(name, o, sunOff = [6, 10, 8]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); scene.fog.density = e.fd; hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const plane = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-Math.PI / 2, 0, 0], false);
function hills(atp, n = 7, r = 30, colour = '#9fb084') { for (let i = 0; i < n; i++) { const a = -0.7 + i / (n - 1) * 1.8; const h = ball(scene, 6 + rnd() * 5, mat('hill' + colour, {color: colour}), [atp[0] + Math.sin(a) * r, atp[1] - 3, atp[2] - Math.cos(a) * r], 12); h.scale.set(1.6, 0.55, 1); } }

// ---------- textures ----------
const grassTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#8fae5e'; g.fillRect(0, 0, w, h); brush(g, w, h, '#a2bf6c', 90, 50, 0.35); brush(g, w, h, '#7a9a50', 60, 40, 0.3); for (let i = 0; i < 300; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + (rnd() - 0.5) * 6, y - 10 - rnd() * 8, 2, 'rgba(70,100,40,0.5)'); } }, [14, 14]);
const mudTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#4a3e36'; g.fillRect(0, 0, w, h); brush(g, w, h, '#5a4a3e', 70, 60, 0.35); brush(g, w, h, '#3a302a', 40, 40, 0.3); }, [10, 10]);
const camoTex = tex(512, 256, (g, w, h) => { g.fillStyle = '#6f7a45'; g.fillRect(0, 0, w, h); const cs = ['#4f5a32', '#8a8a5a', '#3e4628']; for (let i = 0; i < 26; i++) { g.fillStyle = cs[i % 3]; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.ellipse(x, y, 30 + rnd() * 50, 14 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); } });
const woodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#9a6a42'; g.fillRect(0, 0, w, h); brush(g, w, h, '#b07a4a', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(70,40,20,0.55)'); }, [4, 4]);
const canvasTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#b8a77a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#c8b88a', 60, 60, 0.3); for (let x = 0; x < w; x += 48) line(g, x, 0, x, h, 2, 'rgba(90,70,40,0.25)'); }, [2, 2]);
const barWallTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#e8c890'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f0d6a4', 60, 60, 0.3); g.fillStyle = '#8a3a2a'; g.fillRect(0, h * 0.62, w, h * 0.38); for (let x = 0; x < w; x += 64) line(g, x, h * 0.62, x, h, 3, 'rgba(50,20,10,0.5)'); }, [3, 1]);
const mapTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#d9cf9e'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e6dcae', 80, 60, 0.35);
  g.fillStyle = '#a9bf7e'; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 60 + rnd() * 90, 40 + rnd() * 60, rnd() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#4f8ac0'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(560, 0); g.bezierCurveTo(470, 260, 640, 520, 520, 760); g.quadraticCurveTo(470, 900, 540, 1024); g.stroke();
  g.strokeStyle = '#7fb0dc'; g.lineWidth = 16; g.stroke();
  g.fillStyle = '#2e5a86'; g.font = '700 44px "Silkscreen", monospace'; g.save(); g.translate(600, 400); g.rotate(1.25); g.fillText('RHINE', 0, 0); g.restore();
  g.strokeStyle = 'rgba(90,70,40,0.35)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 128) { line(g, i, 0, i, h, 2, 'rgba(90,70,40,0.25)'); line(g, 0, i, w, i, 2, 'rgba(90,70,40,0.25)'); }
  g.fillStyle = '#6a5a3a'; for (const [x, y] of [[180, 200], [300, 760], [820, 260], [860, 820]]) { g.fillRect(x, y, 34, 34); }
});
const M_GRASS = paint({map: grassTex}), M_MUD = paint({map: mudTex}), M_CAMO = paint({map: camoTex}), M_WOOD = paint({map: woodTex}), M_CANVAS = paint({map: canvasTex}), M_BARW = paint({map: barWallTex}), M_MAP = paint({map: mapTex});

// ---------- the tank (inflatable or real) ----------
// local origin on the ground at the middle, front (gun) toward +x
function makeTank(parent, atp, {fake = true, s = 1, ry = 0} = {}) {
  const T = grp(parent, atp, [0, ry, 0], s);
  const r = fake ? 0.24 : 0.05;
  const body = fake ? mat('tankF', {color: '#77814a', roughness: 0.55}) : mat('tankR', {color: '#545a36', roughness: 0.85});
  const dark = mat('trackD', {color: fake ? '#45482e' : '#2e2e26', roughness: fake ? 0.6 : 0.9}), wheel = mat('wheel', {color: fake ? '#5c6338' : '#3a3c2c'});
  const inner = grp(T, [0, 0, 0]);                 // squashes as one piece
  for (const z of [-0.82, 0.82]) {
    rb(inner, 4.5, 0.82, 0.52, dark, [0, 0.42, z], fake ? 0.26 : 0.08);
    for (let i = 0; i < 5; i++) cyl(inner, 0.27, 0.27, 0.08, wheel, [-1.6 + i * 0.8, 0.36, z * 1.33], [Math.PI / 2, 0, 0], 16);
    if (!fake) for (let i = 0; i < 12; i++) rb(inner, 0.08, 0.06, 0.54, mat('treads', {color: '#22221c'}), [-2.1 + i * 0.38, 0.84, z], 0.01);
  }
  rb(inner, 4.1, 0.62, 1.66, body, [0, 0.98, 0], r);
  const glacis = rb(inner, 3.4, 0.5, 1.9, body, [-0.15, 1.42, 0], r);
  const turret = grp(inner, [-0.25, 1.92, 0]);
  rb(turret, 1.7, 0.62, 1.45, body, [0, 0.1, 0], fake ? 0.28 : 0.1);
  cyl(turret, 0.26, 0.3, 0.14, body, [-0.25, 0.48, 0.25], [0, 0, 0], 16);
  const gun = grp(turret, [0.8, 0.12, 0]);
  cyl(gun, fake ? 0.12 : 0.085, fake ? 0.12 : 0.09, 1.9, body, [0.95, 0, 0], [0, 0, Math.PI / 2], 14);
  if (fake) {
    ball(gun, 0.13, body, [1.92, 0, 0], 12);
    for (const x of [-1.2, 0, 1.2]) cyl(inner, 0.88, 0.88, 0.012, mat('seam', {color: '#5c653a'}), [x, 1.0, 0], [Math.PI / 2, 0, 0], 20).scale.set(0.05, 1, 0.66);
    cyl(inner, 0.07, 0.07, 0.18, mat('valve', {color: '#c9a24a', metalness: 0.3, roughness: 0.4}), [-2.05, 1.05, 0.5], [0, 0, Math.PI / 2], 10);   // the valve at the back
  } else {
    for (let i = 0; i < 8; i++) ball(inner, 0.04, mat('bolt', {color: '#3a3c2c'}), [-1.6 + i * 0.45, 1.3, 0.84], 6);
    rb(inner, 0.5, 0.3, 0.5, mat('tankR', {}), [-1.9, 1.35, 0], 0.04);
  }
  T.userData = {inner, turret, gun, glacis};
  return T;
}
// squash a tank: k = 1 normal, <1 flatter; side dent with d
function squash(T, k, w = 1) { T.userData.inner.scale.set(1 / Math.sqrt(k) * w, k, 1 / Math.sqrt(k)); }

// ---------- people ----------
const OD = {top: '#6c6b42', topShade: '#55532f', apron: null, buttons: true, hat: false, holding: 'none', belt: '#4a3a24', pockets: true, zip: false, tie: null};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.72) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const HELM = {type: 'helmet', color: '#5c6136'};
const s1 = pp('s1', {...OD, seed: 31, hair: '#5a3a24', face: 'happy', cap: HELM});
const s2 = pp('s2', {...OD, seed: 32, hair: '#2a2220', face: 'smirk', cap: HELM}, 1.76);
const s3 = pp('s3', {...OD, seed: 33, hair: '#c8642a', face: 'happy', cap: HELM}, 1.68);
const s4 = pp('s4', {...OD, seed: 34, hair: '#3a2a20', face: 'tired', cap: HELM}, 1.74);
const artist = pp('artist', {...OD, seed: 35, hair: '#2b211c', face: 'happy', glasses: true, tie: '#c23b2f', buttons: false}, 1.72);
const artist2 = pp('artist2', {...OD, seed: 36, hair: '#d8b070', face: 'smirk', tie: '#3b6fb6', buttons: false}, 1.7);
const officer = pp('officer', {...OD, seed: 37, hair: '#8a8a8a', face: 'tired', cap: {type: 'officer', color: '#6c6b42', band: '#4a3a24'}, mustache: '#7a7a7a', medals: 2, tie: '#4a4628'}, 1.78);
const radio = pp('radio', {...OD, seed: 38, hair: '#3a2a20', face: 'smirk', glasses: true, buttons: false, tie: '#4a4628'}, 1.72);
const barman = pp('barman', {seed: 39, hair: '#2a2220', top: '#f4f1ea', topShade: '#d8d2c8', apron: '#2a2a2e', apronShade: '#1a1a1e', buttons: false, hat: false, face: 'shock', holding: 'none', mustache: '#2a2220', tie: '#8a2a2a'}, 1.7);
const gossip = pp('gossip', {...OD, seed: 40, hair: '#c8642a', face: 'smirk', cap: {type: 'sailor', top: '#6c6b42', band: '#4a3a24'}}, 1.72);
const spy = pp('spy', {seed: 41, hair: '#1f1a22', top: '#9a8660', topShade: '#7a6848', apron: null, buttons: true, hat: false, face: 'smirk', holding: 'none', glasses: true, cap: {type: 'bowler', color: '#2a2a2e'}}, 1.74);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); };

// ---------- A: the field (day) ----------
const A = [0, 0, 0];
plane(A, 120, 120, M_GRASS, 0);
hills(V(A, [0, 0, -18]), 8, 40, '#9fb084'); hills(V(A, [0, 0, 26]), 6, 44, '#a9b98a');
const HERO = makeTank(scene, V(A, [0, 0, 0]));
const ROW = [[-7, -7, 0.1], [6.5, -8, -0.1], [-13, -16, 0.15], [12, -17, -0.05], [0, -15, 0], [-20, -9, 0.2], [19, -9, -0.2], [-6, -25, 0], [8, -26, 0.1]].map(([x, z, r]) => makeTank(scene, V(A, [x, 0, z]), {ry: r}));
const POPS = [[-2.2, -2, 0.15], [2.4, -4.5, -0.1], [-1.5, -9, 0.1], [3.0, -12, -0.15]].map(([x, z, r]) => makeTank(scene, V(A, [x, -30, z]), {ry: r}));
for (const [x, z, s] of [[-16, -4, 1.2], [-18, 2, 1.0], [17, -2, 1.3], [15, 4, 1.0], [-24, -20, 1.4], [24, -22, 1.5], [-3, -32, 1.4], [4, -34, 1.2]]) P.tree(scene, V(A, [x, 0, z]), s);
for (let i = 0; i < 14; i++) rb(scene, 2.4, 0.9 + rnd() * 0.4, 0.9, mat('hedge', {color: '#5a8a48'}), V(A, [-30 + i * 4.6, 0.45, -38]), 0.4);
// tents
for (const [x, z] of [[-11, 3], [-14, -1], [10, -5]]) { const g = grp(scene, V(A, [x, 0, z]), [0, Math.PI / 4 + rnd() * 0.3, 0]); cyl(g, 0.0, 1.6, 1.8, M_CANVAS, [0, 0.9, 0], [0, 0, 0], 4); cyl(g, 0.03, 0.03, 0.3, mat('pole', {color: '#5a4a3a'}), [0, 1.9, 0], [0, 0, 0], 6); }
for (const [x, z, s] of [[4.6, -2.2, 0.8], [5.3, -2.8, 0.7], [-5.4, -2.6, 0.8]]) P.crate(scene, V(A, [x, 0, z]), s, rnd());
P.barrel(scene, V(A, [-5.2, 0, -1.6]), 0.8); P.barrel(scene, V(A, [-5.8, 0, -2.2]), 0.8);
const CLOUDS = [[-12, 14, -40, 3], [10, 16, -46, 3.5], [26, 12, -30, 2.5], [-28, 15, -28, 3]].map(([x, y, z, s]) => P.cloud(scene, V(A, [x, y, z]), s));
// the hand pump with its hose (shot 3)
const PUMP = grp(scene, V(A, [-3.3, -30, 1.2]));
cyl(PUMP, 0.09, 0.09, 0.7, mat('pumpB', {color: '#b8302a'}), [0, 0.35, 0], [0, 0, 0], 12); rb(PUMP, 0.5, 0.04, 0.2, mat('pumpF', {color: '#3a3a3a'}), [0, 0.02, 0], 0.01);
const PUMPROD = grp(PUMP, [0, 0.7, 0]); cyl(PUMPROD, 0.02, 0.02, 0.4, mat('chrome', {color: '#c8ccd0', metalness: 0.6, roughness: 0.3}), [0, 0.2, 0], [0, 0, 0], 8); rb(PUMPROD, 0.42, 0.05, 0.05, mat('pumpF', {}), [0, 0.42, 0], 0.02);
const HOSE = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.1, 0.1, 0), new THREE.Vector3(0.6, 0.05, -0.3), new THREE.Vector3(1.1, 0.6, -0.6), new THREE.Vector3(1.25, 1.05, -0.7)]), 24, 0.03, 8), mat('hose', {color: '#2a2a2a'})); PUMP.add(HOSE);
// paint bucket, brush stripe, easel (shots 4 and 6)
const BUCKET = P.bucket(scene, V(A, [1.4, -30, 1.6]), 1.0, '#4f5a32');
const STRIPE = panel(scene, camoTex, 1.6, 0.5, V(A, [0.3, -30, 0.845]), [0, 0, 0]);
const EASEL = grp(scene, V(A, [-2.0, -30, 3.0]), [0, 0.35, 0]);
for (const [x, rz] of [[-0.35, -0.12], [0.35, 0.12]]) cyl(EASEL, 0.03, 0.03, 1.7, mat('easelW', {color: '#8a5a3a'}), [x, 0.85, 0], [0, 0, rz], 6);
cyl(EASEL, 0.03, 0.03, 1.7, mat('easelW', {}), [0, 0.8, -0.35], [0.25, 0, 0], 6);
const PAINTING = panel(EASEL, tex(512, 384, (g, w, h) => { g.fillStyle = '#f6efe0'; g.fillRect(0, 0, w, h); g.fillStyle = '#a9d4ee'; g.fillRect(0, 0, w, h * 0.55); g.fillStyle = '#8fae5e'; g.fillRect(0, h * 0.55, w, h * 0.45);
  g.fillStyle = '#77814a'; g.strokeStyle = '#2a2320'; g.lineWidth = 6; const R = (x, y, ww, hh) => { g.beginPath(); g.roundRect(x, y, ww, hh, 18); g.fill(); g.stroke(); };
  R(120, 250, 290, 70); R(150, 200, 220, 60); R(200, 160, 120, 50); g.beginPath(); g.moveTo(320, 185); g.lineTo(460, 175); g.stroke(); g.lineWidth = 12; g.stroke(); line(g, 10, 10, w - 10, 10, 8); line(g, w - 10, 10, w - 10, h - 10, 8); line(g, w - 10, h - 10, 10, h - 10, 8); line(g, 10, h - 10, 10, 10, 8); }), 1.1, 0.8, [0, 1.3, 0.05], [-0.1, 0, 0]);
// "?" and icons
const QMARK = panel(scene, sign([['?', '#c23b2f', 200]], {w: 256, h: 256, bg: '#ffffff', size: 200}), 0.7, 0.7, V(A, [0, -40, 0]), [0, 0, 0], true);
const iconTex = kind => tex(256, 256, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#2a2320'; g.lineWidth = 10; g.stroke();
  g.strokeStyle = '#2a2320'; g.fillStyle = '#2a2320'; g.lineWidth = 12; g.lineCap = 'round';
  if (kind === 'eye') { g.beginPath(); g.ellipse(128, 128, 78, 44, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 22, 0, 7); g.fill(); }
  if (kind === 'ear') { g.beginPath(); g.arc(128, 110, 50, Math.PI * 0.9, Math.PI * 2.35); g.quadraticCurveTo(150, 200, 110, 200); g.stroke(); g.beginPath(); g.arc(128, 112, 20, Math.PI, Math.PI * 2.2); g.stroke(); }
  if (kind === 'radio') { g.fillRect(84, 120, 88, 70); g.beginPath(); g.moveTo(100, 120); g.lineTo(80, 60); g.stroke(); for (const r of [24, 44]) { g.beginPath(); g.arc(80, 60, r, -1.2, -0.1); g.stroke(); } }
  if (kind === 'chat') { g.beginPath(); g.ellipse(128, 115, 76, 52, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(96, 160); g.lineTo(80, 200); g.lineTo(130, 166); g.stroke(); for (const x of [100, 128, 156]) { g.beginPath(); g.arc(x, 115, 8, 0, 7); g.fill(); } }
});
const ICONS = ['eye', 'ear', 'radio', 'chat'].map(k => panel(scene, iconTex(k), 0.9, 0.9, V(A, [0, -40, 0]), [0, 0, 0], true));
const SHADOW = mesh(scene, new THREE.CircleGeometry(3.2, 24), new THREE.MeshBasicMaterial({color: '#000000', transparent: true, opacity: 0.22, depthWrite: false}), V(A, [0, -40, 0]), [-Math.PI / 2, 0, 0], false);
SHADOW.scale.set(1.6, 0.6, 1);
const RECON = P.plane(scene, V(A, [0, -40, 0]), 2.2, '#8a8f7a');
RECON.traverse(m => { if (m.isMesh && m.geometry.type === 'CircleGeometry') m.visible = false; });   // no insignia
const DUST = L.dust(120, V(A, [-6, 0.1, -3]), V(A, [6, 2.2, 3]), '#ffe0b0', 0.05, 0.55);
MOVERS.push(() => {
  PUMP.position.y = -30; BUCKET.position.y = -30; STRIPE.position.y = -30; EASEL.position.y = -30; QMARK.position.y = -40; ICONS.forEach(i => { i.position.y = -40; }); SHADOW.position.y = -40; RECON.position.y = -40;
  POPS.forEach(p => { p.position.y = -30; }); ROW.forEach(p => { p.position.y = 0; squash(p, 1); }); HERO.position.set(...A); HERO.rotation.set(0, 0, 0); squash(HERO, 1); HERO.userData.gun.rotation.z = 0; HERO.userData.turret.rotation.y = 0;
});

// ---------- N: the field at night (bulldozer, sound truck) ----------
const N = [300, 0, 0];
plane(N, 80, 80, M_MUD, 0);
hills(V(N, [0, 0, -16]), 7, 36, '#2e3446');
const MOON = ball(scene, 1.6, glow('#fff4d0', 1.4), V(N, [-9, 13, -34]), 20);
for (let i = 0; i < 40; i++) ball(scene, 0.06 + rnd() * 0.05, glow('#ffffff', 1.2), V(N, [-30 + rnd() * 60, 10 + rnd() * 14, -40 - rnd() * 6]), 6);
for (const [x, z] of [[-8, -6], [8, -8], [-14, -12], [12, -2]]) P.pine(scene, V(N, [x, 0, z]), 1.4);
// bulldozer (nose toward +x)
const DOZER = grp(scene, V(N, [0, 0, 0]));
const dzC = mat('dozer', {color: '#6c6b42'}), dzD = mat('dozerD', {color: '#2e2e26'});
for (const z of [-0.75, 0.75]) rb(DOZER, 2.6, 0.7, 0.45, dzD, [0, 0.35, z], 0.08);
rb(DOZER, 2.0, 0.8, 1.2, dzC, [-0.1, 1.05, 0], 0.06); rb(DOZER, 0.9, 0.9, 1.0, dzC, [-0.6, 1.9, 0], 0.04);
cyl(DOZER, 0.06, 0.06, 0.6, dzD, [0.5, 1.7, 0.2], [0, 0, 0], 8);
rb(DOZER, 0.18, 0.9, 2.3, dzC, [1.75, 0.5, 0], 0.04);
for (const z of [-0.65, 0.65]) cyl(DOZER, 0.05, 0.05, 1.2, dzD, [1.15, 0.7, z], [0, 0, Math.PI / 2.4], 8);
const HEAD = ball(DOZER, 0.12, glow('#fff2b0', 2.0), [0.95, 1.55, 0.4], 10);
const TRACKS = Array.from({length: 46}, (_, i) => mesh(scene, new THREE.PlaneGeometry(0.22, 0.42), new THREE.MeshBasicMaterial({color: '#211a16', transparent: true, opacity: 0.85, depthWrite: false}), V(N, [0, -40, 0]), [-Math.PI / 2, 0, 0], false));
// halftrack with speakers (nose toward +x)
const HT = grp(scene, V(N, [0, 0, -40]));
const htC = mat('ht', {color: '#5c6136'});
rb(HT, 1.3, 1.0, 1.7, htC, [1.2, 1.0, 0], 0.08); rb(HT, 0.8, 0.6, 1.5, htC, [2.1, 0.8, 0], 0.08);
ball(HT, 0.1, glow('#fff2b0', 1.6), [2.5, 0.95, 0.5], 8); ball(HT, 0.1, glow('#fff2b0', 1.6), [2.5, 0.95, -0.5], 8);
cyl(HT, 0.35, 0.35, 0.25, dzD, [2.0, 0.35, 0.85], [Math.PI / 2, 0, 0], 16); cyl(HT, 0.35, 0.35, 0.25, dzD, [2.0, 0.35, -0.85], [Math.PI / 2, 0, 0], 16);
for (const z of [-0.8, 0.8]) rb(HT, 2.0, 0.55, 0.4, dzD, [-0.4, 0.3, z], 0.1);
rb(HT, 2.2, 0.5, 1.8, htC, [-0.4, 0.8, 0], 0.05);
const SPK = [];
for (const [x, z] of [[-0.1, 0.45], [-0.1, -0.45], [-0.9, 0]]) { const s = grp(HT, [x, 1.45, z], [0, 0, 0]); cyl(s, 0.55, 0.22, 0.7, mat('spk', {color: '#3a3c30'}), [0, 0, 0], [0, 0, Math.PI / 2], 18); cyl(s, 0.5, 0.5, 0.02, mat('spkIn', {color: '#1a1a16'}), [0.36, 0, 0], [0, 0, Math.PI / 2], 18); s.rotation.y = x < -0.5 ? Math.PI : 0.4 * Math.sign(z) * -1; SPK.push(s); }
const RINGS = Array.from({length: 8}, () => mesh(scene, new THREE.TorusGeometry(0.5, 0.03, 6, 32), new THREE.MeshBasicMaterial({color: '#bfe0ff', transparent: true, opacity: 0.8, toneMapped: false}), V(N, [0, -40, 0]), [0, Math.PI / 2, 0], false));
const SND = [['VROOOM', '#e8b830'], ['CLANG!', '#cf3b2c'], ['RUMBLE', '#6cc0e8']].map(([t, c]) => panel(scene, sign([[t, c, 84]], {w: 384, h: 128, bg: '#1f2840', size: 84, border: false}), 1.6, 0.53, V(N, [0, -40, 0]), [0, 0, 0], true));
MOVERS.push(() => { TRACKS.forEach(t => { t.position.y = -40; }); RINGS.forEach(r => { r.position.y = -40; }); SND.forEach(s => { s.position.y = -40; }); });

// ---------- R: the radio tent ----------
const R = [600, 0, 0];
plane(R, 14, 14, M_WOOD, 0);
mesh(scene, new THREE.PlaneGeometry(10, 4), M_CANVAS, V(R, [0, 2, -2.6]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(8, 4), M_CANVAS, V(R, [-3.2, 2, 0.5]), [0, Math.PI / 2.6, 0], false);
mesh(scene, new THREE.PlaneGeometry(8, 4), M_CANVAS, V(R, [3.2, 2, 0.5]), [0, -Math.PI / 2.6, 0], false);
const DESK = P.table(scene, V(R, [0, 0, -1.0]), 1.8, 0.8, 0.78, '#6a4a2a');
const RADIO = grp(scene, V(R, [-0.35, 0.78, -1.15]));
rb(RADIO, 0.9, 0.55, 0.45, mat('radioB', {color: '#4f5534'}), [0, 0.28, 0], 0.03);
for (let i = 0; i < 3; i++) { cyl(RADIO, 0.06, 0.06, 0.04, mat('knob', {color: '#1a1a16'}), [-0.28 + i * 0.22, 0.16, 0.24], [Math.PI / 2, 0, 0], 12); }
const DIAL = panel(RADIO, tex(256, 128, (g, w, h) => { g.fillStyle = '#ffe9a0'; g.fillRect(0, 0, w, h); for (let x = 20; x < w; x += 24) line(g, x, 20, x, 50 + (x % 48 ? 0 : 20), 4, '#5a4a2a'); line(g, 140, 10, 110, 118, 6, '#c23b2f'); }), 0.5, 0.22, [0, 0.4, 0.231], [0, 0, 0], true);
cyl(RADIO, 0.012, 0.012, 1.2, mat('ant', {color: '#2a2a2a'}), [0.35, 1.1, -0.1], [0, 0, 0.1], 6);
const KEYG = grp(scene, V(R, [0.45, 0.78, -0.85]));
rb(KEYG, 0.3, 0.04, 0.16, mat('keyBase', {color: '#3a2a1a'}), [0, 0.02, 0], 0.01);
const KEYARM = grp(KEYG, [-0.1, 0.07, 0]); rb(KEYARM, 0.28, 0.025, 0.04, mat('brass', {color: '#c9a24a', metalness: 0.4, roughness: 0.4}), [0.12, 0, 0], 0.01); ball(KEYARM, 0.035, mat('keyKnob', {color: '#1a1a16'}), [0.26, 0.03, 0], 10);
P.lamp(scene, V(R, [0.8, 0.78, -1.25]), '#2f6b4a'); P.papers(scene, V(R, [0.05, 0.79, -0.85]), 4); P.teacup(scene, V(R, [-0.75, 0.79, -0.75]), 1.2);
const MAPPIN = panel(scene, mapTex, 1.5, 1.1, V(R, [1.4, 1.8, -2.55]), [0, 0, 0.03]);
const BULB = ball(scene, 0.09, glow('#ffd890', 2.0), V(R, [0, 2.6, -0.7]), 10);
const MORSE = Array.from({length: 12}, (_, i) => mesh(scene, new THREE.PlaneGeometry(i % 3 === 1 ? 0.28 : 0.09, 0.09), new THREE.MeshBasicMaterial({color: '#ffe066', toneMapped: false, transparent: true}), V(R, [0, -40, 0]), [0, 0, 0], false));
const PHOTO = panel(scene, tex(256, 320, (g, w, h) => { g.fillStyle = '#f4efe0'; g.fillRect(0, 0, w, h); g.fillStyle = '#9a9a8a'; g.fillRect(20, 20, w - 40, h - 90); g.fillStyle = '#5a5a4a'; g.beginPath(); g.arc(w / 2, 120, 50, 0, 7); g.fill(); g.fillRect(w / 2 - 70, 170, 140, 70); g.fillStyle = '#2a2320'; g.font = '700 30px "Silkscreen", monospace'; g.textAlign = 'center'; g.fillText('REAL GUY', w / 2, h - 32); }), 0.42, 0.52, V(R, [-1.4, 1.75, -2.55]), [0, 0, -0.06]);
MOVERS.push(() => { MORSE.forEach(m => { m.position.y = -40; }); });

// ---------- B: the bar ----------
const B = [900, 0, 0];
plane(B, 14, 14, mat('tiles', {color: '#b8a07a'}), 0);
mesh(scene, new THREE.PlaneGeometry(12, 4.5), M_BARW, V(B, [0, 2.25, -3]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(9, 4.5), M_BARW, V(B, [-4.5, 2.25, 0.5]), [0, Math.PI / 2, 0], false);
const COUNTER = rb(scene, 3.4, 0.75, 0.7, mat('counter', {color: '#6a3a22'}), V(B, [0.6, 0.375, -1.4]), 0.04);
rb(scene, 3.6, 0.07, 0.85, mat('counterTop', {color: '#c9a070'}), V(B, [0.6, 0.78, -1.4]), 0.02);
const SHELF = rb(scene, 3.0, 0.06, 0.3, mat('shelfB', {color: '#8a5a3a'}), V(B, [0.6, 1.9, -2.85]), 0.01);
for (let i = 0; i < 9; i++) { const c = ['#3a7a4a', '#8a2a2a', '#c9a24a', '#5a3a8a'][i % 4]; cyl(scene, 0.06, 0.07, 0.32, mat('bottle' + c, {color: c, roughness: 0.3}), V(B, [-0.7 + i * 0.32, 2.09, -2.85]), [0, 0, 0], 10); }
for (let i = 0; i < 4; i++) cyl(scene, 0.035, 0.03, 0.14, mat('glass', {color: '#e8eef0', roughness: 0.2}), V(B, [0.5 + i * 0.25, 0.88, -1.25]), [0, 0, 0], 10);
const CAFE = panel(scene, sign([['CAFÉ', '#2a2320', 120]], {w: 512, h: 192, bg: '#f3e2b0', size: 120}), 1.4, 0.52, V(B, [0.6, 3.0, -2.97]));
const STOOLS = [0.9, 1.9].map(x => { const g = grp(scene, V(B, [x, 0, -0.75])); cyl(g, 0.22, 0.22, 0.08, mat('stoolTop', {color: '#8a2a2a'}), [0, 0.5, 0], [0, 0, 0], 14); cyl(g, 0.04, 0.04, 0.5, mat('stoolLeg', {color: '#3a3a3a'}), [0, 0.25, 0], [0, 0, 0], 8); return g; });
const CTABLE = grp(scene, V(B, [-2.0, 0, 1.1])); cyl(CTABLE, 0.45, 0.45, 0.05, mat('ctab', {color: '#c9a070'}), [0, 0.6, 0], [0, 0, 0], 16); cyl(CTABLE, 0.05, 0.05, 0.6, mat('stoolLeg', {}), [0, 0.3, 0], [0, 0, 0], 8);
const PAPER = panel(scene, tex(384, 512, (g, w, h) => { g.fillStyle = '#efe8d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2320'; g.font = '700 54px "Archivo Black"'; g.fillText('LE JOURNAL', 18, 70); for (let y = 110; y < h - 20; y += 26) g.fillRect(18 + (y % 52 ? 0 : 160), y, y % 52 ? 140 : 190, 10); g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(120, 190, 30, 20, 0, 0, 7); g.ellipse(262, 190, 30, 20, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 192, 10, 0, 7); g.arc(270, 192, 10, 0, 7); g.fill(); }), 0.62, 0.82, V(B, [0, -40, 0]), [0, 0, 0]);
const BUBBLE = panel(scene, sign([['psst...', '#5a5a5a', 56], ['BIG ATTACK', '#cf3b2c', 70], ['RIGHT HERE!', '#cf3b2c', 70]], {w: 512, h: 320, bg: '#ffffff', size: 70}), 1.3, 0.81, V(B, [0, -40, 0]), [0, 0, 0], true);
const PATCH = panel(scene, tex(128, 128, (g, w, h) => { g.fillStyle = '#e8b830'; g.beginPath(); g.moveTo(64, 6); g.lineTo(122, 64); g.lineTo(64, 122); g.lineTo(6, 64); g.closePath(); g.fill(); g.strokeStyle = '#2a2320'; g.lineWidth = 8; g.stroke(); g.fillStyle = '#c23b2f'; g.font = '700 46px "Archivo Black"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?!', 64, 68); }), 0.2, 0.2, V(B, [0, -40, 0]), [0, 0, 0], true);
MOVERS.push(() => { PAPER.position.y = -40; BUBBLE.position.y = -40; PATCH.position.y = -40; });

// ---------- M: the big map ----------
const M = [1200, 0, 0];
plane(M, 30, 30, mat('floorM', {color: '#3a3028'}), 0);
const MTAB = rb(scene, 8.4, 0.9, 8.4, mat('mtab', {color: '#5a3a22'}), V(M, [0, 0.45, 0]), 0.05);
const MAPP = mesh(scene, new THREE.PlaneGeometry(8, 8), M_MAP, V(M, [0, 0.905, 0]), [-Math.PI / 2, 0, 0], false);
const LAMPM = ball(scene, 0.3, glow('#ffe0a0', 1.6), V(M, [0, 7, 0]), 12);
const MINI = [];   // fake army in grid (left of the river)
for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) MINI.push(makeTank(scene, V(M, [-3.2 + i * 0.42, 0.91, -1.6 + j * 0.62]), {s: 0.075, ry: 0.0}));
const REAL = [];   // the real army that slips away (right)
for (let i = 0; i < 6; i++) REAL.push(makeTank(scene, V(M, [1.9 + (i % 3) * 0.5, 0.91, 1.8 + Math.floor(i / 3) * 0.6]), {s: 0.075, fake: false}));
const arrowTex = tex(512, 160, (g, w, h) => { g.fillStyle = '#cf3b2c'; g.beginPath(); g.moveTo(0, 50); g.lineTo(360, 50); g.lineTo(360, 10); g.lineTo(510, 80); g.lineTo(360, 150); g.lineTo(360, 110); g.lineTo(0, 110); g.closePath(); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.stroke(); });
const ARROWS = [0, 1, 2].map(() => mesh(scene, new THREE.PlaneGeometry(1.8, 0.56), new THREE.MeshBasicMaterial({map: arrowTex, transparent: true, depthWrite: false, toneMapped: false}), V(M, [0, -40, 0]), [-Math.PI / 2, 0, 0], false));
const BINO = grp(scene, V(M, [0, -40, 0]));
for (const z of [-0.32, 0.32]) { cyl(BINO, 0.26, 0.3, 1.0, mat('bino', {color: '#2a2a2a'}), [0, 0, z], [0, 0, Math.PI / 2], 18); cyl(BINO, 0.22, 0.22, 0.02, glow('#8fd0ff', 1.3), [-0.51, 0, z], [0, 0, Math.PI / 2], 18); }
rb(BINO, 0.3, 0.16, 0.4, mat('bino', {}), [0.1, 0, 0], 0.04);
const GERM = mesh(scene, new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({map: tex(256, 256, (g, w, h) => { g.fillStyle = 'rgba(255,240,140,0.55)'; g.beginPath(); g.moveTo(0, 128); g.lineTo(256, 0); g.lineTo(256, 256); g.closePath(); g.fill(); }), transparent: true, depthWrite: false, toneMapped: false}), V(M, [0, -40, 0]), [-Math.PI / 2, 0, 0], false);
MOVERS.push(() => { MINI.forEach(m => { m.visible = false; }); REAL.forEach(m => { m.visible = false; }); ARROWS.forEach(a => { a.position.y = -40; }); BINO.position.y = -40; GERM.position.y = -40; });

// ---------- S: the secret desk ----------
const S_ = [1500, 0, 0];
plane(S_, 20, 20, mat('floorS', {color: '#3a3028'}), 0);
const SDESK = rb(scene, 3.2, 0.9, 2.0, M_WOOD, V(S_, [0, 0.45, 0]), 0.04);
const FOLDER = grp(scene, V(S_, [0, 0.91, 0]), [0, 0.12, 0]);
rb(FOLDER, 1.3, 0.04, 0.95, mat('folder', {color: '#d8b878'}), [0, 0.02, 0], 0.01);
const FCOVER = panel(FOLDER, tex(512, 384, (g, w, h) => { g.fillStyle = '#d8b878'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e6c890', 30, 40, 0.2); g.save(); g.translate(w / 2, h / 2 - 20); g.rotate(-0.15); g.strokeStyle = '#c23b2f'; g.lineWidth = 12; g.strokeRect(-200, -48, 400, 96); g.fillStyle = '#c23b2f'; g.font = '700 64px "Archivo Black"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TOP SECRET', 0, 4); g.restore(); g.fillStyle = '#5a4a2a'; g.font = '700 34px "Silkscreen", monospace'; g.textAlign = 'center'; g.fillText('23RD HQ SPECIAL TROOPS', w / 2, h - 60); }), 1.28, 0.93, [0, 0.045, 0], [-Math.PI / 2, 0, 0]);
P.lamp(scene, V(S_, [1.1, 0.9, -0.6]), '#2f6b4a'); P.teacup(scene, V(S_, [-1.1, 0.9, 0.4]), 1.4); P.papers(scene, V(S_, [-0.9, 0.91, -0.5]), 5, 0.3);
const DUSTS = L.dust(80, V(S_, [-1.5, 0.95, -1]), V(S_, [1.5, 2.6, 1]), '#ffe8c0', 0.04, 0.6);

// ---------- shots ----------
let shots = [];
function view(o, a, b, k) { const g = mix(a.slice(0, 3), b.slice(0, 3), k), d = a[3] + (b[3] - a[3]) * k, az = (a[4] + (b[4] - a[4]) * k) * Math.PI / 180, el = (a[5] + (b[5] - a[5]) * k) * Math.PI / 180;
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
const bob = (t, f = 2, a = 0.02) => Math.sin(t * f) * a;
const shake = (t, a) => { camera.position.x += Math.sin(t * 61) * a; camera.position.y += Math.sin(t * 47 + 1) * a; };
const tankAt = (T, p) => T.position.set(...p);
const bounce = (t, t0, amp = 0.22, f = 18, d = 5) => t < t0 ? 1 : 1 - amp * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f);
const idle = (m, o, p, face = 'happy', extra = {}) => { place(m, o, p); L.act(m, {face, ...extra}); };

// 1. Hook expectation: a huge tank charges the camera at sunset, ground shaking, dust
S(0, 1.45, A, 'hero', (t, k) => {
  const x = -14 + 11 * t;
  tankAt(HERO, V(A, [x, 0.04 * Math.abs(Math.sin(t * 20)), 0])); HERO.rotation.z = 0.02 * Math.sin(t * 14);
  view(A, [x + 1.0, 1.3, 0, 7.5, 70, 2], [x + 1.0, 1.4, 0, 6.3, 70, 2], smooth(k));
  shake(t, 0.06);
}, {zoom: {start: 1.0, punches: [[0.5, 0.15, 0.3]]}, focusOn: () => V(A, [-14 + 11 * 1.0, 1.3, 0]), whipOut: 1, fade: 0, sun: [-10, 4, 6]});
// 2. Reality: it bounces like a bouncy castle, four guys lift it
S(1.45, 4.1, A, 'day', (t, k) => {
  const lift = 0.55 * smooth(at(t, 2.6, 3.3));
  tankAt(HERO, V(A, [0, lift + bob(t, 9, 0.015) * (lift > 0.1 ? 1 : 0), 0])); squash(HERO, bounce(t, 1.5, 0.25, 16, 4));
  const r = lift > 0.05;
  for (const [m, x, f] of [[s1, -1.65, 'happy'], [s2, -0.55, 'smirk'], [s3, 0.55, 'happy'], [s4, 1.65, 'tired']]) {
    place(m, A, [x, 0, 1.5]); L.act(m, {face: lift > 0.3 && f === 'tired' ? 'smirk' : f, reach: r ? V(A, [x, 0.75 + lift, 1.15]) : undefined, reachL: r ? V(A, [x - 0.25, 0.75 + lift, 1.15]) : undefined, wave: r ? undefined : -4, bob: r ? -14 : 0});
  }
  view(A, [0, 2.3, 0.5, 9.0, 14, 4], [0, 2.3, 0.5, 9.0, 14, 4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[1.5, 0.12, 0.25], [2.7, 0.08, 0.3]]}, focusOn: () => V(A, [0, 1.0, 0.5])});
// 3. "Yes. It's a balloon." a guy with a pump, the flat rubber heap inflates
S(4.1, 5.55, A, 'day', (t, k) => {
  const u = smooth(at(t, 4.15, 5.3)); HERO.userData.inner.scale.set(1 + 0.08 * (1 - u), 0.18 + 0.82 * u + 0.04 * Math.sin(t * 25) * (1 - u), 1 + 0.05 * (1 - u));
  PUMP.position.set(...V(A, [-3.35, 0, 1.75])); PUMP.rotation.y = 0.6; PUMPROD.position.y = 0.7 - 0.25 * Math.abs(Math.sin(t * 9));
  place(s3, A, [-3.95, 0, 2.15]); L.act(s3, {face: 'happy', reach: V(A, [-3.35, 1.05 - 0.25 * Math.abs(Math.sin(t * 9)), 1.75]), bob: -12 * Math.abs(Math.sin(t * 9))});
  view(A, [-2.0, 0.8, 0.8, 5.6, -40, 8], [-2.0, 0.9, 0.8, 5.0, -36, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[4.55, 0.12, 0.25]]}, focusOn: () => V(A, [-2.4, 0.9, 1.0])});
// 4. "Rubber, air, and paint." the artist paints camo on the side
S(5.55, 7.1, A, 'day', (t, k) => {
  const u = smooth(at(t, 6.1, 6.9));
  STRIPE.position.set(...V(A, [-0.5 + 0.8 * u, 1.0, 0.86])); STRIPE.scale.set(Math.max(0.02, u), 1, 1);
  BUCKET.position.set(...V(A, [2.3, 0, 1.0]));
  place(artist, A, [0.6 + 0.8 * u, 0, 1.25]); L.act(artist, {face: 'happy', reach: V(A, [0.3 + 0.8 * u, 1.0 + 0.1 * Math.sin(t * 12), 0.9])});
  view(A, [0.2, 1.0, 0.8, 4.4, 15, 6], [0.4, 1.0, 0.8, 4.0, 18, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[6.2, 0.1, 0.25]]}, focusOn: () => V(A, [0.4, 1.0, 0.9]), whipIn: 1});
// 5. "Meet the Ghost Army." wide over the field of tanks, crane down
S(7.1, 8.8, A, 'day', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  idle(s1, A, [3.6, 0, 3.4], 'happy', {wave: 30 + 15 * Math.sin(t * 10)}); idle(s2, A, [-3.2, 0, 4.0], 'smirk');
  view(A, [0, 0.8, -6, 26, 5, 22], [0, 0.8, -6, 21, 0, 14], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1, -2]), whipIn: 0});
// 6. "Eleven hundred soldiers, many of them artists." an artist at the easel painting a tank
S(8.8, 11.45, A, 'day', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  EASEL.position.set(...V(A, [-2.2, 0, 3.4]));
  idle(artist, A, [-1.2, 0, 3.75], 'happy', {reach: V(A, [-2.05, 1.35 + 0.08 * Math.sin(t * 8), 3.45])});
  idle(artist2, A, [-3.4, 0, 3.6], 'smirk', {tilt: 6 * Math.sin(t * 2)});
  view(A, [-2.0, 1.1, 2.6, 5.6, 18, 4], [-2.0, 1.15, 2.6, 5.0, 14, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[9.0, 0.1, 0.25]]}, focusOn: () => V(A, [-2.2, 1.3, 3.4]), whipIn: 1});
// 7. "Their job: be an army that wasn't there." empty field, then tanks pop up one by one
S(11.45, 13.95, A, 'day', (t, k) => {
  HERO.position.y = -30;
  [...POPS, ...ROW].forEach((p, i) => { const t0 = 12.15 + i * 0.12; p.position.y = t > t0 ? 0 : -30; if (t > t0) { p.position.y = 0; squash(p, Math.max(0.05, Math.min(1, (t - t0) * 6)) * bounce(t, t0 + 0.17, 0.3, 18, 5)); } });
  idle(officer, A, [0.9, 0, 4.2], t > 12.3 ? 'happy' : 'tired', {wave: t > 12.3 ? 20 + 15 * Math.sin(t * 9) : undefined});
  view(A, [0.3, 0.6, -3, 13, 0, 10], [0.3, 0.6, -3, 11.5, 0, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[12.2, 0.08, 0.25], [13.2, 0.08, 0.25]]}, focusOn: () => V(A, [0, 1, -3]), whipIn: 1});
// 8. "Once, they faked two whole divisions. Forty thousand men." the big map: mini tanks pop in rows
S(13.95, 17.45, M, 'map', (t, k) => {
  MINI.forEach((m, i) => { const t0 = 14.3 + i * 0.05; if (t > t0) { m.visible = true; squash(m, Math.min(1, (t - t0) * 6) * bounce(t, t0 + 0.17, 0.3, 18, 5)); } });
  view(M, [-2.0, 0.9, 0.0, 6.2, 10, 50], [-2.0, 0.9, 0.0, 5.2, 0, 56], smooth(k));
}, {zoom: {start: 1.0, punches: [[16.3, 0.12, 0.25]]}, focusOn: () => V(M, [-2.0, 1.0, 0]), whipIn: 1, sun: [3, 10, 4]});
// 9. "But German planes flew overhead." looking up past the tank at a recon plane, its shadow sweeps
S(17.45, 19.2, A, 'day', (t, k) => {
  const u = at(t, 17.45, 19.2), px = -14 + 28 * u;
  RECON.position.set(...V(A, [px * 0.6, 11, -6])); RECON.rotation.set(0.15, 0, 0.05);
  SHADOW.position.set(...V(A, [px - 2, 0.03, 0.5]));
  view(A, [0, 5.0, -4, 12.0, 10, -18], [0, 5.4, -4, 11.0, 14, -18], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 2.5, -2]), whipIn: 1});
// 10. "Cameras. Binoculars." far away through a camera frame, then binoculars: the field looks real
S(19.2, 20.62, A, 'far', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  view(A, [0, 1.0, -6, 60, 4, 6], [0, 1.0, -6, 56, 4, 6], smooth(k));
}, {zoom: {start: 1.35, punches: [[19.9, 0.25, 0.25]]}, focusOn: () => V(A, [0, 1, -6])});
// 11. "A rubber tank up close? Obvious." a soldier leans on it, it squishes in
S(20.62, 23.1, A, 'day', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  const lean = smooth(at(t, 21.5, 21.9));
  squash(HERO, 1, 1); HERO.userData.inner.scale.z = 1 - 0.12 * lean * bounce(t, 21.9, 0.4, 14, 3);
  HERO.userData.gun.rotation.z = -0.25 * lean;
  place(s2, A, [1.0, 0, 1.55 - 0.15 * lean]); L.act(s2, {face: lean > 0.5 ? 'shock' : 'smirk', lean: -14 * lean, reach: V(A, [0.6, 1.15, 1.0 - 0.1 * lean])});
  view(A, [0.6, 1.1, 0.8, 4.6, 25, 6], [0.6, 1.1, 0.8, 4.0, 25, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[21.9, 0.14, 0.2], [22.25, 0.1, 0.2]]}, focusOn: () => V(A, [0.8, 1.1, 1.2]), whipIn: 1});
// 12. "So how do you sell it?" the officer scratches his head, a big ?
S(23.1, 24.15, A, 'day', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  idle(officer, A, [1.0, 0, 2.2], 'tired', {reach: V(A, [1.08, 1.75, 2.25]), tilt: 8});
  QMARK.position.set(...V(A, [0.6, 2.45 + bob(t, 6, 0.05), 2.2])); QMARK.scale.setScalar(Math.min(1, (t - 23.3) * 6 > 0 ? (t - 23.3) * 6 : 0.01));
  view(A, [0.9, 1.4, 1.6, 4.8, 0, 4], [0.9, 1.4, 1.6, 4.3, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[23.4, 0.1, 0.2]]}, focusOn: () => V(A, [1.0, 1.4, 2.2])});
// 13. "Here's the trick: you don't fool the eyes. You fool every sense." dusk, icons pop around the tank
S(24.15, 27.9, A, 'dusk', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  const spots = [[-0.8, 3.95, 1.2], [0.8, 3.95, 1.2], [-0.8, 2.95, 1.2], [0.8, 2.95, 1.2]], times = [25.0, 26.25, 26.6, 26.95];
  ICONS.forEach((ic, i) => { const t0 = times[i]; if (t > t0) { ic.position.set(...V(A, [spots[i][0], spots[i][1] + bob(t + i, 3, 0.06), spots[i][2]])); ic.scale.setScalar(Math.min(1, (t - t0) * 7) * (i === 0 && t > 25.6 && t < 26.25 ? 0.85 : 1)); } });
  view(A, [0, 2.2, 0.6, 9.4, 0, 6], [0, 2.2, 0.6, 8.6, 0, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[25.0, 0.1, 0.25], [26.3, 0.12, 0.25]]}, focusOn: () => V(A, [0, 1.4, 0.8]), whipIn: 1, sun: [-6, 5, 8]});
// 14. "At night, bulldozers carved fake tank tracks." the dozer crawls, tracks appear behind it
S(27.9, 30.62, N, 'night', (t, k) => {
  const u = at(t, 27.9, 30.62), x = -4 + 6 * u;
  DOZER.position.set(...V(N, [x, 0.02 * Math.abs(Math.sin(t * 14)), 0])); HEAD.material.color.setScalar(2.0);
  TRACKS.forEach((tr, i) => { const tx = -6 + i * 0.26; if (tx < x - 1.2) { tr.position.set(...V(N, [tx, 0.012, i % 2 ? 0.75 : -0.75])); } });
  view(N, [x - 0.8, 0.4, 0, 10, 35, 14], [x - 0.8, 0.4, 0, 9.2, 40, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[28.6, 0.1, 0.25]]}, focusOn: () => V(N, [-1, 1, 0]), whipIn: 1, sun: [6, 10, 9]});
// 15. "Huge speakers played recorded engines, heard fifteen miles away." sound rings and words
S(30.62, 34.2, N, 'night', (t, k) => {
  HT.position.set(...V(N, [0, 0, -4])); DOZER.position.set(...V(N, [6, 0, 2]));
  SPK.forEach((s, i) => { s.scale.setScalar(1 + 0.05 * Math.sin(t * 30 + i)); });
  RINGS.forEach((r, i) => { const ph = (t - 31.0) * 0.9 - i * 0.18; if (ph > 0) { const q = ph % 1; r.position.set(...V(N, [0.4 + q * 6, 1.45, -4 + (i % 2 ? 0.45 : -0.45)])); r.scale.setScalar(0.6 + q * 2.4); r.material.opacity = 0.8 * (1 - q); } });
  SND.forEach((s, i) => { const t0 = 31.1 + i * 0.75; if (t > t0) { s.position.set(...V(N, [1.0 + i * 0.45, 3.0 + i * 0.75 + 0.2 * at(t, t0, t0 + 1), -3.4])); s.scale.setScalar(Math.min(1, (t - t0) * 6)); } });
  view(N, [1.0, 1.5, -4, 10.5, 50, 8], [1.2, 1.6, -4, 9.6, 56, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[31.0, 0.1, 0.25], [33.0, 0.12, 0.25]]}, focusOn: () => V(N, [0.5, 1.5, -4]), whipIn: 1, sun: [6, 10, 9]});
// 16. "Radio operators even copied real operators' Morse style." the operator taps, dots and dashes fly
S(34.2, 37.4, R, 'tent', (t, k) => {
  const tap = Math.sin(t * 22) > 0.2;
  KEYARM.rotation.z = tap ? -0.12 : 0;
  place(radio, R, [0.9, 0, -0.1]); L.act(radio, {face: t > 35.8 ? 'smirk' : 'happy', reach: V(R, [0.62, tap ? 0.86 : 0.9, -0.85]), tilt: t > 35.8 ? -8 : 0});
  MORSE.forEach((m, i) => { const q = ((t - 34.4) * 0.8 - i * 0.12); if (q > 0) { const qq = q % 1.4; m.position.set(...V(R, [-0.35 + qq * 0.5, 1.55 + qq * 0.9, -1.0 + qq * 0.6])); m.material.opacity = Math.max(0, 1 - qq / 1.4); } });
  view(R, [0.2, 1.2, -0.8, 4.4, 10, 6], [0.2, 1.2, -0.8, 3.8, 6, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[35.9, 0.12, 0.25]]}, focusOn: () => V(R, [0.4, 1.2, -0.6]), whipIn: 1, sun: [2, 6, 4]});
// 17. "And off duty: fake patches, and fake gossip in the local bar." a soldier whispers to the barman; a spy behind a newspaper
S(37.4, 40.75, B, 'bar', (t, k) => {
  const g = t > 38.3;
  place(gossip, B, [-0.85, 0, -0.55]); L.act(gossip, {face: 'smirk', lean: g ? 10 : 0, reach: g ? V(B, [-0.45, 1.05, -0.6]) : undefined});
  place(barman, B, [0.15, 0, -2.1]); if (!window._dbg) { window._dbg = 1; 0 && console.error('BARMAN', barman.position.toArray().map(v=>v.toFixed(2)).join(','), barman.visible, barman.material.map ? 'map' : 'nomap', barman.geometry.parameters.height.toFixed(2)); } L.act(barman, {face: t > 39.0 ? 'shock' : 'happy', lean: t > 39.0 ? -6 : 0});
  PATCH.position.set(...V(B, [-1.0, 0.88, -0.4])); PATCH.scale.setScalar(t > 38.2 ? 1.0 + 0.2 * Math.max(0, Math.sin((t - 38.2) * 8)) * (t < 38.8 ? 1 : 0) : 0.01);
  if (g) { BUBBLE.position.set(...V(B, [-0.55, 1.95, -0.7])); BUBBLE.scale.setScalar(0.85 * Math.min(1, (t - 38.3) * 6)); }
  place(spy, B, [-2.0, 0, 0.45]); L.act(spy, {face: 'smirk', reach: V(B, [-1.75, 0.95, 0.75])});
  PAPER.position.set(...V(B, [-2.0, 1.02 + (t > 39.6 ? 0.05 * Math.sin(t * 9) : 0), 0.75])); PAPER.rotation.y = 0.1;
  view(B, [-1.0, 0.85, -0.4, 6.0, -6, 6], [-1.0, 0.85, -0.4, 5.4, -10, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[38.35, 0.12, 0.25], [39.8, 0.1, 0.25]]}, focusOn: () => V(B, [-0.3, 1.4, -0.6]), whipIn: 1, sun: [3, 6, 5]});
// 18. "More than twenty times, Germany looked at the wrong place." binoculars stare at the fakes, the real tanks slide away
S(40.75, 43.7, M, 'map', (t, k) => {
  MINI.forEach(m => { m.visible = true; squash(m, 1); });
  const u = smooth(at(t, 41.4, 43.2));
  REAL.forEach((m, i) => { m.visible = true; m.position.set(...V(M, [1.9 + (i % 3) * 0.5, 0.91, 1.8 + Math.floor(i / 3) * 0.6 - 3.6 * u])); });
  ARROWS.forEach((a, i) => { if (t > 41.3 + i * 0.25) { a.position.set(...V(M, [2.6 + (i - 1) * 0.6, 0.93, 0.2 - i * 0.2])); a.rotation.set(-Math.PI / 2, 0, Math.PI / 2); a.scale.set(Math.min(1, (t - 41.3 - i * 0.25) * 4), 1, 1); } });
  BINO.position.set(...V(M, [-0.7, 1.75 + bob(t, 3, 0.04), 2.9])); BINO.rotation.set(0, 0.7, -0.35);
  GERM.position.set(...V(M, [-1.6, 0.94, 1.3])); GERM.scale.set(2.4, 2.0, 1); GERM.rotation.set(-Math.PI / 2, 0, -0.7 + Math.PI);
  view(M, [-0.2, 0.9, 0.4, 8.0, 0, 52], [-0.2, 0.9, 0.4, 7.2, 0, 56], smooth(k));
}, {zoom: {start: 1.0, punches: [[42.2, 0.1, 0.25]]}, focusOn: () => V(M, [0, 1, 0.4]), whipIn: 1, sun: [3, 10, 4]});
// 19. "It stayed secret until 1996." a TOP SECRET folder in the lamp light
S(43.7, 46.2, S_, 'desk', (t, k) => {
  view(S_, [0, 0.9, 0.1, 3.4, 0, 62], [0, 0.9, 0.1, 2.7, 0, 70], smooth(k));
}, {zoom: {start: 1.0, punches: [[44.95, 0.14, 0.2]]}, focusOn: () => V(S_, [0, 0.95, 0]), whipIn: 1, sun: [2, 5, -1]});
// 20. "Fake it till you win." two soldiers walk the tank off like a canoe, one winks
S(46.2, 47.62, A, 'day', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  const x = -1.0 + 1.2 * at(t, 46.2, 47.62);
  tankAt(HERO, V(A, [x, 0.55 + bob(t, 12, 0.03), 0])); STRIPE.position.x = A[0] + x + 0.3;
  for (const [m, dx, f, ph] of [[s1, -1.65, 'happy', 0], [s2, -0.55, 'smirk', 1], [s3, 0.55, 'happy', 2], [s4, 1.65, 'smirk', 3]]) {
    place(m, A, [x + dx, 0, 1.5]); L.act(m, {face: f, walk: t * 8 + ph, reach: V(A, [x + dx, 1.3, 1.15]), reachL: V(A, [x + dx - 0.25, 1.3, 1.15]), blink: f === 'smirk' && t > 46.9 && t < 47.2});
  }
  view(A, [x, 0.5, 0.5, 10.5, 6, 8], [x, 0.5, 0.5, 9.8, 8, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[46.4, 0.12, 0.2]]}, focusOn: () => V(A, [0, 1.1, 0.5]), fade: 0});
// 21. "Nobody ever walked up to check. Because" quiet field; push in low on the tank (loops to the hook)
S(47.62, SEC, A, 'dusk', (t, k) => {
  STRIPE.position.set(...V(A, [0.3, 1.0, 0.86])); STRIPE.scale.set(1, 1, 1);
  view(A, [1.0, 1.3, 0, 9.5, 70, 3], [1.0, 1.35, 0, 7.4, 70, 2], ease(k));
}, {zoom: {start: 1.0, creep: 0.25}, focusOn: () => V(A, [0.5, 1.3, 0]), whipIn: 1, sun: [-10, 4, 6]});

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur, viewfinders ----------
const HOOK = {from: 0, to: 2.3, lines: [['FAKE ARMY.', '#ffffff'], ['REAL WAR.', '#e6b543']]};
const STAMPS = [{t: 22.24, to: 23.1, text: 'OBVIOUS', words: ['Obvious.']}, {t: 44.95, to: 46.2, text: '1996', words: ['nineteen', 'ninety-six.']}, {t: 46.4, to: 47.6, text: 'FAKE IT', words: ['Fake']}];
const LABELS = [
  {from: 3.0, to: 4.1, text: '93 LB', sub: 'ONE TANK', at: () => V(A, [0, 2.6, 0])},
  {from: 5.62, to: 7.1, text: 'RUBBER', sub: 'AIR + PAINT', at: () => V(A, [-2.0, 1.1, 0.5])},
  {from: 7.4, to: 8.8, text: 'GHOST ARMY', sub: '1944', at: () => V(A, [0, 2.2, 0])},
  {from: 9.0, to: 11.4, text: '1,100 MEN', sub: 'MANY ARTISTS', at: () => V(A, [-2.2, 2.0, 3.4])},
  {from: 14.4, to: 16.1, text: '2 DIVISIONS', sub: 'RHINE 1945', at: () => V(M, [-2.2, 1.0, 0])},
  {from: 16.3, to: 17.45, text: '40,000', sub: 'FAKE MEN', at: () => V(M, [-2.2, 1.0, 0])},
  {from: 28.3, to: 30.6, text: 'BULLDOZER', sub: 'FAKE TRACKS', at: () => V(N, [-1.5, 0.05, 0.75])},
  {from: 32.9, to: 34.2, text: '15 MILES', sub: 'AUDIBLE', at: () => V(N, [0, 2.0, -4])},
  {from: 35.0, to: 37.4, text: 'SPOOF RADIO', sub: 'COPIED MORSE', at: () => V(R, [-0.35, 1.3, -1.15])},
  {from: 41.0, to: 43.7, text: '20+ TIMES', sub: 'WRONG PLACE', at: () => V(M, [-2.0, 1.0, 0])},
];
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.8) skip.add(i); }); });
const groups = []; { let g = []; WORDS.forEach((w, i) => { if (skip.has(i)) { if (g.length) groups.push(g); g = []; return; } g.push(i); const end = /[.,?!:]$/.test(w.w); const gap = WORDS[i + 1] ? WORDS[i + 1].s - w.e : 9; if (end || g.length >= 3 || gap > 0.3 || g.map(j => WORDS[j].w).join(' ').length >= 15) { groups.push(g); g = []; } }); if (g.length) groups.push(g); }
const clean = s => s.replace(/[.,:]$/, '').toUpperCase();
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
    for (let j = a; j < b; j++) { const w = WORDS[gr[j]], active = t >= w.s - 0.03 && t < w.e + 0.08;
      g.lineWidth = W * 0.036; g.strokeStyle = '#000'; g.strokeText(parts[j], x, y); g.fillStyle = active ? '#e6b543' : '#ffffff'; g.fillText(parts[j], x, y); x += widths[j] + space; }
  });
}
function hook(g, t) {
  if (t >= HOOK.to) return; const size = Math.round(W * 0.125), pop = Math.min(1, t / 0.12);
  g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  g.translate(W / 2, H * 0.58); g.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop);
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
    let bx = Math.min(W * 0.95 - tw, Math.max(W * 0.05, x - tw / 2)), by = Math.max(H * 0.1, Math.min(H * 0.42, y - 260 * q));
    g.strokeStyle = '#ffffff'; g.lineWidth = 5 * q; g.beginPath(); g.moveTo(x, y); g.lineTo(bx + tw / 2, by + (l.sub ? 130 : 80) * q); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 9 * q, 0, 7); g.fill();
    const bh = (l.sub ? 130 : 80) * q; g.fillStyle = '#cf3b2c'; g.fillRect(bx, by, tw, bh); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'top';
    g.font = isNum ? FONT(big) : PIX(big); g.fillText(l.text, bx + tw / 2, by + 12 * q); if (l.sub) { g.font = PIX(small); g.fillText(l.sub, bx + tw / 2, by + 80 * q); }
    g.restore(); }
}
function finder(g, t) {   // shot 10: camera viewfinder, then binoculars
  if (t < 19.2 || t >= 20.62) return; const q = W / 1080;
  if (t < 19.9) {
    const flash = Math.max(0, 1 - Math.abs(t - 19.33) * 10); g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 8 * q; const m = 90 * q, L_ = 120 * q;
    for (const [x, y, sx, sy] of [[m, m * 2, 1, 1], [W - m, m * 2, -1, 1], [m, H - m * 2, 1, -1], [W - m, H - m * 2, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L_); g.lineTo(x, y); g.lineTo(x + sx * L_, y); g.stroke(); }
    g.fillStyle = '#cf3b2c'; g.beginPath(); g.arc(W - m - 40 * q, m * 2 + 60 * q, 14 * q, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.font = PIX(Math.round(40 * q)); g.fillText('REC', W - m - 160 * q, m * 2 + 74 * q);
    if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash * 0.8})`; g.fillRect(0, 0, W, H); } g.restore();
  } else {
    bg2.clearRect(0, 0, W, H); bg2.fillStyle = '#0a0a0a'; bg2.fillRect(0, 0, W, H); const r = W * 0.36, cy = H * 0.42;
    bg2.globalCompositeOperation = 'destination-out'; bg2.beginPath(); bg2.arc(W * 0.31, cy, r, 0, 7); bg2.moveTo(W * 0.69 + r, cy); bg2.arc(W * 0.69, cy, r, 0, 7); bg2.fill(); bg2.globalCompositeOperation = 'source-over';
    g.drawImage(blurC, 0, 0);
  }
}
const blurC = document.createElement('canvas'); blurC.width = W; blurC.height = H; const bg2 = blurC.getContext('2d');
function whipBlur(g, t) {
  let v = 0; for (const s of shots) { if (s.whipIn && t >= s.from && t < s.from + WH) v = Math.max(v, Math.pow(1 - at(t, s.from, s.from + WH), 2)); if (s.whipOut && t >= s.to - WH && t < s.to) v = Math.max(v, Math.pow(at(t, s.to - WH, s.to), 2)); }
  if (v < 0.02) return; bg2.clearRect(0, 0, W, H); bg2.drawImage(g.canvas, 0, 0); const n = 8, d = v * 140 * W / 1080;
  g.globalAlpha = 1 / n; for (let i = 0; i < n; i++) g.drawImage(blurC, (i / (n - 1) - 0.5) * d, 0); g.globalAlpha = 1;
}
function overlay(t, g) {
  const L1 = [['THIS TANK', '#ffffff'], ['WEIGHED', '#ffffff'], ['93 LB', '#e6b543']]; const size = Math.round(W * 0.16);
  g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  L1.forEach(([s, c], i) => { const y = H * 0.06 + i * size * 1.02; g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, y); g.fillStyle = c; g.fillText(s, W / 2, y); });
  g.restore();
}

// collision check (make_chk.mjs calls window.chkAll())
function _chk(t) {
  const out = [], meshes = []; scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry', 'TorusGeometry', 'TubeGeometry'].includes(gt)) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 40) return; meshes.push([m, bb]); });
  const cam3 = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam3)) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of ALL) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.6, w = h * 0.12, d = h * 0.05;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 11) continue;
      out.push(NAMES.get(p) + ' x ' + m.geometry.type + (m.parent && m.parent.parent ? ' p=' + m.parent.position.toArray().map(v => v.toFixed(2)) : '') + ' sz=' + b.getSize(new THREE.Vector3()).toArray().map(v => v.toFixed(2)) + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  return [...new Set(out)];
}
window.chkAll = () => { const res = []; for (let t = 0.1; t < SEC; t += 0.25) { const i = shots.findIndex(s => t < s.to); const s = shots[i < 0 ? shots.length - 1 : i]; world(t); s.camera(t, at(t, s.from, s.to)); const c = _chk(t); if (c.length) res.push(t.toFixed(2) + ' ' + c.join(' | ')); } return res; };
function world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); CLOUDS.forEach((c, i) => { c.position.x += 0; }); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
