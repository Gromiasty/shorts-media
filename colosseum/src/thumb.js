// How It Works #21: The Stadium Built on a Lake (the Colosseum), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
const L = makeLook(Object.assign({bg: '#cfe3ee', fog: '#d8e6ee', fogDensity: 0.009, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 21},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 53.7;
const ws = i => WORDS[i].s, we = i => WORDS[i].e;

// ---------- light: one sun that follows the set being filmed ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#7c8a6a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 60}); sun.shadow.bias = -0.0008;
const ENV = {
  day:    {bg: '#bfe0f2', fog: '#d4e8f2', sky: '#fff6e4', gnd: '#7c8a6a', hi: 1.0, sun: '#ffe9c4', si: 1.35},
  warm:   {bg: '#cfe3ee', fog: '#e4e2d6', sky: '#fff3df', gnd: '#8a7a64', hi: 1.0, sun: '#ffe2b0', si: 1.4},
  room:   {bg: '#e9dcc4', fog: '#eadbc0', sky: '#fff3df', gnd: '#8a7a64', hi: 1.05, sun: '#ffe7c2', si: 1.0},
  night:  {bg: '#2c3556', fog: '#38406a', sky: '#8a96c8', gnd: '#3a3a50', hi: 0.7, sun: '#c8d4ff', si: 0.5},
  dusk:   {bg: '#f2c48e', fog: '#f0cfa4', sky: '#ffe2c0', gnd: '#7a6a7a', hi: 0.95, sun: '#ffb070', si: 1.4},
};
function env(name, o, sunOff = [6, 11, 8]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const ground = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-Math.PI / 2, 0, 0], false);
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];

// ---------- materials ----------
const TRAV = '#e8dbbc', BRICK = '#b8573a', TUFA = '#cdb874', PUMICE = '#dcdcd4', CONC = '#9b9a94', MUD = '#7a5a3c';
const travTex = tex(512, 512, (g, w, h) => { g.fillStyle = TRAV; g.fillRect(0, 0, w, h); brush(g, w, h, '#f4ead2', 50, 50, 0.35); brush(g, w, h, '#d6c6a2', 40, 40, 0.3); for (let i = 0; i < 70; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 10 + rnd() * 18, y, 2, 'rgba(150,120,80,0.35)'); } for (let y = 0; y < h; y += 128) line(g, 0, y, w, y, 3, 'rgba(120,95,60,0.5)'); for (let y = 0; y < h; y += 128) for (let x = (y / 128 % 2) * 128; x < w; x += 256) line(g, x, y, x, y + 128, 3, 'rgba(120,95,60,0.5)'); }, [1, 1]);
const brickTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d9c6a4'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = ((y / 32) % 2) * 32; x < w; x += 64) { g.fillStyle = ['#b8573a', '#a84a30', '#c4653f'][(x + y) % 3]; g.fillRect(x + 2, y + 2, 60, 28); } }, [1, 1]);
const tufaTex = tex(512, 512, (g, w, h) => { g.fillStyle = TUFA; g.fillRect(0, 0, w, h); brush(g, w, h, '#dccb8a', 40, 50, 0.4); for (let i = 0; i < 200; i++) { g.fillStyle = 'rgba(120,100,50,0.35)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 4, 0, 7); g.fill(); } }, [1, 1]);
const pumTex = tex(512, 512, (g, w, h) => { g.fillStyle = PUMICE; g.fillRect(0, 0, w, h); brush(g, w, h, '#eeeee8', 40, 50, 0.4); for (let i = 0; i < 420; i++) { g.fillStyle = 'rgba(110,110,105,0.45)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1.5 + rnd() * 5, 0, 7); g.fill(); } }, [1, 1]);
const concTex = tex(512, 512, (g, w, h) => { g.fillStyle = CONC; g.fillRect(0, 0, w, h); brush(g, w, h, '#b0afa8', 50, 50, 0.4); for (let i = 0; i < 300; i++) { g.fillStyle = ['#7d7b74', '#c2c0b8', '#8f8a7c'][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 3 + rnd() * 7, 0, 7); g.fill(); } }, [1, 1]);
const mudTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = MUD; g.fillRect(0, 0, w, h); brush(g, w, h, '#8a6a48', 120, 80, 0.45); brush(g, w, h, '#664a30', 90, 70, 0.4); for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 20 + rnd() * 30, y + rnd() * 8, 3, 'rgba(60,40,25,0.45)'); } }, [8, 8]);
const grassTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#8fae5e'; g.fillRect(0, 0, w, h); brush(g, w, h, '#9fbe6a', 120, 70, 0.4); brush(g, w, h, '#7a9a50', 90, 60, 0.35); for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 3, y - 14, 2, 'rgba(70,100,40,0.5)'); } }, [10, 10]);
const waterTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#4f9ac4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#6fb0d4', 100, 60, 0.4); for (let i = 0; i < 120; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + 24, y, 3, 'rgba(255,255,255,0.6)'); } }, [3, 3]);
const paveTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#cbbd9d'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 96) for (let x = ((y / 96) % 2) * 64; x < w; x += 128) { g.fillStyle = ['#d6c9aa', '#c2b392', '#cfc2a0'][(x + y) % 3]; g.fillRect(x + 3, y + 3, 122, 90); } }, [6, 6]);
P.tickers.push(t => { waterTex.offset.set(t * 0.01, t * 0.004); });
const M_TRAV = paint({map: travTex}), M_BRICK = paint({map: brickTex}), M_TUFA = paint({map: tufaTex}), M_PUM = paint({map: pumTex}), M_CONC = paint({map: concTex});
const M_MUD = paint({map: mudTex, roughness: 0.6}), M_GRASS = paint({map: grassTex}), M_WATER = paint({map: waterTex, roughness: 0.3}), M_PAVE = paint({map: paveTex});
L.wet(M_MUD, 0, {puddles: 0.45, size: 1.4, shine: 0.8, ripple: 0.6});

// ---------- the Colosseum (whole building, 1 unit = 10 m) ----------
const arcadeTex = tex(512, 256, (g, w, h) => {
  g.fillStyle = TRAV; g.fillRect(0, 0, w, h); brush(g, w, h, '#f2e6c8', 20, 40, 0.3);
  for (const cx of [128, 384]) {
    g.fillStyle = '#4a3c30'; g.beginPath(); g.moveTo(cx - 62, h); g.lineTo(cx - 62, 110); g.arc(cx, 110, 62, Math.PI, 0); g.lineTo(cx + 62, h); g.fill();
    g.fillStyle = '#6a5848'; g.beginPath(); g.moveTo(cx - 40, h); g.lineTo(cx - 40, 120); g.arc(cx, 120, 40, Math.PI, 0); g.lineTo(cx + 40, h); g.fill();
    line(g, cx - 62, h, cx - 62, 110, 5); line(g, cx + 62, h, cx + 62, 110, 5);
    g.lineWidth = 5; g.strokeStyle = '#43291c'; g.beginPath(); g.arc(cx, 110, 62, Math.PI, 0); g.stroke();
  }
  for (const x of [0, 256, 512]) { g.fillStyle = '#f4ead2'; g.fillRect(x - 14, 0, 28, h); line(g, x - 14, 0, x - 14, h, 3); line(g, x + 14, 0, x + 14, h, 3); }
  g.fillStyle = '#d9caa6'; g.fillRect(0, 0, w, 26); line(g, 0, 26, w, 26, 5); line(g, 0, 2, w, 2, 4);
}, [40, 1]);
const atticTex = tex(512, 256, (g, w, h) => {
  g.fillStyle = TRAV; g.fillRect(0, 0, w, h); brush(g, w, h, '#f2e6c8', 20, 40, 0.3);
  for (const cx of [128, 384]) { g.fillStyle = '#4a3c30'; g.fillRect(cx - 26, 120, 52, 44); line(g, cx - 26, 120, cx + 26, 120, 4); }
  for (const x of [0, 256, 512]) { g.fillStyle = '#f4ead2'; g.fillRect(x - 12, 0, 24, h); line(g, x - 12, 0, x - 12, h, 3); line(g, x + 12, 0, x + 12, h, 3); }
  g.fillStyle = '#d9caa6'; g.fillRect(0, 0, w, 30); line(g, 0, 30, w, 30, 5);
}, [40, 1]);
const seatTex = tex(256, 512, (g, w, h) => { for (let y = 0; y < h; y += 16) { g.fillStyle = (y / 16) % 2 ? '#e9e1cf' : '#cfc3a8'; g.fillRect(0, y, w, 16); } for (const y of [170, 340]) { g.fillStyle = '#b8a888'; g.fillRect(0, y, w, 14); } for (const x of [0, 128]) { g.fillStyle = '#b8a888'; g.fillRect(x, 0, 10, h); } }, [24, 1]);
const sandTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#e3c48a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#ecd29c', 40, 50, 0.45); });
const TIERS = [[0, 1.05, arcadeTex], [1.05, 1.15, arcadeTex], [2.2, 1.15, arcadeTex], [3.35, 1.45, atticTex]];
function colosseum(parent, atp, s = 1) {
  const g = grp(parent, atp, [0, 0, 0], s); g.userData.tiers = [];
  const A = 9.4, B = 7.8;
  TIERS.forEach(([y0, hh, t], i) => {
    const tg = grp(g, [0, y0, 0]); g.userData.tiers.push(tg);
    const out = mesh(tg, new THREE.CylinderGeometry(1, 1, hh, 160, 1, true), paint({map: t, side: THREE.DoubleSide}), [0, hh / 2, 0]); out.scale.set(A, 1, B);
    const inn = mesh(tg, new THREE.CylinderGeometry(1, 1, hh, 80, 1, true), mat('collInner', {color: '#d8c9a6', side: THREE.DoubleSide}), [0, hh / 2, 0]); inn.scale.set(A * 0.95, 1, B * 0.94);
    const top = mesh(tg, new THREE.RingGeometry(0.95, 1.0, 160, 1), mat('collTop', {color: '#e2d4b2', side: THREE.DoubleSide}), [0, hh, 0], [-Math.PI / 2, 0, 0]); top.scale.set(A, B, 1);
  });
  const cav = mesh(g, new THREE.CylinderGeometry(1, 0.5, 3.6, 120, 1, true), paint({map: seatTex, side: THREE.DoubleSide}), [0, 2.1, 0]); cav.scale.set(A * 0.94, 1, B * 0.93); g.userData.cav = cav;
  const ar = mesh(g, new THREE.CircleGeometry(1, 64), paint({map: sandTex}), [0, 0.32, 0], [-Math.PI / 2, 0, 0], false); ar.scale.set(A * 0.48, B * 0.36, 1); g.userData.arena = ar;
  const pod = mesh(g, new THREE.CylinderGeometry(1, 1, 0.32, 80, 1, true), mat('podium', {color: '#c9b98f', side: THREE.DoubleSide}), [0, 0.16, 0]); pod.scale.set(A * 0.48, 1, B * 0.36);
  // awning masts on the attic and little banners
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; cyl(g, 0.025, 0.025, 0.6, mat('mast', {color: '#7a5a3a'}), [Math.cos(a) * A * 1.0, 5.1, Math.sin(a) * B * 1.0], [0, 0, 0], 5); }
  return g;
}
// a tiny yellow toy duck (the hook's victim)
function duck(parent, atp, s = 1) {
  const g = grp(parent, atp, [0, 0, 0], s); const y = mat('duck', {color: '#ffd23a', emissive: '#ffb800', emissiveIntensity: 0.15});
  ball(g, 0.5, y, [0, 0.45, 0], 18).scale.set(1.3, 0.85, 1); ball(g, 0.32, y, [0.42, 0.98, 0], 16);
  cyl(g, 0.0, 0.13, 0.28, mat('beak', {color: '#f07a2a'}), [0.8, 0.94, 0], [0, 0, -Math.PI / 2], 10);
  for (const z of [-0.14, 0.14]) ball(g, 0.055, mat('eye', {color: '#1d1a1c'}), [0.66, 1.08, z], 8);
  ball(g, 0.22, y, [-0.62, 0.72, 0], 10).scale.set(1, 0.6, 0.8);
  return g;
}

// ---------- people ----------
const TUNIC = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null};
const nero = L.person({...TUNIC, seed: 31, top: '#7a2d7a', topShade: '#5c1f5c', collar: '#e3b84a', belt: '#e3b84a', hair: '#c9772a', face: 'smirk', cap: {type: 'laurel'}}, [0, 0, 0], 1.7);
const vesp = L.person({...TUNIC, seed: 32, top: '#f1ece0', topShade: '#d4cdbd', belt: '#b23a2f', collar: '#b23a2f', hair: '#9a9a9a', face: 'smirk', cap: {type: 'laurel', color: '#4f7f2a'}}, [0, 0, 0], 1.74);
const eng = L.person({...TUNIC, seed: 33, top: '#b5482f', topShade: '#8f3423', belt: '#5a3a20', hair: '#2b211c', face: 'happy'}, [0, 0, 0], 1.72);
const w1 = L.person({...TUNIC, seed: 34, top: '#a08560', topShade: '#7e6646', belt: '#5a3a20', hair: '#3a2a20', face: 'tired'}, [0, 0, 0], 1.7);
const w2 = L.person({...TUNIC, seed: 35, top: '#6f8a5a', topShade: '#556c44', belt: '#4a3a24', hair: '#6a4a2a', face: 'happy', mustache: '#4a3424'}, [0, 0, 0], 1.66);
const w3 = L.person({...TUNIC, seed: 36, top: '#5a7aa0', topShade: '#445e80', belt: '#4a3a24', hair: '#1f1a18', face: 'smirk'}, [0, 0, 0], 1.76);
const med1 = L.person({...TUNIC, seed: 37, top: '#6a5a3a', topShade: '#4f4229', belt: '#3a2a1a', hair: '#3a2a20', face: 'smirk', cap: {type: 'hood', color: '#7a4a2a'}}, [0, 0, 0], 1.68);
const med2 = L.person({...TUNIC, seed: 38, top: '#4f6a6a', topShade: '#3a5050', belt: '#3a2a1a', hair: '#6a6a6a', face: 'happy', cap: {type: 'hood', color: '#5a5a62'}}, [0, 0, 0], 1.62);
const c1 = L.person({...TUNIC, seed: 39, top: '#d9a03a', topShade: '#b8842a', belt: '#6a4a2a', hair: '#2b211c', face: 'happy', holding: 'basket'}, [0, 0, 0], 1.64);
const c2 = L.person({...TUNIC, seed: 40, top: '#3a8a7a', topShade: '#2a6a5c', belt: '#6a4a2a', hair: '#8a4a2a', face: 'happy'}, [0, 0, 0], 1.72);
const c3 = L.person({...TUNIC, seed: 41, top: '#c96a8a', topShade: '#a8506c', belt: '#6a4a2a', hair: '#3a2a20', face: 'smirk'}, [0, 0, 0], 1.58);
const sen = L.person({...TUNIC, seed: 42, top: '#f4f1ea', topShade: '#d8d2dc', collar: '#7a2d7a', belt: '#7a2d7a', hair: '#d0d0d0', face: 'smirk'}, [0, 0, 0], 1.7);
const ALL = [nero, vesp, eng, w1, w2, w3, med1, med2, c1, c2, c3, sen];
const NAMES = new Map([[nero, 'nero'], [vesp, 'vesp'], [eng, 'eng'], [w1, 'w1'], [w2, 'w2'], [w3, 'w3'], [med1, 'med1'], [med2, 'med2'], [c1, 'c1'], [c2, 'c2'], [c3, 'c3'], [sen, 'sen']]);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];   // props parked between shots
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); };
const park = o => { const y = o.position.y; MOVERS.push(() => { o.position.y = -60; }); return o; };

