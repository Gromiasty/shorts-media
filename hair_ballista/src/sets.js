// ---------- #30 materials ----------
const grassTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#8fb85a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#a2c96a', 70, 60, 0.3); brush(g, w, h, '#779f48', 40, 30, 0.25);
  for (let i = 0; i < 70; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 4, y - 14, 3, 'rgba(70,110,40,0.5)'); } }, [10, 10]);
const plankTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#a87850'; g.fillRect(0, 0, w, h); brush(g, w, h, '#b98a60', 50, 50, 0.3); for (let y = 0; y < h; y += 64) line(g, 0, y, w, y, 5, 'rgba(70,42,24,0.6)'); }, [3, 2]);
const M_GRASS = paint({map: grassTex}), M_PLANK = paint({map: plankTex});
const M_BRONZE = paint({color: '#e0a13a', metalness: 0.25, roughness: 0.35, emissive: '#c07a18', emissiveIntensity: 0.4});
const M_FE = paint({color: '#8b949c', metalness: 0.2, roughness: 0.6}), M_STEEL = paint({color: '#dbe8f2', metalness: 0.25, roughness: 0.25, emissive: '#8aa4b8', emissiveIntensity: 0.25});
const M_HOT = paint({color: '#ff8a2a', emissive: '#ff5a10', emissiveIntensity: 0.9}), M_GRIP = mat('grip', {color: '#6a4028'}), M_ORE = mat('ore', {color: '#b5482c'}), M_ORE2 = mat('ore2', {color: '#8e3520'});
const M_COPPER = mat('copper', {color: '#cf7040'}), M_TIN = mat('tin', {color: '#dfe5ea'}), M_CLAY = mat('clay', {color: '#c08a5e'}), M_DARK = mat('darkh', {color: '#2c2420'});
const M_WOODL = mat('woodL', {color: '#b8824e'}), M_WOODD = mat('woodD', {color: '#7e5230'}), M_ARM = mat('armW', {color: '#e8c48a'}), M_ROPE = mat('rope', {color: '#efe2be'}), M_ROCK = mat('shotR', {color: '#c9c4b8'}), M_GOLDARM = paint({color: '#ffd84a', emissive: '#ffb010', emissiveIntensity: 0.8});
// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.75) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const eng = pp('engineer', {...BASE, seed: 61, top: '#2f7f86', topShade: '#226068', hair: '#5a3420', face: 'smirk', apron: '#9a6a40', apronShade: '#7a5030', mustache: '#5a3420'});
const gen = pp('general', {...BASE, seed: 62, top: '#b3232d', topShade: '#8c1a24', hair: '#3a2416', face: 'smirk', cap: {type: 'helmet', color: '#e0b040'}});
const poly = pp('writer', {...BASE, seed: 63, top: '#f4efe0', topShade: '#d6cfb8', hair: '#8a8378', face: 'smirk', cap: {type: 'laurel', color: '#5f8f3a'}});
const lady = pp('lady', {...BASE, seed: 64, top: '#d8628a', topShade: '#b04a6e', hair: '#c9602a', face: 'happy', lips: '#c0303a', lashes: true, cap: {type: 'waves', color: '#c9602a'}});
const ladyS = pp('lady short', {...BASE, seed: 64, top: '#d8628a', topShade: '#b04a6e', hair: '#c9602a', face: 'shock', lips: '#c0303a', lashes: true});
const captain = pp('captain', {...BASE, seed: 65, top: '#2f5fa0', topShade: '#244a80', hair: '#2a1a12', face: 'happy', cap: {type: 'persian', color: '#e8dcc0'}, mustache: '#2a1a12'});
const archer = pp('archer', {...BASE, seed: 66, top: '#5a8a3a', topShade: '#456c2c', hair: '#8a4a22', face: 'smirk', cap: {type: 'hood', color: '#4a7a30'}});
const you = pp('customer', {...BASE, seed: 67, top: '#f2f2f4', topShade: '#cfd2da', hair: '#3a2a20', face: 'shock'});
const SOLC = [['#b3232d', '#8c1a24', '#9aa4aa'], ['#c4562a', '#96401e', '#9aa4aa'], ['#4a7a4a', '#385e38', '#9aa4aa'], ['#d8a02a', '#b0801c', '#8a949a'], ['#6a4a8a', '#523870', '#b08a4a']];
const SOL = SOLC.map(([t, s, c], i) => pp('soldier' + i, {...BASE, seed: 70 + i, top: t, topShade: s, hair: ['#3a2416', '#d8882a', '#2a2018', '#8a5a2a'][i % 4], face: i % 3 ? 'happy' : 'smirk', cap: {type: 'helmet', color: c}}));
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];
const A = [0, 0, 0], F = [300, 0, 0], O = [600, 0, 0], M = [900, 0, 0], G = [1200, 0, 0], Q = [1500, 0, 0];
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
const FLORA = []; { const cols = ['#ffffff', '#f2c43a', '#e86a5a', '#8a6ad0']; for (const [o, zz] of [[A, 0], [[1200, 0, 0], 2]]) for (let i = 0; i < 34; i++) { const x = (rnd() - 0.5) * 6.5, z = zz + 2.2 + rnd() * 3.0; const g = grp(scene, V(o, [x, 0, z]), [0, rnd() * 6, 0], 0.8 + rnd() * 0.5); FLORA.push(g);
  if (i % 3) { for (const a of [-0.4, 0, 0.4]) cyl(g, 0.002, 0.022, 0.2, mat('tuftG', {color: '#5f9438'}), [a * 0.12, 0.09, 0], [0, 0, -a], 5); if (i % 3 === 1) { cyl(g, 0.008, 0.008, 0.2, mat('tuftG', {}), [0, 0.1, 0], [0, 0, 0], 5); ball(g, 0.05, mat('flw' + i % 4, {color: cols[i % 4]}), [0, 0.22, 0], 7).scale.set(1, 0.6, 1); } } else ball(g, 0.07, mat('rock#a9a69a', {color: '#a9a69a'}), [0, 0.03, 0], 6).scale.set(1.4, 0.7, 1); } }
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

