// How It Works #23: Your Cat Knows Where You Are (cat attachment, hearing, mental map), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';
import {drawCat} from '/scene/cat.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = globalThis.DRAFT_SIZE ?? true;
const L = makeLook(Object.assign({bg: '#f1e2c8', fog: '#eddcc0', fogDensity: 0.012, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 23},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 55.3;
const ws = i => WORDS[i].s, we = i => WORDS[i].e;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 50}); sun.shadow.bias = -0.0008;
const ENV = {
  day:   {bg: '#cfe6f0', fog: '#efe2c8', sky: '#fff3df', gnd: '#9a8a6a', hi: 1.05, sun: '#ffe9c4', si: 1.3},
  night: {bg: '#26304a', fog: '#2c3652', sky: '#8a96c0', gnd: '#3a3246', hi: 0.7, sun: '#9fb0e8', si: 0.7},
  dusk:  {bg: '#f2c48e', fog: '#f0cfa4', sky: '#ffe2c0', gnd: '#7a6a7a', hi: 0.95, sun: '#ffb070', si: 1.35},
  lab:   {bg: '#dfe6ea', fog: '#e4eaee', sky: '#ffffff', gnd: '#aab4ba', hi: 1.1, sun: '#ffffff', si: 1.0},
  chart: {bg: '#f6e9c8', fog: '#f4e6c4', sky: '#fff6e0', gnd: '#a89a78', hi: 1.1, sun: '#fff0d0', si: 1.1},
  map:   {bg: '#e8dcc0', fog: '#e8dcc0', sky: '#fff6e0', gnd: '#a89a78', hi: 1.15, sun: '#fff0d0', si: 0.9},
  warm:  {bg: '#ffd9a0', fog: '#ffd9a8', sky: '#fff0d4', gnd: '#9a7a54', hi: 1.1, sun: '#ffc678', si: 1.5},
};
function env(name, o, sunOff = [5, 9, 7]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const plane = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-Math.PI / 2, 0, 0], false);

// ---------- textures ----------
const wallTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#f0d9b4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f6e4c4', 60, 60, 0.3); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(210,170,120,0.22)'; g.fillRect(x, 0, 18, h); } }, [3, 1]);
const woodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#c99a62'; g.fillRect(0, 0, w, h); brush(g, w, h, '#d8aa72', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(90,55,30,0.55)'); for (let i = 0; i < 20; i++) line(g, ((i * 97) % 8) * 64 + 10, (i * 53) % h, ((i * 97) % 8) * 64 + 10, ((i * 53) % h) + 30 + (i % 3) * 40, 2, 'rgba(90,55,30,0.35)'); }, [5, 5]);
const rugTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#c4553f'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8b830'; g.beginPath(); g.arc(256, 256, 190, 0, 7); g.fill(); g.fillStyle = '#3f8a8a'; g.beginPath(); g.arc(256, 256, 130, 0, 7); g.fill(); g.fillStyle = '#f6ecd4'; g.beginPath(); g.arc(256, 256, 60, 0, 7); g.fill(); });
const labTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#eef2f4'; g.fillRect(0, 0, w, h); for (let i = 0; i <= w; i += 128) { line(g, i, 0, i, h, 3, 'rgba(120,140,150,0.5)'); line(g, 0, i, w, i, 3, 'rgba(120,140,150,0.5)'); } }, [4, 4]);
const mapTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#f2e6c6'; g.fillRect(0, 0, w, h); brush(g, w, h, '#fff4d6', 80, 60, 0.3);
  g.fillStyle = '#d8c8a2'; g.fillRect(560, 0, 140, h);               // the street
  g.setLineDash([40, 30]); line(g, 630, 0, 630, h, 6, '#fff6d8'); g.setLineDash([]);
  g.fillStyle = '#c8dcae'; g.fillRect(700, 0, 324, h);                 // park on the far side
  g.strokeStyle = '#43291c'; g.lineWidth = 12; g.lineJoin = 'round';  // the flat: rooms
  g.fillStyle = '#fbf2dc'; g.fillRect(60, 160, 480, 700); g.strokeRect(60, 160, 480, 700);
  g.fillStyle = '#efd6a8'; g.fillRect(70, 170, 290, 400); g.fillStyle = '#e4cfa4'; g.fillRect(380, 170, 150, 400); g.fillStyle = '#dfe9d8'; g.fillRect(70, 590, 200, 260); g.fillStyle = '#e8dcc6'; g.fillRect(290, 590, 240, 260);
  g.lineWidth = 8; g.strokeRect(70, 170, 290, 400); g.strokeRect(380, 170, 150, 400); g.strokeRect(70, 590, 200, 260); g.strokeRect(290, 590, 240, 260);
  g.fillStyle = '#6b4a2a'; g.fillRect(528, 380, 24, 70);               // the front door
  g.fillStyle = '#8f7a5a'; g.font = '700 38px "Silkscreen", monospace'; g.fillText('HOME', 150, 120);
});
const M_WALL = paint({map: wallTex}), M_WOOD = paint({map: woodTex}), M_RUG = paint({map: rugTex}), M_LAB = paint({map: labTex}), M_MAP = paint({map: mapTex});

// ---------- people and cats ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: true};
const ALL = [], NAMES = new Map(), CUTS = [], MOVERS = [];
const pp = (name, looks, h = 1.7) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const owner = pp('owner', {...BASE, seed: 11, top: '#e0623f', topShade: '#b94a30', hair: '#5a3a24', face: 'happy'}, 1.7);
const owner2 = pp('owner2', {...BASE, seed: 12, top: '#e0623f', topShade: '#b94a30', hair: '#5a3a24', face: 'happy'}, 1.7);
const stranger = pp('stranger', {...BASE, seed: 13, top: '#4a5a6a', topShade: '#36424e', hair: '#2a2a30', face: 'smirk', glasses: true}, 1.74);
const sci = pp('sci', {...BASE, seed: 14, top: '#fbfaf6', topShade: '#d8d6d0', hair: '#7a4a2a', face: 'smirk', glasses: true}, 1.68);
const baby = pp('baby', {...BASE, seed: 15, top: '#9ad0e8', topShade: '#78b0c8', hair: '#d8b070', face: 'happy'}, 0.62);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const cut = (draw, looks, h = 0.9) => { const c = document.createElement('canvas'); draw(c, looks); const m = L.person(c, [0, -50, 0], h); m.userData.draw = draw; m.userData.base = looks; CUTS.push(m); return m; };
const pose = (m, p = {}) => L.redraw(m, c => m.userData.draw(c, {...m.userData.base, ...p}));
const CAT = cut(drawCat, {fur: 'ginger', collar: true}, 1.3);
const CATB = cut(drawCat, {fur: 'ginger', collar: true}, 1.3);   // the cat in the lab
const cat = (m, o, p, ps = {}) => { place(m, o, p); pose(m, ps); };
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); CUTS.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); };