// ---------- background helpers ----------
function stonePine(parent, atp, s = 1) {    // Italian umbrella pine
  const g = grp(parent, atp, [0, rnd() * 6, 0], s);
  cyl(g, 0.1, 0.16, 2.6, mat('bark', {color: '#6b4a32'}), [0, 1.3, 0], [0, 0, 0.08], 8);
  const c = ball(g, 1.3, mat('umb', {color: '#4f7a42'}), [0.15, 2.9, 0], 14); c.scale.set(1.2, 0.42, 1.1);
  const c2 = ball(g, 0.9, mat('umb2', {color: '#5f8a4e'}), [-0.3, 3.15, 0.2], 12); c2.scale.set(1.2, 0.4, 1.1);
  return g;
}
function cypress(parent, atp, s = 1) { const g = grp(parent, atp, [0, 0, 0], s); cyl(g, 0.06, 0.08, 0.5, mat('bark', {}), [0, 0.25, 0], [0, 0, 0], 6); const c = ball(g, 0.45, mat('cyp', {color: '#3f6a3a'}), [0, 1.7, 0], 10); c.scale.set(1, 3.2, 1); return g; }
function house(parent, atp, w = 2, h = 1.6, d = 1.6, ry = 0, wall = '#e9c99a') {
  const g = grp(parent, atp, [0, ry, 0]);
  rb(g, w, h, d, mat('wall' + wall, {color: wall}), [0, h / 2, 0], 0.04);
  const roof = mesh(g, new THREE.CylinderGeometry(0.01, 1, 0.6, 4, 1), mat('roof', {color: '#c25a3a'}), [0, h + 0.3, 0], [0, Math.PI / 4, 0]); roof.scale.set(w * 0.75, 1, d * 0.75);
  for (const x of [-w * 0.25, w * 0.25]) rb(g, 0.28, 0.36, 0.04, mat('win', {color: '#4a3c30'}), [x, h * 0.62, d / 2 + 0.01], 0.01);
  return g;
}
function hills(parent, atp, n = 7, r = 30, colour = '#a9b98a') { for (let i = 0; i < n; i++) { const a = -0.5 + i / (n - 1) * 1.6; const h = ball(parent, 6 + rnd() * 5, mat('hill' + colour, {color: colour}), [atp[0] + Math.sin(a) * r, atp[1] - 3, atp[2] - Math.cos(a) * r], 12); h.scale.set(1.6, 0.55, 1); } }
function amphora(parent, atp, s = 1) { const g = grp(parent, atp, [0, 0, 0], s); const m = mat('amph', {color: '#c0703a'}); ball(g, 0.18, m, [0, 0.3, 0], 12).scale.set(1, 1.5, 1); cyl(g, 0.05, 0.07, 0.16, m, [0, 0.58, 0], [0, 0, 0], 10); cyl(g, 0.06, 0.0, 0.12, m, [0, 0.06, 0], [0, 0, 0], 10); return g; }
function frog(parent, atp, s = 1) { const g = grp(parent, atp, [0, rnd() * 6, 0], s); const m = mat('frog', {color: '#5a9a3a'}); ball(g, 0.12, m, [0, 0.08, 0], 10).scale.set(1.3, 0.7, 1); for (const z of [-0.05, 0.05]) { ball(g, 0.035, m, [0.08, 0.15, z], 8); ball(g, 0.015, mat('eye', {}), [0.1, 0.17, z], 6); } return g; }
function scaffold(parent, atp, w = 3, h = 4, ry = 0) { const g = grp(parent, atp, [0, ry, 0]); const m = mat('pole', {color: '#8a6a42'}); for (const x of [-w / 2, 0, w / 2]) cyl(g, 0.05, 0.05, h, m, [x, h / 2, 0], [0, 0, 0], 6); for (let y = 1; y < h; y += 1.2) { rb(g, w + 0.3, 0.06, 0.5, mat('plank', {color: '#b08a5a'}), [0, y, 0.1], 0.01); } return g; }
function crane(parent, atp, s = 1, ry = 0) {   // a Roman treadwheel crane: two legs, a boom, a wheel and a rope
  const g = grp(parent, atp, [0, ry, 0], s); const m = mat('wood', {color: '#9a6a3e'});
  cyl(g, 0.08, 0.1, 4.4, m, [0, 2.1, -0.4], [0.35, 0, 0], 8); cyl(g, 0.08, 0.1, 4.4, m, [0, 2.1, 0.4], [-0.35, 0, 0], 8);
  cyl(g, 0.07, 0.07, 3.4, m, [0.9, 3.4, 0], [0, 0, -0.75], 8);
  const wheel = mesh(g, new THREE.TorusGeometry(0.9, 0.07, 6, 28), m, [-0.6, 1.0, 0]); for (let i = 0; i < 4; i++) cyl(wheel, 0.03, 0.03, 1.8, m, [0, 0, 0], [0, 0, i * Math.PI / 4], 5);
  g.userData.wheel = wheel; g.userData.tip = [2.1, 4.6, 0];
  const rope = cyl(g, 0.015, 0.015, 1, mat('rope', {color: '#d9c49a'}), [2.1, 4.1, 0], [0, 0, 0], 5); g.userData.rope = rope;
  return g;
}
function setRope(cr, endY) { const r = cr.userData.rope, top = cr.userData.tip[1]; const len = Math.max(0.05, top - endY); r.scale.y = len; r.position.y = top - len / 2; }