// ---------- the ballista ----------
const hairTex = (a, b, c) => tex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { line(g, x, 0, x, h, 7, b); line(g, x + 7, 0, x + 7, h, 4, c); } });
const M_HAIR = paint({map: hairTex('#a8622c', '#6e3a18', '#d88c4a')}), M_HAIRT = paint({map: hairTex('#d8502c', '#8e2414', '#ff8a5a')}), M_BLOND = paint({map: hairTex('#f2c24a', '#c08a20', '#fff0a0'), emissive: '#a87818', emissiveIntensity: 0.25, side: THREE.DoubleSide});
// one spring: a skein of hair whose middle turns with the arm while the ends stay fixed
function skein(parent, at, R = 0.17, H = 1.0) {
  const geo = new THREE.CylinderGeometry(R, R, H, 56, 24, true), src = geo.attributes.position.array.slice(), m = mesh(parent, geo, M_HAIR, at); let last = '';
  m.userData.twist = (tw, fat = 1, wob = 0, ph = 0) => { const key = [tw, fat, wob, ph].map(v => v.toFixed(3)).join(); if (key === last) return; last = key; const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = src[i * 3], y = src[i * 3 + 1], z = src[i * 3 + 2], a = Math.atan2(z, x), v = Math.abs(y / (H / 2)), mid = 1 - v; const r = R * fat * (1 + 0.09 * Math.cos(a * 14)) * (1 - 0.32 * mid * Math.min(1, Math.abs(tw) / 5)), b = a - tw * mid; p.setXYZ(i, Math.cos(b) * r + wob * Math.sin(ph) * Math.cos(v * PI / 2), y, Math.sin(b) * r); }
    p.needsUpdate = true; geo.computeVertexNormals(); };
  m.userData.twist(1.6); return m; }
const SX = 0.56, YA = 1.38, AL = 0.86, HALF = SX + AL * Math.cos(5 * PI / 180);
function ballista(parent = scene) {
  const g = grp(parent, [0, HIDE, 0]), u = g.userData;
  for (const y of [0.8, 1.96]) { rb(g, 1.86, 0.15, 0.46, M_WOODL, [0, y, 0], 0.03); for (const x of [-0.88, 0.88]) rb(g, 0.06, 0.17, 0.48, M_BRONZE, [x, y, 0], 0.01); }
  for (const x of [-0.27, 0.27]) rb(g, 0.1, 1.02, 0.34, M_WOODL, [x, YA, 0], 0.02);
  for (const x of [-0.86, 0.86]) rb(g, 0.09, 1.02, 0.09, M_BRONZE, [x, YA, 0.17], 0.02);
  for (const s of [-1, 1]) for (const y of [0.69, 2.07]) { cyl(g, 0.21, 0.23, 0.09, M_BRONZE, [s * SX, y, 0], [0, 0, 0], 20); rb(g, 0.5, 0.05, 0.07, M_FE, [s * SX, y + (y > 1 ? 0.06 : -0.06), 0], 0.01); }
  u.sk = [-1, 1].map(s => skein(g, [s * SX, YA, 0]));
  u.arm = [-1, 1].map(s => { const a = grp(g, [s * SX, YA, 0]); const c = cyl(a, 0.045, 0.07, AL + 0.2, M_ARM, [s * (AL / 2 - 0.1), 0, 0], [0, 0, -s * PI / 2], 12); cyl(a, 0.065, 0.065, 0.06, M_BRONZE, [s * (AL - 0.04), 0, 0], [0, 0, PI / 2], 12); a.userData.rod = c; return a; });
  u.str = [0, 1].map(() => cyl(g, 0.022, 0.022, 1, M_ROPE, [0, YA, 0], [0, 0, 0], 8));
  rb(g, 0.24, 0.16, 2.5, M_WOODD, [0, 1.16, -0.85], 0.03); rb(g, 0.1, 0.05, 2.4, M_WOODL, [0, 1.26, -0.85], 0.01);
  cyl(g, 0.1, 0.13, 0.85, M_WOODD, [0, 0.62, -0.35], [0, 0, 0], 12); for (const [x, z] of [[-0.6, 0.35], [0.6, 0.35], [0, -1.35]]) { const d = Math.hypot(x, z + 0.35), b = cyl(g, 0.055, 0.065, Math.hypot(d, 0.72), M_WOODD, [x / 2, 0.36, (z - 0.35) / 2], [0, 0, 0], 8); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-x, 0.72, -(z + 0.35)).normalize()); }
  u.win = grp(g, [0, 1.12, -2.0]); cyl(u.win, 0.09, 0.09, 0.7, M_WOODL, [0, 0, 0], [0, 0, PI / 2], 14); for (const s of [-1, 1]) for (const r of [0, PI / 2]) rb(u.win, 0.05, 0.66, 0.05, M_FE, [s * 0.38, 0, 0], 0.01, [r, 0, 0]);
  u.rope = cyl(g, 0.018, 0.018, 1, M_ROPE, [0, 1.3, -1.6], [PI / 2, 0, 0], 6);
  u.shot = ball(g, 0.15, M_ROCK, [0, YA + 0.03, 0.2], 14);
  // pull 0..1 for each side, twist added, fatness, wobble (plucking)
  u.set = ({l = 0, r = 0, tw = [1.6, 1.6], fat = [1, 1], wob = [0, 0], ph = 0, stone = true, sz = null, tight = [0, 0], glowA = 0, out = 0} = {}) => {
    const tip = [l, r].map((q, i) => { const s = i ? 1 : -1, th = (5 - 55 * q) * PI / 180; u.arm[i].rotation.y = -s * th; u.arm[i].position.x = s * (SX + out); u.sk[i].userData.twist(s * (tw[i] + 55 * q * PI / 180 * 1.6), fat[i], wob[i], ph); u.sk[i].material = tight[i] ? M_HAIRT : M_HAIR; u.arm[i].userData.rod.material = glowA ? M_GOLDARM : M_ARM; return [s * (SX + out + AL * Math.cos(th)), AL * Math.sin(th)]; });
    const cx = 0, za = (tip[0][1] + tip[1][1]) / 2, wd = (tip[1][0] - tip[0][0]) / 2, pz = za - Math.sqrt(Math.max(0.0004, HALF * HALF - wd * wd)); u.pz = pz;
    u.str.forEach((c, i) => { const a = new THREE.Vector3(tip[i][0], YA, tip[i][1]), b = new THREE.Vector3(cx, YA, pz), d = b.clone().sub(a), n = d.length(); c.position.copy(a.add(b).multiplyScalar(0.5)); c.scale.set(1, n, 1); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); c.visible = out < 0.05; });
    const rz = (pz - 2.0) / 2; u.rope.position.z = rz; u.rope.scale.y = Math.max(0.05, pz + 2.0); u.rope.position.y = 1.3; u.shot.visible = stone; u.shot.position.z = sz ?? pz + 0.16; };
  u.set(); return g; }
