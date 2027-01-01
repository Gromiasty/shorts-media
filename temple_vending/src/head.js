// How It Works #38: This Temple Had a Vending Machine (Hero of Alexandria), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = globalThis.DRAFT_SIZE ?? true;
const L = makeLook(Object.assign({bg: '#f1e2c8', fog: '#eddcc0', fogDensity: 0.012, exposure: 1.02, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 38},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 57.0;
const PI = Math.PI;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -12, right: 12, top: 12, bottom: -12, near: 0.5, far: 60}); sun.shadow.bias = -0.0008;
const ENV = {
  day:   {bg: '#f6dca0', fog: '#f4dfae', sky: '#fff3d4', gnd: '#a89060', hi: 1.05, sun: '#fff0c0', si: 1.5, fd: 0.010},
  hot:   {bg: '#fbd27a', fog: '#f8d58c', sky: '#ffeab8', gnd: '#b08850', hi: 1.0, sun: '#ffd890', si: 1.7, fd: 0.012},
  cool:  {bg: '#bfe3f0', fog: '#cfe8ef', sky: '#e8f6ff', gnd: '#7a8a98', hi: 1.1, sun: '#e6f4ff', si: 1.1, fd: 0.010},
  forge: {bg: '#5a3a2a', fog: '#6a4632', sky: '#ffe6c4', gnd: '#8a5a3a', hi: 1.15, sun: '#ffd49a', si: 1.5, fd: 0.012},
  sea:   {bg: '#a8dcee', fog: '#bce4ee', sky: '#f0fbff', gnd: '#5a90a0', hi: 1.1, sun: '#fff4d8', si: 1.4, fd: 0.010},
  field: {bg: '#a9dcf0', fog: '#cfe9e4', sky: '#f4fbff', gnd: '#7a9058', hi: 1.05, sun: '#fff2cc', si: 1.5, fd: 0.011},
  fields: {bg: '#a9dcf0', fog: '#cfe9e4', sky: '#f4fbff', gnd: '#7a9058', hi: 1.05, sun: '#fff2cc', si: 1.5, fd: 0.004},
  cave:  {bg: '#a9dcf0', fog: '#cfe9e4', sky: '#ffe9c8', gnd: '#8a6a4a', hi: 1.15, sun: '#ffd89a', si: 1.3, fd: 0.008},
  smoke: {bg: '#e8b88a', fog: '#e6c09a', sky: '#ffe8cc', gnd: '#8a6a4a', hi: 1.0, sun: '#ffc890', si: 1.5, fd: 0.012},
  night: {bg: '#141c34', fog: '#18223c', sky: '#a8b8f0', gnd: '#3a3a58', hi: 0.95, sun: '#b4c4ff', si: 1.6, fd: 0.014},
  room:  {bg: '#e9d3b0', fog: '#e6d0ac', sky: '#fff0d8', gnd: '#8a6a4a', hi: 1.05, sun: '#ffe2b0', si: 1.2, fd: 0.010},
  dusk2: {bg: '#f6b890', fog: '#f4c8a8', sky: '#ffe4d0', gnd: '#8a6a7a', hi: 1.0, sun: '#ffb888', si: 1.5, fd: 0.010},
  dawn:  {bg: '#f4c4b0', fog: '#f4d4c4', sky: '#ffe8dc', gnd: '#8a7a6a', hi: 1.0, sun: '#ffc8a0', si: 1.4, fd: 0.012},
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
const wispTex = puffTex;
