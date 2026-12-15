// How It Works #22: The Animal Egypt Valued More Than People (cats in ancient Egypt), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';
import {drawCat, drawMummy, drawBastet, drawMouse, drawSnake} from '/scene/cat.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
const L = makeLook(Object.assign({bg: '#f3dfb8', fog: '#f0dcb4', fogDensity: 0.009, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 22},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 49.0;
const ws = i => WORDS[i].s, we = i => WORDS[i].e;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60}); sun.shadow.bias = -0.0008;
const ENV = {
  desert: {bg: '#bfe2f0', fog: '#f2e2c0', sky: '#fff3df', gnd: '#a08a5a', hi: 1.0, sun: '#ffe2b0', si: 1.45},
  hall:   {bg: '#e9d2a4', fog: '#e8cf9e', sky: '#fff0d4', gnd: '#8a6a44', hi: 1.0, sun: '#ffd9a0', si: 1.15},
  room:   {bg: '#e9dcc4', fog: '#eadbc0', sky: '#fff3df', gnd: '#8a7a64', hi: 1.05, sun: '#ffe7c2', si: 1.0},
  tomb:   {bg: '#4a3424', fog: '#5a4028', sky: '#ffcf8a', gnd: '#3a2a1a', hi: 0.75, sun: '#ffb860', si: 0.9},
  grey:   {bg: '#b8c2c8', fog: '#c4ccd0', sky: '#eef0f2', gnd: '#6a6a66', hi: 1.0, sun: '#f2f0e8', si: 0.9},
  green:  {bg: '#c8e0ee', fog: '#d4e4e6', sky: '#fbf8ee', gnd: '#6a7a5a', hi: 1.0, sun: '#fff0d0', si: 1.2},
  dusk:   {bg: '#f2c48e', fog: '#f0cfa4', sky: '#ffe2c0', gnd: '#7a6a7a', hi: 0.95, sun: '#ffb070', si: 1.4},
};
function env(name, o, sunOff = [6, 11, 8]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const ground = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-Math.PI / 2, 0, 0], false);
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];

// ---------- textures ----------
const sandTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#e6cc94'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f0d8a4', 120, 70, 0.45); brush(g, w, h, '#d6b87e', 90, 60, 0.35); for (let i = 0; i < 140; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 20 + rnd() * 20, y + 4, 2, 'rgba(150,115,60,0.3)'); } }, [8, 8]);
const mudTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d9b483'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e6c494', 40, 50, 0.4); for (let y = 0; y < h; y += 64) for (let x = ((y / 64) % 2) * 64; x < w; x += 128) line(g, x, y, x + 120, y, 2, 'rgba(140,100,60,0.35)'); }, [1, 1]);
const stoneTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#e2d2ae'; g.fillRect(0, 0, w, h); brush(g, w, h, '#ecdfc0', 40, 40, 0.35); for (let y = 0; y < h; y += 96) { line(g, 0, y, w, y, 3, 'rgba(130,105,70,0.5)'); for (let x = (y / 96 % 2) * 96; x < w; x += 192) line(g, x, y, x, y + 96, 3, 'rgba(130,105,70,0.5)'); } }, [1, 1]);
const waterTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#3f9cba'; g.fillRect(0, 0, w, h); brush(g, w, h, '#5fb4cc', 100, 60, 0.4); for (let i = 0; i < 120; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 24, y, 3, 'rgba(255,255,255,0.6)'); } }, [4, 4]);
const grassTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#8fae5e'; g.fillRect(0, 0, w, h); brush(g, w, h, '#9fbe6a', 120, 70, 0.4); for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 3, y - 14, 2, 'rgba(70,100,40,0.5)'); } }, [10, 10]);
const wheatTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#e2b848'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 2, y - 18, 3, i % 3 ? 'rgba(180,130,30,0.55)' : 'rgba(255,230,140,0.7)'); } }, [6, 6]);
const cobbleTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#7a7a78'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = ((y / 32) % 2) * 24; x < w; x += 48) { g.fillStyle = ['#8a8a88', '#6e6e6c', '#949290'][(x + y) % 3]; g.beginPath(); g.ellipse(x + 24, y + 16, 21, 13, 0, 0, 7); g.fill(); } }, [8, 8]);
const brickTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#6a4a3a'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = ((y / 32) % 2) * 32; x < w; x += 64) { g.fillStyle = ['#9a4a34', '#8a3e2c', '#a8563c'][(x + y) % 3]; g.fillRect(x + 2, y + 2, 60, 28); } }, [3, 2]);
const floorTex = tex(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { g.fillStyle = (x + y) / 128 % 2 ? '#e8dcc0' : '#d2c09a'; g.fillRect(x, y, 128, 128); } }, [6, 6]);
const carpetTex = tex(256, 512, (g, w, h) => { g.fillStyle = '#b8302a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8b830'; g.fillRect(0, 0, 20, h); g.fillRect(w - 20, 0, 20, h); for (let y = 20; y < h; y += 64) { g.fillStyle = '#2f8fb0'; g.fillRect(40, y, w - 80, 10); } }, [1, 3]);
// hieroglyph wall: bands of simple painted signs (eye, bird, ankh, wave, sun, cat)
const glyphs = (g, x, y, s, k) => {
  g.strokeStyle = '#4a3020'; g.fillStyle = ['#2f8fb0', '#b8302a', '#3f8a4a', '#e8b830'][k % 4]; g.lineWidth = 3;
  switch (k % 6) {
    case 0: g.beginPath(); g.ellipse(x, y, s * 0.4, s * 0.2, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, s * 0.12, 0, 7); g.fill(); break;
    case 1: g.beginPath(); g.ellipse(x, y, s * 0.3, s * 0.18, -0.3, 0, 7); g.fill(); g.beginPath(); g.arc(x + s * 0.25, y - s * 0.2, s * 0.1, 0, 7); g.fill(); break;
    case 2: g.beginPath(); g.ellipse(x, y - s * 0.25, s * 0.12, s * 0.18, 0, 0, 7); g.stroke(); g.fillRect(x - s * 0.04, y - s * 0.08, s * 0.08, s * 0.5); g.fillRect(x - s * 0.22, y - s * 0.04, s * 0.44, s * 0.07); break;
    case 3: g.beginPath(); for (let i = 0; i < 5; i++) g.lineTo(x - s * 0.4 + i * s * 0.2, y + (i % 2 ? -s * 0.1 : s * 0.1)); g.stroke(); break;
    case 4: g.beginPath(); g.arc(x, y, s * 0.2, 0, 7); g.fill(); g.stroke(); break;
    default: g.beginPath(); g.ellipse(x, y + s * 0.1, s * 0.16, s * 0.24, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x, y - s * 0.22, s * 0.12, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - s * 0.1, y - s * 0.3); g.lineTo(x - s * 0.12, y - s * 0.45); g.lineTo(x - s * 0.02, y - s * 0.33); g.moveTo(x + s * 0.1, y - s * 0.3); g.lineTo(x + s * 0.12, y - s * 0.45); g.lineTo(x + s * 0.02, y - s * 0.33); g.fill();
  }
};
const hieroTex = tex(1024, 512, (g, w, h) => { g.fillStyle = '#e8d6ae'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f2e2c0', 60, 40, 0.3);
  g.fillStyle = '#2f8fb0'; g.fillRect(0, 0, w, 26); g.fillStyle = '#e8b830'; g.fillRect(0, 26, w, 10); g.fillStyle = '#b8302a'; g.fillRect(0, h - 30, w, 30);
  for (let c = 0; c < 16; c++) { line(g, c * 64, 40, c * 64, h - 30, 2, 'rgba(90,60,30,0.4)'); for (let r = 0; r < 6; r++) glyphs(g, c * 64 + 32, 80 + r * 66, 48, c * 7 + r * 3); } }, [2, 1]);
const M_SAND = paint({map: sandTex}), M_MUD = paint({map: mudTex}), M_STONE = paint({map: stoneTex}), M_WATER = paint({map: waterTex, roughness: 0.3}), M_GRASS = paint({map: grassTex});
const M_WHEAT = paint({map: wheatTex}), M_COBBLE = paint({map: cobbleTex}), M_BRICK = paint({map: brickTex}), M_FLOOR = paint({map: floorTex}), M_CARPET = paint({map: carpetTex}), M_HIERO = paint({map: hieroTex});

// ---------- builders ----------
function palm(parent, atp, s = 1) {
  const g = grp(parent, atp, [0, rnd() * 6, 0], s); const bend = (rnd() - 0.5) * 0.3;
  for (let i = 0; i < 6; i++) cyl(g, 0.11 - i * 0.008, 0.13 - i * 0.008, 0.62, mat('palmT', {color: '#8a6a44'}), [bend * i * 0.3, 0.31 + i * 0.58, 0], [0, 0, bend * 0.2], 8);
  const top = [bend * 1.8, 3.55, 0];
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, l = ball(g, 0.75, mat('palmL', {color: i % 2 ? '#4f8a3a' : '#5f9a44'}), [top[0] + Math.cos(a) * 0.62, top[1] - 0.18, top[2] + Math.sin(a) * 0.62], 8); l.scale.set(1.0, 0.12, 0.3); l.rotation.set(0, -a, -0.45); }
  for (let i = 0; i < 4; i++) ball(g, 0.08, mat('date', {color: '#a0522a'}), [top[0] + (i - 1.5) * 0.08, top[1] - 0.25, 0.08], 6);
  return g;
}
function jar(parent, atp, s = 1, colour = '#c0703a') { const g = grp(parent, atp, [0, rnd() * 6, 0], s); const m = mat('jar' + colour, {color: colour}); ball(g, 0.2, m, [0, 0.26, 0], 12).scale.set(1, 1.3, 1); cyl(g, 0.07, 0.09, 0.14, m, [0, 0.56, 0], [0, 0, 0], 10); cyl(g, 0.1, 0.1, 0.03, m, [0, 0.63, 0], [0, 0, 0], 10); return g; }
function basket(parent, atp, s = 1, fill = null) { const g = grp(parent, atp, [0, 0, 0], s); cyl(g, 0.22, 0.17, 0.2, mat('wick', {color: '#b8894a'}), [0, 0.1, 0], [0, 0, 0], 14); cyl(g, 0.23, 0.23, 0.03, mat('wickD', {color: '#8a6232'}), [0, 0.2, 0], [0, 0, 0], 14);
  if (fill) for (let i = 0; i < 6; i++) ball(g, 0.07, mat('fr' + fill, {color: fill}), [Math.cos(i) * 0.1, 0.22, Math.sin(i) * 0.1], 8); return g; }
