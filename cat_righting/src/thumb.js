// How It Works #25: A Cat Spins Without Pushing Anything (the cat righting reflex), cartoon style.
import {makeLook} from '/cartoon/look.js';
import {makeProps, FONT, PIX} from '/scene/props.js';
import {drawCat} from '/scene/cat.js';

for (const [fam, file, w] of [['Archivo Black', 'archivo.woff2', '400'], ['Silkscreen', 'silk.woff2', '700']]) {
  const f = new FontFace(fam, `url(/scene/fonts/${file})`, {weight: w}); await f.load(); document.fonts.add(f);
}
const WORDS = (await (await fetch('/scene/words.json')).json()).words;
const DRAFT = false;
const L = makeLook(Object.assign({bg: '#f1e2c8', fog: '#eddcc0', fogDensity: 0.012, exposure: 0.95, focus: 2.5, blur: 5.5, bloom: [0.22, 0.45, 0.95], seed: 25},
  DRAFT ? {W: 540, H: 960, lineWidth: 1.6} : {}));
const {THREE, scene, camera, tex, line, brush, paint, rnd, smooth, ease, at, mix, W, H} = L;
const P = makeProps(L);
const {grp, mesh, rb, cyl, ball, mat, glow, sign, panel} = P;
const SEC = 58.17;
const PI = Math.PI;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#fff6e4', '#8a7a5a', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe9c4', 1.3); sun.castShadow = true; scene.add(sun); scene.add(sun.target);
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 50}); sun.shadow.bias = -0.0008;
const ENV = {
  day:   {bg: '#cfe6f0', fog: '#efe2c8', sky: '#fff3df', gnd: '#9a8a6a', hi: 1.05, sun: '#ffe9c4', si: 1.3, fd: 0.012},
  warm:  {bg: '#ffd9a0', fog: '#ffd9a8', sky: '#fff0d4', gnd: '#9a7a54', hi: 1.1, sun: '#ffc678', si: 1.5, fd: 0.012},
  court: {bg: '#3a2e44', fog: '#3a2e44', sky: '#ffe8c8', gnd: '#6a5a6a', hi: 1.0, sun: '#ffe0b0', si: 1.5, fd: 0.02},
  drama: {bg: '#1a1424', fog: '#1a1424', sky: '#c8b0ff', gnd: '#3a2a3a', hi: 0.6, sun: '#ffd8a0', si: 2.2, fd: 0.03},
  sepia: {bg: '#3a2c22', fog: '#4a3a2c', sky: '#ffe4bc', gnd: '#6a5440', hi: 1.0, sun: '#ffd9a4', si: 1.3, fd: 0.015},
  lab:   {bg: '#e6eadc', fog: '#e8eade', sky: '#ffffff', gnd: '#a8b0a0', hi: 1.1, sun: '#fff8e8', si: 1.1, fd: 0.012},
  plan:  {bg: '#24466e', fog: '#24466e', sky: '#e8f0ff', gnd: '#3a5a80', hi: 1.15, sun: '#ffffff', si: 1.2, fd: 0.02},
};
function env(name, o, sunOff = [5, 9, 7]) {
  const e = ENV[name]; scene.background.set(e.bg); scene.fog.color.set(e.fog); scene.fog.density = e.fd; hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hi;
  sun.color.set(e.sun); sun.intensity = e.si; sun.position.set(o[0] + sunOff[0], o[1] + sunOff[1], o[2] + sunOff[2]); sun.target.position.set(o[0], o[1], o[2]); sun.target.updateMatrixWorld();
}
const V = (o, p) => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const plane = (o, w, d, m, y = 0) => mesh(scene, new THREE.PlaneGeometry(w, d), m, [o[0], o[1] + y, o[2]], [-PI / 2, 0, 0], false);
const HIDE = -40;

// ---------- textures ----------
const wallTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#f0d9b4'; g.fillRect(0, 0, w, h); brush(g, w, h, '#f6e4c4', 60, 60, 0.3); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(210,170,120,0.22)'; g.fillRect(x, 0, 18, h); } }, [3, 1]);
const woodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#c99a62'; g.fillRect(0, 0, w, h); brush(g, w, h, '#d8aa72', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(90,55,30,0.55)'); }, [5, 5]);
const rugTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#3f8a8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8b830'; g.beginPath(); g.arc(256, 256, 190, 0, 7); g.fill(); g.fillStyle = '#c4553f'; g.beginPath(); g.arc(256, 256, 130, 0, 7); g.fill(); g.fillStyle = '#f6ecd4'; g.beginPath(); g.arc(256, 256, 60, 0, 7); g.fill(); });
const marbleTex = tex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#e8e0d4' : '#8a7a8a'; g.fillRect(i * 64, j * 64, 64, 64); } brush(g, w, h, '#ffffff', 30, 40, 0.08); }, [4, 4]);
const stoneTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#a8a29a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#bcb6ae', 70, 60, 0.35); brush(g, w, h, '#8f8a82', 50, 40, 0.3); });
const darkWoodTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#5a3a24'; g.fillRect(0, 0, w, h); brush(g, w, h, '#6a4630', 60, 50, 0.3); for (let x = 0; x < w; x += 64) line(g, x, 0, x, h, 3, 'rgba(30,15,5,0.6)'); }, [4, 4]);
const backdropTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#1c1816'; g.fillRect(0, 0, w, h); brush(g, w, h, '#26201c', 40, 60, 0.3); for (let x = 32; x < w; x += 64) line(g, x, 0, x, h, 2, 'rgba(240,230,210,0.25)'); for (let y = 32; y < h; y += 64) line(g, 0, y, w, y, 2, 'rgba(240,230,210,0.25)'); }, [2, 1]);
const gridTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#2a5282'; g.fillRect(0, 0, w, h); for (let i = 0; i <= w; i += 64) { line(g, i, 0, i, h, 3, 'rgba(200,225,255,0.35)'); line(g, 0, i, w, i, 3, 'rgba(200,225,255,0.35)'); } }, [8, 8]);
const labTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d8dccc'; g.fillRect(0, 0, w, h); for (let i = 0; i <= w; i += 128) { line(g, i, 0, i, h, 3, 'rgba(120,130,110,0.5)'); line(g, 0, i, w, i, 3, 'rgba(120,130,110,0.5)'); } }, [4, 4]);
const M_WALL = paint({map: wallTex}), M_WOOD = paint({map: woodTex}), M_RUG = paint({map: rugTex}), M_MARBLE = paint({map: marbleTex}), M_STONE = paint({map: stoneTex}),
  M_DWOOD = paint({map: darkWoodTex}), M_BACK = paint({map: backdropTex}), M_GRID = paint({map: gridTex}), M_LAB = paint({map: labTex});
// a red "no" circle with a slash
const noTex = tex(256, 256, (g) => { g.strokeStyle = '#cf3b2c'; g.lineWidth = 24; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.moveTo(54, 202); g.lineTo(202, 54); g.stroke(); });
const noMat = () => new THREE.MeshBasicMaterial({map: noTex, transparent: true, depthWrite: false, toneMapped: false});

