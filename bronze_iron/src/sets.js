// ---------- #29 materials ----------
const grassTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#8fb85a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#a2c96a', 70, 60, 0.3); brush(g, w, h, '#779f48', 40, 30, 0.25);
  for (let i = 0; i < 70; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 4, y - 14, 3, 'rgba(70,110,40,0.5)'); } }, [10, 10]);
const plankTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#a87850'; g.fillRect(0, 0, w, h); brush(g, w, h, '#b98a60', 50, 50, 0.3); for (let y = 0; y < h; y += 64) line(g, 0, y, w, y, 5, 'rgba(70,42,24,0.6)'); }, [3, 2]);
const M_GRASS = paint({map: grassTex}), M_PLANK = paint({map: plankTex});
const M_BRONZE = paint({color: '#e0a13a', metalness: 0.25, roughness: 0.35, emissive: '#c07a18', emissiveIntensity: 0.4});
const M_FE = paint({color: '#8b949c', metalness: 0.2, roughness: 0.6}), M_STEEL = paint({color: '#dbe8f2', metalness: 0.25, roughness: 0.25, emissive: '#8aa4b8', emissiveIntensity: 0.25});
const M_HOT = paint({color: '#ff8a2a', emissive: '#ff5a10', emissiveIntensity: 0.9}), M_GRIP = mat('grip', {color: '#6a4028'}), M_ORE = mat('ore', {color: '#b5482c'}), M_ORE2 = mat('ore2', {color: '#8e3520'});
const M_COPPER = mat('copper', {color: '#cf7040'}), M_TIN = mat('tin', {color: '#dfe5ea'}), M_CLAY = mat('clay', {color: '#c08a5e'}), M_DARK = mat('darkh', {color: '#2c2420'});
// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.75) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const bsmith = pp('bronze smith', {...BASE, seed: 31, top: '#e6b543', topShade: '#c08f28', hair: '#2a1a12', face: 'smirk', apron: '#8a5a3a', apronShade: '#6e4428', mustache: '#2a1a12'});
const ismith = pp('iron smith', {...BASE, seed: 32, top: '#8a3a2e', topShade: '#6a2a20', hair: '#c9602a', face: 'tired', apron: '#5a4a42', apronShade: '#453730', mustache: '#c9602a'});
const poly = pp('greek writer', {...BASE, seed: 33, top: '#f4efe0', topShade: '#d6cfb8', hair: '#cfc8bc', face: 'smirk', cap: {type: 'laurel', color: '#5f8f3a'}});
const gaul = pp('gaul', {...BASE, seed: 34, top: '#3f7a5a', topShade: '#2f5e44', hair: '#d8882a', face: 'shock', mustache: '#d8882a'});
const rom = pp('opponent', {...BASE, seed: 35, top: '#b3232d', topShade: '#8c1a24', hair: '#3a2416', face: 'tired', cap: {type: 'helmet', color: '#d4a93c'}});
const noble = pp('noble', {...BASE, seed: 36, top: '#7a2a9a', topShade: '#5c1e76', hair: '#2a1a12', face: 'smirk', cap: {type: 'persian', color: '#e6b543'}});
const SOLC = [['#b3232d', '#8c1a24', '#9aa4aa'], ['#2f5fa0', '#244a80', null], ['#4a7a4a', '#385e38', '#9aa4aa'], ['#d88a2a', '#b06c1c', null], ['#6a4a8a', '#523870', '#b08a4a'], ['#3a8a8a', '#2a6a6a', null], ['#a85a2a', '#84441e', '#9aa4aa'], ['#8a6a3a', '#6e5228', null]];
const SOL = SOLC.map(([t, s, c], i) => pp('soldier' + i, {...BASE, seed: 50 + i, top: t, topShade: s, hair: ['#3a2416', '#d8882a', '#2a2018', '#8a5a2a'][i % 4], face: i % 3 ? 'happy' : 'smirk', cap: c ? {type: 'helmet', color: c} : i === 1 ? {type: 'hood', color: t} : undefined}));
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];
const A = [0, 0, 0], F = [300, 0, 0], O = [600, 0, 0], M = [900, 0, 0], G = [1200, 0, 0];

// ---------- swords: a blade that can bend ----------
function sword(m, len = 0.95, wd = 0.1, parent = scene) {
  const g = grp(parent, [0, HIDE, 0]), n = 28, geo = new THREE.BoxGeometry(wd, len, 0.03, 1, n, 1), src = geo.attributes.position.array.slice();
  const bl = mesh(g, geo, m, [0, 0.09, 0]); rb(g, wd * 2.6, 0.06, 0.07, M_GRIP, [0, 0.07, 0], 0.02); cyl(g, 0.028 * wd / 0.1, 0.028 * wd / 0.1, 0.2 * wd / 0.1, M_GRIP, [0, -0.04, 0], [0, 0, 0], 8); ball(g, 0.045 * wd / 0.1, m, [0, -0.15 * wd / 0.1, 0], 10);
  let last = null;
  g.userData = {blade: bl, bend(b, from = 0.2) { if (last === b) return; last = b; const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const s = src[i * 3 + 1] + len / 2, k = s / len, tap = k > 0.72 ? Math.max(0.03, 1 - (k - 0.72) / 0.28) : 1, u = src[i * 3] * tap, s1 = Math.max(0, s - from * len), L1 = len * (1 - from), th = b * s1 / L1;
      let x = 0, y = s; if (s1 > 0 && Math.abs(b) > 1e-3) { const R = L1 / b; x = R * (1 - Math.cos(th)); y = from * len + R * Math.sin(th); }
      p.setXYZ(i, x + u * Math.cos(th), y - u * Math.sin(th), src[i * 3 + 2]); } p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); geo.computeBoundingBox(); }};
  g.userData.bend(0); return g; }