// ======================= SET A: Nero's lake (hook, Nero, the drain) =======================
const A = [0, 0, 0];
const LAKE = [7, 5];   // lake ellipse radii
{
  const shp = new THREE.Shape(); shp.moveTo(-60, -60); shp.lineTo(60, -60); shp.lineTo(60, 60); shp.lineTo(-60, 60); shp.lineTo(-60, -60);
  const hole = new THREE.Path(); hole.absellipse(0, 0, LAKE[0], LAKE[1], 0, Math.PI * 2, true); shp.holes.push(hole);
  mesh(scene, new THREE.ShapeGeometry(shp, 64), M_GRASS, V(A, [0, 0, 0]), [-Math.PI / 2, 0, 0], false);
  const bank = mesh(scene, new THREE.CylinderGeometry(1, 0.86, 1.2, 96, 1, true), paint({map: mudTex, side: THREE.DoubleSide}), V(A, [0, -0.6, 0])); bank.scale.set(LAKE[0], 1, LAKE[1]);
  const bed = mesh(scene, new THREE.CircleGeometry(1, 64), M_MUD, V(A, [0, -1.19, 0]), [-Math.PI / 2, 0, 0], false); bed.scale.set(LAKE[0] * 0.86, LAKE[1] * 0.86, 1);
  // a path, the villa colonnade, trees, hills, Rome in the distance
  for (let i = 0; i < 9; i++) { cyl(scene, 0.16, 0.18, 2.6, mat('col', {color: '#f2ead8'}), V(A, [-5 + i * 1.25, 1.3, -7.4]), [0, 0, 0], 14); }
  rb(scene, 11.5, 0.4, 1.4, mat('entab', {color: '#efe4cc'}), V(A, [0, 2.8, -7.6]), 0.05);
  const r = mesh(scene, new THREE.CylinderGeometry(0.01, 1, 0.8, 4, 1), mat('roof', {color: '#c25a3a'}), V(A, [0, 3.4, -7.6]), [0, Math.PI / 4, 0]); r.scale.set(8.2, 1, 1.1);
  rb(scene, 12, 3.2, 0.3, mat('villaWall', {color: '#e9c99a'}), V(A, [0, 1.6, -8.4]), 0.04);
  for (const [x, z] of [[-9, -3], [9.5, -2], [-10, 4], [10, 5], [-6.5, -6.5], [7, -6.8]]) stonePine(scene, V(A, [x, 0, z]), 1.1);
  for (const [x, z] of [[-8.2, -6], [8.3, -6.2], [-11, 0], [11, 1]]) cypress(scene, V(A, [x, 0, z]), 1.1);
  for (let i = 0; i < 6; i++) house(scene, V(A, [-16 + i * 6.5, 0, -16 - rnd() * 4]), 2.5, 1.8 + rnd(), 2, rnd() * 0.5);
  hills(scene, V(A, [0, 0, -10]), 7, 34);
  for (let i = 0; i < 5; i++) P.cloud(scene, V(A, [-18 + i * 9, 13 + rnd() * 3, -30]), 1.6);
  // Nero's sign by the water
  const signTex = sign([["NERO'S", '#7a2d7a', 92], ['PRIVATE LAKE', '#2a2320', 70]], {w: 768, h: 320});
  window.SIGN = grp(scene, V(A, [-3.4, 0, 4.7]), [0, 0.25, 0]);
  cyl(SIGN, 0.05, 0.05, 1.5, mat('post', {color: '#7a5a3a'}), [0, 0.75, 0], [0, 0, 0], 6);
  panel(SIGN, signTex, 1.6, 0.67, [0, 1.55, 0.03]);
  window.SWANS = [0, 1, 2].map(i => { const g = grp(scene, V(A, [2 + i * 1.3, -0.12, 1 - i])); const m = mat('swan', {color: '#ffffff'}); ball(g, 0.22, m, [0, 0.12, 0], 12).scale.set(1.4, 0.7, 0.9); cyl(g, 0.04, 0.04, 0.38, m, [0.2, 0.36, 0], [0, 0, -0.3], 6); ball(g, 0.06, m, [0.27, 0.55, 0], 8); cyl(g, 0.0, 0.03, 0.08, mat('beak', {}), [0.35, 0.55, 0], [0, 0, -Math.PI / 2], 6); return g; });
  window.BOAT = grp(scene, V(A, [-1.6, -0.1, 1.2]), [0, 0.6, 0]);
  { const b = rb(BOAT, 1.9, 0.32, 0.8, mat('boat', {color: '#a0522d'}), [0, 0.1, 0], 0.12); rb(BOAT, 1.7, 0.05, 0.7, mat('boatIn', {color: '#d9a066'}), [0, 0.27, 0], 0.02);
    const can = mesh(BOAT, new THREE.PlaneGeometry(1.2, 0.8), mat('canopy', {color: '#7a2d7a', side: THREE.DoubleSide}), [0.3, 1.9, 0], [-Math.PI / 2, 0, 0]); for (const [x, z] of [[-0.25, -0.35], [-0.25, 0.35], [0.85, -0.35], [0.85, 0.35]]) cyl(BOAT, 0.025, 0.025, 1.6, mat('gold', {color: '#e3b84a'}), [x, 1.1, z], [0, 0, 0], 6); }
}
const WATER = mesh(scene, new THREE.CircleGeometry(1, 64), M_WATER, V(A, [0, -0.12, 0]), [-Math.PI / 2, 0, 0], false); WATER.scale.set(LAKE[0], LAKE[1], 1);
function lakeLevel(u) {   // u = 0 full lake, 1 drained
  const y = -0.12 - 1.0 * u, k = 1 - 0.14 * ((y + 0) / -1.2); WATER.position.y = A[1] + y; WATER.scale.set(LAKE[0] * k, LAKE[1] * k, 1); WATER.visible = u < 0.98;
}
const POP = colosseum(scene, V(A, [0, -0.1, -0.5]), 0.3);
const SPLASH = Array.from({length: 26}, (_, i) => { const m = ball(scene, 0.07 + rnd() * 0.06, mat('splash', {color: '#cfeaf8', emissive: '#a8d8f0', emissiveIntensity: 0.3}), V(A, [0, -9, 0]), 8); m.userData.v = [Math.cos(i / 26 * 6.28) * (1.4 + rnd()), 2.6 + rnd() * 1.6, Math.sin(i / 26 * 6.28) * (1.0 + rnd())]; return m; });
const DUCK = duck(scene, V(A, [0, -9, 0]), 0.75);

// ======================= SET B: the drained lakebed (mud, sinking block, the ring) =======================
const B = [300, 0, 0];
{
  ground(B, 140, 140, M_MUD);
  for (let i = 0; i < 9; i++) house(scene, V(B, [-22 + i * 5.5, 0, -24 - rnd() * 4]), 2.4, 1.8 + rnd() * 1.4, 2, rnd() * 0.5, ['#e9c99a', '#f0dcc0', '#dcb48a'][i % 3]);
  hills(scene, V(B, [0, 0, -16]), 8, 40, '#9fb084');
  for (const [x, z] of [[-12, -10], [13, -11], [-16, -2], [16, 0], [-9, -16], [10, -17]]) stonePine(scene, V(B, [x, 0, z]), 1.3);
  for (let i = 0; i < 4; i++) P.cloud(scene, V(B, [-16 + i * 10, 12 + rnd() * 3, -75]), 1.7);
  // wooden planks across the mud, stakes and string marking the ellipse, carts, tools
  for (let i = 0; i < 7; i++) rb(scene, 0.5, 0.06, 2.2, mat('plank', {color: '#b08a5a'}), V(B, [-3 + i * 0.05, 0.03, 3.5 - i * 2.1]), 0.01, [0, 0.1 * Math.sin(i), 0]);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; cyl(scene, 0.04, 0.04, 0.7, mat('stake', {color: '#8a6a42'}), V(B, [Math.cos(a) * 9.4, 0.35, -6 + Math.sin(a) * 7.8]), [0, 0, 0], 6); }
  P.crate(scene, V(B, [4.5, 0, 1.2]), 1, 0.3); P.barrel(scene, V(B, [5.3, 0, 0.6]), 1); P.bucket(scene, V(B, [3.8, 0, 2.0]), 1, '#8a8a84');
  for (let i = 0; i < 5; i++) P.rock(scene, V(B, [-6 + rnd() * 12, 0.05, -2 + rnd() * 6]), 0.6 + rnd() * 0.5);
  window.FROGS = [0, 1, 2].map(i => frog(scene, V(B, [-1.8 + i * 1.6, 0, 2.2 - i * 0.6]), 1.2));
  window.CRANE_B = crane(scene, V(B, [3.2, 0, -1.4]), 1, Math.PI);
  // the bleacher full of people (for "fifty thousand people")
  window.BLEACH = grp(scene, V(B, [-4.5, 0, -3.5]), [0, 0.35, 0]);
  { const m = mat('wood', {}); for (let r = 0; r < 4; r++) rb(BLEACH, 3.6, 0.12, 0.5, m, [0, 0.4 + r * 0.45, -r * 0.5], 0.02); for (const x of [-1.7, 1.7]) for (let r = 0; r < 4; r++) cyl(BLEACH, 0.05, 0.05, 0.4 + r * 0.45, m, [x, (0.4 + r * 0.45) / 2, -r * 0.5], [0, 0, 0], 6);
    const cols = ['#d9a03a', '#3a8a7a', '#c96a8a', '#5a7aa0', '#a08560', '#f1ece0'];
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = -1.45 + i * 0.58, y = 0.46 + r * 0.45, z = -r * 0.5; cyl(BLEACH, 0.11, 0.13, 0.34, mat('crowd' + (i + r) % 6, {color: cols[(i + r) % 6]}), [x, y + 0.17, z], [0, 0, 0], 8); ball(BLEACH, 0.1, mat('head', {color: '#f6efe6'}), [x, y + 0.44, z], 10); } }
  // the stone block that sinks
  window.BLOCK = rb(scene, 1.0, 0.7, 0.8, M_TRAV, V(B, [1.1, 0.35, -1.4]), 0.03); park(BLOCK);
  window.BUBBLES = Array.from({length: 10}, () => ball(scene, 0.05 + rnd() * 0.05, mat('bub', {color: '#9a7a58'}), V(B, [0, -9, 0]), 8));
}
// the ring seen from above, with a giant plate and fork (for "like a giant plate")
const RING = grp(scene, V(B, [0, 0, -40]));
{
  const sh = new THREE.Shape(); sh.absellipse(0, 0, 9.4, 7.8, 0, Math.PI * 2, false); const ho = new THREE.Path(); ho.absellipse(0, 0, 6.6, 5.0, 0, Math.PI * 2, true); sh.holes.push(ho);
  mesh(RING, new THREE.ExtrudeGeometry(sh, {depth: 0.25, bevelEnabled: false, curveSegments: 64}), M_CONC, [0, 0.14, 0], [-Math.PI / 2, 0, 0]);
  window.SPREAD = [0, 1, 2].map(i => { const m = mesh(RING, new THREE.RingGeometry(0.97, 1.0, 96), glow('#ff4a3a', 1.0), [0, 0.3, 0], [-Math.PI / 2, 0, 0], false); m.material.transparent = true; return m; });
  window.PLATE = grp(RING, [0, -9, 0]);
  { const pl = mesh(PLATE, new THREE.CylinderGeometry(1, 0.85, 0.12, 64), mat('plate', {color: '#fbfbf6'}), [0, 0.065, 0]); pl.scale.set(12.5, 1, 10.5);
    const rim = mesh(PLATE, new THREE.RingGeometry(0.9, 0.96, 96), mat('plateRim', {color: '#3a6ab0'}), [0, 0.125, 0], [-Math.PI / 2, 0, 0], false); rim.scale.set(12.5, 10.5, 1);
    const fork = grp(PLATE, [15, 0.07, 0], [0, 0.1, 0]); const fm = mat('fork', {color: '#c9ccd2', metalness: 0.5, roughness: 0.4}); rb(fork, 0.9, 0.12, 9, fm, [0, 0, 1.5], 0.05); for (let i = 0; i < 4; i++) rb(fork, 0.16, 0.1, 3, fm, [-0.6 + i * 0.4, 0, -4.2], 0.04); rb(fork, 1.8, 0.12, 0.8, fm, [0, 0, -2.6], 0.05); }
  for (let i = 0; i < 6; i++) cyl(RING, 0.2, 0.25, 0.5, mat('crowd' + i % 6, {}), [Math.cos(i) * 11, 0.25, Math.sin(i) * 9.5], [0, 0, 0], 8);
}

// ======================= SET B2: the cut through the ground (6 m of concrete) =======================
const B2 = [450, 0, 0];
{
  ground([B2[0], B2[1], B2[2] - 22], 120, 40, M_MUD);
  const soil = mat('soil', {color: '#6e4f33'}), soilD = mat('soilD', {color: '#5a3f28'});
  rb(scene, 30, 2.2, 6, soil, V(B2, [0, -1.1, -1]), 0.02); rb(scene, 30, 1.6, 6, soilD, V(B2, [0, -3.0, -1]), 0.02);
  window.FOUND = rb(scene, 7, 3.0, 6.2, M_CONC, V(B2, [0, -1.5, -0.95]), 0.02);   // the concrete ring's cut face (6 m = 3 units here, 1 unit = 2 m)
  // stripes of mud layers on the face
  for (const y of [-0.5, -1.4, -2.4]) rb(scene, 30.02, 0.08, 6.02, mat('layer', {color: '#8a6a48'}), V(B2, [0, y, -1]), 0.0);
  window.POUR = Array.from({length: 14}, () => ball(scene, 0.12 + rnd() * 0.06, M_CONC, V(B2, [0, -9, 0]), 8));
  P.bucket(scene, V(B2, [-5, 0, -1.5]), 1.2, '#8a8a84'); P.barrel(scene, V(B2, [5.5, 0, -2]), 1.1); scaffold(scene, V(B2, [7, 0, -3.5]), 3, 3.2);
  for (const [x, z] of [[-9, -8], [10, -9]]) stonePine(scene, V(B2, [x, 0, z]), 1.2);
  hills(scene, V(B2, [0, 0, -18]), 7, 36, '#9fb084');
  window.DIM6 = grp(scene, V(B2, [-4.2, 0, 2.15]));
  { const m = glow('#ffffff', 1.0); window.DIMBAR = cyl(DIM6, 0.04, 0.04, 3.0, m, [0, -1.5, 0], [0, 0, 0], 6); cyl(DIM6, 0.0, 0.14, 0.28, m, [0, -2.9, 0], [Math.PI, 0, 0], 8); cyl(DIM6, 0.0, 0.14, 0.28, m, [0, -0.1, 0], [0, 0, 0], 8); }
}

// ======================= SET C: the cut-away slice (materials by height, arches, load) =======================
const C = [600, 0, 0];
// 1 unit = 4 m here; x = from the outer face (0) to the arena (12.5), z = along the wall, the cut face at z = +2
function archWall(parent, x0, thick, y0, y1, material, n = 2, wid = 1.25) {
  const sh = new THREE.Shape(); sh.moveTo(-2, y0); sh.lineTo(2, y0); sh.lineTo(2, y1); sh.lineTo(-2, y1); sh.lineTo(-2, y0);
  const hh = (y1 - y0) * 0.78, r = wid / 2;
  for (let i = 0; i < n; i++) { const cz = -2 + (i + 0.5) * 4 / n; const p = new THREE.Path(); p.moveTo(cz - r, y0 + 0.001); p.lineTo(cz + r, y0 + 0.001); p.lineTo(cz + r, y0 + hh - r); p.absarc(cz, y0 + hh - r, r, 0, Math.PI, false); p.lineTo(cz - r, y0 + 0.001); sh.holes.push(p); }
  const m = mesh(parent, new THREE.ExtrudeGeometry(sh, {depth: thick, bevelEnabled: false, curveSegments: 16}), material, [x0, 0, 0], [0, Math.PI / 2, 0]);
  return m;
}
const SLICE = grp(scene, C);
const BANDS = [[0, 3.2, M_TRAV], [3.2, 6.2, M_TUFA], [6.2, 9.4, M_PUM]];
const SLICEPARTS = [[], [], []];
{
  // foundation and soil (cake slice under ground)
  rb(SLICE, 10.5, 1.5, 4, M_CONC, [4.4, -0.75, 0], 0.02);
  rb(SLICE, 5, 1.5, 4, mat('soil', {}), [-3.35, -0.75, 0], 0.02); rb(SLICE, 4, 1.5, 4, mat('soil', {}), [11.65, -0.75, 0], 0.02); rb(SLICE, 18.6, 1.2, 4, mat('soilD', {}), [4.3, -2.1, 0], 0.02);
  mesh(scene, new THREE.PlaneGeometry(160, 60), M_GRASS, V(C, [6, 0.001, -32]), [-Math.PI / 2, 0, 0], false);
  // three walls with arches through all bands, coloured by height; brick arches in the middle band
  BANDS.forEach(([y0, y1, m], bi) => {
    for (const [x, th] of [[0, 0.6], [2.6, 0.5], [5.0, 0.5]]) SLICEPARTS[bi].push(archWall(SLICE, x, th, y0, Math.min(y1, x > 4 ? 7.6 : 9.4), bi === 1 && x > 0 ? M_BRICK : m, 2, bi === 2 ? 1.0 : 1.25));
  });
  // the raking seats: columns from the ground up to the seat line, split by band
  const seatY = x => 7.6 - (x - 5.5) * 0.72;
  for (let i = 0; i < 5; i++) { const x0 = 5.5 + i * 0.78, top = seatY(x0 + 0.78);
    BANDS.forEach(([y0, y1, m], bi) => { const a = y0, b = Math.min(y1, top); if (b <= a) return; SLICEPARTS[bi].push(rb(SLICE, 0.78, b - a, 4, bi === 1 && i % 2 ? M_BRICK : m, [x0 + 0.39 + 0.1, (a + b) / 2, 0], 0.01)); });
    SLICEPARTS[Math.min(2, Math.max(0, top > 6.2 ? 2 : top > 3.2 ? 1 : 0))].push(rb(SLICE, 0.8, 0.12, 4.02, mat('marble', {color: '#f6f2e8'}), [x0 + 0.49, top + 0.06, 0], 0.01));
  }
  // pumice vaults over the corridors at the top
  for (const [x0, x1] of [[0.6, 2.6], [3.1, 5.0]]) { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, sh = new THREE.Shape(); sh.moveTo(x0, 7.4); sh.absarc(cx, 7.4, r, Math.PI, 0, true); sh.lineTo(x1, 9.4); sh.lineTo(x0, 9.4); sh.lineTo(x0, 7.4);
    SLICEPARTS[2].push(mesh(SLICE, new THREE.ExtrudeGeometry(sh, {depth: 4, bevelEnabled: false, curveSegments: 20}), M_PUM, [0, 0, -2])); }
  SLICEPARTS[2].push(rb(SLICE, 5.6, 1.0, 4, M_PUM, [2.8, 9.9, 0], 0.02));
  // a treadwheel crane, scaffold and blocks round the building
  window.CRANE_C = crane(scene, V(C, [-3.5, 0, -1.5]), 1.6, 0);
  scaffold(scene, V(C, [-1.2, 0, -3]), 3, 9, 0);
  for (const [x, z] of [[-6, 2.5], [-5, 3.8], [12, 2.6]]) rb(scene, 1.0, 0.6, 0.7, M_TRAV, V(C, [x, 0.3, z]), 0.03);
  for (const [x, z] of [[-14, -10], [22, -9], [-10, -14], [26, -14]]) stonePine(scene, V(C, [x, 0, z]), 1.6);
  hills(scene, V(C, [6, 0, -24]), 8, 46, '#a9b98a');
  for (let i = 0; i < 4; i++) P.cloud(scene, V(C, [-12 + i * 10, 16 + rnd() * 3, -34]), 1.8);
}
// load arrows: red, they run down the piers and spread in the foundation
const LOAD = Array.from({length: 10}, (_, i) => { const g = grp(scene, V(C, [0, -60, 0])); const m = glow('#ff4a3a', 1.05); cyl(g, 0.07, 0.07, 0.7, m, [0, 0.35, 0], [0, 0, 0], 8); cyl(g, 0.0, 0.2, 0.35, m, [0, -0.15, 0], [Math.PI, 0, 0], 10); return g; });
const LOADX = [0.3, 2.85, 5.25, 0.3, 2.85, 5.25, 6.6, 7.8, 8.6, 0.3];
// a heavy travertine block and a light pumice block for the workers
const TBLOCK = rb(scene, 0.9, 0.5, 0.6, M_TRAV, V(C, [0, -60, 0]), 0.03);
const PBLOCK = rb(scene, 0.5, 0.32, 0.38, M_PUM, V(C, [0, -60, 0]), 0.03);

// ======================= SET D: the wall, its clamps and the holes =======================
const D = [900, 0, 0];
const HOLES = [];
{
  ground(D, 60, 60, M_PAVE);
  // a wall of travertine blocks facing +z
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) rb(scene, 1.18, 0.58, 0.8, M_TRAV, V(D, [-1.8 + c * 1.2 + (r % 2) * 0.6, 0.3 + r * 0.6, -0.4]), 0.03);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const h = mesh(scene, new THREE.CircleGeometry(0.11, 14), mat('hole', {color: '#3e3226'}), V(D, [-1.2 + c * 1.2 + (r % 2) * 0.6, 0.6 + r * 0.6, 0.006]), [0, 0, 0], false); h.scale.set(1, 0.8, 1); HOLES.push(h); }
  // the top course seen from above: two blocks and the clamp slot
  window.CLAMP = grp(scene, V(D, [0.6, 3.02, -0.4]));
  { const m = mat('iron', {color: '#3c3f44', metalness: 0.4, roughness: 0.5}); rb(CLAMP, 0.42, 0.05, 0.07, m, [0, 0, 0], 0.01); for (const x of [-0.19, 0.19]) rb(CLAMP, 0.05, 0.14, 0.07, m, [x, -0.07, 0], 0.01); }
  rb(scene, 0.46, 0.012, 0.1, mat('slot', {color: '#4a3c30'}), V(D, [0.6, 3.0, -0.4]), 0.003);
  window.SACK_D = P.sack(scene, V(D, [0, -9, 0]), 0.7, 'IRON');
  window.BAR = cyl(scene, 0.025, 0.025, 1.1, mat('iron', {}), V(D, [0, -9, 0]), [0, 0, 0.8], 6);
  window.PIGEON = grp(scene, V(D, [0, -9, 0]));
  { ball(PIGEON, 0.09, mat('pigeon', {color: '#8a8f9a'}), [0, 0.09, 0], 10).scale.set(1.4, 1, 1); ball(PIGEON, 0.055, mat('pigeonH', {color: '#6a7080'}), [0.1, 0.17, 0], 8); ball(PIGEON, 0.012, mat('eye', {}), [0.14, 0.19, 0.03], 6); }
  for (const [x, z] of [[-5, -4], [5, -5]]) cypress(scene, V(D, [x, 0, z]), 1.5);
  scaffold(scene, V(D, [3.6, 0, -1]), 2.2, 3.4);
  P.barrel(scene, V(D, [-3, 0, 0.8]), 1); amphora(scene, V(D, [-2.5, 0, 1.3]), 1.2);
  window.CRICKETS = 1;
}

// ======================= SET E: the whole building in Rome (timelapse, end) =======================
const E = [1200, 0, 0];
const COL = colosseum(scene, V(E, [0, 0, 0]), 1);
{
  ground(E, 200, 200, M_GRASS);
  const road = mesh(scene, new THREE.RingGeometry(10.2, 13.5, 96), M_PAVE, V(E, [0, 0.01, 0]), [-Math.PI / 2, 0, 0], false); road.scale.set(1, 0.84, 1);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + 0.2; const r = 17 + rnd() * 4; if (Math.sin(a) > 0.3 && Math.abs(Math.cos(a)) < 0.7) continue; house(scene, V(E, [Math.cos(a) * r, 0, Math.sin(a) * r * 0.9]), 2.6, 1.8 + rnd() * 1.4, 2.2, -a, ['#e9c99a', '#f0dcc0', '#dcb48a'][i % 3]); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; if (Math.sin(a) > 0.4 && Math.abs(Math.cos(a)) < 0.6) continue; stonePine(scene, V(E, [Math.cos(a) * 24, 0, Math.sin(a) * 22]), 1.5); }
  hills(scene, V(E, [0, 0, -20]), 9, 52, '#a9b98a');
  for (let i = 0; i < 5; i++) P.cloud(scene, V(E, [-24 + i * 12, 18 + rnd() * 3, -40]), 2);
  window.ESCAF = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 + 0.4; return scaffold(scene, V(E, [Math.cos(a) * 10, 0, Math.sin(a) * 8.4]), 2.5, 5, -a + Math.PI / 2); });
  window.ECRANE = crane(scene, V(E, [-11.5, 0, 4]), 1.5, 0.6);
  window.DOTS = Array.from({length: 40}, (_, i) => { const a = rnd() * Math.PI * 2, r = 10.8 + rnd() * 2.2; return cyl(scene, 0.12, 0.14, 0.4, mat('crowd' + i % 6, {}), V(E, [Math.cos(a) * r, 0.2, Math.sin(a) * r * 0.84]), [0, 0, 0], 6); });
  // a puddle with the toy duck in front of the building (the last shot)
  window.PUDDLE = mesh(scene, new THREE.CircleGeometry(1, 48), M_WATER, V(E, [0, 0.03, 16]), [-Math.PI / 2, 0, 0], false); PUDDLE.scale.set(4.5, 2.6, 1);
  window.DUCK_E = duck(scene, V(E, [0.6, 0.0, 16.2]), 0.42);
}
// ======================= SET E2: the gates, life size =======================
const E2 = [1500, 0, 0];
const NUMS = ['LXXIV', 'LXXV', 'LXXVI'];
{
  ground(E2, 80, 80, M_PAVE);
  // a straight piece of the facade: 4 arches + the VIP gate (1 unit = 1 m)
  const fw = new THREE.Shape(); fw.moveTo(-14, 0); fw.lineTo(14, 0); fw.lineTo(14, 9); fw.lineTo(-14, 9); fw.lineTo(-14, 0);
  const xs = [-10.5, -5.5, 0, 5.5, 10.5];
  xs.forEach((x, i) => { const r = i === 2 ? 2.2 : 1.8, h = 6.4; const p = new THREE.Path(); p.moveTo(x - r, 0.001); p.lineTo(x + r, 0.001); p.lineTo(x + r, h - r); p.absarc(x, h - r, r, 0, Math.PI, false); p.lineTo(x - r, 0.001); fw.holes.push(p); });
  mesh(scene, new THREE.ExtrudeGeometry(fw, {depth: 1.6, bevelEnabled: false, curveSegments: 20}), M_TRAV, V(E2, [0, 0, -1.6]));
  rb(scene, 28.5, 0.5, 2.0, mat('cornice', {color: '#efe4cc'}), V(E2, [0, 9.1, -0.8]), 0.05);
  xs.forEach((x, i) => { cyl(scene, 0.35, 0.38, 9, mat('halfcol', {color: '#f4ead2'}), V(E2, [x + (i === 2 ? 2.75 : 2.75), 4.5, 0.05]), [0, 0, 0], 14); });
  cyl(scene, 0.35, 0.38, 9, mat('halfcol', {}), V(E2, [-13.25, 4.5, 0.05]), [0, 0, 0], 14);
  // numbers over the public gates, banners and a red carpet at the VIP gate (the middle one)
  [[-10.5, 'LXXIV'], [-5.5, 'LXXV'], [5.5, 'LXXVI'], [10.5, 'LXXVII']].forEach(([x, n]) => panel(scene, sign([[n, '#2a2320', 120]], {w: 512, h: 160, bg: '#f3e9cf'}), 2.4, 0.75, V(E2, [x, 7.3, 0.02])));
  panel(scene, sign([['IMP', '#ffffff', 110]], {w: 512, h: 160, bg: '#9a2a2a', fg: '#ffffff'}), 2.6, 0.8, V(E2, [0, 7.5, 0.02]));
  for (const x of [-1.6, 1.6]) { mesh(scene, new THREE.PlaneGeometry(0.9, 3.2), mat('banner', {color: '#9a2a2a', side: THREE.DoubleSide}), V(E2, [x * 1.9, 4.6, 0.06])); }
  mesh(scene, new THREE.PlaneGeometry(2.8, 14), mat('carpet', {color: '#b32a2a'}), V(E2, [0, 0.015, 6]), [-Math.PI / 2, 0, 0], false);
  // a dark inside behind the gates
  rb(scene, 28, 9, 0.4, mat('inside', {color: '#5a4a3a'}), V(E2, [0, 4.5, -6]), 0.02);
  for (let i = 0; i < 5; i++) { amphora(scene, V(E2, [-12 + i * 0.6, 0, 2.6]), 1.1); }
  P.crate(scene, V(E2, [12.5, 0, 2.2]), 1.1, 0.2); P.barrel(scene, V(E2, [13.3, 0, 3]), 1.1);
  window.E2DOTS = Array.from({length: 18}, (_, i) => cyl(scene, 0.2, 0.24, 0.7, mat('crowd' + i % 6, {}), V(E2, [(rnd() < 0.5 ? -1 : 1) * (3 + rnd() * 10), 0.35, 2.5 + rnd() * 5]), [0, 0, 0], 8));
  window.E2HEADS = E2DOTS.map(d => ball(scene, 0.18, mat('head', {}), [d.position.x, 0.85, d.position.z], 10));
  window.PIGEONS = Array.from({length: 5}, (_, i) => { const g = grp(scene, V(E2, [-4 + i * 1.7, 0, 4 + rnd() * 2])); ball(g, 0.09, mat('pigeon', {}), [0, 0.09, 0], 10).scale.set(1.4, 1, 1); ball(g, 0.05, mat('pigeonH', {}), [0.1, 0.16, 0], 8); P.tickers.push(t => { g.rotation.z = Math.max(0, Math.sin(t * 5 + i * 2)) * 0.5; }); return g; });
}

// ======================= SET F: the engineer's workshop =======================
const F = [1800, 0, 0];
const MODELS = [];
{
  const floor = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#c9a77a'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) for (let x = ((y / 128) % 2) * 64; x < w; x += 128) { g.fillStyle = ['#d4b285', '#bf9c70', '#cdab7d'][(x + y) % 3]; g.fillRect(x + 3, y + 3, 122, 122); } }, [3, 3]);
  ground(F, 14, 14, paint({map: floor}));
  const wallT = tex(1024, 512, (g, w, h) => { g.fillStyle = '#e8c79a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f0d4aa', 40, 60, 0.4); g.fillStyle = '#9a3a2a'; g.fillRect(0, h * 0.72, w, h * 0.28); line(g, 0, h * 0.72, w, h * 0.72, 6); for (let x = 60; x < w; x += 240) { g.fillStyle = '#5f8a4e'; g.fillRect(x, 60, 120, 140); line(g, x, 60, x + 120, 60, 4); } }, [2, 1]);
  rb(scene, 12, 4, 0.3, paint({map: wallT}), V(F, [0, 2, -3.2]), 0.02); rb(scene, 0.3, 4, 8, paint({map: wallT}), V(F, [-5.2, 2, 0.5]), 0.02);
  P.window_(scene, V(F, [2.6, 2.3, -3.04]), 1.6, 1.3);
  P.table(scene, V(F, [0, 0, -0.6]), 2.4, 1.1, 0.8, '#8a5a3a');
  window.MODEL = colosseum(scene, V(F, [0.25, 0.81, -0.65]), 0.045); MODELS.push(MODEL);
  P.papers(scene, V(F, [-0.75, 0.81, -0.5]), 5, 0.2);
  for (let i = 0; i < 3; i++) { const s = cyl(scene, 0.05, 0.05, 0.5, mat('scroll', {color: '#efe2c0'}), V(F, [-0.9 + i * 0.12, 0.86, -0.95]), [0, 0, Math.PI / 2], 10); }
  P.lamp(scene, V(F, [-1.0, 0.81, -0.95]));
  amphora(scene, V(F, [-3.8, 0, -2.5]), 1.3); amphora(scene, V(F, [-3.3, 0, -2.7]), 1.1); P.plant(scene, V(F, [4.2, 0, -2.6]), 1.5);
  P.crate(scene, V(F, [3.6, 0, -2.4]), 1, 0.3); P.barrel(scene, V(F, [-4.4, 0, -1.6]), 1);
  // the overkill: models everywhere, a giant set square, scroll piles (shown in shot 23)
  window.MESS = grp(scene, V(F, [0, 0, 0]));
  for (const [x, z, s] of [[-2.6, 0.4, 0.06], [2.6, 0.2, 0.07], [-2.0, 1.6, 0.05], [2.2, 1.7, 0.055], [-3.6, -0.6, 0.08], [3.6, -0.8, 0.065]]) { const m = colosseum(MESS, [x, 0, z], s); MODELS.push(m); }
  for (let i = 0; i < 8; i++) cyl(MESS, 0.06, 0.06, 0.6, mat('scroll', {}), [-1.2 + rnd() * 2.4, 0.06 + (i % 3) * 0.12, 1.2 + rnd() * 0.6], [0, rnd() * 3, Math.PI / 2], 10);
  const sq = mat('square', {color: '#b08a5a'}); rb(MESS, 0.15, 2.4, 0.06, sq, [4.6, 1.2, -1.5], 0.01, [0, 0, 0.1]); rb(MESS, 1.6, 0.15, 0.06, sq, [4.0, 0.1, -1.5], 0.01);
  MESS.visible = false;
  window.BIRD_F = grp(scene, V(F, [2.6, 1.68, -2.95]));
  { ball(BIRD_F, 0.08, mat('pigeon', {}), [0, 0.08, 0], 10).scale.set(1.4, 1, 1); ball(BIRD_F, 0.05, mat('pigeonH', {}), [0.09, 0.15, 0], 8); }
  P.tickers.push(t => { BIRD_F.rotation.z = Math.max(0, Math.sin(t * 4)) * 0.4; });
}