// ---------- A: the flat ----------
const DOORX_ = -1.2;
const A = [0, 0, 0];
plane(A, 12, 9, M_WOOD, 0).position.z = V(A, [0, 0, -0.5])[2];
for (const [w, x, y, h] of [[4.2, -3.9, 1.7, 3.4], [6.6, 2.7, 1.7, 3.4], [1.2, DOORX_, 2.85, 1.1]]) mesh(scene, new THREE.PlaneGeometry(w, h), M_WALL, V(A, [x, y, -3.0]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(9, 3.4), M_WALL, V(A, [-4.4, 1.7, 1.5]), [0, Math.PI / 2, 0], false);
mesh(scene, new THREE.PlaneGeometry(9, 3.4), M_WALL, V(A, [4.4, 1.7, 1.5]), [0, -Math.PI / 2, 0], false);
rb(scene, 12, 0.1, 0.06, mat('skirt', {color: '#fbf2dc'}), V(A, [0, 0.05, -2.97]), 0.01);
const RUG = mesh(scene, new THREE.CircleGeometry(1.5, 40), M_RUG, V(A, [0.2, 0.012, -0.3]), [-Math.PI / 2, 0, 0], false);
// sofa (left)
const SOFA = grp(scene, V(A, [-2.9, 0, -2.2]), [0, 0, 0]); const sofaC = mat('sofa', {color: '#5f8a8a'}), sofaD = mat('sofaD', {color: '#4a7272'});
rb(SOFA, 2.0, 0.42, 0.9, sofaC, [0, 0.21, 0], 0.08); rb(SOFA, 2.0, 0.55, 0.22, sofaC, [0, 0.62, -0.34], 0.08);
rb(SOFA, 0.22, 0.6, 0.9, sofaD, [-0.9, 0.4, 0], 0.08); rb(SOFA, 0.22, 0.6, 0.9, sofaD, [0.9, 0.4, 0], 0.08);
rb(SOFA, 0.7, 0.14, 0.7, mat('cushion', {color: '#e8b830'}), [-0.45, 0.5, 0.02], 0.06);
const JUMPER = rb(scene, 0.6, 0.12, 0.5, mat('jumper', {color: '#e0623f'}), V(A, [-2.4, -20, -1.2]), 0.05);   // the owner's jumper, left on the sofa
// door (back wall, left) + frame + mat
const DOORX = -1.2, DOORZ = -2.96;
rb(scene, 1.2, 2.3, 0.1, mat('frameD', {color: '#fbf2dc'}), V(A, [DOORX, 1.15, DOORZ - 0.02]), 0.02);
const OUTSIDE = mesh(scene, new THREE.PlaneGeometry(4.0, 3.0), glow('#ffd890', 1.0), V(A, [DOORX, 1.5, -4.6]), [0, 0, 0], false);
const DOOR = grp(scene, V(A, [DOORX - 0.5, 0, DOORZ + 0.06]));       // hinge at the left edge
rb(DOOR, 1.0, 2.1, 0.07, mat('door', {color: '#7a4a2a'}), [0.5, 1.05, 0], 0.02);
rb(DOOR, 0.78, 0.8, 0.02, mat('doorP', {color: '#8c5a34'}), [0.5, 1.5, 0.045], 0.01); rb(DOOR, 0.78, 0.7, 0.02, mat('doorP', {}), [0.5, 0.55, 0.045], 0.01);
ball(DOOR, 0.045, mat('brass', {color: '#c9a24a', metalness: 0.4, roughness: 0.4}), [0.88, 1.0, 0.09], 10);
const KEYHOLE = ball(DOOR, 0.02, mat('ink', {color: '#2a2320'}), [0.88, 0.86, 0.06], 8);
const MAT = rb(scene, 0.9, 0.03, 0.55, mat('mat', {color: '#b8802a'}), V(A, [DOORX, 0.02, DOORZ + 0.55]), 0.01);
const KEY = grp(scene, V(A, [DOORX + 0.38, 0.86, DOORZ + 0.16]));       // the key in the lock, seen from the inside (shot 18)
cyl(KEY, 0.012, 0.012, 0.09, mat('brass', {}), [0, 0, 0], [Math.PI / 2, 0, 0], 8); rb(KEY, 0.05, 0.08, 0.012, mat('brass', {}), [0, 0.05, 0.05], 0.004);
// window (back wall, right)
const WIN = P.window_(scene, V(A, [1.8, 1.7, -2.93]), 1.4, 1.2, [0, 0, 0], '#9fc8e8');
const SILL = rb(scene, 1.7, 0.07, 0.3, mat('sill', {color: '#fbf2dc'}), V(A, [1.8, 1.05, -2.8]), 0.01);
// furniture and clutter
const TABLE = P.table(scene, V(A, [1.6, 0, -1.7]), 1.0, 0.6, 0.55, '#8a5a3a');
P.lamp(scene, V(A, [1.6, 0.58, -1.8]), '#e8b84a'); P.teacup(scene, V(A, [1.35, 0.58, -1.55]), 1.2);

P.plant(scene, V(A, [3.5, 0, -2.5]), 1.6); P.plant(scene, V(A, [-3.7, 0, -2.6]), 1.2);
P.clock(scene, V(A, [0.4, 2.35, -2.93]), [0, 0, 0]);
const SHELF = grp(scene, V(A, [-4.3, 0, -0.4]), [0, Math.PI / 2, 0]); rb(SHELF, 1.4, 1.7, 0.3, mat('shelf', {color: '#8a5a3a'}), [0, 0.85, 0], 0.02);
for (const y of [0.3, 0.75, 1.2]) { rb(SHELF, 1.3, 0.04, 0.32, mat('shelfB', {color: '#a87a4a'}), [0, y, 0.01], 0.01); P.books(SHELF, [-0.35, y + 0.02, 0.05], 4); P.books(SHELF, [0.25, y + 0.02, 0.05], 3); }
const BAG = grp(scene, V(A, [1.2, -20, -0.8])); rb(BAG, 0.45, 0.5, 0.3, mat('bag', {color: '#d8c39a'}), [0, 0.25, 0], 0.04); rb(BAG, 0.2, 0.08, 0.3, mat('bagH', {color: '#a88a5a'}), [0, 0.54, 0], 0.03);
const COAT = grp(scene, V(A, [DOORX + 1.2, 0, DOORZ + 0.1]));      // coat hooks by the door
rb(COAT, 0.5, 0.05, 0.08, mat('hook', {color: '#8a5a3a'}), [0, 1.7, 0], 0.01);
rb(COAT, 0.34, 0.6, 0.1, mat('coat', {color: '#3a4a6a'}), [0, 1.35, 0.05], 0.05);
// spotlight cone + rain + lightning for the hook-gag
const SPOT = mesh(scene, new THREE.ConeGeometry(0.9, 2.6, 24, 1, true), new THREE.MeshBasicMaterial({color: '#fff2c0', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, toneMapped: false}), V(A, [1.8, -40, -2.2]));
const RAIN = Array.from({length: 40}, (_, i) => mesh(scene, new THREE.CylinderGeometry(0.008, 0.008, 0.28, 4), new THREE.MeshBasicMaterial({color: '#bcd4ff', toneMapped: false}), V(A, [0.9 + (i % 10) * 0.2, -40, -2.88]), [0, 0, 0.15], false));
const NOTE = panel(scene, sign([['NOT', '#2a2320', 70], ['WAITING', '#2a2320', 58]], {w: 256, h: 192, bg: '#ffe88a', size: 60, border: false}), 0.34, 0.26, V(A, [DOORX + 0.1, -40, DOORZ + 0.9]), [0, 0, 0.12]);
// sound rings (the house she hears)
const RINGS = []; for (let i = 0; i < 9; i++) RINGS.push(mesh(scene, new THREE.TorusGeometry(0.2, 0.012, 6, 32), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.8, toneMapped: false}), V(A, [0, -40, 0]), [0, 0, 0], false));
const SND = [['BZZZ', '#e8b830'], ['tik tik', '#3f8a8a'], ['drip', '#4a8ac8'], ['hummm', '#b8302a']].map(([t, c]) => panel(scene, sign([[t, c, 80]], {w: 320, h: 128, bg: '#ffffff', size: 80}), 0.62, 0.25, V(A, [0, -40, 0]), [0, 0, 0], true));
// footprints (glowing trail from the door)
const FOOT = Array.from({length: 7}, (_, i) => mesh(scene, new THREE.CircleGeometry(0.1, 12), new THREE.MeshBasicMaterial({color: '#ffd890', transparent: true, opacity: 0.85, toneMapped: false}), V(A, [DOORX + 0.4 + i * 0.5 * (i % 2 ? 1 : 1), -40, -2.2 + i * 0.4]), [-Math.PI / 2, 0, 0], false));
const STEAM = Array.from({length: 4}, (_, i) => ball(scene, 0.04 + i * 0.012, mat('steam', {color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false}), V(A, [0, -40, 0]), 8));
const BUBBLE = panel(scene, sign([['BACK', '#2a2320', 90], ['SOON!', '#b8302a', 90]], {w: 384, h: 256, bg: '#ffffff', size: 90}), 0.8, 0.54, V(A, [0, -40, 0]), [0, 0, 0], true);
const QMARK = panel(scene, sign([['???', '#7a3a8a', 110]], {w: 320, h: 160, bg: '#ffffff', size: 110}), 0.6, 0.3, V(A, [0, -40, 0]), [0, 0, 0], true);
const SIGN2M = panel(scene, sign([['2 MIN', '#2a2320', 100]], {w: 480, h: 220, bg: '#fff0c0', size: 100}), 1.2, 0.55, V(A, [0, -40, 0]), [0, 0, 0]);
const SIGNW = panel(scene, sign([['2 WEEKS', '#b8302a', 90]], {w: 480, h: 220, bg: '#fff0c0', size: 90}), 1.2, 0.55, V(A, [0, -40, 0]), [0, 0, 0]);
const NOEYE = panel(scene, tex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#43291c'; g.lineWidth = 10; g.beginPath(); g.ellipse(128, 128, 78, 44, 0, 0, 7); g.stroke(); g.fillStyle = '#43291c'; g.beginPath(); g.arc(128, 128, 22, 0, 7); g.fill(); g.strokeStyle = '#cf3b2c'; g.lineWidth = 22; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.moveTo(52, 204); g.lineTo(204, 52); g.stroke(); }), 0.55, 0.55, V(A, [0, -40, 0]), [0, 0, 0], true);
const HIB = panel(scene, sign([['hi kitty!', '#2a7a3a', 70]], {w: 384, h: 160, bg: '#e6f6d8', size: 70}), 0.8, 0.33, V(A, [0, -40, 0]), [0, 0, 0], true);
const HEB = panel(scene, sign([['HELLO.', '#555a62', 80]], {w: 384, h: 160, bg: '#dfe3e8', size: 80}), 0.8, 0.33, V(A, [0, -40, 0]), [0, 0, 0], true);
MOVERS.push(() => { SPOT.position.y = -40; RAIN.forEach(r => { r.position.y = -40; }); NOTE.position.y = -40; RINGS.forEach(r => { r.position.y = -40; }); SND.forEach(r => { r.position.y = -40; }); FOOT.forEach(r => { r.position.y = -40; });
  STEAM.forEach(r => { r.position.y = -40; }); BUBBLE.position.y = -40; QMARK.position.y = -40; SIGN2M.position.y = -40; SIGNW.position.y = -40; NOEYE.position.y = -40; HIB.position.y = -40; HEB.position.y = -40; JUMPER.position.y = -20; BAG.position.y = -20; });

// ---------- B: the strange room (lab) ----------
const B = [300, 0, 0];
plane(B, 10, 8, M_LAB, 0);
mesh(scene, new THREE.PlaneGeometry(10, 3.4), mat('labW', {color: '#d6e0e6'}), V(B, [0, 1.7, -3]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(8, 3.4), mat('labW', {}), V(B, [-5, 1.7, 1]), [0, Math.PI / 2, 0], false);
mesh(scene, new THREE.PlaneGeometry(8, 3.4), mat('labW', {}), V(B, [5, 1.7, 1]), [0, -Math.PI / 2, 0], false);
const BDOOR = grp(scene, V(B, [2.9, 0, -2.95])); rb(BDOOR, 1.0, 2.1, 0.07, mat('labDoor', {color: '#8aa0b0'}), [0.5, 1.05, 0], 0.02);
P.chair(scene, V(B, [-1.2, 0, -1.8]), 0.2, '#7a8a96'); P.chair(scene, V(B, [1.0, 0, -1.8]), -0.2, '#7a8a96');
const TIMER = panel(scene, tex(512, 256, (g, w, h) => { g.fillStyle = '#10202a'; g.fillRect(0, 0, w, h); g.fillStyle = '#6cf0a8'; g.font = '700 150px "Silkscreen", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2:00', w / 2, h / 2 + 8); g.strokeStyle = '#6cf0a8'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); }), 1.2, 0.6, V(B, [-1.8, 2.3, -2.95]), [0, 0, 0], true);
const BTOY = ball(scene, 0.09, mat('toy', {color: '#e8b830'}), V(B, [-0.2, 0.09, -0.6]), 10);
const BSIGN = panel(scene, sign([['STRANGE', '#2a2320', 70], ['ROOM', '#b8302a', 80]], {w: 384, h: 256, bg: '#fffbe8', size: 70}), 0.9, 0.6, V(B, [0.4, 2.1, -2.95]));

