// How It Works #20: The Unsinkable Warship Made of Ice (Project Habakkuk), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;

const L = makeLook({bg: '#cfe3ee', fog: '#d8e6ee', fogDensity: 0.011, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 20});
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, og, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 56.8;

// ---------- light: one sun that follows the set being filmed ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#7c8a6a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40}); sun.shadow.bias = -0.0008;
const ENV = {
  day:    {bg: '#cfe3ee', fog: '#d8e6ee', sky: '#fff6e4', gnd: '#7c8a6a', hi: 1.0, sun: '#ffe9c4', si: 1.3},
  room:   {bg: '#e9dcc4', fog: '#eadbc0', sky: '#fff3df', gnd: '#8a7a64', hi: 1.05, sun: '#ffe7c2', si: 1.0},
  sea:    {bg: '#bfdcec', fog: '#cfe4ef', sky: '#f4f8ff', gnd: '#6a8aa0', hi: 1.05, sun: '#fff0d6', si: 1.4},
  snow:   {bg: '#dfe8f0', fog: '#e6edf3', sky: '#f4f8ff', gnd: '#b8c4cc', hi: 1.1, sun: '#fff4e0', si: 1.0},
  summer: {bg: '#a9d6f0', fog: '#c4e2f2', sky: '#fff6df', gnd: '#7c9a6a', hi: 1.0, sun: '#ffe2b0', si: 1.6},
  dusk:   {bg: '#f2c48e', fog: '#f0cfa4', sky: '#ffe2c0', gnd: '#7a6a7a', hi: 0.95, sun: '#ffb070', si: 1.4},
};
function env(name, o) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + 5, o[1] + 9, o[2] + 7); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const ground = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-Math.PI / 2, 0, 0], false);
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];

// ---------- people ----------
const KHAKI = {top: '#8b7d4e', topShade: '#6e623b', apron: null, buttons: true, hat: false, holding: 'none', belt: '#6a4a2a', pockets: true};
const gen1 = L.person({...KHAKI, seed: 11, hair: '#8a8a8a', face: 'smirk', cap: {type: 'officer', color: '#8b7d4e', band: '#c23b2f'}, mustache: '#6b6b6b', medals: 6, tie: '#5a4f2e'}, [0, 0, 0]);
const gen2 = L.person({...KHAKI, seed: 12, hair: '#3a2a20', face: 'smirk', cap: {type: 'officer', color: '#7d7046', band: '#c23b2f'}, medals: 4, tie: '#5a4f2e', top: '#7d7046'}, [0, 0, 0], 1.68);
const gen3 = L.person({seed: 13, hair: '#d0d0d0', top: '#25304f', topShade: '#1a2240', apron: null, buttons: true, hat: false, holding: 'none', face: 'tired', cap: {type: 'navy', color: '#25304f', top: '#25304f', band: '#1a1a1a'}, mustache: '#a8a8a8', medals: 5}, [0, 0, 0], 1.78);
const eng = L.person({seed: 14, hair: '#c8642a', top: '#f4f1ea', topShade: '#cfc8d4', apron: null, buttons: false, tie: '#3b6fb6', hat: false, face: 'happy', holding: 'none', glasses: true, labcoat: '#ffffff'}, [0, 0, 0], 1.72);
const typist = L.person({seed: 15, hair: '#6a3a2a', top: '#c95b6a', topShade: '#a8434f', apron: null, buttons: true, hat: false, face: 'tired', holding: 'none', collar: '#ffffff'}, [0, 0, 0], 1.62);
const gent = L.person({seed: 16, hair: '#d8d0c0', top: '#8a2f3a', topShade: '#6a1f2a', apron: null, buttons: false, hat: false, face: 'shock', holding: 'none', cap: {type: 'bowler', color: '#2a2a2e'}, collar: '#b8505a', belt: '#b8505a'}, [0, 0, 0], 1.66);
const cmdr = L.person({seed: 17, hair: '#2b211c', top: '#25304f', topShade: '#1a2240', apron: null, buttons: true, hat: false, face: 'smirk', holding: 'rifle', cap: {type: 'navy', color: '#25304f', top: '#f4f3f6', band: '#1a1a1a'}, medals: 3}, [0, 0, 0]);
const worker = L.person({seed: 18, hair: '#3a2a20', top: '#e8d9b0', topShade: '#c9b88a', apron: null, buttons: false, hat: false, face: 'tired', holding: 'none', cap: {type: 'helmet', color: '#c9a24a'}}, [0, 0, 0], 1.7);
const waiter = L.person({seed: 19, hair: '#2b211c', top: '#ffffff', topShade: '#d8d2dc', apron: '#2a2a2e', apronShade: '#1a1a1e', flour: false, buttons: false, hat: false, face: 'shock', holding: 'none', tie: '#1a1a1a'}, [0, 0, 0]);
const sailor = L.person({seed: 21, hair: '#3a2a20', top: '#f4f3f6', topShade: '#cfd2dc', apron: null, buttons: false, hat: false, face: 'happy', holding: 'none', collar: '#25304f', cap: {type: 'sailor', band: '#1a1a1a'}}, [0, 0, 0], 1.7, 0.3);
const ALL = [gen1, gen2, gen3, eng, typist, gent, cmdr, worker, waiter, sailor];
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); if (window.SACKP) SACKP.position.y = -9; if (window.HELD) HELD.position.y = -9; };