// ---------- the 3D cat: a front half and a back half, joined at the waist ----------
// local: nose toward +x, back up (+y). Each half: bend (about z) -> roll (about its own long axis x) -> body.
const CAT3S = [];
function makeCat3(parent) {
  const fur = mat('c3fur', {color: '#f2a95a'}), dark = mat('c3dark', {color: '#c46a2a'}), belly = mat('c3belly', {color: '#fff1dc'}), pink = mat('c3pink', {color: '#f08a8a'});
  const white = mat('c3w', {color: '#ffffff'}), ink = mat('c3ink', {color: '#2a2320'}), ear = mat('c3ear', {color: '#f7b0a8'}), iris = mat('c3iris', {color: '#7cc8e8'});
  const root = grp(parent, [0, -50, 0]);
  const H = {};
  for (const side of ['F', 'B']) {
    const sg = side === 'F' ? 1 : -1;
    const bend = grp(root), roll = grp(bend);
    const torso = ball(roll, 0.1, fur, [sg * 0.09, 0, 0], 20); torso.scale.set(1.3, 1, 1.02);
    const bel = ball(roll, 0.09, belly, [sg * 0.09, -0.028, 0], 16); bel.scale.set(1.25, 0.8, 0.95);
    for (const x of side === 'F' ? [0.05, 0.12] : [-0.06, -0.13]) { const s = ball(roll, 0.1, dark, [x, 0.008, 0], 16); s.scale.set(0.16, 1.0, 1.06); }
    const legs = [];
    for (const z of [-0.058, 0.058]) {
      const hip = grp(roll, [sg * 0.14, -0.045, z]);
      cyl(hip, 0.03, 0.026, 0.16, fur, [0, -0.08, 0], [0, 0, 0], 12);
      ball(hip, 0.034, belly, [0, -0.165, 0], 12);
      legs.push(hip);
    }
    H[side] = {bend, roll, legs, sg};
  }
  // head on the front half
  const head = grp(H.F.roll, [0.25, 0.075, 0]);
  ball(head, 0.105, fur, [0, 0, 0], 24);
  const muz = ball(head, 0.05, belly, [0.075, -0.035, 0], 14); muz.scale.set(0.8, 0.8, 1.2);
  ball(head, 0.016, pink, [0.115, -0.012, 0], 8);
  for (const z of [-0.042, 0.042]) {
    const e = ball(head, 0.03, white, [0.075, 0.022, z], 12); e.scale.set(0.7, 1.15, 1);
    ball(head, 0.02, iris, [0.093, 0.022, z * 1.04], 10);
    ball(head, 0.011, ink, [0.106, 0.022, z * 1.05], 8);
    ball(head, 0.006, white, [0.112, 0.034, z * 1.05], 6);
    cyl(head, 0.002, 0.042, 0.08, fur, [-0.01, 0.105, z * 1.45], [z > 0 ? 0.35 : -0.35, 0, 0], 4);
    cyl(head, 0.002, 0.026, 0.05, ear, [0.012, 0.098, z * 1.45], [z > 0 ? 0.35 : -0.35, 0, 0], 4);
  }
  // tail on the back half: a chain of segments
  const tail = []; let p = grp(H.B.roll, [-0.22, 0.03, 0]);
  for (let i = 0; i < 6; i++) { cyl(p, 0.021, 0.024, 0.07, i === 5 ? dark : fur, [-0.035, 0, 0], [0, 0, PI / 2], 10); tail.push(p); p = grp(p, [-0.068, 0, 0]); }
  ball(p, 0.022, dark, [0, 0, 0], 8);
  const tailRoot = tail[0];
  // spine beads, shown only when the halves are pulled apart
  const spine = []; for (let i = 0; i < 5; i++) spine.push(ball(root, 0.022, white, [0, -50, 0], 8));
  const C = {root, F: H.F, B: H.B, head, tail, tailRoot, spine};
  // pose: rollF/rollB (0 = feet down, PI = upside down), bend (rad, V shape), tuckF/tuckB (-1 stretched .. 0 down .. 1 tucked), tail phase, gap (halves apart)
  C.pose = ({rollF = 0, rollB = 0, bend = 0, tuckF = 0, tuckB = 0, tw = 0, gap = 0, tailOn = true, run = null} = {}) => {
    H.F.bend.rotation.z = -bend / 2; H.B.bend.rotation.z = bend / 2;
    H.F.bend.position.x = gap / 2; H.B.bend.position.x = -gap / 2;
    H.F.roll.rotation.x = rollF; H.B.roll.rotation.x = rollB;
    H.F.legs.forEach((l, i) => { const k = run != null ? Math.sin(run + i * PI) * 0.6 : tuckF > 0 ? 1.35 * tuckF : 0.55 * tuckF; l.rotation.z = run != null ? k : k; l.scale.y = 1 - 0.3 * Math.max(0, tuckF); l.rotation.x = (i ? 1 : -1) * 0.12 * Math.max(0, -tuckF); });
    H.B.legs.forEach((l, i) => { const k = run != null ? Math.sin(run + i * PI + 1.5) * 0.6 : tuckB > 0 ? -1.35 * tuckB : -0.55 * tuckB; l.rotation.z = k; l.scale.y = 1 - 0.3 * Math.max(0, tuckB); l.rotation.x = (i ? 1 : -1) * 0.12 * Math.max(0, -tuckB); });
    tailRoot.visible = tailOn;
    tail.forEach((s, i) => { if (i) { s.rotation.z = -0.3 - 0.12 * Math.sin(tw + i * 0.8); s.rotation.y = 0.18 * Math.sin(tw * 0.7 + i); } else { s.rotation.z = -0.5; } });
    spine.forEach((b, i) => { if (gap > 0.02) b.position.set(-gap / 2 + (i + 0.5) / 5 * gap, 0.04 + Math.sin(i * 1.3 + tw * 2) * 0.012, 0); else b.position.y = -50; });
  };
  C.place = (o, p, ry = 0, s = 1, rz = 0) => { root.position.set(...V(o, p)); root.rotation.set(0, ry, rz); root.scale.setScalar(s); };
  C.pose({});
  CAT3S.push(C); return C;
}
// the righting move as one number u: 0 = upside down, 1 = feet down, ready to land
function righting(u, tw = 0) {
  const a = smooth(at(u, 0.0, 0.12)), t1 = smooth(at(u, 0.08, 0.25)), r1 = ease(at(u, 0.2, 0.5)), t2 = smooth(at(u, 0.48, 0.6)), r2 = ease(at(u, 0.58, 0.86)), z = smooth(at(u, 0.84, 1));
  const bend = 0.55 * a * (1 - z);
  const tuckF = mix([0], [1], t1)[0] * (1 - t2) + (-1) * t2 * (1 - z);
  const tuckB = -1 * t1 * (1 - t2) + 1 * t2 * (1 - z);
  const rollF = PI - (PI - 0.18) * r1 - 0.18 * r2;
  const rollB = PI + 0.35 * r1 + (PI - 0.35) * r2;
  return {rollF, rollB, bend, tuckF, tuckB, tw};
}
const upside = (tw = 0, flail = 0) => ({rollF: PI, rollB: PI, bend: 0.12 + 0.06 * Math.sin(flail * 3), tuckF: -0.4 + 0.4 * Math.sin(flail * 5), tuckB: -0.4 + 0.4 * Math.sin(flail * 5 + 1.3), tw});

// ---------- people and flat cats ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: true};
const ALL = [], NAMES = new Map(), CUTS = [], MOVERS = [];
const pp = (name, looks, h = 1.7) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const marey = pp('marey', {...BASE, seed: 31, top: '#3a3236', topShade: '#2a2428', hair: '#d8d4cc', face: 'smirk', mustache: '#d8d4cc', buttons: true, tie: '#7a2a2a'}, 1.72);
const helper = pp('helper', {...BASE, seed: 32, top: '#6a5a44', topShade: '#54473a', hair: '#3a2a1c', face: 'happy', apron: '#e8dcc0', apronShade: '#cfc2a4'}, 1.68);
const sci1 = pp('sci1', {...BASE, seed: 33, top: '#7a8a9a', topShade: '#5e6c7a', hair: '#2a2420', face: 'tired', glasses: true, labcoat: '#fbfaf6'}, 1.72);
const sci2 = pp('sci2', {...BASE, seed: 34, top: '#c4553f', topShade: '#9a4232', hair: '#8a5a2a', face: 'shock', labcoat: '#fbfaf6'}, 1.66);
const owner = pp('owner', {...BASE, seed: 11, top: '#e0623f', topShade: '#b94a30', hair: '#5a3a24', face: 'happy'}, 1.7);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const cut = (draw, looks, h = 0.9) => { const c = document.createElement('canvas'); draw(c, looks); const m = L.person(c, [0, -50, 0], h); m.userData.draw = draw; m.userData.base = looks; CUTS.push(m); return m; };
const pose = (m, p = {}) => L.redraw(m, c => m.userData.draw(c, {...m.userData.base, ...p}));
const CAT = cut(drawCat, {fur: 'ginger', collar: true}, 1.3);
const cat = (m, o, p, ps = {}) => { place(m, o, p); pose(m, ps); };
const hideAll = () => { ALL.forEach(m => { m.position.y = -50; }); CUTS.forEach(m => { m.position.y = -50; }); CAT3S.forEach(c => { c.root.position.y = -50; }); MOVERS.forEach(f => f()); };

// ---------- A: the living room ----------
const A = [0, 0, 0];
plane(A, 12, 9, M_WOOD, 0).position.z = A[2] - 0.5;
mesh(scene, new THREE.PlaneGeometry(12, 3.4), M_WALL, V(A, [0, 1.7, -3.0]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(9, 3.4), M_WALL, V(A, [-4.4, 1.7, 1.5]), [0, PI / 2, 0], false);
mesh(scene, new THREE.PlaneGeometry(9, 3.4), M_WALL, V(A, [4.4, 1.7, 1.5]), [0, -PI / 2, 0], false);
rb(scene, 12, 0.1, 0.06, mat('skirt', {color: '#fbf2dc'}), V(A, [0, 0.05, -2.97]), 0.01);
mesh(scene, new THREE.CircleGeometry(1.4, 40), M_RUG, V(A, [-0.6, 0.012, -0.9]), [-PI / 2, 0, 0], false);
// sofa (left) with a fat cushion: the landing spot
const SOFA = grp(scene, V(A, [-1.4, 0, -2.3])); const sofaC = mat('sofa', {color: '#5f8a8a'}), sofaD = mat('sofaD', {color: '#4a7272'});
rb(SOFA, 2.0, 0.42, 0.9, sofaC, [0, 0.21, 0], 0.08); rb(SOFA, 2.0, 0.55, 0.22, sofaC, [0, 0.62, -0.34], 0.08);
rb(SOFA, 0.22, 0.6, 0.9, sofaD, [-0.9, 0.4, 0], 0.08); rb(SOFA, 0.22, 0.6, 0.9, sofaD, [0.9, 0.4, 0], 0.08);
rb(SOFA, 0.75, 0.14, 0.7, mat('cushion', {color: '#e8b830'}), [0.2, 0.49, 0.05], 0.06);
const LANDA = V(A, [-1.2, 0.56, -2.25]);              // top of the yellow cushion
// tall shelf above the sofa (the cat's launch pad) + things on it
const SH = V(A, [-1.25, 1.62, -2.82]);
rb(scene, 1.5, 0.06, 0.32, mat('shelfB', {color: '#a87a4a'}), SH, 0.01);
for (const x of [-0.6, 0.6]) rb(scene, 0.05, 0.16, 0.2, mat('shelfB', {}), V(SH, [x, -0.1, -0.03]), 0.01);
P.books(scene, V(SH, [-0.45, 0.03, -0.02]), 3); P.plant(scene, V(SH, [-0.66, 0.03, 0]), 0.3);
const TOY = grp(scene, V(A, [-0.75, 1.25, -2.6]));      // a feather toy on a string hanging from the shelf
cyl(TOY, 0.004, 0.004, 0.38, mat('string', {color: '#e8e0d0'}), [0, 0.19, 0], [0, 0, 0], 4);
for (const r of [-0.4, 0, 0.4]) { const f = rb(TOY, 0.02, 0.14, 0.04, mat('feather', {color: '#cf3b8a'}), [0, -0.05, 0], 0.01); f.rotation.z = r; }
// window, plants, clock, lamp
P.window_(scene, V(A, [1.2, 1.7, -2.93]), 1.4, 1.2, [0, 0, 0], '#9fc8e8');
P.plant(scene, V(A, [3.6, 0, -2.5]), 1.5); P.plant(scene, V(A, [-3.6, 0, -2.5]), 1.2); P.clock(scene, V(A, [-2.9, 2.3, -2.93]), [0, 0, 0]);
// desk corner (right) with an office chair
const DESK = P.table(scene, V(A, [2.6, 0, -2.3]), 1.4, 0.7, 0.75, '#8a5a3a');
P.lamp(scene, V(A, [3.0, 0.77, -2.45]), '#e8b84a'); P.papers(scene, V(A, [2.3, 0.77, -2.3]), 4); P.teacup(scene, V(A, [2.7, 0.77, -2.15]), 1.2);
const CHAIR = grp(scene, V(A, [2.4, 0, -1.4]));
{ const blk = mat('chairB', {color: '#2e3036'}), seat = mat('chairS', {color: '#3f6fa0'});
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; rb(CHAIR, 0.3, 0.04, 0.05, blk, [Math.cos(a) * 0.15, 0.05, Math.sin(a) * 0.15], 0.01, [0, -a, 0]); ball(CHAIR, 0.03, blk, [Math.cos(a) * 0.29, 0.03, Math.sin(a) * 0.29], 8); }
  cyl(CHAIR, 0.03, 0.03, 0.36, mat('chrome', {color: '#b8bcc4', metalness: 0.4, roughness: 0.35}), [0, 0.25, 0], [0, 0, 0], 10);
  rb(CHAIR, 0.5, 0.08, 0.48, seat, [0, 0.46, 0], 0.04);
  rb(CHAIR, 0.46, 0.5, 0.07, seat, [0, 0.82, -0.24], 0.04); cyl(CHAIR, 0.02, 0.02, 0.3, blk, [0, 0.58, -0.25], [0, 0, 0], 6); }
const CHAIR_SEAT = 0.5;
const SIGN_DT = panel(scene, sign([['PLEASE', '#2a2320', 70], ["DON'T TEST", '#cf3b2c', 74]], {w: 512, h: 256, bg: '#fff0c0', size: 70}), 0.9, 0.45, V(A, [0, HIDE, 0]), [0, 0, 0]);
MOVERS.push(() => { SIGN_DT.position.y = HIDE; });

// ---------- B: the court of physics ----------
const B = [300, 0, 0];
plane(B, 14, 12, M_MARBLE, 0);
mesh(scene, new THREE.PlaneGeometry(14, 6), mat('courtW', {color: '#6a4a5a'}), V(B, [0, 3, -4.2]), [0, 0, 0], false);
for (const x of [-3.2, -1.9, 1.9, 3.2]) { cyl(scene, 0.22, 0.25, 4.2, mat('column', {color: '#ece4d6'}), V(B, [x, 2.1, -3.6]), [0, 0, 0], 16); rb(scene, 0.7, 0.18, 0.7, mat('column', {}), V(B, [x, 0.09, -3.6]), 0.02); rb(scene, 0.7, 0.18, 0.7, mat('column', {}), V(B, [x, 4.2, -3.6]), 0.02); }
const TAB = grp(scene, V(B, [0, 0, -2.6]));
rb(TAB, 2.3, 3.0, 0.3, M_STONE, [0, 1.85, 0], 0.18);
rb(TAB, 2.7, 0.35, 0.6, M_STONE, [0, 0.175, 0], 0.05);
panel(TAB, sign([['LAW OF', '#2a2320', 70], ['PHYSICS', '#2a2320', 86], ['', '#2a2320', 30], ['NO PUSH', '#7a2a2a', 64], ['=', '#7a2a2a', 64], ['NO SPIN', '#7a2a2a', 64]], {w: 512, h: 640, bg: '#c8c2b8', size: 70, border: false}), 1.9, 2.4, [0, 1.85, 0.16]);
const CRACK = panel(TAB, tex(512, 640, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#2a2320'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(256, 0); g.lineTo(230, 120); g.lineTo(290, 220); g.lineTo(240, 330); g.lineTo(300, 460); g.lineTo(260, 640); g.moveTo(290, 220); g.lineTo(400, 260); g.moveTo(240, 330); g.lineTo(120, 380); g.stroke(); }), 1.9, 2.4, [0, 1.85, 0.165]);
CRACK.material.transparent = true; CRACK.material.alphaTest = 0.4;
const STICK = panel(TAB, sign([['LOOPHOLE', '#2a2320', 96]], {w: 512, h: 192, bg: '#ffe14a', size: 96}), 1.5, 0.56, [0.15, 1.2, 0.19], [0, 0, -0.18]);
const GAVEL = grp(scene, V(B, [1.55, 1.17, -1.6]));       // hinge at the end of the handle
{ const gw = mat('gavel', {color: '#6a3a1e'}); cyl(GAVEL, 0.03, 0.03, 0.55, gw, [-0.27, 0, 0], [0, 0, PI / 2], 10); cyl(GAVEL, 0.1, 0.1, 0.3, gw, [-0.56, 0, 0], [PI / 2, 0, 0], 16); cyl(GAVEL, 0.105, 0.105, 0.04, mat('gavelB', {color: '#c9a24a'}), [-0.56, 0, 0.1], [PI / 2, 0, 0], 16); cyl(GAVEL, 0.105, 0.105, 0.04, mat('gavelB', {}), [-0.56, 0, -0.1], [PI / 2, 0, 0], 16); }
const BENCH = rb(scene, 1.6, 1.0, 0.8, M_DWOOD, V(B, [1.1, 0.5, -1.6]), 0.04);
rb(scene, 0.5, 0.06, 0.5, mat('block', {color: '#4a2a18'}), V(B, [0.99, 1.03, -1.6]), 0.02);   // sound block for the gavel
const CUSHB = rb(scene, 0.9, 0.16, 0.7, mat('cushR', {color: '#c4553f'}), V(B, [-0.6, 0.08, -1.2]), 0.07);
const LANDB = V(B, [-0.6, 0.16, -1.2]);
const CASE = grp(scene, V(B, [0, HIDE, 0]));
rb(CASE, 0.42, 0.3, 0.12, mat('case', {color: '#6a3a1e'}), [0, 0.15, 0], 0.03); rb(CASE, 0.14, 0.05, 0.03, mat('gavelB', {}), [0, 0.33, 0], 0.01);
panel(CASE, sign([['LOOPHOLE', '#2a2320', 80]], {w: 384, h: 128, bg: '#ffe14a', size: 80, border: false}), 0.32, 0.1, [0, 0.16, 0.065]);
MOVERS.push(() => { CASE.position.y = HIDE; });
function gavel(t, hit) { const up = smooth(at(t, hit - 0.6, hit - 0.2)); GAVEL.rotation.z = t < hit - 0.2 ? -0.9 * up : t < hit ? -0.9 * (1 - Math.pow(at(t, hit - 0.2, hit), 2)) : -0.12 * Math.abs(Math.sin((t - hit) * 18)) * Math.exp(-(t - hit) * 7); }

// ---------- C: Marey's studio, 1894 ----------
const C = [600, 0, 0];
plane(C, 12, 10, M_DWOOD, 0);
mesh(scene, new THREE.PlaneGeometry(6, 4.2), M_BACK, V(C, [0.8, 2.1, -2.6]), [0, 0, 0], false);
mesh(scene, new THREE.PlaneGeometry(12, 5), mat('studioW', {color: '#6a5440'}), V(C, [0, 2.5, -3.2]), [0, 0, 0], false);
const MCAM = grp(scene, V(C, [-1.6, 0, -0.2]), [0, 0.5, 0]);
{ const wd = mat('camW', {color: '#8a5a32'}), br = mat('brass', {color: '#c9a24a', metalness: 0.4, roughness: 0.4});
  for (const a of [0, 2.1, 4.2]) { const lg = cyl(MCAM, 0.02, 0.025, 1.3, wd, [Math.sin(a) * 0.22, 0.62, Math.cos(a) * 0.22], [Math.cos(a) * 0.18, 0, -Math.sin(a) * 0.18], 6); }
  rb(MCAM, 0.5, 0.45, 0.45, wd, [0, 1.48, 0], 0.03); rb(MCAM, 0.22, 0.32, 0.36, mat('bellows', {color: '#2a2420'}), [0.33, 1.48, 0], 0.02);
  cyl(MCAM, 0.1, 0.1, 0.16, br, [0.52, 1.48, 0], [0, 0, PI / 2], 16); cyl(MCAM, 0.07, 0.07, 0.02, mat('lens', {color: '#1a2a3a'}), [0.61, 1.48, 0], [0, 0, PI / 2], 16); }
const FLASH = ball(scene, 0.25, glow('#fff6d0', 1.6), V(C, [-1.2, HIDE, 0]), 14);
const STRIPT = tex(1536, 384, (g, w, h) => {
  g.fillStyle = '#141210'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8dcc4'; for (let x = 20; x < w; x += 48) { g.fillRect(x, 14, 24, 22); g.fillRect(x, h - 36, 24, 22); }
  for (let i = 0; i < 6; i++) { const cx = 128 + i * 256, cy = h / 2, a = PI - (PI * i / 5); g.fillStyle = '#2a2622'; g.fillRect(cx - 112, 50, 224, h - 100);
    g.save(); g.translate(cx, cy - 10 + i * 14); g.fillStyle = '#f4ead6'; g.strokeStyle = '#f4ead6'; g.lineCap = 'round';
    g.save(); g.rotate(i < 3 ? 0.25 : -0.15); g.scale(1, Math.cos(a) >= 0 ? 1 : -1);   // body flips over frame by frame
    g.beginPath(); g.ellipse(0, 0, 62, 26, 0, 0, 7); g.fill(); g.beginPath(); g.arc(58, -18, 22, 0, 7); g.fill();
    g.beginPath(); g.moveTo(48, -34); g.lineTo(54, -54); g.lineTo(64, -36); g.moveTo(64, -34); g.lineTo(74, -52); g.lineTo(78, -32); g.fill();
    g.lineWidth = 11; for (const lx of [-40, -24, 26, 40]) { g.beginPath(); g.moveTo(lx, 14); g.lineTo(lx + (i > 3 ? 0 : 10), 52 - (i === 2 ? 22 : 0)); g.stroke(); }
    g.lineWidth = 9; g.beginPath(); g.moveTo(-58, -6); g.quadraticCurveTo(-96, -30, -88, -62); g.stroke(); g.restore(); g.restore();
    g.fillStyle = '#e8dcc4'; g.font = '700 26px "Silkscreen", monospace'; g.fillText(String(i + 1), cx - 100, 78); }
});
const STRIP = panel(scene, STRIPT, 3.6, 0.9, V(C, [0.8, HIDE, -2.4]), [0, 0, 0], true);
const FAN = grp(scene, V(C, [-0.65, 0, -0.9]), [0, 0.7, 0]);
{ const fm = mat('fan', {color: '#3f6f5a'}); cyl(FAN, 0.2, 0.24, 0.06, fm, [0, 0.03, 0], [0, 0, 0], 16); cyl(FAN, 0.025, 0.025, 1.0, fm, [0, 0.55, 0], [0, 0, 0], 8);
  mesh(FAN, new THREE.TorusGeometry(0.3, 0.015, 6, 32), fm, [0, 1.15, 0], [0, PI / 2, 0]); cyl(FAN, 0.07, 0.07, 0.12, fm, [-0.06, 1.15, 0], [0, 0, PI / 2], 12); }
const BLADES = grp(FAN, [0.04, 1.15, 0]); for (let i = 0; i < 3; i++) { const b = rb(BLADES, 0.02, 0.24, 0.1, mat('blade', {color: '#e8dcc0'}), [0, 0.13, 0], 0.01); const pv = grp(BLADES, [0, 0, 0], [i * 2.09, 0, 0]); pv.add(b); }
const NO1 = mesh(scene, new THREE.PlaneGeometry(0.9, 0.9), noMat(), V(C, [0, HIDE, 0]), [0, 0, 0], false);
const NO2 = mesh(scene, new THREE.PlaneGeometry(0.45, 0.45), noMat(), V(C, [0, HIDE, 0]), [0, 0, 0], false);
const AIRS = Array.from({length: 6}, (_, i) => mesh(scene, new THREE.PlaneGeometry(0.5, 0.03), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false}), V(C, [0, HIDE, 0]), [0, 0, 0], false));
MOVERS.push(() => { FLASH.position.y = HIDE; STRIP.position.y = HIDE; NO1.position.y = HIDE; NO2.position.y = HIDE; AIRS.forEach(a => { a.position.y = HIDE; }); });

// ---------- E: the lab, 1969 ----------
const E = [1200, 0, 0];
plane(E, 10, 8, M_LAB, 0);
mesh(scene, new THREE.PlaneGeometry(10, 3.6), mat('labW', {color: '#c8d4c0'}), V(E, [0, 1.8, -3.0]), [0, 0, 0], false);
rb(scene, 3.0, 1.5, 0.08, mat('boardF', {color: '#7a5a3a'}), V(E, [0.3, 1.75, -2.94]), 0.02);
panel(scene, tex(1024, 512, (g, w, h) => { g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); brush(g, w, h, '#3a5646', 60, 60, 0.3); g.fillStyle = '#f4f2e8'; g.strokeStyle = '#f4f2e8';
  g.font = '700 54px "Silkscreen", monospace'; g.fillText('L = 0', 60, 100); g.fillText('I1w1 + I2w2 = 0', 60, 190); g.fillText('???', 60, 280);
  g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.ellipse(760, 300, 120, 50, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(880, 255, 38, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(640, 300); g.quadraticCurveTo(580, 240, 600, 190); g.stroke(); g.beginPath(); g.arc(760, 300, 170, -2.4, -0.6); g.stroke(); g.beginPath(); g.moveTo(905, 165); g.lineTo(930, 195); g.lineTo(890, 200); g.stroke(); }), 2.85, 1.38, V(E, [0.3, 1.75, -2.89]));
const YEARS = [1894, 1910, 1925, 1940, 1955, 1969].map(y => tex(256, 256, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#cf3b2c'; g.fillRect(0, 0, w, 60); g.fillStyle = '#2a2320'; g.font = '80px "Archivo Black", sans-serif'; g.textAlign = 'center'; g.fillText(String(y), w / 2, 180); }));
const CAL = panel(scene, YEARS[0], 0.6, 0.6, V(E, [-1.9, 1.95, -2.9]));
const PAGE = panel(scene, YEARS[0], 0.6, 0.6, V(E, [0, HIDE, 0]));
P.table(scene, V(E, [2.6, 0, -2.2]), 1.4, 0.7, 0.75, '#8a8a80'); P.papers(scene, V(E, [2.4, 0.77, -2.2]), 6); P.books(scene, V(E, [2.9, 0.77, -2.3]), 3);
MOVERS.push(() => { PAGE.position.y = HIDE; });

// ---------- D: the blueprint space (how it works) ----------
const D = [900, 0, 0];
plane(D, 20, 20, M_GRID, 0);
function arrow(color, r = 0.24, len = 4.0) {
  const g = grp(scene, [0, HIDE, 0]); const m = glow(color, 1.0);
  const inner = grp(g, [0, 0, 0], [0, PI / 2, 0]);
  mesh(inner, new THREE.TorusGeometry(r, 0.014, 6, 40, len), m, [0, 0, 0], [0, 0, 0], false);
  const head = mesh(inner, new THREE.ConeGeometry(0.04, 0.09, 10), m, [Math.cos(len) * r, Math.sin(len) * r, 0], [0, 0, len], false);
  return g;
}
const ARF = arrow('#4ac0ff', 0.24, 4.2), ARB = arrow('#ff9a3a', 0.24, 1.0), ARF2 = arrow('#4ac0ff', 0.24, 1.0), ARB2 = arrow('#ff9a3a', 0.24, 4.2);
const SPIN0 = panel(scene, sign([['TOTAL SPIN', '#2a2320', 60], ['0', '#cf3b2c', 120]], {w: 384, h: 256, bg: '#ffffff', size: 60}), 0.6, 0.4, V(D, [0, HIDE, 0]), [0, 0, 0], false);
MOVERS.push(() => { [ARF, ARB, ARF2, ARB2].forEach(a => { a.position.y = HIDE; }); SPIN0.position.y = HIDE; });
const arrowAt = (a, c, side, spin, s = 1) => { const h = c[side]; const w = new THREE.Vector3(); h.roll.getWorldPosition(w); const off = new THREE.Vector3(h.sg * 0.09, 0, 0).applyQuaternion(h.bend.getWorldQuaternion(new THREE.Quaternion())).multiplyScalar(c.root.scale.x);
  a.position.copy(w).add(off); a.quaternion.copy(h.bend.getWorldQuaternion(new THREE.Quaternion())); a.rotateX(spin); a.scale.setScalar(s * c.root.scale.x); };

// ---------- cats used in shots ----------
const KIT = makeCat3(scene);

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
    ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); CUTS.forEach(m => { if (m.position.y > -40 && !m.userData.noFace) L.face(m); }); whip(t, this); }}); }
const ws = i => WORDS[i].s;
const strip = w => w.replace(/[.,?!:]+$/g, '').replace(/\.\.\.$/, '');
const wi = (w, n = 1) => { let c = 0; for (let i = 0; i < WORDS.length; i++) if (strip(WORDS[i].w) === w && ++c === n) return i; throw new Error('no word ' + w); };
const word = w => { const i = WORDS.findIndex(x => x.w.replace(/[.,?!:]/g, '').toLowerCase() === w.toLowerCase()); return i < 0 ? 0 : WORDS[i].s; };
// a fall: from y0 to the landing y over [t0, t1] with gravity easing; squash on landing
const fallY = (t, t0, t1, y0, y1) => { const u = at(t, t0, t1); return y0 + (y1 - y0) * u * u; };
const STAND = 0.245;   // root height above the ground when the cat stands

// 1. Hook (expectation): the Law of Physics, a gavel slams. "Nothing to push."
S(0, 1.3, B, 'drama', (t, k) => {
  STICK.visible = false; CRACK.visible = false; gavel(t, 0.62);
  view(B, [0.4, 1.5, -2.2, 6.2, 10, 4], [0.4, 1.55, -2.2, 5.4, 6, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[0.62, 0.16, 0.25]]}, focusOn: () => V(B, [0, 1.9, -2.5]), whipOut: 1, fade: 0});
// 2. Reality: a cat drops in, spins, lands on the cushion; LOOPHOLE slaps the tablet, it cracks. "Yet she spins."
S(1.3, 2.25, B, 'court', (t, k) => {
  const land = 1.95; gavel(9, 9);
  const u = at(t, 1.32, 1.9), y = t < land ? fallY(t, 1.3, land, 1.6, 0) : 0;
  KIT.place(LANDB, [0, STAND + y + 0.02, 0], 0.35, 1.0);
  KIT.pose(t < land ? righting(u, t * 8) : {tw: t * 8});
  if (t > land) KIT.root.scale.set(1.1, 0.85 + 0.15 * smooth(at(t, land, land + 0.2)), 1.1);
  STICK.visible = t > 2.02; const s = 1 + 2.2 * (1 - smooth(at(t, 2.02, 2.12))); STICK.scale.set(s, s, 1);
  CRACK.visible = t > 2.1;
  view(B, [-0.2, 0.75, -1.5, 4.4, 10, 6], [-0.2, 0.8, -1.6, 4.0, 10, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[1.98, 0.14, 0.2]]}, focusOn: () => V(B, [-0.6, 0.4, -1.2]), whipIn: 1, fade: 0});
// 3. "A cat falls upside down, with nothing to grab." Slow motion beside the shelf.
S(2.25, 5.3, A, 'day', (t, k) => {
  const y = 1.25 - 0.18 * at(t, 2.25, 5.3);
  KIT.place(A, [-1.2, y, -2.25], 0.2, 1.0); KIT.pose(upside(t * 6, t));
  TOY.rotation.z = 0.3 * Math.sin(t * 2.2);
  view(A, [-1.15, 0.85, -2.25, 3.0, 12, 4], [-1.15, 0.8, -2.25, 2.7, 20, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('nothing', 2)), 0.1, 0.25]]}, focusOn: () => V(A, [-1.2, 1.1, -2.25]), whipIn: 1});
// 4. "Half a second later, four paws land flat."
S(5.3, 8.5, A, 'day', (t, k) => {
  const land = word('land') - 0.05, u = at(t, 5.4, land - 0.25);
  const y = t < land ? 1.07 - (1.07 - (LANDA[1] + STAND)) * Math.pow(at(t, 5.4, land), 3) : LANDA[1] + STAND;
  KIT.place([LANDA[0], 0, LANDA[2]], [0, y, 0], 0.2, 1.0);
  KIT.pose(t < land - 0.25 ? righting(u, t * 6) : {tw: t * 6});
  if (t > land) KIT.root.scale.set(1.08, 0.86 + 0.14 * smooth(at(t, land, land + 0.25)), 1.08);
  view(A, [-1.2, 1.25, -2.25, 2.6, 28, 4], [-1.2, 1.25, -2.25, 2.6, 28, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('land'), 0.14, 0.25]]}, focusOn: () => V(A, [-1.2, 0.8, -2.25])});
// 5. "Physics says that's illegal." The court again: the gavel bangs, the tablet frowns.
S(8.5, 10.3, B, 'court', (t, k) => {
  STICK.visible = false; CRACK.visible = false; gavel(t, word('illegal') + 0.15);
  view(B, [0.5, 1.4, -2.0, 5.6, -12, 4], [0.5, 1.45, -2.0, 5.0, -8, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('illegal') + 0.15, 0.16, 0.25]]}, focusOn: () => V(B, [0, 1.8, -2.5]), whipIn: 1});
// 6. "Lift your feet off the floor and try to turn your chair. You can't." The cat on the office chair wriggles; the chair won't turn.
S(10.3, 13.4, A, 'day', (t, k) => {
  const wr = t > 11.3 && t < 13.0, tl = wr ? 22 * Math.sin(t * 16) : 0;
  CHAIR.rotation.y = wr ? 0.03 * Math.sin(t * 16 + 1) : 0;
  cat(CAT, A, [2.4, CHAIR_SEAT, -1.4], {pose: wr ? 'paws' : 'sit', eyes: t > 12.6 ? 'smug' : wr ? 'shock' : 'big', tilt: tl, tail: t * 6});
  view(A, [2.4, 0.55, -1.5, 3.4, 8, 6], [2.4, 0.6, -1.5, 3.0, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word("can't"), 0.14, 0.25]]}, focusOn: () => V(A, [2.4, 0.9, -1.4]), whipIn: 1});
// 7. "In 1894, Étienne-Jules Marey photographed a falling cat." Marey's studio, the helper drops the cat, flash.
S(13.4, 17.5, C, 'sepia', (t, k) => {
  const drop = word('falling') - 0.3;
  place(marey, C, [-0.95, 0, 0.3]); L.act(marey, {face: 'smirk', reach: V(C, [-1.07, 1.45, -0.45])});
  place(helper, C, [1.1, 0, -1.4]); L.act(helper, {face: 'happy', reach: t < drop ? V(C, [0.6, 1.35, -1.3]) : undefined, wave: t > drop ? 40 : undefined});
  const y = t < drop ? 1.3 : Math.max(STAND, 1.3 - 4.9 * Math.pow(t - drop, 2));
  KIT.place(C, [0.35, y, -1.3], 0.25, 1.0);
  KIT.pose(t < drop ? upside(t * 4, 0) : righting(at(t, drop, drop + 0.45), t * 6));
  const fl = word('photographed'); FLASH.position.set(...V(C, [-1.6, 1.9, -0.2])); FLASH.scale.setScalar(Math.max(0.01, 1 - Math.abs(t - fl - 0.1) * 5) * 1.3); if (Math.abs(t - fl - 0.1) > 0.2) FLASH.position.y = HIDE;
  view(C, [0.1, 0.85, -0.6, 5.8, 14, 6], [0.1, 0.85, -0.6, 5.2, 8, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('photographed') + 0.1, 0.12, 0.25]]}, focusOn: () => V(C, [0, 1.2, -0.8]), whipIn: 1});
// 8. "She started with zero spin. And still turned." The chronophotograph strip slides past.
S(17.5, 20.6, C, 'sepia', (t, k) => {
  STRIP.position.set(...V(C, [0.8 + 1.2 - 2.4 * smooth(k), 1.6, -2.4]));
  view(C, [0.8, 1.3, -2.4, 4.0, 0, 2], [0.8, 1.3, -2.4, 3.7, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('turned'), 0.12, 0.25]]}, focusOn: () => V(C, [0.8, 1.6, -2.4]), whipIn: 1});