const SW = {bronze: sword(M_BRONZE), iron: sword(M_FE), iron2: sword(M_FE), hot: sword(M_HOT), steel: sword(M_STEEL)};
const BIG = sword(M_STEEL, 5.2, 0.62), BIGI = sword(M_FE, 3.4, 0.4);
const RACK = SOLC.map(() => sword(M_FE)), DROPS = [0, 1, 2, 3, 4].map(() => sword(M_BRONZE));
const SWALL = [...Object.values(SW), BIG, BIGI, ...RACK, ...DROPS];
MOVERS.push(() => SWALL.forEach(s => { s.position.y = HIDE; s.rotation.set(0, 0, 0); s.scale.setScalar(1); }));
const put = (s, o, p, rz = 0, b = 0, from = 0.2) => { s.position.set(...V(o, p)); s.rotation.set(0, 0, rz); s.userData.bend(b, from); };

// ---------- the field (set A) ----------
plane(A, 160, 120, M_GRASS, 0);
[[-26, -30, 11], [4, -40, 15], [30, -30, 12], [-48, -24, 9], [52, -22, 10]].forEach(([x, z, r], i) => { const b = ball(scene, r, mat('hillA' + i % 2, {color: i % 2 ? '#86b05a' : '#76a24e'}), [x, -r * 0.5, z], 20); b.scale.set(1.8, 0.75, 1.2); });
P.mountain(scene, [-16, 0, -58], 14, 16, '#9ab0c0', true); P.mountain(scene, [18, 0, -62], 17, 19, '#8ea6b8', true);
for (const [x, z, s] of [[-9, -9, 1.6], [9.5, -10, 1.7], [-14, -6, 1.5], [14, -5, 1.4], [6, -16, 1.8]]) P.tree(scene, [x, 0, z], s);
function tent(at, c, s = 1) { const g = grp(scene, at, [0, rnd() - 0.5, 0], s); cyl(g, 0.08, 1.6, 2.1, mat('tent' + c, {color: c}), [0, 1.05, 0], [0, PI / 4, 0], 6); rb(g, 0.7, 1.2, 0.06, M_DARK, [0, 0.55, 1.2], 0.02, [-0.5, 0, 0]); cyl(g, 0.03, 0.03, 0.8, M_GRIP, [0, 2.4, 0], [0, 0, 0], 6); panel(g, sign([['', '#fff', 20]], {w: 128, h: 64, bg: '#cf3b2c', border: false}), 0.6, 0.3, [0.32, 2.62, 0]); return g; }
tent([-4.2, 0, -6.5], '#e8d8b4', 1.3); tent([4.4, 0, -7.5], '#d8a86a', 1.4); tent([-8, 0, -13], '#e8d8b4', 1.4); tent([1, 0, -13], '#c98a5a', 1.3);
for (const x of [-3.3, 3.3]) { cyl(scene, 0.05, 0.05, 3.4, M_GRIP, [x, 1.7, -4], [0, 0, 0], 8); rb(scene, 0.8, 1.3, 0.04, mat('ban' + x, {color: x < 0 ? '#cf3b2c' : '#2f5fa0'}), [x + 0.42, 2.7, -4], 0.02); }
for (const [x, z] of [[-5, 1.5], [5.4, 0.8], [-6.5, 4], [6.2, 4.4]]) P.rock(scene, [x, 0.08, z], 1.1, '#a9a69a');
P.barrel(scene, [2.9, 0, -2.6], 1.2); P.crate(scene, [-2.9, 0, -2.6], 1.4, 0.3); P.sack(scene, [3.6, 0, -2.4], 1.1);
// flowers, tufts and pebbles in the foreground
const FLORA = []; { const cols = ['#ffffff', '#f2c43a', '#e86a5a', '#8a6ad0']; for (const [o, zz] of [[A, 0], [[1200, 0, 0], 2], [[1140, 0, 0], 0]]) for (let i = 0; i < 34; i++) { const x = (rnd() - 0.5) * 6.5, z = zz + 2.2 + rnd() * 3.0; const g = grp(scene, V(o, [x, 0, z]), [0, rnd() * 6, 0], 0.8 + rnd() * 0.5); FLORA.push(g);
  if (i % 3) { for (const a of [-0.4, 0, 0.4]) cyl(g, 0.002, 0.022, 0.2, mat('tuftG', {color: '#5f9438'}), [a * 0.12, 0.09, 0], [0, 0, -a], 5); if (i % 3 === 1) { cyl(g, 0.008, 0.008, 0.2, mat('tuftG', {}), [0, 0.1, 0], [0, 0, 0], 5); ball(g, 0.05, mat('flw' + i % 4, {color: cols[i % 4]}), [0, 0.22, 0], 7).scale.set(1, 0.6, 1); } } else ball(g, 0.07, mat('rock#a9a69a', {color: '#a9a69a'}), [0, 0.03, 0], 6).scale.set(1.4, 0.7, 1); } }
// anvil that splits, watermelon that does not
function anvil(parent, half = 0) { const g = grp(parent, [0, HIDE, 0]), m = mat('anv', {color: '#4c5560'}); const sd = half || 1, w = half ? 0.5 : 1;
  if (half) { rb(g, 0.75, 0.42, 0.7, m, [sd * 0.38, 1.0, 0], 0.03); rb(g, 0.36, 0.45, 0.46, m, [sd * 0.18, 0.58, 0], 0.02); rb(g, 0.55, 0.3, 0.7, m, [sd * 0.28, 0.2, 0], 0.03); if (sd > 0) cyl(g, 0.02, 0.19, 0.55, m, [1.0, 1.02, 0], [0, 0, -PI / 2], 12); rb(g, 0.02, 0.4, 0.66, glow('#ffd27a', 1.0), [sd * 0.0, 1.0, 0], 0.005); }
  else { rb(g, 1.5, 0.42, 0.7, m, [0, 1.0, 0], 0.03); rb(g, 0.7, 0.45, 0.46, m, [0, 0.58, 0], 0.02); rb(g, 1.1, 0.3, 0.7, m, [0, 0.2, 0], 0.03); cyl(g, 0.02, 0.19, 0.55, m, [1.0, 1.02, 0], [0, 0, -PI / 2], 12); } return g; }