// ======================= SET A: café terrace (hook) =======================
const A = [0, 0, 0];
{
  const cob = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#b8aa94'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 48) for (let x = (y / 48 % 2) * 30; x < w; x += 60) { g.fillStyle = ['#c4b6a0', '#ac9e88', '#bcae98'][(x + y) % 3]; g.beginPath(); g.ellipse(x, y, 27, 21, 0, 0, 7); g.fill(); } }, [6, 6]);
  ground(A, 30, 30, paint({map: cob}));
  const facade = tex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#d9a77a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#c99567', 60, 60, 0.3);
    for (let y = 40; y < h; y += 34) line(g, 0, y, w, y, 2, 'rgba(120,70,40,0.35)');
    for (const x of [120, 420, 720]) for (const y of [120, 430]) { g.fillStyle = '#7fa8c4'; g.fillRect(x, y, 180, 230); g.fillStyle = '#f2ede2'; g.fillRect(x + 85, y, 10, 230); g.fillRect(x, y + 110, 180, 10); line(g, x, y, x + 180, y, 6); line(g, x, y + 230, x + 180, y + 230, 8); line(g, x, y, x, y + 230, 6); line(g, x + 180, y, x + 180, y + 230, 6); }
  }, [2, 1]);
  const f2 = paint({map: facade});
  rb(scene, 14, 7, 0.4, f2, V(A, [0, 3.5, -4.2]), 0.05);
  rb(scene, 0.4, 7, 10, f2, V(A, [-6.5, 3.5, 0]), 0.05);
  const shopSign = sign([['LEMONADE', '#ffffff', 120], ['2d A GLASS', '#ffd84a', 70]], {w: 1024, h: 340, bg: '#2f6b5a'});
  panel(scene, shopSign, 3.2, 1.06, V(A, [0.4, 2.9, -3.98]));
  const awn = tex(512, 128, (g, w, h) => { for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64) % 2 ? '#ffffff' : '#c23b2f'; g.fillRect(x, 0, 64, h); } line(g, 0, h - 4, w, h - 4, 6); }, [3, 1]);
  mesh(scene, new THREE.PlaneGeometry(5, 1.2), paint({map: awn, side: THREE.DoubleSide}), V(A, [0.4, 2.2, -3.4]), [-0.9, 0, 0]);
  // bunting across the street
  const bunt = grp(scene, V(A, [0, 3.3, -2]));
  for (let i = 0; i < 16; i++) { const x = -5 + i * 0.66, y = -0.25 * Math.sin(i / 15 * Math.PI); const f = mesh(bunt, new THREE.ConeGeometry(0.14, 0.32, 3), mat('bunt' + i % 3, {color: ['#c23b2f', '#ffffff', '#21357a'][i % 3]}), [x, y, 0], [Math.PI, 0, 0], false); P.tickers.push(t => { f.rotation.z = Math.sin(t * 4 + i) * 0.12; }); }
  // street furniture
  P.table(scene, V(A, [0, 0, 0]), 0.95, 0.95, 0.75, '#e8e2d2');
  const cloth = tex(512, 512, (g, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#ffffff' : '#c95b4a'; g.fillRect(x * 64, y * 64, 64, 64); } });
  rb(scene, 1.0, 0.012, 1.0, paint({map: cloth}), V(A, [0, 0.785, 0]), 0.004);
  P.chair(scene, V(A, [-0.75, 0, 0.1]), 1.4); P.chair(scene, V(A, [0.75, 0, -0.1]), -1.6);
  P.table(scene, V(A, [-2.6, 0, -1.6]), 0.9, 0.9, 0.75, '#e8e2d2'); P.chair(scene, V(A, [-3.3, 0, -1.5]), 1.3); P.teacup(scene, V(A, [-2.5, 0.78, -1.5]));
  P.table(scene, V(A, [2.4, 0, -1.8]), 0.9, 0.9, 0.75, '#e8e2d2'); P.chair(scene, V(A, [3.1, 0, -1.8]), -1.4); P.teacup(scene, V(A, [2.3, 0.78, -1.7]));
  P.plant(scene, V(A, [-1.4, 0, -3.6]), 1.6); P.plant(scene, V(A, [2.3, 0, -3.6]), 1.6);
  cyl(scene, 0.05, 0.07, 3.6, mat('iron', {color: '#2f3a36'}), V(A, [3.6, 1.8, -0.6]), [0, 0, 0], 8); ball(scene, 0.22, glow('#fff1c4', 1.0), V(A, [3.6, 3.7, -0.6]), 12);
  P.crate(scene, V(A, [-4.5, 0, -2.8]), 1, 0.3, 'LEMONS'); P.crate(scene, V(A, [-4.2, 0.45, -2.9]), 0.9, -0.2, 'LEMONS'); P.barrel(scene, V(A, [-5.2, 0, -2.2]), 1);
  P.flagpole(scene, V(A, [5, 0, -3.5]), 4);
  // pigeons
  for (let i = 0; i < 5; i++) { const g = grp(scene, V(A, [-1.8 + i * 0.9 + rnd() * 0.3, 0, 1.0 - rnd() * 2.5])); ball(g, 0.09, mat('pigeon', {color: '#8a8f9a'}), [0, 0.09, 0], 10).scale.set(1.4, 1, 1); ball(g, 0.05, mat('pigeonH', {color: '#6a7080'}), [0.1, 0.16, 0], 8);
    P.tickers.push(t => { g.rotation.z = Math.max(0, Math.sin(t * 5 + i * 2)) * 0.5; }); }
  // the glass of lemonade
  const glass = new THREE.MeshStandardMaterial({color: '#e8f6ff', transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false});
  mesh(scene, new THREE.CylinderGeometry(0.085, 0.07, 0.26, 28, 1, true), glass, V(A, [0, 0.92, 0]), [0, 0, 0], false);
  cyl(scene, 0.07, 0.07, 0.012, glass, V(A, [0, 0.796, 0]), [0, 0, 0], 28);
  const lem = paint({color: '#f6e27a', emissive: '#f2c94a', emissiveIntensity: 0.25, transparent: true, opacity: 0.88});
  cyl(scene, 0.081, 0.07, 0.19, lem, V(A, [0, 0.895, 0]), [0, 0, 0], 28);
  cyl(scene, 0.006, 0.006, 0.36, mat('straw', {color: '#e8544a'}), V(A, [0.0, 1.02, 0.062]), [0.3, 0, 0], 8);
  cyl(scene, 0.05, 0.05, 0.01, mat('lemon', {color: '#f8e04a'}), V(A, [0.095, 1.04, -0.03]), [0, 0, Math.PI / 2 - 0.3], 16);
  window.CUBES = [0, 1].map(i => rb(scene, 0.03, 0.03, 0.03, paint({color: '#eaf8ff', roughness: 0.1, emissive: '#bfe6f5', emissiveIntensity: 0.25}), V(A, [0.035 - i * 0.07, 0.99, i ? 0.045 : -0.05]), 0.006));
  // the tiny ice carrier and its splash
  window.MINI = P.carrier(scene, V(A, [0, 1.6, 0]), 0.0035, {planes: 5});
  window.DROPS = Array.from({length: 18}, (_, i) => { const m = ball(scene, 0.008 + rnd() * 0.006, lem, V(A, [0, -5, 0]), 8); m.userData.v = [Math.cos(i / 18 * 6.28) * (0.25 + rnd() * 0.2), 0.7 + rnd() * 0.5, Math.sin(i / 18 * 6.28) * (0.25 + rnd() * 0.2)]; return m; });
}

// ======================= SET B: the war room =======================
const B = [300, 0, 0];
const mapTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#8fbfdb'; g.fillRect(0, 0, w, h); brush(g, w, h, '#a5cde4', 80, 60, 0.4);
  for (let y = 60; y < h; y += 60) for (let x = 30; x < w; x += 90) line(g, x, y, x + 28, y - 6, 3, 'rgba(255,255,255,0.45)');
  const land = (pts, c = '#d9cf9a') => { g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.strokeStyle = '#5a4a32'; g.stroke(); };
  land([[0, 120], [180, 90], [260, 200], [230, 330], [300, 420], [210, 560], [160, 720], [80, 820], [0, 880]]);       // North America
  land([[230, 0], [420, 0], [400, 120], [330, 170], [260, 110]], '#f2f2f2');                                         // Greenland
  land([[470, 170], [540, 150], [560, 200], [490, 215]], '#e6e0c0');                                                 // Iceland
  land([[760, 250], [820, 230], [835, 330], [800, 390], [770, 350]], '#d9cf9a');                                     // Britain
  land([[700, 300], [730, 280], [745, 340], [705, 345]], '#cfe0a0');                                                 // Ireland
  land([[860, 180], [1024, 120], [1024, 900], [880, 820], [820, 640], [870, 470], [850, 380]], '#d9cf9a');           // Europe / Africa
  g.setLineDash([18, 14]); g.lineWidth = 7; g.strokeStyle = '#2f4a7a';
  for (const [x, y, r] of [[210, 440, 260], [780, 320, 280], [520, 190, 220]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
  g.setLineDash([]);
  g.save(); g.beginPath(); g.ellipse(520, 560, 120, 150, 0, 0, 7); g.clip(); g.strokeStyle = 'rgba(200,40,40,0.75)'; g.lineWidth = 10; for (let i = -400; i < 400; i += 34) { g.beginPath(); g.moveTo(400 + i, 400); g.lineTo(640 + i, 720); g.stroke(); } g.restore();
  g.font = FONT(64); g.textAlign = 'center'; g.fillStyle = '#b8202a'; g.fillText('AIR GAP', 520, 575);
  g.font = PIX(40); g.fillStyle = '#2a3a5a'; g.fillText('ATLANTIC', 520, 860); g.fillText('OCEAN', 520, 905);
  line(g, 4, 4, w - 4, 4, 10); line(g, w - 4, 4, w - 4, h - 4, 10); line(g, w - 4, h - 4, 4, h - 4, 10); line(g, 4, h - 4, 4, 4, 10);
});
const mapM = paint({map: mapTex});
{
  const wall = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(160,130,90,0.12)'; g.fillRect(x, 0, 24, h); } g.fillStyle = '#6a4a32'; g.fillRect(0, h * 0.7, w, h * 0.3); line(g, 0, h * 0.7, w, h * 0.7, 8); }, [3, 1]);
  const wm = paint({map: wall});
  const floor = tex(1024, 1024, (g, w, h) => { for (let y = 0; y < h; y += 64) for (let x = (y / 64 % 2) * 128; x < w + 256; x += 256) { g.fillStyle = ['#8a5a3a', '#7a4e32', '#94643f'][(x / 256 + y / 64) % 3 | 0]; g.fillRect(x - 256, y, 256, 64); line(g, x - 256, y, x - 256, y + 64, 3, 'rgba(50,30,20,0.6)'); line(g, 0, y, w, y, 3, 'rgba(50,30,20,0.6)'); } }, [4, 4]);
  ground(B, 16, 16, paint({map: floor}));
  rb(scene, 10, 3.4, 0.2, wm, V(B, [0, 1.7, -3.6]), 0.02); rb(scene, 0.2, 3.4, 14, wm, V(B, [-4.2, 1.7, 3]), 0.02); rb(scene, 0.2, 3.4, 14, wm, V(B, [4.2, 1.7, 3]), 0.02);
  panel(scene, mapTex, 2.6, 2.0, V(B, [-0.6, 2.05, -3.48]));
  rb(scene, 2.75, 0.08, 0.08, mat('frameD', {color: '#5a3a24'}), V(B, [-0.6, 3.08, -3.46]), 0.01); rb(scene, 2.75, 0.08, 0.08, mat('frameD', {}), V(B, [-0.6, 1.02, -3.46]), 0.01);
  panel(scene, sign([['TOP SECRET', '#c23b2f', 90]], {w: 512, h: 160, bg: '#f4efe0'}), 0.9, 0.28, V(B, [1.7, 2.6, -3.48]));
  panel(scene, sign([['KEEP', '#ffffff', 80], ['CALM', '#ffffff', 80], ['AND', '#ffffff', 50], ['CARRY ON', '#ffffff', 60]], {w: 384, h: 512, bg: '#c23b2f'}), 0.6, 0.8, V(B, [2.8, 2.0, -3.48]));
  P.clock(scene, V(B, [1.6, 2.95, -3.45]));
  P.cabinet(scene, V(B, [3.6, 0, -3.1])); P.cabinet(scene, V(B, [3.0, 0, -3.1])); P.cabinet(scene, V(B, [-3.7, 0, -3.1]));
  P.flagpole(scene, V(B, [-3.0, 0, -3.0]), 2.6);
  P.window_(scene, V(B, [4.08, 1.9, -1.0]), 1.2, 1.5, [0, -Math.PI / 2, 0]);
  // the map table
  P.table(scene, V(B, [0, 0, 0]), 2.4, 1.6, 0.85, '#6a4a32');
  rb(scene, 2.3, 0.01, 1.5, mapM, V(B, [0, 0.885, 0]), 0.004);
  for (const [x, z] of [[-0.6, 0.3], [-0.3, -0.2], [0.5, 0.4], [0.7, -0.3], [0.1, 0.55]]) { const s = grp(scene, V(B, [x, 0.89, z])); rb(s, 0.09, 0.025, 0.03, mat('shipM', {color: '#5c6468'}), [0, 0.012, 0], 0.008); }
  window.TOY = P.plane(scene, V(B, [0.55, 0.96, -0.25]), 0.07, '#8a8f78', [0, Math.PI, 0]);
  P.teacup(scene, V(B, [-1.0, 0.89, 0.6])); P.teacup(scene, V(B, [0.95, 0.89, 0.62])); P.phone(scene, V(B, [-1.0, 0.89, -0.55]), 0.4);
  P.papers(scene, V(B, [0.9, 0.89, -0.5]), 6, 0.3); P.lamp(scene, V(B, [1.05, 0.89, 0.1]));
  // the typist's desk at the back
  P.table(scene, V(B, [2.6, 0, -2.2]), 1.2, 0.7, 0.75); rb(scene, 0.42, 0.18, 0.35, mat('typew', {color: '#2a2a2e'}), V(B, [2.6, 0.87, -2.2]), 0.04); P.papers(scene, V(B, [2.1, 0.78, -2.2]), 8); P.books(scene, V(B, [3.0, 0.78, -2.3]), 5);
  P.chair(scene, V(B, [2.6, 0, -1.55]), Math.PI);
  P.plant(scene, V(B, [-3.6, 0, 2.2]), 1.4); P.crate(scene, V(B, [-3.4, 0, -1.5]), 1, 0.4, 'MAPS');
  window.HELD = rb(scene, 0.12, 0.12, 0.12, paint({color: '#e2f6ff', roughness: 0.15, emissive: '#bfe6f5', emissiveIntensity: 0.3}), V(B, [0, -9, 0]), 0.02);
  window.FROST = L.dust(40, V(B, [-0.4, 0.9, 0.7]), V(B, [0.4, 1.8, 1.6]), '#ffffff', 0.03, 0.7);
}

// ======================= SET C: the ocean =======================
const C = [600, 0, 0];
const seaTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#3f86ad'; g.fillRect(0, 0, w, h); brush(g, w, h, '#5a9cc0', 120, 70, 0.4); brush(g, w, h, '#2f7098', 80, 60, 0.3); for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 30 + rnd() * 30, y - 4, 4, 'rgba(255,255,255,0.55)'); } }, [50, 50]);
{
  const sea = ground(C, 420, 420, paint({map: seaTex, roughness: 0.5}));
  P.tickers.push(t => { seaTex.offset.set(t * 0.02, t * 0.01); });
  window.HAB = P.carrier(scene, V(C, [0, 0, 0]), 1, {planes: 7});
  window.WAKE = [0, 1, 2].map(i => mesh(scene, new THREE.PlaneGeometry(8, 1.2 + i), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.5 - i * 0.12, toneMapped: false}), V(C, [-19 - i * 6, 0.05, 0]), [-Math.PI / 2, 0, 0], false));
  P.ship(scene, V(C, [-10, 0, -22]), 1.3); P.ship(scene, V(C, [18, 0, -30]), 1.2); P.ship(scene, V(C, [30, 0, 14]), 1.1);
  for (let i = 0; i < 7; i++) P.cloud(scene, V(C, [-40 + i * 14, 18 + rnd() * 6, -45 - rnd() * 10]), 3 + rnd() * 2);
  window.GULLS = Array.from({length: 6}, (_, i) => P.gull(scene, V(C, [-6 + i * 3, 8 + rnd() * 3, 6 - rnd() * 6]), 1.0, i));
  // the cut-open hull, for the thick walls (1 unit = 20 m; walls 12 m = 0.6)
  const S = grp(scene, V(C, [0, 1.4, 160]));
  const ice = paint({map: P.iceTex, roughness: 0.35, emissive: '#a8dcef', emissiveIntensity: 0.12});
  const hatch = tex(256, 256, (g, w, h) => { g.fillStyle = '#5fa8d0'; g.fillRect(0, 0, w, h); for (let i = -w; i < w * 2; i += 28) line(g, i, 0, i + h, h, 7, '#2f6f98'); });
  const cut = paint({map: hatch, emissive: '#7fc0dc', emissiveIntensity: 0.15});
  rb(S, 0.6, 4.4, 12, ice, [-2.9, 0.6, -4], 0.05); rb(S, 0.6, 4.4, 12, ice, [2.9, 0.6, -4], 0.05); rb(S, 6.4, 0.8, 12, ice, [0, -1.2, -4], 0.05); rb(S, 5.4, 3.6, 0.3, mat('hangarBack', {color: '#8fb8cc'}), [0, 0.6, -6], 0.05);
  rb(S, 6.6, 0.3, 12.2, paint({map: deckFlat()}), [0, 2.95, -4], 0.05); for (let i = 0; i < 3; i++) P.plane(S, [-1.8 + i * 1.8, 3.35, -6 + i * 1.2], 1.0);
  panel(S, hatch, 0.6, 4.4, [-2.9, 0.6, 2.01]); panel(S, hatch, 0.6, 4.4, [2.9, 0.6, 2.01]); panel(S, hatch, 6.4, 0.8, [0, -1.2, 2.01]);
    rb(S, 5.2, 0.12, 11.8, mat('hangarF', {color: '#7d8890'}), [0, -0.74, -4], 0.02);
  P.plane(S, [-1.2, -0.3, 0.2], 1.0); P.plane(S, [1.2, -0.3, -0.6], 1.0, '#8a8f78');
  for (const x of [-1.8, 0, 1.8]) cyl(S, 0.08, 0.08, 3.6, mat('pipe', {color: '#9aa6ae'}), [x, 2.6, 0], [Math.PI / 2, 0, 0], 10);
  P.crate(S, [2.0, -0.68, 1.0], 0.8); P.crate(S, [-2.2, -0.68, 1.2], 0.8, 0.3); P.barrel(S, [1.9, -0.68, -1.2], 0.8);
  // the 12 m arrow across the left wall
  const red = glow('#e0453a', 1.0);
  window.DIM = grp(S, [-2.9, 1.9, 2.15]); rb(DIM, 0.6, 0.05, 0.02, red, [0, 0, 0], 0.005); for (const s of [-1, 1]) mesh(DIM, new THREE.ConeGeometry(0.07, 0.14, 8), red, [s * 0.3, 0, 0], [0, 0, -s * Math.PI / 2], false);
  window.SECTION = S;
}
function deckFlat() { return tex(512, 256, (g, w, h) => { g.fillStyle = '#6d7880'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3efe2'; for (let x = 10; x < w; x += 60) g.fillRect(x, h / 2 - 4, 32, 8); }); }

// ======================= SET D: the bathroom =======================
const D = [900, 0, 0];
{
  const tiles = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, w, h); for (let i = 0; i <= 16; i++) { line(g, i * 64, 0, i * 64, h, 3, '#9ab8c8'); line(g, 0, i * 64, w, i * 64, 3, '#9ab8c8'); } g.fillStyle = '#3b6fb6'; g.fillRect(0, h * 0.62, w, 30); }, [3, 2]);
  const chk = tex(512, 512, (g, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#2a2a2e' : '#f4f2ea'; g.fillRect(x * 64, y * 64, 64, 64); } }, [4, 4]);
  ground(D, 14, 14, paint({map: chk}));
  const tm = paint({map: tiles});
  rb(scene, 8, 3.2, 0.2, tm, V(D, [0, 1.6, -2.6]), 0.02); rb(scene, 0.2, 3.2, 12, tm, V(D, [-3.2, 1.6, 3]), 0.02); rb(scene, 0.2, 3.2, 12, tm, V(D, [3.2, 1.6, 3]), 0.02);
  // the tub: white shell, water, the ice sample
  const enamel = mat('enamel', {color: '#fbfaf6', roughness: 0.3});
  const T = grp(scene, V(D, [0.3, 0, -1.4]));
  rb(T, 1.8, 0.55, 0.08, enamel, [0, 0.42, 0.38], 0.03); rb(T, 1.8, 0.55, 0.08, enamel, [0, 0.42, -0.38], 0.03); rb(T, 0.08, 0.55, 0.84, enamel, [-0.88, 0.42, 0], 0.03); rb(T, 0.08, 0.55, 0.84, enamel, [0.88, 0.42, 0], 0.03); rb(T, 1.8, 0.08, 0.84, enamel, [0, 0.18, 0], 0.03);
  for (const [x, z] of [[-0.75, -0.3], [0.75, -0.3], [-0.75, 0.3], [0.75, 0.3]]) ball(T, 0.07, mat('gold', {color: '#d9b44a'}), [x, 0.08, z], 10);
  mesh(T, new THREE.PlaneGeometry(1.68, 0.7), paint({color: '#9fd4ea', emissive: '#7fc0dc', emissiveIntensity: 0.2, transparent: true, opacity: 0.85}), [0, 0.55, 0], [-Math.PI / 2, 0, 0], false);
  window.SAMPLE = P.iceBlock(T, [0.1, 0.6, 0], 0.7, 0.36, 0.5, 'ice');
  cyl(T, 0.03, 0.03, 0.3, mat('chrome', {color: '#c8ccd0', metalness: 0.6, roughness: 0.3}), [-0.84, 0.85, 0], [0, 0, 0], 8); rb(T, 0.2, 0.04, 0.04, mat('chrome', {}), [-0.76, 1.0, 0], 0.01);
  const duck = grp(T, [-0.45, 0.56, 0.1]); ball(duck, 0.07, mat('duck', {color: '#f2c832'}), [0, 0.05, 0], 12).scale.set(1.3, 0.9, 1); ball(duck, 0.045, mat('duck', {}), [0.06, 0.12, 0], 10); cyl(duck, 0.0, 0.025, 0.05, mat('beak', {color: '#f2b632'}), [0.11, 0.12, 0], [0, 0, -Math.PI / 2], 6);
  cyl(duck, 0.05, 0.05, 0.03, mat('helm', {color: '#6e623b'}), [0.06, 0.17, 0], [0, 0, 0], 10);       // the rubber duck wears a little army helmet
  P.tickers.push(t => { duck.position.y = 0.56 + Math.sin(t * 3) * 0.01; duck.rotation.z = Math.sin(t * 2.2) * 0.08; });
  window.BATHMIST = L.dust(60, V(D, [-0.3, 0.7, -1.7]), V(D, [0.9, 1.4, -1.1]), '#ffffff', 0.05, 0.55);
  // the rest of the room
  rb(scene, 0.8, 1.0, 0.04, paint({color: '#bfe0ee', metalness: 0.5, roughness: 0.15}), V(D, [-1.6, 1.7, -2.48]), 0.02);
  rb(scene, 0.9, 0.08, 0.06, mat('frameD', {color: '#5a3a24'}), V(D, [-1.6, 2.22, -2.46]), 0.01);
  const sink = grp(scene, V(D, [-1.6, 0, -2.25])); cyl(sink, 0.1, 0.14, 0.8, enamel, [0, 0.4, 0], [0, 0, 0], 12); rb(sink, 0.6, 0.12, 0.4, enamel, [0, 0.86, 0], 0.05); rb(sink, 0.1, 0.06, 0.06, mat('soap', {color: '#f2a0b8'}), [0.2, 0.95, 0.05], 0.02);
  const rail = grp(scene, V(D, [2.3, 0, -2.45])); rb(rail, 0.9, 0.04, 0.04, mat('chrome', {}), [0, 1.3, 0.05], 0.01);
  rb(rail, 0.5, 0.7, 0.03, mat('towel', {color: '#6fb0c8'}), [0, 1.0, 0.09], 0.01); rb(rail, 0.5, 0.06, 0.035, mat('towelS', {color: '#ffffff'}), [0, 0.8, 0.09], 0.01);
  P.plant(scene, V(D, [2.6, 0, -1.5]), 1.3); P.window_(scene, V(D, [0.3, 2.3, -2.48]), 1.0, 0.7);
  const cur = mesh(scene, new THREE.PlaneGeometry(0.6, 0.85, 6, 1), paint({color: '#e8a0a8', side: THREE.DoubleSide}), V(D, [-0.15, 2.25, -2.42]), [0, 0, 0], false);
  P.tickers.push(t => { cur.rotation.y = Math.sin(t * 1.7) * 0.12; });
  P.crate(scene, V(D, [2.4, 0, 0.6]), 0.8, 0.5, 'ICE'); rb(scene, 0.5, 0.04, 0.35, mat('mat', {color: '#6fb0c8'}), V(D, [0.2, 0.02, -0.6]), 0.01);
  panel(scene, sign([['SAMPLE', '#c23b2f', 76], ['DO NOT MELT', '#2a2320', 50]], {w: 512, h: 256, bg: '#f4efe0'}), 0.42, 0.21, V(D, [1.2, 1.0, -2.48]));
}

// ======================= SET E: the Canadian lake =======================
const E = [1200, 0, 0];
const lakeTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#4f9ac4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#6fb0d4', 100, 60, 0.4); for (let i = 0; i < 120; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 24, y, 3, 'rgba(255,255,255,0.6)'); } }, [10, 10]);
{
  ground(E, 120, 120, paint({map: lakeTex, roughness: 0.4}), 0);
  P.tickers.push(t => { lakeTex.offset.set(t * 0.008, 0); });
  const grassT = tex(512, 512, (g, w, h) => { g.fillStyle = '#7fb85a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#93c86a', 120, 30, 0.4); brush(g, w, h, '#6aa04a', 90, 24, 0.35); }, [6, 6]);
  const shore = paint({map: grassT});
  rb(scene, 60, 0.4, 14, shore, V(E, [0, 0.1, -16]), 0.2); rb(scene, 14, 0.4, 40, shore, V(E, [-16, 0.1, 0]), 0.2);
  for (let i = 0; i < 26; i++) P.pine(scene, V(E, [-28 + i * 2.2 + rnd(), 0.3, -12 - rnd() * 8]), 1.2 + rnd() * 0.9);
  for (let i = 0; i < 12; i++) P.pine(scene, V(E, [-11 - rnd() * 6, 0.3, -9 + i * 2.2]), 1.1 + rnd() * 0.8);
  P.mountain(scene, V(E, [-12, 0, -40]), 14, 18); P.mountain(scene, V(E, [8, 0, -46]), 18, 24, '#7f94a8'); P.mountain(scene, V(E, [26, 0, -38]), 12, 15);
  for (let i = 0; i < 4; i++) P.cloud(scene, V(E, [-25 + i * 16, 16 + rnd() * 3, -38]), 2.5);
  const sunDisk = ball(scene, 2.5, glow('#fff1b0', 1.4), V(E, [14, 20, -48]), 20);
  // cabin with smoke, dock, canoe
  const cab = grp(scene, V(E, [-8, 0.3, -9.5])); rb(cab, 2.4, 1.6, 1.8, mat('logs', {color: '#8a5a3a'}), [0, 0.8, 0], 0.04);
  mesh(cab, new THREE.CylinderGeometry(0.01, 1.7, 1.0, 4), mat('roof', {color: '#5a3a2a'}), [0, 2.1, 0], [0, Math.PI / 4, 0]); rb(cab, 0.3, 0.9, 0.3, mat('rock#9a958c', {color: '#9a958c'}), [0.7, 2.2, 0], 0.03);
  rb(cab, 0.5, 0.7, 0.05, mat('door', {color: '#5a3a24'}), [0, 0.45, 0.92], 0.02); P.window_(cab, [0.75, 0.95, 0.93], 0.45, 0.4);
  window.SMOKE = L.dust(30, V(E, [-7.5, 2.7, -9.7]), V(E, [-6.8, 4.5, -9.3]), '#e8e8e8', 0.35, 0.45);
  const dock = grp(scene, V(E, [-6, 0.25, -4])); for (let i = 0; i < 6; i++) rb(dock, 0.9, 0.06, 0.18, mat('plank', {color: '#a87a4e'}), [0, 0, i * 0.2], 0.01); for (const [x, z] of [[-0.4, 0], [0.4, 0], [-0.4, 1.0], [0.4, 1.0]]) cyl(dock, 0.05, 0.05, 0.8, mat('bark', {}), [x, -0.3, z], [0, 0, 0], 6);
  const canoe = grp(scene, V(E, [-4.6, 0.05, -2.8]), [0, 0.6, 0]); const cn = ball(canoe, 0.5, mat('canoe', {color: '#c23b2f'}), [0, 0, 0], 14); cn.scale.set(3, 0.35, 0.6);
  P.tickers.push(t => { canoe.rotation.z = Math.sin(t * 1.5) * 0.04; });
  // a moose having a drink (micro-gag: it wears a tiny sun hat)
  const moose = grp(scene, V(E, [-9.5, 0.3, -4.5]), [0, 0.5, 0]); const mb = mat('moose', {color: '#6a4a32'});
  rb(moose, 1.4, 0.7, 0.6, mb, [0, 1.15, 0], 0.25); for (const [x, z] of [[-0.5, -0.2], [0.5, -0.2], [-0.5, 0.2], [0.5, 0.2]]) rb(moose, 0.12, 0.85, 0.12, mb, [x, 0.42, z], 0.04);
  const mh = grp(moose, [0.8, 1.2, 0]); rb(mh, 0.5, 0.28, 0.26, mb, [0.2, -0.1, 0], 0.1); rb(mh, 0.05, 0.25, 0.6, mat('antler', {color: '#d8c39a'}), [0, 0.25, 0], 0.03);
  cyl(mh, 0.16, 0.2, 0.06, mat('straw2', {color: '#f2d27a'}), [0.05, 0.4, 0], [0, 0, 0], 12); cyl(mh, 0.1, 0.1, 0.12, mat('straw2', {}), [0.05, 0.46, 0], [0, 0, 0], 12);
  P.tickers.push(t => { mh.rotation.z = -0.4 - Math.abs(Math.sin(t * 1.2)) * 0.35; });
  // the test model: an ice block with a boathouse roof, its motor, a thermometer sign
  const TM = grp(scene, V(E, [2, 0, 0]));
  P.iceBlock(TM, [0, 0.35, 0], 3.0, 1.1, 1.6, 'ice');
  rb(TM, 3.2, 0.1, 1.8, mat('plank', {color: '#a87a4e'}), [0, 0.95, 0], 0.02);
  const roof = mesh(TM, new THREE.CylinderGeometry(0.02, 1.3, 0.9, 4, 1), mat('roofT', {color: '#4a6a8a'}), [0, 3.05, 0], [0, Math.PI / 4, 0]); roof.scale.set(1.75, 1, 1);
  for (const [x, z] of [[-1.4, -0.7], [1.4, -0.7], [-1.4, 0.7], [1.4, 0.7]]) rb(TM, 0.1, 2.0, 0.1, mat('plank', {}), [x, 2.0, z], 0.02);
  window.MOTOR1 = P.motor(TM, [1.2, 1.0, 0.55], 1.0);
  panel(TM, sign([['1 HP', '#ffffff', 120]], {w: 384, h: 192, bg: '#c23b2f'}), 0.5, 0.25, [1.25, 1.62, 0.6]);
  window.PUFF = L.dust(25, V(E, [3.05, 1.55, 0.4]), V(E, [3.45, 2.4, 0.8]), '#dcdcdc', 0.12, 0.6);
  const thermo = grp(TM, [-1.0, 1.0, 0.5]); rb(thermo, 0.18, 0.7, 0.04, mat('thermo', {color: '#f4efe0'}), [0, 0.35, 0], 0.02); cyl(thermo, 0.025, 0.025, 0.5, glow('#e0453a', 1.0), [0, 0.38, 0.03], [0, 0, 0], 8); ball(thermo, 0.05, glow('#e0453a', 1.0), [0, 0.1, 0.03], 10);
  window.HEAT = L.dust(40, V(E, [-1, 1.2, -1]), V(E, [5, 3.2, 1]), '#fff6c0', 0.06, 0.35);
  // cut-open twin of the block to show the pipes, on a raft beside it
  const CT = grp(scene, V(E, [8, 0, 3]));
  const iceT = paint({color: '#cdeefa', roughness: 0.2, emissive: '#a8dcef', emissiveIntensity: 0.18, transparent: true, opacity: 0.45, depthWrite: false});
  rb(CT, 3.0, 1.1, 0.12, paint({color: '#bfe6f5', emissive: '#a8dcef', emissiveIntensity: 0.2}), [0, 0.55, -0.75], 0.03); rb(CT, 3.0, 0.12, 1.6, paint({color: '#bfe6f5', emissive: '#a8dcef', emissiveIntensity: 0.2}), [0, 0.06, 0], 0.03);
  rb(CT, 0.12, 1.1, 1.6, paint({color: '#bfe6f5', emissive: '#a8dcef', emissiveIntensity: 0.2}), [-1.44, 0.55, 0], 0.03);
  const hatch = tex(256, 256, (g, w, h) => { g.fillStyle = '#9fd0e6'; g.fillRect(0, 0, w, h); for (let i = -w; i < w * 2; i += 28) line(g, i, 0, i + h, h, 5, '#6fa8c4'); });
  const pipeM = mat('pipeC', {color: '#7a8a96', metalness: 0.3});
  window.PIPEPATH = [];
  for (let r = 0; r < 3; r++) { const y = 0.25 + r * 0.3; cyl(CT, 0.045, 0.045, 2.7, pipeM, [0, y, 0.1], [0, 0, Math.PI / 2], 10); PIPEPATH.push(y); }
  for (const x of [-1.35, 1.35]) cyl(CT, 0.045, 0.045, 0.65, pipeM, [x, 0.55, 0.1], [0, 0, 0], 10);
  window.COLD = Array.from({length: 24}, (_, i) => ball(CT, 0.035, glow('#4fb8f0', 1.3), [0, 0, 0.16], 8));
  window.CUTMOTOR = P.motor(CT, [1.0, 1.1, 0.0], 0.9);
  window.CT = CT; window.TM = TM;
}

// ======================= SET F: the workshop =======================
const F = [1500, 0, 0];
{
  const plank = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#c9a272'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { g.fillStyle = ['#c49a68', '#b98f5e', '#cfa878'][x / 128 % 3]; g.fillRect(x, 0, 128, h); line(g, x, 0, x, h, 4, '#6a4a2a'); } brush(g, w, h, '#a8804e', 40, 30, 0.2); }, [3, 1]);
  const conc = tex(512, 512, (g, w, h) => { g.fillStyle = '#a8a49a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#b8b4aa', 80, 40, 0.4); brush(g, w, h, '#c9a272', 40, 10, 0.6); }, [6, 6]);
  ground(F, 16, 16, paint({map: conc}));
  const wm = paint({map: plank});
  rb(scene, 10, 3.4, 0.2, wm, V(F, [0, 1.7, -3]), 0.02); rb(scene, 0.2, 3.4, 14, wm, V(F, [-4, 1.7, 3]), 0.02); rb(scene, 0.2, 3.4, 14, wm, V(F, [4, 1.7, 3]), 0.02);
  // the blackboard: 14% sawdust, a fact, and the engineers' overthinking
  const bb = tex(1024, 640, (g, w, h) => {
    g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#3a5a48', 40, 80, 0.4); g.fillStyle = '#f4f4ec'; g.textAlign = 'left';
    g.font = FONT(64); g.fillText('ICE + 14% WOOD', 50, 110); g.font = FONT(48); g.fillText('= PYKRETE', 90, 190);
    g.font = PIX(30); ['MELTS: SLOWLY', 'CRACKS: NOPE', 'BULLETS: ???', 'COST: ...'].forEach((s, i) => g.fillText(s, 60, 290 + i * 60));
    g.strokeStyle = '#f4f4ec'; g.lineWidth = 6; g.strokeRect(640, 260, 300, 160); g.beginPath(); g.moveTo(640, 260); g.lineTo(940, 420); g.stroke();
    g.font = FONT(40); g.fillText('?!', 860, 560);
  });
  panel(scene, bb, 2.2, 1.38, V(F, [-1.2, 2.0, -2.88]));
  panel(scene, sign([['PROJECT', '#2a2320', 70], ['HABAKKUK', '#c23b2f', 90]], {w: 640, h: 300, bg: '#f4efe0'}), 1.0, 0.47, V(F, [1.3, 2.6, -2.88]));
  // pegboard with tools
  rb(scene, 1.6, 0.9, 0.03, mat('peg', {color: '#d9c49a'}), V(F, [1.3, 1.65, -2.88]), 0.01);
  for (let i = 0; i < 6; i++) { const x = 0.7 + i * 0.24; rb(scene, 0.04, 0.35 + (i % 3) * 0.1, 0.03, mat('tool' + i % 3, {color: ['#3a3a40', '#8a5a3a', '#c23b2f'][i % 3]}), V(F, [x, 1.65, -2.85]), 0.01); }
  // workbench, freezer, sacks, barrels, buckets, sawdust piles, a cat asleep on the sacks
  P.table(scene, V(F, [0, 0, -0.4]), 2.4, 1.0, 0.85, '#8a5a3a');
  const frz = grp(scene, V(F, [2.8, 0, -1.8])); rb(frz, 1.2, 0.95, 0.8, mat('frz', {color: '#e8eef2'}), [0, 0.48, 0], 0.06); rb(frz, 1.22, 0.08, 0.82, mat('frzL', {color: '#d0dde4'}), [0, 0.98, 0], 0.03);
  panel(frz, sign([['FREEZER', '#2f6b8a', 80]], {w: 512, h: 160, bg: '#e8eef2'}), 0.7, 0.22, [0, 0.62, 0.41]);
  window.FRZMIST = L.dust(30, V(F, [2.3, 1.0, -2.1]), V(F, [3.3, 1.6, -1.5]), '#ffffff', 0.05, 0.5);
  for (let i = 0; i < 4; i++) P.sack(scene, V(F, [-3.3 + (i % 2) * 0.6, (i > 1 ? 0.45 : 0), -2.4 + (i % 2) * 0.1]), 1, 'SAWDUST', (rnd() - 0.5) * 0.5);
  P.barrel(scene, V(F, [-2.0, 0, -2.5]), 1.2, 'WOOD PULP'); P.barrel(scene, V(F, [-1.5, 0, -2.6]), 1.2, 'WOOD PULP');
  P.bucket(scene, V(F, [-2.7, 0, -1.2]), 1.2); P.bucket(scene, V(F, [3.2, 0, -0.3]), 1.1, '#cdeefa');
  for (const [x, z, s] of [[-2.2, -1.6, 0.5], [2.0, 0.6, 0.35], [-0.5, 1.0, 0.3]]) { const c = cyl(scene, 0.02, s, s * 0.5, mat('dust', {color: '#d9b98a'}), V(F, [x, s * 0.25, z]), [0, 0, 0], 12); }
  const cat = grp(scene, V(F, [-3.0, 0.95, -2.3])); const cm = mat('cat', {color: '#e0883a'}); ball(cat, 0.16, cm, [0, 0.08, 0], 12).scale.set(1.5, 0.7, 1); ball(cat, 0.1, cm, [0.2, 0.12, 0], 10);
  for (const z of [-0.05, 0.05]) mesh(cat, new THREE.ConeGeometry(0.035, 0.07, 4), cm, [0.22, 0.22, z]);
  P.tickers.push(t => { cat.scale.y = 1 + Math.sin(t * 2.5) * 0.04; });
  P.lamp(scene, V(F, [1.0, 0.88, -0.75]), '#c23b2f'); P.books(scene, V(F, [-1.0, 0.88, -0.75]), 4); P.papers(scene, V(F, [0.4, 0.88, -0.7]), 6);
  P.clock(scene, V(F, [3.0, 2.7, -2.86]));
  P.window_(scene, V(F, [3.88, 1.9, 0.4]), 1.2, 1.4, [0, -Math.PI / 2, 0]);
  // the props that act: plain block, its cracks, heat lamp, the mixing tub, the pykrete block and its fuzz
  window.PLAIN = P.iceBlock(scene, V(F, [-0.45, 1.06, -0.3]), 0.5, 0.36, 0.4, 'ice');
  window.CRACKS = []; const ck = mat('crack', {color: '#3f7a9a'});
  [[-0.1, 0.05, 0.6], [0.08, -0.06, -0.5], [0.0, 0.1, 1.2], [-0.12, -0.1, -1.0], [0.1, 0.0, 0.2]].forEach(([x, y, r]) => { const c = rb(scene, 0.22, 0.012, 0.01, ck, V(F, [-0.45 + x, 1.06 + y, -0.095]), 0.003, [0, 0, r]); c.scale.x = 0.001; CRACKS.push(c); });
  window.PUDDLE = cyl(scene, 0.3, 0.3, 0.004, paint({color: '#9fd4ea', emissive: '#7fc0dc', emissiveIntensity: 0.3, transparent: true, opacity: 0.8}), V(F, [-0.45, 0.882, -0.3]), [0, 0, 0], 24);
  window.PYK = P.iceBlock(scene, V(F, [0.45, 1.06, -0.3]), 0.5, 0.36, 0.4, 'pyk');
  window.FUZZ = []; const fz = mat('fuzz', {color: '#8a6a3e'});
  for (let i = 0; i < 70; i++) { const side = i % 3; const u = rnd() - 0.5, v = rnd() - 0.5;
    const p = side === 0 ? [0.45 + u * 0.48, 1.06 + v * 0.34, -0.09] : side === 1 ? [0.45 + u * 0.48, 1.245, -0.3 + v * 0.38] : [0.7, 1.06 + v * 0.34, -0.3 + u * 0.38];
    const r = side === 0 ? [Math.PI / 2 + (rnd() - 0.5), 0, rnd() - 0.5] : side === 1 ? [rnd() - 0.5, 0, rnd() - 0.5] : [rnd() - 0.5, 0, -Math.PI / 2 + rnd() - 0.5];
    const m = cyl(scene, 0.003, 0.003, 0.05, fz, V(F, p), r, 4); m.scale.y = 0.001; FUZZ.push(m); }
  for (const x of [-0.45, 0.45]) { const hl = grp(scene, V(F, [x, 1.7, -0.3])); cyl(hl, 0.08, 0.16, 0.14, mat('lampR', {color: '#c23b2f'}), [0, 0, 0], [0, 0, 0], 12); ball(hl, 0.06, glow('#ffb060', 1.3), [0, -0.07, 0], 10); cyl(hl, 0.01, 0.01, 1.2, mat('iron', {}), [0, 0.6, 0], [0, 0, 0], 6); }
  window.TUB = grp(scene, V(F, [1.6, 0, 0.9]));
  cyl(TUB, 0.42, 0.36, 0.55, mat('tubW', {color: '#7a8a96', metalness: 0.3}), [0, 0.28, 0], [0, 0, 0], 20);
  window.MIX = cyl(TUB, 0.4, 0.4, 0.02, paint({color: '#a8c8d4'}), [0, 0.53, 0], [0, 0, 0], 20);
  window.PADDLE = grp(TUB, [0, 0.55, 0]); cyl(PADDLE, 0.02, 0.02, 0.9, mat('plank', {color: '#a87a4e'}), [0.12, 0.3, 0], [0, 0, -0.3], 6); rb(PADDLE, 0.08, 0.25, 0.03, mat('plank', {}), [0.24, -0.05, 0], 0.01, [0, 0, -0.3]);
  window.SWIRL = L.dust(50, V(F, [1.25, 0.6, 0.55]), V(F, [1.95, 0.75, 1.25]), '#8a6a3e', 0.035, 0.9);
  // macro: a pykrete chunk with fibres, a crack that runs and stops
  window.MACRO = grp(scene, V(F, [0, 0, 6]));
  P.iceBlock(MACRO, [0, 0.8, 0], 1.6, 1.0, 0.6, 'pyk');
  for (let i = 0; i < 26; i++) cyl(MACRO, 0.012, 0.012, 0.18 + rnd() * 0.2, mat('fibre', {color: '#7a5a32'}), [-0.7 + rnd() * 1.4, 0.35 + rnd() * 0.9, 0.31], [Math.PI / 2 * rnd(), 0, rnd() * 3], 5);
  window.MCRACK = [0, 1, 2, 3].map(i => { const c = rb(MACRO, 0.32, 0.025, 0.02, mat('crackD', {color: '#2a2320'}), [-0.75 + i * 0.27, 0.95 - i * 0.07 + (i % 2) * 0.1, 0.31], 0.005, [0, 0, (i % 2 ? 0.5 : -0.4)]); c.scale.x = 0.001; return c; });
  window.STOP = rb(MACRO, 0.04, 0.4, 0.04, mat('fibreHi', {color: '#c9822a'}), [0.36, 0.78, 0.33], 0.01, [0, 0, 0.3]);
  P.table(MACRO, [0, -0.45, 0], 2.4, 1.2, 0.75);
  P.crate(MACRO, [-1.6, 0, -0.6], 1, 0.3, 'PULP'); P.sack(MACRO, [1.6, 0, -0.5], 1, 'SAWDUST');
  // the engineer's overthinking: blueprints everywhere
  window.MESS = grp(scene, V(F, [0, 0, 0]));
  const bp = tex(512, 384, (g, w, h) => { g.fillStyle = '#2a4a8a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8f0ff'; g.lineWidth = 4; g.strokeRect(30, 30, w - 60, h - 60); g.beginPath(); g.moveTo(60, 250); g.lineTo(450, 250); g.lineTo(420, 300); g.lineTo(90, 300); g.closePath(); g.stroke(); g.strokeRect(260, 190, 60, 60); g.font = PIX(26); g.fillStyle = '#e8f0ff'; g.fillText('ICE SHIP v' + (1 + (rnd() * 40 | 0)), 60, 90); });
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 0.9 + rnd() * 2.3; panel(MESS, bp, 0.55, 0.41, [Math.cos(a) * r, 0.01 + i * 0.002, 0.8 + Math.sin(a) * r * 0.6], [-Math.PI / 2, 0, rnd() * 6]); }
  for (let i = 0; i < 9; i++) panel(MESS, bp, 0.5, 0.38, [-3.8 + (i % 3) * 0.02, 1.2 + (i / 3 | 0) * 0.5, -2.0 + (i % 3) * 0.6], [0, Math.PI / 2, (rnd() - 0.5) * 0.3]);
  for (let i = 0; i < 4; i++) P.carrier(MESS, [-1.2 + i * 0.35, 0.92, 0.0], 0.008, {planes: 2});
  MESS.visible = false;
}

// ======================= SET G: Quebec, the shooting demonstration =======================
const G = [1800, 0, 0];
{
  const snowT = tex(512, 512, (g, w, h) => { g.fillStyle = '#f2f6fa'; g.fillRect(0, 0, w, h); brush(g, w, h, '#dfe8f0', 80, 40, 0.5); }, [8, 8]);
  ground(G, 60, 60, paint({map: snowT}));
  // the château on the hill: walls, copper roofs, turrets
  const C2 = grp(scene, V(G, [0, 0, -22]));
  const stone = mat('stone', {color: '#b8a48a'}), copper = mat('copper', {color: '#5fa88a'});
  rb(C2, 18, 7, 4, stone, [0, 3.5, 0], 0.1); rb(C2, 6, 11, 5, stone, [0, 5.5, 0.5], 0.1);
  mesh(C2, new THREE.ConeGeometry(3.6, 4, 4), copper, [0, 13, 0.5], [0, Math.PI / 4, 0]);
  for (const x of [-8, 8, -4, 4]) { cyl(C2, 1.0, 1.0, 9, stone, [x, 4.5, 2], [0, 0, 0], 12); mesh(C2, new THREE.ConeGeometry(1.2, 2.6, 12), copper, [x, 10.3, 2], [0, 0, 0]); }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) rb(C2, 0.6, 0.9, 0.05, glow('#ffe6a0', 0.9), [-7.5 + i * 1.9, 2.5 + j * 2.4, 2.03], 0.02);
  for (let i = 0; i < 14; i++) P.pine(scene, V(G, [-20 + i * 3 + rnd(), 0, -12 - rnd() * 5]), 1.2 + rnd() * 0.6, true);
  window.SNOWF = L.rain({count: 500, from: V(G, [-6, 0, -6]), to: V(G, [6, 6, 6]), length: 0.04, speed: 0.8, colour: '#ffffff', opacity: 0.85});
  P.flagpole(scene, V(G, [-4.5, 0, -3]), 4); P.flagpole(scene, V(G, [4.5, 0, -3]), 4);
  // the generals' table with tea
  P.table(scene, V(G, [-1.2, 0, -1.5]), 2.4, 0.8, 0.8, '#6a4a32');
  rb(scene, 2.5, 0.012, 0.9, mat('cloth', {color: '#f4efe0'}), V(G, [-1.2, 0.835, -1.5]), 0.004);
  rb(scene, 2.5, 0.8, 0.02, mat('cloth', {}), V(G, [-1.2, 0.43, -1.06]), 0.004); rb(scene, 2.5, 0.08, 0.025, mat('clothR', {color: '#c23b2f'}), V(G, [-1.2, 0.75, -1.05]), 0.004);
  window.CUPS = [[-2.0, -1.4], [-1.2, -1.35], [-0.4, -1.45]].map(([x, z]) => P.teacup(scene, V(G, [x, 0.84, z])));
  rb(scene, 0.3, 0.25, 0.2, mat('teapot', {color: '#f6f1e6'}), V(G, [-1.6, 0.97, -1.6]), 0.08);
  for (let i = 0; i < 7; i++) rb(scene, 0.6, 0.25, 0.35, mat('sandbag', {color: '#c9b88a'}), V(G, [2.0 + (i % 4) * 0.55 - (i > 3 ? -0.27 : 0), 0.13 + (i > 3 ? 0.25 : 0), 0.9]), 0.1);
  // the two blocks on their stands
  for (const x of [1.6, 3.0]) { P.table(scene, V(G, [x, 0, 0]), 0.6, 0.5, 0.75, '#5a3a24'); }
  window.QPLAIN = P.iceBlock(scene, V(G, [1.6, 1.0, 0]), 0.5, 0.45, 0.4, 'ice');
  window.QPYK = P.iceBlock(scene, V(G, [3.0, 1.0, 0]), 0.5, 0.45, 0.4, 'pyk');
  panel(scene, sign([['ICE', '#2f6b8a', 110]], {w: 384, h: 160, bg: '#f4efe0'}), 0.35, 0.15, V(G, [1.6, 0.62, 0.26]));
  panel(scene, sign([['PYKRETE', '#7a4a2a', 90]], {w: 512, h: 160, bg: '#f4efe0'}), 0.45, 0.15, V(G, [3.0, 0.62, 0.26]));
  window.SHARDS = Array.from({length: 16}, (_, i) => { const m = rb(scene, 0.08 + rnd() * 0.08, 0.06 + rnd() * 0.08, 0.06, paint({color: '#cdeefa', emissive: '#a8dcef', emissiveIntensity: 0.25}), V(G, [0, -9, 0]), 0.01); m.userData.v = [(rnd() - 0.2) * 2.4, 1 + rnd() * 2, (rnd() - 0.5) * 2]; m.userData.r = [rnd() * 9, rnd() * 9, rnd() * 9]; return m; });
  window.FLASH = ball(scene, 0.12, glow('#ffd060', 1.8), V(G, [0, -9, 0]), 12);
  window.BULLET = ball(scene, 0.03, glow('#fff0a0', 2.0), V(G, [0, -9, 0]), 8);
  window.SPARK = ball(scene, 0.08, glow('#fff0a0', 2.0), V(G, [0, -9, 0]), 10);
  P.crate(scene, V(G, [4.6, 0, -0.8]), 1, 0.4, 'AMMO'); P.crate(scene, V(G, [-3.6, 0, -0.6]), 1, -0.3, 'TEA');
  P.barrel(scene, V(G, [-4.2, 0, 0.3]), 1);
}

// ---------- shots ----------
hideAll();
const sky = (name, o) => env(name, o);
let shots = [];
// cam(o, from, to, look0, look1, k, curve): the camera moves from one place to another and looks between two points
let DIST = 1.5;   // Mark 10.12: the camera stands 1.5x farther from what it looks at, so the 9:16 frame holds the whole scene
function cam(o, p0, p1, l0, l1, k) { const l = mix(l0, l1, k), p = mix(p0, p1, k); camera.position.set(...V(o, l.map((v, i) => v + (p[i] - v) * DIST))); camera.lookAt(...V(o, l)); }
// whips: a fast yaw at the end of one shot and the start of the next, cut at the peak (hard cut)
const WH = 0.22, WA = 0.75;
function whip(t, s) {
  let a = 0;
  if (s.whipIn) { const u = at(t, s.from, s.from + WH); a += WA * s.whipIn * Math.pow(1 - u, 3); }
  if (s.whipOut) { const u = at(t, s.to - WH, s.to); a -= WA * s.whipOut * Math.pow(u, 3); }
  if (a) camera.rotateY(a);
}
const face = (...ms) => ms.forEach(m => L.face(m));
function S(from, to, set, envName, fn, o = {}) { const z = o.zoom ? {...o.zoom, creep: (o.zoom.creep ?? 0.18) * 0.5, punches: (o.zoom.punches || []).map(([a, b, c]) => [a, b * 0.5, c])} : {creep: 0.09};
  shots.push({from, to, fade: o.fade, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); DIST = o.dist ?? 1.5; sky(envName, set); fn(t, k); ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); whip(t, this); }}); }

// 1. Hook: the ice carrier drops into a lemonade like an ice cube (frame 1: already falling)
S(0, 1.15, A, 'day', (t, k) => {
  const drop = Math.min(1, t / 0.78), y = 1.3 - 0.3 * drop * drop;
  MINI.position.set(A[0], A[1] + Math.max(1.0, y) - 0.08 * Math.sin(Math.max(0, t - 0.78) * 18) * Math.exp(-Math.max(0, t - 0.78) * 5) * (t > 0.78 ? 1 : 0), A[2]);
  MINI.rotation.set(0.25 * (1 - drop), 0.08, -0.15 * (1 - drop));
  DROPS.forEach(d => { const s = t - 0.78; if (s < 0) { d.position.y = -5; return; } const [vx, vy, vz] = d.userData.v; d.position.set(A[0] + vx * s, A[1] + 1.0 + vy * s - 4.9 * s * s, A[2] + vz * s); if (d.position.y < A[1] + 0.79) d.position.y = -5; });
  place(waiter, A, [-1.6, 0, -2.4]); face(waiter); L.act(waiter, {face: t > 0.8 ? 'shock' : 'smirk', blink: t > 0.78 && t < 0.85, lean: -4});
  cam(A, [0.12, 1.36, 0.42], [0.1, 1.22, 0.36], [0, 1.16, 0], [0, 1.0, 0], smooth(k));
}, {zoom: {start: 1.0, punches: [[0.8, 0.22, 0.25]]}, focusOn: () => V(A, [0, 1.0, 0]), fade: 0.12});
// 2. It bobs in the glass; a tiny sailor waves from the deck; whip out to the war room
S(1.15, 2.4, A, 'day', (t, k) => {
  const s = t - 0.78; MINI.position.set(A[0], A[1] + 1.0 + Math.sin(t * 5) * 0.004, A[2]); MINI.rotation.set(Math.sin(t * 3) * 0.05, 0.08 + Math.sin(t * 1.3) * 0.08, Math.sin(t * 4) * 0.04);
  CUBES[0].position.set(A[0] + 0.035 + Math.sin(t * 2) * 0.006, A[1] + 0.99, A[2] - 0.05); CUBES[0].rotation.y = t;
  DROPS.forEach(d => { d.position.y = -5; });
  sailor.scale.setScalar(0.009); place(sailor, A, [0.01, 1.011, 0.004]); face(sailor); L.act(sailor, {face: 'happy', wave: 30 + 14 * Math.sin(t * 17)});
  const a = -0.2 - 0.9 * smooth(k), r = 0.3 - 0.04 * k;
  cam(A, [Math.sin(a) * r, 1.07, Math.cos(a) * r], [Math.sin(a) * r, 1.07, Math.cos(a) * r], [0, 1.0, 0], [0, 1.0, 0], 1);
}, {zoom: {start: 1.1}, focusOn: () => V(A, [0, 1.0, 0]), whipOut: 1, fade: 0});