// ---------- C: the hearing chart ----------
const C = [600, 0, 0];
plane(C, 14, 10, mat('chartG', {color: '#e8d6a8'}), 0);
mesh(scene, new THREE.PlaneGeometry(14, 5), mat('chartB', {color: '#f6e9c8'}), V(C, [0, 2.5, -3.5]), [0, 0, 0], false);
const BARC = rb(scene, 0.8, 1, 0.8, mat('barCat', {color: '#e8832a'}), V(C, [-0.6, 0, -1.0]), 0.06); BARC.geometry.translate(0, 0.5, 0);
const BARH = rb(scene, 0.8, 1, 0.8, mat('barMan', {color: '#4a8ac8'}), V(C, [0.7, 0, -1.0]), 0.06); BARH.geometry.translate(0, 0.5, 0);
const CTOP = ball(scene, 0.12, glow('#ffd860', 1.2), V(C, [-1.0, -40, -1.0]), 10);
const BLAB = panel(scene, sign([['CAT', '#e8832a', 80], ['85 kHz', '#2a2320', 70]], {w: 320, h: 256, bg: '#ffffff', size: 70}), 0.9, 0.72, V(C, [-0.6, 0.0, -0.4]), [0, 0, 0]);
const HLAB = panel(scene, sign([['YOU', '#4a8ac8', 80], ['20 kHz', '#2a2320', 70]], {w: 320, h: 256, bg: '#ffffff', size: 70}), 0.9, 0.72, V(C, [0.7, 0.0, -0.4]), [0, 0, 0]);

