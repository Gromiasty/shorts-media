// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const king = pp('king', {...BASE, seed: 31, top: '#7a2a9a', topShade: '#5c1e76', hair: '#2a1a12', face: 'smirk', cap: {type: 'persian', color: '#e6b543'}}, 0.95);
const cook = pp('cook', {...BASE, seed: 32, top: '#f4efe0', topShade: '#d6cfb8', hair: '#3a2416', face: 'tired', cap: {type: 'hood', color: '#f4efe0'}}, 0.85);
const servant = pp('servant', {...BASE, seed: 33, top: '#2f8a6a', topShade: '#226a50', hair: '#2a2018', face: 'happy', cap: {type: 'persian', color: '#d8c8a0'}}, 0.85);
const eng = pp('engineer', {...BASE, seed: 34, top: '#2f5fa0', topShade: '#244a80', hair: '#d8d4cc', face: 'smirk', cap: {type: 'persian', color: '#c9894a'}, glasses: false}, 0.95);
const wk = [['#a8703c', '#845628', '#2a2018', 'happy'], ['#c4553a', '#9c3f28', '#5a3a22', 'tired'], ['#4a7a4a', '#385e38', '#2a2018', 'happy'], ['#d88a2a', '#b06c1c', '#3a2416', 'tired']]
  .map(([t, s, h, f], i) => pp('worker' + i, {...BASE, seed: 40 + i, top: t, topShade: s, hair: h, face: f, cap: i % 2 ? {type: 'hood', color: t} : undefined}, 0.85));
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];
const D = [0, 0, 0], W2 = [300, 0, 0], I = [600, 0, 0], K = [-300, 0, 0], MX = [900, 0, 0];
const beam = (m, a, b, r) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.scale.set(r, len, r); };

// ---------- the desert (set D) ----------
plane(D, 160, 120, M_SAND, 0);
{ // dunes and mountains behind
  const dm = mat('dune', {color: '#e3c88c'}), dm2 = mat('dune2', {color: '#d6b878'});
  [[-30, -26, 9, 1], [-12, -34, 12, 2], [14, -30, 11, 1], [34, -24, 8, 2], [-44, -16, 7, 1], [48, -12, 6, 2]].forEach(([x, z, r, k]) => { const b = ball(scene, r, k === 1 ? dm : dm2, [x, -r * 0.55, z], 18); b.scale.set(1.7, 0.7, 1.2); });
  P.mountain(scene, [-18, 0, -52], 14, 12, '#9aa6b2', true); P.mountain(scene, [16, 0, -56], 16, 15, '#8e9aa8', true); P.mountain(scene, [40, 0, -46], 10, 9, '#a2aab4', true); }
function cactus(parent, at, s = 1) { const g = grp(parent, at, [0, 0, 0], s), gm = mat('cact', {color: '#5a9a52'});
  cyl(g, 0.16, 0.18, 1.1, gm, [0, 0.55, 0], [0, 0, 0], 10); cyl(g, 0.1, 0.1, 0.5, gm, [-0.3, 0.7, 0], [0, 0, PI / 2], 8); cyl(g, 0.1, 0.1, 0.4, gm, [-0.5, 0.9, 0], [0, 0, 0], 8); cyl(g, 0.1, 0.1, 0.4, gm, [0.3, 0.55, 0], [0, 0, PI / 2], 8); cyl(g, 0.1, 0.1, 0.35, gm, [0.5, 0.75, 0], [0, 0, 0], 8); return g; }