// 3. "Britain needed a runway in mid-Atlantic": over the map; a toy plane runs out of range and tips over
S(2.4, 4.4, B, 'room', (t, k) => {
  const u = smooth(at(t, 2.6, 3.7)); TOY.position.set(B[0] + 0.55 - 0.5 * u, B[1] + 0.93 - (t > 3.75 ? 0.03 : 0), B[2] - 0.25 + 0.2 * u);
  TOY.rotation.set(t > 3.75 ? 0.9 * smooth(at(t, 3.75, 3.95)) : 0, Math.PI, t > 3.75 ? -0.5 * smooth(at(t, 3.75, 3.95)) : 0); TOY.updateMatrixWorld(true); { const tb = new THREE.Box3().setFromObject(TOY); if (tb.min.y < B[1] + 0.892) TOY.position.y += B[1] + 0.892 - tb.min.y; }
  place(gen1, B, [-1.4, 0, -1.1]); place(gen2, B, [1.5, 0, -1.2]); face(gen1, gen2);
  L.act(gen1, {face: 'smirk', lean: -3}); L.act(gen2, {face: t > 3.8 ? 'shock' : 'smirk', blink: t > 3.75 && t < 3.82});
  cam(B, [0.3, 2.7, 1.2], [0.1, 2.2, 0.9], [0.15, 0.88, -0.1], [0.0, 0.88, 0.05], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[3.6, 0.2, 0.3]]}, focusOn: () => V(B, [0.05, 0.9, 0])});
// 4. "So someone said: freeze one." the engineer raises an ice cube, frost drifts
S(4.4, 6.35, B, 'room', (t, k) => {
  place(eng, B, [-0.2, 0, 1.15]); place(gen1, B, [-1.4, 0, -1.1]); place(gen2, B, [1.5, 0, -1.2]); place(typist, B, [3.6, 0, -1.45]); face(eng, gen1, gen2, typist);
  const lift = smooth(at(t, 4.7, 5.2)); const hp = V(B, [0.18, 0.75 + 0.35 * lift, 1.3]); HELD.position.set(...hp); HELD.rotation.set(t * 0.6, t, 0);
  L.act(eng, {face: t > 5.45 ? 'happy' : 'smirk', blink: t > 5.42 && t < 5.5, reach: hp, tilt: 4 * lift});
  L.act(gen1, {face: 'smirk', tilt: -5}); L.act(gen2, {face: 'smirk', tilt: 6}); L.act(typist, {face: 'tired', tilt: 14 + 4 * Math.sin(t * 2), lean: 5});
  FROST.position.set(0, 0, 0);
  cam(B, [-0.7, 1.2, 3.0], [-0.35, 1.15, 2.6], [-0.1, 0.98, 1.1], [-0.05, 1.0, 1.1], smooth(k));
}, {zoom: {start: 1.05, punches: [[4.4, 0.18, 0.25], [5.45, 0.15, 0.3]]}, focusOn: t => V(B, [-0.1, 1.0, 1.15])});
// 5. "The generals said: sure." three generals, one asleep wakes on "sure"; pull back
S(6.35, 8.1, B, 'room', (t, k) => {
  place(gen1, B, [-0.5, 0, 1.25]); place(gen3, B, [0.0, 0, 1.45]); place(gen2, B, [0.5, 0, 1.25]); place(eng, B, [2.2, 0, 0.6]); face(gen1, gen2, gen3, eng);
  const yes = t > 7.3;
  L.act(gen1, {face: yes ? 'happy' : 'smirk', blink: t > 7.28 && t < 7.35, wave: yes ? 30 + 10 * Math.sin(t * 15) : undefined});
  L.act(gen2, {face: yes ? 'happy' : 'smirk', blink: t > 7.3 && t < 7.37, lean: yes ? 4 : 0});
  L.act(gen3, {face: yes ? 'shock' : 'tired', blink: t > 7.3 && t < 7.37, tilt: yes ? 0 : 12, bob: yes ? -20 : 0});
  L.act(eng, {face: 'happy', lean: -4});
  cam(B, [0.0, 1.15, 3.3], [0.0, 1.3, 4.6], [0.0, 1.05, 1.35], [0.0, 0.95, 1.2], smooth(at(t, 6.35, 7.6)));
}, {zoom: {start: 1.0, creep: 0.1, punches: [[7.3, 0.14, 0.25]]}, focusOn: () => V(B, [0, 1.0, 1.4]), whipOut: 1, fade: 0});

// 6. "The plan? Six hundred meters of floating ice": from a plane on deck, pull back to the whole ship
S(8.1, 10.6, C, 'sea', (t, k) => {
  HAB.position.set(C[0] + t * 0.4 - 4, C[1], C[2]); WAKE.forEach((w, i) => w.position.x = HAB.position.x - 19 - i * 6);
  GULLS.forEach((g, i) => { g.position.set(C[0] - 6 + i * 3 + t * 1.2, C[1] + 8 + Math.sin(t + i) * 0.5, C[2] + 6 - i); g.userData.flap(t); });
  const u = 1 - Math.pow(1 - smooth(k), 2);
  const hx = HAB.position.x - C[0];
  cam(C, [hx - 8, 4.4, 2.2], [hx - 30, 16, 34], [hx - 7.4, 3.6, 0.6], [hx, 2.0, 0], u);
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.05}, focusOn: () => V(C, [0, 2, 0])});
// 7. "with walls twelve meters thick": the ship cut open; the 12 m arrow grows
S(10.6, 12.95, C, 'sea', (t, k) => {
  DIM.scale.x = Math.max(0.001, smooth(at(t, 11.4, 11.9)));
  GULLS.forEach((g, i) => { g.position.set(C[0] - 4 + i * 2 + t * 0.8 - 8, C[1] + 11 + Math.sin(t + i) * 0.4, C[2] + 152 + i * 0.5); g.userData.flap(t); });
  cam(C, [0.0, 3.8, 169], [-0.3, 3.6, 168], [0.0, 2.0, 160.5], [-0.4, 2.2, 161], smooth(k));
}, {zoom: {start: 1.0, punches: [[10.6, 0.15, 0.25], [11.9, 0.18, 0.3]]}, focusOn: () => V(C, [-1.5, 2.4, 161]), whipOut: 1, fade: 0, dist: 2.2});

// 8. "They say Churchill first met a sample in his bathtub": orbit round the gentleman and the tub
S(12.95, 14.7, D, 'room', (t, k) => {
  place(gent, D, [-0.6, 0, -0.6]); face(gent);
  L.act(gent, {face: t > 13.9 ? 'shock' : 'smirk', blink: t > 13.87 && t < 13.94, lean: -6 * smooth(at(t, 13.9, 14.3)), tilt: 8});
  const a = -0.25 + 0.6 * smooth(k);
  cam(D, [-0.45 + Math.sin(a) * 3.1, 1.3, -1.0 + Math.cos(a) * 3.1], [-0.45 + Math.sin(a) * 2.9, 1.3, -1.0 + Math.cos(a) * 2.9], [-0.45, 0.85, -1.0], [-0.45, 0.85, -1.0], 1);
}, {whipIn: 1, zoom: {start: 1.0, punches: [[13.9, 0.18, 0.3]]}, focusOn: () => V(D, [-0.95, 1.1, -0.75])});
// 9. close on the ice in the tub, the duck in its helmet, cold mist
S(14.7, 16.25, D, 'room', (t, k) => {
  place(gent, D, [-1.2, 0, -0.5]); face(gent); L.act(gent, {face: 'shock', lean: -8});
  cam(D, [1.3, 1.4, 0.4], [1.1, 1.3, 0.1], [0.3, 0.65, -1.4], [0.25, 0.62, -1.4], smooth(k));
}, {zoom: {start: 1.0, punches: [[14.7, 0.15, 0.25], [15.5, 0.2, 0.3]]}, focusOn: () => V(D, [0.3, 0.62, -1.4]), whipOut: 1, fade: 0});

// 10. "A small test model survived a Canadian summer": drift over the lake to the block
S(16.25, 18.7, E, 'summer', (t, k) => {
  place(worker, E, [2.0 - 0.9, 1.0, 0.35]); face(worker); L.act(worker, {face: 'tired', wave: 20 + 25 * Math.sin(t * 9), tilt: -6});
  cam(E, [-2, 2.6, 11], [0.2, 2.0, 7.2], [2, 1.2, 0], [2, 1.0, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.12}, focusOn: () => V(E, [2, 1, 0])});
// 11. "on one horsepower of cooling": the little motor chugs; the worker fans himself
S(18.7, 21.35, E, 'summer', (t, k) => {
  place(worker, E, [2.45, 1.0, 0.45]); face(worker); L.act(worker, {face: t > 19.8 ? 'smirk' : 'tired', blink: t > 19.75 && t < 19.82, wave: 20 + 25 * Math.sin(t * 9), tilt: -6});
  const a = 0.5 - 0.7 * smooth(k);
  cam(E, [3.2 + Math.sin(a + 0.3) * 3.0, 1.75, 0.55 + Math.cos(a + 0.3) * 3.0], [3.2 + Math.sin(a + 0.3) * 2.7, 1.7, 0.55 + Math.cos(a + 0.3) * 2.7], [2.9, 1.25, 0.5], [3.0, 1.25, 0.5], 1);
}, {zoom: {start: 1.0, punches: [[18.7, 0.1, 0.25], [19.8, 0.12, 0.3]]}, focusOn: () => V(E, [3.2, 1.25, 0.55])});
// 12. "Pipes carried the cold through it.": the cut-open twin, cold dots run through the pipes
S(21.35, 23.05, E, 'summer', (t, k) => {
  COLD.forEach((c, i) => { const r = i % 3, ph = ((t * 0.5 + i / 24) % 1); c.position.set(-1.3 + ph * 2.6, PIPEPATH[r], 0.16); });
  cam(E, [8.0, 1.2, 6.2], [8.0, 0.95, 5.2], [8, 0.6, 3.5], [8, 0.55, 3.5], smooth(k));
}, {zoom: {start: 1.0, creep: 0.14, punches: [[21.35, 0.12, 0.25]]}, focusOn: () => V(E, [8, 0.55, 3.6]), whipOut: 1, fade: 0});

// 13. "The full ship would need far more.": the big ship, its deck packed with little motors (fly along)
const HAB2 = P.carrier(scene, V(C, [0, 0, -120]), 1, {planes: 0, motors: 39});
S(23.05, 25.05, C, 'sea', (t, k) => {
  GULLS.forEach((g, i) => { g.position.set(C[0] - 10 + i * 3 + t * 1.2 - 25, C[1] + 7 + Math.sin(t + i) * 0.5, C[2] - 114 - i); g.userData.flap(t); });
  cam(C, [-16, 5.2, -112], [6, 6.5, -113], [-10, 3.2, -120], [8, 3.0, -120], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[24.1, 0.15, 0.3]]}, focusOn: () => V(C, [0, 3, -120]), whipOut: 1, fade: 0});

