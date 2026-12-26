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
const T = {wa: wsb('Walls'), re: wsb('Rebels'), ki: wsb('King'), br: wsb('five'), po: wsb('They'), dn: wsb('day'), on: wsb('One'), us: wsb('useless'), sk: wsb('So'), ar: wsb('A', 2), se: wsb('Send'), ft: wsb('The', 3), kn: wsb('The', 4), wd: wsb('So', 2), rg: wsb('They', 2), cw: wsb('They', 3), an: wsb('And', 2), ic: wsb('I'), he: wsb("Here's"), yd: wsb('you', 2), ya: wsb('You', 3), mi: wsb('Miners'), wp: wsb('Wooden'), nw: wsb('Now'), tp: wsb('The', 9), as: wsb('As'), fb: wsb('Fat', 2), tc: wsb('The', 10), si: wsb('sits') - 0.05, bu: wsb('But'), mv: wsb('They', 4), hu: wsb('Hunger'), nx: wsb('Next'), kj: wsb('King', 3), mo: wsb('Master'), rb: wsb('They', 5), ro: wsb('Round'), en: wsb('So', 3)};
const HG = 0.95;
const jit = (t, a = 0.03) => a * Math.sin(t * 47);
const top3 = (t, fs, xs = [-0.75, 0, 0.75]) => [reb1, reb2, reb3].forEach((m, i) => { place(m, A, [xs[i], KH, -1.85]); L.act(m, fs(i)); });
const sky = (t, u, o) => { const arc = q => [-2.7 + 5.4 * q, 9.0 + 1.2 * Math.sin(q * PI), -6.5]; const n = Math.floor(u) % 2, q = u % 1, m = n ? MOONF : SUNF; m.position.set(...V(o, arc(q))); m.quaternion.copy(camera.quaternion); return n; };
// 1. HOOK (expectation): a giant pig bursts through the castle wall.
S(0, HG, A, 'field', (t, k) => {
  const u = ease(at(t, -0.25, 0.5)), l = Math.max(0, t - 0.45); pig(0, A, [0.1 + 0.5 * u, 1.35 * (1 - u) + 0.8 * Math.sin(u * PI) + 0.12 * Math.abs(Math.sin(l * 12)) * Math.exp(-l * 4), -0.6 + 2.6 * u], {s: 2.15, ry: 10 * Math.sin(t * 5), rz: 0.12 * Math.sin(t * 11), face: 'happy', walk: t * 26, sq: 1 - 0.14 * Math.exp(-l * 7) * (l > 0 ? 1 : 0)});
  HOLE.position.set(...V(A, [-0.1, 3.3, -0.98])); HOLE.scale.setScalar(1.0); burst(t + 0.16, V(A, [0, 2.7, -0.3]), 5.2); dustAt(t + 0.5, V(A, [0, 0.6, 0.2]), 12, 1.8, 2.2); top3(t, i => ({face: 'shock', tilt: 8 * Math.sin(t * 30 + i), wave: 120}));
  view(A, [0, 3.4, 0, 10.4, 8, 5], [0, 3.1, 0, 9.4, -5, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0.3, 2.4, 1]), fade: 0});
// 2. HOOK (reality): a small pig boops a very large wall.
S(HG, T.wa, A, 'field', (t, k) => {
  const p = (t - HG) * 1.55, q = p % 1, hit = Math.max(0, 1 - Math.abs(q - 0.5) * 5); pig(0, A, [0.05 - 0.2 * Math.sin(Math.min(q, 1) * PI) ** 3, 0, 0.15], {s: 0.85, ry: -62, face: hit > 0.2 ? 'shock' : 'calm', walk: t * 12, nod: -0.1 * hit, sq: 1 - 0.06 * hit}); sparks(t, V(A, [-0.85, 0.75, 0.35]), HG + 0.3, 7, 0.7);
  place(mine1, A, [1.0, 0, 0.35]); L.act(mine1, {face: 'tired', tilt: 6 * Math.sin(t * 3)}); BUTT.position.set(...V(A, [-1.2, 0, 0.0]));
  view(A, [0, 1.45, 0, 7.4, 14, 5], [0, 1.25, 0, 6.2, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[HG + 0.32, 0.08, 0.2]]}, focusOn: () => V(A, [0.3, 0.9, 0.3]), fade: 0});
