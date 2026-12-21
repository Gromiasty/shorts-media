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