const ANVL = anvil(scene, -1), ANVR = anvil(scene, 1);
const PLINTH = grp(scene, [0, HIDE, 0]); rb(PLINTH, 1.7, 0.5, 1.2, M_STONE, [0, 0.25, 0], 0.05);
MOVERS.push(() => { [ANVL, ANVR, PLINTH].forEach(g => { g.position.y = HIDE; g.rotation.set(0, 0, 0); }); });
const melTex = tex(512, 256, (g, w, h) => { g.fillStyle = '#4f9a3e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { g.strokeStyle = '#2c6a2c'; g.lineWidth = 16; g.beginPath(); for (let y = 0; y <= h; y += 16) g.lineTo(i * w / 12 + 20 + 7 * Math.sin(y / 12 + i), y); g.stroke(); } });
const melFace = mode => tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.strokeStyle = '#201812'; for (const x of [76, 180]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 100, 34, mode === 'shock' ? 44 : 34, 0, 0, 7); g.fill(); g.lineWidth = 7; g.stroke(); g.fillStyle = '#201812'; g.beginPath(); g.arc(x, 106, mode === 'shock' ? 10 : 15, 0, 7); g.fill();
    if (mode === 'bored') { g.fillStyle = '#4f9a3e'; g.fillRect(x - 42, 58, 84, 38); g.lineWidth = 9; g.beginPath(); g.moveTo(x - 36, 96); g.lineTo(x + 36, 96); g.stroke(); } }
  g.lineWidth = 10; g.beginPath(); if (mode === 'shock') g.ellipse(128, 190, 22, 30, 0, 0, 7); else { g.moveTo(90, 184); g.lineTo(166, 178); } g.stroke(); });
const MELON = grp(scene, [0, HIDE, 0]); { const b = ball(MELON, 0.62, paint({map: melTex}), [0, 0.55, 0], 24); b.scale.set(1.15, 0.92, 1); cyl(MELON, 0.03, 0.04, 0.16, M_GRIP, [0, 1.14, 0], [0, 0, 0.4], 6); }
const MF = {bored: decal(melFace('bored'), 0.9, 0.9), shock: decal(melFace('shock'), 0.9, 0.9)};
const MELH = [-1, 1].map(sd => { const g = grp(scene, [0, HIDE, 0]); const h = mesh(g, new THREE.SphereGeometry(0.62, 24, 14, 0, PI), paint({map: melTex, side: THREE.DoubleSide}), [0, 0.55, 0], [0, sd * PI / 2, 0]); h.scale.set(1, 0.92, 1.15);
  const f = mesh(g, new THREE.CircleGeometry(0.61, 28), mat('melR', {color: '#e8484a', side: THREE.DoubleSide}), [0, 0.55, 0], [0, PI / 2, 0], false); f.scale.set(1, 0.92, 1); const r = mesh(g, new THREE.RingGeometry(0.54, 0.62, 28), mat('melW', {color: '#dff0b0', side: THREE.DoubleSide}), [-sd * 0.012, 0.55, 0], [0, PI / 2, 0], false); r.scale.set(1, 0.92, 1);
  for (let i = 0; i < 7; i++) ball(g, 0.03, M_DARK, [-sd * 0.02, 0.55 + 0.32 * Math.sin(i * 0.9), 0.32 * Math.cos(i * 0.9)], 6); return g; });
MOVERS.push(() => { MELON.position.y = HIDE; MELON.scale.setScalar(1); hideAt(MF.bored, MF.shock); MELH.forEach(g => { g.position.y = HIDE; g.rotation.set(0, 0, 0); }); });
const melonAt = (o, p, face = 'bored', sq = 0) => { MELON.position.set(...V(o, p)); MELON.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); const f = MF[face], w = V(o, [p[0], p[1] + 0.6 * (1 - sq), p[2]]), d = new THREE.Vector3(camera.position.x - w[0], camera.position.y - w[1], camera.position.z - w[2]).normalize(); f.position.set(w[0] + d.x * 0.72, w[1] + d.y * 0.72, w[2] + d.z * 0.72); f.quaternion.copy(camera.quaternion); };
// bin for the bronze, podium
const BIN = grp(scene, [0, HIDE, 0]); { for (const [w, d, x, z] of [[2.0, 0.08, 0, 0.6], [2.0, 0.08, 0, -0.6], [0.08, 1.2, -1.0, 0], [0.08, 1.2, 1.0, 0]]) rb(BIN, w, 0.9, d, M_WOOD, [x, 0.45, z], 0.02); rb(BIN, 1.9, 0.5, 1.1, M_BRONZE, [0, 0.3, 0], 0.05); for (let i = 0; i < 6; i++) { const s = sword(M_BRONZE, 0.8, 0.1, BIN); s.position.set(-0.7 + i * 0.28, 0.6, (i % 2) * 0.3 - 0.1); s.rotation.z = -0.5 + i * 0.2; }
  panel(BIN, sign([['OLD STUFF', '#ffffff', 70]], {w: 512, h: 160, bg: '#cf3b2c', size: 70}), 1.3, 0.42, [0, 0.45, 0.65]); }