// 3a. "Walls twelve feet thick." The keep, cut like a cake: three people fit inside the wall.
S(T.wa, T.re, A, 'dawn', (t, k) => {
  SLAB.position.set(...V(A, [0, 0, 1.0])); const h = word('twelve'); [[mine1, -0.95, 'happy'], [mine2, 0.95, 'tired']].forEach(([m, x, f]) => { place(m, A, [x * (0.62 + 0.38 * ease(at(t, T.wa, h))), 0, 2.0]); L.act(m, {face: f, ...(x < 0 ? {reachL: V(A, [-1.45, 1.35, 2.1])} : {reach: V(A, [1.45, 1.35, 2.1])}), tilt: 4 * Math.sin(t * 6)}); }); sparks(t, V(A, [0, 2.2, 2.0]), word('thick'), 8, 1.2);
  view(A, [0, 1.75, 1, 8.6, -12, 6], [0, 1.65, 1, 7.6, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('thick'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.9, 1.5]), whipIn: -1});
// 3b. "Rebels inside, not coming out."
S(T.re, T.ki, A, 'field', (t, k) => {
  const n = t > word('not'); top3(t, i => ({face: n ? ['smirk', 'angry', 'happy'][i] : 'happy', wave: n ? 95 + 28 * Math.sin(t * 14 + i) : 120, tilt: 6 * Math.sin(t * 7 + i * 2)})); KU.mode('square', 'smug');
  view(A, [0.3, 7.0, -1.5, 8.6, 10, -4], [0.3, 7.0, -1.5, 7.4, -3, -2], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('not'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 7.6, -1.8]), whipIn: 1});
// 4a. "King John brings" 4b. "five giant stone throwers."
S(T.ki, T.br, CP, 'field', (t, k) => {
  place(king, CP, [0, 0, 1.6]); L.act(king, {face: 'smirk', wave: 70 + 12 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 5)}); place(eng, CP, [-1.1, 0, 1.3]); L.act(eng, {face: 'tired', tilt: 5 * Math.sin(t * 7)}); pig(0, CP, [1.05, 0, 1.6], {s: 0.8, ry: -25, face: 'side', nod: 0.1 * Math.sin(t * 8)});
  MG.forEach(m => m.userData.fire(-1)); MG[0].visible = false; view(CP, [0, 1.45, 1, 7.4, -9, 5], [0, 1.45, 1, 6.6, 4, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(CP, [0, 1.4, 1.6]), whipIn: -1});
S(T.br, T.po, CP, 'field', (t, k) => {
  const f = word('throwers'); MG.forEach((m, i) => m.userData.fire(t - f - i * 0.09)); SHOT.slice(0, 5).forEach((b, i) => { const l = t - f - i * 0.09 - 0.1; if (l > 0) b.position.set(...V(CP, [MG[i].position.x - CP[0] + 0.6 + 2.2 * l, 2.9 + 9 * l - 5 * l * l, MG[i].position.z - 9 * l])); });
  view(CP, [0.1, 2.3, -3, 13.0, 16, 20], [0.1, 2.6, -3, 11.6, 4, 16], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('five'), 0.06, 0.2]]}, focusOn: () => V(CP, [0, 1.5, -1.5]), fade: 0});
// 5a. "They pound the castle,"  5b. "day and night, for weeks."
const volley = (t, t0) => SHOT.forEach((b, i) => { const q = ((t - t0) * 1.9 + i / 6) % 1, x = -1.9 + (i * 5 % 6) * 0.72, y = 2.4 + (i % 3) * 1.4; const e = q / 0.55; if (q < 0.55) b.position.set(...V(A, [x * 1.2 - 1.2 * (1 - e), y - 1.5 + 1.5 * e + 1.8 * Math.sin(e * PI), 5.0 - 5.9 * e])); else b.position.set(...V(A, [x + (q - 0.55) * 2 * (i % 2 ? 1 : -1), Math.max(0.2, y + 1.5 * (q - 0.55) - 24 * (q - 0.55) ** 2), -0.6 + (q - 0.55) * 4])); });
S(T.po, T.dn, A, 'field', (t, k) => {
  volley(t, T.po); dustAt(t * 1.6, V(A, [0, 3.0, -0.5]), 9, 1.1, 1.9); top3(t, i => ({face: ['smirk', 'happy', 'happy'][i], tilt: 6 * Math.sin(t * 8 + i), wave: 100 + 20 * Math.sin(t * 12 + i)})); KU.mode('square', 'angry');
  view(A, [0.2, 4.9, -1, 12.0, -14, 3], [0.2, 4.9, -1, 10.8, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('pound'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 5, -1]), whipIn: 1});
S(T.dn, T.on, A, 'field', (t, k) => {
  const u = (t - T.dn) / 0.36, n = sky(t, u, A); env(n ? 'night' : 'field', A); volley(t, T.po); dustAt(t * 1.6, V(A, [0, 3.0, -0.5]), 9, 1.1, 1.9); const z = t > word('weeks') - 0.1; top3(t, i => ({face: z ? 'tired' : ['smirk', 'angry', 'happy'][i], tilt: z ? 10 * Math.sin(t * 3 + i) : 5 * Math.sin(t * 9 + i)})); KU.mode('square', 'calm');
  view(A, [0.2, 5.3, -1, 12.4, 5, 3], [0.2, 5.3, -1, 11.4, -5, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('weeks'), 0.07, 0.2]]}, focusOn: () => V(A, [0, 6, -1]), fade: 0});
// 6. "One chronicler basically says: useless."
S(T.on, T.sk, R, 'room', (t, k) => {
  const h = word('useless'), g = t > h; DESK.position.set(...R); place(monk, R, [-0.36, 0, -0.55]); const q = V(R, [0.12 + 0.08 * Math.sin(t * 21), 1.12, 0.1]); L.act(monk, {face: g ? 'smirk' : 'tired', tilt: g ? 0 : 5 * Math.sin(t * 6), reach: g ? V(R, [0.05, 1.3, -0.3]) : V(R, [0.06, 1.18, -0.3])}); if (!g) QUILL.position.set(...q); QUILL.rotation.z = -0.5;
  CHR.position.set(...V(R, [0.85, 1.95 + (g ? 0 : -0.25 * (1 - at(t, T.on, T.on + 0.4))), -0.75])); CHR.material.map = g ? chronT : chronT0; CHR.rotation.z = 0.04 * Math.sin(t * 4); sparks(t, V(R, [0.85, 2.0, -0.5]), h, 9, 1.2);
  view(R, [0.1, 1.75, -0.4, 7.6, 11, 5], [0.15, 1.75, -0.4, 6.4, -2, 5], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('useless'), 0.12, 0.2]]}, focusOn: () => V(R, [0.3, 1.8, -0.6]), whipIn: -1});
// 7a. "So the king writes a letter."  7b. "A real one."
S(T.sk, T.ar, R, 'room', (t, k) => {
  DESK.position.set(...R); place(king, R, [0, 0, -0.6]); L.act(king, {face: 'angry', tilt: 6 * Math.sin(t * 9), reach: V(R, [0.32, 1.2, -0.3])}); QUILL.position.set(...V(R, [0.3 + 0.1 * Math.sin(t * 24), 0.92, 0.12])); QUILL.rotation.z = -0.5 + 0.1 * Math.sin(t * 24); place(mess, R, [1.12, 0, -0.5]); L.act(mess, {face: 'tired', tilt: 5 * Math.sin(t * 4)}); place(eng, R, [-1.3, 0, -0.5]); L.act(eng, {face: 'shock'});
  view(R, [0, 1.5, -0.4, 7.4, -10, 7], [0, 1.45, -0.4, 6.4, 3, 7], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(R, [0, 1.4, -0.4]), whipIn: 1});
S(T.ar, T.se, R, 'room', (t, k) => {
  const u = popU(t, T.ar); LET.position.set(...V(R, [0, 1.85, 0.3])); LET.scale.setScalar(u); LET.rotation.z = 0.05 * Math.sin(t * 6); place(king, R, [-1.25, 0, 0.2]); L.act(king, {face: 'smirk', tilt: -4}); place(mess, R, [1.12, 0, 0.45]); L.act(mess, {face: 'shock', tilt: 6 * Math.sin(t * 20)});
  view(R, [0, 1.8, 0.2, 7.2, 6, 4], [0, 1.8, 0.2, 6.2, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('real'), 0.1, 0.2]]}, focusOn: () => V(R, [0, 1.9, 0.3]), fade: 0});
// 8a. "Send me forty pigs."
S(T.se, T.ft, CP, 'field', (t, k) => {
  const u = ease(at(t, T.se, word('pigs', 2) + 0.2)); MG.forEach(m => { m.visible = false; }); PIGS.slice(0, 11).forEach((_, i) => { const c = i % 3, r = Math.floor(i / 3); pig(i, CP, [(c - 1) * 1.25 + (r % 2 ? 0.4 : -0.2), 0.12 * Math.abs(Math.sin(t * 13 + i * 1.7)), -4.6 - r * 1.5 + 5.2 * u], {s: 0.95, ry: 8 * Math.sin(t * 6 + i), face: ['happy', 'calm', 'smug', 'side'][i % 4], walk: t * 18 + i}); }); dustAt(t, V(CP, [0, 0.1, -3]), 10, 1.0, 2.2);
  view(CP, [0, 1.7, -0.5, 9.2, 9, 15], [0, 1.4, -0.5, 8.2, -4, 13], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('forty', 2), 0.08, 0.2]]}, focusOn: () => V(CP, [0, 1.0, -0.6]), whipIn: -1});
// 8b. "The fattest."
S(T.ft, T.kn, CP, 'field', (t, k) => {
  const h = word('fattest') + 0.12, l = t - h, u = at(t, T.ft, h); MG.forEach(m => { m.visible = false; }); pig(0, CP, [0, l > 0 ? 0 : 3.4 * (1 - u * u), 0.2], {s: 2.0, face: l > 0 ? 'smug' : 'shock', sq: l > 0 ? 1 - 0.25 * Math.cos(l * 16) * Math.exp(-l * 5) : 1.1}); if (l > 0) dustAt(t, V(CP, [0, 0.1, 1.4]), 10, 1.1, 1.8);
  for (const [m, x] of [[eng, -1.55], [mess, 1.55]]) { place(m, CP, [x, l > 0 ? 0.5 * Math.max(0, Math.sin(l * 8)) * Math.exp(-l * 4) : 0, -0.6]); L.act(m, {face: 'shock', tilt: Math.sign(x) * 6}); }
  view(CP, [0, 1.6, 0, 7.8, -6, 5], [0, 1.6, 0, 7.0, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('fattest') + 0.12, 0.12, 0.2]]}, focusOn: () => V(CP, [0, 1.6, 0.6]), fade: 0});
// 8c. "The kind nobody wants to eat." The cook refuses, the pig is offended.
S(T.kn, T.wd, R, 'room', (t, k) => {
  const e = word('eat'); DESK.position.set(...V(R, [0.55, 0, -0.1])); DESK.position.y = HIDE; place(cook, R, [-0.8, 0, 0]); L.act(cook, {face: 'angry', tilt: 11 * Math.sin(t * 11), wave: 100 + 26 * Math.sin(t * 11)}); pig(0, R, [0.65, 0, 0.35], {s: 1.25, ry: t > e ? 24 : -14, face: t > e ? 'angry' : 'side', sad: true, nod: t > e ? -0.12 : 0});
  view(R, [0, 1.4, 0, 7.2, 10, 5], [0, 1.35, 0, 6.2, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('nobody'), 0.07, 0.2], [h0('eat'), 0.07, 0.2]]}, focusOn: () => V(R, [0, 1.3, 0.2]), whipIn: 1});