// ---------- shots ----------
hideAll();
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
const face = (...ms) => ms.forEach(m => L.face(m));
const ORBIT = (o, c, r, h, a) => [c[0] + Math.sin(a) * r, h, c[2] + Math.cos(a) * r];
function S(from, to, set, envName, fn, o = {}) { const z = o.zoom ? {...o.zoom, creep: (o.zoom.creep ?? 0.18) * 0.5, punches: (o.zoom.punches || []).map(([a, b, c]) => [a, b * 0.5, c])} : {creep: 0.09};
  shots.push({from, to, fade: o.fade, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, ok: o.ok, camera(t, k) { hideAll(); DIST = o.dist ?? 1.5; env(envName, set, o.sun); fn(t, k); ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); whip(t, this); }}); }
// common resets per set
function setA(t) { POP.visible = true; SIGN.visible = true; }
const bob = (t, f = 2, a = 0.02) => Math.sin(t * f) * a;

// 1. Hook: a Colosseum pops out of the lake like a pop-up card, a toy duck rides on top (frame 1: already rising)
S(0, 1.3, A, 'day', (t, k) => {
  lakeLevel(0);
  const u = Math.min(1, t / 0.55), el = 1 - Math.cos(u * Math.PI * 2.5) * Math.exp(-u * 4.5) * (1 - u * 0.3);
  POP.position.set(A[0], A[1] - 0.1, A[2] - 0.5); POP.scale.set(0.3, 0.3 * Math.max(0.15, 0.25 + 0.75 * el + 0.1 * Math.max(0, 1 - u)), 0.3); POP.rotation.set(0, 0.2 + 0.08 * Math.sin(t * 9) * (1 - u), 0.05 * Math.sin(t * 13) * (1 - u));
  const top = POP.position.y + 4.8 * POP.scale.y;
  DUCK.position.set(A[0] + 0.3, top + 0.02 + Math.abs(Math.sin(t * 7)) * 0.5 * Math.exp(-t * 1.2), A[2] - 0.5); DUCK.rotation.set(0, -0.6, Math.sin(t * 8) * 0.25);
  SPLASH.forEach(d => { const s = t + 0.15; const [vx, vy, vz] = d.userData.v; d.position.set(A[0] + vx * s, A[1] - 0.1 + vy * s - 4.9 * s * s, A[2] - 0.5 + vz * s); if (d.position.y < A[1] - 0.15) d.position.y = -9; });
  SWANS.forEach((s, i) => { s.position.set(A[0] + 3.8 + i * 0.9, A[1] - 0.12 + Math.abs(Math.sin(t * 9 + i)) * 0.15, A[2] + 1.8 - i * 0.5); s.rotation.y = 2.4; });
  BOAT.position.set(A[0] - 4.2, A[1] - 0.12 + bob(t, 6, 0.06), A[2] + 2.4);
  cam(A, [1.4, 3.4, 8.6], [1.2, 3.6, 8.0], [0, 1.3, -0.5], [0, 1.5, -0.5], smooth(k));
}, {zoom: {start: 1.0, punches: [[0.55, 0.22, 0.25]]}, focusOn: () => V(A, [0, 1.8, -0.5]), whipOut: 1, fade: 0.1});
// 2. Reality: the same place, a muddy drained basin; the toy duck lands in the mud: plop
S(1.3, 2.55, B, 'day', (t, k) => {
  const s = at(t, 1.45, 1.9); DUCK.position.set(B[0] - 0.5, B[1] + 2.2 * (1 - s * s) - 0.18 * smooth(at(t, 1.9, 2.5)), B[2] + 3.2); DUCK.rotation.set(0, 0.6, 0.4 * (1 - s));
  FROGS.forEach((f, i) => { f.position.set(B[0] - 1.8 + i * 1.6, B[1] + Math.max(0, Math.sin((t - 1.9 - i * 0.12) * 9)) * 0.25 * (t > 1.9 ? 1 : 0), B[2] + 2.2 - i * 0.6); });
  place(w2, B, [1.6, 0, 1.6]); L.act(w2, {face: t > 1.95 ? 'shock' : 'tired', blink: t > 1.92 && t < 1.99, lean: -3});
  cam(B, [0.8, 1.8, 7.4], [0.6, 1.6, 6.8], [0, 0.4, 2.6], [-0.2, 0.3, 2.8], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[1.92, 0.2, 0.25]]}, focusOn: () => V(B, [-0.5, 0.3, 3.2]), whipOut: 1, fade: 0});
// 3. "Nero had a private lake in the middle of Rome": Nero lounges in his boat with swans
S(2.55, 4.95, A, 'day', (t, k) => {
  lakeLevel(0); POP.position.y = -60; DUCK.position.y = -9; SPLASH.forEach(d => d.position.y = -9);
  BOAT.position.set(A[0] - 1.2, A[1] - 0.12 + bob(t, 2, 0.04), A[2] + 2.6); BOAT.rotation.set(bob(t, 1.7, 0.03), 0.3, bob(t, 2.1, 0.03));
  place(nero, A, [-1.4, 0.18, 2.6]); nero.position.y += bob(t, 2, 0.04); L.act(nero, {face: 'smirk', lean: -6, wave: t > 3.3 ? 25 + 12 * Math.sin(t * 6) : undefined});
  SWANS.forEach((s, i) => { s.position.set(A[0] + 1.0 + i * 0.9 + Math.sin(t * 0.6 + i) * 0.2, A[1] - 0.12, A[2] + 3.0 - i * 0.6); s.rotation.y = Math.PI + 0.3; });
  const a = 0.35 - 0.4 * smooth(k);
  cam(A, ORBIT(A, [-1.2, 0, 2.6], 4.6, 1.9, a), ORBIT(A, [-1.2, 0, 2.6], 4.2, 1.8, a), [-1.2, 0.9, 2.4], [-1.2, 0.9, 2.4], 1);
}, {whipIn: 1, zoom: {start: 1.0, punches: [[3.38, 0.15, 0.3]]}, focusOn: () => V(A, [-1.3, 0.9, 2.6])});
// 4. "His successor drained it. Public property now.": Vespasian pulls the plug, the lake drains, then he stamps the sign
S(4.95, 7.7, A, 'day', (t, k) => {
  POP.position.y = -60; DUCK.position.y = -9;
  const dr = smooth(at(t, 5.5, 6.5)); lakeLevel(dr);
  BOAT.position.set(A[0] - 1.2, A[1] - 0.12 - 1.0 * dr + (dr > 0.98 ? 0.0 : bob(t, 2, 0.03)), A[2] + 2.0); BOAT.rotation.set(0, 0.3, dr * 0.18);
  place(nero, A, [-1.4, 0.18 - 1.0 * dr, 2.0]); L.act(nero, {face: dr > 0.2 ? 'shock' : 'smirk', blink: t > 5.6 && t < 5.67, lean: dr > 0.2 ? 6 : -6});
  SWANS.forEach((s, i) => { s.position.set(A[0] + 1.0 + i * 0.9, A[1] - 0.12 - 1.0 * dr, A[2] + 2.6 - i * 0.6); s.rotation.y = Math.PI + 0.3; });
  place(vesp, A, [-4.3, 0, 5.2]); L.act(vesp, {face: t > 6.6 ? 'happy' : 'smirk', reach: t > 6.4 ? V(A, [-3.55, 1.6, 4.85]) : undefined, lean: -4});
  cam(A, [-1.6, 3.0, 10.4], [-2.0, 3.3, 9.6], [-2.7, 0.6, 3.8], [-2.8, 0.5, 3.8], smooth(k));
}, {zoom: {start: 1.0, punches: [[6.56, 0.18, 0.25]]}, focusOn: () => V(A, [-2.4, 0.8, 3.8]), whipOut: 1, fade: 0});
// 5. "One problem: a lakebed is mud.": a worker sinks to his knees, frogs hop past
S(7.7, 10.3, B, 'day', (t, k) => {
  const sink = smooth(at(t, 8.6, 9.6)) * 0.35; place(w1, B, [1.0, -sink, 2.4]); L.act(w1, {face: t > 9.0 ? 'shock' : 'tired', blink: t > 8.95 && t < 9.02, wave: t > 9.3 ? 30 + 15 * Math.sin(t * 14) : undefined});
  FROGS.forEach((f, i) => { const ph = (t * 1.4 + i * 0.33) % 1; f.position.set(B[0] - 4.2 + i * 1.0 + ph * 0.8, B[1] + Math.sin(ph * Math.PI) * 0.22, B[2] + 3.2 - i * 0.4); });
  place(w2, B, [-2.6, 0, -0.6]); L.act(w2, {face: 'happy', lean: 4});
  cam(B, [2.0, 1.5, 6.8], [1.4, 1.3, 5.6], [0.6, 0.7, 2.4], [0.6, 0.55, 2.4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[9.6, 0.2, 0.25]]}, focusOn: () => V(B, [0.2, 0.7, 2.4])});
// 6. "And mud swallows heavy stone.": the crane lowers a block; it sinks with bubbles
S(10.3, 12.4, B, 'day', (t, k) => {
  const lower = smooth(at(t, 10.4, 10.9)), sink = smooth(at(t, 11.0, 12.2));
  const y = 2.4 - 2.05 * lower - 0.75 * sink; BLOCK.position.set(B[0] + 1.1, B[1] + y, B[2] - 1.4); BLOCK.rotation.set(0, 0.2, sink * 0.12);
  setRope(CRANE_B, B[1] + y + 0.35); CRANE_B.userData.wheel.rotation.z = t * 1.2; CRANE_B.visible = true;
  BUBBLES.forEach((b, i) => { const ph = (t * 1.6 + i / 10) % 1; b.position.set(B[0] + 1.1 + Math.cos(i) * 0.55, B[1] + (sink > 0.05 ? ph * 0.25 : -9), B[2] - 1.4 + Math.sin(i) * 0.45); b.scale.setScalar(1 - ph); });
  place(w3, B, [-1.0, 0, -0.4]); L.act(w3, {face: sink > 0.3 ? 'shock' : 'smirk', blink: t > 11.6 && t < 11.67, lean: sink > 0.3 ? 8 : 0});
  place(w1, B, [2.2, 0, 1.0]); L.act(w1, {face: 'tired', wave: 20 + 10 * Math.sin(t * 3)});
  cam(B, [-1.8, 2.0, 5.8], [-1.4, 1.6, 5.0], [1.0, 1.2, -1.2], [1.0, 0.4, -1.2], smooth(k));
}, {zoom: {start: 1.0, punches: [[11.6, 0.18, 0.3]]}, focusOn: () => V(B, [1.1, 0.6, -1.4]), whipOut: 1, fade: 0});
// 7. "So how do you stack fifty thousand people on it?": a bleacher full of people slowly tips into the mud
S(12.4, 15.3, B, 'day', (t, k) => {
  const tip = smooth(at(t, 13.4, 15.2)); BLEACH.position.set(B[0] - 4.5, B[1] - 0.45 * tip, B[2] - 3.5); BLEACH.rotation.set(-0.2 * tip, 0.35, 0.12 * tip);
  place(eng, B, [-1.6, 0, -1.6]); L.act(eng, {face: tip > 0.3 ? 'shock' : 'smirk', blink: t > 14.0 && t < 14.07, tilt: tip * 8});
  const a = -0.45 + 0.35 * smooth(k);
  cam(B, ORBIT(B, [-3.6, 0, -3.0], 6.4, 2.6, a), ORBIT(B, [-3.6, 0, -3.0], 6.0, 2.4, a), [-3.6, 1.0, -3.0], [-3.6, 0.9, -3.0], 1);
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.12, punches: [[13.44, 0.15, 0.3]]}, focusOn: () => V(B, [-3.8, 1.0, -3.2])});
// 8. "First, a concrete ring, about six meters deep.": the cut through the ground; concrete pours in; the 6 m bar grows
S(15.3, 18.3, B2, 'day', (t, k) => {
  const fill = smooth(at(t, 15.4, 17.0)); FOUND.scale.set(1, Math.max(0.02, fill), 1); FOUND.position.y = B2[1] - 3.0 + 1.5 * Math.max(0.02, fill);
  POUR.forEach((p, i) => { const ph = (t * 1.8 + i / 14) % 1; p.position.set(B2[0] + 1.2 + Math.sin(i * 3) * 0.3, B2[1] + 2.0 - ph * (2.0 + 3 - 3 * fill), B2[2] - 0.9 + Math.cos(i * 2) * 0.25); if (fill > 0.98) p.position.y = -9; });
  DIM6.scale.y = Math.max(0.01, smooth(at(t, 17.0, 17.6)));
  place(w2, B2, [1.6, 0, -2.6]); L.act(w2, {face: 'happy', reach: V(B2, [1.2, 1.6, -1.2]), lean: -6});
  place(w3, B2, [-2.6, 0, -2.8]); L.act(w3, {face: 'smirk', wave: 25 + 10 * Math.sin(t * 4)});
  cam(B2, [0.6, 1.2, 8.2], [0.3, 0.9, 7.6], [0, -0.9, 2], [-0.3, -1.1, 2], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[17.08, 0.15, 0.3]]}, focusOn: () => V(B2, [0, -1.2, 2])});