// ---------- D: the mental map ----------
const D = [900, 0, 0];
const MAP = mesh(scene, new THREE.PlaneGeometry(10.24, 10.24), M_MAP, V(D, [0, 0.01, 0]), [-Math.PI / 2, 0, 0], false);
const PIN = grp(scene, V(D, [0, 0, 0])); ball(PIN, 0.22, mat('pin', {color: '#3a9a4a'}), [0, 0.55, 0], 14); cyl(PIN, 0, 0.17, 0.4, mat('pin', {}), [0, 0.22, 0], [Math.PI, 0, 0], 12);
const PINRING = [0, 1].map(() => mesh(scene, new THREE.TorusGeometry(0.4, 0.03, 6, 36), new THREE.MeshBasicMaterial({color: '#3a9a4a', transparent: true, opacity: 0.7, toneMapped: false}), V(D, [0, 0.05, 0]), [-Math.PI / 2, 0, 0], false));
const LINK = Array.from({length: 14}, () => ball(scene, 0.07, glow('#ffd860', 1.2), V(D, [0, -40, 0]), 6));
const BLOCK = rb(scene, 1.9, 1.6, 0.9, mat('blk', {color: '#b8a888'}), V(D, [1.25, 0.8, -3.6]), 0.05);   // a building that hides the owner
// ---------- E: a plain stage for the cat-and-signs shots uses A ----------

// ---------- shots ----------
let shots = [];
let DIST = 1.5;
function cam(o, p0, p1, l0, l1, k) { const l = mix(l0, l1, k), p = mix(p0, p1, k); camera.position.set(...V(o, l.map((v, i) => v + (p[i] - v) * DIST))); camera.lookAt(...V(o, l)); }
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
  shots.push({from, to, fade: o.fade, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); DIST = o.dist ?? 1.5; env(envName, set, o.sun); fn(t, k);
    ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); CUTS.forEach(m => { if (m.position.y > -40 && !m.userData.noFace) L.face(m); }); whip(t, this); }}); }
const bob = (t, f = 2, a = 0.02) => Math.sin(t * f) * a;
const at3 = (o, p) => V(o, p);
const doorAngle = a => { DOOR.rotation.y = a; };            // 0 closed, 1.4 wide open (swings inward, to the camera side)
const WALK = (t, f = 6) => t * f;
const showOutside = on => { OUTSIDE.visible = on; };