const B = ballista(); MOVERS.push(() => { B.position.y = HIDE; B.rotation.set(0, 0, 0); B.scale.setScalar(1); });
const setB = (o, p, ry = 0, s = 1, q = {}) => { B.position.set(...V(o, p)); B.rotation.set(0, ry * PI / 180, 0); B.scale.setScalar(s); B.userData.set(q); B.updateMatrixWorld(true); };
const onB = (x, y, z) => { const v = new THREE.Vector3(x, y, z); B.localToWorld(v); return [v.x, v.y, v.z]; };
// a shampoo-commercial mane: ribbons of blond hair that wave
const MANE = []; for (let i = 0; i < 14; i++) { const geo = new THREE.CylinderGeometry(0.17, 0.17, 2.6, 14, 22, false), src = geo.attributes.position.array.slice(), m = mesh(scene, geo, M_BLOND, [0, HIDE, 0]); m.userData.wave = (t, o, side, spread) => { const p = geo.attributes.position; m.position.set(...o);
  for (let k = 0; k < p.count; k++) { const s = (1.3 - src[k * 3 + 1]) / 2.6, tp = 1.15 * (1 - 0.9 * s * s), wv = Math.sin(t * 9 + s * 7 + i); p.setXYZ(k, src[k * 3] * tp + side * (1.75 * s * spread + 0.1 * s) + 0.14 * wv * s, src[k * 3 + 2] * tp + 1.25 * Math.sin(s * 2.7) - 0.75 * s * s + 0.16 * Math.sin(t * 8 + s * 6 + i * 2) * s, src[k * 3 + 2] * tp + 0.5 * s + 0.03 * i); } p.needsUpdate = true; geo.computeVertexNormals(); }; m.frustumCulled = false; MANE.push(m); }
MOVERS.push(() => hideAt(...MANE));
// comb, scissors, braid, hair ball, bow ties
const COMB = grp(scene, [0, HIDE, 0]); rb(COMB, 0.7, 0.12, 0.05, mat('comb', {color: '#8a3aa0'}), [0, 0, 0], 0.03); for (let i = 0; i < 9; i++) rb(COMB, 0.035, 0.24, 0.04, mat('comb', {}), [-0.31 + i * 0.077, -0.15, 0], 0.01);
const SCIS = grp(scene, [0, HIDE, 0]); const SCB = [-1, 1].map(s => { const g = grp(SCIS); rb(g, 0.07, 0.5, 0.03, M_STEEL, [0, 0.25, 0.02 * s], 0.01); const r = mesh(g, new THREE.TorusGeometry(0.085, 0.025, 8, 18), mat('scH', {color: '#cf3b2c'}), [s * -0.06, -0.12, 0.02 * s]); return g; });
const snip = a => { SCB[0].rotation.z = a; SCB[1].rotation.z = -a; };
const BRAID = grp(scene, [0, HIDE, 0]); for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const b = ball(BRAID, 0.1 - i * 0.006, mat('hairO', {color: '#c9602a'}), [s * 0.045, -i * 0.1, 0.03 * (i % 2)], 10); b.scale.set(1, 1.3, 0.9); b.rotation.z = s * 0.6; } rb(BRAID, 0.16, 0.06, 0.16, mat('ribR', {color: '#e6b543'}), [0, 0.1, 0], 0.02); rb(BRAID, 0.13, 0.05, 0.13, mat('ribR', {}), [0, -0.78, 0], 0.02);
const HBM = [['#a8622c', '#6e3a18', '#d88c4a'], ['#6e3a18', '#43210c', '#a8683c'], ['#e0ac48', '#a87420', '#ffe08a'], ['#3a2a20', '#1c120c', '#6a5040'], ['#c9602a', '#8e3a14', '#f29a5c']].map(c => { const m = paint({map: hairTex(...c)}); return m; });
const HB = grp(scene, [0, HIDE, 0]); { const cs = ['#a8622c', '#6e3a18', '#d8a040', '#3a2a20', '#c9602a']; for (let i = 0; i < 46; i++) { const a = i * 2.4, y = 1 - i / 46 * 1.5, r = Math.sqrt(Math.max(0, 1 - y * y)); const b = ball(HB, 0.4 + 0.08 * (i % 3), HBM[i % 5], [Math.cos(a) * r * 0.95, 0.75 + y * 0.8, Math.sin(a) * r * 0.75], 16); b.rotation.set(i * 1.3, i * 0.7, i * 2.1); b.scale.set(1.15, 0.8, 1); mat('hairC' + i % 5, {color: cs[i % 5]}); } for (let i = 0; i < 20; i++) { const a = -1.4 + i * 0.147; const c = mesh(HB, new THREE.TorusGeometry(0.2 + 0.05 * (i % 3), 0.03, 6, 14, 4), mat('hairC' + i % 5, {}), [Math.sin(a) * 1.3, 0.8 + Math.cos(a * 1.3) * 0.85, 0.65 + 0.15 * (i % 2)], [0, 0, i]); } }
const BOWS = [0, 1].map(() => { const g = grp(scene, [0, HIDE, 0]), m = mat('pinkB', {color: '#f05a9a'}); for (const s of [-1, 1]) { const c = cyl(g, 0.05, 0.2, 0.28, m, [s * 0.17, 0, 0], [0, 0, s * PI / 2], 12); c.scale.z = 0.5; rb(g, 0.09, 0.34, 0.03, m, [s * 0.09, -0.2, 0], 0.01, [0, 0, s * 0.3]); } ball(g, 0.08, mat('pinkD', {color: '#c83a78'}), [0, 0, 0.04], 10); return g; });
const FLW = ['#ffffff', '#f2c43a', '#8a6ad0', '#ff8a5a', '#ffffff', '#f2c43a', '#8a6ad0'].map((c, i) => { const g = grp(scene, [0, HIDE, 0]); for (let k = 0; k < 5; k++) ball(g, 0.07, mat('pet' + c, {color: c}), [Math.cos(k * 1.257) * 0.09, Math.sin(k * 1.257) * 0.09, 0], 8); ball(g, 0.06, mat('petC', {color: '#e6952a'}), [0, 0, 0.03], 8); return g; });
const SHOT = ball(scene, 0.2, M_ROCK, [0, HIDE, 0], 14);
MOVERS.push(() => { [COMB, SCIS, BRAID, HB, ...BOWS, ...FLW, SHOT].forEach(g => { g.position.y = HIDE; g.rotation.set(0, 0, 0); g.scale.setScalar(1); }); });
// scroll, crate pedestal, archer's bow, table, lyre, notes, arrows, poster
const SCROLL = grp(scene, [0, HIDE, 0]); rb(SCROLL, 0.75, 0.55, 0.02, mat('pap', {color: '#f4e8c8'}), [0, 0, 0], 0.01); for (const x of [-0.4, 0.4]) cyl(SCROLL, 0.05, 0.05, 0.66, M_GRIP, [x, 0, 0.01], [0, 0, 0], 8); for (let i = 0; i < 4; i++) rb(SCROLL, 0.5, 0.025, 0.01, M_DARK, [0, 0.16 - i * 0.1, 0.02], 0.004);
function bowProp() { const g = grp(scene, [0, HIDE, 0]), segs = []; for (let i = 0; i < 16; i++) segs.push(cyl(g, 0.03, 0.03, 0.14, M_WOODD, [0, 0, 0], [0, 0, 0], 8)); const st = [0, 1].map(() => cyl(g, 0.01, 0.01, 1, M_ROPE, [0, 0, 0], [0, 0, 0], 6)); const arrow = grp(g); cyl(arrow, 0.013, 0.013, 1.0, M_ARM, [0.1, 0, 0], [0, 0, PI / 2], 6); cyl(arrow, 0, 0.04, 0.12, M_FE, [0.64, 0, 0], [0, 0, -PI / 2], 8);
  const link = (m, a, b) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0), n = d.length(); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return n; };
  g.userData.bend = q => { const th = 0.5 + 0.75 * q, LL = 0.85, R = LL / th, pt = s => { const a = s * th; return [R * (Math.cos(a) - 1), R * Math.sin(a)]; }; segs.forEach((c, i) => { const a = pt(-1 + i / 8), b = pt(-1 + (i + 1) / 8); c.scale.y = link(c, a, b) / 0.14 * 1.06; }); const e = [pt(-1), pt(1)], n = [e[0][0] - 0.62 * q, 0]; st.forEach((s, i) => { s.scale.y = link(s, e[i], n); }); arrow.position.x = n[0] + 0.4; g.userData.nock = n[0]; }; g.userData.bend(0); return g; }