for (const [x, z, s] of [[-9, 6, 1.1], [10, 7, 1.0], [-14, 1, 0.9], [15, 2, 1.1], [-5, 10, 0.8]]) cactus(scene, [x, 0, z], s);
for (const [x, z] of [[-12, 9], [12, 11], [6, 14], [-8, 13]]) P.rock(scene, [x, 0.1, z], 1.0, '#b99d70');
// adobe houses far away
{ const am = mat('adobe', {color: '#d6b88a'}); [[-20, -14, 2.2], [-17, -17, 3.0], [-23, -18, 2.6], [22, -16, 2.4], [26, -13, 1.9]].forEach(([x, z, h]) => { rb(scene, 2.6, h, 2.4, am, [x, h / 2, z], 0.1); rb(scene, 0.6, 0.9, 0.05, mat('adoD', {color: '#4a3220'}), [x, 0.45, z + 1.22], 0.01); }); }
// the yakhchal
function yakhchal(parent, at, s = 1) {
  const g = grp(parent, at, [0, 0, 0], s), r = y => 4.4 - (y - 0.5) / 8.5 * 3.85, dk = mat('adobeD', {color: '#3a2a20'}), band = mat('bandM', {color: '#c4a06a'});
  cyl(g, 4.75, 5.0, 0.5, M_SAROOJ, [0, 0.25, 0], [0, 0, 0], 40); cyl(g, 0.55, 4.4, 8.5, M_SAROOJ, [0, 4.75, 0], [0, 0, 0], 40);
  for (const y of [2.2, 4.2, 6.2, 8.0]) cyl(g, r(y) + 0.07, r(y) + 0.1, 0.16, band, [0, y, 0], [0, 0, 0], 40);
  cyl(g, 0.75, 0.66, 0.4, band, [0, 9.2, 0], [0, 0, 0], 20); cyl(g, 0.42, 0.42, 0.12, dk, [0, 9.42, 0], [0, 0, 0], 16);
  const zf = r(1.2);   // door at the front (+z)
  rb(g, 1.9, 2.5, 0.34, band, [0, 1.25, zf + 0.04], 0.05); rb(g, 1.5, 2.1, 0.3, dk, [0, 1.15, zf + 0.12], 0.04); cyl(g, 0.75, 0.75, 0.3, dk, [0, 2.2, zf + 0.12], [PI / 2, 0, 0], 16);
  for (const [a, y] of [[0.9, 4.4], [-0.9, 4.4], [0, 6.6], [2.2, 3.0], [-2.2, 3.0]]) { const rr = r(y) + 0.02; rb(g, 0.28, 0.6, 0.12, dk, [Math.sin(a) * rr, y, Math.cos(a) * rr], 0.02, [0, a, 0]); }
  const closed = panel(g, sign([['CLOSED', '#cf3b2c', 96]], {w: 512, h: 160, bg: '#f6efdc', size: 96}), 1.3, 0.4, [0, 1.8, zf + 0.3], [0, 0, 0]); closed.visible = false;
  g.userData = {closed, door: zf, top: 9.4}; return g;
}
const YK = yakhchal(scene, V(D, [0, 0, -2]), 1);
const YD = V(D, [0, 0, -2 + YK.userData.door + 0.4]);   // in front of the door
// sun (decal with a face) and its ray
const SUN = decal(SUN_TEX.cool, 2.6, 2.6), SUNS = decal(SUN_TEX.sweat, 2.6, 2.6);
const BEAM = cyl(scene, 0.06, 0.06, 1, glow('#ffe27a', 1.2), [0, HIDE, 0], [0, 0, 0], 8);
MOVERS.push(() => { hideAt(SUN, SUNS, BEAM); });
const sunAt = (p, mode, sc = 1) => { const s = mode === 'sweat' ? SUNS : SUN; s.position.set(...p); s.scale.setScalar(sc); s.quaternion.copy(camera.quaternion); };
// the ice cube character
const CUBE = grp(scene, [0, HIDE, 0]); const cubeBody = rb(CUBE, 0.9, 0.9, 0.9, M_ICE, [0, 0.45, 0], 0.1);
const CUBEF = {cool: decal(CUBE_FACE.cool, 0.8, 0.8), plain: decal(CUBE_FACE.plain, 0.8, 0.8)};
const PUDDLE = cyl(scene, 1, 1, 0.03, mat('puddle', {color: '#7fc8f0'}), [0, HIDE, 0], [0, 0, 0], 28);
MOVERS.push(() => { CUBE.position.y = HIDE; hideAt(CUBEF.cool, CUBEF.plain, PUDDLE); });
const cubeAt = (p, face = 'cool', sy = 1) => { CUBE.position.set(...p); CUBE.scale.set(1 + (1 - sy) * 0.6, Math.max(0.05, sy), 1 + (1 - sy) * 0.6); const f = CUBEF[face]; f.position.set(p[0], p[1] + 0.45 * sy, p[2] + 0.5); f.scale.set(1, Math.max(0.1, sy), 1); f.quaternion.copy(camera.quaternion); };
const WISP = []; for (let i = 0; i < 12; i++) WISP.push(decal(wispTex, 1, 1));
MOVERS.push(() => { hideAt(...WISP); });
const wisps = (t, o, n = 8, h = 1.8, rgb = '#ffffff', size = 0.7, spread = 0.5) => WISP.forEach((w, i) => { if (i >= n) { w.position.y = HIDE; return; } const q = (t * 0.8 + i / n) % 1; w.material.color.set(rgb);
  w.position.set(o[0] + Math.sin(i * 4.3) * spread, o[1] + q * h, o[2] + Math.cos(i * 2.7) * spread * 0.5); w.scale.setScalar(size * (0.5 + q)); w.material.opacity = 0.8 * (1 - q); w.quaternion.copy(camera.quaternion); });