function mudHouse(parent, atp, w = 2.4, h = 2.2, d = 2, ry = 0, wall = '#e2c08a', o = {}) {
  const g = grp(parent, atp, [0, ry, 0]);
  rb(g, w, h, d, mat('mh' + wall, {color: wall}), [0, h / 2, 0], 0.05);
  rb(g, w + 0.1, 0.16, d + 0.1, mat('mhTop' + wall, {color: '#c8a070'}), [0, h + 0.05, 0], 0.03);                       // roof edge
  if (o.door !== false) { rb(g, 0.62, 1.15, 0.06, mat('door', {color: '#4a3020'}), [o.doorX ?? -w * 0.2, 0.58, d / 2 + 0.01], 0.02); rb(g, 0.9, 0.14, 0.45, mat('step', {color: '#cbb088'}), [o.doorX ?? -w * 0.2, 0.07, d / 2 + 0.22], 0.02); }
  rb(g, 0.36, 0.32, 0.05, mat('win', {color: '#3a2a20'}), [w * 0.25, h * 0.66, d / 2 + 0.01], 0.01);
  rb(g, 0.46, 0.06, 0.1, mat('sill', {color: '#b8946a'}), [w * 0.25, h * 0.66 - 0.19, d / 2 + 0.05], 0.01);
  if (o.awning) { const a = mesh(g, new THREE.PlaneGeometry(1.4, 0.8), mat('awn' + o.awning, {color: o.awning, side: THREE.DoubleSide}), [w * 0.15, 1.75, d / 2 + 0.38], [-1.0, 0, 0]); for (const x of [-0.6, 0.6]) cyl(g, 0.025, 0.025, 1.75, mat('pole', {color: '#7a5a3a'}), [w * 0.15 + x, 0.875, d / 2 + 0.7], [0, 0, 0], 6); }
  if (o.roofJars !== false) { jar(g, [w * 0.3, h + 0.12, -d * 0.2], 0.8, '#b8623a'); basket(g, [-w * 0.3, h + 0.12, 0.1], 0.9, '#e8b830'); }
  return g;
}
function column(parent, atp, h = 4, r = 0.32, colour = '#e2d2ae') {
  const g = grp(parent, atp);
  cyl(g, r * 1.2, r * 1.25, 0.25, mat('colB', {color: '#cbb890'}), [0, 0.125, 0], [0, 0, 0], 16);
  cyl(g, r * 0.95, r, h, mat('col' + colour, {color: colour}), [0, h / 2 + 0.25, 0], [0, 0, 0], 16);
  for (const y of [0.9, 1.0]) cyl(g, r * 1.02, r * 1.02, 0.08, mat('colBand' + y, {color: y > 0.95 ? '#2f8fb0' : '#b8302a'}), [0, h * y, 0], [0, 0, 0], 16);
  cyl(g, r * 1.6, r * 0.95, 0.55, mat('colCap', {color: '#3f8a4a'}), [0, h + 0.5, 0], [0, 0, 0], 16);
  rb(g, r * 3.4, 0.22, r * 3.4, mat('abacus', {color: '#cbb890'}), [0, h + 0.88, 0], 0.02);
  return g;
}
function pyramid(parent, atp, s = 1) { const m = mesh(parent, new THREE.ConeGeometry(1, 1, 4), mat('pyr', {color: '#e8cf92'}), atp, [0, Math.PI / 4, 0]); m.scale.set(s * 1.4, s, s * 1.4); m.position.y += s / 2; return m; }
function obelisk(parent, atp, h = 4) { const g = grp(parent, atp); rb(g, 0.5, h, 0.5, mat('obl', {color: '#d8b890'}), [0, h / 2, 0], 0.02); mesh(g, new THREE.ConeGeometry(0.36, 0.5, 4), glow('#f2c84a', 0.95), [0, h + 0.25, 0], [0, Math.PI / 4, 0]); return g; }
function felucca(parent, atp, s = 1, ry = 0, sail = '#f4ead4') {
  const g = grp(parent, atp, [0, ry, 0], s);
  const hull = rb(g, 2.4, 0.4, 0.8, mat('hull', {color: '#8a5a32'}), [0, 0.12, 0], 0.15); hull.scale.set(1, 1, 1);
  rb(g, 2.2, 0.06, 0.7, mat('deck', {color: '#b88a54'}), [0, 0.33, 0], 0.02);
  cyl(g, 0.04, 0.05, 2.8, mat('mast', {color: '#6a4a2a'}), [0.1, 1.7, 0], [0, 0, 0], 6);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(1.4, 0.3); sh.lineTo(-0.2, 2.6); sh.lineTo(0, 0);
  mesh(g, new THREE.ShapeGeometry(sh), mat('sail' + sail, {color: sail, side: THREE.DoubleSide}), [-0.5, 0.55, 0.02], [0, 0, 0], false);
  return g;
}
function silo(parent, atp, h = 3, r = 0.9) {
  const g = grp(parent, atp);
  cyl(g, r * 0.85, r, h, mat('silo', {color: '#d9b483'}), [0, h / 2, 0], [0, 0, 0], 18);
  const d = ball(g, r * 0.86, mat('silo', {}), [0, h, 0], 18); d.scale.set(1, 0.9, 1);
  rb(g, 0.42, 0.42, 0.05, mat('door', {color: '#4a3020'}), [0, h - 0.4, r * 0.9 - 0.02], 0.01, [-0.12, 0, 0]);
  rb(g, 0.36, 0.3, 0.04, mat('door', {}), [0, 0.35, r - 0.02], 0.01, [-0.05, 0, 0]);
  for (const y of [h * 0.33, h * 0.66]) cyl(g, r * 0.93, r * 0.93 + (y / h) * 0.01, 0.06, mat('siloBand', {color: '#b8946a'}), [0, y, 0], [0, 0, 0], 18);
  return g;
}
function ladder(parent, atp, h = 3, rot = [0, 0, 0]) { const g = grp(parent, atp, rot); for (const x of [-0.18, 0.18]) cyl(g, 0.025, 0.025, h, mat('pole', {color: '#7a5a3a'}), [x, h / 2, 0], [0, 0, 0], 6); for (let y = 0.3; y < h; y += 0.35) cyl(g, 0.018, 0.018, 0.36, mat('pole', {}), [0, y, 0], [0, 0, Math.PI / 2], 6); return g; }
function bread(parent, atp, n = 5) { const g = grp(parent, atp); for (let i = 0; i < n; i++) { const b = ball(g, 0.09, mat('bread', {color: '#d89a4a'}), [(i % 3 - 1) * 0.17, 0.05 + Math.floor(i / 3) * 0.09, (Math.floor(i / 3)) * 0.05], 10); b.scale.set(1, 0.6, 1); } return g; }
function brazier(parent, atp) { const g = grp(parent, atp); cyl(g, 0.04, 0.06, 0.9, mat('brz', {color: '#8a6a3a', metalness: 0.4}), [0, 0.45, 0], [0, 0, 0], 8); cyl(g, 0.3, 0.16, 0.18, mat('brz', {}), [0, 0.96, 0], [0, 0, 0], 14);
  const f = []; for (let i = 0; i < 3; i++) f.push(mesh(g, new THREE.ConeGeometry(0.12 - i * 0.025, 0.4, 8), glow(['#ffb040', '#ff7a2a', '#ffe070'][i], 1.15), [(i - 1) * 0.07, 1.22, 0], [0, 0, 0], false));
  P.tickers.push(t => f.forEach((m, i) => { m.scale.y = 0.75 + 0.3 * Math.abs(Math.sin(t * 9 + i * 2)); m.position.y = 1.08 + 0.2 * m.scale.y; })); return g; }
function flames(parent, atp, n = 7, w = 1.5, s = 1) {
  const g = grp(parent, atp, [0, 0, 0], s); const f = [];
  for (let i = 0; i < n; i++) f.push(mesh(g, new THREE.ConeGeometry(0.22 + rnd() * 0.12, 0.9, 8), glow(['#ff8a2a', '#ffb040', '#ffd060', '#ff6a2a'][i % 4], 1.15), [(i / (n - 1) - 0.5) * w, 0.45, (rnd() - 0.5) * 0.3], [0, 0, 0], false));
  g.userData.tick = t => f.forEach((m, i) => { m.scale.y = 0.7 + 0.5 * Math.abs(Math.sin(t * 7 + i * 1.7)); m.scale.x = 1 - 0.15 * Math.sin(t * 11 + i); m.position.y = 0.45 * m.scale.y; });
  return g;
}
function fence(parent, atp, n = 6, ry = 0) { const g = grp(parent, atp, [0, ry, 0]); for (let i = 0; i < n; i++) cyl(g, 0.04, 0.04, 0.9, mat('fence', {color: '#8a6a44'}), [i * 0.8, 0.45, 0], [0, 0, 0], 6); for (const y of [0.35, 0.7]) rb(g, (n - 1) * 0.8 + 0.2, 0.07, 0.05, mat('fence', {}), [(n - 1) * 0.4, y, 0.04], 0.01); return g; }
function sheep(parent, atp, s = 1) { const g = grp(parent, atp, [0, rnd() * 6, 0], s); ball(g, 0.36, mat('wool', {color: '#f6f4ee'}), [0, 0.45, 0], 10).scale.set(1.3, 0.9, 0.9); ball(g, 0.15, mat('shface', {color: '#3a3230'}), [0.48, 0.58, 0], 8); for (const [x, z] of [[-0.25, -0.15], [-0.25, 0.15], [0.25, -0.15], [0.25, 0.15]]) cyl(g, 0.04, 0.04, 0.28, mat('shface', {}), [x, 0.14, z], [0, 0, 0], 6); return g; }
function hills(parent, atp, n = 7, r = 30, colour = '#e2c690') { for (let i = 0; i < n; i++) { const a = -0.5 + i / (n - 1) * 1.6; const h = ball(parent, 6 + rnd() * 5, mat('hill' + colour, {color: colour}), [atp[0] + Math.sin(a) * r, atp[1] - 3, atp[2] - Math.cos(a) * r], 12); h.scale.set(1.6, 0.5, 1); } }
function fan(parent, atp, s = 1) { const g = grp(parent, atp, [0, 0, 0], s); cyl(g, 0.025, 0.025, 2.2, mat('pole', {color: '#7a5a3a'}), [0, 1.1, 0], [0, 0, 0], 6);
  const d = mesh(g, new THREE.CircleGeometry(0.42, 20, 0, Math.PI), mat('fan', {color: '#f4ead4', side: THREE.DoubleSide}), [0, 2.15, 0], [0, 0, 0], false);
  mesh(g, new THREE.CircleGeometry(0.25, 16, 0, Math.PI), mat('fan2', {color: '#2f8fb0', side: THREE.DoubleSide}), [0, 2.16, 0.01], [0, 0, 0], false); g.userData.disc = d; return g; }

// ---------- cast: people ----------
const LIN = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, top: '#f6f1e4', topShade: '#ddd4c0', belt: '#d9a83a', collar: '#2f8fb0', hair: '#1f1a22'};
const WIG = c => ({cap: {type: 'wig', ...c}});
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.7) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const man1 = pp('man1', {...LIN, seed: 41, face: 'happy', holding: 'basket', ...WIG()}, 1.72);
const man2 = pp('man2', {...LIN, seed: 42, top: '#e8d8b0', topShade: '#c8b890', face: 'smirk', ...WIG({bandColor: '#b8302a'})}, 1.66);
const wom1 = pp('wom1', {...LIN, seed: 43, top: '#f4f0e8', collar: '#3f8a4a', face: 'happy', ...WIG({bandColor: '#3f8a4a'})}, 1.62);
const wom2 = pp('wom2', {...LIN, seed: 44, top: '#e8c8a8', collar: '#b8302a', face: 'happy', ...WIG({color: '#3a2420'})}, 1.6);
const scribe = pp('scribe', {...LIN, seed: 45, top: '#f8f6f0', collar: '#e8b830', belt: '#2f8fb0', face: 'smirk', ...WIG({color: '#2a2a30', bandColor: '#2f8fb0'})}, 1.7);
const fan1 = pp('fan1', {...LIN, seed: 46, face: 'tired', ...WIG()}, 1.68);
const fan2 = pp('fan2', {...LIN, seed: 47, top: '#efe6d0', face: 'happy', ...WIG({bandColor: '#b8302a'})}, 1.7);
const herod = pp('herod', {...LIN, seed: 48, top: '#f2f0ea', topShade: '#d6d2c6', collar: null, belt: '#8a5a3a', hair: '#8a8a8a', mustache: '#8a8a8a', face: 'smirk'}, 1.72);
const ag1 = pp('ag1', {...LIN, seed: 49, top: '#2f3a4a', topShade: '#222a36', collar: '#e8b830', face: 'smirk', glasses: true, ...WIG()}, 1.76);
const ag2 = pp('ag2', {...LIN, seed: 50, top: '#2f3a4a', topShade: '#222a36', collar: '#e8b830', face: 'smirk', glasses: true, ...WIG({color: '#3a2a20'})}, 1.7);
const PERS = [0, 1, 2, 3, 4].map(i => pp('pers' + i, {...LIN, seed: 60 + i, top: ['#7a3a8a', '#c9a03a', '#7a3a8a', '#3a6a9a', '#c9a03a'][i], topShade: '#4a2a5a', collar: '#e8b830', belt: '#5a3a20', hair: '#2a1a14', mustache: '#2a1a14', face: i % 2 ? 'smirk' : 'happy', cap: {type: 'persian', color: ['#e8d8b0', '#b8302a', '#e8d8b0', '#e8d8b0', '#7a3a8a'][i]}}, 1.74));
const ARCH = [0, 1, 2].map(i => pp('arch' + i, {...LIN, seed: 70 + i, top: '#f4ecd8', collar: '#b8302a', face: 'smirk', ...WIG({bandColor: ['#b8302a', '#2f8fb0', '#e8b830'][i]})}, 1.7));
const vict = pp('vict', {apron: null, buttons: true, hat: false, holding: 'none', pockets: false, tie: '#7a2a2a', top: '#3a3a44', topShade: '#2a2a32', hair: '#5a3a24', mustache: '#5a3a24', face: 'smirk', cap: {type: 'tophat', color: '#2a2a30'}, seed: 80}, 1.76);
const dock = pp('dock', {apron: '#8a7a5a', apronShade: '#6a5a40', buttons: false, hat: false, holding: 'none', top: '#6a7a8a', topShade: '#4a5a6a', hair: '#8a4a2a', face: 'tired', cap: {type: 'bowler', color: '#4a4a4a'}, seed: 81}, 1.7);
const farmer = pp('farmer', {apron: null, buttons: true, hat: false, holding: 'none', top: '#8a6a4a', topShade: '#6a4a30', hair: '#a8582a', face: 'happy', cap: {type: 'bowler', color: '#5a4a3a'}, seed: 82}, 1.72);
const priest1 = pp('priest1', {...LIN, seed: 83, top: '#fbfaf4', collar: '#e8b830', hair: '#f4f3f4', face: 'happy'}, 1.74);
const priest2 = pp('priest2', {...LIN, seed: 84, top: '#fbfaf4', collar: '#2f8fb0', hair: '#f4f3f4', face: 'smirk'}, 1.68);
const work1 = pp('work1', {...LIN, seed: 85, top: '#e8d8b0', collar: null, belt: '#8a5a3a', face: 'tired', ...WIG({band: false})}, 1.7);
const work2 = pp('work2', {...LIN, seed: 86, top: '#d8c8a0', collar: null, belt: '#8a5a3a', face: 'happy', ...WIG({band: false, color: '#3a2420'})}, 1.66);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };

// ---------- cast: cats (cut-outs drawn like the people) ----------
const CUTS = [];
const cut = (draw, looks, h = 0.9) => { const c = document.createElement('canvas'); draw(c, looks); const m = L.person(c, [0, -50, 0], h); m.userData.draw = draw; m.userData.base = looks; m.castShadow = true; CUTS.push(m); return m; };
const pose = (m, p = {}) => L.redraw(m, c => m.userData.draw(c, {...m.userData.base, ...p}));
const HERO = cut(drawCat, {fur: 'mau', collar: true, earring: true}, 1.25);       // the hero: an Egyptian Mau with a gold collar and earring (in every Egypt shot)
const CAT2 = cut(drawCat, {fur: 'ginger'}, 1.1);
const CAT3 = cut(drawCat, {fur: 'grey', collar: true}, 1.1);
const CAT4 = cut(drawCat, {fur: 'black', earring: true}, 1.1);
const KIT = cut(drawCat, {fur: 'ginger', eyes: 'love'}, 0.8);
const MUM = Array.from({length: 9}, (_, i) => cut(drawMummy, {}, 0.75));
const BASTET = cut(drawBastet, {}, 5.2);
const BRONZE = [0, 1].map(() => cut(drawCat, {fur: 'bronze', earring: true, eyes: 'smug'}, 1.3));
const MICE = [0, 1, 2].map(() => cut(drawMouse, {}, 0.6));
const SNAKE = cut(drawSnake, {}, 0.9);
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); CUTS.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); };
const MOVERS = [];

// ======================= SET A: the throne hall (hook + end) =======================
const A = [0, 0, 0];
ground(A, 30, 30, M_FLOOR);
mesh(scene, new THREE.PlaneGeometry(4.2, 14), M_CARPET, V(A, [0, 0.01, 2.5]), [-Math.PI / 2, 0, 0], false);
const backWall = mesh(scene, new THREE.PlaneGeometry(26, 9), M_HIERO, V(A, [0, 4.5, -6]), [0, 0, 0], false);
for (const x of [-12, 12]) mesh(scene, new THREE.PlaneGeometry(22, 9), M_HIERO, V(A, [x, 4.5, 3]), [0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0], false);
for (const z of [-3.5, -0.5, 2.5, 5.5]) for (const x of [-3.6, 3.6]) column(scene, V(A, [x, 0, z]), 4.6, 0.4);
rb(scene, 3.4, 0.4, 2.4, M_STONE, V(A, [0, 0.2, -2.2]), 0.03);                                           // dais
rb(scene, 2.6, 0.15, 0.5, M_STONE, V(A, [0, 0.07, -0.75]), 0.02);                                        // step
const THRONE = grp(scene, V(A, [0, 0.4, -2.4]));
rb(THRONE, 1.0, 0.45, 0.8, mat('thr', {color: '#e8b830', metalness: 0.3, roughness: 0.5}), [0, 0.22, 0], 0.04);
rb(THRONE, 1.0, 1.3, 0.14, mat('thr', {}), [0, 1.0, -0.36], 0.04);
rb(THRONE, 0.84, 0.9, 0.04, mat('thrBlue', {color: '#2f8fb0'}), [0, 1.05, -0.28], 0.02);
for (const x of [-0.46, 0.46]) rb(THRONE, 0.1, 0.4, 0.8, mat('thr', {}), [x, 0.62, 0], 0.03);
rb(THRONE, 0.84, 0.14, 0.66, mat('cush', {color: '#b8302a'}), [0, 0.5, 0.04], 0.06);
// the colossus of the pharaoh (left), seated; its crown is the hook's prop
const COLO = grp(scene, V(A, [-2.0, 0, -4.4]), [0, 0.35, 0], 1);
const M_COL = mat('colo', {color: '#d8c49a'});
rb(COLO, 1.6, 1.4, 1.6, M_COL, [0, 0.7, 0], 0.04); rb(COLO, 1.3, 1.5, 0.9, M_COL, [0, 2.0, -0.3], 0.08); rb(COLO, 1.2, 0.35, 1.0, M_COL, [0, 1.55, 0.25], 0.06);
for (const x of [-0.35, 0.35]) rb(COLO, 0.38, 1.3, 0.4, M_COL, [x, 0.75, 0.75], 0.06);
const cHead = ball(COLO, 0.42, M_COL, [0, 3.15, -0.25], 16); cHead.scale.set(1, 1.15, 1);
const nemes = mesh(COLO, new THREE.CylinderGeometry(0.42, 0.78, 0.9, 4, 1), mat('nemes', {color: '#2f8fb0'}), [0, 3.05, -0.35], [0, Math.PI / 4, 0]); nemes.scale.set(1.0, 1, 0.6);
for (const y of [2.8, 3.05, 3.3]) { const s = mesh(COLO, new THREE.CylinderGeometry(0.42 + (3.5 - y) * 0.36, 0.44 + (3.5 - y) * 0.38, 0.07, 4, 1), mat('nemG', {color: '#e8b830'}), [0, y, -0.35], [0, Math.PI / 4, 0]); s.scale.set(1.0, 1, 0.6); }
for (const x of [-0.14, 0.14]) ball(COLO, 0.06, mat('ink', {color: '#2a2020'}), [x, 3.22, 0.13], 8);
rb(COLO, 0.08, 0.3, 0.06, mat('beard', {color: '#2f8fb0'}), [0, 2.65, 0.05], 0.02);
const CROWN = grp(scene, V(A, [0, -60, 0]));
cyl(CROWN, 0.22, 0.26, 0.28, mat('crR', {color: '#c8302a'}), [0, 0.14, 0], [0, 0, 0], 16);
const cw = cyl(CROWN, 0.05, 0.17, 0.5, mat('crW', {color: '#f8f4ea'}), [0, 0.5, 0], [0, 0, 0], 16); ball(CROWN, 0.07, mat('crW', {}), [0, 0.77, 0], 10);
rb(CROWN, 0.05, 0.3, 0.05, mat('crR', {}), [0.2, 0.38, 0], 0.02);
ball(CROWN, 0.05, glow('#f2c84a', 1.0), [0, 0.22, 0.24], 8);
const CROWN_HOME = V(A, [-2.0 - 0.1, 3.55, -4.4]);
for (const x of [-1.6, 1.6]) brazier(scene, V(A, [x, 0.4, -1.4]));
for (const x of [-2.9, 2.9]) { palm(scene, V(A, [x, 0, 1.0]), 0.7); jar(scene, V(A, [x * 0.86, 0, 3.8]), 1.3, '#2f8fb0'); jar(scene, V(A, [x * 0.92, 0, 4.4]), 1.0, '#c0703a'); }
for (const x of [-1.2, 1.2]) rb(scene, 0.6, 0.45, 0.45, mat('chest', {color: '#e8b830', metalness: 0.4}), V(A, [x, 0.6, -3.1]), 0.04);
const FANA = [fan(scene, V(A, [-0.95, 0.4, -2.0]), 0.9), fan(scene, V(A, [0.95, 0.4, -2.0]), 0.9)];
const ASIGN = panel(scene, sign([['HOW IT WORKS', '#e8b830', 70], ['#22', '#ffffff', 90]], {w: 512, h: 256, bg: '#2f8fb0', fg: '#ffffff', size: 80}), 1.6, 0.8, V(A, [3.0, 3.2, -5.9]));
const window_A = mesh(scene, new THREE.PlaneGeometry(1.4, 2.2), glow('#fff1c8', 1.05), V(A, [2.4, 4.6, -5.95]), [0, 0, 0], false);

// ======================= SET B: a village street by the Nile =======================
const B = [300, 0, 0];
ground(B, 60, 60, M_SAND);
mesh(scene, new THREE.PlaneGeometry(80, 18), M_WATER, V(B, [0, 0.02, -16]), [-Math.PI / 2, 0, 0], false);
mudHouse(scene, V(B, [-2.6, 0, -1.6]), 2.6, 2.3, 2.2, 0.15, '#e2c08a', {doorX: 0.5});
mudHouse(scene, V(B, [2.8, 0, -2.0]), 2.4, 2.6, 2.0, -0.2, '#ecd2a0', {awning: '#2f8fb0', doorX: -0.6});
mudHouse(scene, V(B, [-6.2, 0, 0.5]), 2.2, 2.0, 2.0, 0.6, '#d8b07a', {awning: '#b8302a'});
mudHouse(scene, V(B, [6.4, 0, 0.0]), 2.2, 2.4, 2.0, -0.5, '#e8c896');
mudHouse(scene, V(B, [0.2, 0, -6.0]), 3.0, 3.0, 2.0, 0.0, '#d8b480', {door: false});
for (const [x, z, s] of [[-4.3, -3.6, 1.0], [4.6, -4.2, 1.1], [-0.8, -9.5, 1.2], [8.5, -6, 1.0], [-8.5, -5.5, 1.1]]) palm(scene, V(B, [x, 0, z]), s);
for (const [x, z, c] of [[-0.3, -0.5, '#c0703a'], [0.2, -0.7, '#b8623a'], [1.3, -0.6, '#2f8fb0'], [4.3, -0.6, '#c0703a'], [-3.9, 0.3, '#b8623a']]) jar(scene, V(B, [x, 0, z]), 1.0, c);
for (const [x, z, f] of [[1.6, -0.3, '#e85a3a'], [2.1, -0.1, '#8ac04a'], [-4.6, 1.5, '#e8b830']]) basket(scene, V(B, [x, 0, z]), 1.1, f);
felucca(scene, V(B, [-3, 0.05, -11]), 1.2, 0.1); felucca(scene, V(B, [6, 0.05, -14]), 1.0, -0.2, '#f2d6b0');
for (const [x, s] of [[-14, 6], [-6, 9], [6, 5]]) pyramid(scene, V(B, [x, 0, -40]), s);
hills(scene, V(B, [0, 0, -8]), 7, 44);
const BCUSH = rb(scene, 0.8, 0.12, 0.6, mat('cush', {}), V(B, [0.0, 0.18, 1.2]), 0.05); rb(scene, 1.0, 0.12, 0.8, mat('mat1', {color: '#e8b830'}), V(B, [0, 0.06, 1.2]), 0.03);
const LAWSIGN = grp(scene, V(B, [1.4, 0, 1.9]), [0, -0.3, 0]);
cyl(LAWSIGN, 0.03, 0.03, 1.4, mat('pole', {}), [-0.45, 0.7, 0], [0, 0, 0], 6); cyl(LAWSIGN, 0.03, 0.03, 1.4, mat('pole', {}), [0.45, 0.7, 0], [0, 0, 0], 6);
panel(LAWSIGN, sign([['CAT', '#b8302a', 84], ['>', '#2a2320', 80], ['YOU', '#2a2320', 84]], {w: 256, h: 320, bg: '#f2e2c0', size: 80}), 0.9, 1.1, [0, 1.0, 0.03]);
const FANB = fan(scene, V(B, [0.95, 0, 0.9]), 0.75);
const BGULLS = [0, 1, 2].map(i => P.gull(scene, V(B, [-2 + i * 2, 5 + i * 0.4, -6]), 0.5, i));