// 1. Hook: expectation — a melodramatic opera cat in the rainy window, spotlight, violin. Reality follows.
S(0, 1.4, A, 'night', (t, k) => {
  OUTSIDE.visible = true; doorAngle(0);
  SPOT.position.set(...V(A, [1.8, 1.9, -2.5])); SPOT.rotation.z = 0;
  RAIN.forEach((r, i) => { r.position.set(A[0] + 1.15 + (i % 10) * 0.15, 2.5 - ((t * 3 + i * 0.37) % 1) * 1.6, -2.87); });
  const flash = Math.max(0, Math.sin(t * 9)) * (t > 0.7 && t < 0.95 ? 1 : 0); hemi.intensity = 0.7 + flash * 1.4;
  cat(CAT, A, [1.8, 1.09, -2.6], {pose: 'paws', eyes: 'big', tilt: -12 + Math.sin(t * 5) * 3, tail: t * 4});
  view(A, [1.8,1.2,-2.6,3.4,0,0], [1.8,1.25,-2.6,3.0,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[0.6, 0.12, 0.25]]}, focusOn: () => V(A, [1.8, 1.6, -2.6]), whipOut: 1, fade: 0, dist: 1.0});
// 2. Reality: the cat is simply asleep on the sofa
S(1.4, 2.1, A, 'day', (t, k) => {
  OUTSIDE.visible = true; doorAngle(0); JUMPER.position.y = -20;
  cat(CAT, A, [-2.9, 0.5, -1.95], {pose: 'sleep', z: t * 0.7, tail: t * 2});
  view(A, [-2.9,0.65,-1.95,2.5,-25,12], [-2.9,0.62,-1.95,2.2,-25,12], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[1.8, 0.1, 0.25]]}, focusOn: () => V(A, [-2.9, 0.7, -1.95]), dist: 1.2});
// 3. The door clicks shut; the owner is gone
S(2.1, 3.2, A, 'day', (t, k) => {
  OUTSIDE.visible = t < 2.65; const open = 1.5 * (1 - smooth(at(t, 2.32, 2.62)));
  doorAngle(open);
  if (t < 2.3) { place(owner, A, [DOORX + 0.15, 0, DOORZ + 0.45 - 1.3 * at(t, 2.1, 2.3)]); L.act(owner, {face: 'happy', wave: 10 + Math.sin(t * 14) * 12, walk: t * 5}); }
  view(A, [-1.2,0.95,-2.8,3.8,10,0], [-1.2,0.95,-2.8,3.1,10,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[2.6, 0.1, 0.2]]}, focusOn: () => V(A, [-1.2, 1.0, -2.8]), dist: 1.2});
// 3b. She doesn't even look up (eyes closed on the sofa)
S(3.2, 4.3, A, 'day', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [-2.9, 0.5, -1.95], {pose: 'sit', eyes: 'closed', tilt: Math.sin(t * 3) * 3, tail: t * 2 + 1});
  view(A, [-2.9,0.8,-1.95,2.7,-20,8], [-2.9,0.8,-1.95,2.4,-20,8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-2.9, 0.8, -1.95]), dist: 1.2, whipIn: 1});
// 4. "Doesn't even look up. Allegedly."
S(4.3, 6.0, A, 'day', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [-1.1, 0, -2.2], {pose: 'sit', eyes: t < 4.8 ? 'smug' : 'big', tilt: Math.sin(t * 3) * 4, tail: t * 9 + 2});
  view(A, [DOORX+0.1,0.4,-2.2,1.9,15,5], [DOORX+0.1,0.42,-2.2,1.6,15,5], smooth(k));
}, {zoom: {start: 1.0, punches: [[4.9, 0.18, 0.22]]}, focusOn: () => V(A, [-1.1, 0.7, -2.2]), dist: 1.1, whipIn: 0});
// 5. Scientists: the strange room
S(6.0, 8.0, B, 'lab', (t, k) => {
  cat(CATB, B, [0.9, 0, -1.0], {pose: 'sit', eyes: 'big', tilt: bob(t, 1.3, 6), tail: t * 2});
  place(sci, B, [1.9, 0, -0.9]); L.act(sci, {face: 'smirk', blink: t % 2 < 0.1, wave: -6});
  view(B, [1.4,0.5,-1.0,3.8,0,3], [1.4,0.5,-1.0,3.3,0,3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(B, [0.6, 0.8, -1.0]), dist: 1.2, whipIn: 1});
// 6. Cat and owner in the room; the owner leaves for two minutes
S(8.0, 12.0, B, 'lab', (t, k) => {
  const leaving = at(t, 10.0, 11.0);
  cat(CATB, B, [0.5, 0, -1.0], {pose: 'sit', eyes: leaving > 0.5 ? 'big' : 'happy', tilt: leaving > 0.3 ? -6 : 0, tail: t * 2});
  BDOOR.rotation.y = 1.3 * smooth(at(t, 10.3, 10.8)) * (t < 11.4 ? 1 : 1 - smooth(at(t, 11.4, 11.9)));
  if (t < 11.0) { place(owner, B, [-0.5 + 3.4 * smooth(leaving), 0, -1.2 - 0.9 * smooth(leaving)]); L.act(owner, {face: 'happy', walk: leaving > 0 && leaving < 1 ? t * 6 : undefined, wave: leaving > 0.7 ? 20 : undefined}); }
  view(B, [0.5,0.5,-1.0,4.4,0,3], [0.6,0.5,-1.0,4.0,0,3], smooth(k));
}, {zoom: {start: 1.0, punches: [[10.5, 0.14, 0.3]]}, focusOn: () => V(B, [0.0, 0.8, -1.0]), dist: 1.2});
// 7. Same test for babies
S(12.0, 14.3, B, 'lab', (t, k) => {
  place(baby, B, [-0.35, 0, -0.9]); L.act(baby, {face: t % 3 < 0.2 ? 'shock' : 'happy', wave: Math.sin(t * 6) * 18});
  place(owner, B, [0.7, 0, -1.3]); L.act(owner, {face: 'happy'});
  cat(CATB, B, [-1.1, 0, -1.0], {pose: 'sit', eyes: 'happy', tail: t * 2});
  view(B, [-0.05,0.5,-1.0,4.2,0,3], [-0.05,0.5,-1.0,3.8,0,3], smooth(k));
}, {zoom: {start: 1.0, punches: [[12.9, 0.15, 0.25]]}, focusOn: () => V(B, [-0.3, 0.5, -0.9]), dist: 1.2});
// 8. Hearing chart: cat 85, you 20
S(14.3, 18.0, C, 'chart', (t, k) => {
  const hc = 2.6 * smooth(at(t, 14.7, 15.8)), hh = 0.61 * smooth(at(t, 16.9, 17.5));
  BARC.scale.y = Math.max(0.01, hc); BARH.scale.y = Math.max(0.01, hh);
  cat(CAT, C, [-0.6, hc, -1.0], {pose: 'sit', eyes: t > 15.5 ? 'happy' : 'big', tilt: 8 * Math.sin(t * 4)});
  place(owner, C, [0.7, hh, -1.0]); L.act(owner, {face: t > 17.3 ? 'tired' : 'happy'});
  view(C, [0.05,1.35,-1.0,5.6,0,0], [0.05,1.4,-1.0,5.2,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[15.0, 0.12, 0.3], [17.2, 0.1, 0.25]]}, focusOn: () => V(C, [-0.5, 1.6, -1.0]), dist: 1.0, whipIn: 1});
BARC.userData.s = 1;
// 9. The house she hears: sound labels pop around the dusk room
S(18.0, 20.3, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [0.2, 0, -0.3], {pose: 'sit', eyes: 'big', tilt: -8 * Math.sin(t * 2.5), tail: t * 3});
  const spots = [[1.6, 1.1, -1.8], [0.4, 2.5, -2.85], [2.0, 1.3, -2.7], [-0.9, 1.6, -2.85]];
  SND.forEach((p, i) => { const t0 = 18.3 + i * 0.5; if (t > t0) { p.position.set(...V(A, [spots[i][0], spots[i][1] + 0.25 * at(t, t0, t0 + 0.4), spots[i][2] + 0.3])); p.scale.setScalar(0.5 + 0.5 * Math.min(1, (t - t0) * 6)); } });
  RINGS.forEach((r, i) => { const s = spots[i % 4], ph = ((t - 18.3 - (i % 4) * 0.5) * 1.1 + Math.floor(i / 4) * 0.4); if (ph > 0) { const q = ph % 1; r.position.set(...V(A, [s[0], s[1], s[2] + 0.05])); r.scale.setScalar(0.5 + q * 2.4); r.material.opacity = 0.8 * (1 - q); } });
  view(A, [0.9,0.75,-0.8,4.8,0,0], [0.9,0.8,-0.8,4.3,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[18.5, 0.1, 0.25]]}, focusOn: () => V(A, [0.2, 0.7, -0.3]), dist: 1.0});