// 9. "So what do you do with forty terrible pigs?"
S(T.wd, T.rg, CP, 'field', (t, k) => {
  const h = word('terrible'); MG.forEach(m => { m.visible = false; }); place(king, CP, [-0.55, 0, -0.9]); L.act(king, {face: 'tired', tilt: 8, reach: V(CP, [-0.35, 1.3, -0.7])}); place(eng, CP, [0.6, 0, -0.9]); L.act(eng, {face: 'shock', tilt: -7});
  [[-1.5, 0.3], [-0.5, 0.75], [0.55, 0.7], [1.55, 0.25], [-1.75, -1.7], [1.8, -1.8], [-0.9, -2.7], [0.9, -2.8], [0, -4.0]].forEach(([x, z], i) => pig(i, CP, [x, t > h && i % 2 ? 0.25 * Math.abs(Math.sin(t * 10 + i)) : 0, z], {s: 0.9, ry: 14 * Math.sin(t * 2.5 + i * 2), rz: i === 2 ? 0.25 * Math.sin(t * 8) : 0, face: ['calm', 'happy', 'wink', 'smug', 'shock', 'side'][i % 6]}));
  QS.slice(0, 3).forEach((q, i) => { q.position.set(...V(CP, [-0.95 + i * 0.95, 2.35 + 0.1 * Math.sin(t * 6 + i) + (i === 1 ? 0.3 : 0), -0.6])); q.scale.setScalar(1.2 * popU(t, T.wd + 0.15 + i * 0.14)); q.quaternion.copy(camera.quaternion); });
  view(CP, [0, 1.65, -0.4, 8.4, -10, 8], [0, 1.6, -0.4, 7.4, 4, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('terrible'), 0.08, 0.2]]}, focusOn: () => V(CP, [0, 1.5, -0.6]), whipIn: -1});
// 10a. "They can't ram a gate."
S(T.rg, T.cw, A, 'field', (t, k) => {
  const h = word('gate') - 0.12, l = t - h, u = at(t, T.rg, h); pig(0, A, l < 0 ? [2.0 - 1.45 * u * u, 0.08 * Math.abs(Math.sin(t * 25)), 1.3 - 1.7 * u * u] : [0.55 + 1.6 * l, Math.max(0, 2.6 * l - 7 * l * l), -0.4 + 1.8 * l], {s: 1.05, ry: l < 0 ? -55 : 10, rz: l > 0 ? -7 * l * at(0.4 - l, 0, 0.3) : 0, face: l > 0 ? 'shock' : 'angry', walk: t * 28, sad: l > 0}); sparks(t, V(A, [0.1, 1.1, 0]), h, 9, 1.1); 
  place(reb1, A, [-1.6, 0, 0.5]); reb1.position.y = -50; view(A, [0.4, 1.6, -0.6, 7.6, 12, 5], [0.35, 1.5, -0.6, 6.8, 2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('gate') - 0.12, 0.12, 0.2]]}, focusOn: () => V(A, [0.4, 1.1, -0.2]), whipIn: 1});
// 10b. "They can't climb a wall."
S(T.cw, T.an, A, 'field', (t, k) => {
  const h = word('climb') + 0.22, l = t - h, u = at(t, T.cw, h), y = l < 0 ? 1.1 + 1.1 * u : Math.max(0.05, 2.2 - 7 * l * l); LADD.position.set(...V(A, [0, 0, 0.5])); LADD.rotation.x = -0.3; pig(0, A, [l > 0 ? 0.04 * Math.sin(t * 50) : 0, y, 0.75 - 0.31 * (y - 1) + (l > 0 ? 0.35 : 0)], {s: 1.0, face: l > 0 ? 'shock' : 'up', ry: l > 0 ? 0 : 6 * Math.sin(t * 16), rz: 0.1 * Math.sin(t * 16), walk: t * 20, sad: l > 0}); if (y < 0.1) dustAt(t, V(A, [0, 0.1, 1.2]), 8, 0.8, 0.9);
  place(mine1, A, [-1.35, 0, 0.6]); L.act(mine1, {face: 'shock', tilt: -8}); place(mine2, A, [1.35, 0, 0.6]); L.act(mine2, {face: 'tired', tilt: 6 * Math.sin(t * 4)});
  view(A, [0, 2.6, 0, 8.6, -8, 4], [0, 2.1, 0, 7.6, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('wall'), 0.09, 0.2]]}, focusOn: () => V(A, [0, 1.7, 0.7]), fade: 0});
// 11a. "And no, nobody threw them."  11b. "I checked."
S(T.an, T.ic, CP, 'field', (t, k) => {
  MG.forEach(m => { m.visible = false; }); HM.position.set(...V(CP, [1.2, 0, 0])); HM.userData.fire(-1, false); const c = onO(HM.userData.arm, [0, 1.85, 0]), n = word('nobody'); pig(0, CP, [c[0] - CP[0] - 0.05, c[1] - 0.02 + 0.03 * Math.sin(t * 12), c[2]], {s: 0.85, ry: 12 * Math.sin(t * 3), face: 'goggles'}); place(eng, CP, [0.8, 0, 1.45]); L.act(eng, {face: t > n ? 'angry' : 'tired', tilt: t > word('no', 1) - 0.1 ? 11 * Math.sin(t * 15) : 0, wave: 100 + 22 * Math.sin(t * 15)});
  view(CP, [-0.05, 1.55, 0.3, 7.6, -7, 6], [-0.05, 1.5, 0.3, 6.6, 5, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('no'), 0.08, 0.2]]}, focusOn: () => V(CP, [0, 1.4, 0.4]), whipIn: -1});
S(T.ic, T.he, CP, 'field', (t, k) => {
  MG.forEach(m => { m.visible = false; }); HM.position.set(...V(CP, [1.2, 0, 0])); HM.userData.fire(-1, false); const c = onO(HM.userData.arm, [0, 1.85, 0]); pig(0, CP, [c[0] - CP[0] - 0.05, c[1] - 0.02, c[2]], {s: 0.85, ry: 14, face: 'goggles', sad: true, nod: 0.3 * ease(at(t, T.ic, word('checked') + 0.3))}); place(eng, CP, [0.8, 0, 1.45]); L.act(eng, {face: 'smirk', tilt: 3 * Math.sin(t * 5)});
  view(CP, [-0.25, 1.45, 0.3, 6.4, 3, 5], [-0.35, 1.4, 0.3, 5.6, -2, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(CP, [-0.5, 1.2, 0.3]), fade: 0});
// 12a. "Here's the trick:" The old miner has an idea.
S(T.he, T.yd, A, 'field', (t, k) => {
  place(mine2, A, [0, 0, 1.3]); L.act(mine2, {face: 'happy', reach: V(A, [0.42, 1.85, 1.4]), tilt: 3 * Math.sin(t * 6)}); BULB.position.set(...V(A, [0.05, 2.05 + 0.03 * Math.sin(t * 9), 1.3])); BULB.scale.setScalar(1.3 * popU(t, word('trick') - 0.12)); BULB.quaternion.copy(camera.quaternion); place(king, A, [-1.15, 0, 0.8]); L.act(king, {face: t > word('trick') ? 'shock' : 'angry', tilt: -6}); pig(0, A, [1.1, 0, 0.8], {s: 0.95, ry: -18, face: t > word('trick') ? 'up' : 'calm'});
  view(A, [0, 1.5, 0.9, 7.2, 9, 4], [0, 1.45, 0.9, 6.2, -2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('trick'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.6, 1.2]), whipIn: 1});
// 12b. "you don't attack the wall."
S(T.yd, T.ya, A, 'field', (t, k) => {
  const h = word('wall', 2), l = t - h, u = at(t, h - 0.45, h); KU.mode('square', 'smug'); SHOT[0].position.set(...V(A, l < 0 ? [1.9 - 0.6 * (1 - u), 4.2 - 1.2 * (1 - u) + Math.sin(u * PI), 5 - 5.2 * u] : [1.9 + 0.9 * l, Math.max(0.25, 4.2 + 1.5 * l - 9 * l * l), -0.2 + 2.6 * l])); SHOT[0].scale.setScalar(1.4); sparks(t, V(A, [1.9, 4.2, 0]), h, 9, 1.4); place(king, A, [-0.55, 0, 1.2]); L.act(king, {face: t > h ? 'shock' : 'smirk'}); place(mine2, A, [0.6, 0, 1.2]); L.act(mine2, {face: 'angry', wave: 100 + 26 * Math.sin(t * 14), tilt: 9 * Math.sin(t * 14)});
  view(A, [0.8, 3.9, -0.5, 10.6, -8, 3], [0.9, 3.7, -0.5, 9.6, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('wall', 2), 0.08, 0.2]]}, focusOn: () => V(A, [1.4, 4.2, -0.4]), fade: 0});
// 12c. "You attack the ground under it." Down through the grass.
S(T.ya, T.mi, T0, 'cave', (t, k) => {
  const u = ease(at(t, word('attack', 2), word('under') + 0.15)); POSTS.forEach(p => { p.visible = false; }); TFACE.visible = true; TFACE.material.map = FACES[u > 0.6 ? 'scream' : 'smug']; place(mine2, T0, [0, 0, -0.3]); L.act(mine2, {face: 'happy', wave: 105 + 18 * Math.sin(t * 12)}); if (u > 0.4) sparks(t, V(T0, [0, 1.3, 0.4]), word('ground'), 9, 1.4);
  view(T0, [0, 5.2, 0, 9.4, -6, 4], [0, 1.75, 0, 8.0, 3, 4], u);
}, {sun: [2.5, 5, 12], zoom: {start: 1.0, punches: [[h0('ground'), 0.07, 0.2]]}, focusOn: () => camera.position.y < 3.2 ? V(T0, [0, 1.3, -0.2]) : V(T0, [0, 4.6, 0]), whipIn: -1});
// 13. "Miners dig a tunnel below one corner."
S(T.mi, T.wp, T0, 'cave', (t, k) => {
  POSTS.forEach(p => { p.visible = false; }); TFACE.visible = true; TFACE.material.map = FACES[t > word('below') ? 'scream' : 'calm']; [[mine1, -0.75, -1, 0], [mine2, 0.75, 1, 1.6]].forEach(([m, x, s, ph], i) => { const w = Math.sin(t * 15 + ph), hx = x + s * 0.42, hy = 1.02 + 0.22 * w; place(m, T0, [x, 0, -0.35]); L.act(m, {face: i ? 'tired' : 'happy', lean: s * (4 + 4 * w), ...(s > 0 ? {reach: V(T0, [hx, hy, -0.2])} : {reachL: V(T0, [hx, hy, -0.2])})}); PICK[i].position.set(...V(T0, [hx, hy + 0.12, -0.12])); PICK[i].rotation.z = s * (-0.5 - 0.45 * w); });
  dirt(t, V(T0, [-1.45, 0.9, 0.2]), 1); wisps(t, V(T0, [1.3, 0.2, 0.2]), 5, 1.0, '#d8b890', 0.5, 0.3);
  view(T0, [0, 1.6, -0.2, 7.6, 11, 5], [0, 1.9, -0.2, 8.6, -4, 5], smooth(k));
}, {sun: [2.5, 5, 12], zoom: {start: 1.0}, focusOn: () => V(T0, [0, 1.4, -0.3]), fade: 0});
// 14a. "Wooden posts hold it up."  14b. "Now the castle is standing on sticks."
S(T.wp, T.nw, T0, 'cave', (t, k) => {
  POSTS.forEach((p, i) => { const u = popU(t, T.wp + 0.1 + i * 0.22, 0.14); p.scale.set(1, u, 1); }); TFACE.visible = true; TFACE.material.map = FACES.calm; place(mine1, T0, [0, 0, -0.35]); L.act(mine1, {face: 'happy', wave: 110 + 14 * Math.sin(t * 11)}); for (let i = 0; i < 4; i++) if (t > T.wp + 0.1 + i * 0.22 && t < T.wp + 0.32 + i * 0.22) sparks(t, V(T0, [POSTX[i], 1.6, -0.6]), T.wp + 0.1 + i * 0.22, 7, 0.5);
  view(T0, [0, 1.6, -0.4, 7.4, -9, 5], [0, 1.6, -0.4, 6.4, 3, 5], smooth(k));
}, {sun: [2.5, 5, 12], zoom: {start: 1.0}, focusOn: () => V(T0, [0, 1.3, -0.6]), whipIn: 1});
S(T.nw, T.tp, T0, 'cave', (t, k) => {
  const h = word('sticks'); TFACE.visible = true; TFACE.material.map = FACES[t > h ? 'scream' : 'beg']; TOWER.rotation.z = 0.006 * Math.sin(t * 24); POSTS.forEach((p, i) => { p.rotation.z = 0.02 * Math.sin(t * 24 + i); }); place(mine1, T0, [-0.95, 0, -0.35]); L.act(mine1, {face: 'shock', tilt: 5 * Math.sin(t * 24), wave: 140}); place(mine2, T0, [0.95, 0, -0.35]); L.act(mine2, {face: 'shock', tilt: -5 * Math.sin(t * 24)}); dirt(t * 0.5, V(T0, [0, 1.7, 0.2]), 0.4);
  view(T0, [0, 2.1, -0.2, 9.0, 7, 5], [0, 2.4, -0.2, 11.0, -5, 4], smooth(k));
}, {sun: [2.5, 5, 12], zoom: {start: 1.0, punches: [[h0('sticks'), 0.08, 0.2]]}, focusOn: () => V(T0, [0, 2.6, -0.3]), fade: 0});
// 15a. "The pigs arrive."  15b. "As fat."
S(T.tp, T.as, CP, 'dawn', (t, k) => {
  const u = at(t, T.tp, T.as); MG.forEach(m => { m.visible = false; }); PIGS.slice(0, 9).forEach((_, i) => { const c = i % 3, r = Math.floor(i / 3); pig(i, CP, [(c - 1) * 1.3 + (r % 2 ? 0.4 : 0), 0.1 * Math.abs(Math.sin(t * 13 + i * 1.7)), -2.6 - r * 1.6 + 2.6 * u], {s: 1.0, face: ['smug', 'happy', 'wink'][i % 3], walk: t * 16 + i}); }); place(mess, CP, [-1.6, 0, 1.2]); L.act(mess, {face: 'happy', wave: 110}); mess.position.y = -50;
  view(CP, [0, 1.35, -0.4, 7.8, -8, 9], [0, 1.25, -0.4, 6.8, 4, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(CP, [0, 0.9, -0.8]), whipIn: -1});
S(T.as, T.fb, T0, 'cave', (t, k) => {
  const h = word('fat'); FATB.forEach((b, i) => { b.position.set(...V(T0, [[-0.62, 0, 0.62, -0.31, 0.31][i], [0, 0, 0, 0.98, 0.98][i] * (i < 3 ? 0 : 0.82) + bounce(t, h + i * 0.05, 0.1), i < 3 ? -0.1 : -0.18])); });
  view(T0, [0, 1.2, -0.2, 5.6, 6, 5], [0, 1.2, -0.2, 5.0, 0, 5], smooth(k));
}, {sun: [2.5, 5, 12], zoom: {start: 1.0, punches: [[h0('fat'), 0.12, 0.15]]}, focusOn: () => V(T0, [0, 1.0, 0]), fade: 0});
// 16. "Fat burns hot."
const FP = [-1.4, -0.95, -0.48, 0, 0.48, 0.95, 1.4];
S(T.fb, T.tc, T0, 'smoke', (t, k) => {
  const u = at(t, T.fb, word('hot')); FATB.forEach((b, i) => { if (i < 3) b.position.set(...V(T0, [[-0.96, 0, 0.96][i], 0, -0.45])); }); fire(t, FP.map((x, i) => V(T0, [x, i % 2 ? 0.72 : 0.1, i % 2 ? -0.25 : -0.8])), 0.35 + 0.95 * u); fire(t + 3, POSTX.map(x => V(T0, [x, 0.9, -0.85])), 0.1 + 0.8 * u, 8); wisps(t, V(T0, [0, 1.2, 0.4]), 12, 1.5, '#5a4a44', 0.9, 1.2); TFACE.visible = true; TFACE.material.map = FACES[u > 0.5 ? 'scream' : 'beg']; TOWER.rotation.z = 0.01 * u * Math.sin(t * 30);
  view(T0, [0, 1.45, -0.2, 6.8, -8, 5], [0, 1.8, -0.2, 8.6, 3, 5], smooth(k));
}, {sun: [2.5, 5, 12], zoom: {start: 1.0, punches: [[h0('hot'), 0.1, 0.2]]}, focusOn: () => V(T0, [0, 1.3, -0.2]), whipIn: 1});
// 17a. "The corner just..."  17b. "sits down."
S(T.tc, T.si, A, 'smoke', (t, k) => {
  KU.mode('square', t > word('just') ? 'sad' : 'beg'); const w = Math.sin(t * 34) * 0.012 * (1 + k); KU.corner.rotation.z = w; wisps(t, V(A, [1.9, 0.1, 0.2]), 12, 2.4, '#6a5a54', 1.2, 0.9); fire(t, [1.4, 1.9, 2.4].map(x => V(A, [x, 0, -0.35])), 0.6); top3(t, i => ({face: i === 2 ? 'shock' : 'smirk', tilt: 4 * Math.sin(t * 5 + i)}));
  view(A, [1.0, 5.2, -1, 11.0, -12, 3], [1.1, 5.2, -1, 9.8, -4, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [1.6, 5.6, -0.6]), fade: 0});
S(T.si, T.bu, A, 'smoke', (t, k) => {
  const h = word('down') - 0.05, u = at(t, T.si + 0.05, h), l = t - h; KU.mode('fall', l > 0 ? 'sad' : 'scream'); KU.corner.position.y = -3.9 * u * u + (l > 0 ? 0.18 * Math.abs(Math.sin(l * 11)) * Math.exp(-l * 5) : 0); KU.corner.rotation.z = -0.1 * u; KU.rub.scale.setScalar(Math.max(0.01, u)); dustAt(t * 1.3, V(A, [1.9, 0.1, 0.4]), 12, 1.3 + 1.6 * u, 1.9); burst(t - T.si - 0.15, V(A, [1.9, 1.0, 0.3]), 3.4); top3(t, i => ({face: 'shock', tilt: 9 + 4 * Math.sin(t * 30 + i), wave: 130}));
  view(A, [0.9, 4.7, -1, 11.0, 4, 4], [0.9, 3.1, -1, 10.0, -4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('down'), 0.14, 0.2]]}, focusOn: () => V(A, [1.3, 3.6, -0.6]), fade: 0});
// 18a. "But the rebels?" They look at the gap.
S(T.bu, T.mv, A, 'field', (t, k) => {
  KU.mode('gone'); top3(t, i => ({face: t > word('rebels') + 0.1 ? 'smirk' : 'shock', tilt: 8 * (1 - at(t, word('rebels'), word('rebels') + 0.15)), wave: i === 2 ? 100 : undefined})); wisps(t, V(A, [1.9, 1.0, 0]), 8, 3.2, '#e8dcc8', 1.0, 0.6);
  view(A, [0.7, 6.3, -1.4, 9.4, 12, 0], [0.5, 6.7, -1.4, 7.6, 3, -1], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('rebels'), 0.08, 0.2]]}, focusOn: () => V(A, [0.2, 7.2, -1.8]), whipIn: -1});
// 18b. "They move to the other half."
S(T.mv, T.hu, I, 'room', (t, k) => {
  const u = at(t, T.mv - 0.2, word('half') - 0.05), s = t > word('half'); IDOOR.rotation.y = s ? 0 : -1.5 * (1 - at(t, word('half') - 0.12, word('half'))); [[reb1, 0], [reb2, 0.16], [reb3, 0.32]].forEach(([m, d], i) => { const q = ease(at(u, d, 0.62 + d)); place(m, I, [1.1 + ([-1.25, -0.15, 1.05][i] - 1.1) * q, 0.07 * Math.abs(Math.sin(t * 14 + i)) * (q < 1 ? 1 : 0), -1.75 + 2.15 * q]); m.scale.setScalar(0.92 + 0.08 * q); L.act(m, {face: s ? 'smirk' : 'shock', walk: q < 1 ? t * 15 + i : undefined, wave: s && i === 1 ? 110 : undefined}); m.position.y = I[1] + m.geometry.parameters.height * m.scale.y / 2; }); if (s) sparks(t, V(I, [1.1, 1.9, -1.8]), word('half'), 9, 1.2);
  view(I, [0.1, 1.75, 0, 8.4, 9, 5], [0, 1.7, 0, 7.4, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('half'), 0.1, 0.2]]}, focusOn: () => V(I, [0, 1.6, -0.2]), whipIn: 1});
// 19a. "Hunger finally beats them."  19b. "Next door to all that bacon."
S(T.hu, T.nx, I, 'room', (t, k) => {
  feast.position.set(...V(I, [0, 0, 0.5])); [[reb1, -0.95], [reb2, 0], [reb3, 0.95]].forEach(([m, x], i) => { place(m, I, [x, 0, -0.25]); L.act(m, {face: i === 1 ? 'shock' : 'tired', tilt: 9 * Math.sin(t * 2.6 + i * 2), lean: 2 * Math.sin(t * 2 + i)}); }); rain(t, V(I, [0, 1.9, 0.1]), 1.2, 0.5);
  view(I, [0, 1.5, 0.1, 7.4, -9, 8], [0, 1.45, 0.1, 6.4, 2, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('beats'), 0.07, 0.2]]}, focusOn: () => V(I, [0, 1.4, 0]), whipIn: -1});
S(T.nx, T.kj, I, 'smoke', (t, k) => {
  const b = word('bacon'); feast.position.set(...V(I, [0, 0, 0.5])); [[reb1, -0.95], [reb2, 0], [reb3, 0.95]].forEach(([m, x], i) => { place(m, I, [x, 0.05 * Math.abs(Math.sin(t * 6 + i)), -0.25]); L.act(m, {face: t > b ? 'happy' : i === 1 ? 'shock' : 'happy', tilt: 10 + 5 * Math.sin(t * 5 + i), lean: 5}); });
  BAC.forEach((d, i) => { const q = ((t - T.nx) * 0.55 + i / 5) % 1; d.position.set(...V(I, [2.4 - 4.6 * q, 2.25 + 0.22 * Math.sin(q * 11 + i), 0.55])); d.scale.setScalar(popU(t, T.nx + 0.1 + i * 0.05) * 1.05); d.quaternion.copy(camera.quaternion); d.rotateZ(0.4 * Math.sin(t * 4 + i)); }); wisps(t, V(I, [0.6, 1.9, 0.2]), 10, 0.7, '#fff0dc', 0.8, 1.6);
  view(I, [0, 1.75, 0.1, 7.4, 8, 6], [0, 1.75, 0.1, 6.5, -2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('bacon'), 0.1, 0.2]]}, focusOn: () => V(I, [0, 1.8, 0.2]), fade: 0});
// 20a. "King John."  20b. "Master of overkill."
S(T.kj, T.mo, CP, 'dawn', (t, k) => {
  MG.forEach(m => m.userData.fire(-1)); MG[0].visible = false; place(king, CP, [0, 0, 1.5]); L.act(king, {face: 'smirk', tilt: 4 * Math.sin(t * 5)}); pig(0, CP, [-1.15, 0, 1.3], {s: 0.95, ry: 18, face: 'up'}); pig(1, CP, [1.15, 0, 1.3], {s: 0.95, ry: -18, face: 'up'});
  view(CP, [0, 1.45, 1, 7.0, 8, 4], [0, 1.45, 1, 6.0, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('King', 3), 0.07, 0.2]]}, focusOn: () => V(CP, [0, 1.4, 1.5]), whipIn: 1});
S(T.mo, T.rb, CP, 'dawn', (t, k) => {
  const h = word('overkill'); MG.forEach((m, i) => m.userData.fire(t - h - i * 0.07)); SHOT.slice(0, 5).forEach((b, i) => { const l = t - h - i * 0.07 - 0.1; if (l > 0) b.position.set(...V(CP, [MG[i].position.x - CP[0] + 0.6 + 1.6 * l, 2.9 + 9 * l - 5 * l * l, MG[i].position.z - 9 * l])); }); place(king, CP, [0, 0, 2.6]); L.act(king, {face: 'happy', wave: 110 + 16 * Math.sin(t * 13)}); [[-1.25, 2.3], [1.25, 2.3], [-1.9, 1.5], [1.95, 0.6]].forEach(([x, z], i) => pig(i, CP, [x, t > h ? 0.25 * Math.abs(Math.sin(t * 11 + i)) : 0, z], {s: 0.8, face: ['happy', 'shock', 'smug', 'wink'][i]}));
  view(CP, [0, 1.6, 1.2, 8.8, -7, 10], [0, 1.9, 1.2, 9.8, 5, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('overkill'), 0.1, 0.2]]}, focusOn: () => V(CP, [0, 1.5, 2.2]), fade: 0});
// 21a. "They rebuilt that corner."  21b. "Round."
S(T.rb, T.ro, A, 'field', (t, k) => {
  KU.mode('gone'); const u = at(t, T.rb, T.ro); place(mine1, A, [0.35, 0, 0.75]); L.act(mine1, {face: 'happy', wave: 110 + 18 * Math.sin(t * 13)}); place(mine2, A, [-0.75, 0, 0.75]); L.act(mine2, {face: 'tired', tilt: 5 * Math.sin(t * 5)}); STN.slice(0, 8).forEach((b, i) => { const q = at(u, i * 0.09, i * 0.09 + 0.3); b.position.set(...V(A, [1.9 + (i % 2 ? 0.28 : -0.28), 5.5 - (5.5 - 0.95 - Math.floor(i / 2) * 0.32) * q * q, 0.45])); b.rotation.set(0, i, 0); });
  view(A, [0.8, 3.3, -0.6, 10.0, 11, 5], [0.9, 3.4, -0.6, 9.2, 3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [1.3, 3.0, -0.6]), whipIn: -1});
S(T.ro, T.en, A, 'field', (t, k) => {
  const l = t - T.ro - 0.08; KU.mode('round', 'happy'); KU.round.scale.set(1, l > 0 ? popU(t, T.ro + 0.08, 0.2) * (1 + 0.06 * Math.sin(l * 22) * Math.exp(-l * 6)) : 0.01, 1); if (l > 0) { dustAt(t, V(A, [1.9, 0.1, 0.4]), 10, 1.2, 1.3); sparks(t, V(A, [1.9, 6.0, 0.4]), T.ro + 0.2, 10, 1.8); } place(mine1, A, [0.35, 0, 0.75]); L.act(mine1, {face: 'shock', tilt: -6}); place(king, A, [-0.8, 0, 0.75]); king.position.y = -50; place(mine2, A, [-0.75, 0, 0.75]); L.act(mine2, {face: 'smirk'});
  view(A, [0.6, 5.0, -0.8, 11.4, 8, 3], [0.6, 5.0, -0.8, 10.4, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('Round') + 0.1, 0.1, 0.2]]}, focusOn: () => V(A, [1.5, 5.4, -0.6]), fade: 0});
// 22. "So if you see one odd corner, remember..." Today: a tourist, a round corner, a pig. (loop)
S(T.en, SEC, A, 'field', (t, k) => {
  const c = word('corner', 4), r = word('remember'); KU.mode('round', t > r ? 'smug' : 'calm'); place(tour, A, [-0.6, 0, 1.9]); const p = V(A, [-0.2, 1.12, 2.3]); CAMX.position.set(...p); L.act(tour, {face: t > r ? 'shock' : 'happy', reach: V(A, [-0.2, 1.1, 2.15]), tilt: 3 * Math.sin(t * 6)}); const u = ease(at(t, c, r)); pig(0, A, [2.6 - 1.75 * u, 0.1 * Math.abs(Math.sin(t * 14)) * (u < 1 ? 1 : 0), 1.7], {s: 1.05, ry: u < 1 ? -50 : -8, face: u < 1 ? 'side' : 'wink', walk: u < 1 ? t * 18 : null}); { const l = t - c; if (l > 0 && l < 0.25) { FLASH.position.set(p[0], p[1], p[2] + 0.25); FLASH.material.opacity = 1 - l / 0.25; FLASH.quaternion.copy(camera.quaternion); } }
  view(A, [0.5, 3.2, 0.2, 10.4, -9, 4], [0.35, 1.75, 1.0, 7.4, 4, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('remember'), 0.08, 0.2]]}, focusOn: () => V(A, [0.1, 1.6, 1.6]), whipIn: 1, fade: 0});