// ======================= SET C: the house on fire =======================
const C = [600, 0, 0];
ground(C, 50, 50, M_SAND);
const FHOUSE = mudHouse(scene, V(C, [0, 0, -1.5]), 3.0, 2.6, 2.4, 0, '#e2c08a', {doorX: -0.8, roofJars: false});
const FROOF = rb(scene, 3.2, 0.25, 2.6, mat('beam', {color: '#8a6a44'}), V(C, [0, 2.75, -1.5]), 0.03);
const FIRE = [flames(scene, V(C, [0, 2.85, -1.5]), 8, 2.4), flames(scene, V(C, [-1.2, 1.2, -0.25]), 3, 0.4, 0.6)];
const SMOKE = Array.from({length: 10}, (_, i) => ball(scene, 0.28 + (i % 3) * 0.1, mat('smoke', {color: '#d8d2ca', transparent: true, opacity: 0.55, depthWrite: false}), V(C, [0, -40, 0]), 10));
const WELL = grp(scene, V(C, [4.6, 0, 1.6])); cyl(WELL, 0.6, 0.65, 0.7, M_STONE, [0, 0.35, 0], [0, 0, 0], 16); for (const x of [-0.55, 0.55]) cyl(WELL, 0.04, 0.04, 1.6, mat('pole', {}), [x, 0.8, 0], [0, 0, 0], 6); cyl(WELL, 0.04, 0.04, 1.2, mat('pole', {}), [0, 1.6, 0], [0, 0, Math.PI / 2], 6);
for (const [x, z, s] of [[-4.4, -3.2, 1.0], [4.0, -3.8, 1.1], [-6, 1.5, 0.9], [7.5, -1, 1.0]]) palm(scene, V(C, [x, 0, z]), s);
mudHouse(scene, V(C, [-5.4, 0, -2.5]), 2.2, 2.0, 2.0, 0.4, '#d8b07a'); mudHouse(scene, V(C, [6.2, 0, -3.5]), 2.4, 2.2, 2.0, -0.4, '#ecd2a0');
for (const [x, z] of [[2.2, 0.4], [3.0, 1.0], [-2.4, 0.6]]) P.bucket(scene, V(C, [x, 0, z]), 1.2, '#5fb4cc');
for (const x of [-2.0, 2.3]) jar(scene, V(C, [x, 0, -0.1]), 1.0);
hills(scene, V(C, [0, 0, -6]), 6, 40);
const HSIGN = panel(scene, sign([['450 BC', '#2a2320', 90]], {w: 384, h: 160, bg: '#f2e2c0'}), 0.8, 0.33, V(C, [-3.2, 1.3, 2.05]), [0, 0.3, 0]);
cyl(scene, 0.03, 0.03, 1.2, mat('pole', {}), V(C, [-3.2, 0.6, 2.0]), [0, 0, 0], 6);
const SCROLL = rb(scene, 0.5, 0.04, 0.35, mat('papyrus', {color: '#f2e2b0'}), V(C, [-3.6, 0.78, 2.3]), 0.01);
P.table(scene, V(C, [-3.6, 0, 2.3]), 0.9, 0.6, 0.76, '#8a6a44');

// ======================= SET D: the Nile dock and the customs desk =======================
const D = [900, 0, 0];
ground(D, 60, 30, M_SAND, 0); mesh(scene, new THREE.PlaneGeometry(80, 40), M_WATER, V(D, [0, 0.03, -18]), [-Math.PI / 2, 0, 0], false);
for (let i = 0; i < 9; i++) rb(scene, 0.42, 0.1, 3.0, mat('plank' + (i % 2), {color: i % 2 ? '#b88a54' : '#a87a48'}), V(D, [-1.0 + i * 0.44, 0.3, -3.0]), 0.01);
for (const x of [-1.1, 2.6]) for (const z of [-1.7, -4.3]) cyl(scene, 0.08, 0.08, 1.0, mat('pole', {}), V(D, [x, 0.0, z]), [0, 0, 0], 8);
const BOATD = felucca(scene, V(D, [1.6, 0.05, -6.0]), 1.1, 0);
const BOATIN = felucca(scene, V(D, [12, 0.05, -8.0]), 1.2, Math.PI, '#e8c8c0');
P.table(scene, V(D, [-2.6, 0, 1.0]), 1.4, 0.8, 0.78, '#8a6a44');
const STAMPD = grp(scene, V(D, [-2.3, 0.78, 1.0])); cyl(STAMPD, 0.09, 0.09, 0.08, mat('stampB', {color: '#b8302a'}), [0, 0.04, 0], [0, 0, 0], 12); cyl(STAMPD, 0.03, 0.03, 0.2, mat('pole', {}), [0, 0.18, 0], [0, 0, 0], 8); ball(STAMPD, 0.06, mat('pole', {}), [0, 0.3, 0], 8);
rb(scene, 0.5, 0.02, 0.35, mat('papyrus', {}), V(D, [-2.9, 0.8, 1.0]), 0.005);
const EXITSIGN = panel(scene, tex(512, 384, (g, w, h) => { g.fillStyle = '#f2e2c0'; g.fillRect(0, 0, w, h); g.font = FONT(80); g.textAlign = 'center'; g.fillStyle = '#2a2320'; g.fillText('EXIT', w / 2, 90);
  g.fillStyle = '#e6c896'; g.beginPath(); g.ellipse(w / 2, 250, 70, 80, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w / 2 - 70, 200); g.lineTo(w / 2 - 60, 120); g.lineTo(w / 2 - 20, 180); g.fill(); g.beginPath(); g.moveTo(w / 2 + 70, 200); g.lineTo(w / 2 + 60, 120); g.lineTo(w / 2 + 20, 180); g.fill();
  g.strokeStyle = '#cf3b2c'; g.lineWidth = 24; g.beginPath(); g.arc(w / 2, 240, 120, 0, 7); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 85, 155); g.lineTo(w / 2 + 85, 325); g.stroke(); line(g, 6, 6, w - 6, 6, 10); line(g, w - 6, 6, w - 6, h - 6, 12); line(g, w - 6, h - 6, 6, h - 6, 12); line(g, 6, h - 6, 6, 6, 10); }), 1.0, 0.75, V(D, [-0.8, 2.0, 0.2]), [0, 0.2, 0]);
cyl(scene, 0.04, 0.04, 1.7, mat('pole', {}), V(D, [-0.8, 0.85, 0.15]), [0, 0, 0], 6);
for (const [x, z] of [[-4.2, 0.2], [-4.6, -0.6], [3.6, 0.8]]) P.sack(scene, V(D, [x, 0, z]), 1.1, null, rnd());
for (const [x, z] of [[-3.8, -1.0], [4.2, 0.0]]) jar(scene, V(D, [x, 0, z]), 1.1);
basket(scene, V(D, [3.2, 0, 1.4]), 1.2, '#8ac04a');
for (const [x, z, s] of [[-6, -1.5, 1.1], [5.5, -2.2, 1.0], [-8.5, 1, 0.9], [7.8, 1.2, 1.1]]) palm(scene, V(D, [x, 0, z]), s);
mudHouse(scene, V(D, [-6.5, 0, 3.0]), 2.4, 2.4, 2.0, 0.9, '#e2c08a');
const DBASKET = basket(scene, V(D, [0, -40, 0]), 1.3);
for (const x of [-10, 4, 14]) pyramid(scene, V(D, [x, 0, -45]), 6 + (x % 3));

// ======================= SET E: Pelusium, 525 BC (the fort and the Persian army) =======================
const E = [1200, 0, 0];
ground(E, 80, 80, M_SAND);
mesh(scene, new THREE.PlaneGeometry(90, 30), M_WATER, V(E, [0, 0.02, -36]), [-Math.PI / 2, 0, 0], false);
const FORT = grp(scene, V(E, [0, 0, -8]));
for (const [x, w] of [[-5.5, 7], [5.5, 7]]) { rb(FORT, w, 3.2, 1.4, M_STONE, [x, 1.6, 0], 0.04); for (let i = 0; i < 7; i++) rb(FORT, 0.6, 0.5, 0.4, M_STONE, [x - w / 2 + 0.5 + i * 1.0, 3.45, 0.5], 0.03); }
for (const x of [-2.1, 2.1]) { rb(FORT, 1.8, 4.6, 1.8, M_STONE, [x, 2.3, 0.1], 0.04); for (let i = 0; i < 2; i++) rb(FORT, 0.6, 0.5, 1.8, M_STONE, [x - 0.5 + i * 1.0, 4.85, 0.1], 0.03); }
rb(FORT, 2.4, 0.8, 1.4, M_STONE, [0, 3.4, 0], 0.04);
const GATE = [-1, 1].map(s => { const g = grp(FORT, [s * 1.2, 0, 0.72]); rb(g, 1.2, 3.0, 0.14, mat('gate', {color: '#7a5232'}), [-s * 0.6, 1.5, 0], 0.02); return g; });
const FLAG = grp(FORT, [2.1, 4.85, 0.1]); cyl(FLAG, 0.03, 0.03, 2.0, mat('pole', {}), [0, 1.0, 0], [0, 0, 0], 6);
const FLAGC = mesh(FLAG, new THREE.PlaneGeometry(0.9, 0.55), mat('flagB', {color: '#2f8fb0', side: THREE.DoubleSide}), [0.45, 1.7, 0], [0, 0, 0], false);
const WFLAG = mesh(FORT, new THREE.PlaneGeometry(0.9, 0.6), mat('flagW', {color: '#ffffff', side: THREE.DoubleSide}), [-2.1, -10, 0.1], [0, 0, 0], false);
for (const [x, z, s] of [[-9, -6, 1.1], [9, -7, 1.0], [-12, 2, 1.2], [12, 3, 1.0], [-7, 6, 0.9]]) palm(scene, V(E, [x, 0, z]), s);
hills(scene, V(E, [0, 0, -10]), 7, 50, '#e8cc94');
const SPEARS = PERS.map(() => { const g = grp(scene, V(E, [0, -40, 0])); cyl(g, 0.02, 0.02, 2.4, mat('pole', {}), [0, 1.2, 0], [0, 0, 0], 6); mesh(g, new THREE.ConeGeometry(0.05, 0.18, 6), mat('tip', {color: '#c8c8d0', metalness: 0.6}), [0, 2.45, 0]); return g; });
for (const [x, z] of [[-5, 2], [5, 1], [6, 12]]) P.rock(scene, V(E, [x, 0, z]), 1.0, '#c8a870');
const ETENT = grp(scene, V(E, [-7, 0, 9])); mesh(ETENT, new THREE.ConeGeometry(1.4, 1.8, 6), mat('tent', {color: '#c9a03a'}), [0, 0.9, 0]); mesh(ETENT, new THREE.ConeGeometry(1.1, 1.5, 6), mat('tent2', {color: '#7a3a8a'}), [3.2, 0.75, 1.0]);

// ======================= SET F: the tomb of the cat mummies =======================
const F = [1500, 0, 0];
ground(F, 20, 20, mat('tfloor', {color: '#8a6a44'}));
mesh(scene, new THREE.PlaneGeometry(14, 5), M_HIERO, V(F, [0, 2.5, -2.4]), [0, 0, 0], false);
for (const x of [-4, 4]) mesh(scene, new THREE.PlaneGeometry(10, 5), M_HIERO, V(F, [x, 2.5, 2.0]), [0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0], false);
for (const y of [0.0, 1.05, 2.1]) rb(scene, 7.0, 0.1, 0.7, mat('shelf', {color: '#6a4a2a'}), V(F, [0, y + 0.05, -2.0]), 0.02);
const MUMPOS = [];
for (let c = 0; c < 5; c++) MUMPOS.push([-1.6 + c * 0.8, 0, -1.0 + (c % 2) * 0.15]); for (let c = 0; c < 4; c++) MUMPOS.push([-1.2 + c * 0.8, 1.1, -2.0]);
const TORCH = [-2.8, 2.8].map(x => { const g = grp(scene, V(F, [x, 1.9, -2.2])); cyl(g, 0.04, 0.03, 0.5, mat('pole', {}), [0, 0, 0], [0.4, 0, 0], 6); const f = flames(g, [0, 0.2, 0.1], 3, 0.15, 0.45); P.tickers.push(f.userData.tick); return g; });
for (const [x, z, c] of [[-3.0, 0.4, '#c0703a'], [-2.6, 1.0, '#2f8fb0'], [3.1, 0.6, '#b8623a']]) jar(scene, V(F, [x, 0, z]), 1.0, c);
rb(scene, 1.2, 0.7, 0.6, mat('sarc', {color: '#e8b830', metalness: 0.3}), V(F, [2.2, 0.35, 0.9]), 0.06);
const TLIGHT = new THREE.PointLight('#ffb860', 6, 9); TLIGHT.position.set(...V(F, [0, 2.4, 0.5])); scene.add(TLIGHT);