const POD = grp(scene, [0, HIDE, 0]); { const st = (x, h, n, c) => { rb(POD, 1.15, h, 1.0, mat('pod' + n, {color: c}), [x, h / 2, 0], 0.03); panel(POD, sign([[n, '#2a2320', 110]], {w: 128, h: 128, bg: c, size: 110, border: false}), 0.4, 0.4, [x, h - 0.28, 0.51]); }; st(0.62, 0.95, '1', '#f0d060'); st(-0.62, 0.6, '2', '#d0d6da'); }
MOVERS.push(() => { BIN.position.y = HIDE; POD.position.y = HIDE; });
// scroll of the Greek writer
const SCROLL = grp(scene, [0, HIDE, 0]); rb(SCROLL, 0.75, 0.55, 0.02, mat('pap', {color: '#f4e8c8'}), [0, 0, 0], 0.01); for (const x of [-0.4, 0.4]) cyl(SCROLL, 0.05, 0.05, 0.66, M_GRIP, [x, 0, 0.01], [0, 0, 0], 8);
for (let i = 0; i < 4; i++) rb(SCROLL, 0.5, 0.025, 0.01, M_DARK, [0, 0.16 - i * 0.1, 0.02], 0.004); MOVERS.push(() => { SCROLL.position.y = HIDE;  });
// weather and puffs
const CLOUDP = P.cloud(scene, [0, HIDE, 0], 0.7); MOVERS.push(() => { CLOUDP.position.y = HIDE; });
const DRP = []; for (let i = 0; i < 20; i++) DRP.push(decal(dropTex, 0.11, 0.11)); MOVERS.push(() => hideAt(...DRP));
const rain = (t, o, w = 0.9, h = 1.6) => DRP.forEach((d, i) => { const q = (t * 1.7 + i / 20 * 3.0) % 1; d.position.set(o[0] + Math.sin(i * 7.3) * w, o[1] - q * h, o[2] + 0.2 * Math.cos(i * 3.3)); d.quaternion.copy(camera.quaternion); });
const WISP = []; for (let i = 0; i < 14; i++) WISP.push(decal(wispTex, 1, 1)); MOVERS.push(() => hideAt(...WISP));
const wisps = (t, o, n = 8, h = 1.8, rgb = '#ffffff', size = 0.7, spread = 0.5) => WISP.forEach((w, i) => { if (i >= n) { w.position.y = HIDE; return; } const q = (t * 0.8 + i / n) % 1; w.material.color.set(rgb);
  w.position.set(o[0] + Math.sin(i * 4.3) * spread, o[1] + q * h, o[2] + Math.cos(i * 2.7) * spread * 0.5); w.scale.setScalar(size * (0.5 + q)); w.material.opacity = 0.8 * (1 - q); w.quaternion.copy(camera.quaternion); });