// thermometer
const THERM = grp(scene, [0, HIDE, 0]); rb(THERM, 0.5, 3.2, 0.2, mat('thB', {color: '#f6efdc'}), [0, 1.6, 0], 0.08); ball(THERM, 0.4, mat('thBulb', {color: '#cf3b2c'}), [0, 0.3, 0.06], 12);
const THM = rb(THERM, 0.14, 1, 0.1, glow('#e0342c', 1.0), [0, 0.3, 0.1], 0.03); for (let i = 0; i < 8; i++) rb(THERM, 0.24, 0.04, 0.05, mat('thT', {color: '#2a2320'}), [0.05, 0.6 + i * 0.32, 0.1], 0.005);
MOVERS.push(() => { THERM.position.y = HIDE; });
// no fridge / no electricity props
const FRIDGE = grp(scene, [0, HIDE, 0]); rb(FRIDGE, 1.3, 2.4, 1.1, mat('fridge', {color: '#e8eef2'}), [0, 1.2, 0], 0.12); rb(FRIDGE, 1.26, 0.04, 1.1, mat('fridgeL', {color: '#aab6bf'}), [0, 1.55, 0.01], 0.01); rb(FRIDGE, 0.08, 0.7, 0.1, mat('fridgeH', {color: '#8e98a4'}), [0.5, 1.9, 0.6], 0.03); rb(FRIDGE, 0.08, 0.5, 0.1, mat('fridgeH', {}), [0.5, 1.0, 0.6], 0.03);
const NOX = decal(tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#cf3b2c'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 30); g.lineTo(226, 226); g.moveTo(226, 30); g.lineTo(30, 226); g.stroke(); }), 1.8, 1.8);
const PLUG = grp(scene, [0, HIDE, 0]); rb(PLUG, 0.7, 0.5, 0.4, mat('plugB', {color: '#2a2a30'}), [0, 0.25, 0], 0.08); for (const x of [-0.14, 0.14]) rb(PLUG, 0.06, 0.3, 0.06, mat('plugP', {color: '#c9c9d0'}), [x, 0.65, 0], 0.01); rb(PLUG, 0.1, 1.2, 0.1, mat('plugC', {color: '#2a2a30'}), [0, -0.3, 0], 0.03);
const NOX2 = decal(NOX.material.map, 1.4, 1.4);
MOVERS.push(() => { hideAt(FRIDGE, NOX, PLUG, NOX2); });
// the dessert (faloodeh) and a spoon
const DESSERT = grp(scene, [0, HIDE, 0]); cyl(DESSERT, 0.28, 0.18, 0.2, mat('bowl', {color: '#f4efe0'}), [0, 0.1, 0], [0, 0, 0], 20);
{ const nm = mat('noodle', {color: '#f8f4ec'}); const m = ball(DESSERT, 0.27, nm, [0, 0.22, 0], 14); m.scale.set(1, 0.55, 1); ball(DESSERT, 0.05, mat('cherry', {color: '#cf3b2c'}), [0, 0.38, 0], 8); cyl(DESSERT, 0.012, 0.012, 0.4, mat('spoonM', {color: '#c9c9d0'}), [0.12, 0.45, 0], [0, 0, -0.5], 6); }
MOVERS.push(() => { DESSERT.position.y = HIDE; });
// the year board
const YEAR = panel(scene, sign([['400 BC', '#2a2320', 130]], {w: 512, h: 192, bg: '#e6b543', size: 130}), 1.8, 0.68, [0, HIDE, 0], [0, 0, 0]);
MOVERS.push(() => { hideAt(YEAR); });

// ---------- the winter pools (set W) ----------
plane(W2, 120, 90, M_SNOWG, 0);
const WWALL = grp(scene, V(W2, [0, 0, -2])); rb(WWALL, 30, 8.0, 1.2, M_SAROOJ, [0, 4.0, 0], 0.08); for (let x = -14; x <= 14; x += 2) rb(WWALL, 1.0, 0.7, 0.9, M_SAROOJ, [x, 8.3, 0], 0.05);
const POOLS = [], ICES = [];
for (const [i, z] of [[0, 3.6], [1, 7.4], [2, 11.2]]) { const pg = grp(scene, V(W2, [0, 0, z])); rb(pg, 24, 0.28, 3.0, M_EARTH, [0, 0.14, 0], 0.04);
  const wp = mesh(pg, new THREE.PlaneGeometry(23.2, 2.4), M_WATER, [0, 0.29, 0], [-PI / 2, 0, 0], false); POOLS.push(wp);
  const ic = rb(pg, 23.2, 0.01, 2.4, M_ICE, [0, 0.3, 0], 0.005); ICES.push(ic); pg.userData.i = i; }
function freeze(k) { ICES.forEach(ic => { ic.scale.y = Math.max(1, k * 12); ic.position.y = 0.3 + 0.05 * k; ic.visible = k > 0.02; ic.scale.x = Math.max(0.05, Math.min(1, k * 1.5)); }); }
for (const [x, z] of [[-10, -6], [-4, -8], [8, -7], [12, -5]]) P.pine(scene, V(W2, [x, 0, z]), 0.8, true);
for (const [x, z, s] of [[-16, 6, 1], [16, 9, 1], [-18, 12, 1.1]]) cactus(scene, V(W2, [x, 0, z]), s);
P.mountain(scene, V(W2, [-20, 0, -40]), 14, 12, '#a6b4c2', true); P.mountain(scene, V(W2, [20, 0, -44]), 16, 14, '#9eacbc', true);
const STRAWB = []; for (let i = 0; i < 4; i++) STRAWB.push(rb(scene, 1.6, 0.5, 0.8, M_STRAW, V(W2, [-9 + i * 5, 0.25, 14.4]), 0.15));
const MOON = ball(scene, 1.2, glow('#fff3c8', 1.3), V(W2, [-8, 14, -10]), 16);
const STARS = []; for (let i = 0; i < 14; i++) STARS.push(decal(sparkleTex, 0.35, 0.35));
MOVERS.push(() => { hideAt(...STARS); });
const FLAKES = []; for (let i = 0; i < 24; i++) FLAKES.push(decal(snowFlakeTex, 0.14, 0.14));
MOVERS.push(() => { hideAt(...FLAKES); });
const snow = (t, o, n = 24, area = 6, h = 6) => FLAKES.forEach((f, i) => { if (i >= n) { f.position.y = HIDE; return; } const q = (t * 0.35 + i / n) % 1; f.position.set(o[0] + Math.sin(i * 5.7) * area + Math.sin(t * 1.3 + i) * 0.2, o[1] + h * (1 - q), o[2] + Math.cos(i * 3.1) * area * 0.6); f.quaternion.copy(camera.quaternion); });
const HEATA = []; for (let i = 0; i < 8; i++) { const d = decal(arrowUpTex, 0.5, 0.67); d.material.color.set('#ff7a4a'); HEATA.push(d); }
MOVERS.push(() => { hideAt(...HEATA); });
const heatUp = (t, o, n = 8) => HEATA.forEach((a, i) => { if (i >= n) { a.position.y = HIDE; return; } const q = (t * 0.55 + i / n) % 1; a.position.set(o[0] + (i - n / 2) * 2.2 + Math.sin(i * 7) * 0.5, o[1] + q * 5, o[2] + Math.cos(i * 2.2) * 2.5); a.material.opacity = 1 - q * 0.7; a.quaternion.copy(camera.quaternion); });
// ice blocks for cutting / carrying
const BLK = []; for (let i = 0; i < 6; i++) BLK.push(rb(scene, 0.7, 0.45, 0.45, M_ICE, [0, HIDE, 0], 0.06));
MOVERS.push(() => { hideAt(...BLK); });
const SAW = grp(scene, [0, HIDE, 0]); rb(SAW, 1.0, 0.1, 0.02, mat('sawB', {color: '#c9c9d0', metalness: 0.4}), [0, 0, 0], 0.01); rb(SAW, 0.1, 0.1, 0.18, mat('sawH', {color: '#6a4a2a'}), [0.5, 0.0, 0], 0.02);
MOVERS.push(() => { SAW.position.y = HIDE; });

// ---------- the cutaway (set I): half a yakhchal over an ice pit ----------
const IG = grp(scene, I); { const cut = mat('cutF', {color: '#c9a36a'}), earth = M_EARTH;
  rb(IG, 7.0, 3.6, 8, earth, [-7.9, -1.8, -4], 0.05); rb(IG, 7.0, 3.6, 8, earth, [7.9, -1.8, -4], 0.05); rb(IG, 24, 0.6, 8, earth, [0, -3.9, -4], 0.05); rb(IG, 8.4, 3.4, 0.5, mat('pitBack', {color: '#4a3a2c'}), [0, -1.7, -7.8], 0.03);
  plane(I, 36, 10, M_SAND, 0.02).position.z -= 5;
  const hs = new THREE.CylinderGeometry(0.55, 4.4, 8.5, 40, 1, true, PI / 2, PI), cm = paint({map: saroojTex, side: THREE.DoubleSide}); mesh(IG, hs, cm, [0, 4.75, 0], [0, 0, 0], false);
  for (const sg of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(sg * 2.2, 0.5); sh.lineTo(sg * 4.4, 0.5); sh.lineTo(sg * 0.55, 9.0); sh.lineTo(sg * 0.2, 9.0); sh.closePath(); mesh(IG, new THREE.ShapeGeometry(sh), cut, [0, 0, 0.01], [0, 0, 0], false); }
  mesh(IG, new THREE.CylinderGeometry(4.75, 5.0, 0.5, 40, 1, true, PI / 2, PI), cm, [0, 0.25, 0], [0, 0, 0], false); }
const ICEPIT = []; { for (let x = 0; x < 6; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 4; z++) { const b = rb(IG, 1.2, 0.95, 1.4, M_ICE, [-3.1 + x * 1.25, -2.7 + y * 1.0, -0.9 - z * 1.5], 0.08); ICEPIT.push(b);
    if (y === 0 && x < 1) { } } rb(IG, 7.6, 0.08, 7, M_STRAW, [0, -3.24, -4], 0.03);
  for (let y = 0; y < 3; y++) rb(IG, 7.5, 0.06, 6.4, M_STRAW, [0, -2.2 + y, -4.2], 0.02); }
const DRAIN = decal(dropTex, 0.3, 0.3);
MOVERS.push(() => { hideAt(DRAIN); });
IG.position.set(...I);
// stairs/door shape at the front of the pit
rb(IG, 1.8, 0.3, 1.6, M_STONE, [-2.0, 0.15, 0.6], 0.03);

// ---------- the palace terrace (set K) ----------
plane(K, 40, 30, M_TILE, 0);
{ rb(scene, 18, 6, 0.8, mat('palW', {color: '#efe2c4'}), V(K, [0, 3, -7]), 0.05);
  for (const x of [-6, -2, 2, 6]) { cyl(scene, 0.45, 0.5, 5.2, mat('palC', {color: '#f6ecd4'}), V(K, [x, 2.6, -6.4]), [0, 0, 0], 16); }
  mesh(scene, new THREE.TorusGeometry(2.6, 0.3, 8, 24, PI), mat('palA', {color: '#3f78b8'}), V(K, [0, 3.3, -6.55]), [0, 0, 0]);
  rb(scene, 8, 0.05, 6, mat('carpet', {color: '#a8283a'}), V(K, [0, 0.03, -1.5]), 0.02); rb(scene, 7.4, 0.06, 5.4, mat('carpet2', {color: '#e6b543'}), V(K, [0, 0.05, -1.5]), 0.02);
  rb(scene, 1.6, 0.5, 1.0, mat('cush', {color: '#3f78b8'}), V(K, [0, 0.3, -3.2]), 0.18); rb(scene, 1.6, 0.9, 0.3, mat('cush', {}), V(K, [0, 0.8, -3.7]), 0.12);
  P.table(scene, V(K, [1.5, 0, -2.2]), 1.2, 0.8, 0.55, '#8a5a3a'); P.lamp(scene, V(K, [-5, 0, -3.8]), '#e6b543'); P.plant(scene, V(K, [5.6, 0, -4.4]), 1.6); P.plant(scene, V(K, [-5.8, 0, -1.0]), 1.4); }
const KDESS = grp(scene, V(K, [1.5, 0.57, -2.2])); { const nm = mat('noodle', {}); cyl(KDESS, 0.28, 0.18, 0.2, mat('bowl', {}), [0, 0.1, 0], [0, 0, 0], 20); ball(KDESS, 0.27, nm, [0, 0.22, 0], 14).scale.set(1, 0.55, 1); }
const QS = [decal(qTex, 0.5, 0.5), decal(qTex, 0.5, 0.5), decal(qTex, 0.5, 0.5), decal(qTex, 0.5, 0.5)]; MOVERS.push(() => { hideAt(...QS); });
const BULB = decal(bulbTex, 0.6, 0.6); MOVERS.push(() => { BULB.position.y = HIDE; });
const SPARK = []; for (let i = 0; i < 8; i++) SPARK.push(decal(sparkleTex, 0.3, 0.3)); MOVERS.push(() => { hideAt(...SPARK); });
const sparks = (t, o, t0, n = 6, r = 0.5) => SPARK.forEach((s, i) => { const dt = t - t0; if (i >= n || dt < 0 || dt > 0.5) { s.position.y = HIDE; return; } const a = i * 1.05;
  s.position.set(o[0] + Math.cos(a) * r * dt * 2, o[1] + Math.sin(a) * r * dt * 2 + 0.1, o[2] + 0.05); s.scale.setScalar(Math.sin(dt / 0.5 * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
// wizard stick that fizzles
const WAND = grp(scene, [0, HIDE, 0]); cyl(WAND, 0.025, 0.025, 0.9, mat('wandM', {color: '#6a4a2a'}), [0, 0.45, 0], [0, 0, 0], 6); ball(WAND, 0.06, glow('#e6b543', 1.2), [0, 0.92, 0], 8);
const WIZ = pp('wizard', {...BASE, seed: 36, top: '#3a3a8a', topShade: '#2a2a6a', hair: '#cfcfd6', face: 'smirk', cap: {type: 'hood', color: '#3a3a8a'}}, 0.9);
MOVERS.push(() => { WAND.position.y = HIDE; });
// dust puffs
const DUST = []; for (let i = 0; i < 12; i++) DUST.push(decal(puffTex, 1, 1)); MOVERS.push(() => { hideAt(...DUST); });
const dustAt = (t, p, n = 8, size = 0.9, spread = 1.4) => DUST.forEach((d, i) => { if (i >= n) { d.position.y = HIDE; return; } const q = (t * 0.9 + i / n) % 1;
  d.position.set(p[0] + Math.sin(i * 5.1) * spread, p[1] + 0.2 + q * 0.9, p[2] + Math.cos(i * 3.7) * 0.8 + q * 0.5); d.scale.setScalar(size * (0.5 + q)); d.material.opacity = 0.65 * (1 - q); d.quaternion.copy(camera.quaternion); });

// ---------- the mortar yard (set M) ----------
plane(MX, 60, 50, M_SAND, 0);
const PIT = grp(scene, V(MX, [0, 0, 0])); cyl(PIT, 1.9, 2.0, 0.5, mat('pitR', {color: '#b8956a'}), [0, 0.25, 0], [0, 0, 0], 28); const SLOP = cyl(PIT, 1.7, 1.7, 0.06, M_MUD, [0, 0.5, 0], [0, 0, 0], 28);
const PADDLE = cyl(scene, 0.04, 0.04, 2.2, mat('padl', {color: '#8a5a2a'}), [0, HIDE, 0], [0.4, 0, 0], 6);
function hen(parent, at, s = 1) { const g = grp(parent, at, [0, 0, 0], s), wm = mat('henW', {color: '#fbf6ea'}), om = mat('henO', {color: '#f09a2a'}), rm = mat('henR', {color: '#cf3b2c'});
  const b = ball(g, 0.42, wm, [0, 0.55, 0], 14); b.scale.set(1, 0.9, 1.15); const h = ball(g, 0.24, wm, [0, 1.0, 0.28], 12); cyl(g, 0, 0.07, 0.2, om, [0, 0.98, 0.52], [PI / 2, 0, 0], 8);
  ball(g, 0.07, rm, [0, 1.25, 0.28], 8); for (const x of [-0.1, 0.1]) ball(g, 0.035, mat('ink2', {color: '#1a1a1a'}), [x, 1.05, 0.46], 6);
  for (const x of [-0.15, 0.15]) cyl(g, 0.02, 0.02, 0.3, om, [x, 0.15, 0], [0, 0, 0], 5);
  const hat = grp(g, [0, 1.2, 0.28]); const dome = ball(hat, 0.25, mat('hat', {color: '#ffd23a'}), [0, 0, 0], 12); dome.scale.set(1, 0.7, 1); cyl(hat, 0.3, 0.3, 0.04, mat('hat', {}), [0, -0.02, 0], [0, 0, 0], 14);
  for (const sx of [-1, 1]) { const w = ball(g, 0.2, wm, [sx * 0.42, 0.62, 0], 10); w.scale.set(0.4, 0.8, 1); }
  g.userData = {hat}; return g; }
function goat(parent, at, s = 1) { const g = grp(parent, at, [0, 0, 0], s), bm = mat('goatB', {color: '#e8dfcc'}), dm = mat('goatD', {color: '#6a5a46'});
  const b = ball(g, 0.5, bm, [0, 0.7, 0], 14); b.scale.set(1.5, 1, 1); const h = ball(g, 0.27, bm, [0.75, 1.05, 0], 12); h.scale.set(1.2, 1, 0.9); cyl(g, 0.0, 0.06, 0.32, dm, [0.7, 1.4, 0.1], [0, 0, -0.3], 6); cyl(g, 0.0, 0.06, 0.32, dm, [0.7, 1.4, -0.1], [0, 0, -0.3], 6);
  cyl(g, 0.0, 0.05, 0.2, bm, [1.02, 0.85, 0], [0, 0, PI], 6); for (const z of [-0.1, 0.1]) ball(g, 0.04, mat('ink2', {}), [0.95, 1.1, z * 1.6], 6);
  for (const [x, z] of [[-0.45, -0.22], [-0.45, 0.22], [0.4, -0.22], [0.4, 0.22]]) cyl(g, 0.06, 0.05, 0.5, dm, [x, 0.25, z], [0, 0, 0], 6);
  const sc = rb(g, 0.1, 0.1, 0.7, mat('scarf', {color: '#cf3b2c'}), [0.55, 0.92, 0], 0.03, [0, 0, 0.3]); return g; }
const HEN = hen(scene, [0, HIDE, 0], 1.0), GOAT = goat(scene, [0, HIDE, 0], 1.0);
MOVERS.push(() => { HEN.position.y = HIDE; GOAT.position.y = HIDE; PADDLE.position.y = HIDE; });
const TUFTS = []; for (let i = 0; i < 8; i++) TUFTS.push(ball(scene, 0.12, mat('tuft', {color: '#f3ead6'}), [0, HIDE, 0], 8)); MOVERS.push(() => { hideAt(...TUFTS); });
const EGG = ball(scene, 0.13, mat('egg', {color: '#fff8e8'}), [0, HIDE, 0], 10); EGG.scale.set(0.8, 1, 0.8); MOVERS.push(() => { EGG.position.y = HIDE; });
const PILES = grp(scene, [0, HIDE, 0]); { const p = (x, c, n) => { const b = ball(PILES, 0.55, mat('pile' + n, {color: c}), [x, 0.2, 0], 12); b.scale.set(1.3, 0.7, 1); panel(PILES, sign([[n, '#ffffff', 64]], {w: 256, h: 96, bg: '#cf3b2c', size: 64, border: false}), 0.8, 0.3, [x, 0.95, 0.4], [0, 0, 0]); };
  p(-3.2, '#7a5a3a', 'MUD'); p(-1.6, '#f4f1e8', 'LIME'); p(1.6, '#555a60', 'ASH'); }
const EGGS = grp(scene, [0, HIDE, 0]); P.crate(EGGS, [0, 0, 0], 0.9); for (let i = 0; i < 5; i++) ball(EGGS, 0.1, mat('egg', {}), [-0.25 + i * 0.12, 0.8, 0.0], 8).scale.set(0.8, 1, 0.8);
panel(EGGS, sign([['EGG', '#ffffff', 64]], {w: 256, h: 96, bg: '#cf3b2c', size: 64, border: false}), 0.8, 0.3, [0, 1.15, 0.4], [0, 0, 0]);
MOVERS.push(() => { PILES.position.y = HIDE; EGGS.position.y = HIDE; });
P.tree(scene, V(MX, [-10, 0, -6]), 1.2); P.tree(scene, V(MX, [11, 0, -7]), 1.1);
for (const [x, z] of [[-8, -3], [9, -2]]) P.rock(scene, V(MX, [x, 0.1, z]), 1.1, '#b99d70');
function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }
// extra props: the red measuring bar, calendars
const BAR = grp(scene, [0, HIDE, 0]); rb(BAR, 2.2, 0.2, 0.12, glow('#cf3b2c', 1.0), [1.1, 0, 0], 0.03); rb(BAR, 0.1, 0.6, 0.12, glow('#cf3b2c', 1.0), [0, 0, 0], 0.02); rb(BAR, 0.1, 0.6, 0.12, glow('#cf3b2c', 1.0), [2.2, 0, 0], 0.02);
const CALS = ['DAY 1', 'DAY 90', 'MONTH 4'].map(s => panel(scene, sign([[s, '#cf3b2c', 96]], {w: 512, h: 256, bg: '#f6efdc', size: 96}), 3.0, 1.5, [0, HIDE, 0], [0, 0, 0]));
const CALJ = panel(scene, sign([['JANUARY', '#2a5a8a', 92]], {w: 512, h: 256, bg: '#f6efdc', size: 92}), 3.0, 1.5, [0, HIDE, 0], [0, 0, 0]);
MOVERS.push(() => { BAR.position.y = HIDE; hideAt(...CALS, CALJ); CALS.forEach(c => { c.visible = true; });
  YK.scale.set(1, 1, 1); YK.userData.closed.visible = false; BLK.forEach(b => { b.scale.setScalar(1); b.rotation.set(0, 0, 0); }); DESSERT.scale.setScalar(1); KDESS.visible = true; freeze(0); STRAWB.forEach((s, i) => { s.position.set(W2[0] - 9 + i * 5, 0.25, 14.4); }); });