// ======================= SET G: Liverpool docks, 1890 =======================
const G = [1800, 0, 0];
ground(G, 50, 40, M_COBBLE);
mesh(scene, new THREE.PlaneGeometry(70, 30), mat('sea', {color: '#5a7a8a'}), V(G, [0, -0.3, -16]), [-Math.PI / 2, 0, 0], false);
rb(scene, 12, 5, 3, M_BRICK, V(G, [-6, 2.5, 4.8]), 0.03);
for (let i = 0; i < 5; i++) rb(scene, 0.7, 1.0, 0.06, mat('gwin', {color: '#e8d890'}), V(G, [-10 + i * 2, 3.3, 3.27]), 0.01);
panel(scene, sign([['LIVERPOOL DOCKS', '#f2e2c0', 64]], {w: 768, h: 160, bg: '#2a3a4a', fg: '#f2e2c0'}), 3.4, 0.7, V(G, [-3.2, 4.4, 3.28]));
const SHIP = grp(scene, V(G, [3, 0, -6]));
rb(SHIP, 10, 2.2, 2.6, mat('shipH', {color: '#2a2a30'}), [0, 0.6, 0], 0.2); rb(SHIP, 10, 0.4, 2.62, mat('shipR', {color: '#9a2a2a'}), [0, -0.3, 0], 0.1);
rb(SHIP, 3, 1.2, 1.8, mat('cabin', {color: '#f2ead8'}), [1, 2.3, 0], 0.05);
cyl(SHIP, 0.35, 0.4, 2.2, mat('funnel', {color: '#c8502a'}), [-1.5, 3.0, 0], [0, 0, 0], 14); cyl(SHIP, 0.36, 0.36, 0.4, mat('funB', {color: '#1a1a1a'}), [-1.5, 3.95, 0], [0, 0, 0], 14);
for (const x of [-3.5, 3.5]) cyl(SHIP, 0.06, 0.06, 4.0, mat('mast', {color: '#5a4a3a'}), [x, 3.5, 0], [0, 0, 0], 6);
const GSMOKE = Array.from({length: 6}, (_, i) => ball(scene, 0.4 + i * 0.12, mat('smokeG', {color: '#6a6a6a'}), V(G, [1.5, 4 + i, -6]), 10));
P.tickers.push(t => GSMOKE.forEach((b, i) => { const k = (t * 0.25 + i / 6) % 1; b.position.set(G[0] + 1.5 - k * 3, G[1] + 4.2 + k * 4, G[2] - 6); b.scale.setScalar(0.6 + k * 1.2); }));
const GCRATES = []; for (let i = 0; i < 7; i++) GCRATES.push(P.crate(scene, V(G, [-1.6 + (i % 4) * 0.7, Math.floor(i / 4) * 0.45, 0.4 - (i % 2) * 0.1]), 1.0, 0, i === 1 ? 'EGYPT' : (i === 5 ? 'CATS' : null)));
const GCRANE = grp(scene, V(G, [2.6, 0, -1.2])); cyl(GCRANE, 0.12, 0.15, 4.2, mat('crane', {color: '#5a4a3a'}), [0, 2.1, 0], [0, 0, 0], 8); cyl(GCRANE, 0.08, 0.08, 3.6, mat('crane', {}), [-1.4, 3.9, 0], [0, 0, 1.15], 8);
const HOOKCR = P.crate(scene, V(G, [-0.5, 2.0, -1.2]), 1.0, 0.3, 'CATS'); const GROPE = cyl(scene, 0.012, 0.012, 1, mat('rope', {color: '#c8b890'}), V(G, [-0.2, 3.2, -1.2]), [0, 0, 0], 6);
for (const [x, z] of [[4.5, 1.5], [5.2, 0.8]]) P.barrel(scene, V(G, [x, 0, z]), 1.1);
const GLAMP = grp(scene, V(G, [-4.0, 0, 1.4])); cyl(GLAMP, 0.05, 0.06, 3.0, mat('lampP', {color: '#2a2a2a'}), [0, 1.5, 0], [0, 0, 0], 8); rb(GLAMP, 0.3, 0.4, 0.3, glow('#fff0b0', 1.0), [0, 3.1, 0], 0.03);
const GGULLS = [0, 1, 2, 3].map(i => P.gull(scene, V(G, [-3 + i * 2.2, 5.5 + (i % 2) * 0.6, -3]), 0.55, i));
for (const [x, z] of [[-14, -20], [10, -22]]) P.cloud(scene, V(G, [x, 9, z]), 2.2);

// ======================= SET G2: an English field (fertilizer) =======================
const G2 = [2100, 0, 0];
ground(G2, 60, 60, M_GRASS);
const FURROWS = Array.from({length: 7}, (_, i) => rb(scene, 12, 0.14, 0.4, mat('soil', {color: '#6a4a30'}), V(G2, [0, 0.03, -1.5 + i * 0.75]), 0.06));
fence(scene, V(G2, [-6, 0, -4.5]), 9); fence(scene, V(G2, [-6, 0, 3.8]), 4);
const COTTAGE = grp(scene, V(G2, [-5.5, 0, -8])); rb(COTTAGE, 3, 2, 2.2, mat('cott', {color: '#f2ead8'}), [0, 1, 0], 0.04); const croof = mesh(COTTAGE, new THREE.CylinderGeometry(0.01, 1.9, 1.3, 4, 1), mat('thatch', {color: '#c8a050'}), [0, 2.6, 0], [0, Math.PI / 4, 0]); croof.scale.set(1.2, 1, 0.9);
for (const [x, z] of [[4, -7], [6, -6.2], [5.2, -8.4]]) sheep(scene, V(G2, [x, 0, z]), 1.0);
for (const [x, z] of [[-9, -12], [9, -14], [0, -16]]) P.tree(scene, V(G2, [x, 0, z]), 1.6);
P.cloud(scene, V(G2, [-6, 8, -20]), 2.4); P.cloud(scene, V(G2, [8, 9, -24]), 2.0);
const FSACK = P.sack(scene, V(G2, [0.9, 0, 0.6]), 1.4, 'FERTILIZER');
const CROWS = [0, 1].map(i => P.gull(scene, V(G2, [-1 + i * 2, 4.5, -3]), 0.5, i + 4));

// ======================= SET H: the granary (the answer) =======================
const Hs = [2400, 0, 0];
ground(Hs, 60, 60, M_SAND);
mesh(scene, new THREE.PlaneGeometry(40, 14), M_WHEAT, V(Hs, [0, 0.02, -14]), [-Math.PI / 2, 0, 0], false);
const WHEAT = []; for (let i = 0; i < 70; i++) { const x = -18 + rnd() * 36, z = -8 - rnd() * 12; WHEAT.push(cyl(scene, 0.03, 0.03, 0.9, mat('stalk', {color: '#d8a838'}), V(Hs, [x, 0.45, z]), [0, 0, (rnd() - 0.5) * 0.2], 5)); }
const SILOS = [[-3.4, -2.6], [-1.2, -3.2], [1.2, -3.2], [3.4, -2.6]].map(([x, z], i) => silo(scene, V(Hs, [x, 0, z]), 3.0 + (i % 2) * 0.5, 0.85));
ladder(scene, V(Hs, [-0.05, 0, -2.4]), 3.4, [-0.2, 0, 0]);
rb(scene, 10, 1.2, 0.3, M_MUD, V(Hs, [0, 0.6, -5.2]), 0.03);
const HSACKS = []; for (let i = 0; i < 9; i++) HSACKS.push(P.sack(scene, V(Hs, [-1.8 + (i % 5) * 0.62, Math.floor(i / 5) * 0.46, 0.2 + (i % 2) * 0.12]), 1.0, i === 2 ? 'GRAIN' : null, rnd() * 0.6));
P.table(scene, V(Hs, [3.0, 0, 1.0]), 1.2, 0.7, 0.76, '#8a6a44'); bread(scene, V(Hs, [2.8, 0.76, 1.0]), 6);
const CONTRACT = panel(scene, sign([['INSURANCE', '#2a2320', 64], ['1 CAT', '#b8302a', 80]], {w: 512, h: 320, bg: '#f2e2b0', size: 70}), 0.7, 0.44, V(Hs, [3.45, 0.79, 1.1]), [-Math.PI / 2, 0, 0.2]);
for (const [x, z, s] of [[-6.5, -1, 1.1], [6.5, -1.5, 1.0], [-8, 4, 0.9], [7.5, 4, 1.0]]) palm(scene, V(Hs, [x, 0, z]), s);
for (const [x, z] of [[-4.6, 0.8], [4.6, -0.4]]) jar(scene, V(Hs, [x, 0, z]), 1.1);
for (const [x, z] of [[-4.0, 1.6], [2.2, 2.4]]) basket(scene, V(Hs, [x, 0, z]), 1.2, '#e8c050');
const SICKLE = grp(scene, V(Hs, [-3.0, 0, 2.2])); for (let i = 0; i < 5; i++) cyl(SICKLE, 0.02, 0.02, 0.9, mat('stalk', {}), [i * 0.05, 0.45, 0], [0, 0, (i - 2) * 0.15], 5);

// ======================= SET I: the temple of Bastet =======================
const I = [2700, 0, 0];
ground(I, 50, 50, M_STONE);
mesh(scene, new THREE.PlaneGeometry(24, 9), M_HIERO, V(I, [0, 4.5, -7]), [0, 0, 0], false);
for (const z of [-4.5, -1.5, 1.5]) for (const x of [-4.2, 4.2]) column(scene, V(I, [x, 0, z]), 5.6, 0.45, '#e8d4a8');
rb(scene, 4, 0.5, 3, M_STONE, V(I, [0, 0.25, -4.4]), 0.03);
for (const x of [-2.6, 2.6]) brazier(scene, V(I, [x, 0, -2.0]));
P.table(scene, V(I, [0, 0, -1.6]), 1.6, 0.7, 0.7, '#e8b830'); bread(scene, V(I, [-0.4, 0.7, -1.6]), 5); basket(scene, V(I, [0.5, 0.7, -1.6]), 0.9, '#e85a3a');
for (const [x, z, c] of [[-3.0, 1.0, '#2f8fb0'], [3.2, 0.4, '#c0703a'], [-3.4, 2.4, '#e8b830']]) jar(scene, V(I, [x, 0, z]), 1.2, c);
const INC = Array.from({length: 6}, (_, i) => ball(scene, 0.12 + i * 0.03, mat('inc', {color: '#d8d0c8'}), V(I, [2.6, 2 + i * 0.4, -2.0]), 8));
P.tickers.push(t => INC.forEach((b, i) => { const k = (t * 0.3 + i / 6) % 1; b.position.set(I[0] + 2.6 + Math.sin(t + i) * 0.15, I[1] + 1.4 + k * 3, I[2] - 2.0); b.scale.setScalar(0.5 + k * 1.5); }));
const ISIGN = panel(scene, sign([['BUBASTIS', '#e8b830', 70]], {w: 512, h: 160, bg: '#2f8fb0', fg: '#ffffff'}), 2.0, 0.6, V(I, [0, 6.4, -6.9]));

// ======================= SET J: a bedroom (overinsurance) =======================
const J = [3000, 0, 0];
ground(J, 14, 14, M_FLOOR);
mesh(scene, new THREE.PlaneGeometry(10, 4), mat('jwall', {color: '#ecd6aa'}), V(J, [0, 2, -2.4]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(8, 4), mat('jwall2', {color: '#e2c896'}), V(J, [-3.6, 2, 1.0]), [0, Math.PI / 2, 0], false);
const jfr = mesh(scene, new THREE.PlaneGeometry(6, 0.5), M_HIERO, V(J, [0, 3.4, -2.38]), [0, 0, 0], false);
const BED = grp(scene, V(J, [-0.6, 0, -1.2]));
for (const [x, z] of [[-1, -0.45], [1, -0.45], [-1, 0.45], [1, 0.45]]) cyl(BED, 0.05, 0.04, 0.45, mat('bedL', {color: '#8a5a32'}), [x, 0.22, z], [0, 0, 0], 8);
rb(BED, 2.2, 0.1, 1.0, mat('bedF', {color: '#a87a48'}), [0, 0.47, 0], 0.02); rb(BED, 2.1, 0.12, 0.92, mat('linen', {color: '#f6f2e8'}), [0, 0.58, 0], 0.04);
rb(BED, 0.1, 0.7, 1.0, mat('bedF', {}), [-1.1, 0.75, 0], 0.03);
const HREST = grp(BED, [0.8, 0.64, 0]); cyl(HREST, 0.06, 0.06, 0.25, mat('bedF', {}), [0, 0.12, 0], [0, 0, 0], 8); rb(HREST, 0.3, 0.06, 0.12, mat('bedF', {}), [0, 0.26, 0], 0.02);
P.chair(scene, V(J, [1.8, 0, -1.0]), -0.4, '#8a5a32');
P.table(scene, V(J, [2.4, 0, 0.6]), 1.0, 0.6, 0.6, '#a87a48');
for (const [x, z, c] of [[-2.9, 0.2, '#2f8fb0'], [-3.0, 1.0, '#c0703a']]) jar(scene, V(J, [x, 0, z]), 1.0, c);
basket(scene, V(J, [-1.8, 0, 1.2]), 1.2); bread(scene, V(J, [2.4, 0.6, 0.6]), 3);
const JMAT = rb(scene, 1.6, 0.05, 0.8, mat('jmat', {color: '#c8a050'}), V(J, [0.8, 0.025, 1.6]), 0.01);
const JWIN = mesh(scene, new THREE.PlaneGeometry(0.9, 0.9), glow('#fff1c8', 1.05), V(J, [1.6, 2.2, -2.38]), [0, 0, 0], false);

// ---------- shots ----------
let shots = [];
let DIST = 1.5;   // Mark 10.12: the camera stands 1.5x farther from what it looks at
function cam(o, p0, p1, l0, l1, k) { const l = mix(l0, l1, k), p = mix(p0, p1, k); camera.position.set(...V(o, l.map((v, i) => v + (p[i] - v) * DIST))); camera.lookAt(...V(o, l)); }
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
const cat = (m, o, p, ps = {}) => { place(m, o, p); pose(m, ps); };
const HEROSEAT = V(A, [0, 0.4 + 0.57, -2.36]);
function crownOnHero(dy = 0) { CROWN.position.set(HEROSEAT[0], HEROSEAT[1] + 0.47 + dy, HEROSEAT[2] + 0.1); CROWN.rotation.set(0, 0.2, 0.08); CROWN.scale.setScalar(0.55); }
MOVERS.push(() => { CROWN.position.y = -60; WFLAG.position.y = -10; DBASKET.position.y = -40; SMOKE.forEach(s => { s.position.y = -40; }); SPEARS.forEach(s => { s.position.y = -40; }); });

// 1. Hook: the pharaoh's crown hops off the colossus and lands on the cat's head ("boing"); frame 1: crown already in the air
S(0, 1.38, A, 'hall', (t, k) => {
  const u = Math.min(1, (t + 0.18) / 0.95), arc = Math.sin(u * Math.PI) * 1.4;
  const p = mix(CROWN_HOME, [HEROSEAT[0], HEROSEAT[1] + 0.47, HEROSEAT[2] + 0.1], u);
  if (u < 1) { CROWN.position.set(p[0], p[1] + arc, p[2]); CROWN.rotation.set(0, u * 6, Math.sin(u * 9) * 0.4); CROWN.scale.setScalar(1 - 0.45 * u); }
  else { const b = Math.max(0, Math.sin((t - 0.77) * 18)) * Math.exp(-(t - 0.77) * 6) * 0.12; crownOnHero(b); }
  cat(HERO, A, [0, 0.97, -2.36], {eyes: u < 1 ? 'big' : (t > 1.05 ? 'smug' : 'shock'), tilt: u < 1 ? -8 : 0, tail: t * 6});
  FANA.forEach((f, i) => { f.rotation.z = Math.sin(t * 5 + i) * 0.05; });
  place(fan1, A, [-1.45, 0.4, -1.9]); L.act(fan1, {face: u < 1 ? 'tired' : 'shock', reach: V(A, [-0.95, 1.6, -2.0])});
  place(fan2, A, [1.45, 0.4, -1.9]); L.act(fan2, {face: u < 1 ? 'happy' : 'shock', reach: V(A, [0.95, 1.6, -2.0])});
  cam(A, [0.5, 1.5, 0.9], [0.4, 1.35, 0.7], [-0.5, 1.45, -2.6], [-0.15, 1.05, -2.4], smooth(k));
}, {zoom: {start: 1.0, punches: [[0.77, 0.2, 0.25]]}, focusOn: () => HEROSEAT, whipOut: 1, fade: 0, dist: 1.2});
// 2. Reality: a quiet doorway; the cat sleeps on the step, a man tiptoes past with his basket
S(1.38, 2.36, B, 'desert', (t, k) => {
  cat(HERO, B, [-2.1, 0.14, -0.15], {pose: 'sleep', z: t * 0.7});
  place(man1, B, [-1.0 - 0.5 * k, 0, 0.5]); L.act(man1, {face: 'tired', walk: t * 3, lean: -6, bob: -30, tilt: -6});
  cam(B, [-2.3, 0.9, 2.0], [-2.2, 0.85, 1.8], [-2.1, 0.3, -0.1], [-2.1, 0.28, -0.1], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[1.6, 0.12, 0.3]]}, focusOn: () => V(B, [-2.0, 0.4, 0]), dist: 1.2});
// 3. "In Egypt, a cat was holier than you.": the cat on a cushion, a fan-bearer, two people bowing; you, ignored
S(2.36, 4.42, B, 'desert', (t, k) => {
  cat(HERO, B, [0, 0.24, 1.2], {eyes: 'happy', tail: t * 4});
  place(fan1, B, [1.42, 0, 0.9]); L.act(fan1, {face: 'happy', reach: V(B, [0.95, 1.4, 0.9])});
  FANB.rotation.z = Math.sin(t * 5) * 0.05;
  place(wom1, B, [-0.9, 0, 1.9]); L.act(wom1, {face: 'happy', lean: -14 - 6 * Math.sin(t * 3)});
  place(man2, B, [0.9, 0, 2.3]); L.act(man2, {face: 'happy', lean: -12 - 6 * Math.sin(t * 3 + 1)});
  place(man1, B, [2.2, 0, 2.6]); L.act(man1, {face: t > 3.4 ? 'down' : 'smirk', holding: 'basket'});
  const a = -0.35 + 0.6 * smooth(k); cam(B, ORBIT(B, [0, 0, 1.4], 4.0, 1.6, a), ORBIT(B, [0, 0, 1.4], 3.6, 1.5, a + 0.05), [0.2, 0.9, 1.5], [0.3, 0.85, 1.5], 1);
}, {whipIn: 1, zoom: {start: 1.0, punches: [[3.0, 0.12, 0.3]]}, focusOn: () => V(B, [0, 0.5, 1.4]), dist: 1.15});
// 4. "Hurt one by accident?": a man walks backwards toward the cat's tail; both freeze
S(4.42, 5.55, B, 'desert', (t, k) => {
  const stop = t > 5.0;
  cat(HERO, B, [0, 0.24, 1.2], {eyes: stop ? 'shock' : 'happy', tail: t * 4, tilt: stop ? 8 : 0});
  place(man2, B, [1.4 - 0.65 * smooth(at(t, 4.42, 5.0)), 0, 1.6]); L.act(man2, {face: stop ? 'shock' : 'happy', walk: stop ? undefined : t * 7, lean: stop ? 10 : 0});
  cam(B, [0.6, 1.0, 3.6], [0.5, 0.9, 3.1], [0.5, 0.6, 1.4], [0.4, 0.6, 1.4], smooth(k));
}, {zoom: {start: 1.0, punches: [[5.0, 0.3, 0.2]]}, focusOn: () => V(B, [0.3, 0.5, 1.4])});
// 5. "Pay with your life.": the scribe of the law points at his sign CAT > YOU; the cat, smug
S(5.55, 6.62, B, 'desert', (t, k) => {
  cat(HERO, B, [0, 0.24, 1.2], {eyes: 'smug', tail: t * 4});
  place(scribe, B, [2.2, 0, 2.2]); L.act(scribe, {face: 'angry', reach: V(B, [1.6, 1.3, 1.95])});
  place(man2, B, [0.6, 0, 2.6]); L.act(man2, {face: 'shock', blink: t > 6.0 && t < 6.07});
  cam(B, [1.0, 1.5, 5.4], [1.3, 1.5, 4.9], [1.1, 0.9, 1.7], [1.2, 0.9, 1.8], smooth(k));
}, {zoom: {start: 1.0, punches: [[5.68, 0.15, 0.25]]}, focusOn: () => V(B, [1.4, 0.9, 1.9]), whipOut: 1, fade: 0});
// 6. "Say a house caught fire.": flames on the roof; the cat looks out of the window
S(6.62, 7.95, C, 'desert', (t, k) => {
  FIRE.forEach(f => { f.visible = true; f.scale.setScalar(Math.min(1, (t - 6.5) * 1.5)); });
  smoke(t);
  cat(HERO, C, [0.75, 1.27, -0.05], {eyes: 'big', tilt: 6 * Math.sin(t * 3)});
  cam(C, [1.4, 1.7, 3.6], [1.0, 1.9, 3.0], [0.5, 1.9, -0.5], [0.5, 1.9, -0.6], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[7.0, 0.12, 0.3]]}, focusOn: () => V(C, [0.75, 1.5, -0.2])});
function smoke(t) { SMOKE.forEach((b, i) => { const kk = (t * 0.35 + i / 10) % 1; b.position.set(C[0] + Math.sin(i * 2.3) * 0.9 + kk * 0.6, C[1] + 3.2 + kk * 3.5, C[2] - 1.6); b.scale.setScalar(0.5 + kk * 1.4); }); }
// 7. "Herodotus wrote: Egyptians saved the cat first.": a bucket chain passes the cat, not water; Herodotus takes notes
const LINE = [wom1, man2, wom2, work1];
S(7.95, 10.65, C, 'desert', (t, k) => {
  FIRE.forEach(f => { f.visible = true; f.scale.setScalar(1); }); smoke(t);
  LINE.forEach((m, i) => { place(m, C, [-1.2 + i * 1.25, 0, 0.9 + (i % 2) * 0.35]); });
  const u = at(t, 8.4, 10.3) * 3.0, i0 = Math.min(3, Math.floor(u)), f = u - i0;
  const a = LINE[i0].position, b = LINE[Math.min(3, i0 + 1)].position;
  LINE.forEach((m, i) => L.act(m, {face: 'happy', reach: (i === i0 || i === i0 + 1) ? [mix([a.x], [b.x], f)[0], 1.05, a.z + 0.25] : undefined}));
  HERO.position.set(a.x + (b.x - a.x) * f, 0.62 + 0.15 * Math.sin(f * Math.PI), a.z + 0.3 + (b.z - a.z) * f); pose(HERO, {eyes: 'happy', tail: t * 5});
  place(herod, C, [-3.2, 0, 2.95]); L.act(herod, {face: 'smirk', reach: V(C, [-3.45, 0.85, 2.3])});
  cam(C, [-2.2, 1.5, 4.6], [-0.4, 1.4, 4.4], [-0.9, 1.0, 1.1], [0.8, 1.0, 1.1], smooth(k));
}, {dist: 1.2, whipIn: 0, zoom: {start: 1.0, punches: [[8.98, 0.12, 0.3]]}, focusOn: () => HERO.position.toArray()});
// 8. "The house? Optional.": the roof sinks in a puff of dust; everyone cuddles the cat
S(10.65, 12.35, C, 'desert', (t, k) => {
  const fall = smooth(at(t, 11.55, 11.85));
  FROOF.position.y = C[1] + 2.75 - 2.0 * fall; FROOF.rotation.z = 0.25 * fall; FIRE[0].visible = fall < 0.9; FIRE[1].visible = true; smoke(t);
  FHOUSE.scale.y = 1 - 0.35 * fall;
  LINE.forEach((m, i) => { place(m, C, [-0.9 + i * 0.6, 0, 2.2 + Math.abs(i - 1.5) * 0.3]); L.act(m, {face: i === 1 ? 'happy' : (t > 11.6 ? 'smirk' : 'happy'), reach: i === 1 ? V(C, [-0.15, 1.0, 2.6]) : undefined, tilt: 6 * Math.sin(t * 4 + i)}); });
  cat(HERO, C, [-0.15, 0.62, 2.7], {eyes: 'happy', tail: t * 5});
  cam(C, [0.2, 1.3, 5.0], [0.6, 2.2, 7.0], [-0.2, 1.1, 1.6], [0, 1.4, 0.5], smooth(k));
}, {zoom: {start: 1.0, creep: 0.05, punches: [[11.7, -0.1, 0.25]]}, focusOn: () => V(C, [-0.15, 1.0, 2.6]), whipOut: 1, fade: 0});
// 9. "They say cats couldn't leave Egypt either.": a cat in a basket on the boat; the customs scribe stamps NO EXIT
S(12.35, 14.62, D, 'desert', (t, k) => {
  DBASKET.position.set(D[0] + 1.4, D[1] + 0.4, D[2] - 6.0);
  cat(CAT2, D, [1.4, 0.55, -5.95], {eyes: t > 13.9 ? 'shock' : 'happy'});
  place(scribe, D, [-2.6, 0, 0.3]); const hit = at(t, 13.8, 13.95), up = at(t, 13.95, 14.4);
  STAMPD.position.set(D[0] - 2.3, D[1] + 0.78 + 0.35 * (1 - hit) * (t < 13.8 ? Math.min(1, (t - 12.6) * 2) : 0) + 0.3 * up * (1 - up), D[2] + 1.0);
  L.act(scribe, {face: t > 13.95 ? 'smirk' : 'angry', reach: STAMPD.position.toArray().map((v, i) => i === 1 ? v + 0.3 : v)});
  const pull = smooth(at(t, 12.35, 13.8));
  cam(D, [-1.2, 2.2, 6.5], [-0.6, 1.8, 5.4], [0.6, 0.8, -3.0], [-1.6, 1.0, 0.6], pull);
}, {whipIn: 1, zoom: {start: 1.0, punches: [[13.9, 0.2, 0.2]]}, focusOn: () => V(D, [-2.3, 0.9, 1.0])});
// 10. "A state office sent agents abroad...": two agents in sunglasses take the order
S(14.62, 16.3, D, 'desert', (t, k) => {
  place(scribe, D, [-2.6, 0, 0.3]); L.act(scribe, {face: 'smirk', reach: V(D, [-2.0, 1.2, 1.0])});
  place(ag1, D, [-1.4, 0, 1.6]); L.act(ag1, {face: 'smirk', reach: V(D, [-1.9, 1.2, 1.1]), tilt: 4});
  place(ag2, D, [-0.6, 0, 1.9]); L.act(ag2, {face: 'smirk', lean: 3});
  cam(D, [0.4, 1.6, 5.4], [-0.2, 1.6, 5.0], [-1.6, 1.2, 1.0], [-1.6, 1.2, 1.0], smooth(k));
}, {zoom: {start: 1.0, punches: [[15.2, 0.12, 0.3]]}, focusOn: () => V(D, [-1.4, 1.3, 1.4])});
// 11. "...to bring smuggled ones home.": the boat sails back in, the agents hold the cat up, it waves
S(16.3, 18.08, D, 'desert', (t, k) => {
  const x = 9 - 6.5 * smooth(k);
  BOATIN.position.set(D[0] + x, D[1] + 0.05 + bob(t, 3, 0.04), D[2] - 8.0); BOATIN.rotation.z = bob(t, 3, 0.03);
  place(ag1, D, [x - 0.55, 0.42, -7.5]); L.act(ag1, {face: 'happy', reach: V(D, [x - 0.15, 1.45, -7.4])});
  place(ag2, D, [x + 0.65, 0.42, -7.5]); L.act(ag2, {face: 'happy', wave: 30 + 20 * Math.sin(t * 9)});
  cat(CAT2, D, [x - 0.15, 1.15, -7.4], {pose: 'paws', eyes: 'happy', tail: t * 6});
  place(wom2, D, [0.6, 0.35, -2.3]); L.act(wom2, {face: 'happy', wave: 20 + 25 * Math.sin(t * 8)});
  cam(D, [x + 0.8, 1.5, -4.6], [x + 0.2, 1.5, -4.9], [x - 0.2, 1.1, -7.8], [x - 0.2, 1.2, -7.8], smooth(k));
}, {whipIn: 0, zoom: {start: 1.0, punches: [[16.6, 0.1, 0.3]]}, focusOn: () => V(D, [x0(), 1.0, -7.8]), whipOut: 1, fade: 0});
function x0() { return 9 - 6.5 * smooth(at(window.T_NOW || 17, 16.3, 18.08)) - 0.15; }
// 12. "They say Persians marched cats in front of their army at Pelusium.": wide, the army behind three marching cats
const MARCHC = [HERO, CAT3, CAT4];
function army(t, z0) {
  PERS.forEach((m, i) => { const r = Math.floor(i / 3), c = i % 3; place(m, E, [-1.6 + c * 1.6 + r * 0.8, 0, z0 + 2.2 + r * 1.3]); L.act(m, {face: m === PERS[1] ? 'smirk' : 'happy', walk: t * 5 + i}); const s = SPEARS[i]; s.position.set(m.position.x + 0.42, 0, m.position.z); });
  MARCHC.forEach((m, i) => cat(m, E, [-0.9 + i * 0.9, 0, z0 + 0.6], {pose: 'walk', step: t * 8 + i * 2, eyes: i === 0 ? 'happy' : 'big', tail: t * 5}));
}
S(18.08, 19.9, E, 'desert', (t, k) => {
  const z0 = 7.0 - 1.2 * k; army(t, z0);
  cam(E, [2.4, 1.9, z0 - 3.6], [1.8, 1.8, z0 - 3.2], [0, 0.6, z0 + 1.4], [0, 0.6, z0 + 1.4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[19.3, 0.1, 0.3]]}, focusOn: () => V(E, [0, 0.6, 6.3])});
// 13. low and close: the cats march toward the camera, the spears behind them
S(19.9, 21.48, E, 'desert', (t, k) => {
  const z0 = 5.6 - 1.0 * k; army(t, z0);
  cam(E, [0.5, 0.75, z0 - 2.0], [0.2, 0.8, z0 - 1.8], [0, 0.3, z0 + 0.8], [0, 0.32, z0 + 0.8], smooth(k));
}, {zoom: {start: 1.0, punches: [[20.7, 0.15, 0.25]]}, focusOn: () => V(E, [0, 0.5, 5.6])});
// 14. "Egypt stopped shooting.": archers on the wall lower their bows, faces melt
S(21.48, 22.68, E, 'desert', (t, k) => {
  ARCH.forEach((m, i) => { place(m, E, [-6.0 + i * 1.2, 3.2, -8.3]); L.act(m, {face: t > 21.9 ? 'happy' : 'angry', reach: t > 21.9 ? undefined : V(E, [-6.0 + i * 1.2 + 0.4, 4.5, -7.6]), tilt: t > 21.9 ? 10 : 0}); });
  cam(E, [-4.4, 5.2, -5.0], [-4.9, 5.3, -5.3], [-4.8, 3.9, -8.0], [-4.8, 3.9, -8.0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[21.9, 0.18, 0.25]]}, focusOn: () => V(E, [-4.8, 4.0, -8.0])});
// 15. "The fort fell.": the gates swing open, a white flag goes up; the hero cat strolls in first
S(22.68, 23.68, E, 'desert', (t, k) => {
  const o = smooth(at(t, 22.7, 23.2)); GATE[0].rotation.y = -1.2 * o; GATE[1].rotation.y = 1.2 * o;
  WFLAG.position.set(-2.1, 4.85 + 1.4 * smooth(at(t, 22.9, 23.4)), 0.1); WFLAG.rotation.y = Math.sin(t * 5) * 0.3;
  cat(HERO, E, [0, 0, -5.4 + 0.6 * k], {pose: 'walk', step: t * 8, eyes: 'smug', tail: t * 4});
  cam(E, [1.0, 1.0, -2.8], [0.7, 1.1, -3.2], [0, 1.3, -6.6], [0, 1.4, -6.8], smooth(k));
}, {zoom: {start: 1.0, punches: [[22.76, 0.12, 0.25]]}, focusOn: () => V(E, [0, 1.0, -6.5]), whipOut: 1, fade: 0});
// 16. "Cats were mummified, too.": shelves of little cat mummies by torchlight
S(23.68, 25.2, F, 'tomb', (t, k) => {
  MUM.forEach((m, i) => { const p = MUMPOS[i]; place(m, F, [p[0], p[1], p[2] + 0.05]); });
  cam(F, [-1.0, 0.75, 1.5], [0.8, 0.75, 1.4], [-0.6, 0.3, -1.2], [0.6, 0.3, -1.2], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.1}, focusOn: () => V(F, [0, 1.0, -2.0])});
// 17. "Victorians later shipped thousands to Liverpool.": grey docks, crates swung off a steamer
S(25.2, 27.3, G, 'grey', (t, k) => {
  const sw = Math.sin(t * 1.4) * 0.3; HOOKCR.position.set(G[0] - 0.5 + sw, G[1] + 2.2 - 0.6 * k, G[2] - 1.2); HOOKCR.rotation.y = 0.3 + sw;
  GROPE.position.set(G[0] - 0.5 + sw * 0.5, G[1] + 3.3 + 0.0, G[2] - 1.2); GROPE.scale.y = 1.2 - 0.0 * k;
  place(vict, G, [0.6, 0, 1.8]); L.act(vict, {face: 'smirk', reach: V(G, [-0.2, 1.4, 1.2]), tilt: -4});
  place(dock, G, [-2.4, 0, 1.7]); L.act(dock, {face: 'tired', walk: t * 4});
  cam(G, [2.2, 1.5, 4.6], [1.6, 1.5, 4.3], [0.2, 1.0, 1.4], [0.0, 0.95, 1.4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[26.9, 0.12, 0.3]]}, focusOn: () => V(G, [0.3, 1.3, 1.5])});
// 18. "As fertilizer.": a farmer sows from the sack; a little mummy pops its head out; crickets
S(27.3, 28.78, G2, 'green', (t, k) => {
  place(farmer, G2, [-0.4, 0, 0.5]); L.act(farmer, {face: t > 28.0 ? 'shock' : 'happy', reach: V(G2, [0.5, 1.0, 0.7]), blink: t > 27.95 && t < 28.02});
  const pop = smooth(at(t, 27.75, 27.95)); place(MUM[0], G2, [0.9, 0.35 + 0.35 * pop, 0.75]); MUM[0].visible = pop > 0.02;
  cam(G2, [0.6, 1.3, 4.2], [0.6, 1.3, 3.7], [0.3, 1.0, 0.6], [0.4, 0.95, 0.6], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.04}, focusOn: () => V(G2, [0.6, 1.0, 0.7]), whipOut: 1, fade: 0});
// 19. "Why the obsession?": back in Egypt: the hero on a wall, people waving palm fronds, ask why
S(28.78, 29.95, B, 'desert', (t, k) => {
  cat(HERO, B, [2.8, 2.65, -1.2], {eyes: 'big', tilt: -10 + 10 * Math.sin(t * 2), tail: t * 4});
  place(wom1, B, [1.9, 0, 0.6]); L.act(wom1, {face: 'happy', wave: 20 + 25 * Math.sin(t * 7)});
  place(man1, B, [3.6, 0, 0.8]); L.act(man1, {face: 'smirk', tilt: 8, holding: 'basket'});
  cam(B, [2.4, 0.5, 4.2], [2.6, 0.6, 3.8], [2.7, 2.1, -1.0], [2.8, 2.3, -1.1], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[29.2, 0.12, 0.3]]}, focusOn: () => V(B, [2.8, 2.7, -1.0])});
// 20. "Egypt ran on grain.": crane up over the granary: silos, sacks, workers, the wheat field
S(29.95, 31.45, Hs, 'desert', (t, k) => {
  place(work1, Hs, [-3.0 + 1.2 * k, 0, 1.0]); L.act(work1, {face: 'tired', walk: t * 5, holding: 'basket'});
  place(work2, Hs, [1.4 - 0.8 * k, 0, 1.5]); L.act(work2, {face: 'happy', walk: t * 5});
  place(scribe, Hs, [3.0, 0, 1.6]); L.act(scribe, {face: 'smirk', reach: V(Hs, [3.3, 0.85, 1.1])});
  cam(Hs, [0.5, 1.2, 6.5], [0.5, 3.6, 7.2], [0, 1.0, 0], [0, 1.8, -2.4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.1}, focusOn: () => V(Hs, [0, 1.2, -1.0])});
// 21. "Grain attracts mice and snakes.": mice scurry over the sacks, a snake slides out of the silo door
S(31.45, 33.25, Hs, 'desert', (t, k) => {
  MICE.forEach((m, i) => { const ph = t * 1.6 + i * 1.1; place(m, Hs, [-1.8 + ((ph % 3) / 3) * 3.0, 0.08 * Math.abs(Math.sin(ph * 6)), 0.95 + i * 0.12]); pose(m, {step: t * 20 + i}); });
  const s = smooth(at(t, 32.1, 32.9)); place(SNAKE, Hs, [0.9 - 0.4 * s, 0, 0.2 + 0.6 * s]); pose(SNAKE, {wave: t * 6});
  place(work2, Hs, [1.8, 0, 1.2]); L.act(work2, {face: 'shock', lean: 8, blink: t > 32.3 && t < 32.37});
  cam(Hs, [0.4, 0.8, 3.8], [0.2, 0.75, 3.4], [-0.3, 0.2, 0.6], [-0.3, 0.18, 0.6], smooth(k));
}, {whipIn: 0, zoom: {start: 1.0, punches: [[31.6, 0.1, 0.25], [32.9, 0.12, 0.25]]}, focusOn: () => V(Hs, [-0.6, 0.6, 0.2])});
// 22. "Here's the trick:": silence beat, the hero appears on the sacks (frames freeze-ish), then "cats guarded the granaries for free.": paws up, mice and snake flee
S(33.25, 36.1, Hs, 'desert', (t, k) => {
  const jump = smooth(at(t, 33.3, 33.7)), flee = smooth(at(t, 34.3, 35.6));
  cat(HERO, Hs, [-0.6, 0.9 * jump, 0.6], {pose: t > 34.2 ? 'paws' : 'sit', eyes: t > 34.2 ? 'big' : 'smug', tail: t * 6});
  MICE.forEach((m, i) => { place(m, Hs, [-1.0 - flee * (3 + i), 0, 0.95 + i * 0.12]); pose(m, {eyes: t > 34.2 ? 'shock' : undefined, step: t * 30 + i}); });
  place(SNAKE, Hs, [0.5 + flee * 3.0, 0, 0.8]); pose(SNAKE, {eyes: t > 34.2 ? 'shock' : undefined, wave: t * 10});
  place(work1, Hs, [1.6, 0, 1.4]); L.act(work1, {face: t > 35.0 ? 'happy' : 'tired', wave: t > 35.0 ? 25 + 20 * Math.sin(t * 9) : undefined});
  cam(Hs, [0.4, 1.1, 4.4], [0.2, 1.2, 3.8], [-0.6, 0.9, 0.4], [-0.6, 1.1, 0.5], smooth(k));
}, {zoom: {start: 1.0, punches: [[34.28, 0.2, 0.2]]}, focusOn: () => V(Hs, [-0.6, 1.2, 0.6])});
// 23. "A cat was insurance against hunger.": the hero naps on the grain sacks; the contract reads INSURANCE, 1 CAT
S(36.1, 38.32, Hs, 'desert', (t, k) => {
  cat(HERO, Hs, [-0.6, 0.85, 0.35], {pose: 'sleep', z: t * 0.8});
  place(scribe, Hs, [3.6, 0, 1.7]); L.act(scribe, {face: 'happy', reach: V(Hs, [3.45, 0.85, 1.1])});
  place(work2, Hs, [2.3, 0, 1.9]); L.act(work2, {face: 'happy', tilt: 6});
  cam(Hs, [0.6, 1.8, 4.6], [1.6, 1.8, 4.4], [-0.2, 1.0, 0.4], [1.6, 0.9, 0.9], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[37.0, 0.1, 0.3]]}, focusOn: () => V(Hs, [1.5, 0.9, 0.8]), whipOut: 1, fade: 0});
// 24. "So Egypt gave that insurance a goddess.": the temple; crane up to the giant Bastet
S(38.32, 40.72, I, 'hall', (t, k) => {
  place(BASTET, I, [0, 0.5, -4.6]);
  BRONZE.forEach((m, i) => place(m, I, [i ? 1.6 : -1.6, 0.5, -4.2]));
  place(priest1, I, [-1.2, 0, -0.6]); L.act(priest1, {face: 'happy', lean: -14});
  place(priest2, I, [1.2, 0, -0.4]); L.act(priest2, {face: 'happy', lean: -12});
  cat(CAT2, I, [-0.6, 0, 0.6], {eyes: 'happy', tail: t * 3}); cat(CAT4, I, [0.8, 0, 0.9], {pose: 'loaf', eyes: 'smug'});
  cam(I, [0, 1.0, 7.4], [0, 3.0, 8.4], [0, 1.4, -1.0], [0, 3.6, -4.0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.08}, focusOn: () => V(I, [0, 2.5, -3.0])});
// 25. "Bastet, protector of homes, with a cat's head.": orbit the goddess; a kitten at her feet
S(40.72, 43.28, I, 'hall', (t, k) => {
  place(BASTET, I, [0, 0.5, -4.6]); BRONZE.forEach((m, i) => place(m, I, [i ? 1.6 : -1.6, 0.5, -4.2]));
  cat(KIT, I, [0.6, 0.5, -3.6], {eyes: 'love', tail: t * 5});
  place(priest1, I, [-1.5, 0, -2.4]); L.act(priest1, {face: 'happy', reach: V(I, [-1.0, 1.0, -1.7])});
  const a = -0.4 + 0.7 * smooth(k);
  cam(I, ORBIT(I, [0, 0, -4.4], 5.0, 2.6, a), ORBIT(I, [0, 0, -4.4], 4.6, 3.0, a + 0.05), [0, 3.4, -4.5], [0, 3.8, -4.5], 1);
}, {zoom: {start: 1.0, punches: [[40.85, 0.1, 0.3]]}, focusOn: () => V(I, [0, 3.4, -4.6]), whipOut: 1, fade: 0});
// 26. "Egyptians. Masters of overinsurance.": a bedroom: cats own the bed, the chair and the table; the owner holds his pillow
S(43.28, 45.85, J, 'room', (t, k) => {
  cat(HERO, J, [-0.4, 0.64, -1.15], {pose: 'sleep', z: t * 0.7});
  cat(CAT3, J, [1.8, 0.45, -1.0], {eyes: 'smug', tail: t * 3});
  cat(CAT4, J, [2.4, 0.6, 0.55], {pose: 'loaf', eyes: 'smug'});
  cat(CAT2, J, [-1.5, 0.64, -1.3], {pose: 'loaf', eyes: 'happy'});
  place(man2, J, [1.1, 0, 0.3]); L.act(man2, {face: 'tired', tilt: -8, holding: 'basket', blink: t > 44.2 && t < 44.27});
  cam(J, [0.2, 1.4, 3.2], [0.4, 1.4, 2.9], [0.5, 0.75, -0.5], [0.6, 0.75, -0.5], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[44.3, 0.12, 0.3]]}, focusOn: () => V(J, [0.3, 0.8, -0.3])});
// 27. "So who ruled every Egyptian home? Not people. This": the throne again, the crowned cat; the crown hops (loops to frame 1)
S(45.85, SEC, A, 'hall', (t, k) => {
  crownOnHero(Math.max(0, Math.sin((t - 48.3) * 14)) * 0.15 * (t > 48.3 ? 1 : 0));
  cat(HERO, A, [0, 0.97, -2.36], {eyes: t > 47.6 ? 'smug' : 'happy', tail: t * 4});
  FANA.forEach((f, i) => { f.rotation.z = Math.sin(t * 5 + i) * 0.05; });
  place(fan1, A, [-1.45, 0.4, -1.9]); L.act(fan1, {face: 'tired', reach: V(A, [-0.95, 1.6, -2.0])});
  place(fan2, A, [1.45, 0.4, -1.9]); L.act(fan2, {face: 'happy', reach: V(A, [0.95, 1.6, -2.0])});
  place(man1, A, [-0.9, 0, 1.4]); L.act(man1, {face: t > 47.6 ? 'down' : 'smirk', lean: -12});
  cam(A, [0.3, 1.6, 4.5], [0.5, 1.5, 0.9], [0, 1.1, -1.8], [-0.5, 1.45, -2.6], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.12}, focusOn: () => HEROSEAT});
const ORB = null;
function ORBIT(o, c, r, h, a) { return [c[0] + Math.sin(a) * r, h, c[2] + Math.cos(a) * r]; }

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.1, lines: [['WHY WERE', '#ffffff'], ['CATS', '#ffffff'], ['SACRED?', '#e6b543']]};
const wi = w => WORDS.findIndex(x => x.w.replace(/[.,?!:]/g, '').toLowerCase() === w);
const STAMPS = [{t: ws(41), to: 14.6, text: 'NO EXIT', words: ['either.']}, {t: ws(82), to: 28.7, text: 'FERTILIZER', words: ['fertilizer.']}, {t: ws(103), to: 36.05, text: 'FREE', words: ['free.']}];
const LABELS = [
  {from: 5.7, to: 6.6, text: 'THE LAW', sub: '1ST C. BC', at: () => scribe.position.toArray().map((v, i) => i === 1 ? v + 0.6 : v)},
  {from: ws(25), to: 10.5, text: 'HERODOTUS', sub: '450 BC', at: () => herod.position.toArray().map((v, i) => i === 1 ? v + 0.6 : v)},
  {from: ws(44), to: 16.25, text: 'AGENTS', sub: 'STATE OFFICE', at: () => ag1.position.toArray().map((v, i) => i === 1 ? v + 0.6 : v)},
  {from: ws(62), to: 21.4, text: 'PELUSIUM', sub: '525 BC', at: () => V(E, [0, 0.8, 4.6])},
  {from: ws(78), to: 27.2, text: 'LIVERPOOL', sub: '1890', at: () => V(G, [-0.8, 1.3, 0.5])},
  {from: ws(88), to: 31.4, text: 'GRAIN', sub: 'EGYPT\'S MONEY', at: () => V(Hs, [-0.6, 0.6, 0.4])},
  {from: ws(106), to: 38.2, text: 'INSURANCE', sub: 'POLICY: 1 CAT', at: () => V(Hs, [3.45, 0.85, 1.1])},
  {from: ws(117), to: 43.2, text: 'BASTET', sub: 'GODDESS', at: () => V(I, [0, 4.6, -4.6])},
];
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.5) skip.add(i); }); });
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
function overlay(t, g) {
  const size = Math.round(W * 0.13); g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  [['HOLIER', '#e6b543'], ['THAN YOU?', '#ffffff']].forEach(([s, c], i) => { g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, H * 0.07 + i * size * 1.05); g.fillStyle = c; g.fillText(s, W / 2, H * 0.07 + i * size * 1.05); });
  g.restore();
  g.save(); g.translate(W / 2, H * 0.8); g.rotate(-0.06); g.font = PIX(Math.round(W * 0.062)); g.textAlign = 'center'; g.textBaseline = 'middle';
  const q = W / 1080, txt = 'HOW IT WORKS #22', w = g.measureText(txt).width + 70 * q, h = W * 0.12;
  g.fillStyle = '#cf3b2c'; g.fillRect(-w / 2, -h / 2, w, h); g.lineWidth = 10 * q; g.strokeStyle = '#fff'; g.strokeRect(-w / 2 + 12 * q, -h / 2 + 12 * q, w - 24 * q, h - 24 * q); g.fillStyle = '#fff'; g.fillText(txt, 0, 6 * q); g.restore();
}
function overlay_unused(t, g) { whipBlur(g, t); label(g, t); stamp(g, t); hook(g, t); karaoke(g, t); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); FIRE.forEach(f => f.userData.tick(t)); }});