const BOW = bowProp();
const TAB = grp(scene, [0, HIDE, 0]); rb(TAB, 1.9, 0.1, 1.0, M_WOODL, [0, 0.9, 0], 0.03); for (const [x, z] of [[-0.8, 0.38], [-0.8, -0.38], [0.8, -0.38]]) rb(TAB, 0.12, 0.86, 0.12, M_WOODD, [x, 0.43, z], 0.02); cyl(TAB, 0.075, 0.05, 0.86, M_ARM, [0.8, 0.43, 0.38], [0, 0, 0], 12); cyl(TAB, 0.075, 0.075, 0.07, M_BRONZE, [0.8, 0.05, 0.38], [0, 0, 0], 12); P.barrel(TAB, [0.55, 0.95, -0.1], 0.5); { const pl = cyl(TAB, 0.2, 0.15, 0.04, M_CLAY, [-0.55, 0.97, 0.15], [0, 0, 0], 16); ball(TAB, 0.09, mat('app', {color: '#cf3b2c'}), [-0.55, 1.06, 0.15], 10); ball(TAB, 0.08, mat('app2', {color: '#8ab03a'}), [-0.44, 1.05, 0.12], 10); }
const LYRE = grp(scene, [0, HIDE, 0]); { const am = M_BRONZE; rb(LYRE, 0.42, 0.2, 0.09, am, [0, 0, 0], 0.05); for (const s of [-1, 1]) { mesh(LYRE, new THREE.TorusGeometry(0.28, 0.035, 8, 16, 1.9), am, [s * 0.02, 0.3, 0], [0, 0, s > 0 ? -1.0 : PI - 0.9]); } rb(LYRE, 0.66, 0.05, 0.05, am, [0, 0.56, 0], 0.02); for (let i = 0; i < 5; i++) cyl(LYRE, 0.008, 0.008, 0.52, M_ROPE, [-0.12 + i * 0.06, 0.3, 0.02], [0, 0, 0], 5); }
const noteTex = c => tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineCap = 'round'; for (const [col, x] of [['#2a2320', 12], [c, 0]]) { g.strokeStyle = g.fillStyle = col; g.lineWidth = 12 + x; g.beginPath(); g.moveTo(80, 92); g.lineTo(80, 22); g.quadraticCurveTo(104, 34, 104, 56); g.stroke(); g.beginPath(); g.ellipse(62, 96, 24 + x / 2, 17 + x / 2, -0.3, 0, 7); g.fill(); } });
const NOTES = [['#ffe14a', 4], ['#ff6a5a', 4], ['#6ad0ff', 4], ['#ffe14a', 4]].flatMap(([c, n]) => { const tx = noteTex(c); return Array.from({length: n}, () => decal(tx, 0.4, 0.4)); });
const notes = (t, o, set, n = 4, dx = 0, sc = 1) => { for (let i = 0; i < n; i++) { const d = NOTES[set * 4 + i], q = (t * 0.9 + i / n) % 1; d.position.set(o[0] + dx * q + 0.22 * Math.sin(q * 7 + i * 2), o[1] + 1.1 * q, o[2]); d.scale.setScalar(sc * Math.min(1, q * 5) * (q > 0.85 ? (1 - q) / 0.15 : 1)); d.quaternion.copy(camera.quaternion); } };
const arcTex = tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (const [c, lw] of [['#2a2320', 40], ['#ffe14a', 24]]) { g.strokeStyle = g.fillStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(128, 128, 84, 0.2, 5.0); g.stroke(); const x = 128 + 84 * Math.cos(5.0), y = 128 + 84 * Math.sin(5.0), e = (lw - 24) / 2; g.beginPath(); g.moveTo(x + 46 + e, y + 6); g.lineTo(x - 14 - e, y - 44 - e); g.lineTo(x - 10 - e, y + 46 + e); g.closePath(); g.fill(); } });
const TWA = [0, 1].map(() => { const m = mesh(scene, new THREE.PlaneGeometry(1, 1), tmat(arcTex), [0, HIDE, 0], [-PI / 2, 0, 0], false); m.layers.set(2); return m; });
const POSTER = grp(scene, [0, HIDE, 0]); panel(POSTER, tex(512, 640, (g, w, h) => { g.fillStyle = '#f0dfb4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#fff4d4', 30, 40, 0.25); g.textAlign = 'center'; g.fillStyle = '#2a2320'; g.font = FONT(96); g.fillText('WANTED', w / 2, 110); g.fillStyle = '#a8622c'; g.beginPath(); g.ellipse(w / 2, 300, 120, 120, 0, PI, 0); g.lineTo(w / 2 + 130, 440); g.quadraticCurveTo(w / 2 + 100, 470, w / 2 + 70, 430); g.lineTo(w / 2 + 70, 300); g.quadraticCurveTo(w / 2, 240, w / 2 - 70, 300); g.lineTo(w / 2 - 70, 430); g.quadraticCurveTo(w / 2 - 100, 470, w / 2 - 130, 440); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = '#43291c'; g.stroke(); g.fillStyle = '#cf3b2c'; g.font = FONT(70); g.fillText('YOUR HAIR', w / 2, 580); g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16); }), 1.7, 2.12, [0, 0, 0.05]); rb(POSTER, 1.9, 2.32, 0.08, M_WOODD, [0, 0, 0], 0.03); for (const x of [-0.7, 0.7]) rb(POSTER, 0.12, 3.2, 0.1, M_WOODL, [x, -0.6, -0.1], 0.02);
const wildTex = tex(256, 192, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#5a3420'; g.strokeStyle = '#43291c'; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); g.moveTo(22, 186); for (let i = 0; i <= 14; i++) { const a = PI + PI * i / 14, r = i % 2 ? 82 : 122; g.lineTo(128 + Math.cos(a) * r * 0.98, 176 + Math.sin(a) * r * (1.25 - 0.1 * (i % 3))); } g.lineTo(234, 186); g.quadraticCurveTo(128, 90, 22, 186); g.closePath(); g.fill(); g.stroke(); });
const WILD = decal(wildTex, 0.98, 0.74);
const HAM = null; MOVERS.push(() => { [SCROLL, BOW, TAB, LYRE, POSTER].forEach(g => { g.position.y = HIDE; g.rotation.set(0, 0, 0); g.scale.setScalar(1); }); hideAt(...NOTES, ...TWA, WILD); });

// ---------- the wall range (set G) ----------
plane(G, 200, 160, M_GRASS, 0); [[-30, -44, 13], [0, -54, 17], [32, -46, 14]].forEach(([x, z, r], i) => { const b = ball(scene, r, mat('hillA' + i % 2, {}), V(G, [x, -r * 0.5, z]), 20); b.scale.set(1.8, 0.8, 1.2); });
const M_WALL = mat('wallS', {color: '#d8c8a4'}), M_WALL2 = mat('wallS2', {color: '#c4b28c'}), WZ = -9;
for (const s of [-1, 1]) { rb(scene, 5, 4.4, 1.2, M_STONE, V(G, [s * 5.1, 2.2, WZ]), 0.04); for (let i = 0; i < 4; i++) rb(scene, 0.7, 0.6, 1.2, M_WALL, V(G, [s * (3.1 + i * 1.3), 4.7, WZ]), 0.03); cyl(scene, 1.4, 1.5, 6.4, M_WALL2, V(G, [s * 8, 3.2, WZ]), [0, 0, 0], 18); cyl(scene, 0.05, 1.8, 2.0, mat('roofR', {color: '#b5493a'}), V(G, [s * 8, 7.4, WZ]), [0, 0, 0], 18); }
const BLK = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const x = -2.17 + i * 0.87 + (j % 2 ? 0.0 : 0), y = 0.33 + j * 0.66; BLK.push([rb(scene, 0.85, 0.64, 1.15, (i + j) % 2 ? M_WALL : M_WALL2, V(G, [x, y, WZ]), 0.04), x, y, rnd(), rnd(), rnd()]); }
const wall = (dt) => BLK.forEach(([b, x, y, a, c, d]) => { if (dt <= 0) { b.position.set(...V(G, [x, y, WZ])); b.rotation.set(0, 0, 0); return; } const f = 1.2 / (0.5 + Math.hypot(x, y - 1.9)), vx = x * 2.6 * f + (a - 0.5) * 2, vy = 3 + 5 * c * f, vz = (d - 0.25) * 9 * f; const yy = y + vy * dt - 7 * dt * dt; b.position.set(...V(G, [x + vx * dt, Math.max(0.3, yy), WZ + vz * dt])); b.rotation.set(dt * 6 * (a - 0.5), dt * 4 * c, dt * 7 * (d - 0.5)); });
MOVERS.push(() => wall(0)); for (const [x, z, s] of [[-7, -4.5, 1.4], [7.4, -5, 1.5]]) P.tree(scene, V(G, [x, 0, z]), s);

