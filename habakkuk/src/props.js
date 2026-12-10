// Reusable props for cartoon Shorts (How It Works). Every builder takes a parent group and returns its group.
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const FONT = n => `${n}px "Archivo Black", "Arial Black", sans-serif`;
export const PIX = n => `700 ${n}px "Silkscreen", monospace`;

export function makeProps(L) {
  const {THREE, scene, tex, line, brush, paint, rnd} = L;
  const tickers = [];                                   // world(t) animations of props
  const grp = (parent, at = [0, 0, 0], rot = [0, 0, 0], s = 1) => { const g = new THREE.Group(); g.position.set(...at); g.rotation.set(...rot); g.scale.setScalar(s); (parent || scene).add(g); return g; };
  const mesh = (parent, geo, mat, at = [0, 0, 0], rot = [0, 0, 0], shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(...at); m.rotation.set(...rot); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; };
  const rb = (parent, w, h, d, mat, at, r = 0.02, rot) => mesh(parent, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), mat, at, rot);
  const cyl = (parent, rt, rb_, h, mat, at, rot, seg = 20) => mesh(parent, new THREE.CylinderGeometry(rt, rb_, h, seg), mat, at, rot);
  const ball = (parent, r, mat, at, seg = 16) => mesh(parent, new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.75 | 0)), mat, at);
  const M = {};                                         // shared materials
  const mat = (key, p) => M[key] || (M[key] = paint(p));
  const glow = (color, k = 1.1) => { const m = new THREE.MeshBasicMaterial({color, toneMapped: false}); m.color.multiplyScalar(k); return m; };

  // a painted sign: text lines on a colour, brown border
  function sign(lines, {w = 512, h = 256, bg = '#f3e9cf', fg = '#2a2320', size = 90, font = FONT, border = true, accent = null} = {}) {
    return tex(w, h, (g, W, H) => {
      g.fillStyle = bg; g.fillRect(0, 0, W, H); brush(g, W, H, '#ffffff', 12, 40, 0.08);
      if (accent) { g.fillStyle = accent; g.fillRect(0, 0, W, H * 0.16); g.fillRect(0, H * 0.84, W, H * 0.16); }
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
      const L2 = Array.isArray(lines) ? lines : [lines];
      L2.forEach((s, i) => { const [txt, col, sz] = Array.isArray(s) ? s : [s, fg, size]; g.font = font(sz || size); g.fillStyle = col || fg; g.fillText(txt, W / 2, H * (i + 0.5) / L2.length + (L2.length > 1 ? 0 : 4)); });
      if (border) { line(g, 6, 6, W - 6, 6, 10); line(g, W - 6, 6, W - 6, H - 6, 12); line(g, W - 6, H - 6, 6, H - 6, 12); line(g, 6, H - 6, 6, 6, 10); }
    });
  }
  const panel = (parent, t, w, h, at, rot = [0, 0, 0], basic = false) => mesh(parent, new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({map: t, toneMapped: false}) : paint({map: t}), at, rot, false);

  // ---------- nature ----------
  function pine(parent, at, s = 1, snow = false) {
    const g = grp(parent, at, [0, rnd() * 6, 0], s);
    cyl(g, 0.12, 0.16, 1.0, mat('bark', {color: '#6b4a32'}), [0, 0.5, 0], [0, 0, 0], 8);
    const greens = ['#2f6b4a', '#3a7a52', '#2a5f45'];
    [[1.1, 1.5, 1.1], [0.85, 1.3, 1.85], [0.6, 1.1, 2.5]].forEach(([r, h, y], i) => {
      cyl(g, 0.02, r, h, mat('pine' + i, {color: greens[i]}), [0, y, 0], [0, 0, 0], 10);
      if (snow) cyl(g, 0.02, r * 0.75, h * 0.45, mat('snow', {color: '#f4f8fb'}), [0, y + h * 0.3, 0], [0, 0, 0], 10);
    });
    return g;
  }
  function tree(parent, at, s = 1) {
    const g = grp(parent, at, [0, 0, 0], s);
    cyl(g, 0.12, 0.17, 1.8, mat('bark', {color: '#6b4a32'}), [0, 0.9, 0], [0, 0, 0], 8);
    ball(g, 0.95, mat('leafA', {color: '#5a9b52'}), [0, 2.3, 0]); ball(g, 0.65, mat('leafB', {color: '#6fb062'}), [0.55, 2.0, 0.2]); ball(g, 0.6, mat('leafA', {}), [-0.5, 2.1, -0.2]);
    return g;
  }
  function rock(parent, at, s = 1, colour = '#9a958c') { const m = ball(parent, 0.4 * s, mat('rock' + colour, {color: colour}), at, 7); m.scale.set(1.3, 0.6, 1); m.rotation.y = rnd() * 6; return m; }
  function mountain(parent, at, r, h, colour = '#8ea2b4', snow = true) {
    const g = grp(parent, at);
    cyl(g, 0.0, r, h, mat('mtn' + colour, {color: colour}), [0, h / 2, 0], [0, rnd(), 0], 7);
    if (snow) cyl(g, 0.0, r * 0.32, h * 0.32, mat('snow', {color: '#f4f8fb'}), [0, h * 0.84, 0], [0, rnd(), 0], 7);
    return g;
  }
  function cloud(parent, at, s = 1) {
    const g = grp(parent, at, [0, 0, 0], s); const m = mat('cloud', {color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.25});
    [[0, 0, 0, 1], [1, -0.2, 0, 0.75], [-1, -0.25, 0, 0.7], [0.4, 0.4, 0.1, 0.7]].forEach(([x, y, z, r]) => ball(g, r, m, [x, y, z], 12));
    return g;
  }
  function gull(parent, at, s = 0.5, phase = 0) {
    const g = grp(parent, at, [0, 0, 0], s); const m = mat('gull', {color: '#f6f6f6'}), d = mat('gullTip', {color: '#3a3a3a'});
    ball(g, 0.18, m, [0, 0, 0], 10).scale.set(1.8, 0.8, 0.8);
    const wl = grp(g, [0, 0, 0.05]), wr = grp(g, [0, 0, -0.05]);
    rb(wl, 0.25, 0.03, 0.6, m, [0, 0, 0.3]); rb(wl, 0.15, 0.035, 0.15, d, [0, 0, 0.58]);
    rb(wr, 0.25, 0.03, 0.6, m, [0, 0, -0.3]); rb(wr, 0.15, 0.035, 0.15, d, [0, 0, -0.58]);
    cyl(g, 0.0, 0.05, 0.14, mat('beak', {color: '#f2b632'}), [0.36, 0, 0], [0, 0, -Math.PI / 2], 6);
    g.userData.flap = t => { const a = Math.sin(t * 9 + phase) * 0.6; wl.rotation.x = -a; wr.rotation.x = a; };
    return g;
  }

  // ---------- machines and vehicles ----------
  function plane(parent, at, s = 1, colour = '#7d8a6a', rot = [0, 0, 0]) {   // a WW2 single-engine fighter, nose toward +x
    const g = grp(parent, at, rot, s); const body = mat('plane' + colour, {color: colour}), dark = mat('planeDark', {color: '#3a3d40'});
    const f = cyl(g, 0.16, 0.08, 1.6, body, [0, 0, 0], [0, 0, Math.PI / 2], 12);
    rb(g, 0.45, 0.05, 2.2, body, [0.15, -0.05, 0], 0.02); rb(g, 0.25, 0.04, 0.8, body, [-0.75, 0.02, 0], 0.015); rb(g, 0.25, 0.35, 0.04, body, [-0.75, 0.18, 0], 0.015);
    ball(g, 0.12, glow('#bfe6ff', 0.9), [0.2, 0.15, 0], 10).scale.set(1.6, 0.8, 0.8);
    for (const z of [-0.55, 0.55]) { const r = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), mat('roundel', {color: '#2b4a8a'})); r.position.set(0.15, -0.02, z); r.rotation.x = -Math.PI / 2; g.add(r); const c = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), mat('roundelR', {color: '#c23b2f'})); c.position.set(0.15, -0.019, z); c.rotation.x = -Math.PI / 2; g.add(c); }
    const prop = grp(g, [0.82, 0, 0]); rb(prop, 0.03, 0.7, 0.07, dark, [0, 0, 0], 0.01); ball(g, 0.07, dark, [0.82, 0, 0]);
    g.userData.spin = t => { prop.rotation.x = t * 40; };
    tickers.push(g.userData.spin);
    return g;
  }
  function ship(parent, at, s = 1, colour = '#8d969c') {                     // a small grey escort ship, bow toward +x
    const g = grp(parent, at, [0, 0, 0], s); const m = mat('ship' + colour, {color: colour}), d = mat('shipD', {color: '#5c6468'});
    rb(g, 6, 0.9, 1.3, m, [0, 0.2, 0], 0.25); rb(g, 1.6, 0.7, 0.9, m, [0.4, 1.0, 0], 0.06); rb(g, 0.7, 0.5, 0.6, d, [0.6, 1.6, 0], 0.05);
    cyl(g, 0.18, 0.22, 0.9, d, [-0.6, 1.4, 0], [0, 0, 0], 10); cyl(g, 0.04, 0.04, 1.6, d, [0.6, 2.4, 0], [0, 0, 0], 6);
    rb(g, 0.6, 0.3, 0.4, d, [2.1, 0.8, 0], 0.05); cyl(g, 0.04, 0.04, 0.8, d, [2.6, 0.85, 0], [0, 0, Math.PI / 2], 6);
    return g;
  }
  function motor(parent, at, s = 1) {                                        // a little cooling unit: box, flywheel, chimney
    const g = grp(parent, at, [0, 0, 0], s);
    rb(g, 0.5, 0.35, 0.35, mat('motor', {color: '#3f6f8a'}), [0, 0.18, 0], 0.04);
    rb(g, 0.52, 0.05, 0.37, mat('motorTop', {color: '#2c4f63'}), [0, 0.37, 0], 0.02);
    const fw = grp(g, [0.27, 0.2, 0]); cyl(fw, 0.14, 0.14, 0.04, mat('fly', {color: '#3a3a40'}), [0, 0, 0], [0, 0, Math.PI / 2], 16); rb(fw, 0.05, 0.26, 0.04, mat('flyS', {color: '#c9c2b0'}), [0.03, 0, 0], 0.01);
    cyl(g, 0.04, 0.04, 0.3, mat('pipeM', {color: '#7a7f86'}), [-0.12, 0.5, 0], [0, 0, 0], 8);
    rb(g, 0.16, 0.1, 0.01, mat('plate', {color: '#e3c34a'}), [0, 0.2, 0.18], 0.01);
    tickers.push(t => { fw.rotation.x = t * 14; g.position.y = at[1] + Math.abs(Math.sin(t * 28)) * 0.006 * s; });
    return g;
  }
  // the ice ship: hull of ice blocks, flight deck, island, planes on deck; length along x
  const iceTex = tex(1024, 512, (g, w, h) => {
    g.fillStyle = '#d6f0fa'; g.fillRect(0, 0, w, h); brush(g, w, h, '#ffffff', 60, 60, 0.35); brush(g, w, h, '#b8e0f0', 50, 50, 0.3);
    for (let y = 0; y <= h; y += 64) line(g, 0, y, w, y, 3, '#7fb3c8');
    for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 ? 0 : 64; x < w; x += 128) line(g, x, y, x, y + 64, 3, '#7fb3c8');
  }, [6, 1]);
  const deckTex = tex(1024, 256, (g, w, h) => {
    g.fillStyle = '#6d7880'; g.fillRect(0, 0, w, h); brush(g, w, h, '#7d8890', 40, 50, 0.4);
    g.fillStyle = '#f3efe2'; for (let x = 20; x < w; x += 80) g.fillRect(x, h / 2 - 5, 44, 10);
    g.fillRect(0, 8, w, 6); g.fillRect(0, h - 14, w, 6);
    g.font = FONT(70); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', w * 0.92, h / 2 - 50);
  });
  function carrier(parent, at, s = 1, {planes = 6, motors = 0} = {}) {
    const g = grp(parent, at, [0, 0, 0], s);
    const ice = paint({map: iceTex, roughness: 0.35, emissive: '#a8dcef', emissiveIntensity: 0.12});
    rb(g, 30, 4.4, 6.4, ice, [0, 0.6, 0], 1.2);
    rb(g, 31, 0.3, 6.8, paint({map: deckTex}), [0, 2.9, 0], 0.1);
    rb(g, 3.2, 2.4, 1.2, mat('island', {color: '#9aa6ae'}), [2, 4.2, -2.6], 0.12); rb(g, 1.6, 1.0, 1.0, mat('islandD', {color: '#6d7880'}), [2.2, 5.8, -2.6], 0.08);
    cyl(g, 0.06, 0.06, 2.0, mat('mast', {color: '#3a3d40'}), [2.2, 7.1, -2.6], [0, 0, 0], 6);
    const flag = mesh(g, new THREE.PlaneGeometry(0.9, 0.55), paint({map: union, side: THREE.DoubleSide}), [2.7, 7.7, -2.6], [0, 0, 0], false);
    tickers.push(t => { flag.rotation.y = Math.sin(t * 3) * 0.25; });
    for (let i = 0; i < planes; i++) plane(g, [-11 + i * 3.2, 3.35, (i % 2 ? 1.3 : -0.8)], 1.1, ['#7d8a6a', '#8a8f78', '#6b7a5c'][i % 3]);
    for (let i = 0; i < motors; i++) motor(g, [-13 + (i % 13) * 2.1, 3.05, -2.8 + Math.floor(i / 13) * 1.4], 1.6);
    return g;
  }
  const union = tex(256, 128, (g, w, h) => {
    g.fillStyle = '#21357a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff'; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
    g.strokeStyle = '#c8102e'; g.lineWidth = 9; g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(w / 2 - 22, 0, 44, h); g.fillRect(0, h / 2 - 22, w, 44);
    g.fillStyle = '#c8102e'; g.fillRect(w / 2 - 13, 0, 26, h); g.fillRect(0, h / 2 - 13, w, 26);
  });
  function flagpole(parent, at, h = 3, t2 = union) {
    const g = grp(parent, at); cyl(g, 0.03, 0.035, h, mat('pole', {color: '#d9d3c4'}), [0, h / 2, 0], [0, 0, 0], 8); ball(g, 0.06, mat('gold', {color: '#d9b44a'}), [0, h + 0.04, 0], 10);
    const f = mesh(g, new THREE.PlaneGeometry(0.9, 0.55, 8, 1), paint({map: t2, side: THREE.DoubleSide}), [0.47, h - 0.33, 0], [0, 0, 0], false);
    const pos = f.geometry.attributes.position, base = pos.array.slice();
    tickers.push(t => { for (let i = 0; i < pos.count; i++) { const x = base[i * 3]; pos.array[i * 3 + 2] = Math.sin(t * 5 + x * 6) * 0.06 * (x + 0.45); } pos.needsUpdate = true; });
    return g;
  }

  // ---------- furniture and small props ----------
  function table(parent, at, w = 1.6, d = 0.9, h = 0.75, colour = '#8a5a3a') {
    const g = grp(parent, at); const m = mat('wood' + colour, {color: colour});
    rb(g, w, 0.06, d, m, [0, h, 0], 0.02);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) rb(g, 0.06, h, 0.06, m, [x * (w / 2 - 0.08), h / 2, z * (d / 2 - 0.08)], 0.01);
    return g;
  }
  function chair(parent, at, ry = 0, colour = '#7a4a2a') {
    const g = grp(parent, at, [0, ry, 0]); const m = mat('wood' + colour, {color: colour});
    rb(g, 0.42, 0.05, 0.42, m, [0, 0.45, 0], 0.015); rb(g, 0.42, 0.5, 0.04, m, [0, 0.72, -0.19], 0.015);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) rb(g, 0.04, 0.45, 0.04, m, [x * 0.18, 0.225, z * 0.18], 0.01);
    return g;
  }
  function teacup(parent, at, s = 1) {
    const g = grp(parent, at, [0, 0, 0], s);
    cyl(g, 0.1, 0.1, 0.012, mat('saucer', {color: '#f6f1e6'}), [0, 0.006, 0], [0, 0, 0], 16);
    cyl(g, 0.05, 0.035, 0.065, mat('cup', {color: '#f6f1e6'}), [0, 0.045, 0], [0, 0, 0], 16);
    cyl(g, 0.045, 0.045, 0.005, mat('tea', {color: '#8a4a22'}), [0, 0.072, 0], [0, 0, 0], 16);
    const hnd = mesh(g, new THREE.TorusGeometry(0.02, 0.006, 6, 12), mat('cup', {}), [0.055, 0.045, 0], [0, 0, 0]);
    return g;
  }
  function phone(parent, at, ry = 0) {
    const g = grp(parent, at, [0, ry, 0]); const m = mat('bakelite', {color: '#1d1a1c'});
    rb(g, 0.2, 0.08, 0.22, m, [0, 0.04, 0], 0.03); rb(g, 0.24, 0.05, 0.06, m, [0, 0.12, 0], 0.02);
    cyl(g, 0.06, 0.06, 0.01, mat('dial', {color: '#e8e2d2'}), [0, 0.085, 0.06], [0.3, 0, 0], 16);
    return g;
  }
  function lamp(parent, at, colour = '#2f6b4a') {
    const g = grp(parent, at); cyl(g, 0.08, 0.1, 0.03, mat('brass', {color: '#c9a24a', metalness: 0.4, roughness: 0.4}), [0, 0.015, 0], [0, 0, 0], 12);
    cyl(g, 0.012, 0.012, 0.35, mat('brass', {}), [0, 0.19, 0], [0, 0, 0], 6);
    cyl(g, 0.06, 0.14, 0.12, mat('shade' + colour, {color: colour}), [0, 0.38, 0], [0, 0, 0], 14);
    ball(g, 0.04, glow('#fff1c4', 1.3), [0, 0.33, 0], 8);
    return g;
  }
  function papers(parent, at, n = 5, ry = 0) {
    const g = grp(parent, at, [0, ry, 0]);
    for (let i = 0; i < n; i++) rb(g, 0.21, 0.006, 0.29, mat('paper', {color: '#f4efe0'}), [(rnd() - 0.5) * 0.03, 0.004 + i * 0.007, (rnd() - 0.5) * 0.03], 0.002, [0, (rnd() - 0.5) * 0.3, 0]);
    return g;
  }
  function books(parent, at, n = 4, ry = 0) {
    const g = grp(parent, at, [0, ry, 0]); const cols = ['#8a2f3a', '#2f4a7a', '#3f7a4a', '#b8893a', '#5a3a6a'];
    let y = 0; for (let i = 0; i < n; i++) { const h = 0.04 + rnd() * 0.03; rb(g, 0.24 - rnd() * 0.05, h, 0.17, mat('book' + i % 5, {color: cols[i % 5]}), [0, y + h / 2, 0], 0.006, [0, (rnd() - 0.5) * 0.3, 0]); y += h; }
    return g;
  }
  function crate(parent, at, s = 1, ry = 0, text = null) {
    const g = grp(parent, at, [0, ry, 0], s);
    rb(g, 0.6, 0.45, 0.45, mat('crate', {color: '#b5844f'}), [0, 0.225, 0], 0.02);
    for (const y of [0.06, 0.39]) rb(g, 0.62, 0.05, 0.47, mat('crateD', {color: '#8f6236'}), [0, y, 0], 0.01);
    if (text) panel(g, sign(text, {w: 256, h: 128, bg: '#b5844f', fg: '#3a2414', size: 54, border: false}), 0.45, 0.22, [0, 0.225, 0.231]);
    return g;
  }
  function barrel(parent, at, s = 1, text = null, colour = '#9a6a3e') {
    const g = grp(parent, at, [0, rnd() * 6, 0], s);
    cyl(g, 0.24, 0.24, 0.7, mat('barrel' + colour, {color: colour}), [0, 0.35, 0], [0, 0, 0], 16);
    for (const y of [0.12, 0.58]) cyl(g, 0.25, 0.25, 0.05, mat('hoop', {color: '#4a4a50'}), [0, y, 0], [0, 0, 0], 16);
    if (text) { const p = panel(g, sign(text, {w: 256, h: 128, bg: '#f0e6c8', size: 44}), 0.3, 0.15, [0, 0.36, 0.245]); }
    return g;
  }
  function sack(parent, at, s = 1, text = null, ry = 0) {
    const g = grp(parent, at, [0, ry, 0], s);
    const b = ball(g, 0.3, mat('sack', {color: '#d8c39a'}), [0, 0.28, 0], 14); b.scale.set(1, 1.05, 0.75);
    cyl(g, 0.06, 0.12, 0.14, mat('sack', {}), [0, 0.6, 0], [0, 0, 0], 10);
    if (text) panel(g, sign(text, {w: 256, h: 128, bg: '#d8c39a', fg: '#5a3a1a', size: 46, border: false}), 0.34, 0.17, [0, 0.3, 0.226]);
    return g;
  }
  function bucket(parent, at, s = 1, fill = '#c9a36a') {
    const g = grp(parent, at, [0, 0, 0], s);
    cyl(g, 0.16, 0.12, 0.3, mat('bucket', {color: '#8a9298', metalness: 0.3, roughness: 0.5}), [0, 0.15, 0], [0, 0, 0], 16);
    cyl(g, 0.15, 0.15, 0.02, mat('fill' + fill, {color: fill}), [0, 0.28, 0], [0, 0, 0], 16);
    return g;
  }
  function clock(parent, at, rot = [0, 0, 0]) {
    const g = grp(parent, at, rot);
    cyl(g, 0.22, 0.22, 0.05, mat('clockR', {color: '#5a3a24'}), [0, 0, 0], [Math.PI / 2, 0, 0], 24);
    cyl(g, 0.19, 0.19, 0.052, mat('clockF', {color: '#f6f1e6'}), [0, 0, 0.002], [Math.PI / 2, 0, 0], 24);
    const hh = grp(g, [0, 0, 0.03]); rb(hh, 0.02, 0.11, 0.01, mat('ink', {color: '#2a2320'}), [0, 0.05, 0], 0.004);
    const mh = grp(g, [0, 0, 0.035]); rb(mh, 0.014, 0.16, 0.01, mat('ink', {}), [0, 0.075, 0], 0.004);
    tickers.push(t => { mh.rotation.z = -t * 0.9; hh.rotation.z = -1.2 - t * 0.075; });
    return g;
  }
  function cabinet(parent, at, ry = 0) {
    const g = grp(parent, at, [0, ry, 0]);
    rb(g, 0.5, 1.3, 0.6, mat('cab', {color: '#6f7a6a'}), [0, 0.65, 0], 0.03);
    for (let i = 0; i < 4; i++) { rb(g, 0.44, 0.27, 0.02, mat('cabD', {color: '#7f8a7a'}), [0, 0.2 + i * 0.31, 0.3], 0.01); rb(g, 0.12, 0.025, 0.03, mat('brass', {}), [0, 0.28 + i * 0.31, 0.32], 0.01); }
    return g;
  }
  function plant(parent, at, s = 1) {
    const g = grp(parent, at, [0, 0, 0], s);
    cyl(g, 0.14, 0.1, 0.25, mat('pot', {color: '#b8643a'}), [0, 0.125, 0], [0, 0, 0], 12);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const l = ball(g, 0.12, mat('leafB', {color: '#6fb062'}), [Math.cos(a) * 0.1, 0.38 + rnd() * 0.15, Math.sin(a) * 0.1], 8); l.scale.set(0.5, 1.6, 0.5); l.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
    return g;
  }
  function window_(parent, at, w, h, rot = [0, 0, 0], view = '#cfe8f5') {
    const g = grp(parent, at, rot);
    panel(g, tex(256, 256, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, view); gr.addColorStop(1, '#ffffff'); c.fillStyle = gr; c.fillRect(0, 0, W, H); }), w, h, [0, 0, 0], [0, 0, 0], true).material.color.multiplyScalar(0.92);
    const f = mat('frame', {color: '#f2ede2'});
    rb(g, w + 0.1, 0.08, 0.08, f, [0, h / 2, 0.02], 0.01); rb(g, w + 0.1, 0.08, 0.08, f, [0, -h / 2, 0.02], 0.01);
    rb(g, 0.08, h, 0.08, f, [-w / 2, 0, 0.02], 0.01); rb(g, 0.08, h, 0.08, f, [w / 2, 0, 0.02], 0.01);
    rb(g, 0.05, h, 0.06, f, [0, 0, 0.03], 0.01); rb(g, w, 0.05, 0.06, f, [0, 0, 0.035], 0.01);
    return g;
  }
  function iceBlock(parent, at, w, h, d, kind = 'ice') {
    const m = kind === 'ice' ? paint({color: '#cdeefa', roughness: 0.2, emissive: '#a8dcef', emissiveIntensity: 0.18})
      : paint({map: tex(256, 256, (g, W, H) => { g.fillStyle = '#c9b493'; g.fillRect(0, 0, W, H); brush(g, W, H, '#a88e66', 120, 10, 0.6); brush(g, W, H, '#e2d6bd', 80, 8, 0.5); }), roughness: 0.9});
    return rb(parent, w, h, d, m, at, Math.min(w, h, d) * 0.08);
  }
  return {tickers, grp, mesh, rb, cyl, ball, mat, glow, sign, panel, pine, tree, rock, mountain, cloud, gull, plane, ship, motor, carrier, union, flagpole,
          table, chair, teacup, phone, lamp, papers, books, crate, barrel, sack, bucket, clock, cabinet, plant, window_, iceBlock, iceTex};
}