// 10. She tells your voice from a stranger's
S(20.3, 23.0, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  const toOwner = t < 21.3;
  cat(CAT, A, [0.0, 0, -0.5], {pose: 'sit', eyes: t < 20.9 ? 'big' : (t < 21.9 ? 'love' : 'shock'), tilt: toOwner ? -10 : 8, tail: t * (toOwner ? 7 : 1)});
  place(owner, A, [-0.95, 0, -0.9]); L.act(owner, {face: 'happy'});
  place(stranger, A, [0.95, 0, -0.9]); L.act(stranger, {face: 'smirk'});
  HIB.position.set(...V(A, [-0.9, 2.2, -0.8])); HEB.position.set(...V(A, [0.9, 2.3, -0.8]));
  HIB.scale.setScalar(toOwner || t > 21.9 ? 1 : 0.8); HEB.scale.setScalar(t > 21.3 ? 1 : 0.0001);
  view(A, [0.0,0.45,-0.8,4.8,0,0], [0.0,0.45,-0.8,4.3,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[21.3, 0.12, 0.25]]}, focusOn: () => V(A, [0, 0.5, -0.6]), dist: 1.1});
// 11. "Listening." — the cat at the closed door at dusk, slow push to the ear
S(23.0, 25.7, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [DOORX + 0.1, 0, -2.2], {pose: 'sit', eyes: 'big', tilt: -14 * smooth(at(t, 23.2, 24.0)), tail: t * 1.2});
  view(A, [DOORX+0.1,0.4,-2.2,1.9,20,5], [DOORX+0.1,0.5,-2.2,1.3,20,5], ease(k));
}, {zoom: {start: 1.0, creep: 0.12}, focusOn: () => V(A, [DOORX + 0.1, 0.6, -2.2]), dist: 1.0, whipIn: 0});
// 12. "She doesn't need to see you": eyes closed, no-eye sign
S(25.7, 28.5, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [DOORX + 0.1, 0, -2.2], {pose: 'sit', eyes: 'closed', tilt: -10, tail: t * 1.2});
  NOEYE.position.set(...V(A, [DOORX + 0.9, 1.15 + bob(t, 3, 0.03), -2.0])); NOEYE.scale.setScalar(0.6 + 0.4 * Math.min(1, (t - 26.7) * 5 > 0 ? (t - 26.7) * 5 : 0));
  view(A, [DOORX+0.4,0.75,-2.2,2.3,-20,5], [DOORX+0.4,0.75,-2.2,2.0,-20,5], smooth(k));
}, {zoom: {start: 1.0, punches: [[27.7, 0.12, 0.25]]}, focusOn: () => V(A, [DOORX + 0.1, 0.6, -2.2]), dist: 1.0});
// 13. The mental map: the owner walks away on the street, the cat's attention follows
const CATM = cut(drawCat, {fur: 'ginger', collar: true}, 1.2);
S(28.5, 33.4, D, 'map', (t, k) => {
  const u = at(t, 29.0, 33.0), px = 1.4 + u * 1.6, pz = 3.0 - u * 6.2;                // the owner walks up the street
  const pxs = 1.25, pzs = -1.3 - 3.9 * smooth(at(u, 0.2, 1));                                                 // street is at x≈+1.2..+2.4 on the map plane
  const pxw = 0.3 + 0.95 * smooth(at(u, 0, 0.2)); PIN.position.set(D[0] + pxw, 0, D[2] + pzs);
  PINRING.forEach((r, i) => { const q = ((t * 0.9 + i * 0.5) % 1); r.position.set(D[0] + pxw, 0.05, D[2] + pzs); r.scale.setScalar(0.5 + q * 1.8); r.material.opacity = 0.7 * (1 - q); });
  cat(CATM, D, [-2.8, 0, -1.0], {pose: 'sit', eyes: 'big', tilt: -10 + 12 * u});
  for (let i = 0; i < LINK.length; i++) { const q = i / (LINK.length - 1); LINK[i].position.set(D[0] + -2.4 + (pxw + 2.4) * q, 0.12 + 0.35 * Math.sin(q * Math.PI) + 0.02 * Math.sin(t * 8 + i), D[2] + -1.0 + (pzs + 1.0) * q); LINK[i].scale.setScalar(0.7 + 0.5 * Math.sin(t * 6 - i * 0.7) ** 2); }
  BLOCK.visible = true;
  view(D, [-0.8,0.3,-1.2,11.5,0,58], [-0.8,0.3,-1.4,10.5,0,58], smooth(k));
}, {zoom: {start: 1.0, punches: [[28.6, 0.1, 0.3]]}, focusOn: () => V(D, [0, 0.4, 0]), dist: 0.9, whipIn: 1});
// 14. "So the house isn't empty": the whole cosy room, the cat in the middle
S(33.4, 35.1, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  cat(CAT, A, [0.2, 0, -0.5], {pose: 'sit', eyes: 'happy', tilt: 4 * Math.sin(t * 2), tail: t * 2});
  view(A, [0.2,0.6,-0.8,5.6,0,0], [0.2,0.6,-0.8,5.0,0,0], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0.2, 0.5, -0.5]), dist: 1.0, whipIn: 0});
// 15. "The place where you just were": footprints and the jumper; the cat curls on it
S(35.1, 37.4, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  FOOT.forEach((f, i) => { const tt = 35.3 + i * 0.22; if (t > tt) { f.position.set(...V(A, [DOORX - 0.15 * i - 0.1, 0.02, -2.2 + i * 0.2])); f.scale.set(0.8, 1.2, 1); } });
  JUMPER.position.set(...V(A, [-2.9, 0.48, -1.95])); JUMPER.rotation.set(0, 0.3, 0);
  STEAM.forEach((s, i) => { const q = ((t * 0.5 + i / 4) % 1); s.position.set(...V(A, [1.35 + Math.sin(q * 6 + i) * 0.03, 0.72 + q * 0.4, -1.55])); s.scale.setScalar(1 - q * 0.5); });
  cat(CAT, A, [-2.9, 0.53, -1.95], {pose: 'loaf', eyes: t < 36.0 ? 'big' : 'closed', tail: t * 1.5});
  view(A, [-2.5,0.65,-1.9,3.4,0,2], [-2.7,0.6,-1.9,3.0,0,2], smooth(k));
}, {zoom: {start: 1.0, punches: [[36.2, 0.12, 0.3]]}, focusOn: () => V(A, [-2.9, 0.7, -1.95]), dist: 1.1});
// 16. "And nobody explained back soon" (flashback: the owner waves from the doorway, the cat tilts its head)
S(37.4, 39.4, A, 'day', (t, k) => {
  OUTSIDE.visible = true; doorAngle(1.5);
  place(owner, A, [DOORX + 0.15, 0, DOORZ + 0.55]); L.act(owner, {face: 'happy', wave: 14 + Math.sin(t * 12) * 12});
  BUBBLE.position.set(...V(A, [DOORX + 0.8, 2.3, DOORZ + 0.8]));
  const q = t > 38.4; if (q) { BUBBLE.position.y = -40; QMARK.position.set(...V(A, [-0.6, 1.2, -1.6])); }
  cat(CAT, A, [-0.8, 0, -1.7], {pose: 'sit', eyes: q ? 'big' : 'happy', tilt: q ? 18 : 0, tail: t * 2});
  view(A, [-0.8,0.7,-2.0,4.3,10,0], [-0.8,0.7,-2.0,3.9,10,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[38.5, 0.12, 0.25]]}, focusOn: () => V(A, [-0.6, 0.6, -1.9]), dist: 1.0, whipIn: 1});
// 17. Two minutes, two weeks: the cat can't tell
S(39.4, 42.5, A, 'chart', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  SIGN2M.position.set(...V(A, [-0.5, 1.6, -0.6])); SIGNW.position.set(...V(A, [0.5, 1.6, -0.6]));
  SIGN2M.scale.setScalar(0.55 + 0.04 * Math.sin(t * 6)); SIGNW.scale.setScalar(t > 40.6 ? 0.6 + 0.08 * Math.max(0, Math.sin((t - 40.6) * 5)) : 0.55);
  cat(CAT, A, [0.0, 0, -0.5], {pose: 'sit', eyes: t > 41.3 ? 'shock' : 'big', tilt: 10 * Math.sin(t * 2.2), mouth: t > 41.3 ? 'open' : undefined});
  view(A, [0.0,0.6,-0.5,4.6,0,0], [0.0,0.6,-0.5,4.2,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[40.9, 0.12, 0.25]]}, focusOn: () => V(A, [0.0, 0.7, -0.5]), dist: 1.1, whipIn: 1});
