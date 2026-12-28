let shots = [];
const DS = 1.04;
function view(o, a, b, k) { const g = mix(a.slice(0, 3), b.slice(0, 3), k), d = (a[3] + (b[3] - a[3]) * k) * DS, az = (a[4] + (b[4] - a[4]) * k) * PI / 180, el = (a[5] + (b[5] - a[5]) * k) * PI / 180;
  g[1] -= 0.085 * d; camera.position.set(o[0] + g[0] + Math.sin(az) * Math.cos(el) * d, o[1] + g[1] + Math.sin(el) * d, o[2] + g[2] + Math.cos(az) * Math.cos(el) * d); camera.lookAt(o[0] + g[0], o[1] + g[1], o[2] + g[2]); }
const WH = 0.22, WA = 0.75;
function whip(t, s) {
  let a = 0;
  if (s.whipIn) { const u = at(t, s.from, s.from + WH); a += WA * s.whipIn * Math.pow(1 - u, 3); }
  if (s.whipOut) { const u = at(t, s.to - WH, s.to); a -= WA * s.whipOut * Math.pow(u, 3); }
  if (a) camera.rotateY(a);
}
function S(from, to, set, envName, fn, o = {}) { const z = o.zoom ? {...o.zoom, creep: (o.zoom.creep ?? 0.18) * 0.5, punches: (o.zoom.punches || []).map(([a, b, c]) => [a, b * 0.5, c])} : {creep: 0.09};
  shots.push({from, to, fade: o.fade ?? 0.07, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); env(envName, set, o.sun); fn(t, k); camera.updateMatrixWorld(true); hideAll(); fn(t, k);   // twice: billboards and hands need this frame's camera

    ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); whip(t, this); }}); }
const ws = i => WORDS[i].s;
const strip = w => w.replace(/[.,?!:"]+/g, '');
const wi = (w, n = 1) => { let c = 0; for (let i = 0; i < WORDS.length; i++) if (strip(WORDS[i].w).toLowerCase() === w.toLowerCase() && ++c === n) return i; throw new Error('no word ' + w); };
const word = (w, n = 1) => ws(wi(w, n));
const bounce = (t, t0, a = 0.08) => t < t0 ? 0 : a * Math.abs(Math.sin((t - t0) * 14)) * Math.exp(-(t - t0) * 5);
const wn = (w, near) => { let best = null; WORDS.forEach(x => { if (strip(x.w).toLowerCase() === w.toLowerCase() && (best === null || Math.abs(x.s - near) < Math.abs(best - near))) best = x.s; }); if (best === null) throw new Error('no word ' + w); return best; };
const wsb = (w, n = 1) => word(w, n) - 0.12;   // a cut a hair before the word


const popU = (t, t0, d = 0.16) => { const u = at(t, t0, t0 + d); return u <= 0 ? 0.001 : u < 1 ? u * (1 + 0.5 * Math.sin(u * PI)) : 1; };
const h0 = word;
const T = {ba: wsb('Barely'), ag: wsb('Against'), me: wsb('Meet'), gi: wsb('a', 1), fi: wsb('Five'), st: wsb('stick'), so: wsb('So'), go: wsb('Good'), on: wsb('One'), sc: wsb('scariest'), th: wsb('Then'), no: wsb('No'), to: wsb('Totally'), hw: wsb('So', 2), he: wsb("Here's"), sp: wsb('spears', 2), tg: wsb('together'), an: wsb('And'), ad: wsb('Add'), di: wsb('A', 3), bu: wsb('One', 2), wa: wsb('The', 6), ga: wsb('Gaps'), ro: wsb('And', 2), sw: wsb('so', 3), up: wsb('Up'), tw: wsb('twenty-foot', 2), ph: wsb('phalanx', 2) - 0.1, ma: wsb('Masters'), br: wsb('So', 4), re: wsb('remember')};
const HG = 1.22;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const spearTo = (o, tip, tail, wob = 0, opt = {}) => { const d = new THREE.Vector3(tip[0] - tail[0], tip[1] - tail[1], tip[2] - tail[2]), len = d.length(), k = len / (SP1 - SP0 + 0.36); d.normalize(); const p = [tail[0] - d.x * SP0 * k, tail[1] - d.y * SP0 * k, tail[2] - d.z * SP0 * k]; spear(o, p, Math.atan2(d.x, d.z) + wob, Math.asin(d.y), {s: k, ...opt}); };
// 1. HOOK (expectation): a giant hedgehog made of spears charges the viewer.
S(0, HG, A, 'field', (t, k) => {
  hog(A, [0.25 * Math.sin(t * 6), 0, -4.4 + 4.6 * t], t, {eyes: 'angry', mouth: 'grin', s: 1.15, run: 1}); dustAt(t * 2, V(A, [0, 0, -4.2 + 4.6 * t]), 12, 2.0, 2.4);
  for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; sol(i, A, [s * (0.9 + 0.55 * Math.floor(i / 2)) + s * t * 0.9, 0.22 * Math.abs(Math.sin(t * 15 + i)), 0.6 + 2.6 * t + 0.35 * (i % 3)], {team: 'r', ry: s * 0.5, rz: 0.2 * Math.sin(t * 15 + i), s: 1.1}); }
  view(A, [0, 2.1, -1, 11.6, 7, 7], [0, 2.1, 0, 11.0, -4, 7], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.8, -1 + 0.5]), fade: 0});
// 2. HOOK (reality): one small Roman, one small sword, one very long spear.
S(HG, T.ba, A, 'field', (t, k) => {
  const j = 0.02 * Math.sin(t * 9); place(rom, A, [-0.55, 0, 1.2]); L.act(rom, {face: t > HG + 0.35 ? 'shock' : 'smirk', tilt: 3 * Math.sin(t * 6), reachL: V(A, [-1.05, 0.95, 1.35])}); hold(SWORD, A, [-1.07, 1.08, 1.38], 0.15, 0.95);
  place(mac, A, [1.55, 0, -3.0]); L.act(mac, {face: 'smirk', reachL: V(A, [1.25, 0.95, -2.9]), reach: V(A, [1.8, 0.9, -2.9])}); spearTo(A, [-0.08, 1.2 + j, 1.35], [1.72, 0.95, -4.0]);
  view(A, [0.1, 1.4, 0.4, 6.9, 5, 5], [0.05, 1.4, 0.5, 6.0, -3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.6, 1.2, 1.2]), whipIn: 1, fade: 0});
// 3. "Barely two feet of blade." / "Against that."
S(T.ba, T.ag, A, 'field', (t, k) => {
  const u = popU(t, word('two') - 0.15, 0.25); place(rom, A, [-0.4, 0, 1.0]); L.act(rom, {face: 'happy', reach: V(A, [0.38, 1.18, 1.2]), tilt: 5 * Math.sin(t * 6)}); hold(SWORD, A, [0.42, 1.32, 1.25], -0.12 + 0.05 * Math.sin(t * 7), 0.7 + 0.8 * u); sparks(t, V(A, [0.45, 1.9, 1.4]), word('two'), 8, 0.9);
  romans(t, A, {cols: 9, rows: 3, z: -4.0});
  view(A, [0.05, 1.55, 0.6, 6.4, -8, 4], [0.05, 1.55, 0.6, 5.7, 3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('two'), 0.08, 0.2]]}, focusOn: () => V(A, [0.1, 1.5, 1.1]), whipIn: -1});
S(T.ag, T.me, A, 'field', (t, k) => {
  const d = ease(at(t, T.ag, word('that') + 0.05)); phal(t, A, {cols: 9, rows: 8, z: -5.2, fn: (c, r) => ({pitch: r > 4 ? 1.1 + 0.06 * (r - 5) : 0.02 + 1.3 * (1 - Math.min(1, Math.max(0, d * 1.5 - r * 0.1)))})});
  view(A, [0, 1.75, -2, 8.8, 15, 9], [0, 1.7, -2, 8.2, 6, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('that'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.5, -3.5]), fade: 0});
// 4. "Meet the Macedonian phalanx:" / "a giant hedgehog with an attitude."
S(T.me, T.gi, A, 'field', (t, k) => {
  phal(t, A, {cols: 9, rows: 9, z: -4 + 1.0 * (t - T.me), march: 1}); dustAt(t, V(A, [0, 0, -3]), 10, 1.4, 3.6);
  view(A, [0, 1.6, -4.5, 16.5, 24, 19], [0, 1.6, -4.2, 15.0, 8, 17], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('phalanx'), 0.06, 0.2]]}, focusOn: () => V(A, [0, 1.4, -4]), whipIn: 1});
S(T.gi, T.fi, A, 'field', (t, k) => {
  const h = word('giant') + 0.05, l = t - h, a = word('attitude'); if (l < 0) phal(t, A, {cols: 6, rows: 6, z: -0.4, fn: () => ({s: 1.7 * (1 - 0.5 * at(t, T.gi, h))})}); else { const u = popU(t, h, 0.22); hog(A, [0, 0, -1.2], t, {eyes: t > a ? 'angry' : 'smug', mouth: t > a ? 'grin' : 'smirk', s: 0.98 * u, rz: 0.05 * Math.sin(t * (t > a ? 26 : 5)), sq: 0.12 * Math.sin(l * 18) * Math.exp(-l * 5)}); if (l < 0.6) dustAt(t * 1.6, V(A, [0, 0.8, 0.6]), 12, 2.4, 2.0); }
  place(rom2, A, [1.75, 0, 2.0]); L.act(rom2, {face: l > 0 ? 'shock' : 'smirk', tilt: l > 0 ? 7 * Math.sin(t * 20) : 0});
  view(A, [0.1, 1.95, -0.6, 10.6, -8, 6], [0.1, 1.95, -0.4, 9.6, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('giant'), 0.07, 0.2], [h0('attitude'), 0.06, 0.2]]}, focusOn: () => V(A, [0, 1.6, 0]), fade: 0});
// 5. "Five rows of spear points / stick out past the front man."
const rowsShot = (t, lit) => phal(t, A, {cols: 4, rows: 7, z: 0.2, fn: (c, r) => ({hot: r < lit})});
S(T.fi, T.st, A, 'field', (t, k) => {
  const t0 = T.fi + 0.12, lit = Math.min(5, Math.floor((t - t0) / 0.21) + 1); rowsShot(t, lit); NUMS.forEach((n, i) => { const u = popU(t, t0 + i * 0.21); if (u > 0.01) mark(n, A, [1.5 * SPC, 2.55, 0.2 - i * SPC], u * 0.85); });
  view(A, [0.2, 1.6, 0.0, 14.6, 52, 15], [0.2, 1.6, 0.2, 13.8, 46, 15], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('points'), 0.05, 0.2]]}, focusOn: () => V(A, [1, 1.3, 0]), whipIn: -1});
S(T.st, T.so, A, 'field', (t, k) => {
  rowsShot(t, 5); NUMS.forEach((n, i) => mark(n, A, [1.5 * SPC, 0.98 + 0.077 * i + (i % 2 ? -0.42 : 0.42), 4.9 - i * SPC], 0.62 + 0.08 * Math.sin(t * 9 + i)));
  view(A, [0.3, 1.5, 1.7, 14.4, 48, 16], [0.3, 1.5, 2.1, 13.6, 58, 15], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('front'), 0.05, 0.2]]}, focusOn: () => V(A, [1, 1.2, 2]), fade: 0});
// 6. "So every Roman faces ten of them." seen from inside the phalanx / "Good luck with your kitchen knife."
const ten = (t, n, near = 0) => { for (let i = 0; i < 10; i++) { if (i >= n) break; const s = i % 2 ? 1 : -1, r = i >> 1, w = 0.03 * Math.sin(t * 7 + i * 1.3), tx = s * (0.52 + 0.06 * r), ty = 0.75 + 0.25 * r + w; spearTo(A, [tx, ty, -0.35 + 0.1 * (r % 2) - near], [s * (1.5 + 0.12 * r), 0.35 + 0.62 * r, 6.4]); } };
S(T.so, T.go, A, 'field', (t, k) => {
  const t0 = word('faces') - 0.35, n = Math.floor((t - t0) / 0.075) + 1; ten(t, n); place(rom, A, [0, 0, -1.0]); L.act(rom, {face: n > 2 ? 'shock' : 'smirk', tilt: n > 2 ? 4 * Math.sin(t * 24) : 0, reachL: V(A, [-0.5, 0.85, -0.85])}); hold(SWORD, A, [-0.52, 0.97, -0.82], 0.2, 0.9); romans(t, A, {cols: 9, rows: 3, z: -5.0});
  view(A, [0, 1.35, -0.8, 6.8, 6, 6], [0, 1.3, -0.8, 6.0, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('ten'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.3, -1.0]), whipIn: 1});
S(T.go, T.on, A, 'field', (t, k) => {
  const h = word('kitchen'), l = t - h; ten(t, 10, -0.05); place(rom, A, [0, 0, -1.0]); L.act(rom, {face: l > 0 ? 'tired' : 'happy', tilt: l > 0 ? 9 : 4 * Math.sin(t * 8), reachL: V(A, [-0.52, 1.05, -0.8])}); hold(l > -0.1 ? KNIFE : SWORD, A, [-0.54, 1.17, -0.76], 0.1 + 0.06 * Math.sin(t * 9), l > -0.1 ? 1.9 * popU(t, h - 0.1) : 0.9); if (l > -0.1) sparks(t, V(A, [-0.54, 1.5, -0.6]), h - 0.05, 7, 0.5); romans(t, A, {cols: 9, rows: 3, z: -5.0});
  view(A, [0, 1.35, -0.8, 5.8, -5, 5], [0, 1.3, -0.8, 5.0, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('kitchen'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.3, -1.0]), fade: 0});
// 7. "One Roman general called it" / "the scariest thing he'd ever seen."
S(T.on, T.sc, G, 'field', (t, k) => {
  romans(t, G, {z: -2.8}); place(gen, G, [0, 0, 1.0]); const h = word('called'); L.act(gen, {face: t > h ? 'shock' : 'smirk', tilt: t > h ? 3 * Math.sin(t * 26) : 3 * Math.sin(t * 4), cap: GCAP, reachL: t > h ? V(G, [-0.42, 1.12, 1.1]) : undefined, reach: t > h ? V(G, [0.42, 1.12, 1.1]) : undefined});
  view(G, [0, 1.55, 0.2, 7.2, 8, 5], [0, 1.5, 0.4, 5.9, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('general'), 0.05, 0.2]]}, focusOn: () => V(G, [0, 1.3, 1.0]), whipIn: -1});
S(T.sc, T.th, A, 'smoke', (t, k) => {
  const u = ease(at(t, T.sc, T.sc + 0.9)); hog(A, [0, -2.6 + 2.6 * u, -7.0], t, {eyes: t > word('ever') ? 'side' : 'angry', mouth: t > word('ever') ? 'smirk' : 'grin', s: 1.75, rz: 0.03 * Math.sin(t * 5)}); phal(t, A, {cols: 8, rows: 3, z: -1.6, fn: (c, r) => ({pitch: 1.1 + 0.1 * r})}); dustAt(t, V(A, [0, 0.3, -2.6]), 12, 2.2, 4);
  view(A, [0, 3.0, -3, 13.6, 5, -1], [0, 3.0, -3, 12.6, -4, -1], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('scariest'), 0.08, 0.3]]}, focusOn: () => V(A, [0, 2.6, -5]), fade: 0});
// 8. "Then he rode past his army, smiling." / "No helmet." / "Totally fine."
const GCAP = {type: 'roman', color: '#e8c050', plume: '#7a3a9a'}; const ride = (t, x, hop = 1) => { const y = 0.07 * Math.abs(Math.sin(t * 11)) * hop; HORSE.position.set(...V(G, [x, y, 1.0])); HORSE.rotation.z = 0.03 * Math.sin(t * 11) * hop; HLEG.forEach((l, i) => { l.rotation.z = 0.65 * hop * Math.sin(t * 11 + [0, PI, PI * 0.5, PI * 1.5][i]); }); place(gen, G, [x - 0.05, 0.72 + y, 0.95]); };
S(T.th, T.no, G, 'field', (t, k) => {
  const x = -1.5 + 2.4 * k, h = word('smiling'); romans(t, G, {cols: 11, hop: 0.09}); ride(t, x); L.act(gen, {cap: GCAP, face: t > h - 0.1 ? 'happy' : 'smirk', wave: 100 + 18 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 8)}); if (t > h) DROPS(t, V(G, [x - 0.05, 2.15, 1.0]), 6); dustAt(t, V(G, [x - 1, 0, 1.0]), 7, 0.8, 0.8);
  view(G, [x * 0.75, 1.9, 0.2, 8.6, 6, 5], [x * 0.75 + 0.1, 1.9, 0.2, 7.6, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('smiling'), 0.09, 0.2]]}, focusOn: () => V(G, [-1.5 + 2.4 * at(window.T_NOW, T.th, T.no), 1.8, 1.0]), whipIn: 1});
S(T.no, T.to, G, 'field', (t, k) => {
  const l = Math.max(0, t - word('helmet')); romans(t, G, {cols: 11, hop: 0.06}); ride(t, 0, 0.5); L.act(gen, {cap: l > 0 ? null : GCAP, face: 'happy', wave: 115 + 20 * Math.sin(t * 10), tilt: -4}); if (l > 0) HELMET.position.set(...V(G, [-0.05 + 2.2 * l, 2.3 + 3.6 * l - 5.5 * l * l, 1.05 + 0.6 * l])); HELMET.scale.setScalar(1.25); HELMET.rotation.set(l * 5, 0, -l * 11); DROPS(t, V(G, [-0.05, 2.15, 1.0]), 8);
  view(G, [0.3, 2.1, 0.4, 7.4, 5, 4], [0.3, 2.1, 0.4, 6.8, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('helmet'), 0.07, 0.2]]}, focusOn: () => V(G, [0, 1.9, 1.0]), fade: 0});
S(T.to, T.hw, G, 'field', (t, k) => {
  romans(t, G, {cols: 11, hop: 0.0}); ride(t, 0, 0.12); L.act(gen, {face: 'happy', tilt: 3 * Math.sin(t * 34)}); DROPS(t * 1.3, V(G, [-0.05, 2.2, 1.0]), 12, 0.32);
  view(G, [0.3, 2.05, 0.6, 6.4, -4, 3], [0.25, 2.05, 0.6, 5.9, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('fine'), 0.07, 0.2]]}, focusOn: () => V(G, [0, 2.0, 1.0]), fade: 0});
// 9. "So how did the hedgehog lose?"
S(T.hw, T.he, A, 'field', (t, k) => {
  const h = word('lose') - 0.05, l = t - h, u = ease(at(t, h, h + 0.32)); if (l < 0) hog(A, [0, 0, -1.4], t, {eyes: 'smug', mouth: 'smirk', s: 1.0, rz: 0.06 * Math.sin(t * 6)}); else { hog(A, [0, 2.9 * u + 1.2 * Math.sin(u * PI) - (l > 0.32 ? 0.0 : 0), -1.4], t, {eyes: 'shock', mouth: 'o', s: 1.0, run: 0.0, rz: PI * u + (l > 0.32 ? 0.12 * Math.sin(t * 13) : 0)}); HFEET.forEach((f, i) => { f.position.z = f.userData.z + 0.28 * Math.sin(t * 17 + i * 2); }); if (l > 0.28) dustAt(t * 1.5, V(A, [0, 0, 0.2]), 12, 1.8, 2.4); }
  QS.slice(0, 3).forEach((q, i) => mark(q, A, [-2.0 + i * 2.0, 4.5 + (i === 1 ? 0.35 : 0) + 0.1 * Math.sin(t * 7 + i), -0.4], 1.9 * popU(t, T.hw + 0.15 + i * 0.16)));
  view(A, [0, 2.25, -0.8, 11.4, 9, 6], [0, 2.2, -0.8, 10.4, -3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('lose'), 0.09, 0.2]]}, focusOn: () => V(A, [0, 1.8, -0.4]), whipIn: -1});
// 10. "Here's the trick:" / "spears like that only work" / "together."
S(T.he, T.sp, G, 'field', (t, k) => {
  const h = word('trick'); romans(t, G, {z: -3.6}); place(rom, G, [0, 0, 1.0]); L.act(rom, {face: 'happy', reach: V(G, [0.45, 1.35, 1.15]), tilt: 4 * Math.sin(t * 6)}); hold(SWORD, G, [0.48, 1.5, 1.2], -0.15, 1.0); mark(BULB, G, [-0.02, 2.55 + 0.03 * Math.sin(t * 9), 1.05], 1.35 * popU(t, h - 0.1));
  view(G, [0, 1.65, 0.6, 6.8, 7, 4], [0, 1.6, 0.6, 5.8, -2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('trick'), 0.08, 0.2]]}, focusOn: () => V(G, [0, 1.5, 1.0]), whipIn: 1});
S(T.sp, T.tg, A, 'field', (t, k) => {
  const s = 1.0 * Math.sin((t - T.sp) * 4.6), x = 0.35 * s; place(mac, A, [x, 0, 0.4]); L.act(mac, {face: t > word('that', 2) ? 'shock' : 'smirk', walk: t * 10, tilt: -10 * s, reach: V(A, [x + 0.34, 1.12, 0.55])}); const p = [x + 0.36, 1.15, 0.5], a = s * 0.55, d = [Math.sin(a), Math.cos(a)]; spearTo(A, [p[0] + d[0] * 4.6, p[1] + d[1] * 4.6, 0.5], [p[0] - d[0] * 0.9, p[1] - d[1] * 0.9, 0.5]); DROPS(t, V(A, [x, 1.55, 0.45]), 6);
  view(A, [0, 2.2, 0, 10.0, 4, 3], [0, 2.15, 0, 9.4, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('that', 2), 0.05, 0.2]]}, focusOn: () => V(A, [0, 1.5, 0.4]), fade: 0});
S(T.tg, T.an, A, 'field', (t, k) => {
  const u = ease(at(t, word('together') - 0.06, word('together') + 0.24)); phal(t, A, {cols: 7, rows: 7, z: -3.6, fn: (c, r) => ({pitch: r > 4 ? 1.15 : 0.015 + 1.4 * (1 - u), dy: 0})}); sparks(t, V(A, [0, 1.8, 0.8]), word('together') + 0.2, 10, 2.4);
  view(A, [0, 1.7, -1.5, 10.4, 20, 9], [0, 1.7, -1.3, 9.6, 12, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('together'), 0.09, 0.2]]}, focusOn: () => V(A, [0, 1.5, -3]), fade: 0});
// 11. "And together needs flat ground."
S(T.an, T.ad, J, 'field', (t, k) => {
  ground(0, 0); phal(t, J, {cols: 8, rows: 6, z: -4.6 + 0.8 * (t - T.an), march: 1}); hold(LEVEL, J, [0, 0.05, 2.0], 0, 1.25); LBUB.position.x = 0.14 * Math.sin(t * 9) * Math.exp(-(t - T.an) * 1.6); sparks(t, V(J, [0, 0.6, 2.5]), word('flat'), 10, 1.8);
  view(J, [0, 0.95, -0.2, 12.0, 14, 12], [0, 0.9, 0, 11.0, 2, 11], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('flat'), 0.08, 0.2]]}, focusOn: () => V(J, [0, 1.0, 0]), whipIn: -1});
// 12. "Add a hill." / "A ditch." / "One annoying bush."
const land = (t, {gap = 0, mess = 1, wob = 0, cols = 9, rows = 6, z = -0.2, skipBush = false} = {}) => phal(t, J, {cols, rows, z, fn: (c, r, i) => { const g = Math.floor(c / 3) - 1, x = (c - (cols - 1) / 2) * SPC + g * gap, z0 = z - r * SPC + wob * 0.75 * Math.sin(c * 0.85 + 0.6); if (skipBush && Math.abs(x + 0.75) < 0.95 && z0 > -1.7) return null; const y = hgt(x, z0), sl = (hgt(x, z0 + 0.4) - hgt(x, z0 - 0.4)) / 0.8, sx = (hgt(x + 0.4, z0) - hgt(x - 0.4, z0)) / 0.8; return {x: g * gap, z: wob * 0.75 * Math.sin(c * 0.85 + 0.6), y, rz: 0.35 * sx * mess + 0.06 * Math.sin(t * 9 + i), pitch: Math.max(-0.35, Math.min(1.45, (r > 4 ? 1.15 : 0.02) + mess * (0.75 * sl + (y < -0.3 ? 0.75 : 0) + 0.14 * Math.sin(i * 2.7 + t * 5) * Math.min(1, HP.hill)))), yaw: mess * (0.4 * sx + 0.16 * Math.sin(i * 1.9 + t * 4) * Math.min(1, HP.hill))}; }});
const spring = (t, t0) => { const l = t - t0; return l < 0 ? 0 : 1 - Math.exp(-l * 9) * Math.cos(l * 16); };
S(T.ad, T.di, J, 'field', (t, k) => {
  ground(spring(t, word('hill') - 0.05), 0); land(t); if (t > word('hill')) dustAt(t * 1.4, V(J, [HX0, 1.0, 1.0]), 10, 1.4, 2.4);
  view(J, [-0.4, 1.7, -1.5, 14.6, -14, 17], [-0.5, 1.8, -1.5, 13.6, -4, 17], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('hill'), 0.07, 0.2]]}, focusOn: () => V(J, [-0.8, 1.6, -1]), whipIn: 1});
S(T.di, T.bu, J, 'field', (t, k) => {
  ground(1, spring(t, word('ditch') - 0.05)); land(t); if (t > word('ditch')) dustAt(t * 1.5, V(J, [DX0, -0.2, 0.6]), 10, 1.2, 0.8);
  view(J, [0.6, 1.3, -1, 13.2, 14, 21], [0.7, 1.2, -1, 12.0, 5, 23], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('ditch'), 0.07, 0.2]]}, focusOn: () => V(J, [1.4, 0.8, 0]), fade: 0});
S(T.bu, T.wa, J, 'field', (t, k) => {
  const h = word('bush') - 0.1, u = popU(t, h, 0.22), l = t - h; ground(1, 1); land(t, {skipBush: true}); hold(BUSH, J, [-0.75, hgt(-0.75, -0.1) - 0.05, -0.1], 0.05 * Math.sin(t * 12), Math.max(0.001, 1.15 * u)); if (l > 0 && l < 0.5) dustAt(t * 2, V(J, [-0.75, 0.6, 0.6]), 10, 1.4, 1.0); for (let i = 0; i < 2; i++) sol(80 + i, J, [i ? 0.5 : -2.05, hgt(i ? 0.5 : -2.05, 0.75) + (l > 0 ? 0.3 * Math.abs(Math.sin(l * 9)) * Math.exp(-l * 2) : 0), 0.75], {ry: i ? -0.5 : 0.5, rz: (i ? -1 : 1) * 0.2 * at(t, h, h + 0.2), pitch: 1.35});
  view(J, [-0.75, 1.6, -0.2, 9.4, -7, 11], [-0.75, 1.55, -0.1, 7.8, 3, 9], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('bush'), 0.09, 0.2]]}, focusOn: () => V(J, [-0.75, 1.2, 0.3]), fade: 0});
// 13. "The wall bends." / "Gaps open."
S(T.wa, T.ga, J, 'field', (t, k) => {
  ground(1, 1); land(t, {wob: 2.2 * ease(at(t, word('bends') - 0.25, word('bends') + 0.25)), skipBush: false}); 
  view(J, [0.1, 1.2, -1.0, 15.0, 10, 30], [0.1, 1.2, -1.0, 14.2, -2, 33], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('bends'), 0.06, 0.2]]}, focusOn: () => V(J, [0, 1, -0.5]), whipIn: -1});
S(T.ga, T.ro, J, 'field', (t, k) => {
  const u = ease(at(t, word('Gaps') - 0.02, word('open') + 0.15)); ground(1, 1); land(t, {gap: 1.75 * u, wob: 1.4}); ARROW.forEach((a, i) => { a.position.set(...V(J, [(i ? 1 : -1) * 2.28, 0.35 + (i ? 0 : 0.5), 3.4 + 0.25 * Math.sin(t * 10)])); a.scale.setScalar(1.15 * popU(t, word('open') + i * 0.1)); });
  view(J, [0.1, 1.0, -0.4, 17.6, -4, 38], [0.1, 1.0, -0.2, 17.0, 3, 41], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('open'), 0.06, 0.2]]}, focusOn: () => V(J, [0, 1, 0]), fade: 0});
// 14. "And Romans fight in small blocks," / "so they walk right in."
S(T.ro, T.sw, G, 'field', (t, k) => {
  const blk = [[-2.9, 0], [0, 0], [2.9, 0], [-1.45, -3.6], [1.45, -3.6], [-2.9, -7.0], [0, -7.0], [2.9, -7.0]]; blk.forEach(([x, z], b) => { const u = popU(t, T.ro + 0.1 + b * 0.09, 0.2); if (u < 0.02) return; for (let i = 0; i < 9; i++) { const c = i % 3 - 1, r = Math.floor(i / 3); sol(b * 9 + i, G, [x + c * 0.68, 0.08 * Math.abs(Math.sin(t * 9 + b)), z - r * 0.72 + 0.7], {team: 'r', s: 1.45 * u, rz: 0.04 * Math.sin(t * 9 + i)}); } });
  view(G, [0, 1.0, -2.2, 17.0, 12, 27], [0, 1.0, -2.2, 15.8, 0, 25], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('blocks'), 0.07, 0.2]]}, focusOn: () => V(G, [0, 1, -1]), whipIn: 1});
S(T.sw, T.up, J, 'field', (t, k) => {
  ground(1, 1); land(t, {gap: 1.75, wob: 1.2}); [-1, 1].forEach((s, b) => { for (let i = 0; i < 10; i++) { const c = i % 2 - 0.5, r = i >> 1, z = 3.6 - 4.8 * k + r * 0.85, x = s * 2.28 + c * 0.72; sol(i + b * 10, J, [x, hgt(x, z) + 0.09 * Math.abs(Math.sin(t * 11 + i)), z], {team: 'r', ry: PI, rz: 0.05 * Math.sin(t * 11 + i), s: 1.6}); } });
  view(J, [0.1, 1.0, 0.6, 17.2, 4, 36], [0.1, 1.1, 0.2, 15.6, -5, 32], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('right'), 0.06, 0.2]]}, focusOn: () => V(J, [0, 1, 1]), fade: 0});