const QS = [0, 1, 2, 3].map(() => decal(qTex, 0.5, 0.5)); MOVERS.push(() => hideAt(...QS));
const BULB = decal(bulbTex, 0.6, 0.6); MOVERS.push(() => { BULB.position.y = HIDE; });
const SPARK = []; for (let i = 0; i < 10; i++) SPARK.push(decal(sparkleTex, 0.3, 0.3)); MOVERS.push(() => hideAt(...SPARK));
const sparks = (t, o, t0, n = 6, r = 0.5) => SPARK.forEach((s, i) => { const dt = t - t0; if (dt < 0 || dt > 0.5) return; if (i >= n) return; const a = i * 6.28 / n;
  s.position.set(o[0] + Math.cos(a) * r * dt * 2, o[1] + Math.sin(a) * r * dt * 2 + 0.1, o[2] + 0.05); s.scale.setScalar(Math.sin(dt / 0.5 * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
const DUST = []; for (let i = 0; i < 12; i++) DUST.push(decal(puffTex, 1, 1)); MOVERS.push(() => hideAt(...DUST));
const dustAt = (t, p, n = 8, size = 0.9, spread = 1.4) => DUST.forEach((d, i) => { if (i >= n) return; const q = (t * 0.9 + i / n) % 1;
  d.position.set(p[0] + Math.sin(i * 5.1) * spread, p[1] + 0.2 + q * 0.9, p[2] + Math.cos(i * 3.7) * 0.8 + q * 0.5); d.scale.setScalar(size * (0.5 + q)); d.material.opacity = 0.65 * (1 - q); d.quaternion.copy(camera.quaternion); });

// ---------- the forge (set F) ----------
plane(F, 40, 30, paint({map: tileTex, color: '#b08a68'}), 0);
rb(scene, 16, 7, 0.3, M_PLANK, V(F, [0, 3.5, -3.6]), 0.03);
for (const x of [-4.4, -1.4, 1.6, 4.6]) rb(scene, 0.28, 7, 0.3, M_GRIP, V(F, [x, 3.5, -3.35]), 0.03);
rb(scene, 16, 0.3, 0.4, M_GRIP, V(F, [0, 4.4, -3.3]), 0.03);
const FURN = grp(scene, V(F, [-1.75, 0, -1.7])); cyl(FURN, 0.55, 0.95, 2.4, M_CLAY, [0, 1.2, 0], [0, 0, 0], 24); for (const y of [0.7, 1.5, 2.2]) cyl(FURN, 0.99 - y * 0.165, 1.02 - y * 0.165, 0.1, mat('clayD', {color: '#9a6a44'}), [0, y, 0], [0, 0, 0], 24);
rb(FURN, 0.7, 0.62, 0.3, M_DARK, [0, 0.34, 0.86], 0.05); rb(FURN, 0.54, 0.46, 0.1, glow('#ff8a2a', 1.3), [0, 0.32, 0.99], 0.05);
const FIRE = [0, 1, 2].map(() => decal(flameTex, 0.6, 1.1)); MOVERS.push(() => FIRE.forEach((f, i) => { const t = window.T_NOW || 0; f.position.set(...V(F, [-1.95 + i * 0.2, 2.75 + 0.06 * Math.sin(t * 17 + i * 2), -1.7 + i * 0.05])); f.scale.set(1, 1 + 0.2 * Math.sin(t * 21 + i * 3), 1); f.quaternion.copy(camera.quaternion); }));
const FANV = anvil(scene); FANV.scale.setScalar(0.77); rb(scene, 0.8, 0.02, 0.8, M_GRIP, V(F, [0, HIDE, 0]), 0.01); const anvF = (x, z) => FANV.position.set(...V(F, [x, 0, z])); MOVERS.push(() => anvF(0.35, -0.3));
const TUB = grp(scene, V(F, [2.3, 0, -1.4])); cyl(TUB, 0.55, 0.5, 0.95, M_WOOD, [0, 0.475, 0], [0, 0, 0], 20); for (const y of [0.2, 0.75]) cyl(TUB, 0.57, 0.56, 0.07, mat('hoop', {color: '#4a4a50'}), [0, y, 0], [0, 0, 0], 20); cyl(TUB, 0.5, 0.5, 0.03, M_WATER, [0, 0.95, 0], [0, 0, 0], 20);
{ const cp = grp(scene, V(F, [-3.5, 0, -1.6])); for (let i = 0; i < 16; i++) { const b = ball(cp, 0.2 + rnd() * 0.12, mat('coal', {color: '#33302f'}), [(rnd() - 0.5) * 1.2, 0.12 + rnd() * 0.45 * (1 - i / 20), (rnd() - 0.5) * 0.9], 6); b.rotation.set(rnd() * 3, rnd() * 3, 0); } }
rb(scene, 3.4, 0.1, 0.4, M_WOOD, V(F, [2.6, 2.5, -3.2]), 0.02); for (let i = 0; i < 4; i++) { cyl(scene, 0.03, 0.03, 0.8, M_GRIP, V(F, [1.4 + i * 0.7, 1.95, -3.1]), [0, 0, 0.1 * (i % 2)], 6); rb(scene, 0.34, 0.18, 0.18, M_IRON, V(F, [1.4 + i * 0.7, 1.6, -3.1]), 0.03); }
P.crate(scene, V(F, [1.6, 2.55, -3.2]), 0.7); P.bucket(scene, V(F, [2.6, 2.55, -3.2]), 1.1, '#33302f'); P.sack(scene, V(F, [3.6, 0, -2.4]), 1.3); P.barrel(scene, V(F, [3.4, 0, -1.2]), 1.1);
for (let i = 0; i < 26; i++) ball(scene, 0.03 + rnd() * 0.05, mat('coal', {}), V(F, [(rnd() - 0.5) * 5, 0.02, 1.2 + rnd() * 2.6]), 6);
for (let i = 0; i < 3; i++) rb(scene, 0.06, 0.05, 0.9, M_FE, V(F, [-1.7 + i * 0.16, 0.04, 1.3 + i * 0.1]), 0.01, [0, 0.4 + i * 0.3, 0]);
const HAM = grp(scene, [0, HIDE, 0]); cyl(HAM, 0.025, 0.03, 0.6, M_GRIP, [0, 0.3, 0], [0, 0, 0], 8); rb(HAM, 0.34, 0.18, 0.18, M_IRON, [0, 0.62, 0], 0.03);
const BLOOM = grp(scene, [0, HIDE, 0]); { const b2 = mat('bl2', {color: '#5a3a30'}); ball(BLOOM, 0.24, M_HOT, [0, 0.2, 0], 9).scale.set(1.35, 0.9, 1); for (let i = 0; i < 12; i++) { const a = i * 2.4; ball(BLOOM, 0.06 + rnd() * 0.05, i % 2 ? b2 : M_HOT, [Math.cos(a) * 0.28, 0.2 + Math.sin(i * 1.9) * 0.14, 0.14 + 0.1 * Math.sin(a)], 7); } }
const SLAG = []; for (let i = 0; i < 10; i++) SLAG.push(ball(scene, 0.05, i % 2 ? M_DARK : M_HOT, [0, HIDE, 0], 6));
const slag = (t, o, t0) => SLAG.forEach((b, i) => { const dt = t - t0; if (dt < 0 || dt > 0.45) return; const a = -0.3 + i * 0.4; b.position.set(o[0] + Math.cos(a) * dt * 3.2, o[1] + dt * (2.6 + Math.sin(i * 3)) - 6 * dt * dt, o[2] + 0.35 + dt * 0.8); });
const THERM = grp(scene, [0, HIDE, 0]); rb(THERM, 0.42, 2.5, 0.12, mat('thB', {color: '#f6efdc'}), [0, 1.35, 0], 0.08); ball(THERM, 0.27, mat('thBulb', {color: '#cf3b2c'}), [0, 0.28, 0.06], 12); const THM = rb(THERM, 0.13, 1, 0.08, glow('#e0342c', 1.0), [0, 0.3, 0.07], 0.03); for (let i = 0; i < 8; i++) rb(THERM, 0.18, 0.03, 0.04, M_DARK, [0.05, 0.65 + i * 0.22, 0.07], 0.005);
rb(THERM, 0.7, 0.06, 0.1, glow('#2f8a4a', 1.0), [0, 2.32, 0.08], 0.01);
const CARB = []; for (let i = 0; i < 8; i++) CARB.push(decal(tex(96, 96, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#26221f'; g.beginPath(); g.arc(48, 48, 40, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); g.font = FONT(52); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('C', 48, 52); }), 0.24, 0.24));
MOVERS.push(() => { [HAM, BLOOM, THERM].forEach(g => { g.position.y = HIDE; g.rotation.set(0, 0, 0); g.scale.setScalar(1); }); hideAt(...SLAG, ...CARB); });

// ---------- the shipwreck sea (set O) ----------
const seaTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#3f9cc4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#58b2d4', 60, 60, 0.35); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 22; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.arc(x, y, 18, PI * 1.15, PI * 1.85); g.stroke(); } }, [16, 12]);
plane(O, 160, 120, paint({map: seaTex}), 0);
P.mountain(scene, V(O, [-16, -1, -34]), 12, 9, '#b0a27a', false); P.mountain(scene, V(O, [2, -1, -40]), 14, 11, '#a4986f', false); P.mountain(scene, V(O, [20, -1, -36]), 13, 8, '#b0a27a', false);
const CLD = [[-7, 9, -20, 1.6], [6, 11, -24, 2.0], [14, 8, -22, 1.5]].map(([x, y, z, s]) => P.cloud(scene, V(O, [x, y, z]), s));
const ROCKS = [[2.7, -0.4], [3.5, 0.5], [3.3, -1.2]].map(([x, z], i) => { const r = ball(scene, 0.75, mat('seaR', {color: '#7a766c'}), V(O, [x, 0.1, z]), 7); r.scale.set(1, 1.5 - i * 0.3, 1); return r; });
const SHIP = grp(scene, O); { const sh = new THREE.Shape(); sh.moveTo(-1.9, 0.95); sh.quadraticCurveTo(-1.5, -0.55, 0, -0.55); sh.quadraticCurveTo(1.5, -0.55, 1.9, 1.05); sh.lineTo(1.7, 1.05); sh.lineTo(1.35, 0.5); sh.lineTo(-1.4, 0.5); sh.lineTo(-1.75, 0.95); sh.closePath();
  mesh(SHIP, new THREE.ExtrudeGeometry(sh, {depth: 1.1, bevelEnabled: false}), M_WOOD, [0, 0, -0.55]); rb(SHIP, 3.0, 0.12, 1.2, M_GRIP, [0, 0.5, 0], 0.03); cyl(SHIP, 0.05, 0.06, 2.9, M_GRIP, [0, 1.9, 0], [0, 0, 0], 8); cyl(SHIP, 0.035, 0.035, 2.3, M_GRIP, [0, 3.1, 0], [0, 0, PI / 2], 8);
  const sail = tex(256, 256, (g, w, h) => { g.fillStyle = '#f4ead0'; g.fillRect(0, 0, w, h); g.fillStyle = '#cf5a3c'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 32, h); }); mesh(SHIP, new THREE.PlaneGeometry(2.1, 1.7), paint({map: sail, side: THREE.DoubleSide}), [0, 2.2, 0.08], [0, 0, 0]);
  for (let i = 0; i < 5; i++) rb(SHIP, 0.34, 0.14, 0.4, i < 4 ? M_COPPER : M_TIN, [-1.0 + i * 0.42, 0.63 + (i % 2) * 0.0, 0.3], 0.04); }
const RING = []; for (let i = 0; i < 6; i++) RING.push(ball(scene, 0.12, mat('wht', {color: '#ffffff'}), [0, HIDE, 0], 8)); MOVERS.push(() => { SHIP.position.set(...O); SHIP.rotation.set(0, 0, 0); hideAt(...RING); });

// ---------- the merchant's room with the map and the list (set M) ----------
plane(M, 40, 30, M_TILE, 0); rb(scene, 18, 9, 0.3, mat('mW', {color: '#ead9b4'}), V(M, [0, 4.5, -3.0]), 0.03);
rb(scene, 18, 0.5, 0.36, mat('mW2', {color: '#b5593a'}), V(M, [0, 0.25, -2.9]), 0.02);
const lx = lon => (lon - 20) / 52 * 1024, ly = lat => (50 - lat) / 28 * 768;
const mapTex = tex(1024, 768, (g, w, h) => { g.fillStyle = '#e8d3a0'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f2e2b8', 60, 60, 0.3);
  const pg = (pts, c) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(lx(a), ly(b)) : g.moveTo(lx(a), ly(b))); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = '#43291c'; g.stroke(); }; const sea = '#6ab4d0';
  pg([[18, 40], [20, 39.5], [21, 38.5], [21.5, 37], [22.5, 36.5], [23, 37], [24, 38], [23, 39], [22.8, 40.4], [24, 40.8], [26, 40.8], [26.4, 40], [26.6, 39], [27, 38], [27.4, 37], [28.5, 36.7], [29.7, 36.1], [30.6, 36.8], [32, 36.1], [33.6, 36.2], [34.6, 36.7], [36, 36.8], [35.8, 35.5], [35.6, 34], [35, 32.8], [34.3, 31.3], [33, 31.1], [31, 31.5], [29, 30.9], [25, 31.6], [23, 32.4], [22, 32.9], [20, 31], [18, 31]], sea);
  pg([[28, 41.3], [31, 41.2], [35, 42], [38, 41], [41.5, 41.6], [40, 43.5], [37, 45], [35, 45], [33.5, 44.5], [33, 46], [31, 46.6], [29.4, 45], [27.8, 43]], sea);
  pg([[49, 37.5], [52, 36.8], [54, 37.3], [53, 40], [52.8, 42], [51, 44.5], [53, 46], [51, 47], [48, 45.5], [47.5, 43], [49, 41], [49.5, 40]], sea);
  pg([[48, 30], [50, 30], [52, 27.5], [56, 27], [56.4, 25.5], [52, 24.3], [50, 26]], sea); pg([[32.6, 30], [34, 27.5], [37, 22], [39, 22], [35.6, 28], [35, 29.5]], sea);
  pg([[32.4, 35], [33.5, 35.4], [34.4, 35.5], [33.6, 34.7]], '#e8d3a0'); pg([[23.6, 35.4], [26.2, 35.3], [26, 35], [23.6, 35.1]], '#e8d3a0');
  for (const [a, b] of [[43, 42.6], [45, 42.2], [58, 36.8], [61, 36], [70, 38], [71, 36.4], [47, 34], [50, 32]]) { const x = lx(a), y = ly(b); g.beginPath(); g.moveTo(x - 24, y + 16); g.lineTo(x, y - 20); g.lineTo(x + 24, y + 16); g.closePath(); g.fillStyle = '#c0a070'; g.fill(); g.lineWidth = 5; g.stroke(); }
  g.lineWidth = 22; g.strokeStyle = '#8a5a3a'; g.strokeRect(6, 6, w - 12, h - 12); });
const MW = 5.0, MH = 3.75, MY = 3.1; panel(scene, mapTex, MW, MH, V(M, [0, MY, -2.8]));
const mp = (lon, lat, z = -2.7) => [(lx(lon) / 1024 - 0.5) * MW, MY + (0.5 - ly(lat) / 768) * MH, z];
const ROUTE = [[67.6, 39.3], [62, 37.6], [56, 36.2], [51, 35.6], [46, 35], [41, 35.4], [37, 34.6], [35.2, 32.9], [33, 33.6], [31, 35.4], [29.7, 36]]; const DOTS = []; for (let i = 0; i < 26; i++) { const q = i / 25 * (ROUTE.length - 1), a = Math.min(ROUTE.length - 2, q | 0), u = q - a; DOTS.push([ROUTE[a][0] + (ROUTE[a + 1][0] - ROUTE[a][0]) * u, ROUTE[a][1] + (ROUTE[a + 1][1] - ROUTE[a][1]) * u]); }
const DOTM = DOTS.map(() => ball(scene, 0.055, glow('#cf3b2c', 1.1), [0, HIDE, 0], 8)); MOVERS.push(() => hideAt(...DOTM));
const LIST = grp(scene, [0, HIDE, 0]); { panel(LIST, tex(512, 640, (g, w, h) => { g.fillStyle = '#f6ecd0'; g.fillRect(0, 0, w, h); brush(g, w, h, '#fffaf0', 30, 40, 0.2); g.textAlign = 'center'; g.fillStyle = '#2a2320'; g.font = FONT(62); g.fillText('SHOPPING', w / 2, 84); g.fillText('LIST', w / 2, 146); g.fillStyle = '#cf3b2c'; g.fillRect(50, 172, w - 100, 8);
  g.textAlign = 'left'; g.font = FONT(58); g.fillStyle = '#b5552a'; g.fillText('COPPER', 130, 290); g.fillStyle = '#6a7680'; g.fillText('TIN', 130, 410); g.fillStyle = '#2a2320'; g.fillText('SNACKS', 130, 530); g.lineWidth = 8; g.strokeStyle = '#2a2320'; for (const y of [246, 366, 486]) g.strokeRect(54, y, 48, 48); g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); }), 2.0, 2.5, [0, 0, 0]); for (const y of [-1.3, 1.3]) cyl(LIST, 0.09, 0.09, 2.3, M_GRIP, [0, y, 0], [0, 0, PI / 2], 10); }
const TBL = P.table(scene, V(M, [0, 0, 0.2]), 2.4, 1.0, 0.8, '#8a5a3a'); MOVERS.push(() => { LIST.position.y = HIDE; TBL.position.set(...V(M, [0, HIDE, 0.2])); });
const INGC = []; for (let i = 0; i < 5; i++) INGC.push(rb(scene, 0.5, 0.14, 0.34, M_COPPER, [0, HIDE, 0], 0.05)); const INGT = rb(scene, 0.3, 0.12, 0.2, M_TIN, [0, HIDE, 0], 0.04);
const CUSH = grp(scene, [0, HIDE, 0]); rb(CUSH, 0.6, 0.9, 0.6, M_STONE, [0, 0.45, 0], 0.04); { const c = rb(CUSH, 0.56, 0.16, 0.5, mat('cushR', {color: '#a8283a'}), [0, 0.98, 0], 0.07); } const GLASS = null; MOVERS.push(() => { hideAt(...INGC, INGT); CUSH.position.y = HIDE; INGT.scale.setScalar(1); INGT.rotation.set(0, 0, 0); });
P.barrel(scene, V(M, [-3.4, 0, -1.8]), 1.3); P.sack(scene, V(M, [3.3, 0, -1.9]), 1.3); P.crate(scene, V(M, [3.9, 0, -1.4]), 1.3); P.plant(scene, V(M, [-2.7, 0, -2.0]), 1.4);

// ---------- ore land (set G): hill, swamp, garden ----------
plane(G, 200, 120, M_GRASS, 0); [[-30, -34, 13], [0, -44, 17], [32, -36, 14]].forEach(([x, z, r], i) => { const b = ball(scene, r, mat('hillA' + i % 2, {}), V(G, [x, -r * 0.5, z]), 20); b.scale.set(1.8, 0.8, 1.2); });
const HILL = ball(scene, 6, mat('hillA0', {}), V(G, [0, -2.4, -9]), 26); HILL.scale.set(1.7, 0.95, 1);
function ore(at, s = 1) { const g = grp(scene, at, [0, rnd() * 6, 0], s); const a = ball(g, 0.5, M_ORE, [0, 0.18, 0], 7); a.scale.set(1.2, 0.85, 1); const b = ball(g, 0.3, M_ORE2, [0.45, 0.12, 0.2], 6); const c = ball(g, 0.24, M_ORE, [-0.45, 0.1, 0.25], 6); return g; }
const ORES = []; for (let i = 0; i < 26; i++) { const x = -9 + (i % 7) * 3 + rnd() * 1.4, z = -2.2 + (i / 7 | 0) * 2.9 + rnd() * 1.2; ORES.push([ore(V(G, [x, 0, z]), 0.8 + rnd() * 0.5), x, z]); }
for (const [x, z, s] of [[-7, -5, 1.5], [7.5, -6, 1.6], [-12, -3, 1.4], [12, -2, 1.5]]) P.tree(scene, V(G, [x, 0, z]), s);
const HO = V(G, [60, 0, 0]);   // the red hill, close
plane(HO, 60, 40, paint({map: earthMk()}), 0.02); function earthMk() { return tex(256, 256, (g, w, h) => { g.fillStyle = '#b8744a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#c98a5c', 60, 50, 0.35); brush(g, w, h, '#9a5434', 40, 40, 0.3); }, [8, 6]); }
{ const b = ball(scene, 4, mat('redH', {color: '#a85a3a'}), V(HO, [0, -1.0, -6]), 24); b.scale.set(1.6, 0.9, 1); for (let i = 0; i < 9; i++) ore(V(HO, [-3.4 + i * 0.85, 0, -1.3 + (i % 3) * 0.7]), 0.7 + (i % 3) * 0.25); }
const SWP = V(G, [120, 0, 0]);
plane(SWP, 60, 40, M_MUD, 0.02); for (const [x, z, r] of [[0, 0, 1.9], [-3, -2, 1.5], [3, -2.4, 1.7], [0, -5, 2.2]]) cyl(scene, r, r, 0.03, mat('swW', {color: '#6f9a6a'}), V(SWP, [x, 0.05, z]), [0, 0, 0], 28).scale.set(1.3, 1, 0.7);
for (let i = 0; i < 26; i++) { const x = -4.5 + rnd() * 9, z = -5.5 + rnd() * 3.6; cyl(scene, 0.025, 0.03, 1.3 + rnd(), mat('reed', {color: '#6a8a3a'}), V(SWP, [x, 0.75, z]), [0, 0, (rnd() - 0.5) * 0.2], 5); cyl(scene, 0.06, 0.06, 0.3, M_GRIP, V(SWP, [x, 1.5 + rnd() * 0.2, z]), [0, 0, 0], 8); }
for (const [x, z] of [[-1.3, 0.7], [1.3, 0.6], [-0.6, -1.2], [2.1, -0.8], [-2.3, -0.6]]) ore(V(SWP, [x, 0, z]), 0.65);
const FROG = grp(scene, V(SWP, [0, 0.35, 0.3])); { const gm = mat('frog', {color: '#5fb040'}); ball(FROG, 0.34, gm, [0, 0.22, 0], 14).scale.set(1.15, 0.8, 1); for (const s of [-1, 1]) { ball(FROG, 0.12, gm, [s * 0.17, 0.5, 0.12], 10); ball(FROG, 0.075, mat('wht', {color: '#ffffff'}), [s * 0.17, 0.52, 0.2], 8); ball(FROG, 0.035, M_DARK, [s * 0.17, 0.52, 0.27], 6); ball(FROG, 0.16, gm, [s * 0.36, 0.08, 0.12], 8).scale.set(1, 0.6, 1.3); } rb(FROG, 0.3, 0.025, 0.02, M_DARK, [0, 0.2, 0.34], 0.005); }
ore(V(SWP, [0, 0, 0.3]), 0.8);
const GD = V(G, [-60, 0, 0]);
{ rb(scene, 4.4, 2.6, 2.6, mat('cot', {color: '#f2e6cc'}), V(GD, [0, 1.3, -5]), 0.05); cyl(scene, 0.05, 3.3, 1.9, mat('roof', {color: '#b5593a'}), V(GD, [0, 3.5, -5]), [0, PI / 4, 0], 4); rb(scene, 0.8, 1.6, 0.1, M_WOOD, V(GD, [-0.9, 0.8, -3.68]), 0.03); P.window_(scene, V(GD, [1.0, 1.5, -3.66]), 0.9, 0.8);
  for (let i = 0; i < 13; i++) rb(scene, 0.16, 0.9, 0.05, mat('fen', {color: '#fbf6ea'}), V(GD, [-3.6 + i * 0.6, 0.45, -2.6]), 0.02); rb(scene, 7.6, 0.09, 0.05, mat('fen', {}), V(GD, [0, 0.62, -2.55]), 0.01);
  rb(scene, 3.4, 0.2, 1.6, M_MUD, V(GD, [0, 0.1, 0]), 0.05); P.tree(scene, V(GD, [-4.6, 0, -4]), 1.5); P.tree(scene, V(GD, [4.8, 0, -4.5]), 1.6); }
const CARR = [-1.3, -0.75, 0.75, 1.3].map((x, i) => { const g = grp(scene, V(GD, [x, 0.2, 0.1])); cyl(g, 0.12, 0.05, 0.22, mat('carr', {color: '#f08a2a'}), [0, 0.04, 0], [0, 0, 0], 10); for (const a of [-0.35, 0, 0.35]) cyl(g, 0.012, 0.05, 0.42, mat('leafC', {color: '#4a9a3a'}), [a * 0.35, 0.32, 0], [0, 0, -a], 6); return g; });
const GORE = ore(V(GD, [0, 0, 0.1]), 1.1); const FCAR = grp(scene, [0, HIDE, 0]); cyl(FCAR, 0.13, 0.02, 0.6, mat('carr', {}), [0, 0, 0], [0, 0, 0], 10); for (const a of [-0.35, 0, 0.35]) cyl(FCAR, 0.012, 0.05, 0.42, mat('leafC', {}), [a * 0.35, 0.48, 0], [0, 0, -a], 6);
const GNOME = grp(scene, [0, HIDE, 0]); { cyl(GNOME, 0.24, 0.32, 0.6, mat('gnB', {color: '#2f5fa0'}), [0, 0.3, 0], [0, 0, 0], 14); ball(GNOME, 0.24, mat('gnF', {color: '#f6d0b0'}), [0, 0.74, 0], 14); const bd = ball(GNOME, 0.22, mat('wht', {}), [0, 0.6, 0.1], 12); bd.scale.set(1, 1.1, 0.8); cyl(GNOME, 0.0, 0.29, 0.62, mat('gnH', {color: '#cf3b2c'}), [0, 1.14, 0], [0, 0, 0], 14); ball(GNOME, 0.06, mat('gnN', {color: '#f0a080'}), [0, 0.75, 0.25], 8); for (const s of [-1, 1]) { ball(GNOME, 0.04, M_DARK, [s * 0.09, 0.84, 0.21], 6); ball(GNOME, 0.09, mat('boot', {color: '#5a3a24'}), [s * 0.13, 0.05, 0.12], 8); } }
MOVERS.push(() => { GNOME.position.y = HIDE; FCAR.position.y = HIDE; ORES.forEach(([g]) => { g.position.y = 0; }); GORE.position.y = HIDE; });
function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }
