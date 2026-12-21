// How It Works #26: A Piano Made Radio Unjammable (Hedy Lamarr, frequency hopping), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = globalThis.DRAFT_SIZE ?? true;
const L = makeLook(Object.assign({bg: '#f1e2c8', fog: '#eddcc0', fogDensity: 0.012, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 26},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 58.67;
const PI = Math.PI;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 50}); sun.shadow.bias = -0.0008;
const ENV = {
  office: {bg: '#d8c8a8', fog: '#e8d8b8', sky: '#fff3df', gnd: '#8a7a5a', hi: 1.05, sun: '#ffe9c4', si: 1.3, fd: 0.012},
  drama:  {bg: '#1a1424', fog: '#1a1424', sky: '#c8b0ff', gnd: '#3a2a3a', hi: 0.6, sun: '#ffd8a0', si: 2.2, fd: 0.03},
  studio: {bg: '#2a2230', fog: '#2a2230', sky: '#fff0d4', gnd: '#5a4a5a', hi: 0.95, sun: '#fff2d8', si: 1.8, fd: 0.02},
  night:  {bg: '#141c34', fog: '#18223c', sky: '#8aa0d8', gnd: '#2a2a40', hi: 0.55, sun: '#ffcf8a', si: 1.6, fd: 0.02},
  sea:    {bg: '#a8d8f0', fog: '#cfe8f2', sky: '#ffffff', gnd: '#4a7a9a', hi: 1.1, sun: '#fff4de', si: 1.4, fd: 0.008},
  plan:   {bg: '#24466e', fog: '#24466e', sky: '#e8f0ff', gnd: '#3a5a80', hi: 1.15, sun: '#ffffff', si: 1.2, fd: 0.02},
  stage:  {bg: '#2a1424', fog: '#2a1424', sky: '#ffd8e8', gnd: '#4a2a3a', hi: 0.8, sun: '#ffe8c0', si: 2.0, fd: 0.025},
};
function env(name, o, sunOff = [5, 9, 7]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); scene.fog.density = e.fd; hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const plane = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-PI / 2, 0, 0], false);
const wall = (o, w, h, m, p, ry = 0) => mesh(scene, new THREE.PlaneGeometry(w, h), m, V(o, p), [0, ry, 0], false);
const HIDE = -40;
const decal = (t, w, h) => { const m = mesh(scene, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, toneMapped: false}), [0, HIDE, 0], [0, 0, 0], false); m.layers.set(2); return m; };
const hideAt = (...ms) => ms.forEach(m => { m.position.y = HIDE; });

// ---------- textures ----------
const woodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#b98a58'; g.fillRect(0, 0, w, h); brush(g, w, h, '#c99a68', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(90,55,30,0.55)'); }, [5, 5]);
const darkWoodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#5a3a24'; g.fillRect(0, 0, w, h); brush(g, w, h, '#6a4630', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(30,15,5,0.6)'); }, [4, 4]);
const navyWallTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d9cfb8'; g.fillRect(0, 0, w, h); brush(g, w, h, '#e6dcc4', 60, 60, 0.3); g.fillStyle = '#5a3a24'; g.fillRect(0, h * 0.72, w, h * 0.28); for (let x = 0; x < w; x += 128) line(g, x, h * 0.72, x, h, 4, 'rgba(30,15,5,0.5)'); line(g, 0, h * 0.72, w, h * 0.72, 8, '#3a2414'); }, [3, 1]);
const studioFloorTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#3a3238'; g.fillRect(0, 0, w, h); brush(g, w, h, '#463c44', 40, 40, 0.3); g.strokeStyle = '#e6b543'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); for (let k = 0; k < 11; k++) { const a = k * PI / 5 - PI / 2, r = k % 2 ? 10 : 24; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.stroke(); } }, [4, 4]);
const curtainTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#8a1e2a'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 42) { const gr = g.createLinearGradient(x, 0, x + 42, 0); gr.addColorStop(0, 'rgba(0,0,0,0.35)'); gr.addColorStop(0.5, 'rgba(255,180,180,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = gr; g.fillRect(x, 0, 42, h); } }, [3, 1]);
const nightWallTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#3a3c5a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#44466a', 50, 60, 0.3); for (let x = 0; x < w; x += 96) { g.fillStyle = 'rgba(200,190,255,0.07)'; g.fillRect(x, 0, 30, h); } }, [3, 1]);
const rugTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#6a2a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e6b543'; g.lineWidth = 14; g.strokeRect(30, 30, w - 60, h - 60); g.lineWidth = 6; g.strokeRect(60, 60, w - 120, h - 120); });
const seaTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#2f7fb4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#3a8fc4', 60, 60, 0.35); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.arc(x, y, 14, PI * 1.15, PI * 1.85); g.stroke(); } }, [10, 10]);
const gridTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#2a5282'; g.fillRect(0, 0, w, h); for (let i = 0; i <= w; i += 64) { line(g, i, 0, i, h, 3, 'rgba(200,225,255,0.35)'); line(g, 0, i, w, i, 3, 'rgba(200,225,255,0.35)'); } }, [8, 8]);
const blueprintTex = tex(512, 384, (g, w, h) => { g.fillStyle = '#2f5f9a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(230,240,255,0.85)'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(250, 190, 170, 34, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(80, 190); g.lineTo(40, 150); g.moveTo(80, 190); g.lineTo(40, 230); g.stroke();
  for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(420, 120, 20 + k * 18, -0.9, 0.2); g.stroke(); } g.font = PIX(26); g.fillStyle = '#e8f0ff'; g.fillText('TORPEDO', 170, 290); g.fillText('FREQ ?', 330, 60); });
const rollTex = tex(256, 1024, (g, w, h) => { g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2320'; let s = 7; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let y = 10; y < h; y += 26) { const x = 14 + Math.floor(R() * 11) * 21; g.fillRect(x, y, 13, 18); } g.strokeStyle = 'rgba(120,90,60,0.4)'; g.lineWidth = 3; g.strokeRect(4, 0, w - 8, h); });
rollTex.wrapS = rollTex.wrapT = THREE.RepeatWrapping;
const patentTex = sign([['UNITED STATES', '#2a2320', 34], ['PATENT OFFICE', '#2a2320', 34], ['', '#2a2320', 14], ['2,292,387', '#7a2a2a', 56], ['SECRET COMMUNICATION', '#2a2320', 26], ['SYSTEM', '#2a2320', 26], ['', '#2a2320', 14], ['H. K. MARKEY  ·  G. ANTHEIL', '#2a2320', 22]], {w: 512, h: 640, bg: '#f6efdc', size: 34});
const pianoPlanTex = tex(512, 384, (g, w, h) => { g.fillStyle = '#f6efdc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a2320'; g.lineWidth = 6;
  g.beginPath(); g.ellipse(250, 200, 200, 60, 0, 0, 7); g.stroke(); g.fillStyle = '#2a2320'; g.fillRect(170, 160, 150, 70); g.fillStyle = '#f6efdc'; for (let i = 0; i < 9; i++) g.fillRect(176 + i * 16, 200, 10, 26);
  g.font = PIX(28); g.fillStyle = '#7a2a2a'; g.fillText('PIANO', 195, 120); g.fillText('INSIDE?!', 300, 330); });
const M_WOOD = paint({map: woodTex}), M_DWOOD = paint({map: darkWoodTex}), M_NAVYW = paint({map: navyWallTex}), M_SFLOOR = paint({map: studioFloorTex}), M_CURT = paint({map: curtainTex}),
  M_NIGHTW = paint({map: nightWallTex}), M_RUG = paint({map: rugTex}), M_SEA = paint({map: seaTex}), M_GRID = paint({map: gridTex});
const noTex = tex(256, 256, (g) => { g.strokeStyle = '#cf3b2c'; g.lineWidth = 24; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.moveTo(54, 202); g.lineTo(202, 54); g.stroke(); });
const inkNo = tex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#cf3b2c'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.font = FONT(86); g.fillStyle = '#cf3b2c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NO', w / 2, h / 2 + 4); });
const noteTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#ffe14a'; g.strokeStyle = '#2a2320'; g.lineWidth = 6; g.beginPath(); g.ellipse(46, 92, 22, 16, -0.4, 0, 7); g.fill(); g.stroke(); g.fillRect(62, 18, 9, 74); g.strokeRect(62, 18, 9, 74); g.beginPath(); g.moveTo(71, 18); g.quadraticCurveTo(110, 30, 100, 64); g.lineWidth = 9; g.stroke(); });
const qTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = FONT(110); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#2a2320'; g.strokeText('?', 64, 70); g.fillStyle = '#ffe14a'; g.fillText('?', 64, 70); });
const zapTex = tex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#ffe14a'; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 32); for (let x = 20; x <= w; x += 20) g.lineTo(x, x % 40 ? 8 : 56); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.stroke(); });
const bulbTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(64, 54, 6, 64, 54, 60); gr.addColorStop(0, 'rgba(255,250,200,1)'); gr.addColorStop(0.4, 'rgba(255,230,120,0.9)'); gr.addColorStop(1, 'rgba(255,220,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#9a9aa0'; g.fillRect(50, 96, 28, 20); });
const sparkleTex = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff6c8'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, r = k % 2 ? 14 : 60; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill(); });
const tmat = t => new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide});

// ---------- builders ----------
// a grand piano, keyboard toward +z; lid open (0..1)
function grandPiano(parent, at, s = 1, ry = 0) {
  const g = grp(parent, at, [0, ry, 0], s); const blk = mat('pianoB', {color: '#1d1a20', roughness: 0.25, metalness: 0.1}), wht = mat('keyW', {color: '#f6f2ea'});
  const body = grp(g, [0, 0.72, 0]);
  rb(body, 1.4, 0.3, 1.0, blk, [0, 0, -0.1], 0.08); rb(body, 1.0, 0.3, 0.7, blk, [-0.1, 0, -0.8], 0.25);
  rb(body, 1.3, 0.06, 0.2, wht, [0, 0.0, 0.5], 0.01);
  for (let i = 0; i < 16; i++) if (i % 7 !== 2 && i % 7 !== 6) rb(body, 0.04, 0.04, 0.11, blk, [-0.6 + i * 0.08 + 0.04, 0.045, 0.46], 0.005);
  rb(body, 0.5, 0.2, 0.02, blk, [0, 0.2, 0.36], 0.01);                 // music stand
  const lid = grp(body, [0.69, 0.16, -0.4]); rb(lid, 1.36, 0.03, 1.5, blk, [-0.68, 0, 0], 0.02); lid.rotation.z = 0.6;
  cyl(body, 0.012, 0.012, 0.8, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0.55, 0.45, -0.4], [0, 0, 0.35], 6);   // lid prop
  for (const [x, z] of [[-0.6, 0.3], [0.6, 0.3], [-0.2, -1.0]]) { cyl(g, 0.05, 0.04, 0.6, blk, [x, 0.3, z], [0, 0, 0], 10); cyl(g, 0.06, 0.06, 0.03, mat('brassP', {}), [x, 0.015, z], [0, 0, 0], 10); }
  rb(g, 0.35, 0.03, 0.06, mat('brassP', {}), [0, 0.12, 0.25], 0.01);  // pedals
  g.userData.lid = lid; return g;
}
// an upright player piano with a paper roll that scrolls (roll.map.offset)
function playerPiano(parent, at, s = 1, ry = 0) {
  const g = grp(parent, at, [0, ry, 0], s); const wd = mat('ppWood', {color: '#6a3e22'}), wd2 = mat('ppWood2', {color: '#7e4c2a'}), wht = mat('keyW', {color: '#f6f2ea'});
  rb(g, 1.5, 1.3, 0.55, wd, [0, 0.65, -0.1], 0.04); rb(g, 1.56, 0.06, 0.62, wd2, [0, 1.32, -0.1], 0.02);
  rb(g, 1.45, 0.1, 0.35, wd2, [0, 0.72, 0.28], 0.02); rb(g, 1.3, 0.05, 0.22, wht, [0, 0.79, 0.3], 0.01);
  for (let i = 0; i < 18; i++) if (i % 7 !== 2 && i % 7 !== 6) rb(g, 0.035, 0.035, 0.1, mat('pianoB', {color: '#1d1a20'}), [-0.62 + i * 0.072 + 0.036, 0.83, 0.26], 0.005);
  rb(g, 0.75, 0.42, 0.04, mat('ppGlass', {color: '#2a1a12'}), [0, 1.05, 0.18], 0.02);
  const roll = panel(g, rollTex, 0.62, 0.34, [0, 1.05, 0.205]); roll.material.map = rollTex.clone(); roll.material.map.needsUpdate = true; roll.material.map.repeat.set(1, 0.33);
  cyl(g, 0.025, 0.025, 0.7, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0, 1.26, 0.2], [0, 0, PI / 2], 8);
  cyl(g, 0.025, 0.025, 0.7, mat('brassP', {}), [0, 0.85, 0.2], [0, 0, PI / 2], 8);
  for (const x of [-0.65, 0.65]) rb(g, 0.1, 0.5, 0.1, wd2, [x, 0.25, 0.35], 0.02);
  g.userData.roll = roll.material.map; return g;
}
// a small boxed roll (the hopper): drum that turns + paper window
function rollBox(parent, at, s = 1, ry = 0) {
  const g = grp(parent, at, [0, ry, 0], s);
  rb(g, 0.6, 0.4, 0.35, mat('rbox', {color: '#3f5a6a'}), [0, 0.2, 0], 0.04);
  const roll = panel(g, rollTex, 0.42, 0.24, [0, 0.22, 0.178]); roll.material.map = rollTex.clone(); roll.material.map.needsUpdate = true; roll.material.map.repeat.set(1, 0.25);
  cyl(g, 0.02, 0.02, 0.5, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0, 0.37, 0.18], [0, 0, PI / 2], 8);
  cyl(g, 0.015, 0.015, 0.5, mat('ant', {color: '#2a2a2e'}), [0.22, 0.65, 0], [0, 0, 0], 6); ball(g, 0.03, glow('#ff5a4a', 1.2), [0.22, 0.9, 0], 8);
  g.userData.roll = roll.material.map; return g;
}
// a radio-guided torpedo, nose toward +x; length ~1.6 at s=1
function torpedo(parent, at, s = 1) {
  const g = grp(parent, at, [0, 0, 0], s); const m = mat('torp', {color: '#9aa4aa', metalness: 0.35, roughness: 0.35}), d = mat('torpD', {color: '#5c666c'}), r = mat('torpR', {color: '#c4553f'});
  cyl(g, 0.12, 0.12, 1.2, m, [0, 0, 0], [0, 0, PI / 2], 20); ball(g, 0.12, r, [0.6, 0, 0], 20).scale.set(1.6, 1, 1);
  cyl(g, 0.12, 0.05, 0.3, d, [-0.75, 0, 0], [0, 0, PI / 2], 16);
  for (const a of [0, PI / 2, PI, PI * 1.5]) { const f = rb(g, 0.18, 0.02, 0.16, d, [-0.78, 0, 0], 0.005); f.rotation.x = a; f.translateZ(0.1); }
  const prop = grp(g, [-0.92, 0, 0]); for (const a of [0, PI * 2 / 3, PI * 4 / 3]) { const b = rb(prop, 0.02, 0.18, 0.06, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0, 0, 0], 0.005); b.rotation.x = a; b.translateY(0.08); }
  rb(g, 0.4, 0.02, 0.2, r, [0, 0.121, 0], 0.005).scale.set(1, 1, 0.5);
  cyl(g, 0.01, 0.01, 0.35, d, [0.1, 0.28, 0], [0, 0, 0], 6); ball(g, 0.025, glow('#ff5a4a', 1.2), [0.1, 0.46, 0], 8);   // antenna
  const win = rb(g, 0.26, 0.14, 0.02, mat('torpWin', {color: '#bfe6ff', transparent: false}), [0.15, 0, 0.115], 0.02);
  const mini = panel(g, rollTex, 0.2, 0.1, [0.15, 0, 0.127]); mini.material.map = rollTex.clone(); mini.material.map.needsUpdate = true; mini.material.map.repeat.set(1, 0.15); mini.visible = false;
  // sunglasses for the lazy swim
  const shades = grp(g, [0.66, -0.06, 0], [PI, 0, 0]); for (const z of [-0.07, 0.07]) { const l = cyl(shades, 0.055, 0.055, 0.02, mat('shades', {color: '#111114'}), [0.06, 0, z], [0, 0, PI / 2], 14); }
  rb(shades, 0.02, 0.015, 0.1, mat('shades', {}), [0.07, 0.01, 0], 0.004); shades.visible = false;
  g.userData = {prop, shades, mini, win}; return g;
}
// a rubber stamp, base at its origin
function stampTool(parent, at, s = 1) {
  const g = grp(parent, at, [0, 0, 0], s);
  rb(g, 0.3, 0.08, 0.2, mat('stampB', {color: '#5a3a24'}), [0, 0.04, 0], 0.02); rb(g, 0.29, 0.02, 0.19, mat('stampR', {color: '#cf3b2c'}), [0, 0.0, 0], 0.005);
  cyl(g, 0.035, 0.045, 0.22, mat('stampH', {color: '#2a2320'}), [0, 0.19, 0], [0, 0, 0], 12); ball(g, 0.075, mat('stampK', {color: '#2a2320'}), [0, 0.33, 0], 14);
  return g;
}
// a frequency strip: n slots in a row along x, plus a glowing marker
function freqStrip(parent, at, n, len, colour) {
  const g = grp(parent, at); const slots = [];
  for (let i = 0; i < n; i++) slots.push(rb(g, len / n * 0.8, 0.12, 0.12, mat('slot', {color: '#3a6a9a'}), [-len / 2 + (i + 0.5) * len / n, 0, 0], 0.02));
  const mk = ball(g, len / n * 0.55, glow(colour, 1.3), [0, 0.15, 0], 12);
  g.userData = {slots, mk, n, len}; return g;
}
const SEQ = [3, 9, 1, 7, 10, 4, 0, 8, 5, 11, 2, 6, 9, 3, 7, 1, 10, 5, 0, 8, 4, 11, 6, 2];
const hop = (sg, i, lift = 0) => { const {mk, n, len} = sg.userData; mk.position.set(-len / 2 + (i + 0.5) * len / n, 0.15 + lift, 0); };