// 9. "It spreads the weight like a giant plate.": from above, red rings spread through the ring; a giant plate and fork appear under it
S(18.3, 20.5, B, 'day', (t, k) => {
  SPREAD.forEach((s, i) => { const ph = ((t - 18.4) * 0.7 + i / 3) % 1; const r = 7 + ph * 6; s.scale.set(r * 1.0, r * 0.84, 1); s.material.opacity = 1 - ph; s.visible = t > 18.4; });
  const pl = smooth(at(t, 19.6, 20.0)); PLATE.position.y = pl > 0 ? 0.0 : -9; PLATE.scale.setScalar(0.6 + 0.4 * pl);
  cam([B[0], B[1], B[2] - 40], [0, 26, 9], [0, 28, 7], [0, 0, 0], [0, 0, 0], smooth(k));
}, {zoom: {start: 1.0, creep: 0.08, punches: [[19.96, 0.15, 0.3]]}, focusOn: () => V(B, [0, 0, -40]), whipOut: 1, fade: 0});
// 10. "But the ring alone isn't the secret.": the engineer wags a finger in his workshop
S(20.5, 22.95, F, 'room', (t, k) => {
  place(eng, F, [0.2, 0, 0.5]); L.act(eng, {face: t > 21.6 ? 'smirk' : 'happy', wave: 40 + 18 * Math.sin(t * 16), blink: t > 21.55 && t < 21.62});
  cam(F, [-1.2, 1.5, 3.2], [-0.8, 1.4, 2.6], [0.1, 1.15, 0.2], [0.15, 1.15, 0.3], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[21.6, 0.15, 0.25]]}, focusOn: () => V(F, [0.2, 1.2, 0.5])});
// 11. "Here's the trick:": punch-in on the engineer holding up the little model
S(22.95, 24.15, F, 'room', (t, k) => {
  place(eng, F, [0.2, 0, 0.5]); const lift = smooth(at(t, 23.1, 23.6)); MODEL.position.set(F[0] + 0.55, F[1] + 0.81 + 0.5 * lift, F[2] + 1.05 * lift - 0.65 * (1 - lift));
  L.act(eng, {face: 'happy', reach: V(F, [0.55, 0.98 + 0.5 * lift, 1.05 * lift - 0.5 * (1 - lift)]), lean: -3});
  cam(F, [0.4, 1.4, 2.6], [0.4, 1.35, 2.2], [0.35, 1.2, 0.3], [0.35, 1.2, 0.3], smooth(k));
}, {zoom: {start: 1.0, punches: [[23.08, 0.22, 0.25]]}, focusOn: () => V(F, [0.4, 1.2, 0.4]), whipOut: 1, fade: 0});
// 12. "The higher it goes, the lighter it gets.": the slice rises band by band, heavy to light
function sliceShow(n, t, grow = [0, 0, 0]) { SLICEPARTS.forEach((ps, bi) => ps.forEach(p => { p.visible = bi < n; })); }
S(24.15, 26.65, C, 'day', (t, k) => {
  const n = t < 24.4 ? 1 : t < 25.3 ? 2 : 3; sliceShow(n, t);
  SLICEPARTS.forEach((ps, bi) => { const u = smooth(at(t, [24.15, 24.4, 25.3][bi], [24.15, 24.4, 25.3][bi] + 0.35)); ps.forEach(p => { p.scale.y = Math.max(0.01, bi === 0 ? 1 : u); }); });
  place(eng, C, [-2.2, 0, 2.6]); L.act(eng, {face: 'happy', reach: V(C, [-1.6, 2.2 + 3 * smooth(k), 2.3]), lean: -4});
  cam(C, [-4.5, 5.6, 12.5], [-4.0, 6.0, 12.0], [3.6, 4.6, 0], [3.6, 4.9, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.1}, focusOn: () => V(C, [5, 4.5, 2])});
// 13. "Heavy travertine at the bottom.": a worker strains to drag a travertine block
S(26.65, 28.22, C, 'day', (t, k) => {
  sliceShow(3, t); SLICEPARTS.flat().forEach(p => { p.scale.y = 1; });
  TBLOCK.position.set(C[0] - 1.4 + 0.15 * smooth(k), C[1] + 0.25, C[2] + 3.1);
  place(w1, C, [-2.3 + 0.15 * smooth(k), 0, 3.1]); L.act(w1, {face: 'tired', lean: 12, reach: V(C, [-1.85, 0.4, 3.1]), bob: Math.sin(t * 10) * 6});
  cam(C, [-0.2, 1.5, 6.6], [-0.1, 1.4, 6.2], [-1.2, 1.0, 2.6], [-1.1, 1.0, 2.6], smooth(k));
}, {zoom: {start: 1.0, punches: [[26.98, 0.15, 0.3]]}, focusOn: () => V(C, [-1.6, 0.6, 3])});
// 14. "Brick and tufa in the middle.": tilt up to the middle band
S(28.22, 30.15, C, 'day', (t, k) => {
  sliceShow(3, t); SLICEPARTS.flat().forEach(p => { p.scale.y = 1; });
  place(w3, C, [3.8, 6.2, 2.4]); L.act(w3, {face: 'smirk', wave: 25 + 12 * Math.sin(t * 5)});
  cam(C, [3.4, 3.6, 11.5], [3.4, 5.0, 11.0], [3.4, 3.8, 1.5], [3.4, 4.9, 1.5], smooth(k));
}, {zoom: {start: 1.0, punches: [[28.22, 0.12, 0.25], [28.9, 0.12, 0.25]]}, focusOn: () => V(C, [3.4, 4.7, 2])});
// 15. "Light pumice in the vaults on top.": a worker on top tosses a pumice block like a pillow
S(30.15, 32.4, C, 'day', (t, k) => {
  sliceShow(3, t); SLICEPARTS.flat().forEach(p => { p.scale.y = 1; });
  const toss = Math.abs(Math.sin((t - 30.3) * 3.2)); PBLOCK.position.set(C[0] + 2.9, C[1] + 10.4 + 0.25 + 0.9 * toss, C[2] + 1.5); PBLOCK.rotation.set(t * 2, t, 0);
  place(w2, C, [2.1, 10.4, 1.5]); L.act(w2, {face: 'happy', reach: V(C, [2.9, 10.4 + 0.2 + 0.9 * toss, 1.5])});
  cam(C, [3.8, 11.2, 9.0], [3.4, 11.0, 8.2], [2.6, 9.6, 1.2], [2.6, 9.9, 1.2], smooth(k));
}, {zoom: {start: 1.0, punches: [[30.42, 0.15, 0.3]]}, focusOn: () => V(C, [2.7, 10.6, 1.5])});
// 16. "Rings of arches carry the load down into the concrete.": red arrows run down the piers and spread in the foundation
S(32.4, 35.65, C, 'day', (t, k) => {
  sliceShow(3, t); SLICEPARTS.flat().forEach(p => { p.scale.y = 1; });
  LOAD.forEach((g, i) => { const ph = ((t - 32.5) * 0.55 + i / 10) % 1, x = LOADX[i]; if (t < 32.6) { g.position.y = -60; return; }
    if (ph < 0.75) { g.position.set(C[0] + x, C[1] + 9.6 - ph / 0.75 * 9.8, C[2] + 2.15); g.rotation.set(0, 0, 0); }
    else { const q = (ph - 0.75) / 0.25; g.position.set(C[0] + x + (i % 2 ? 1 : -1) * q * 2.2, C[1] - 0.6, C[2] + 2.15); g.rotation.set(0, 0, (i % 2 ? 1 : -1) * Math.PI / 2); } });
  place(eng, C, [-2.4, 0, 2.8]); L.act(eng, {face: t > 34.2 ? 'happy' : 'smirk', reach: V(C, [-1.6, 1.6 - 1.2 * smooth(at(t, 33.5, 34.6)), 2.4])});
  const a = -0.25 + 0.35 * smooth(k);
  cam(C, ORBIT(C, [4, 0, 0], 14.5, 5.4, a), ORBIT(C, [4, 0, 0], 13.8, 5.0, a), [4.2, 3.8, 0], [4.2, 3.4, 0], 1);
}, {zoom: {start: 1.0, creep: 0.1, punches: [[34.0, 0.12, 0.3]]}, focusOn: () => V(C, [5, 3, 2]), whipOut: 1, fade: 0});
// 17. "Blocks locked together with iron clamps.": the clamp drops into its slot, clink
S(35.65, 38.15, D, 'warm', (t, k) => {
  const d = smooth(at(t, 36.7, 37.2)); CLAMP.position.set(D[0] + 0.6, D[1] + 3.02 + 0.9 * (1 - d) + 0.2 * Math.max(0, Math.sin((t - 37.2) * 20)) * Math.exp(-(t - 37.2) * 8) * (t > 37.2 ? 1 : 0), D[2] - 0.4);
  place(w3, D, [-1.4, 3.0, -0.4]); L.act(w3, {face: t > 37.3 ? 'happy' : 'smirk', reach: V(D, [0.4, 3.1 + 0.9 * (1 - d), -0.4])});
  HOLES.forEach(h => { h.visible = false; });
  cam(D, [0.9, 4.6, 2.6], [0.8, 4.4, 2.2], [0.5, 3.0, -0.4], [0.55, 3.0, -0.4], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[37.28, 0.2, 0.25]]}, focusOn: () => V(D, [0.6, 3.0, -0.4])});