// 9. "Not air. Not her tail. Cats without tails do it too." A fan (no), the tail (no), a tailless cat flips anyway.
S(20.6, 24.4, C, 'sepia', (t, k) => {
  const tA = word('air'), tT = word('tail'), tF = ws(wi('without')) + 0.1;
  BLADES.rotation.x = t * 20;
  AIRS.forEach((a, i) => { const q = (t * 1.6 + i / 6) % 1; a.position.set(...V(C, [-0.35 + q * 0.9, 1.05 + (i % 3) * 0.12, -0.75 + q * 0.4])); a.rotation.y = -0.35; a.material.opacity = 0.6 * Math.sin(q * PI) * (t < tA + 0.9 ? 1 : 0.2); });
  if (t > tA) { NO1.position.set(...V(C, [-0.63, 1.15, -0.6])); NO1.scale.setScalar(Math.min(1, (t - tA) / 0.12)); }
  const noTail = t > tT + 0.55;
  const y = t < tF ? 1.25 : Math.max(STAND, 1.25 - 3.0 * Math.pow(t - tF, 2));
  KIT.place(C, [0.3, y, -1.0], -0.25, 1.0);
  KIT.pose(t < tF ? {...upside(t * 6, t), tailOn: !noTail} : {...righting(at(t, tF, tF + 0.7), t * 6), tailOn: false});
  if (t > tT && t < tT + 0.55) { NO2.position.set(...V(C, [0.3 - 0.38, 1.28, -0.95])); NO2.scale.setScalar(Math.min(1, (t - tT) / 0.1)); }
  view(C, [-0.15, 0.8, -0.9, 4.2, 8, 6], [-0.1, 0.8, -0.9, 3.8, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('air'), 0.12, 0.2], [word('tail'), 0.12, 0.2]]}, focusOn: () => V(C, [0.2, 1.0, -0.9]), whipIn: 1});
// 10. "It took scientists until 1969 to explain how." The lab: calendar pages fly, two scientists stare at the board.
S(24.4, 28.1, E, 'lab', (t, k) => {
  const yi = Math.min(5, Math.floor(at(t, 24.9, 26.6) * 6)); CAL.material.map = YEARS[yi];
  if (t > 24.9 && t < 26.8) { const q = (t * 4) % 1; PAGE.material.map = YEARS[Math.max(0, yi - 1)]; PAGE.position.set(...V(E, [-1.9 + q * 0.8, 1.95 + q * 0.5, -2.85 + q * 0.6])); PAGE.rotation.set(0, 0, q * 2); }
  place(sci1, E, [-0.4, 0, -1.6]); L.act(sci1, {face: t > 27.0 ? 'smirk' : 'tired', reach: V(E, [-0.2, 1.75, -2.85])});
  place(sci2, E, [1.0, 0, -1.4]); L.act(sci2, {face: t > 27.0 ? 'happy' : 'shock', wave: t > 27.0 ? 60 + 20 * Math.sin(t * 10) : undefined});
  view(E, [0.3, 1.1, -1.8, 5.4, 0, 4], [0.3, 1.1, -1.8, 4.9, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('nineteen')), 0.12, 0.25]]}, focusOn: () => V(E, [0.2, 1.4, -2.0]), whipIn: 1});
// 11. "Here's the trick: she isn't one rigid body. She's two." Blueprint space: the cat floats, then pops into two halves.
const CD = V(D, [0, 1.3, 0]);
S(28.1, 31.65, D, 'plan', (t, k) => {
  const g = smooth(at(t, ws(wi("She's")) + 0.1, ws(wi("She's")) + 0.35)) * 0.16;
  KIT.place(CD, [0, Math.sin(t * 2) * 0.02, 0], 0, 2.2); KIT.pose({rollF: 0, rollB: 0, bend: 0, tuckF: 0, tuckB: 0, tw: t * 4, gap: g});
  view(CD, [0, -0.3, 0, 3.6, 25, 10], [0, -0.3, 0, 3.2, 30, 12], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi("She's")) + 0.15, 0.16, 0.25]]}, focusOn: () => CD, whipIn: 1});
// 12. "A front half and a back half, joined by a bendy spine."
S(31.65, 35.5, D, 'plan', (t, k) => {
  const g = 0.16 * (1 - smooth(at(t, word('bendy') - 0.1, word('bendy') + 0.25))), b = 0.5 * Math.sin(at(t, word('bendy'), 35.5) * PI * 2) * smooth(at(t, word('bendy'), word('bendy') + 0.2));
  KIT.place(CD, [0, 0, 0], 0, 2.2); KIT.pose({rollF: 0, rollB: 0, bend: b, tw: t * 4, gap: g});
  view(CD, [0, -0.3, 0, 3.4, 0, 8], [0, -0.3, 0, 3.1, 6, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => CD});
// 13. "First, she tucks her front legs in and stretches her back legs out. The small front spins a lot. The long back barely moves."
const P1 = [word('First') + 0.4, ws(wi('small')), ws(wi('long')) + 0.9];
const phase1 = t => { const tk = smooth(at(t, P1[0], P1[0] + 1.4)), r = ease(at(t, P1[1], P1[2]));
  return {rollF: PI - (PI - 0.18) * r, rollB: PI + 0.35 * r, bend: 0.55, tuckF: tk, tuckB: -tk}; };
S(35.5, 42.85, D, 'plan', (t, k) => {
  const p = phase1(t); KIT.place(CD, [0, 0.1, 0], 0, 2.2, 0); KIT.pose({...p, tw: t * 4});
  if (t > P1[1] - 0.2) { arrowAt(ARF, KIT, 'F', t * 3, 1.0); arrowAt(ARB, KIT, 'B', 0, 0.9); }
  view(CD, [0, -0.25, 0, 3.5, 35, 14], [0, -0.25, 0, 3.1, 45, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('spins', 2)), 0.12, 0.25]]}, focusOn: () => CD, whipIn: 1});
// 14. "Then she swaps: back legs in, front legs out. Now the back spins, and the front hardly moves."
const P2 = [ws(wi('Back')), ws(wi('Now')), ws(wi('moves', 2)) + 0.4];
S(42.85, 48.45, D, 'plan', (t, k) => {
  const sw = smooth(at(t, P2[0], P2[0] + 1.3)), r = ease(at(t, P2[1], P2[2]));
  KIT.place(CD, [0, 0.1, 0], 0, 2.2); KIT.pose({rollF: 0.18 - 0.18 * r, rollB: PI + 0.35 + (PI - 0.35) * r, bend: 0.55 * (1 - 0.3 * r), tuckF: 1 - 2 * sw, tuckB: -1 + 2 * sw, tw: t * 4});
  if (t > P2[1] - 0.2) { arrowAt(ARB2, KIT, 'B', -t * 3, 1.0); arrowAt(ARF2, KIT, 'F', 0, 0.9); }
  view(CD, [0, -0.25, 0, 3.5, -35, 14], [0, -0.25, 0, 3.1, -45, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('spins', 3)), 0.12, 0.25]]}, focusOn: () => CD, whipIn: -1});