// 18. "Cats. Masters of pretending not to care": sitting by the door, whistling, "NOT WAITING"
S(42.5, 45.6, A, 'dusk', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  NOTE.position.set(...V(A, [DOORX + 0.62, 0.55, DOORZ + 0.2])); NOTE.rotation.z = 0.12;
  const yawn = t > 44.2 && t < 45.0;
  cat(CAT, A, [DOORX + 0.1, 0, -2.2], {pose: 'sit', eyes: yawn ? 'closed' : 'smug', mouth: yawn ? 'open' : undefined, tilt: 4 * Math.sin(t * 1.5) + (t > 43.4 ? 10 : 0), tail: t * 2});
  view(A, [DOORX+0.3,0.4,-2.2,2.0,15,5], [DOORX+0.3,0.45,-2.2,1.7,15,5], smooth(k));
}, {zoom: {start: 1.0, punches: [[43.0, 0.12, 0.25]]}, focusOn: () => V(A, [DOORX + 0.1, 0.6, -2.2]), dist: 1.0, whipIn: 0});
// 19. A key turns
S(45.6, 47.2, A, 'dusk', (t, k) => {
  OUTSIDE.visible = t > 46.6; doorAngle(1.5 * smooth(at(t, 46.7, 47.2)));
  KEY.rotation.z = -1.4 * smooth(at(t, 45.8, 46.4)); KEY.position.set(...V(A, [DOORX + 0.38, 0.86, DOORZ + 0.16]));
  cat(CAT, A, [DOORX + 0.1, 0, -2.0], {pose: 'sit', eyes: t > 46.5 ? 'love' : 'big', tilt: -8, tail: t * (t > 46.5 ? 8 : 1.5)});
  view(A, [DOORX+0.2,0.7,-2.6,1.9,10,3], [DOORX+0.3,0.65,-2.5,1.5,10,3], smooth(k));
}, {zoom: {start: 1.0, punches: [[46.0, 0.14, 0.2]]}, focusOn: () => V(A, [DOORX + 0.3, 0.85, -2.3]), dist: 1.0, whipIn: 0});
// 20. She relaxes and goes back to exploring
S(47.2, 50.3, A, 'warm', (t, k) => {
  OUTSIDE.visible = true; doorAngle(1.5); BAG.position.set(...V(A, [1.2, 0, -0.8]));
  const u = smooth(at(t, 47.3, 48.3));
  place(owner, A, [DOORX + 0.3 + u * 0.9, 0, DOORZ + 0.5 + u * 1.2]); L.act(owner, {face: 'happy', walk: u > 0 && u < 1 ? t * 6 : undefined});
  const w = at(t, 48.4, 49.6);
  cat(CAT, A, [mix([DOORX + 0.3], [0.6], smooth(w))[0], 0, mix([-2.0], [-0.6], smooth(w))[0]], {pose: w > 0 && w < 1 ? 'walk' : 'sit', step: t * 9, eyes: 'happy', tail: t * 5});
  view(A, [-0.1,0.55,-1.3,5.0,0,0], [-0.1,0.55,-1.3,4.5,0,0], smooth(k));
}, {zoom: {start: 1.0, punches: [[47.8, 0.12, 0.25]]}, focusOn: () => V(A, [0.2, 0.6, -0.8]), dist: 1.1});
// 21. "They were secure. They knew you'd come." — the cat on the owner's lap on the sofa
S(50.3, 53.0, A, 'warm', (t, k) => {
  OUTSIDE.visible = false; doorAngle(0);
  place(owner, A, [-1.5, 0, -1.0]); L.act(owner, {face: 'happy', reach: V(A, [-2.6, 0.85, -1.9])});
  cat(CAT, A, [-2.8, 0.5, -1.95], {pose: 'loaf', eyes: 'closed', tail: t * 2});
  STEAM.forEach((s, i) => { const q = ((t * 0.5 + i / 4) % 1); s.position.set(...V(A, [1.35 + Math.sin(q * 6 + i) * 0.03, 0.72 + q * 0.4, -1.55])); s.scale.setScalar(1 - q * 0.5); });
  view(A, [-2.2,0.85,-1.5,3.6,5,5], [-2.2,0.85,-1.5,3.2,5,5], smooth(k));
}, {zoom: {start: 1.0, punches: [[51.5, 0.12, 0.3]]}, focusOn: () => V(A, [-2.8, 0.9, -1.9]), dist: 1.0});
// 22. Loop: the owner leaves again, the door clicks (the cat quietly turns to the door)
S(53.0, 55.3, A, 'day', (t, k) => {
  OUTSIDE.visible = t < 55.0; doorAngle(1.5 * (1 - smooth(at(t, 54.5, 55.05))));
  if (t < 54.9) { place(owner, A, [DOORX + 0.2, 0, DOORZ + 0.35]); L.act(owner, {face: 'happy', wave: 12 + Math.sin(t * 12) * 14}); }
  cat(CAT, A, [-1.0, 0, -1.6], {pose: 'sit', eyes: t < 54.0 ? 'happy' : 'big', tilt: t > 54.0 ? -10 : 0, tail: t * 2});
  view(A, [-0.9,0.6,-2.0,4.3,0,0], [-0.9,0.6,-2.0,3.9,0,0], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.8, 0.8, -1.9]), dist: 1.1, whipIn: 1, fade: 0.25});

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.1, lines: [['SHE KNOWS', '#ffffff'], ['WHERE', '#ffffff'], ['YOU ARE', '#e6b543']]};
const STAMPS = [{t: 4.9, to: 6.0, text: 'ALLEGEDLY', words: ['Allegedly.']}, {t: 48.0, to: 50.2, text: '2 IN 3', words: ['three']}, {t: 26.1, to: 28.5, text: 'NO NEED TO SEE', words: ['trick.']}];
const LABELS = [
  {from: 6.5, to: 8.0, text: '2019', sub: 'THE TEST', at: () => V(B, [1.6, 2.0, -0.9])},
  {from: 12.6, to: 14.2, text: 'BABIES', sub: 'SAME TEST', at: () => V(B, [-0.3, 0.9, -0.9])},
  {from: 28.7, to: 31.0, text: 'JAPAN', sub: '2021 STUDY', at: () => V(D, [-2.8, 1.0, -1.0])},
  {from: 31.6, to: 33.3, text: 'OUT OF SIGHT', sub: 'STILL TRACKED', at: () => V(D, [1.25, 1.2, -3.0])},
];
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.6) skip.add(i); }); });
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
  if (t >= HOOK.to) return; const size = Math.round(W * 0.115), pop = Math.min(1, t / 0.12);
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
    let bx = Math.min(W * 0.85 - tw, Math.max(W * 0.05, x - tw / 2)), by = Math.max(H * 0.12, y - 260 * q);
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

// collision check (make_chk.mjs calls window.chkAll())
function _chk(t) {
  const out = [], meshes = []; scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || CUTS.includes(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry', 'TorusGeometry'].includes(gt)) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 30) return; meshes.push([m, bb]); });
  const cam3 = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam3)) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of [...ALL, ...CUTS]) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.6, w = h * 0.12, d = h * 0.05;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 11) continue;
      out.push((NAMES.get(p) || 'cat') + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  return [...new Set(out)];
}
window.chkAll = () => { const res = []; for (let t = 0.1; t < SEC; t += 0.25) { const i = shots.findIndex(s => t < s.to); const s = shots[i < 0 ? shots.length - 1 : i]; world(t); s.camera(t, at(t, s.from, s.to)); const c = _chk(t); if (c.length) res.push(t.toFixed(2) + ' ' + c.join(' | ')); } return res; };
function world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