// ---------- the workshop (set F) ----------
plane(F, 40, 30, M_PLANK, 0); rb(scene, 18, 7, 0.3, mat('fW', {color: '#e6cfa0'}), V(F, [0, 3.5, -4.2]), 0.03); for (const x of [-5, -2.2, 2.2, 5]) rb(scene, 0.26, 7, 0.3, M_WOODD, V(F, [x, 3.5, -4.0]), 0.03); rb(scene, 18, 0.28, 0.4, M_WOODD, V(F, [0, 4.6, -3.95]), 0.03);
P.window_(scene, V(F, [0, 2.9, -4.02]), 1.8, 1.6);
rb(scene, 3.4, 0.1, 0.5, M_WOODL, V(F, [3.6, 2.9, -3.8]), 0.02); rb(scene, 3.4, 0.1, 0.5, M_WOODL, V(F, [-3.6, 2.9, -3.8]), 0.02);
const HANK = (at, c, n = 3) => { for (let i = 0; i < n; i++) { const g = grp(scene, V(F, [at[0] + i * 0.55, at[1], at[2]])); const s = mesh(g, new THREE.CylinderGeometry(0.1, 0.17, 0.9, 14), paint({map: hairTex(...c[i % c.length])}), [0, -0.5, 0]); cyl(g, 0.11, 0.11, 0.09, M_ROPE, [0, -0.08, 0], [0, 0, 0], 12); } };
const HC = [['#a8622c', '#6e3a18', '#d88c4a'], ['#f2c24a', '#c08a20', '#fff0a0'], ['#4a3428', '#2a1a12', '#7a5a48'], ['#d8502c', '#8e2414', '#ff8a5a']]; HANK([2.7, 2.8, -3.6], HC, 4); HANK([-4.6, 2.8, -3.6], [HC[2], HC[3], HC[0]], 4);
for (let i = 0; i < 3; i++) ball(scene, 0.2, M_ROCK, V(F, [2.6 + i * 0.42, 3.15, -3.8]), 12); P.crate(scene, V(F, [-4.2, 2.95, -3.8]), 0.8); P.bucket(scene, V(F, [-3.2, 2.95, -3.8]), 1.0, '#8a5a3a');
P.barrel(scene, V(F, [-3.4, 0, -2.9]), 1.4); P.sack(scene, V(F, [3.4, 0, -2.8]), 1.4, 'HAIR'); P.sack(scene, V(F, [4.2, 0, -2.6]), 1.2, 'HAIR'); P.crate(scene, V(F, [-4.4, 0, -2.6]), 1.5);
for (let i = 0; i < 26; i++) { const c = mesh(scene, new THREE.TorusGeometry(0.05 + rnd() * 0.05, 0.012, 5, 10, 4.5), i % 2 ? M_ARM : mat('hairC0', {}), V(F, [(rnd() - 0.5) * 5, 0.03, 1.2 + rnd() * 2.8]), [-PI / 2, 0, rnd() * 6], false); }