// 15. "Total spin stays zero. Paws point down anyway." Back in the room: the cat lands on the cushion.
S(48.45, 51.75, A, 'warm', (t, k) => {
  const land = word('Paws') + 0.15;
  const y = t < land ? 1.2 - (1.2 - (LANDA[1] + STAND)) * Math.pow(at(t, 48.5, land), 2) : LANDA[1] + STAND;
  KIT.place([LANDA[0], 0, LANDA[2]], [0, y, 0], 0.25, 1.0);
  KIT.pose(t < land - 0.2 ? righting(0.55 + 0.45 * at(t, 48.5, land - 0.2), t * 6) : {tw: t * 6});
  if (t > land) KIT.root.scale.set(1.08, 0.86 + 0.14 * smooth(at(t, land, land + 0.25)), 1.08);
  const tz = ws(wi('zero', 2)); if (t > tz - 0.1) { SPIN0.position.set(...V(A, [-0.45, 1.2, -2.0])); SPIN0.rotation.set(0, 0.2, -0.06); SPIN0.scale.setScalar(Math.min(1, (t - tz + 0.1) / 0.15)); }
  view(A, [-1.1, 0.75, -2.2, 3.4, 15, 6], [-1.1, 0.7, -2.2, 3.1, 10, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Paws') + 0.15, 0.14, 0.25]]}, focusOn: () => V(A, [-1.1, 0.9, -2.25]), whipIn: 1});
// 16. "Don't test it. Falls still hurt." The cat naps safe on the cushion; the owner holds up a sign.
S(51.75, 53.85, A, 'warm', (t, k) => {
  cat(CAT, LANDA, [0, -0.0, 0.05], {pose: 'loaf', eyes: 'closed', tail: t * 2});
  place(owner, A, [0.2, 0, -1.55]); L.act(owner, {face: 'smirk', reach: V(A, [-0.2, 1.6, -1.35])});
  SIGN_DT.position.set(...V(A, [-0.4, 1.75, -1.3])); SIGN_DT.rotation.set(0, 0.25, 0.06);
  view(A, [-0.5, 1.0, -1.8, 4.0, 10, 4], [-0.5, 1.0, -1.8, 3.7, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('Falls')), 0.1, 0.25]]}, focusOn: () => V(A, [-0.6, 1.0, -1.8]), whipIn: 1});
// 17. "Cats. Lawyers of physics." The cat in a tie, with a LOOPHOLE briefcase, in front of the cracked law.
S(53.85, 56.0, B, 'court', (t, k) => {
  STICK.visible = true; STICK.scale.set(1, 1, 1); CRACK.visible = true; gavel(9, 9);
  cat(CAT, B, [0.0, 0, -0.6], {pose: 'sit', eyes: t > 54.8 ? 'smug' : 'big', tie: '#2f4a8a', tilt: t > 54.8 ? 8 : 0, tail: t * 3});
  CASE.position.set(...V(B, [0.4, 0, -0.5])); CASE.rotation.y = -0.2;
  view(B, [0.1, 0.35, -0.6, 3.0, 0, 8], [0.1, 0.35, -0.6, 2.7, 0, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('Lawyers')), 0.14, 0.25]]}, focusOn: () => V(B, [0.1, 0.8, -0.6]), whipIn: 1});
// 18. Loop: "Why does she land perfectly? Because" — the cat steps off the shelf and tips over, upside down.
S(56.0, SEC, A, 'day', (t, k) => {
  const off = 57.3, sy = SH[1] + 0.03 + STAND;
  const x = t < off ? -0.95 + 0.4 * at(t, 56.0, 57.0) + 0.3 * at(t, 57.0, off) : -0.25 + 0.3 * at(t, off, SEC);
  const y = t < off ? sy : sy - 1.2 * Math.pow(t - off, 2);
  const tip = smooth(at(t, off + 0.05, SEC));
  KIT.place([0, 0, SH[2] + 0.02], [x, y, 0], 0, 1.0, -tip * 1.3);
  KIT.pose(t < off ? {run: t * 12, tw: t * 5} : {rollF: PI * tip, rollB: PI * tip, bend: 0.1, tuckF: -0.4, tuckB: -0.4, tw: t * 8});
  view(A, [-0.75, 1.35, -2.5, 3.0, 15, 4], [-0.65, 1.3, -2.5, 2.7, 20, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[ws(wi('land', 2)), 0.12, 0.25]]}, focusOn: () => V(A, [-0.7, 1.75, -2.7]), whipIn: 1, fade: 0.25});

// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.15, lines: [['PHYSICS', '#ffffff'], ['SAYS', '#ffffff'], ['IMPOSSIBLE', '#e6b543']]};
const STAMPS = [{t: word('illegal'), to: word('illegal') + 1.0, text: 'ILLEGAL', words: ['illegal.']}, {t: ws(wi('You')), to: ws(wi('You')) + 0.9, text: 'NOPE', words: ["can't."]},
  {t: ws(wi('two')), to: ws(wi('two')) + 0.9, text: 'TWO!', words: ['two.']}, {t: ws(wi('zero', 2)), to: ws(wi('zero', 2)) + 1.0, text: 'SPIN = 0', words: ['zero.']}];
const LABELS = [
  {from: 6.0, to: 7.4, text: '0.5 S', sub: 'MID-AIR', at: () => V(LANDA, [0, 0.7, 0])},
  {from: ws(wi('eighteen')), to: ws(wi('Marey')) + 1.0, text: '1894', sub: 'MAREY', at: () => V(C, [-0.95, 1.6, 0.3])},
  {from: ws(wi('nineteen')), to: ws(wi('how')) + 0.6, text: '1969', sub: 'KANE & SCHER', at: () => V(E, [0.3, 2.0, -2.9])},
  {from: ws(wi('front')), to: ws(wi('back')) - 0.05, text: 'FRONT', sub: 'HALF', at: () => V(CD, [0.5, 0.15, 0])},
  {from: ws(wi('back')), to: ws(wi('bendy')), text: 'BACK', sub: 'HALF', at: () => V(CD, [-0.5, 0.15, 0])},
  {from: ws(wi('small')), to: ws(wi('long')), text: 'FRONT', sub: 'SPINS A LOT', at: () => V(CD, [0.45, 0.25, 0])},
  {from: ws(wi('long')), to: P1[2] + 0.4, text: 'BACK', sub: 'BARELY MOVES', at: () => V(CD, [-0.45, 0.25, 0])},
  {from: ws(wi('Now')), to: ws(wi('spins', 3) + 1) + 0.3, text: 'BACK', sub: 'SPINS', at: () => V(CD, [-0.45, 0.25, 0])},
  {from: ws(wi('spins', 3) + 1) + 0.3, to: 48.4, text: 'FRONT', sub: 'HARDLY MOVES', at: () => V(CD, [0.45, 0.25, 0])},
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
  const L1 = [['NOTHING', '#ffffff'], ['TO PUSH.', '#ffffff'], ['YET IT', '#ffffff'], ['SPINS', '#e6b543']]; const size = Math.round(W * 0.15);
  g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  L1.forEach(([s, c], i) => { const y = H * 0.05 + i * size * 1.02; g.lineWidth = W * 0.05; g.strokeStyle = '#000'; g.strokeText(s, W / 2, y); g.fillStyle = c; g.fillText(s, W / 2, y); });
  g.restore();
}

// collision check (make_chk.mjs calls window.chkAll()); the 3D cat is checked as a box too
function _chk(t) {
  const out = [], meshes = [], catMeshes = new Set(); scene.updateMatrixWorld(true);
  CAT3S.forEach(c => c.root.traverse(m => { if (m.isMesh) catMeshes.add(m); }));
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || CUTS.includes(m) || catMeshes.has(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry', 'TorusGeometry', 'ConeGeometry'].includes(gt)) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 30) return; meshes.push([m, bb]); });
  const cam3 = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam3)) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of [...ALL, ...CUTS]) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.6, w = h * 0.12, d = h * 0.05;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 11) continue;
      out.push((NAMES.get(p) || 'cat') + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  for (const c of CAT3S) { if (c.root.position.y < -40) continue; c.root.traverse(m => { if (!m.isMesh || m.position.y < -40) return; const cb = new THREE.Box3().setFromObject(m); cb.expandByScalar(-0.012);
    for (const [s, b] of meshes) { if (b.getSize(new THREE.Vector3()).length() > 11) continue; if (cb.intersectsBox(b)) out.push('cat3 x ' + s.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }); }
  return [...new Set(out)];
}
window.chkAll = () => { const res = []; for (let t = 0.1; t < SEC; t += 0.25) { const i = shots.findIndex(s => t < s.to); const s = shots[i < 0 ? shots.length - 1 : i]; world(t); s.camera(t, at(t, s.from, s.to)); const c = _chk(t); if (c.length) res.push(t.toFixed(2) + ' ' + c.join(' | ')); } return res; };
function world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