// 15. "Up close," / "a twenty-foot spear is just a long problem."
S(T.up, T.tw, A, 'field', (t, k) => {
  const h = word('close'), u = ease(at(t, T.up, h)); place(mac, A, [0.62, 0, 0.6]); L.act(mac, {face: t > h ? 'shock' : 'smirk', tilt: t > h ? 6 : 0, reach: V(A, [1.02, 0.85, 0.8]), reachL: V(A, [0.24, 0.85, 0.8])}); spearTo(A, [2.3, 1.15, 5.6], [0.85, 0.88, -0.5]); place(rom, A, [-1.6 + 1.05 * u, 0.05 * Math.abs(Math.sin(t * 12)) * (1 - u), 0.75]); L.act(rom, {face: 'smirk', walk: u < 0.98 ? t * 10 : undefined, wave: u > 0.98 ? 95 + 15 * Math.sin(t * 12) : undefined, reachL: V(A, [-1.95 + 1.05 * u, 1.05, 0.9])}); hold(SWORD, A, [-1.97 + 1.05 * u, 1.18, 0.95], 0.15, 0.95); phal(t, A, {cols: 5, rows: 2, z: -2.4, up: true});
  view(A, [0, 1.45, 0.2, 6.6, -6, 4], [0, 1.4, 0.3, 5.9, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('close'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.3, 0.7]), whipIn: -1});
S(T.tw, T.ph, A, 'field', (t, k) => {
  const h = word('long') - 0.05, a = 0.6 * Math.sin((t - T.tw) * 4.2), l = t - h; place(mac, A, [0.55, 0, 0.3]); L.act(mac, {face: l > 0 ? 'tired' : 'shock', tilt: 8 * a, reach: V(A, [1.05, 1.55, 0.45]), reachL: V(A, [0.05, 1.55, 0.45])}); const c = [0.55, 1.98, 0.4]; spearTo(A, [c[0] + 3.4, c[1] + 1.5 * a, 0.4], [c[0] - 3.4, c[1] - 1.5 * a, 0.4]); place(rom, A, [-0.62, 0, 1.2]); L.act(rom, {face: l > 0 ? 'smirk' : 'happy', tilt: l > 0 ? 6 : 0, reachL: V(A, [-0.98, 0.95, 1.35])}); hold(SWORD, A, [-1.0, 1.08, 1.38], 0.15, 0.95);
  for (let i = 0; i < 7; i++) { const x = -2.7 + i * 0.95, hit = Math.max(0, a * (x > 0.5 ? -1 : 1)); sol(i, A, [x, 0, -1.4], {rz: 0.1 * Math.sin(t * 9 + i), pitch: 1.5, s: 1.7}); if (hit > 0.35 && Math.abs(x - 0.5) > 1) mark(SPARK[i], A, [x, 2.0, -0.8], 1.1); }
  view(A, [0, 1.75, 0.2, 8.2, 6, 4], [0, 1.7, 0.3, 7.2, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('long'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.4, 0.7]), fade: 0});
// 16. "The phalanx." / "Masters of the parking lot."
S(T.ph, T.ma, K, 'field', (t, k) => {
  phal(t, K, {cols: 4, rows: 6, z: -0.4, up: true}); view(K, [0, 2.4, -2, 17.4, 12, 9], [0, 2.4, -2, 16.0, 4, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('phalanx', 2), 0.06, 0.2]]}, focusOn: () => V(K, [0, 1.6, 0]), whipIn: 1});
S(T.ma, T.br, K, 'field', (t, k) => {
  const h = word('parking'); hog(K, [0, 0, -2.4], t, {eyes: t > h ? 'smug' : 'calm', mouth: t > h ? 'grin' : 'smirk', s: 0.82, rz: 0.05 * Math.sin(t * 6)}); [-1, 1].forEach((s, b) => { for (let i = 0; i < 12; i++) sol(i + b * 12, K, [s * (2.05 + (i % 2) * 0.75), 0, -1.5 - (i >> 1) * 0.8], {pitch: 1.53, s: 1.6}); }); sparks(t, V(K, [0, 2.6, 0]), h, 10, 2.4);
  view(K, [0, 2.1, -1.4, 14.2, -8, 6], [0, 2.1, -1.4, 12.6, 2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('parking'), 0.09, 0.2]]}, focusOn: () => V(K, [0, 1.4, -1]), fade: 0});
// 17. "So if someone brings a bigger spear," / "remember..." (loop into the first frame)
S(T.br, T.re, A, 'dawn', (t, k) => {
  const h = word('bigger'), u = ease(at(t, T.br, word('brings'))); place(mac, A, [0.85, 0, 0.2]); L.act(mac, {face: 'happy', tilt: 5 * Math.sin(t * 7), reach: V(A, [1.2, 1.1, 0.4]), reachL: V(A, [0.55, 1.1, 0.4])}); const w = 1 + 2.6 * popU(t, h - 0.05, 0.25), a = 0.32 + 0.05 * Math.sin(t * 6); spearTo(A, [0.9 - Math.sin(a) * 7.5, 1.25 + Math.cos(a) * 7.5 * u, -0.1], [0.9 + Math.sin(a) * 1.1, 1.25 - Math.cos(a) * 1.0, -0.1], 0, {w}); place(rom, A, [-0.65, 0, 1.1]); L.act(rom, {face: 'smirk', tilt: 7, reachL: V(A, [-1.15, 0.95, 1.3])}); hold(SWORD, A, [-1.17, 1.08, 1.33], 0.15, 0.95); romans(t, A, {cols: 6, rows: 1, z: -2.6});
  view(A, [0, 2.0, 0.3, 8.0, -7, 3], [0, 1.95, 0.3, 7.2, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('bigger'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.4, 0.8]), whipIn: -1});
S(T.re, SEC, A, 'field', (t, k) => {
  const u = at(t, T.re, SEC); hog(A, [0.12 * Math.sin(t * 40) * u, 0, -5.2 + 0.5 * u], t, {eyes: 'angry', mouth: 'grin', s: 1.15, run: 0.35 * u, sq: 0.1 * Math.sin(u * PI)}); dustAt(t * 2, V(A, [0, 0, -5.4]), 12, 1.6, 2.4); for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; sol(i, A, [s * (0.9 + 0.55 * Math.floor(i / 2)), 0, 0.6 + 0.35 * (i % 3)], {team: 'r', ry: s * 0.3, rz: 0.12 * Math.sin(t * 20 + i), s: 1.1}); }
  view(A, [0, 2.1, -1, 13.2, -5, 7], [0, 2.1, -1, 11.6, 7, 7], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.8, -2]), whipIn: 1, fade: 0});