// ---------- the harbour (set O) ----------
const seaTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#3f9cc4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#58b2d4', 60, 60, 0.35); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 22; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.arc(x, y, 18, PI * 1.15, PI * 1.85); g.stroke(); } }, [16, 12]);
plane(O, 160, 120, paint({map: seaTex}), 0); for (const [x, z, r, h] of [[-16, -34, 12, 9], [2, -40, 14, 11], [20, -36, 13, 8]]) P.mountain(scene, V(O, [x, -1, z]), r, h, '#b0a27a', false);
[[-7, 9, -20, 1.6], [6, 11, -24, 2.0], [14, 8, -22, 1.5]].forEach(([x, y, z, s]) => P.cloud(scene, V(O, [x, y, z]), s));
const GULLS = [[-2.2, 4.2, -2], [1.6, 4.9, -3], [2.9, 3.9, -1]].map((p, i) => P.gull(scene, V(O, p), 0.7, i * 2)); P.tickers.push(t => GULLS.forEach((g, i) => { g.userData.flap(t); g.position.x = O[0] + [-2.2, 1.6, 2.9][i] + 0.6 * Math.sin(t * 0.8 + i); }));
function amphora(parent, at, s = 1) { const g = grp(parent, at, [0, rnd() * 6, 0], s); const pts = [[0.03, 0], [0.1, 0.1], [0.2, 0.36], [0.21, 0.52], [0.13, 0.68], [0.07, 0.74], [0.07, 0.86], [0.1, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)); mesh(g, new THREE.LatheGeometry(pts, 18), mat('amph', {color: '#cf7a48', side: THREE.DoubleSide})); for (const x of [-1, 1]) mesh(g, new THREE.TorusGeometry(0.09, 0.02, 6, 12, PI), mat('amph', {}), [x * 0.1, 0.72, 0], [0, 0, -x * PI / 2]); cyl(g, 0.21, 0.21, 0.05, mat('amphD', {color: '#7a2a4a'}), [0, 0.47, 0], [0, 0, 0], 18); return g; }
const SHIP = grp(scene, O); { const sh = new THREE.Shape(); sh.moveTo(-2.1, 1.15); sh.quadraticCurveTo(-1.6, -0.55, 0, -0.55); sh.quadraticCurveTo(1.6, -0.55, 2.1, 1.25); sh.lineTo(1.85, 1.25); sh.lineTo(1.45, 0.5); sh.lineTo(-1.5, 0.5); sh.lineTo(-1.9, 1.15); sh.closePath();
  mesh(SHIP, new THREE.ExtrudeGeometry(sh, {depth: 1.1, bevelEnabled: false}), M_WOODL, [0, 0, -0.55]); rb(SHIP, 3.1, 0.12, 1.2, M_WOODD, [0, 0.5, 0], 0.03); rb(SHIP, 3.0, 0.14, 1.16, mat('blueS', {color: '#2f5fa0'}), [0, 0.2, 0], 0.03); cyl(SHIP, 0.05, 0.06, 3.2, M_WOODD, [0, 2.0, 0], [0, 0, 0], 8); cyl(SHIP, 0.035, 0.035, 2.5, M_WOODD, [0, 3.4, 0], [0, 0, PI / 2], 8);
  const sail = tex(256, 256, (g, w, h) => { g.fillStyle = '#f4ead0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e6b543'; for (let k = 0; k < 12; k++) { g.save(); g.translate(128, 128); g.rotate(k * PI / 6); g.beginPath(); g.moveTo(-14, -60); g.lineTo(0, -108); g.lineTo(14, -60); g.fill(); g.restore(); } g.beginPath(); g.arc(128, 128, 54, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#43291c'; g.stroke(); g.fillStyle = '#43291c'; for (const x of [108, 148]) { g.beginPath(); g.arc(x, 120, 7, 0, 7); g.fill(); } g.beginPath(); g.arc(128, 136, 20, 0.3, PI - 0.3); g.stroke(); }); mesh(SHIP, new THREE.PlaneGeometry(2.3, 1.9), paint({map: sail, side: THREE.DoubleSide}), [0, 2.4, 0.08]);
  for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) amphora(SHIP, [-1.15 + i * 0.46, 0.55, 0.3], 0.62); }
MOVERS.push(() => { SHIP.position.set(...V(O, [0, HIDE, 0])); SHIP.rotation.set(0, 0, 0); });
const K = V(O, [60, 0, 0]);   // the quay
plane(K, 100, 80, paint({map: seaTex}), 0); rb(scene, 26, 1.0, 9, M_STONE, V(K, [0, -0.35, 1.2]), 0.05); const QY = 0.15; P.mountain(scene, V(K, [-12, -1, -34]), 12, 9, '#b0a27a', false); P.mountain(scene, V(K, [8, -1, -38]), 14, 11, '#a4986f', false); P.cloud(scene, V(K, [-4, 8, -20]), 1.7); P.cloud(scene, V(K, [6, 10, -22]), 1.9);
for (const x of [-4.2, 4.2]) { cyl(scene, 0.45, 0.5, 4.2, M_WALL, V(K, [x, QY + 2.1, -2.6]), [0, 0, 0], 16); rb(scene, 1.3, 0.3, 1.3, M_WALL2, V(K, [x, QY + 4.3, -2.6]), 0.04); ball(scene, 0.4, M_BRONZE, V(K, [x, QY + 4.85, -2.6]), 14); }
const AMP = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r; i++) AMP.push([amphora(scene, [0, HIDE, 0], 1.0), -1.84 + i * 0.46 + r * 0.23, r * 0.62, -0.6 - (i % 2) * 0.06]); MOVERS.push(() => AMP.forEach(([g]) => { g.position.y = HIDE; }));
for (const x of [-2.6, 2.7]) P.crate(scene, V(K, [x, QY, 2.9]), 1.0, 0.3); for (let i = 0; i < 5; i++) mesh(scene, new THREE.TorusGeometry(0.22 - i * 0.035, 0.03, 6, 18), M_ROPE, V(K, [1.2, QY + 0.03, 3.4]), [-PI / 2, 0, 0]);

// ---------- the barber's room (set M) ----------
plane(M, 40, 30, M_TILE, 0); rb(scene, 18, 9, 0.3, mat('mW', {color: '#c9dcd0'}), V(M, [0, 4.5, -3.0]), 0.03); rb(scene, 18, 1.1, 0.36, mat('mW2', {color: '#b5493a'}), V(M, [0, 0.55, -2.9]), 0.02); for (const x of [-3.9, 3.9]) { cyl(scene, 0.3, 0.34, 5.5, M_WALL, V(M, [x, 2.75, -2.3]), [0, 0, 0], 16); rb(scene, 0.9, 0.22, 0.9, M_WALL2, V(M, [x, 5.5, -2.3]), 0.03); }
panel(scene, sign([['TONSOR', '#ffffff', 92]], {w: 512, h: 150, bg: '#2f5fa0', size: 92}), 2.2, 0.62, V(M, [0, 3.35, -2.8])); { const mr = cyl(scene, 0.62, 0.62, 0.06, M_BRONZE, V(M, [-1.9, 2.1, -2.78]), [PI / 2, 0, 0], 28); cyl(scene, 0.52, 0.52, 0.07, mat('mirr', {color: '#dff2f8'}), V(M, [-1.9, 2.1, -2.77]), [PI / 2, 0, 0], 28); }
rb(scene, 1.7, 0.08, 0.4, M_WOODL, V(M, [1.9, 1.75, -2.65]), 0.02); for (let i = 0; i < 4; i++) { cyl(scene, 0.08, 0.1, 0.26 + 0.06 * (i % 2), mat('pot' + i, {color: ['#cf7a48', '#6ab4d0', '#e6b543', '#8a6ad0'][i]}), V(M, [1.35 + i * 0.36, 1.94, -2.62]), [0, 0, 0], 12); }
const LOCKS = []; for (let i = 0; i < 24; i++) LOCKS.push(mesh(scene, new THREE.TorusGeometry(0.08 + rnd() * 0.06, 0.022, 6, 12, 4), mat('hairC' + i % 5, {}), V(M, [(rnd() - 0.5) * 4.4, 0.03, 1.3 + rnd() * 2.6]), [-PI / 2, 0, rnd() * 6], false)); P.plant(scene, V(M, [-3.0, 0, -1.9]), 1.5); P.plant(scene, V(M, [3.0, 0, -1.9]), 1.5);
const CRT = grp(scene, [0, HIDE, 0]); rb(CRT, 1.1, 0.8, 0.8, mat('crate', {}), [0, 0.4, 0], 0.03); for (const y of [0.1, 0.7]) rb(CRT, 1.13, 0.08, 0.83, mat('crateD', {}), [0, y, 0], 0.01); panel(CRT, sign([['HAIR', '#3a2414', 66], ['FOR WAR', '#cf3b2c', 54]], {w: 320, h: 180, bg: '#e8cf9a', size: 60}), 0.86, 0.46, [0, 0.4, 0.425]); for (let i = 0; i < 12; i++) ball(CRT, 0.17, mat('hairC' + i % 5, {}), [-0.4 + (i % 6) * 0.16, 0.84 + (i > 5 ? 0.12 : 0), (i % 3) * 0.16 - 0.16], 10); MOVERS.push(() => { CRT.position.y = HIDE; });

// ---------- the football fields (set Q) ----------
plane(Q, 300, 260, M_GRASS, -0.02); const ffTex = tex(512, 1024, (g, w, h) => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#4f9a3e' : '#5cab49'; g.fillRect(0, i * h / 10, w, h / 10 + 1); } g.strokeStyle = '#ffffff'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24); for (let i = 1; i < 10; i++) line(g, 12, i * h / 10, w - 12, i * h / 10, 8, '#ffffff'); });
const FF = [0, 1, 2, 3].map(i => mesh(scene, new THREE.PlaneGeometry(5, 9.4), paint({map: ffTex}), V(Q, [0, 0.01, -5 - i * 10]), [-PI / 2, 0, 0], false)); const FNUM = [0, 1, 2, 3].map(i => decal(tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = FONT(210); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 26; g.strokeStyle = '#2a2320'; g.strokeText(String(i + 1), 128, 136); g.fillStyle = '#ffe14a'; g.fillText(String(i + 1), 128, 136); }), 3, 3)); MOVERS.push(() => hideAt(...FNUM));
for (const z of [0, -40.4]) { const m = mat('gpost', {color: '#ffe14a'}); cyl(scene, 0.07, 0.07, 1.2, m, V(Q, [0, 0.6, z]), [0, 0, 0], 8); rb(scene, 2.2, 0.12, 0.12, m, V(Q, [0, 1.2, z]), 0.03); for (const x of [-1.05, 1.05]) cyl(scene, 0.06, 0.06, 2.6, m, V(Q, [x, 2.5, z]), [0, 0, 0], 8); }
for (let i = 0; i < 16; i++) P.tree(scene, V(Q, [(i % 2 ? 1 : -1) * (5.5 + rnd() * 5), 0, -2 - i * 2.8]), 1.3 + rnd() * 0.6);
const TRAIL = []; for (let i = 0; i < 22; i++) TRAIL.push(ball(scene, 0.16, glow('#ffffff', 1.0), [0, HIDE, 0], 8)); const BSHOT = ball(scene, 0.75, M_ROCK, [0, HIDE, 0], 16); MOVERS.push(() => hideAt(...TRAIL, BSHOT));
function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }
