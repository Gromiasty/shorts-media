// How It Works #26: A Piano Made Radio Unjammable (Hedy Lamarr, frequency hopping), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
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

// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.7) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const hedy = pp('hedy', {...BASE, seed: 41, top: '#c4323e', topShade: '#962530', hair: '#2a1c18', face: 'smirk', cap: {type: 'waves', color: '#2a1c18'}, lips: '#c42b3a', lashes: true, pearls: true}, 1.68);
const admiral = pp('admiral', {...BASE, seed: 42, top: '#1f2c4a', topShade: '#16203a', hair: '#d8d4cc', face: 'angry', cap: {type: 'navy', color: '#1f2c4a', top: '#f4f3f6', band: '#1d1a1c', badge: '#e3c34a'}, buttons: true, medals: 6, mustache: '#d8d4cc', belt: '#e3c34a'}, 1.76);
const sailor = pp('sailor', {...BASE, seed: 43, top: '#f4f3f6', topShade: '#cfd2dc', hair: '#6a4a2a', face: 'happy', cap: {type: 'sailor', band: '#1f2c4a'}, collar: '#1f2c4a'}, 1.7);
const george = pp('george', {...BASE, seed: 44, top: '#6a5a44', topShade: '#54473a', hair: '#3a2a1c', face: 'happy', tie: '#2f4a8a', buttons: true}, 1.72);
const director = pp('director', {...BASE, seed: 45, top: '#e8dcc0', topShade: '#cfc2a4', hair: '#2a2420', face: 'happy', cap: {type: 'bowler', color: '#2a2420'}, glasses: true}, 1.7);
const cameraman = pp('cameraman', {...BASE, seed: 46, top: '#3f6fa0', topShade: '#2f5680', hair: '#8a5a2a', face: 'tired', cap: {type: 'sailor', top: '#e0623f', band: '#e0623f'}}, 1.7);
const jammer = pp('jammer', {...BASE, seed: 47, top: '#7a8070', topShade: '#5e6456', hair: '#c8a46a', face: 'shock', cap: {type: 'officer', color: '#7a8070', top: '#7a8070', badge: '#bfc4c8'}}, 1.7);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];

// ---------- A: the Navy office, 1942 ----------
const A = [0, 0, 0];
plane(A, 12, 10, M_WOOD, 0);
mesh(scene, new THREE.CircleGeometry(1.6, 40), M_RUG, V(A, [0, 0.012, -0.4]), [-PI / 2, 0, 0], false).scale.set(1.4, 1, 1);
wall(A, 12, 3.6, M_NAVYW, [0, 1.8, -3.2]); wall(A, 10, 3.6, M_NAVYW, [-4.5, 1.8, 1.5], PI / 2); wall(A, 10, 3.6, M_NAVYW, [4.5, 1.8, 1.5], -PI / 2);
const DESK_A = P.table(scene, V(A, [0.9, 0, -1.9]), 1.8, 0.85, 0.78, '#6a3e22');
rb(scene, 1.7, 0.66, 0.06, M_DWOOD, V(A, [0.9, 0.42, -1.5]), 0.01);              // desk front panel
P.lamp(scene, V(A, [1.6, 0.8, -2.1]), '#2f6b4a'); P.phone(scene, V(A, [0.25, 0.8, -2.05]), 0.3); P.papers(scene, V(A, [1.25, 0.8, -1.9]), 6);
const MUG = grp(scene, V(A, [0.55, 0.8, -1.75])); cyl(MUG, 0.05, 0.045, 0.11, mat('mug', {color: '#f6f1e6'}), [0, 0.055, 0], [0, 0, 0], 14); panel(MUG, sign([['NO', '#cf3b2c', 120]], {w: 128, h: 128, bg: '#f6f1e6', border: false}), 0.07, 0.07, [0, 0.06, 0.051]);
// in-tray "REJECTED", piled high
const TRAY = grp(scene, V(A, [0.0, 0.8, -1.95])); rb(TRAY, 0.36, 0.06, 0.28, mat('tray', {color: '#8a8f78'}), [0, 0.03, 0], 0.01);
for (let i = 0; i < 9; i++) rb(TRAY, 0.3, 0.012, 0.22, mat('paperW', {color: '#f6efdc'}), [0.01 * Math.sin(i * 3), 0.07 + i * 0.016, 0], 0.003).rotation.y = 0.12 * Math.sin(i * 7);
panel(TRAY, sign([['REJECTED', '#cf3b2c', 80]], {w: 384, h: 96, bg: '#f6efdc', size: 80, border: false}), 0.34, 0.08, [0, 0.03, 0.142]);
// flags, a ship painting, a globe, a filing cabinet, a ship model
P.flagpole(scene, V(A, [2.3, 0, -2.8]), 2.4, tex(256, 160, (g, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b8323a'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#2a3a6a'; g.fillRect(0, 0, w * 0.42, h * 0.54); g.fillStyle = '#ffffff'; for (let i = 0; i < 20; i++) g.fillRect(8 + (i % 5) * 20, 8 + Math.floor(i / 5) * 20, 6, 6); }));
const PAINT_A = grp(scene, V(A, [-0.6, 2.05, -3.15]));
rb(PAINT_A, 1.5, 0.95, 0.05, mat('frame', {color: '#c9a24a'}), [0, 0, 0], 0.02);
panel(PAINT_A, tex(384, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2c58a'); gr.addColorStop(0.6, '#e88a5a'); gr.addColorStop(0.61, '#2f6f9a'); gr.addColorStop(1, '#1f4f7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#4a4e56'; g.beginPath(); g.moveTo(60, 150); g.lineTo(320, 150); g.lineTo(300, 175); g.lineTo(80, 175); g.fill(); g.fillRect(150, 115, 70, 36); g.fillRect(175, 85, 16, 30); g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(300, 70, 26, 0, 7); g.fill(); }), 1.36, 0.82, [0, 0, 0.03]);
P.clock(scene, V(A, [1.5, 2.4, -3.15]), [0, 0, 0]);
P.cabinet(scene, V(A, [-2.6, 0, -2.8]), 0); P.cabinet(scene, V(A, [-2.05, 0, -2.8]), 0);
panel(scene, sign([['NO', '#2a2320', 90]], {w: 256, h: 128, bg: '#f3e9cf', size: 90}), 0.3, 0.15, V(A, [-2.6, 1.1, -2.49]));
panel(scene, sign([['NEVER', '#2a2320', 70]], {w: 256, h: 128, bg: '#f3e9cf', size: 70}), 0.3, 0.15, V(A, [-2.05, 1.1, -2.49]));
const GLOBE = grp(scene, V(A, [-2.35, 1.3, -2.8])); cyl(GLOBE, 0.12, 0.15, 0.04, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0, 0.02, 0], [0, 0, 0], 12);
const GLOBE_B = ball(GLOBE, 0.2, paint({map: tex(256, 128, (g, w, h) => { g.fillStyle = '#5a9ac4'; g.fillRect(0, 0, w, h); g.fillStyle = '#8ab86a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd() * w, 20 + rnd() * 90, 12 + rnd() * 26, 8 + rnd() * 20, rnd(), 0, 7); g.fill(); } })}), [0, 0.26, 0], 20);
P.tickers.push(t => { GLOBE_B.rotation.y = t * 0.6; });
P.ship(scene, V(A, [1.0, 1.66, -3.0]), 0.09, '#8d969c');                     // little ship model on the shelf
rb(scene, 1.0, 0.04, 0.25, M_DWOOD, V(A, [1.0, 1.62, -3.05]), 0.01);
P.plant(scene, V(A, [-3.6, 0, -2.6]), 1.3); P.plant(scene, V(A, [3.4, 0, -2.6]), 1.1); P.window_(scene, V(A, [3.5, 1.8, -3.15]), 1.0, 1.2, [0, 0, 0], '#9fc8e8');
// the crate with the "secret weapon" (front panel falls open), the grand piano inside
const CRATE = grp(scene, V(A, [-0.55, 0, -0.3]), [0, 0, 0], 0.72);
const cw = mat('crate', {color: '#b5844f'});
rb(CRATE, 1.9, 0.05, 1.7, cw, [0, 0.025, 0], 0.01);                                    // floor board
const CR_BACK = rb(CRATE, 1.9, 1.6, 0.05, cw, [0, 0.8, -0.85], 0.01);
const CR_L = rb(CRATE, 0.05, 1.6, 1.7, cw, [-0.95, 0.8, 0], 0.01), CR_R = rb(CRATE, 0.05, 1.6, 1.7, cw, [0.95, 0.8, 0], 0.01);
const CR_TOP = rb(CRATE, 1.9, 0.05, 1.7, cw, [0, 1.62, 0], 0.01);
const CR_FRONT = grp(CRATE, [0, 0.0, 0.85]);                                           // hinge at the bottom edge
rb(CR_FRONT, 1.9, 1.6, 0.05, cw, [0, 0.8, 0], 0.01);
panel(CR_FRONT, sign([['TOP SECRET', '#cf3b2c', 90], ['WEAPON', '#2a2320', 100]], {w: 512, h: 288, bg: '#e8c890', size: 90}), 1.4, 0.8, [0, 0.95, 0.03]);
for (const y of [0.25, 1.4]) rb(CR_FRONT, 1.9, 0.1, 0.03, mat('crateS', {color: '#8a5a32'}), [0, y, 0.035], 0.01);
const PIANO_A = grandPiano(scene, V(A, [-0.55, 0, -0.2]), 0.66, 0.0);
const crate = (open, lift = 0) => { CR_FRONT.rotation.x = open * PI / 2; CR_TOP.position.y = 1.62 + lift; CR_TOP.visible = lift < 2; for (const m of [CR_L, CR_R, CR_BACK]) m.visible = true; };
// the big stamp in the admiral's hand area and the stamp prints on the desk
const STAMP_A = stampTool(scene, V(A, [0.7, 0.81, -2.1]), 1.0);
const PRINTS = []; for (let i = 0; i < 6; i++) { const d = decal(inkNo, 0.26, 0.13); d.rotation.x = -PI / 2; PRINTS.push(d); }
const PRINT_SPOTS = [[0.9, -1.58, 0.1], [1.35, -1.62, -0.3], [0.75, -1.55, 0.4], [0.45, -1.5, -0.1], [1.2, -2.15, 0.25], [0.85, -2.12, -0.35]];
const showPrints = n => PRINTS.forEach((d, i) => { if (i < n) { const [x, z, r] = PRINT_SPOTS[i]; d.position.set(...V(A, [x, 0.813 + i * 0.001, z])); d.rotation.z = r; } else d.position.y = HIDE; });
// the patent and the piano plan on the desk
const PATENT_A = panel(scene, patentTex, 0.34, 0.42, V(A, [0.9, 0.81, -1.75]), [-PI / 2, 0, 0.1]);
const PLAN_A = panel(scene, pianoPlanTex, 0.48, 0.36, V(A, [0.95, 1.2, -1.55]), [0, 0, 0]);
const TORP_A = torpedo(scene, V(A, [0.9, 0.9, -1.85]), 0.35);
const TINYP = grandPiano(TORP_A, [0.05, -0.12, 0.0], 0.5, 0.0);                         // a piano bursting out of the model torpedo
const SHH = decal(tex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = FONT(80); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#2a2320'; g.strokeText('SHH...', w / 2, h / 2); g.fillStyle = '#ffffff'; g.fillText('SHH...', w / 2, h / 2); }), 0.7, 0.35);
MOVERS.push(() => { hideAt(PATENT_A, PLAN_A, TORP_A, SHH); showPrints(0); STAMP_A.position.set(...V(A, STAMP_REST)); STAMP_A.rotation.set(0, 0, 0); STAMP_A.scale.setScalar(1); crate(0); });
const STAMP_REST = [0.7, 0.81, -2.1];
const stampAnim = (t, hit, from = [0.9, 1.35, -1.58], to = [0.9, 0.81, -1.58]) => {
  if (t < hit - 0.5) { STAMP_A.position.set(...V(A, STAMP_REST)); return; }
  if (t < hit - 0.25) { STAMP_A.position.set(...V(A, mix(STAMP_REST, from, smooth(at(t, hit - 0.5, hit - 0.25))))); return; }
  const up = t < hit ? 1 - Math.pow(at(t, hit - 0.25, hit), 2) : 0.08 * Math.max(0, 1 - (t - hit) * 4);
  STAMP_A.position.set(...V(A, mix(to, from, up))); };

// ---------- B: the Hollywood film set, by day ----------
const B = [300, 0, 0];
plane(B, 14, 12, M_SFLOOR, 0);
wall(B, 14, 6, M_CURT, [0, 3, -4]);
const BACKDROP = panel(scene, tex(512, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb0c8'); gr.addColorStop(1, '#ffe0a0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.7, 2 + rnd() * 3, 0, 7); g.fill(); } g.fillStyle = '#3a8a5a'; for (let x = 20; x < w; x += 70) { g.fillRect(x, h * 0.55, 8, h * 0.45); g.beginPath(); g.ellipse(x + 4, h * 0.55, 40, 14, 0.3, 0, 7); g.fill(); } }), 5.5, 3.6, V(B, [0, 1.8, -3.6]));
const SIGN_B = panel(scene, sign([['STAGE 7', '#ffffff', 90], ['QUIET! ROLLING', '#ffe14a', 56]], {w: 512, h: 256, bg: '#7a2a2a', size: 90}), 1.2, 0.6, V(B, [-2.5, 2.8, -3.5]));
// spotlights on stands, a movie camera on a tripod, a director's chair, a clapperboard, a boom mic
function spot(o, p, ry) { const g = grp(scene, V(o, p), [0, ry, 0]); for (const a of [0, 2.1, 4.2]) { const l = cyl(g, 0.02, 0.02, 1.0, mat('tri', {color: '#2a2a2e'}), [Math.sin(a) * 0.2, 0.45, Math.cos(a) * 0.2], [Math.cos(a) * 0.4, 0, -Math.sin(a) * 0.4], 6); }
  cyl(g, 0.025, 0.025, 1.3, mat('tri', {}), [0, 1.3, 0], [0, 0, 0], 6); const head = grp(g, [0, 2.0, 0]); cyl(head, 0.22, 0.16, 0.4, mat('spotB', {color: '#2a2a2e'}), [0, 0, 0], [PI / 2, 0, 0], 16);
  cyl(head, 0.2, 0.2, 0.02, glow('#fff2c8', 1.4), [0, 0, 0.21], [PI / 2, 0, 0], 16); head.rotation.x = 0.35; return g; }
spot(B, [-2.0, 0, 0.2], 0.9); spot(B, [2.2, 0, 0.4], -0.9); spot(B, [-3.0, 0, -2.2], 0.6);
const CAM_B = grp(scene, V(B, [1.3, 0, 1.0]), [0, -0.5, 0]);
for (const a of [0, 2.1, 4.2]) cyl(CAM_B, 0.025, 0.02, 1.2, mat('tri', {}), [Math.sin(a) * 0.25, 0.55, Math.cos(a) * 0.25], [Math.cos(a) * 0.45, 0, -Math.sin(a) * 0.45], 6);
rb(CAM_B, 0.45, 0.35, 0.3, mat('camB', {color: '#2a2a2e'}), [0, 1.3, 0], 0.04); cyl(CAM_B, 0.08, 0.1, 0.3, mat('camL', {color: '#1a1a1e'}), [0, 1.3, -0.28], [PI / 2, 0, 0], 14);
const REELS = []; for (const z of [-0.08, 0.12]) { const r = cyl(CAM_B, 0.16, 0.16, 0.06, mat('reel', {color: '#3a3a40'}), [0, 1.62, z], [0, 0, PI / 2], 18); REELS.push(r); }
P.tickers.push(t => REELS.forEach(r => { r.rotation.x = t * 4; }));
const CHAIR_B = grp(scene, V(B, [-1.4, 0, 1.2]), [0, 0.6, 0]);
for (const x of [-0.22, 0.22]) for (const z of [-0.2, 0.2]) cyl(CHAIR_B, 0.02, 0.02, 0.5, mat('chairW', {color: '#c9a062'}), [x, 0.25, z], [z > 0 ? 0.25 : -0.25, 0, 0], 6);
rb(CHAIR_B, 0.5, 0.03, 0.4, mat('canvas', {color: '#3a2a2a'}), [0, 0.5, 0], 0.01);
panel(CHAIR_B, sign([['HEDY', '#ffffff', 110]], {w: 256, h: 96, bg: '#3a2a2a', size: 110, border: false}), 0.5, 0.2, [0, 0.82, -0.2], [0, PI, 0]);
rb(CHAIR_B, 0.5, 0.22, 0.02, mat('canvas', {}), [0, 0.82, -0.205], 0.01);
const CLAP = grp(scene, V(B, [0.2, HIDE, 0])); rb(CLAP, 0.34, 0.24, 0.02, mat('clapB', {color: '#1d1a20'}), [0, 0, 0], 0.01);
panel(CLAP, sign([['SCENE 41', '#ffffff', 60], ['TAKE 1', '#ffffff', 60]], {w: 256, h: 192, bg: '#1d1a20', size: 60, border: false}), 0.3, 0.2, [0, -0.01, 0.012]);
const CLAP_TOP = grp(CLAP, [-0.17, 0.12, 0]); rb(CLAP_TOP, 0.34, 0.05, 0.02, paint({map: tex(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#1d1a20'; g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 32, 0); g.lineTo(i * 32 + 16, h); g.lineTo(i * 32 - 16, h); g.fill(); } })}), [0.17, 0.025, 0], 0.005);
MOVERS.push(() => { CLAP.position.y = HIDE; });
const BOOM = grp(scene, V(B, [2.6, 0, -1.0])); cyl(BOOM, 0.02, 0.02, 2.4, mat('tri', {}), [0, 1.2, 0], [0, 0, 0], 6); cyl(BOOM, 0.015, 0.015, 2.0, mat('tri', {}), [-0.95, 2.35, 0], [0, 0, 1.3], 6);
cyl(BOOM, 0.06, 0.06, 0.3, mat('mic', {color: '#5a5a60'}), [-1.9, 2.15, 0], [0, 0, PI / 2], 10);
const STARS_B = []; for (let i = 0; i < 6; i++) { const s = decal(sparkleTex, 0.2, 0.2); STARS_B.push(s); }

// ---------- C: Hedy's study, by night ----------
const C = [600, 0, 0];
plane(C, 12, 10, M_DWOOD, 0);
mesh(scene, new THREE.CircleGeometry(1.5, 40), M_RUG, V(C, [0.2, 0.012, -0.6]), [-PI / 2, 0, 0], false).scale.set(1.3, 1, 1);
wall(C, 12, 3.6, M_NIGHTW, [0, 1.8, -3.0]); wall(C, 10, 3.6, M_NIGHTW, [-4.2, 1.8, 1.5], PI / 2); wall(C, 10, 3.6, M_NIGHTW, [4.2, 1.8, 1.5], -PI / 2);
P.window_(scene, V(C, [-1.6, 1.9, -2.95]), 1.3, 1.4, [0, 0, 0], '#1c2a5a');
const MOON = ball(scene, 0.16, glow('#fff3c8', 1.3), V(C, [-1.3, 2.25, -3.05]), 16);
for (let i = 0; i < 7; i++) ball(scene, 0.015, glow('#ffffff', 1.4), V(C, [-2.1 + (i * 0.37) % 1.1, 1.4 + (i * 0.53) % 0.9, -3.03]), 6);
// drafting table with blueprints, a lamp, a teacup, a clock at 3
const DRAFT_C = grp(scene, V(C, [0.6, 0, -1.9]));
for (const x of [-0.6, 0.6]) rb(DRAFT_C, 0.06, 0.9, 0.06, mat('dtLeg', {color: '#5a3a24'}), [x, 0.45, 0], 0.01);
const BOARD = grp(DRAFT_C, [0, 0.92, 0.05], [-0.45, 0, 0]); rb(BOARD, 1.4, 0.04, 0.9, mat('board', {color: '#e8e0d0'}), [0, 0, 0], 0.01);
panel(BOARD, blueprintTex, 1.1, 0.7, [0, 0.025, 0], [-PI / 2, 0, 0]);
P.lamp(scene, V(C, [1.4, 0, -2.3]), '#b8323a').scale.setScalar(4.2);
P.teacup(scene, V(C, [-0.35, 0.78, -1.65]), 1.1);
const SIDE_C = P.table(scene, V(C, [-0.35, 0, -1.75]), 0.6, 0.5, 0.75, '#6a3e22');
const CLOCK_C = P.clock(scene, V(C, [0.6, 2.45, -2.95]), [0, 0, 0]);
for (let i = 0; i < 5; i++) { const pin = panel(scene, blueprintTex, 0.5, 0.36, V(C, [1.9 + (i % 2) * 0.55, 1.4 + Math.floor(i / 2) * 0.42, -2.97]), [0, 0, (i - 2) * 0.06]); }
P.books(scene, V(C, [-0.5, 0.78, -1.9]), 4); P.plant(scene, V(C, [-3.4, 0, -2.4]), 1.2);
const PLAYER = playerPiano(scene, V(C, [-2.4, 0, -2.45]), 1.0, 0.0);
// a toy frog that jumps on the side table ("Jump.")
const FROG = grp(scene, V(C, [-0.2, 0.78, -1.6])); { const fg = mat('frog', {color: '#5fb04a'}); const b = ball(FROG, 0.06, fg, [0, 0.05, 0], 14); b.scale.set(1.2, 0.8, 1); for (const z of [-0.03, 0.03]) { ball(FROG, 0.022, mat('frogE', {color: '#ffffff'}), [0.03, 0.1, z], 8); ball(FROG, 0.011, mat('ink', {color: '#2a2320'}), [0.045, 0.1, z], 6); } }
const BULB = decal(bulbTex, 0.45, 0.45);
const PATENT_C = panel(scene, patentTex, 0.48, 0.6, [0, HIDE, 0]);
const SEAL = decal(tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#c9a24a'; g.beginPath(); for (let k = 0; k < 24; k++) { const a = k * PI / 12, r = k % 2 ? 100 : 124; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.fill(); g.fillStyle = '#b8323a'; g.beginPath(); g.arc(128, 128, 80, 0, 7); g.fill(); g.font = FONT(46); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText('1942', 128, 145); }), 0.22, 0.22);
const HAND_ROLL = grp(scene, [0, HIDE, 0]); cyl(HAND_ROLL, 0.05, 0.05, 0.4, mat('rollP', {color: '#efe4c8'}), [0, 0, 0], [0, 0, PI / 2], 14); for (const x of [-0.21, 0.21]) cyl(HAND_ROLL, 0.06, 0.06, 0.02, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [x, 0, 0], [0, 0, PI / 2], 14);
const NOTES = []; for (let i = 0; i < 8; i++) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), tmat(noteTex)); n.position.y = HIDE; n.layers.set(2); scene.add(n); NOTES.push(n); }
MOVERS.push(() => { hideAt(BULB, PATENT_C, SEAL, HAND_ROLL, ...NOTES); FROG.position.set(...V(C, [-0.2, 0.78, -1.6])); FROG.rotation.set(0, 0, 0); });
const notes = (t, o, spread = 0.8, rise = 1.0, n = 8) => NOTES.forEach((m, i) => { if (i >= n) return; const q = (t * 0.6 + i / n) % 1; m.position.set(o[0] + Math.sin(i * 2.3 + t) * spread * 0.5, o[1] + q * rise, o[2] + Math.cos(i * 1.7) * 0.2); m.material.opacity = Math.sin(q * PI); m.rotation.z = 0.3 * Math.sin(t * 3 + i); m.quaternion.copy(camera.quaternion); });

// ---------- D: the sea ----------
const D = [900, 0, 0];
const SEA = plane(D, 80, 80, M_SEA, 0); P.tickers.push(t => { seaTex.offset.set(t * 0.02, t * 0.012); });
for (let i = 0; i < 8; i++) P.cloud(scene, V(D, [-20 + i * 6, 8 + (i % 3), -25 - (i % 2) * 6]), 1.6);
const GULLS = []; for (let i = 0; i < 3; i++) GULLS.push(P.gull(scene, V(D, [i * 2, 4, -4]), 0.45, i));
const SHIP_D = P.ship(scene, V(D, [-4.5, 0, -2.0]), 1.0, '#8d969c');
const ROLLBOX_S = rollBox(SHIP_D, [-1.6, 0.65, 0.35], 1.0, 0);
const ENEMY = P.ship(scene, V(D, [5.5, 0, -6.0]), 1.0, '#6a6e66'); ENEMY.rotation.y = PI;
const DISH = grp(ENEMY, [-0.3, 2.3, 0]); cyl(DISH, 0.04, 0.04, 0.9, mat('ant', {color: '#2a2a2e'}), [0, 0, 0], [0, 0, 0], 6);
const DISH_H = grp(DISH, [0, 0.55, 0]); cyl(DISH_H, 0.6, 0.1, 0.25, mat('dish', {color: '#c8ccd0', metalness: 0.3, roughness: 0.4}), [0, 0, 0], [PI / 2, 0, 0], 20); ball(DISH_H, 0.06, glow('#ff5a4a', 1.2), [0, 0, 0.3], 8);
const TORP_D = torpedo(scene, V(D, [0, HIDE, 0]), 1.0);
const TARGET = grp(scene, V(D, [8.9, 0, -1.0])); rb(TARGET, 1.6, 0.4, 1.0, mat('barge', {color: '#8a5a32'}), [0, 0.15, 0], 0.05);
const TGT_BOARD = panel(TARGET, tex(256, 256, (g, w, h) => { for (let r = 5; r > 0; r--) { g.fillStyle = r % 2 ? '#cf3b2c' : '#ffffff'; g.beginPath(); g.arc(128, 128, r * 24, 0, 7); g.fill(); } }), 1.0, 1.0, [0, 0.9, 0.0], [0, -PI / 2, 0]);
rb(TARGET, 0.05, 0.6, 0.05, mat('ant', {}), [0.02, 0.6, 0], 0.01);
const RINGS = []; for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 40), new THREE.MeshBasicMaterial({color: '#7fe0ff', transparent: true, toneMapped: false})); r.position.y = HIDE; r.layers.set(2); scene.add(r); RINGS.push(r); }
const ZAPS = []; for (let i = 0; i < 4; i++) { const z = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), tmat(zapTex)); z.position.y = HIDE; z.layers.set(2); scene.add(z); ZAPS.push(z); }
const QS = []; for (let i = 0; i < 4; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), tmat(qTex)); q.position.y = HIDE; q.layers.set(2); scene.add(q); QS.push(q); }
const SPLASH = []; for (let i = 0; i < 14; i++) SPLASH.push(ball(scene, 0.09, mat('foam', {color: '#ffffff'}), [0, HIDE, 0], 8));
MOVERS.push(() => { hideAt(TORP_D, ...RINGS, ...ZAPS, ...QS, ...SPLASH); TORP_D.rotation.set(0, 0, 0); TORP_D.userData.shades.visible = false; TORP_D.userData.mini.visible = false; DISH_H.rotation.set(0, 0, 0); });
// radio rings travelling from a to b (u: 0..1 phase), colour per ring
const rings = (t, a, b, colour, n = 5, speed = 1.2) => RINGS.forEach((r, i) => { if (i >= n) { r.position.y = HIDE; return; } const q = (t * speed + i / n) % 1; r.position.set(...mix(a, b, q)); r.lookAt(...b); r.material.color.set(Array.isArray(colour) ? colour[i % colour.length] : colour); r.material.opacity = Math.sin(q * PI) * 0.9; r.scale.setScalar(0.6 + q * 0.6); });
const splash = (t, t0, o) => SPLASH.forEach((s, i) => { const dt = t - t0; if (dt < 0 || dt > 0.9) { s.position.y = HIDE; return; } const a = i * 2.4, v = 1.5 + (i % 4) * 0.4; s.position.set(o[0] + Math.cos(a) * dt * 0.9, o[1] + v * dt - 4.9 * dt * dt, o[2] + Math.sin(a) * dt * 0.9); if (s.position.y < o[1] - 0.05) s.position.y = HIDE; });

// ---------- E: the blueprint space (how it works) ----------
const E = [1200, 0, 0];
plane(E, 40, 40, M_GRID, 0);
const EO = V(E, [0, 1.2, 0]);
const BOX_SHIP = grp(scene, V(E, [0, 3.35, 0])); P.ship(BOX_SHIP, [0, 0, 0], 0.22, '#8d969c');
const BOX_TORP = torpedo(scene, V(E, [0, 2.45, 0]), 0.85);
const STRIP_S = freqStrip(scene, V(E, [0, 4.05, 0]), 12, 2.2, '#ffe14a'), STRIP_T = freqStrip(scene, V(E, [0, 2.95, 0]), 12, 2.2, '#ff8a4a');
const XS = decal(noTex, 0.6, 0.6);
const MBOX = []; for (const x of [-1.6, 1.6]) { const g = grp(scene, V(E, [x, HIDE, 0])); rb(g, 0.7, 0.45, 0.45, mat('mbox', {color: '#c9a24a'}), [0, 0.22, 0], 0.05); const roll = panel(g, rollTex, 0.5, 0.25, [0, 0.25, 0.228]); roll.material.map = rollTex.clone(); roll.material.map.needsUpdate = true; roll.material.map.repeat.set(1, 0.25); cyl(g, 0.02, 0.02, 0.4, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0.4, 0.3, 0], [0, 0, PI / 2], 8); g.userData.roll = roll.material.map; MBOX.push(g); }
// an 88-key keyboard with a frequency band above it
const KB = grp(scene, V(E, [0, HIDE, 0]));
{ const kw = mat('keyW', {color: '#f6f2ea'}), kb = mat('pianoB', {color: '#1d1a20'}); rb(KB, 4.6, 0.1, 0.6, kb, [0, 0, 0], 0.02);
  for (let i = 0; i < 52; i++) rb(KB, 4.4 / 52 * 0.9, 0.06, 0.5, kw, [-2.2 + (i + 0.5) * 4.4 / 52, 0.07, 0.02], 0.005);
  for (let i = 0; i < 51; i++) if ([0, 2, 3, 5, 6].includes((i + 5) % 7)) rb(KB, 4.4 / 52 * 0.55, 0.06, 0.3, kb, [-2.2 + (i + 1) * 4.4 / 52, 0.12, -0.08], 0.005); }
const KB_STRIP = freqStrip(scene, V(E, [0, HIDE, 0]), 22, 4.4, '#ffe14a'), KB_STRIP2 = freqStrip(scene, V(E, [0, HIDE, 0]), 22, 4.4, '#ff8a4a');
const KEYLIT = rb(scene, 4.4 / 52 * 0.9, 0.02, 0.5, glow('#ffe14a', 1.3), [0, HIDE, 0], 0.005);
// Bluetooth: a phone and earbuds, a 79-channel strip
const PHONE = grp(scene, V(E, [-1.3, HIDE, 0])); rb(PHONE, 0.75, 1.45, 0.08, mat('phoneB', {color: '#1d1a20'}), [0, 0.73, 0], 0.1);
panel(PHONE, tex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#4a8ad8'); gr.addColorStop(1, '#9a5ad8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = FONT(44); g.textAlign = 'center'; g.fillText('♪ NOW', w / 2, 220); g.fillText('PLAYING', w / 2, 280); g.fillRect(40, 360, 176, 10); }), 0.66, 1.3, [0, 0.73, 0.045], [0, 0, 0], true);
const BUDS = grp(scene, V(E, [1.3, HIDE, 0])); for (const x of [-0.25, 0.25]) { ball(BUDS, 0.16, mat('bud', {color: '#f6f6f8'}), [x, 0.5, 0], 16); cyl(BUDS, 0.05, 0.05, 0.35, mat('bud', {}), [x, 0.25, 0], [0, 0, 0], 10); }
const BT_STRIP = freqStrip(scene, V(E, [0, HIDE, 0]), 40, 4.0, '#7fe0ff');
MOVERS.push(() => { hideAt(XS, KB, KB_STRIP, KB_STRIP2, KEYLIT, PHONE, BUDS, BT_STRIP, ...MBOX); BOX_SHIP.position.y = 3.35; BOX_TORP.position.y = 2.45; STRIP_S.position.y = 4.05; STRIP_T.position.y = 2.95; });

// ---------- F: the award stage, 1997 ----------
const F = [1500, 0, 0];
plane(F, 14, 12, M_DWOOD, 0); wall(F, 14, 6, M_CURT, [0, 3, -3.5]);
rb(scene, 6, 0.4, 2.6, mat('stageB', {color: '#3a2430'}), V(F, [0, 0.2, -1.8]), 0.03);
const POD = grp(scene, V(F, [0.8, 0.4, -1.4])); rb(POD, 0.7, 1.1, 0.5, mat('pod', {color: '#6a3e22'}), [0, 0.55, 0], 0.04);
panel(POD, sign([['PIONEER', '#ffe14a', 70], ['AWARD', '#ffffff', 70], ['1997', '#ffe14a', 70]], {w: 256, h: 256, bg: '#6a3e22', size: 70, border: false}), 0.5, 0.5, [0, 0.6, 0.255]);
const TROPHY = grp(scene, V(F, [0.8, 1.5, -1.45])); { const gd = mat('gold', {color: '#e3c34a', metalness: 0.6, roughness: 0.25}); rb(TROPHY, 0.24, 0.08, 0.18, mat('pod', {}), [0, 0.04, 0], 0.01); cyl(TROPHY, 0.03, 0.05, 0.25, gd, [0, 0.2, 0], [0, 0, 0], 10); cyl(TROPHY, 0.14, 0.06, 0.2, gd, [0, 0.42, 0], [0, 0, 0], 16); for (const x of [-0.16, 0.16]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 16, PI), gd); h.position.set(x, 0.44, 0); h.rotation.z = x > 0 ? -PI / 2 : PI / 2; TROPHY.add(h); } }
const EASEL = grp(scene, V(F, [-1.0, 0.4, -1.6])); for (const x of [-0.35, 0.35]) cyl(EASEL, 0.025, 0.025, 1.9, mat('chairW', {color: '#c9a062'}), [x, 0.9, 0], [0, 0, x > 0 ? -0.12 : 0.12], 6);
rb(EASEL, 1.0, 0.05, 0.1, mat('chairW', {}), [0, 0.7, 0.06], 0.01); rb(EASEL, 1.0, 1.25, 0.05, mat('frame', {color: '#c9a24a'}), [0, 1.35, 0.08], 0.02);
const PORTRAIT = panel(EASEL, (() => { const c = document.createElement('canvas'); c.width = 640; c.height = 800; const g = c.getContext('2d'); g.fillStyle = '#e8b0b8'; g.fillRect(0, 0, 640, 800); g.drawImage(hedy.userData.canvas, 380, 420, 640, 800, 0, 0, 640, 800); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), 0.88, 1.1, [0, 1.35, 0.11]);
const CONF = []; for (let i = 0; i < 24; i++) { const c = rb(scene, 0.05, 0.005, 0.08, mat('conf' + (i % 4), {color: ['#ffe14a', '#cf3b2c', '#7fe0ff', '#ffffff'][i % 4]}), [0, HIDE, 0], 0.002); CONF.push(c); }
const SPOT_F = ball(scene, 0.25, glow('#fff2c8', 1.4), V(F, [0, 4.5, 1.0]), 12);
MOVERS.push(() => { hideAt(...CONF); });
const confetti = (t, t0, o) => CONF.forEach((c, i) => { const dt = t - t0; if (dt < 0) { c.position.y = HIDE; return; } const y = o[1] + 2.2 - ((dt * (0.5 + (i % 5) * 0.08) + i * 0.13) % 2.2); c.position.set(o[0] + Math.sin(i * 7.1) * 1.6 + Math.sin(t * 2 + i) * 0.1, y, o[2] + Math.cos(i * 3.3) * 0.6); c.rotation.set(t * 3 + i, t * 2, i); });

function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }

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

// A-hook positions
const HEDY_A = [0.62, 0, 0.75], ADM_A = [0.9, 0, -2.55];
// 1. Hook (expectation): the admiral lifts a giant APPROVED stamp, Hedy beside the TOP SECRET crate. Drum roll.
S(0, 1.15, A, 'office', (t, k) => {
  crate(0); place(hedy, A, HEDY_A); L.act(hedy, {face: 'smirk', reach: V(A, [0.3, 0.95, 0.45])});
  place(admiral, A, ADM_A); L.act(admiral, {face: 'happy', reach: V(A, [0.9, 1.3 + 0.05 * Math.sin(t * 9), -1.58])});
  STAMP_A.position.set(...V(A, [0.9, 1.25 + 0.05 * Math.sin(t * 9), -1.58])); STAMP_A.scale.setScalar(1.6);
  view(A, [0.35, 0.25, -0.6, 6.2, 2, 20], [0.35, 0.25, -0.6, 5.7, 0, 20], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.6, 1.0, -0.8]), whipOut: 1, fade: 0});
// 2. Reality: the crate falls open, a grand piano. The stamp slams: NO.
const T_OPEN = 1.4, T_NO = 1.95;
S(1.15, 2.5, A, 'office', (t, k) => {
  crate(ease(at(t, T_OPEN, T_OPEN + 0.3)) + (t > T_OPEN + 0.3 ? 0 : 0)); PIANO_A.userData.lid.rotation.z = 0.6 + 0.1 * Math.sin(t * 6) * (t > T_OPEN + 0.3 ? 1 : 0);
  place(hedy, A, HEDY_A); L.act(hedy, {face: 'happy', wave: t > T_OPEN + 0.2 ? 70 : undefined});
  place(admiral, A, ADM_A); L.act(admiral, {face: t > T_OPEN + 0.2 ? 'shock' : 'happy', reach: V(A, [0.9, 0.9 + 0.4 * (t < T_NO ? 1 - Math.pow(at(t, T_NO - 0.3, T_NO), 2) : 0), -1.58])});
  STAMP_A.scale.setScalar(1.6); STAMP_A.position.set(...V(A, [0.9, 0.81 + 0.44 * (t < T_NO ? 1 - Math.pow(at(t, T_NO - 0.3, T_NO), 2) : 0), -1.58])); if (t > T_NO) showPrints(1);
  view(A, [0.3, 0.3, -0.6, 5.9, 0, 18], [0.3, 0.3, -0.6, 5.4, -2, 18], smooth(k));
}, {zoom: {start: 1.0, punches: [[T_OPEN + 0.2, 0.14, 0.2], [T_NO, 0.16, 0.2]]}, focusOn: () => V(A, [-0.8, 0.9, -0.6]), whipIn: 1, fade: 0});
// 3. "Nineteen forty-one. Hedy Lamarr is a Hollywood star by day." The film set: lights, camera, clapperboard.
S(2.5, 5.95, B, 'studio', (t, k) => {
  const clap = word('Hollywood'); place(hedy, B, [0, 0, -1.2]); L.act(hedy, {face: t > 4.0 ? 'happy' : 'smirk', wave: t > word('star') ? 120 + 20 * Math.sin(t * 5) : undefined, tilt: 6 * Math.sin(t * 1.5)});
  place(director, B, [-0.95, 0, 0.55]); L.act(director, {face: 'happy', wave: 60 + 30 * Math.sin(t * 7)});
  place(cameraman, B, [1.55, 0, 1.45]); L.act(cameraman, {face: 'tired', reach: V(B, [1.3, 1.35, 1.0])});
  if (t < clap + 0.6) { CLAP.position.set(...V(B, [0.5, 0.95, -0.5])); CLAP_TOP.rotation.z = t < clap ? 0.5 : 0; }
  STARS_B.forEach((s, i) => { const q = (t * 0.8 + i / 6) % 1; s.position.set(...V(B, [Math.sin(i * 2.1) * 0.8, 0.8 + i * 0.22, -1.0])); s.scale.setScalar(Math.sin(q * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
  view(B, [0, 1.05, -0.8, 6.0, -10, 4], [0, 1.05, -0.9, 5.2, -4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Hollywood'), 0.12, 0.25], [word('star'), 0.1, 0.25]]}, focusOn: () => V(B, [0, 1.0, -1.2]), whipIn: 1});
// 4. "By night, she designs a weapon." The study at 3 a.m.: still in the gown, at the drafting table.
S(5.95, 8.05, C, 'night', (t, k) => {
  CLOCK_C.rotation.z = 0; place(hedy, C, [0.0, 0, -1.25]); L.act(hedy, {face: t > 7.0 ? 'smirk' : 'tired', reach: V(C, [0.5, 1.0 + 0.04 * Math.sin(t * 9), -1.75])});
  view(C, [0.2, 1.05, -1.6, 4.6, 22, 6], [0.2, 1.05, -1.6, 4.1, 16, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('weapon', 2), 0.12, 0.25]]}, focusOn: () => V(C, [0.2, 1.0, -1.6]), whipIn: 1});
// 5. "A radio-guided torpedo has one flaw. One radio channel." Ship talks to torpedo on one channel.
const TP = (t, t0, x0, speed = 0.9) => V(D, [x0 + (t - t0) * speed, -0.05, 0.6]);
S(8.05, 11.85, D, 'sea', (t, k) => {
  const p = TP(t, 8.05, -2.4); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20;
  rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), '#7fe0ff', 5, 1.0);
  GULLS.forEach((g, i) => g.position.set(...V(D, [-2 + i * 1.3 + Math.sin(t + i) * 0.4, 3.2 + 0.2 * Math.sin(t * 2 + i), -3])));
  view(p, [0.2, -0.35, -0.6, 4.4, 18, 16], [0.4, -0.35, -0.5, 3.9, 10, 16], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('flaw'), 0.12, 0.25], [word('channel'), 0.12, 0.25]]}, focusOn: () => TORP_D.position.toArray(), whipIn: 1});
// 6. "The enemy finds it, jams it, and your torpedo goes for a swim." Jammer zaps, torpedo flips over in shades.
S(11.85, 15.45, D, 'sea', (t, k) => {
  const tj = word('jams'), ts = word('swim');
  DISH_H.rotation.y = t < word('finds') + 0.3 ? 0.8 * Math.sin(t * 3) : -0.6;
  const x = t < tj ? 0.9 + (t - 11.85) * 0.9 : 0.9 + (tj - 11.85) * 0.9 + 0.3 * Math.sin((t - tj) * 1.5);
  const p = V(D, [x, -0.05 + (t > tj + 0.4 ? 0.12 * smooth(at(t, tj + 0.4, tj + 1.0)) : 0), 0.6]);
  TORP_D.position.set(...p); TORP_D.rotation.set(t > tj + 0.3 ? PI * smooth(at(t, tj + 0.3, tj + 1.0)) : 0, t > tj ? 0.6 * Math.sin((t - tj) * 1.2) : 0, 0);
  TORP_D.userData.prop.rotation.x = t < tj ? t * 20 : t * 2; TORP_D.userData.shades.visible = t > ts - 0.6;
  if (t < tj) rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), '#7fe0ff', 5, 1.0); else RINGS.forEach(r => { r.position.y = HIDE; });
  if (t > tj - 0.15 && t < tj + 1.6) ZAPS.forEach((z, i) => { const from = V(ENEMY.position.toArray(), [-0.4, 2.85, 0]); const q = 0.35 + i * 0.18; z.position.set(...mix(from, V(p, [0, 0.4, 0]), q)); z.quaternion.copy(camera.quaternion); z.rotation.z = Math.atan2(p[1] + 0.4 - from[1], p[0] - from[0]) + Math.sin(t * 40 + i) * 0.1; z.scale.set(1, 1 + 0.4 * Math.sin(t * 50 + i), 1); });
  if (t > tj && t < tj + 1.2) QS.slice(0, 2).forEach((q, i) => { q.position.set(...V(p, [-0.3 + i * 0.6, 0.9 + 0.1 * Math.sin(t * 6 + i), 0])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(Math.min(1, (t - tj) * 5)); });
  splash(t, tj + 0.45, V(p, [0, 0.1, 0]));
  if (t < tj + 0.3) view(D, [1.8, 1.0, -1.2, 8.0, 15, 14], [1.6, 0.8, -0.6, 6.4, 20, 13], smooth(at(t, 11.85, tj + 0.3))); else view(p, [0, 0.2, 0, 3.6, 25, 22], [0, 0.2, 0, 3.0, 35, 22], smooth(at(t, tj + 0.3, 15.45)));
}, {zoom: {start: 1.0, punches: [[word('jams'), 0.16, 0.2], [word('swim'), 0.14, 0.25]]}, focusOn: () => TORP_D.position.toArray(), whipIn: 1});
// 7. "Her idea: don't stay. Jump." A light bulb, and the toy frog jumps across the table.
S(15.45, 17.5, C, 'night', (t, k) => {
  const ti = word('idea'), tj = word('Jump');
  place(hedy, C, [-0.65, 0, -1.0]); L.act(hedy, {face: t > ti ? 'happy' : 'smirk', wave: t > ti ? 150 : undefined});
  if (t > ti - 0.1) { BULB.position.set(...V(C, [-0.65, 2.0 + 0.03 * Math.sin(t * 8), -0.95])); BULB.scale.setScalar(Math.min(1, (t - ti + 0.1) * 6)); BULB.quaternion.copy(camera.quaternion); }
  const fj = at(t, tj - 0.05, tj + 0.45); FROG.position.set(...V(C, [-0.15 + 0.35 * smooth(fj), 0.78 + 0.35 * Math.sin(fj * PI), -1.6])); FROG.rotation.z = -0.5 * Math.sin(fj * PI);
  view(C, [-0.45, 1.1, -1.3, 3.8, 6, 6], [-0.45, 1.1, -1.3, 3.4, 2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('idea'), 0.12, 0.2], [word('Jump'), 0.16, 0.2]]}, focusOn: () => V(C, [-0.5, 1.2, -1.3]), whipIn: 1});
// 8. "But how do two machines jump at random, in perfect sync, without talking?" Blueprint: two strips, markers hop, out of sync.
S(17.5, 21.45, E, 'plan', (t, k) => {
  const ts = word('sync'), tw = word('without'); const step = Math.floor(t * 3);
  hop(STRIP_S, SEQ[step % SEQ.length]); hop(STRIP_T, t < ts ? SEQ[(step + 5) % SEQ.length] : SEQ[step % SEQ.length]);
  if (t < ts) { XS.position.set(...V(E, [0.9, 3.5, 0.4])); XS.scale.setScalar(0.8 + 0.05 * Math.sin(t * 8)); XS.quaternion.copy(camera.quaternion); }
  if (t > tw) QS.forEach((q, i) => { q.position.set(...V(E, [i % 2 ? 1.0 : -1.0, (i < 2 ? 3.45 : 2.55) + 0.1 * Math.sin(t * 5 + i), 0.3])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(Math.min(1, (t - tw - i * 0.08) * 5)); });
  BOX_TORP.userData.prop.rotation.x = t * 15;
  view(E, [0, 2.75, 0, 5.4, 0, 2], [0, 2.75, 0, 5.0, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('random'), 0.1, 0.2], [word('talking'), 0.14, 0.25]]}, focusOn: () => V(E, [0, 2.75, 0]), whipIn: 1});
// 9. "She files a patent in nineteen forty-two." Hedy proudly holds the patent; the gold seal lands.
S(21.45, 23.9, C, 'night', (t, k) => {
  const tp = word('patent'); place(hedy, C, [-0.25, 0, -0.9]); L.act(hedy, {face: 'happy', reach: V(C, [0.3, 1.1, -0.6])});
  PATENT_C.position.set(...V(C, [0.45, 1.05, -0.55])); PATENT_C.rotation.set(0, -0.15, 0.05);
  if (t > tp) { SEAL.position.set(...V(C, [0.57, 0.9, -0.5])); SEAL.rotation.set(0, -0.15, 0.2); SEAL.scale.setScalar(1 + 1.5 * (1 - smooth(at(t, tp, tp + 0.15)))); }
  view(C, [0.25, 1.15, -0.7, 3.4, 12, 4], [0.25, 1.15, -0.7, 3.0, 8, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('patent'), 0.14, 0.2]]}, focusOn: () => V(C, [0.3, 1.2, -0.6]), whipIn: 1});
// 10. "The Navy reads it. A piano? Inside a torpedo? Too bulky. No." The admiral, the plan, the model torpedo; NO.
S(23.9, 28.45, A, 'office', (t, k) => {
  const tp = word('piano', 2), tt = word('Inside'), tb = word('bulky'), tn = word('No');
  place(admiral, A, ADM_A); L.act(admiral, {face: t < tp ? 'tired' : t < tn ? 'shock' : 'angry', reach: t < tt ? V(A, [1.3, 1.0, -1.5]) : V(A, [0.9, 0.9, -1.58])});
  PLAN_A.position.set(...V(A, [1.42, 1.08, -1.5])); PLAN_A.rotation.set(0, -0.2, 0.08); PLAN_A.visible = t < tt;
  if (t > tt) { TORP_A.position.set(...V(A, [0.48, 0.92, -1.5])); TORP_A.rotation.set(0, 0.25, t > tb ? -0.25 * smooth(at(t, tb, tb + 0.3)) : 0); TINYP.position.set(0.05, -0.12 + 0.12 * smooth(at(t, tt + 0.4, tt + 0.7)), 0); TINYP.scale.setScalar(0.5 * (1 + 0.6 * smooth(at(t, tb, tb + 0.3)))); }
  stampAnim(t, tn); if (t > tn) showPrints(1);
  view(A, [0.85, 1.1, -1.7, 3.2, -8, 6], [0.85, 1.05, -1.7, 2.8, -4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('piano', 2), 0.14, 0.2], [word('torpedo', 3), 0.12, 0.2], [word('No'), 0.18, 0.2]]}, focusOn: () => V(A, [0.9, 1.1, -1.7]), whipIn: 1});
// 11. "Navy. Masters of no." Stamps everywhere: the patent, the mug, the sailor's sandwich.
S(28.45, 29.98, A, 'office', (t, k) => {
  const hits = [28.55, 28.85, 29.15, 29.45, 29.7]; let n = 0; hits.forEach(h => { if (t > h) n++; });
  const cur = hits.findIndex(h => t < h), h = cur < 0 ? 99 : hits[cur], spot = PRINT_SPOTS[Math.min(n, 5)];
  place(admiral, A, ADM_A); L.act(admiral, {face: 'angry', reach: V(A, [spot[0], 0.95, spot[1]])});
  const lift = cur < 0 ? 0 : 1 - Math.pow(at(t, h - 0.15, h), 2); STAMP_A.position.set(...V(A, [spot[0], 0.81 + 0.3 * lift, spot[1]])); STAMP_A.rotation.y = spot[2];
  showPrints(n + 1);
  view(A, [0.9, 1.0, -1.6, 3.4, -14, 28], [0.9, 1.0, -1.6, 3.1, -18, 28], smooth(k));
}, {zoom: {start: 1.0, punches: hits_(28.55, 29.7)}, focusOn: () => V(A, [0.9, 0.9, -1.8]), whipIn: 1});
function hits_(a, b) { return [[a, 0.06, 0.12], [b, 0.1, 0.2]]; }
// 12. "Here's the trick: they don't talk. They share a song." Two music boxes, the same song.
S(29.98, 33.24, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T); const ts = word('song');
  MBOX.forEach((b, i) => { b.position.set(...V(E, [0, (i ? 1.85 : 2.75) + 0.04 * Math.sin(t * 3 + i), 0])); b.rotation.y = i ? -0.2 : 0.2; b.userData.roll.offset.y = -t * 0.25; });
  if (t > word('share')) notes(t, V(E, [0, 1.9, 0.4]), 2.0, 1.4, 8);
  if (t < word('talk') + 0.6 && t > word('talk') - 0.1) { XS.position.set(...V(E, [0, 2.45, 0.4])); XS.quaternion.copy(camera.quaternion); XS.scale.setScalar(0.7); }
  view(E, [0, 1.95, 0, 4.2, 0, 4], [0, 1.95, 0, 3.8, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2], [word('song'), 0.14, 0.25]]}, focusOn: () => V(E, [0, 2.3, 0]), whipIn: 1});
// 13. "Her partner, composer George Antheil, punches the same pattern into two paper rolls, like a player piano."
S(33.24, 38.83, C, 'night', (t, k) => {
  const tpn = word('punches'), tr = word('rolls');
  place(george, C, [-2.0, 0, -1.6]); L.act(george, {face: 'happy', reach: V(C, [-2.25, 1.0 + 0.05 * Math.abs(Math.sin(t * 9)), -2.1]), tilt: 5 * Math.sin(t * 3)});
  place(hedy, C, [-0.9, 0, -1.2]); L.act(hedy, {face: t > tr ? 'happy' : 'smirk', reach: t > tr - 0.3 ? V(C, [-1.15, 1.15, -1.05]) : undefined});
  PLAYER.userData.roll.offset.y = -t * 0.15;
  if (t > tr - 0.3) { HAND_ROLL.position.set(...V(C, [-1.15, 1.15, -1.0])); HAND_ROLL.rotation.y = 0.2; }
  if (t > 37.6) notes(t, V(C, [-2.4, 1.4, -2.3]), 0.9, 1.0, 6);
  view(C, [-1.45, 1.05, -1.6, 4.4, 10, 6], [-1.45, 1.05, -1.7, 3.8, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('punches'), 0.12, 0.2], [word('rolls'), 0.12, 0.2]]}, focusOn: () => V(C, [-1.7, 1.1, -1.8]), whipIn: 1});
// 14. "One roll on the ship. One in the torpedo." The ship's roll box and a little window in the torpedo.
S(38.83, 40.94, D, 'sea', (t, k) => {
  const tt = word('torpedo', 4) - 0.3; const p = V(D, [-1.4 + (t - 38.83) * 0.5, 0.15, 0.6]); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20; TORP_D.userData.mini.visible = true; TORP_D.userData.mini.material.map.offset.y = -t * 0.3;
  ROLLBOX_S.userData.roll.offset.y = -t * 0.3;
  const sp = V(SHIP_D.position.toArray(), [-1.6, 1.0, 0.35]);
  if (t < tt) view(sp, [0, 0, 0, 2.4, 20, 10], [0, 0, 0, 2.1, 16, 10], smooth(at(t, 38.83, tt))); else view(p, [0.15, 0.05, 0, 1.6, 10, 8], [0.15, 0.05, 0, 1.4, 6, 8], smooth(at(t, tt, 40.94)));
}, {zoom: {start: 1.0, punches: [[word('ship'), 0.12, 0.2], [word('torpedo', 4), 0.12, 0.2]]}, focusOn: t => t < word('torpedo', 4) - 0.3 ? V(SHIP_D.position.toArray(), [-1.6, 1.0, 0.35]) : TORP_D.position.toArray(), whipIn: 1});
// 15. "Both play the same notes at the same moment. Eighty-eight keys, eighty-eight frequencies."
S(40.94, 45.48, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T);
  KB.position.set(...V(E, [0, 1.95, 0.4])); KB.rotation.x = 0.5; KB_STRIP.position.set(...V(E, [0, 2.75, 0])); KB_STRIP2.position.set(...V(E, [0, 3.15, 0]));
  const step = Math.floor(t * 3.2), idx = SEQ[step % SEQ.length] * 1.8 | 0; hop(KB_STRIP, idx); hop(KB_STRIP2, idx);
  const ki = Math.round((idx + 0.5) / 22 * 52 - 0.5); KEYLIT.position.set(...KB.localToWorld(new THREE.Vector3(-2.2 + (ki + 0.5) * 4.4 / 52, 0.12, 0.02)).toArray());
  view(E, [0, 2.3, 0.2, 5.8, 0, 6], [0, 2.3, 0.2, 5.3, 0, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('same', 3), 0.1, 0.2], [word('keys'), 0.12, 0.2], [word('frequencies'), 0.14, 0.2]]}, focusOn: () => V(E, [0, 2.6, 0.2]), whipIn: 1});
// 16. "The enemy hears chaos. The torpedo hears music." The jammer spins in panic; the torpedo glides with notes to the target. Ding.
S(45.48, 48.41, D, 'sea', (t, k) => {
  const tm = word('music'), hit = 47.9;
  place(jammer, D, [ENEMY.position.x - D[0] + 1.5, 0.65, ENEMY.position.z - D[2] + 0.3]); L.act(jammer, {face: 'shock', wave: 80 + 40 * Math.sin(t * 12), tilt: 10 * Math.sin(t * 9)});
  DISH_H.rotation.y = t * 9; DISH_H.rotation.x = 0.4 * Math.sin(t * 7);
  QS.forEach((q, i) => { q.position.set(...V(ENEMY.position.toArray(), [-0.3 + i * 0.6, 2.9 + 0.15 * Math.sin(t * 5 + i), 0.4])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(t < tm - 0.9 ? 1 : 0.001); });
  const p = V(D, [5.6 + (Math.min(t, hit) - 45.48) * 0.62, -0.05, -1.0 + 0.0]); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20;
  if (t > tm - 0.9) { rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), ['#ffe14a', '#ff8a4a', '#7fe0ff', '#a0ff7a', '#ff7ad8'], 5, 1.6); notes(t, V(p, [0, 0.2, 0]), 0.9, 1.0, 6); }
  splash(t, hit, V(TARGET.position.toArray(), [-0.8, 0.2, 0])); TARGET.rotation.z = bounce(t, hit, 0.12);
  if (t < tm - 0.6) view(ENEMY.position.toArray(), [1.0, 1.7, 0.45, 4.6, 25, 8], [1.0, 1.7, 0.45, 4.2, 20, 8], smooth(at(t, 45.48, tm - 0.6)));
  else view(p, [0.4, -0.1, 0, 3.6, -40, 12], [0.4, -0.1, 0, 3.4, -30, 12], smooth(at(t, tm - 0.6, 48.41)));
}, {zoom: {start: 1.0, punches: [[word('chaos'), 0.14, 0.2], [word('music'), 0.12, 0.25]]}, focusOn: t => t < word('music') - 0.6 ? V(ENEMY.position.toArray(), [0.7, 1.7, 0.45]) : TORP_D.position.toArray(), whipIn: 1});
// 17. "Years later, the Navy quietly uses the same idea." 1962: the admiral sneaks the patent out of REJECTED. Shh.
S(48.41, 51.54, A, 'office', (t, k) => {
  const tq = word('quietly');
  place(admiral, A, [0.25, 0, -1.25]); L.act(admiral, {face: t > tq ? 'smirk' : 'tired', reach: t > 49.0 ? V(A, [0.1, 1.15 + 0.2 * smooth(at(t, 49.0, 49.8)), -1.4]) : V(A, [0.0, 0.95, -1.9]), tilt: -8});
  PATENT_A.position.set(...V(A, [0.1, 1.2 + 0.2 * smooth(at(t, 49.0, 49.8)), -1.35])); PATENT_A.rotation.set(0, 0.2, 0);
  if (t > tq) { SHH.position.set(...V(A, [0.75, 2.1, -1.2])); SHH.quaternion.copy(camera.quaternion); SHH.scale.setScalar(Math.min(1, (t - tq) * 6)); }
  place(sailor, A, [1.1, 0, -0.85]); L.act(sailor, {face: "smirk", reach: V(A, [0.9, 1.05, -0.7])});
  view(A, [0.6, 1.15, -1.2, 4.2, 18, 6], [0.6, 1.15, -1.2, 3.7, 12, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('quietly'), 0.12, 0.25]]}, focusOn: () => V(A, [0.4, 1.2, -1.3]), whipIn: 1});
// 18. "Her award? Nineteen ninety-seven." The stage, the trophy, her portrait, confetti.
S(51.54, 53.45, F, 'stage', (t, k) => {
  confetti(t, word('Nineteen', 3) - 0.1, V(F, [0, 0.6, -1.2])); TROPHY.rotation.y = t * 1.2;
  view(F, [-0.1, 1.65, -1.4, 5.0, 6, 4], [-0.1, 1.65, -1.4, 4.5, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('award'), 0.12, 0.2], [word('Nineteen', 3), 0.12, 0.2]]}, focusOn: () => V(F, [-0.1, 1.6, -1.5]), whipIn: 1});
// 19. "Today Bluetooth hops sixteen hundred times a second." A phone, earbuds, a 79-channel strip with a blur of hops.
S(53.45, 56.27, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T);
  PHONE.position.set(...V(E, [-0.55, 1.8, 0])); PHONE.scale.setScalar(0.85); PHONE.rotation.y = 0.25; BUDS.position.set(...V(E, [0.8, 2.2, 0])); BUDS.scale.setScalar(0.8); BUDS.rotation.y = -0.3 + 0.1 * Math.sin(t * 3);
  BT_STRIP.position.set(...V(E, [0, 3.75, 0])); const fast = t > word('hops') ? 40 : 4; hop(BT_STRIP, Math.floor((Math.sin(Math.floor(t * fast) * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40));
  rings(t, V(E, [-0.6, 2.7, 0.2]), V(E, [0.75, 2.6, 0.2]), ['#7fe0ff', '#ffe14a', '#ff8a4a'], 5, t > word('hops') ? 3.0 : 1.0);
  view(E, [0, 2.55, 0, 5.0, 0, 3], [0, 2.55, 0, 4.6, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('hops'), 0.14, 0.2], [word('second'), 0.1, 0.2]]}, focusOn: () => V(E, [0, 2.6, 0]), whipIn: 1});
// 20. Loop: "Never underestimate the real secret weapon:" Hedy closes the crate on the piano, the admiral lifts APPROVED again.
S(56.27, SEC, A, 'office', (t, k) => {
  crate(1 - ease(at(t, 57.4, 58.2)));
  place(hedy, A, HEDY_A); L.act(hedy, {face: 'smirk', reach: V(A, [-1.2, 0.95, 0.35])});
  place(admiral, A, ADM_A); L.act(admiral, {face: t > 58.0 ? 'happy' : 'tired', reach: V(A, [0.9, 0.9 + 0.35 * smooth(at(t, 57.9, 58.5)), -1.58])});
  STAMP_A.scale.setScalar(1.6); STAMP_A.position.set(...V(A, [0.9, 0.81 + 0.44 * smooth(at(t, 57.9, 58.5)), -1.58]));
  view(A, [0.0, 0.7, -0.2, 3.2, 0, 14], [0.35, 0.25, -0.6, 6.2, 2, 20], ease(k));
}, {zoom: {start: 1.0, punches: [[word('secret', 2), 0.1, 0.25]]}, focusOn: () => V(A, [-0.8, 1.0, -0.6]), whipIn: 1, fade: 0});
// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.2, lines: [['NAVY', '#ffffff'], ['SAID', '#ffffff'], ['NO', '#e6b543']]};
const STAMPS = [{t: word('jams'), to: word('jams') + 0.9, text: 'JAMMED', words: ['jams']},
  {t: word('patent'), to: word('patent') + 1.0, text: 'PATENT', words: ['patent']},
  {t: word('No'), to: word('No') + 0.7, text: 'NO', words: ['No.']},
  {t: word('song'), to: word('song') + 0.9, text: 'SAME SONG', words: ['song.']},
  {t: word('frequencies'), to: word('frequencies') + 0.9, text: '88 = 88', words: ['frequencies.']},
  {t: word('second'), to: word('second') + 0.6, text: '1,600 / S', words: ['second.']}];
const LABELS = [
  {from: word('Nineteen'), to: word('day') + 0.4, text: '1941', sub: 'HOLLYWOOD', at: () => V(B, [0, 1.9, -1.2])},
  {from: word('night'), to: 7.9, text: '3 A.M.', sub: 'SAME DRESS', at: () => V(C, [0.0, 1.6, -1.25])},
  {from: word('channel') - 0.3, to: 11.8, text: 'ONE', sub: 'CHANNEL', at: () => V(TORP_D.position.toArray(), [0, 0.5, 0])},
  {from: word('files') + 0.3, to: 23.8, text: '1942', sub: 'US 2,292,387', at: () => V(C, [0.38, 1.6, -0.55])},
  {from: word('George'), to: word('rolls'), text: 'GEORGE ANTHEIL', sub: 'COMPOSER', at: () => V(C, [-2.0, 1.7, -1.6])},
  {from: word('ship'), to: word('One', 4) - 0.05, text: 'ROLL 1', sub: 'SHIP', at: () => V(SHIP_D.position.toArray(), [-1.6, 1.1, 0.35])},
  {from: word('One', 4), to: 40.9, text: 'ROLL 2', sub: 'TORPEDO', at: () => V(TORP_D.position.toArray(), [0.15, 0.1, 0.1])},
  {from: word('Years'), to: 51.4, text: '1962', sub: 'CUBA BLOCKADE', at: () => V(A, [0.1, 1.5, -1.35])},
  {from: word('Nineteen', 3), to: 53.4, text: '1997', sub: 'PIONEER AWARD', at: () => V(F, [-1.0, 2.2, -1.5])},
  {from: word('Bluetooth'), to: word('second') - 0.05, text: '79', sub: 'CHANNELS', at: () => V(E, [0, 3.9, 0])},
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
function overlay(t, g) {
  const L1 = [['HER SECRET', '#ffffff'], ['WEAPON?', '#ffffff'], ['A PIANO', '#e6b543']]; let size = Math.round(W * 0.15);
  g.save(); g.font = FONT(size); const mw = Math.max(...L1.map(([s]) => g.measureText(s).width)); if (mw > W * 0.88) { size = Math.floor(size * W * 0.88 / mw); g.font = FONT(size); } g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  L1.forEach(([s, c], i) => { const y = H * 0.56 + i * size * 1.02; g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, y); g.fillStyle = c; g.fillText(s, W / 2, y); });
  g.restore();
}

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
window.QA_IGNORE = [...SPLASH, ...CONF];   // splash foam and confetti are particle effects: they fly through things on purpose
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