// 14. "But plain ice cracks.": the plain block on the bench, cracks run
S(25.05, 26.25, F, 'room', (t, k) => {
  PLAIN.scale.set(1, 1, 1); PLAIN.position.y = F[1] + 1.06; PUDDLE.scale.set(0.2, 1, 0.2);
  CRACKS.forEach((c, i) => { c.scale.x = Math.max(0.001, smooth(at(t, 25.3 + i * 0.12, 25.5 + i * 0.12))); c.visible = true; });
  FUZZ.forEach(f => f.scale.y = 0.001); PYK.visible = false;
  place(eng, F, [-1.4, 0, 0.5]); face(eng); L.act(eng, {face: t > 25.6 ? 'shock' : 'smirk', blink: t > 25.55 && t < 25.62, lean: 5});
  cam(F, [-0.2, 1.35, 1.5], [-0.3, 1.28, 1.15], [-0.5, 1.02, -0.3], [-0.5, 1.02, -0.3], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[25.4, 0.2, 0.2]]}, focusOn: () => V(F, [-0.45, 1.06, -0.1])});
// 15. "And in summer, it melts.": under the heat lamp it shrinks into a puddle
S(26.25, 27.7, F, 'room', (t, k) => {
  const m = smooth(at(t, 26.3, 27.6)); PLAIN.scale.set(1 - 0.25 * m, 1 - 0.55 * m, 1 - 0.25 * m); PLAIN.position.y = F[1] + 0.88 + 0.18 * (1 - 0.55 * m);
  CRACKS.forEach(c => { c.visible = false; }); PUDDLE.scale.set(0.3 + 1.2 * m, 1, 0.3 + 1.0 * m); PYK.visible = false;
  place(eng, F, [-1.3, 0, 0.6]); face(eng); L.act(eng, {face: 'tired', tilt: -10, lean: 3});
  const a = 0.3 - 0.6 * smooth(k);
  cam(F, [-0.45 + Math.sin(a) * 1.6, 1.5, -0.3 + Math.cos(a) * 1.6], [-0.45 + Math.sin(a) * 1.5, 1.45, -0.3 + Math.cos(a) * 1.5], [-0.6, 1.05, -0.1], [-0.6, 1.05, -0.1], 1);
}, {zoom: {start: 1.0, creep: 0.12}, focusOn: () => V(F, [-0.45, 1.0, -0.3])});
// 16. "Here's the trick: sawdust.": the engineer holds up a sack of sawdust (stamp)
const SACK = P.sack(scene, V(F, [0, -9, 0]), 0.6, 'SAWDUST'); window.SACKP = SACK;
S(27.7, 29.4, F, 'room', (t, k) => {
  place(eng, F, [0.0, 0, 0.6]); face(eng);
  const lift = smooth(at(t, 28.6, 29.0)); const hp = V(F, [0.32, 0.95 + 0.4 * lift, 0.75]); SACK.position.set(hp[0], hp[1] - 0.15, hp[2] + 0.02); SACK.rotation.z = -0.2 * lift;
  L.act(eng, {face: t > 29.0 ? 'happy' : 'smirk', blink: t > 28.97 && t < 29.04, reach: hp, lean: -3 + 5 * lift});
  PLAIN.scale.set(0.75, 0.45, 0.75); PYK.visible = false;
  cam(F, [0.6, 1.3, 3.5], [0.4, 1.25, 3.0], [0.1, 1.0, 0.6], [0.1, 1.02, 0.6], smooth(k));
}, {zoom: {start: 1.0, punches: [[27.7, 0.15, 0.25], [29.0, 0.18, 0.25]]}, focusOn: () => V(F, [0.05, 1.0, 0.6]), fade: 0.15});
// 17. "Mix wood pulp into water, then freeze it.": the paddle stirs, the mix turns brown, then frost
S(29.4, 32.1, F, 'room', (t, k) => {
  PADDLE.rotation.y = t * 4; const b = smooth(at(t, 29.6, 30.8)), f = smooth(at(t, 31.3, 31.8));
  MIX.material.color.set('#a8c8d4').lerp(new THREE.Color('#b89a6a'), b).lerp(new THREE.Color('#e8f4fa'), f * 0.6);
  SWIRL.rotation.y = t * 2; SWIRL.position.set(F[0] + 1.6, 0, F[2] + 0.9); SWIRL.position.x -= F[0] + 1.6; SWIRL.position.z -= F[2] + 0.9; FRZMIST.visible = true;
  place(eng, F, [0.85, 0, 1.25]); face(eng); L.act(eng, {face: f > 0.5 ? 'happy' : 'smirk', blink: t > 31.28 && t < 31.35, reach: V(F, [1.6, 1.05, 0.9]), lean: 6});
  cam(F, [2.5, 1.5, 3.4], [2.2, 1.4, 3.0], [1.2, 0.8, 1.0], [1.25, 0.8, 1.0], smooth(k));
}, {zoom: {start: 1.0, punches: [[29.4, 0.12, 0.25], [31.3, 0.18, 0.25]]}, focusOn: () => V(F, [1.6, 0.6, 0.9])});
// 18. "The surface thaws into a fuzzy wooden coat that slows the melting.": side by side under the lamps; the fuzz grows
S(32.1, 35.75, F, 'room', (t, k) => {
  PYK.visible = true; const m = smooth(at(t, 32.2, 35.5));
  PLAIN.scale.set(0.75 - 0.25 * m, 0.45 - 0.25 * m, 0.75 - 0.25 * m); PLAIN.position.y = F[1] + 0.88 + 0.18 * PLAIN.scale.y; PUDDLE.scale.set(1.5 + 0.4 * m, 1, 1.3 + 0.3 * m);
  FUZZ.forEach((f, i) => { f.scale.y = Math.max(0.001, smooth(at(t, 32.6 + (i % 10) * 0.08, 33.4 + (i % 10) * 0.08))); });
  place(eng, F, [1.25, 0, 0.3]); face(eng); L.act(eng, {face: t > 34.2 ? 'happy' : 'smirk', blink: t > 34.17 && t < 34.24, lean: -6, tilt: -6});
  cam(F, [0.0, 1.4, 1.7], [0.3, 1.3, 1.1], [0.0, 1.02, -0.3], [0.4, 1.04, -0.3], smooth(k));
}, {zoom: {start: 1.0, creep: 0.2, punches: [[32.1, 0.12, 0.25], [33.3, 0.15, 0.35]]}, focusOn: t => V(F, [t < 33.3 ? 0 : 0.45, 1.06, -0.25])});
// 19. "The fibers fight cracks too.": macro, the crack runs and stops at a fibre
S(35.75, 37.55, F, 'room', (t, k) => {
  MCRACK.forEach((c, i) => { c.scale.x = i < 2 ? Math.max(0.001, smooth(at(t, 35.9 + i * 0.2, 36.1 + i * 0.2))) : 0.001; });
  STOP.scale.setScalar(1 + 0.25 * Math.max(0, Math.sin((t - 36.4) * 12)) * (t > 36.4 && t < 37 ? 1 : 0));
  const a = -0.35 + 0.5 * smooth(k);
  cam(F, [Math.sin(a) * 2.0, 0.95, 6 + Math.cos(a) * 2.0], [Math.sin(a) * 1.8, 0.95, 6 + Math.cos(a) * 1.8], [0, 0.8, 6], [0.1, 0.8, 6], 1);
}, {zoom: {start: 1.0, punches: [[36.4, 0.2, 0.25]]}, focusOn: () => V(F, [0, 0.8, 6.3]), whipOut: 1, fade: 0});

// 20. "In Quebec, a British commander showed the generals.": snow, château, generals with tea; the commander walks in
const genQ = (t, duck, faceQ) => {
  place(gen1, G, [-2.0, -duck * 0.75, -2.2]); place(gen3, G, [-1.2, -duck * 0.8, -2.25]); place(gen2, G, [-0.4, -duck * 0.7, -2.2]); face(gen1, gen2, gen3);
  for (const [m, i] of [[gen1, 0], [gen3, 1], [gen2, 2]]) L.act(m, {face: faceQ(i), lean: duck ? (i - 1) * 8 : 0, tilt: duck ? 10 : 0, blink: false});
};
S(37.55, 40.1, G, 'snow', (t, k) => {
  QPLAIN.visible = true; QPYK.visible = true; SHARDS.forEach(s => s.position.y = -9); FLASH.position.y = -9; BULLET.position.y = -9; SPARK.position.y = -9;
  CUPS.forEach((c, i) => c.position.set(G[0] - 2.0 + i * 0.8, G[1] + 0.84, G[2] - 1.4));
  genQ(t, 0, i => 'smirk');
  const w = smooth(at(t, 37.6, 39.4)); place(cmdr, G, [-2.8 + 1.9 * w, 0, -0.2]); face(cmdr);
  L.act(cmdr, {face: 'smirk', walk: w < 1 ? t * 9.5 : undefined, bob: w < 1 ? -Math.abs(Math.sin(t * 9.5)) * 16 : 0, aim: 30});
  cam(G, [-4.5, 3.5, 8], [-1.0, 1.9, 5.6], [-0.5, 1.2, -1.0], [0.6, 1.1, -0.6], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.1}, focusOn: () => V(G, [0, 1.1, -0.8])});
// 21. "He shot plain ice. It shattered.": flash, the plain block bursts into shards
S(40.1, 42.3, G, 'snow', (t, k) => {
  genQ(t, 0, i => t > 41.6 ? (i === 1 ? 'shock' : 'happy') : 'smirk');
  place(cmdr, G, [0.2, 0, -0.1]); face(cmdr); L.act(cmdr, {face: 'angry', aim: 0, lean: -4});
  const shot = 41.0; FLASH.position.set(...V(G, [0.78, 1.17, -0.1])); FLASH.scale.setScalar(t > shot && t < shot + 0.08 ? 1.6 : 0.001);
  const bt = at(t, shot, shot + 0.08); BULLET.position.set(...(t > shot && t < shot + 0.08 ? V(G, mix([0.8, 1.15, -0.1], [1.6, 1.0, 0], bt)) : [0, -9, 0]));
  const s = t - (shot + 0.08); QPLAIN.visible = s < 0;
  SHARDS.forEach(m => { if (s < 0) { m.position.y = -9; return; } const [vx, vy, vz] = m.userData.v; m.position.set(G[0] + 1.6 + vx * s, Math.max(G[1] + 0.05, G[1] + 1.0 + vy * s - 4.9 * s * s), G[2] + vz * s); m.rotation.set(...m.userData.r.map(r => r * s)); });
  cam(G, [0.6, 1.3, 4.6], [0.7, 1.25, 4.2], [0.55, 0.95, 0], [0.65, 0.95, 0], smooth(k));
}, {zoom: {start: 1.0, punches: [[40.1, 0.12, 0.25], [41.08, 0.2, 0.2]]}, focusOn: () => V(G, [0.6, 1.1, 0])});
// 22. "Then sawdust ice.": slow push on the pykrete block, the commander takes aim
S(42.3, 43.85, G, 'snow', (t, k) => {
  QPLAIN.visible = false; SHARDS.forEach(m => { m.position.y = G[1] + 0.05; });
  genQ(t, 0, i => 'smirk');
  place(cmdr, G, [0.9, 0, -0.1]); face(cmdr); L.act(cmdr, {face: 'angry', aim: 0, tilt: -4});
  FLASH.scale.setScalar(0.001); BULLET.position.y = -9;
  cam(G, [3.6, 1.15, 1.9], [3.3, 1.1, 1.35], [3.0, 1.0, 0], [3.0, 1.0, 0], smooth(k));
}, {zoom: {start: 1.0, creep: 0.25}, focusOn: () => V(G, [3.0, 1.0, 0]), fade: 0.1});
// 23. "the bullet bounced, and the generals ducked.": spark on the block, the bullet comes back, tea flies
S(43.85, 46.75, G, 'snow', (t, k) => {
  const shot = 44.2, hit = shot + 0.08, back = hit + 0.25;
  const duck = smooth(at(t, back - 0.05, back + 0.2));
  genQ(t, duck, i => t > hit ? 'shock' : 'smirk');
  place(cmdr, G, [0.9, 0, -0.1]); face(cmdr); L.act(cmdr, {face: t > hit ? 'shock' : 'angry', aim: t > hit ? -25 : 0, lean: t > hit ? -6 : 0, blink: t > hit && t < hit + 0.07});
  FLASH.position.set(...V(G, [1.48, 1.17, -0.1])); FLASH.scale.setScalar(t > shot && t < shot + 0.07 ? 1.5 : 0.001);
  SPARK.position.set(...V(G, [2.75, 1.05, 0.05])); SPARK.scale.setScalar(t > hit && t < hit + 0.12 ? 2 : 0.001);
  BULLET.position.set(...(t > shot && t < hit ? V(G, mix([1.5, 1.15, -0.1], [2.75, 1.05, 0], at(t, shot, hit))) : t >= hit && t < back + 0.1 ? V(G, mix([2.75, 1.05, 0], [-1.2, 1.5, -2.0], at(t, hit, back + 0.1))) : [0, -9, 0]));
  CUPS.forEach((c, i) => { const s = t - back; if (s < 0) { c.position.set(G[0] - 2.0 + i * 0.8, G[1] + 0.84, G[2] - 1.4); return; } c.position.set(G[0] - 2.0 + i * 0.8 + (i - 1) * 0.4 * s, Math.max(G[1] + 0.84, G[1] + 0.84 + 3 * s - 4.9 * s * s), G[2] - 1.4); c.rotation.z = s * 6 * (i - 1); });
  const a = smooth(k);
  cam(G, [0.6, 1.5, 4.2], [0.0, 1.4, 3.6], [0.2, 0.95, -1.0], [-0.6, 0.9, -1.5], a);
}, {zoom: {start: 1.0, punches: [[44.25, 0.15, 0.2], [44.55, -0.1, 0.3]]}, focusOn: () => V(G, [-0.6, 1.0, -1.6]), fade: 0});
// 24. "Diplomacy.": the generals peek over the table; one wears a teacup (stamp); hard cuts both sides
S(46.75, 47.6, G, 'snow', (t, k) => {
  genQ(t, 0.3, i => i === 1 ? 'shock' : 'down');
  CUPS.forEach((c, i) => c.position.set(G[0] - 2.0 + i * 0.8, G[1] + 0.84, G[2] - 1.4)); CUPS[1].position.set(G[0] - 1.2, gen3.position.y + gen3.geometry.parameters.height * 0.21, G[2] - 2.25); CUPS[1].rotation.set(0, 0, 0.3);
  cam(G, [-1.2, 1.1, 0.6], [-1.2, 1.1, 0.4], [-1.2, 0.85, -2], [-1.2, 0.85, -2], k);
}, {zoom: {start: 1.0, creep: 0.06}, focusOn: () => V(G, [-1.2, 1.0, -2.0]), fade: 0});

// 25. "So where's the ice fleet?": an empty sea; a single ice cube floats by; a gull sits on it
const LONE = P.iceBlock(scene, V(C, [100, 0.12, 0]), 0.5, 0.35, 0.5, 'ice'); const LG = P.gull(scene, V(C, [100, 0.45, 0]), 0.4, 0);
S(47.6, 48.85, C, 'sea', (t, k) => {
  LONE.position.set(C[0] + 100 + Math.sin(t) * 0.1, C[1] + 0.1 + Math.sin(t * 2) * 0.03, C[2]); LG.position.set(LONE.position.x, LONE.position.y + 0.3, LONE.position.z); LONE.rotation.y = t * 0.2;
  cam(C, [100.6, 0.9, 2.2], [103.5, 3.2, 9], [100, 0.3, 0], [100, 0.6, -2], 1 - Math.pow(1 - smooth(k), 2));
}, {zoom: {start: 1.0, creep: 0.05}, focusOn: () => V(C, [100, 0.3, 0]), fade: 0, dist: 1.1});
// 26. "Too expensive, and planes learned to fly farther.": a long-range plane flies over the empty ocean
const BIG = P.grp(scene, V(C, [0, 6, 100])); { const b = P.plane(BIG, [0, 0, 0], 2.2, '#5f6a58'); P.plane(BIG, [-1.8, 0.2, 0], 1.6, '#5f6a58').position.z = 1.6; }
S(48.85, 51.45, C, 'sea', (t, k) => {
  const u = at(t, 48.85, 51.45); BIG.position.set(C[0] - 14 + 28 * u, C[1] + 6 + Math.sin(t * 2) * 0.1, C[2] + 100); BIG.rotation.z = Math.sin(t * 1.5) * 0.05;
  GULLS.forEach((g, i) => { g.position.set(C[0] - 8 + i * 3 + t * 0.5 - 24, C[1] + 4 + Math.sin(t + i) * 0.4, C[2] + 104 + i * 0.4); g.userData.flap(t); });
  cam(C, [BIG.position.x - C[0] - 7, 7.5, 117], [BIG.position.x - C[0] - 5, 7, 114], [BIG.position.x - C[0] + 1, 5.6, 100], [BIG.position.x - C[0] + 2, 5.6, 100], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[50.1, 0.15, 0.3]]}, focusOn: () => [BIG.position.x, BIG.position.y, BIG.position.z], whipOut: 1, fade: 0});

// 27. "Engineers.": the engineer, proud, with his ice cube (orbit)
S(51.45, 52.85, F, 'room', (t, k) => {
  MESS.visible = false; PYK.visible = true;
  place(eng, F, [0.0, 0, 0.7]); face(eng); const hp = V(F, [0.3, 1.45, 0.85]); HELD.position.set(...hp); HELD.rotation.set(0, t, 0);
  L.act(eng, {face: 'smirk', reach: hp, lean: -5, tilt: 6});
  const a = -0.4 + 0.7 * smooth(k);
  cam(F, [Math.sin(a) * 2.1, 1.35, 0.7 + Math.cos(a) * 2.1], [Math.sin(a) * 1.9, 1.35, 0.7 + Math.cos(a) * 1.9], [0.05, 1.25, 0.7], [0.05, 1.25, 0.7], 1);
}, {whipIn: 1, zoom: {start: 1.0, punches: [[51.45, 0.15, 0.25]]}, focusOn: () => V(F, [0, 1.25, 0.7]), fade: 0});
// 28. "Masters of overthinking.": pull back: blueprints and ice-ship models everywhere (hard cut in)
S(52.85, 54.2, F, 'room', (t, k) => {
  MESS.visible = true; PYK.visible = true;
  place(eng, F, [0.0, 0, 0.7]); face(eng); HELD.position.y = -9;
  L.act(eng, {face: 'happy', wave: 30 + 14 * Math.sin(t * 15), lean: 3});
  cam(F, [0.0, 1.4, 1.9], [0.3, 2.9, 4.6], [0.0, 1.2, 0.7], [0.0, 0.8, 0.2], 1 - Math.pow(1 - smooth(k), 2));
}, {zoom: {start: 1.0, creep: 0.05}, focusOn: () => V(F, [0, 1.2, 0.7]), whipOut: 1, fade: 0});
// 29. "Honestly? The ice ship would have worked.": the ice ship sails at dusk, planes take off
S(54.2, SEC, C, 'dusk', (t, k) => {
  HAB.position.set(C[0] + t * 0.4 - 22, C[1], C[2]); WAKE.forEach((w, i) => w.position.x = HAB.position.x - 19 - i * 6);
  GULLS.forEach((g, i) => { g.position.set(HAB.position.x - 6 + i * 3 + t * 0.3 - 16, C[1] + 9 + Math.sin(t + i) * 0.5, C[2] + 8 - i); g.userData.flap(t); });
  const hx = HAB.position.x - C[0];
  cam(C, [hx + 15, 5.5, 19], [hx + 11, 4.8, 15], [hx - 2, 3, 0], [hx - 3, 3.2, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.15, punches: [[55.0, 0.12, 0.35]]}, focusOn: () => [HAB.position.x, 3, 0], dist: 1.6});

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.2, lines: [['ICE THAT', '#ffffff'], ['STOPS', '#ffffff'], ['BULLETS?', '#e6b543']]};
const STAMPS = [{t: 29.04, to: 30.4, text: 'SAWDUST', words: ['sawdust.']}, {t: 46.82, to: 47.6, text: 'DIPLOMACY', words: ['Diplomacy.']}];
const LABELS = [
  {from: 9.3, to: 10.5, text: '600 M', sub: 'LONG', at: () => V(C, [HAB.position.x - C[0] + 6, 3.2, 0])},
  {from: 11.9, to: 12.9, text: '12 M', sub: 'ICE WALL', at: () => V(C, [-2.9, 3.3, 162.15])},
  {from: 13.3, to: 14.6, text: 'THE PM', sub: '1942', at: () => gent.position.toArray().map((v, i) => i === 1 ? v + 0.55 : v)},
  {from: 16.9, to: 18.6, text: 'CANADA', sub: '1943', at: () => V(E, [2, 1.6, 0])},
  {from: 22.0, to: 23.0, text: 'COLD PIPES', sub: '', at: () => V(E, [8, 0.85, 3.6])},
  {from: 33.6, to: 35.6, text: 'PYKRETE', sub: 'ICE + SAWDUST', at: () => V(F, [0.45, 1.26, -0.3])},
  {from: 38.4, to: 40.0, text: 'QUEBEC', sub: '1943', at: () => V(G, [0, 3.2, -10])},
];
// words under the hook and the stamps are not shown as karaoke
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.5) skip.add(i); }); });
const groups = []; { let g = []; WORDS.forEach((w, i) => { if (skip.has(i)) { if (g.length) groups.push(g); g = []; return; } g.push(i); const end = /[.,?!:]$/.test(w.w); const gap = WORDS[i + 1] ? WORDS[i + 1].s - w.e : 9; if (end || g.length >= 3 || gap > 0.3) { groups.push(g); g = []; } }); if (g.length) groups.push(g); }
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
    g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(bx + tw / 2, by + (l.sub ? 130 : 80) * q); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 9 * q, 0, 7); g.fill();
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
  [['THEY FROZE', null], ['A WARSHIP', null]].forEach(([s], i) => { g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, H * 0.08 + i * size * 1.08);
    if (i === 0) { const w1 = g.measureText('THEY ').width, w = g.measureText(s).width; g.textAlign = 'left'; const x0 = W / 2 - w / 2; g.fillStyle = '#fff'; g.fillText('THEY ', x0, H * 0.08); g.fillStyle = '#e6b543'; g.fillText('FROZE', x0 + w1, H * 0.08); g.textAlign = 'center'; }
    else { g.fillStyle = '#fff'; g.fillText(s, W / 2, H * 0.08 + i * size * 1.08); } });
  g.translate(W / 2, H * 0.86); g.rotate(-0.05); g.font = PIX(Math.round(W * 0.075)); const w = g.measureText('HOW IT WORKS #20').width + 70, h = W * 0.13;
  g.fillStyle = '#cf3b2c'; g.fillRect(-w / 2, -h / 2, w, h); g.lineWidth = 9; g.strokeStyle = '#fff'; g.strokeRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24);
  g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('HOW IT WORKS #', -40, 6); g.font = FONT(Math.round(W * 0.075)); g.textAlign = 'left'; g.fillText('20', w / 2 - 190, 6); g.restore();
}

window.SHOTS = shots.map(s => [s.from, s.to]);
L.play({seconds: SEC, shots, captions: [], overlay, world(t) { P.tickers.forEach(f => f(t)); SMOKE.position.y = (t * 0.4) % 1.2; HEAT.position.y = Math.sin(t * 2) * 0.1; BATHMIST.position.y = Math.sin(t) * 0.05; FROST.position.y = Math.sin(t * 1.5) * 0.05; }});