// 18. "Centuries later, locals stole the clamps.": two hooded locals pry at the wall, a sack labelled IRON
S(38.15, 40.65, D, 'warm', (t, k) => {
  CLAMP.position.y = -9;
  const n = Math.floor(smooth(at(t, 38.6, 40.4)) * HOLES.length); HOLES.forEach((h, i) => { h.visible = i < n; });
  place(med1, D, [-0.6, 0, 1.0]); const pr = Math.sin(t * 9) * 0.08; BAR.position.set(D[0] - 0.25, D[1] + 1.25 + pr, D[2] + 0.55); BAR.rotation.set(0, 0, 0.9 + pr);
  L.act(med1, {face: 'smirk', reach: V(D, [-0.45, 1.0 + pr, 0.7]), lean: 6});
  place(med2, D, [1.3, 0, 1.2]); SACK_D.position.set(D[0] + 1.75, D[1], D[2] + 1.3); L.act(med2, {face: 'happy', wave: t > 40.0 ? 30 : undefined});
  cam(D, [1.0, 1.7, 6.0], [0.6, 1.6, 5.4], [0.2, 1.2, 0.4], [0.2, 1.2, 0.4], smooth(k));
}, {zoom: {start: 1.0, punches: [[39.4, 0.15, 0.3]]}, focusOn: () => V(D, [0.2, 1.1, 0.8])});
// 19. "The holes are still there.": silence, crickets; a pigeon sits in one of the holes (deadpan)
S(40.65, 42.3, D, 'warm', (t, k) => {
  CLAMP.position.y = -9; HOLES.forEach(h => { h.visible = true; });
  PIGEON.position.set(D[0] - 0.05, D[1] + 1.57, D[2] + 0.12); PIGEON.scale.setScalar(2.2); PIGEON.rotation.set(0, 0.6 + (t > 41.4 ? 0.8 : 0), 0);
  cam(D, [0.0, 1.9, 4.8], [0.0, 1.85, 4.6], [0.0, 1.6, 0], [0.0, 1.6, 0], smooth(k));
}, {zoom: {start: 1.0, creep: 0.04}, focusOn: () => V(D, [0, 1.6, 0]), whipOut: 1, fade: 0});
// 20. "About ten years, start to opening day.": timelapse: tier by tier the building rises, days flash by
S(42.3, 44.65, E, 'day', (t, k) => {
  const g = smooth(at(t, 42.4, 44.3)) * 4;
  COL.userData.tiers.forEach((tg, i) => { const u = Math.min(1, Math.max(0, g - i)); tg.scale.y = Math.max(0.001, u); tg.visible = u > 0.002; });
  COL.userData.cav.visible = g > 1.2; COL.userData.cav.scale.y = Math.max(0.01, Math.min(1, (g - 1.2) / 2.5)); COL.userData.cav.position.y = 2.1 * COL.userData.cav.scale.y;
  ESCAF.forEach(s => { s.visible = g < 3.95; }); ECRANE.visible = g < 3.95; ECRANE.userData.wheel.rotation.z = t * 6;
  DOTS.forEach((d, i) => { d.position.y = 0.2 + Math.abs(Math.sin(t * 8 + i)) * 0.1; }); PUDDLE.visible = false; DUCK_E.position.y = -9;
  sun.position.set(E[0] + 20 * Math.cos(t * 6), E[1] + 16 + 4 * Math.sin(t * 6), E[2] + 20 * Math.sin(t * 6));
  cam(E, [16, 9, 22], [14, 8, 20], [0, 2.4, 0], [0, 2.4, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.12, punches: [[42.6, 0.15, 0.3]]}, focusOn: () => V(E, [0, 2.4, 0]), dist: 1.3});
// 21. "Seventy-six numbered gates for the crowd.": people stream in under LXXVI
S(44.65, 47.1, E2, 'day', (t, k) => {
  [c1, c2, c3].forEach((c, i) => { const ph = ((t - 44.65) * 0.32 + i * 0.3) % 1; place(c, E2, [5.5 - 0.8 + i * 0.7, 0, 5.0 - ph * 4.0]); L.act(c, {face: 'happy', walk: t * 6 + i, wave: i === 1 ? 30 + 10 * Math.sin(t * 8) : undefined}); });
  E2DOTS.forEach((d, i) => { d.position.z = E2[2] + 2.5 + ((i * 1.7 - t * 0.8) % 6 + 6) % 6; E2HEADS[i].position.z = d.position.z; });
  cam(E2, [9.5, 2.2, 13.5], [8.0, 2.4, 12.5], [5.5, 4.0, 0], [5.5, 4.4, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, punches: [[45.04, 0.15, 0.3]]}, focusOn: () => V(E2, [5.5, 2, 3])});
// 22. "Four for VIPs.": the senator struts down the red carpet to the IMP gate
S(47.1, 48.45, E2, 'day', (t, k) => {
  place(sen, E2, [0.3, 0, 5.6 - 1.6 * smooth(k)]); L.act(sen, {face: 'smirk', walk: t * 5, lean: -8});
  place(c2, E2, [3.0, 0, 6.6]); L.act(c2, {face: 'shock', blink: t > 47.6 && t < 47.67});
  cam(E2, [-0.7, 1.7, 7.6], [-0.4, 1.7, 7.0], [0.3, 1.7, 3.8], [0.3, 1.7, 3.8], smooth(k));
}, {zoom: {start: 1.0, punches: [[47.64, 0.18, 0.25]]}, focusOn: () => V(E2, [0.3, 1.2, 4.5]), whipOut: 1, fade: 0});
// 23. "Roman engineers. Masters of overkill.": the engineer, proud; pull back: models everywhere
S(48.45, 51.0, F, 'room', (t, k) => {
  MESS.visible = t > 49.85; MODEL.position.set(F[0] + 0.25, F[1] + 0.81, F[2] - 0.65);
  place(eng, F, [0.2, 0, 0.6]); L.act(eng, {face: t > 49.9 ? 'happy' : 'smirk', wave: t > 49.9 ? 30 + 14 * Math.sin(t * 12) : undefined, tilt: 5});
  const u = smooth(at(t, 49.85, 51.0));
  cam(F, [0.3, 1.45, 2.4], [0.4, 3.2, 6.0], [0.2, 1.25, 0.5], [0.0, 0.8, 0.2], 1 - Math.pow(1 - u, 2));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.05, punches: [[48.86, 0.15, 0.25]]}, focusOn: () => V(F, [0.2, 1.2, 0.6]), whipOut: 1, fade: 0});
// 24. "They didn't beat the lake. They turned it into a...": dusk; low over a puddle with the toy duck, the Colosseum behind (loops to frame 1)
S(51.0, SEC, E, 'dusk', (t, k) => {
  COL.userData.tiers.forEach(tg => { tg.scale.y = 1; tg.visible = true; }); COL.userData.cav.visible = true; COL.userData.cav.scale.y = 1; COL.userData.cav.position.y = 2.1;
  ESCAF.forEach(s => { s.visible = false; }); ECRANE.visible = false; PUDDLE.visible = true;
  DUCK_E.position.set(E[0] + 0.6 + Math.sin(t * 0.8) * 0.4, E[1] + 0.0 + bob(t, 3, 0.03), E[2] + 16.2); DUCK_E.rotation.set(0, -0.6 + Math.sin(t) * 0.3, bob(t, 2.6, 0.08));
  cam(E, [1.8, 1.4, 24.5], [1.2, 2.6, 22.5], [0, 1.6, 6], [0, 2.4, 0], smooth(k));
}, {whipIn: 1, zoom: {start: 1.0, creep: 0.15}, focusOn: () => V(E, [0.6, 0.4, 16]), dist: 1.3});

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.2, lines: [['BUILT ON', '#ffffff'], ['A LAKE.', '#ffffff'], ['HOW?', '#e6b543']]};
const STAMPS = [{t: ws(19), to: 7.6, text: 'PUBLIC', words: ['Public']}, {t: ws(137), to: 48.4, text: 'VIP', words: ['VIPs.']}];
const LABELS = [
  {from: 3.0, to: 4.8, text: 'NERO', sub: 'EMPEROR', at: () => nero.position.toArray().map((v, i) => i === 1 ? v + 0.55 : v)},
  {from: 5.2, to: 6.4, text: 'VESPASIAN', sub: 'AD 70', at: () => vesp.position.toArray().map((v, i) => i === 1 ? v + 0.6 : v)},
  {from: ws(39), to: 15.2, text: '50,000', sub: 'PEOPLE', at: () => V(B, [-4.5, 2.2, -3.8])},
  {from: ws(48), to: 18.2, text: '6 M', sub: 'CONCRETE', at: () => V(B2, [-4.2, -1.5, 2.2])},
  {from: ws(78), to: 28.2, text: 'TRAVERTINE', sub: 'HEAVY', at: () => V(C, [0.3, 1.6, 2])},
  {from: ws(82), to: 30.1, text: 'BRICK', sub: '+ TUFA', at: () => V(C, [3.4, 4.7, 2])},
  {from: ws(89), to: 32.3, text: 'PUMICE', sub: 'LIGHT', at: () => V(C, [2.8, 10.0, 2])},
  {from: ws(109), to: 38.1, text: 'IRON', sub: 'CLAMP', at: () => CLAMP.position.toArray()},
  {from: ws(111), to: 40.6, text: 'MIDDLE AGES', sub: '', at: () => V(D, [0.3, 2.6, 0.4])},
  {from: ws(123), to: 44.6, text: '10 YEARS', sub: 'AD 70-80', at: () => V(E, [0, 5, 0])},
  {from: ws(129), to: 47.0, text: '76 GATES', sub: 'NUMBERED', at: () => V(E2, [5.5, 7.3, 0.2])},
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
  const size = Math.round(W * 0.105); g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  [['50,000 SEATS', '#ffffff'], ['ON MUD?', '#e6b543']].forEach(([s, c], i) => { g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, H * 0.1 + i * size * 1.08); g.fillStyle = c; g.fillText(s, W / 2, H * 0.1 + i * size * 1.08); });
  g.restore();
  g.save(); g.translate(W / 2, H * 0.8); g.rotate(-0.06); g.font = PIX(Math.round(W * 0.075)); g.textAlign = 'center'; g.textBaseline = 'middle';
  const q = W / 1080, w = g.measureText('HOW IT WORKS #21').width + 80 * q, h = W * 0.13;
  g.fillStyle = '#cf3b2c'; g.fillRect(-w / 2, -h / 2, w, h); g.lineWidth = 10 * q; g.strokeStyle = '#fff'; g.strokeRect(-w / 2 + 12 * q, -h / 2 + 12 * q, w - 24 * q, h - 24 * q);
  g.fillStyle = '#fff'; g.fillText('HOW IT WORKS #21', 0, 6 * q); g.restore(); return;
 whipBlur(g, t); label(g, t); stamp(g, t); hook(g, t); karaoke(g, t); }

// sound events for the mixer (seconds): whips and the key moments
window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world(t) { P.tickers.forEach(f => f(t)); }});
