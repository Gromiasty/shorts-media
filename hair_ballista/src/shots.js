let shots = [];
const DS = 1.0;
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
const T = {re: wsb('Real'), wa: wsb('And'), rh: wsb('Rhodes'), tn: wsb('Ten'), ha: wsb('And', 2), al: wsb('All'), on: wsb('One'), fo: wsb('four'), so: wsb('So'), dc: wsb("It's"), bs: wsb("It's", 2), lo: wsb('Look'), nb: wsb('A'), td: wsb('These'), tr: wsb("They're"), wh: wsb('So', 2), hi: wsb('Hint'), he: wsb("Here's"), ft: wsb('fat'), wi: wsb('Winch'), bo: wsb('both'), lt: wsb('Let'), gb: wsb('Goodbye'), bu: wsb('But'), sf: wsb('shot'), pl: wsb('So', 3), tu: wsb('tuned'), ro: wsb('Roman'), ma: wsb('Masters'), en: wsb('So', 4)};
const HG = 0.95, BS = 0.95;
const pluck = (t, t0, a = 0.1) => t < t0 ? 0 : a * Math.exp(-(t - t0) * 4);
// 1. HOOK (expectation): a shampoo-commercial ballista flattens a castle wall.
S(0, HG, G, 'field', (t, k) => {
  setB(G, [0, 0, 1], 180, 1, {l: 0, r: 0, stone: false, tw: [2, 2]}); wall(t * 0.9 + 0.1); dustAt(t + 0.5, V(G, [0, 1.5, -8]), 9, 2.6, 2.2);
  MANE.forEach((m, i) => { const sd = i % 2 ? 1 : -1; m.userData.wave(t, V(G, [sd * (0.5 + 0.07 * (i >> 1)), 2.1, 0.9 + 0.05 * i]), sd, 0.25 + 0.2 * (i >> 1)); }); sparks(t, V(G, [-1.2, 2.6, 2.2]), 0.02, 5, 0.9); if (t > 0.45) sparks(t, V(G, [1.2, 2.5, 2.4]), 0.45, 6, 0.8);
  view(G, [0, 1.75, 0, 10.4, 7, 11], [0, 1.65, 0, 9.4, -4, 10], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(G, [0, 1.8, 1]), fade: 0});
// 2. HOOK (reality): the engineer quietly combs his machine.
S(HG, T.re, A, 'field', (t, k) => {
  setB(A, [0.35, 0, 0], 0, BS, {tw: [1.6, 1.6]}); const c = (t * 1.6) % 1, p = [-0.18, 1.72 - 0.55 * c, 0.42]; COMB.position.set(...V(A, p)); COMB.scale.setScalar(0.72);
  place(eng, A, [-1.05, 0, 0.95]); L.act(eng, {face: 'smirk', reach: V(A, [-0.42, p[1], 0.45]), tilt: 3 * Math.sin(t * 5)}); place(gen, A, [1.4, 0, 1.0]); L.act(gen, {face: 'tired', tilt: 5 * Math.sin(t * 2)});
  view(A, [0.2, 1.4, 0, 8.0, -9, 5], [0.1, 1.4, 0, 7.0, 4, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.3, 0.4]), fade: 0});
// 3. "Real hair. Often women's." Snip.
S(T.re, T.wa, M, 'room', (t, k) => {
  const h = word("women's") + 0.05, c = t > h; place(c ? ladyS : lady, M, [-0.55, 0, 0.9]); L.act(c ? ladyS : lady, {face: c ? 'shock' : 'smirk', tilt: c ? 0 : 3 * Math.sin(t * 5)}); place(eng, M, [0.72, 0, 0.7]);
  const q = Math.abs(Math.sin(t * 13)) * 0.45; snip(q); SCIS.position.set(...V(M, [0.2, 1.12, 1.15])); SCIS.rotation.z = 1.25; SCIS.scale.setScalar(0.85); L.act(eng, {face: c ? 'happy' : 'smirk', reachL: V(M, [0.26, 1.03, 1.1]), ...(c ? {reach: V(M, [1.2, 1.36, 1.1])} : {})});
  if (c) { BRAID.position.set(...V(M, [1.2, 1.3, 1.15])); BRAID.rotation.z = 0.25 * Math.sin((t - h) * 12) * Math.exp(-(t - h) * 3); }
  CRT.position.set(...V(M, [1.35, 0, -0.9]));
  view(M, [0.2, 1.4, 0.5, 6.9, -9, 4], [0.2, 1.4, 0.5, 6.1, 5, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word("women's"), 0.12, 0.2]]}, focusOn: () => V(M, [0, 1.3, 0.8]), whipIn: -1});
// 4. "And armies wanted it badly." The poster.
S(T.wa, T.rh, A, 'day', (t, k) => {
  POSTER.position.set(...V(A, [0, 2.2, -0.3])); POSTER.rotation.z = 0.05 * Math.sin((t - T.wa) * 14) * Math.exp(-(t - T.wa) * 3); place(gen, A, [-1.3, 0, 0.8]); L.act(gen, {face: 'angry', reach: V(A, [-0.85, 1.75, 0.7])});
  [0, 1].forEach(i => { const m = SOL[i + 1], x = 1.15 + i * 0.6; place(m, A, [x, 0.08 * Math.abs(Math.sin(t * 9 + i)), 0.9 - i * 0.9]); L.act(m, {face: t > word('wanted') ? 'shock' : 'smirk', wave: 95 + 15 * Math.sin(t * 12 + i)}); });
  view(A, [0.05, 1.85, 0, 7.9, 9, 4], [0.05, 1.85, 0, 7.0, -4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('badly'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 2.1, 0]), whipIn: 1});
// 5. "Rhodes once sent an ally military aid." The aid ship.
S(T.rh, T.tn, O, 'sea', (t, k) => {
  SHIP.position.set(...V(O, [-1.0 + 1.3 * k, 0.32 + 0.08 * Math.sin(t * 5), 0])); SHIP.rotation.z = 0.05 * Math.sin(t * 4); dustAt(t, V(O, [-2.4 + 1.3 * k, -0.1, 0.4]), 6, 0.6, 0.6);
  view(O, [0, 2.1, 0, 9.4, -16, 8], [0.1, 2.0, 0, 8.4, 6, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('military'), 0.08, 0.2]]}, focusOn: () => V(O, [0, 1.6, 0]), whipIn: -1});
// 6. "Ten thousand jars of wine." Jars pile up on the quay.
S(T.tn, T.ha, K, 'sea', (t, k) => {
  AMP.forEach(([g, x, y, z], i) => { const t0 = word('Ten') + 0.02 + i * 0.03, u = at(t, t0, t0 + 0.2); if (u > 0) g.position.set(...V(K, [x, QY + y + 2.0 * (1 - u) * (1 - u), z])); });
  place(captain, K, [-1.2, QY, 1.2]); L.act(captain, {face: 'happy', wave: 100 + 15 * Math.sin(t * 9)}); place(gen, K, [1.2, QY, 1.2]); L.act(gen, {face: 'happy', wave: 110 + 15 * Math.sin(t * 11), tilt: 4 * Math.sin(t * 8)});
  view(K, [0, 1.75, 0.3, 8.6, 8, 6], [0, 1.75, 0.3, 7.4, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('wine'), 0.1, 0.2]]}, focusOn: () => V(K, [0, 1.5, 0]), whipIn: 1});
// 7. "And hair." A mountain of hair lands. Silence.
S(T.ha, T.al, K, 'sea', (t, k) => {
  const h = word('hair', 3) - 0.02, u = at(t, h - 0.2, h), l = t - h, sq = l > 0 ? 0.3 * Math.exp(-l * 6) * Math.cos(l * 22) : 0; if (u > 0) { HB.position.set(...V(K, [0, QY - 0.15 + 4.5 * (1 - u), 0.6])); HB.scale.set(0.92 * (1 + sq * 0.4), 0.92 * (1 - sq), 0.92); }
  for (const [m, x] of [[captain, -1.6], [gen, 1.6]]) { place(m, K, [x, QY + (l > 0 ? 0.25 * Math.max(0, Math.sin(l * 9)) * Math.exp(-l * 4) : 0), 1.0]); L.act(m, {face: l > 0 ? 'shock' : 'happy', tilt: l > 0 ? Math.sign(x) * 5 : 0}); }
  view(K, [0, 1.35, 0.6, 8.2, 0, 5], [0, 1.35, 0.6, 7.7, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('hair', 3), 0.14, 0.2]]}, focusOn: () => V(K, [0, 1.2, 0.6]), fade: 0});
// 8. "All for this. The ballista." The machine, proudly.
S(T.al, T.on, A, 'field', (t, k) => {
  setB(A, [0, 0, 0], -28, 1.02, {tw: [1.6, 1.6]}); sparks(t, V(A, [0.9, 2.2, 0.8]), word('ballista'), 8, 0.9); if (t > word('ballista') + 0.35) sparks(t, V(A, [-0.9, 2.2, 0.8]), word('ballista') + 0.35, 7, 0.8);
  [0, 3].forEach((j, i) => { place(SOL[j], A, [i ? 1.4 : -1.4, 0.12 * Math.abs(Math.sin(t * 8 + i)), i ? 0.9 : 1.2]); L.act(SOL[j], {face: 'happy', wave: 100 + 20 * Math.sin(t * 9 + i)}); });
  view(A, [0, 1.35, 0, 9.0, -30, 9], [0, 1.4, 0, 8.0, 14, 7], ease(k));
}, {zoom: {start: 1.0, punches: [[word('ballista'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.4, 0]), whipIn: -1});
// 9. "One writer saw it throw fifty-pound stones" The writer meets the stone.
S(T.on, T.fo, A, 'day', (t, k) => {
  const g0 = word('fifty-pound'); place(poly, A, [-0.95, 0, 0.9]); SCROLL.position.set(...V(A, [-0.95, 0.78, 1.25])); SCROLL.scale.setScalar(0.72); L.act(poly, {face: t > g0 ? 'shock' : 'smirk', reach: V(A, [-0.65, 0.78, 1.3]), reachL: V(A, [-1.25, 0.78, 1.3])});
  const s = SOL[2], wob = 0.07 * Math.sin(t * 17) * at(t, g0, g0 + 0.2), y = 1.02 - 0.32 * ease(at(t, g0, g0 + 0.25)) + wob * 0.4; place(s, A, [0.85, 0, 0.9]); SHOT.position.set(...V(A, [0.85 + wob, y, 1.3])); SHOT.scale.setScalar(1.25); L.act(s, {face: t > g0 ? 'tired' : 'happy', reach: V(A, [1.08 + wob, y - 0.05, 1.3]), reachL: V(A, [0.62 + wob, y - 0.05, 1.3]), lean: 60 * wob}); if (t > g0) rain(t, V(A, [0.85, 1.9, 1.0]), 0.45, 0.6);
  view(A, [0, 1.3, 0.9, 6.6, -8, 4], [0, 1.3, 0.9, 5.9, 5, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('fifty-pound'), 0.12, 0.2]]}, focusOn: () => V(A, [0.2, 1.1, 1]), whipIn: 1});
// 10. "four football fields." The stone sails over four of them.
S(T.fo, T.so, Q, 'fields', (t, k) => {
  const u = at(t, T.fo, word('fields') + 0.35), zp = q => 2 - 42.4 * q, yp = q => 2 + 30 * q * (1 - q); setB(Q, [0, 0, 3], 180, 1.3, {stone: false}); if (u < 1) BSHOT.position.set(...V(Q, [0, yp(u), zp(u)])); else BSHOT.position.set(...V(Q, [0, 0.6, -40.4 + 0.1])); TRAIL.forEach((b, i) => { const q = i / 22; if (q < u - 0.02) b.position.set(...V(Q, [0, yp(q), zp(q)])); });
  FNUM.forEach((d, i) => { const p = popU(t, T.fo + (word('fields') + 0.35 - T.fo) * (i + 0.6) / 4.24); d.position.set(...V(Q, [0, 0.4 + 0.5 * p, -5 - i * 10])); d.scale.setScalar(p * (1 + i * 0.22)); d.quaternion.copy(camera.quaternion); });
  view(Q, [0, 3.5, -10, 26, 9, 32], [0, 4.0, -15, 32, -5, 36], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(Q, [0, 1, -8]), whipIn: -1});
// 11. "So what does the hair do?"
const qs = (t, o, t0, y = 2.55) => QS.forEach((q, i) => { q.position.set(...V(o, [-1.02 + i * 0.68, y + 0.1 * Math.sin(t * 6 + i) + (i % 2) * 0.28, 0.5])); q.scale.setScalar(1.1 * popU(t, t0 + i * 0.12)); q.quaternion.copy(camera.quaternion); });
S(T.so, T.dc, A, 'field', (t, k) => {
  setB(A, [0, 0, -0.2], 0, BS, {tw: [1.6, 1.6]}); qs(t, A, word('what')); place(SOL[1], A, [-1.35, 0, 1.0]); L.act(SOL[1], {face: 'tired', wave: 25 + 8 * Math.sin(t * 16), tilt: 6}); place(SOL[4], A, [1.35, 0, 1.0]); L.act(SOL[4], {face: 'shock', reachL: V(A, [0.62, 1.35, 0.4])});
  view(A, [0, 1.6, 0, 8.6, 10, 5], [0, 1.6, 0, 7.7, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('do'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.4, 0.3]), whipIn: 1});
// 12a. "It's not decoration." Ribbons and flowers.
S(T.dc, T.bs, A, 'day', (t, k) => {
  setB(A, [0, 0, -0.2], 0, BS, {tw: [1.6, 1.6]}); BOWS.forEach((b, i) => { b.position.set(...V(A, [(i ? 1 : -1) * 0.53, 1.55, 0.2])); b.scale.setScalar(1.15 * popU(t, T.dc + 0.05 + i * 0.12)); b.rotation.z = 0.12 * Math.sin(t * 8 + i); }); FLW.forEach((f, i) => { f.position.set(...V(A, [-0.78 + i * 0.26, 1.87, 0.12])); f.scale.setScalar(popU(t, T.dc + 0.1 + i * 0.05)); f.rotation.z = t * 2; });
  place(gen, A, [1.35, 0, 1.0]); L.act(gen, {face: t > word('decoration') + 0.1 ? 'angry' : 'tired', tilt: 5 * Math.sin(t * 7)}); place(eng, A, [-1.35, 0, 1.0]); L.act(eng, {face: t > word('decoration') + 0.1 ? 'shock' : 'happy', wave: 100});
  view(A, [0, 1.45, 0, 8.0, -8, 5], [0, 1.45, 0, 7.2, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('decoration'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.5, 0.1]), fade: 0});
// 12b. "It's not the bowstring, either." The string twangs.
S(T.bs, T.lo, A, 'field', (t, k) => {
  const w = word('bowstring'), p = 0.35 * Math.abs(Math.exp(-Math.max(0, t - w) * 5) * Math.cos(Math.max(0, t - w) * 40)) * (t > w - 0.3 ? 1 : 0); setB(A, [0, 0, 0], 180, BS, {l: p, r: p, tw: [1.6, 1.6]}); const q = onB(0, YA, B.userData.pz);
  place(eng, A, [1.0, 0, 2.3]); L.act(eng, {face: t > w ? 'smirk' : 'happy', reachL: V([0, 0, 0], q), tilt: -4});
  view(A, [0.15, 1.3, 0.8, 7.2, -14, 20], [0.15, 1.3, 0.8, 6.4, -2, 22], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('bowstring'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.3, 0.3]), whipIn: -1});
// 13. "Look at the arms." They glow.
S(T.lo, T.nb, A, 'field', (t, k) => {
  setB(A, [0, 0, 0], 0, 1.05, {tw: [1.6, 1.6], glowA: t > word('arms') - 0.1 && Math.sin((t - word('arms')) * 16) > -0.4}); sparks(t, V(A, [-1.2, 1.5, 0.4]), word('arms'), 7, 0.7); if (t > word('arms') + 0.25) sparks(t, V(A, [1.2, 1.5, 0.4]), word('arms') + 0.25, 7, 0.7);
  view(A, [0, 1.35, 0, 8.0, 12, 16], [0, 1.35, 0, 6.7, 2, 22], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.4, 0]), whipIn: 1});
// 14. "A normal bow bends."
S(T.nb, T.td, A, 'day', (t, k) => {
  const q = 0.12 + 0.88 * ease(at(t, word('bow') - 0.1, word('bends') + 0.15)); place(archer, A, [-0.35, 0, 0.9]); BOW.position.set(...V(A, [0.62, 1.12, 1.3])); BOW.userData.bend(q); BOW.scale.setScalar(0.95); const nk = BOW.position.x + BOW.userData.nock * 0.95; L.act(archer, {face: q > 0.8 ? 'happy' : 'smirk', reach: V(A, [0.62, 1.12, 1.3]), reachL: [nk, 1.12, 1.3], lean: -3 * q});
  view(A, [0.15, 1.25, 0.9, 6.1, 8, 4], [0.15, 1.25, 0.9, 5.5, -3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('bends'), 0.1, 0.2]]}, focusOn: () => V(A, [0.2, 1.2, 1]), whipIn: -1});
// 15a. "These don't." A soldier pulls on the arm with everything he has.
S(T.td, T.tr, A, 'field', (t, k) => {
  setB(A, [-0.45, 0, 0], 0, 0.88, {tw: [1.6, 1.6]}); const j = Math.sin(t * 19), tip = onB(1.36, YA, 0.1); place(SOL[3], A, [tip[0] + 0.2, 0.06 * Math.abs(j), 0.75]); L.act(SOL[3], {face: t > word("don't") + 0.25 ? 'tired' : 'angry', reachL: [tip[0] - 0.12, tip[1], 0.35], reach: [tip[0] + 0.1, tip[1] - 0.02, 0.35], lean: 7 * j}); rain(t, V(A, [tip[0] + 0.32, 1.95, 0.9]), 0.4, 0.5);
  place(eng, A, [-0.98, 0, 1.0]); L.act(eng, {face: 'smirk', tilt: 4});
  view(A, [0.1, 1.35, 0.3, 7.4, -8, 5], [0.2, 1.35, 0.3, 6.6, 5, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word("don't"), 0.12, 0.2]]}, focusOn: () => V(A, [0.4, 1.3, 0.3]), whipIn: 1});
// 15b. "They're stiff as a table leg." One table leg looks familiar.
S(T.tr, T.wh, F, 'room', (t, k) => {
  const h = word('leg'); TAB.position.set(...V(F, [0, 0, 0.6])); TAB.rotation.y = -0.18; const b = 0.05 * Math.exp(-Math.max(0, t - h) * 7) * Math.sin(Math.max(0, t - h) * 40); TAB.position.y = Math.abs(b);
  place(eng, F, [-0.12, 0, -0.55]); L.act(eng, {face: t > h - 0.1 ? 'happy' : 'smirk', tilt: 4 * Math.sin(t * 5), wave: 110}); if (t > word('stiff')) sparks(t, V(F, [0.92, 0.55, 1.2]), t > h ? h : word('stiff'), 8, 0.7);
  view(F, [0.1, 1.15, 0.4, 6.6, -10, 7], [0.2, 1.05, 0.4, 5.6, 6, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('leg'), 0.12, 0.2]]}, focusOn: () => V(F, [0.3, 0.9, 0.7]), whipIn: -1});
// 16. "So where does the power hide?" Two soldiers search the machine.
S(T.wh, T.hi, A, 'day', (t, k) => {
  setB(A, [0, 0, -0.4], 20, BS, {tw: [1.6, 1.6]}); qs(t, A, word('where'), 2.55); const j = 0.3 * Math.sin(t * 5); place(SOL[0], A, [-1.3 + j * 0.3, 0, 1.1]); L.act(SOL[0], {face: 'shock', lean: 8 + 5 * Math.sin(t * 9), reach: V(A, [-0.75, 1.25, 0.6])}); place(SOL[1], A, [1.3 + j * 0.3, 0, 1.1]); L.act(SOL[1], {face: 'tired', tilt: 10 * Math.sin(t * 6), wave: 20 + 10 * Math.sin(t * 14)});
  view(A, [0, 1.55, 0, 8.4, 22, 6], [0, 1.55, 0, 7.6, -6, 6], ease(k));
}, {zoom: {start: 1.0, punches: [[word('hide'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.4, 0.2]), whipIn: 1});
// 17. "Hint: the engineers needed music lessons." A lyre recital.
S(T.hi, T.he, F, 'room', (t, k) => {
  const pl = Math.sin(t * 11); place(eng, F, [-0.7, 0, 0.7]); LYRE.position.set(...V(F, [-0.22, 0.88, 1.15])); LYRE.rotation.z = -0.12 + 0.04 * pl; LYRE.scale.setScalar(0.95); L.act(eng, {face: 'happy', tilt: 7 * Math.sin(t * 5), reach: V(F, [-0.18 + 0.08 * pl, 1.06, 1.2]), reachL: V(F, [-0.46, 0.9, 1.2])});
  notes(t, V(F, [0.05, 1.55, 1.1]), 0, 4, 0.7, 1); if (t > word('music')) notes(t + 0.3, V(F, [-0.6, 2.0, 1.0]), 2, 4, -0.5, 0.9);
  place(gen, F, [1.15, 0, 0.5]); const c = t > word('music') - 0.1; L.act(gen, {face: c ? 'shock' : 'tired', tilt: c ? 6 * Math.sin(t * 20) : 0, ...(c ? {reach: V(F, [1.4, 1.22, 0.7]), reachL: V(F, [0.9, 1.22, 0.7])} : {})});
  view(F, [0.2, 1.5, 0.5, 6.8, -10, 4], [0.2, 1.5, 0.5, 6.0, 5, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('music'), 0.1, 0.2]]}, focusOn: () => V(F, [0, 1.3, 0.7]), whipIn: -1});
// 18a. "Here's the trick: each arm is stuck through" The arms slide into the bundles.
S(T.he, T.ft, F, 'room', (t, k) => {
  const u = ease(at(t, word('stuck') - 0.35, word('through') + 0.05)); setB(F, [0, 0, 0], 0, 1.05, {tw: [0.3, 0.3], out: 0.75 * (1 - u), stone: false, glowA: t > word('arm') - 0.1 && u < 1}); if (t > word('through')) { sparks(t, V(F, [-0.58, 1.45, 0.4]), word('through'), 5, 0.6); }
  view(F, [0, 1.45, 0, 8.6, 8, 5], [0, 1.45, 0, 7.4, -2, 7], ease(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.08, 0.2]]}, focusOn: () => V(F, [0, 1.45, 0]), whipIn: 1});
// 18b. "a fat bundle of twisted hair." Close on one bundle as it twists.
const twa = (t, i, p, dir, sc = 1) => { const m = TWA[i]; m.position.set(...p); m.scale.set(sc * dir, sc, sc); m.rotation.set(-PI / 2 + 0.55, 0, -dir * t * 4); };
S(T.ft, T.wi, F, 'room', (t, k) => {
  const tw = 0.3 + 3.6 * ease(at(t, word('twisted') - 0.1, word('hair', 5) + 0.25)), f = 1 + 0.18 * popU(t, word('fat')); setB(F, [0, 0, 0], 0, 1.7, {tw: [tw, tw], fat: [f, f], stone: false}); const o = onB(SX, 2.24, 0.1); if (t > word('twisted') - 0.15) twa(t, 0, o, 1, 0.9);
  view(F, [0.85, 2.65, 0, 7.2, -12, 9], [0.95, 2.65, 0, 6.3, 6, 12], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('twisted'), 0.1, 0.2]]}, focusOn: () => V(F, [0.95, 2.4, 0.2]), whipIn: -1});
// 19a. "Winch the string back," The crew cranks.
S(T.wi, T.bo, A, 'field', (t, k) => {
  const p = 0.75 * at(t, T.wi, T.bo); setB(A, [0, 0, -0.4], 180, BS, {l: p, r: p, tw: [3.2, 3.2]}); B.userData.win.rotation.x = -t * 7; place(SOL[0], A, [1.05, 0, 1.75]); const a = t * 7; L.act(SOL[0], {face: 'angry', reachL: V(A, [0.5, 1.07 + 0.22 * Math.sin(a), 1.8]), reach: V(A, [0.62, 1.07 - 0.2 * Math.sin(a), 1.85]), lean: 5 * Math.sin(a)}); place(SOL[2], A, [-1.05, 0, 1.75]); L.act(SOL[2], {face: 'tired', reach: V(A, [-0.5, 1.07 - 0.22 * Math.sin(a), 1.8]), reachL: V(A, [-0.62, 1.07 + 0.2 * Math.sin(a), 1.85]), lean: -5 * Math.sin(a)});
  view(A, [0, 1.35, 0.6, 8.6, -14, 14], [0, 1.35, 0.6, 7.8, 4, 18], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('back'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.3, 0.5]), whipIn: 1});
// 19b. "and both bundles twist even tighter." From above and in front: arms back, hair squeezed.
S(T.bo, T.lt, A, 'field', (t, k) => {
  const p = 0.35 + 0.65 * ease(at(t, T.bo, word('tighter') + 0.1)), h = t > word('tighter') - 0.05; setB(A, [0, 0, 0], 0, 1.2, {l: p, r: p, tw: [3.2 + 2.2 * p, 3.2 + 2.2 * p], tight: h ? [1, 1] : [0, 0]}); const sh = h ? 0.012 * Math.sin(t * 90) : 0; B.position.x = sh;
  twa(t, 0, onB(SX, 2.3, 0), 1, 0.8); twa(t, 1, onB(-SX, 2.3, 0), -1, 0.8);
  view(A, [0, 1.75, 0, 8.4, -8, 12], [0, 1.75, 0, 7.4, 4, 17], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('tighter'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 1.65, 0]), whipIn: -1});
// 20. "Let go, and they snap back." Top view, the arms whip forward.
S(T.lt, T.gb, A, 'field', (t, k) => {
  const r = word('snap') - 0.04, l = t - r, p = l < 0 ? 1 : Math.max(0, 1 - l / 0.09) + 0.1 * Math.abs(Math.sin(l * 45)) * Math.exp(-l * 7); setB(A, [0, 0, -0.6], 0, 1.05, {l: p, r: p, tw: [3 + 2 * p, 3 + 2 * p], tight: l < 0 ? [1, 1] : [0, 0], stone: l < 0.02}); if (l < 0) B.position.x = 0.01 * Math.sin(t * 90); else { SHOT.position.set(...V(A, [0, 1.5 + 1.2 * l, -0.3 + 9 * l])); SHOT.scale.setScalar(0.8); if (l > 0.55) SHOT.position.y = HIDE; dustAt(t, V(A, [0, 0.6, 0.3]), 7, 0.7, 1.1); }
  view(A, [0, 1.3, -0.5, 8.4, 24, 38], [0, 1.3, -0.4, 7.8, 10, 34], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('snap'), 0.16, 0.2]]}, focusOn: () => V(A, [0, 1.3, -0.4]), whipIn: 1});
// 21. "Goodbye, wall."
S(T.gb, T.bu, G, 'field', (t, k) => {
  const h = T.gb + 0.13, u = at(t, T.gb - 0.1, h); setB(G, [0, 0, 1], 180, 1, {stone: false}); if (u < 1) { SHOT.position.set(...V(G, [0, 1.5 + 0.8 * Math.sin(u * PI * 0.5), 0.6 - 9 * u])); SHOT.scale.setScalar(1.6); } wall((t - h) * 1.0); if (t > h) dustAt(t, V(G, [0, 1.0, -8]), 10, 2.6, 2.4);
  for (const [m, x] of [[SOL[1], -1.7], [SOL[3], 1.7]]) { place(m, G, [x, 0, 2.3]); L.act(m, {face: t > h ? 'happy' : 'shock', wave: 110}); }
  view(G, [0, 1.8, 0, 11.4, -5, 11], [0, 1.8, 0, 10.6, 3, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[T.gb + 0.13, 0.12, 0.2]]}, focusOn: () => V(G, [0, 2.0, -4]), fade: 0});
// 22a. "But if one side pulls harder," One bundle is tighter than the other.
S(T.bu, T.sf, A, 'day', (t, k) => {
  const u = ease(at(t, word('one', 2) - 0.1, word('harder'))); setB(A, [0, 0, -0.2], 0, 1.05, {l: 0.3 - 0.25 * u, r: 0.3 + 0.7 * u, tw: [2.6 - 1.8 * u, 2.6 + 3 * u], fat: [1 + 0.25 * u, 1], tight: [0, u > 0.35 ? 1 : 0]}); twa(t, 0, onB(SX, 2.35, 0), 1, 0.85);
  place(eng, A, [-1.35, 0, 1.0]); L.act(eng, {face: u > 0.5 ? 'shock' : 'smirk'}); B.position.x += u > 0.4 ? 0.01 * Math.sin(t * 80) : 0;
  view(A, [0, 1.55, 0, 8.6, 9, 9], [0.05, 1.55, 0, 7.8, -4, 12], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('harder'), 0.1, 0.2]]}, focusOn: () => V(A, [0.2, 1.5, 0]), whipIn: -1});
// 22b. "the shot flies crooked." It curls round and lands on their own supper table.
S(T.sf, T.pl, A, 'field', (t, k) => {
  const h = word('crooked') + 0.08, u = at(t, T.sf - 0.15, h), a = -0.6 + u * 5.2, r = 1.9 * (1 - u) + 0.05; TAB.position.set(...V(A, [0, 0, 0.9])); const l = t - h;
  if (l < 0) { SHOT.position.set(...V(A, [Math.cos(a) * r, 1.5 + 1.9 * (1 - u) * (0.7 + 0.5 * Math.sin(a)), 1.0 + 0.3 * r * Math.sin(a)])); TRAIL.slice(0, 9).forEach((b, i) => { const uu = u - 0.035 * (i + 1); if (uu < 0) return; const aa = -0.6 + uu * 5.2, rr = 1.9 * (1 - uu) + 0.05; b.position.set(...V(A, [Math.cos(aa) * rr, 1.5 + 1.9 * (1 - uu) * (0.7 + 0.5 * Math.sin(aa)), 1.0 + 0.3 * rr * Math.sin(aa)])); b.scale.setScalar(0.6 - i * 0.05); }); } else { TAB.scale.y = 1 - 0.72 * at(l, 0, 0.1); TAB.rotation.z = 0.12 * at(l, 0, 0.1); SHOT.position.set(...V(A, [0, 0.62, 1.0])); dustAt(t, V(A, [0, 0.3, 1.5]), 9, 0.8, 1.2); sparks(t, V(A, [0, 1.0, 1.6]), h, 9, 1.4); }
  SHOT.scale.setScalar(1.2); place(gen, A, [-1.4, l > 0 ? 0.3 * Math.max(0, Math.sin(l * 10)) * Math.exp(-l * 4) : 0, 0.9]); L.act(gen, {face: l > 0 ? 'angry' : 'shock', tilt: 6 * Math.sin(t * 14)}); place(eng, A, [1.4, 0, 0.9]); L.act(eng, {face: l > 0 ? 'tired' : 'shock', wave: l > 0 ? 20 : 100});
  view(A, [0, 1.5, 0.8, 8.2, -9, 5], [0, 1.4, 0.8, 7.2, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('crooked') + 0.08, 0.14, 0.2]]}, focusOn: () => V(A, [0, 1.3, 0.9]), whipIn: 1});
// 23. "So they plucked each bundle like a guitar string," Pling. Plong.
const ST = 'field';
S(T.pl, T.tu, A, ST, (t, k) => {
  const a = word('plucked'), b = word('guitar'), w1 = pluck(t, a, 0.09), w2 = pluck(t, b, 0.09); setB(A, [0.25, 0, -0.1], 0, 1.05, {tw: [2.4, 2.4], wob: [w1, w2], ph: t * 75}); const second = t > word('bundle', 2) + 0.12, x = second ? 0.78 : -0.42; const px = x + 0.1 * Math.sin(t * 9);
  place(eng, A, second ? [1.35, 0, 0.95] : [-1.2, 0, 0.95]); L.act(eng, {face: 'smirk', tilt: second ? -9 : 9, ...(second ? {reachL: V(A, [px + 0.12, 1.45, 0.4])} : {reach: V(A, [px - 0.12, 1.45, 0.4])})});
  if (t > a) notes(t, V(A, [-0.35, 1.7, 0.7]), 1, 4, -0.5, 1.1); if (t > b) notes(t, V(A, [0.85, 1.7, 0.7]), 2, 4, 0.4, 0.8);
  view(A, [0.15, 1.6, 0, 7.8, -9, 5], [0.2, 1.6, 0, 6.9, 5, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('plucked'), 0.1, 0.2], [word('guitar'), 0.08, 0.2]]}, focusOn: () => V(A, [0.1, 1.5, 0.3]), whipIn: -1});
// 24. "and tuned both to the same note." Both sing yellow.
S(T.tu, T.ro, A, 'dawn', (t, k) => {
  const n = word('same') - 0.05, s = t > n; setB(A, [0, 0, -0.2], 0, 1.08, {tw: [2.6, 2.6], wob: [pluck(t, n, 0.09) + pluck(t, T.tu + 0.1, 0.05), pluck(t, n, 0.09) + pluck(t, T.tu + 0.3, 0.05)], ph: t * 75});
  notes(t, V(A, [-0.6, 1.9, 0.6]), s ? 0 : 1, 4, -0.35, s ? 1.3 : 0.9); if (!s) notes(t, V(A, [0.6, 1.9, 0.6]), 2, 4, 0.35, 0.9); else notes(t, V(A, [0.6, 1.9, 0.6]), 3, 4, 0.35, 1.3);
  place(eng, A, [-1.35, 0, 1.0]); L.act(eng, {face: s ? 'happy' : 'smirk', tilt: 8 * Math.sin(t * 6), wave: s ? 110 + 15 * Math.sin(t * 10) : 60}); place(gen, A, [1.35, 0, 1.0]); L.act(gen, {face: s ? 'happy' : 'tired', tilt: s ? -8 * Math.sin(t * 6) : 0});
  view(A, [0, 1.75, 0, 8.6, 8, 5], [0, 1.75, 0, 7.8, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('same'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 1.5, 0.2]), whipIn: 1});
// 25a. "Roman engineers." The proud crew.
S(T.ro, T.ma, A, 'field', (t, k) => {
  setB(A, [0, 0, -1.2], -20, BS, {tw: [2.4, 2.4]}); place(eng, A, [0, 0, 1.2]); L.act(eng, {face: 'smirk', tilt: 3 * Math.sin(t * 4)}); [0, 3].forEach((j, i) => { place(SOL[j], A, [i ? 1.05 : -1.05, 0, 0.7]); L.act(SOL[j], {face: 'smirk'}); });
  view(A, [0, 1.45, 0.8, 7.0, -10, 3], [0, 1.45, 0.8, 6.2, 0, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.3, 1]), whipIn: -1});
// 25b. "Masters of bad hair days." Boom: static hair.
S(T.ma, T.en, A, 'field', (t, k) => {
  const h = word('bad') - 0.03, u = popU(t, h, 0.18); setB(A, [0, 0, -1.2], -20, BS, {tw: [2.4, 2.4]}); place(eng, A, [0, 0, 1.2]); L.act(eng, {face: t > h ? 'shock' : 'smirk'}); if (t > h) { WILD.position.set(...V(A, [0, 1.13 + 0.27 * u, 1.24])); WILD.scale.set(u, u * (1 + 0.05 * Math.sin(t * 30)), 1); WILD.quaternion.copy(camera.quaternion); sparks(t, V(A, [0, 1.6, 1.5]), h, 9, 1.2); if (t > word('days')) sparks(t, V(A, [0, 1.6, 1.5]), word('days'), 8, 1.0); }
  [0, 3].forEach((j, i) => { place(SOL[j], A, [i ? 1.05 : -1.05, 0, 0.7]); L.act(SOL[j], {face: t > h + 0.1 ? 'happy' : 'smirk', tilt: t > h + 0.1 ? 7 * Math.sin(t * 18 + i) : 0}); });
  view(A, [0, 1.5, 0.8, 6.2, 0, 3], [0, 1.55, 0.8, 5.6, 5, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('bad'), 0.14, 0.2]]}, focusOn: () => V(A, [0, 1.5, 1.1]), fade: 0});
// 26. "So before your next haircut, remember..." The barber smiles. The crate says FOR WAR. (loop)
S(T.en, SEC, M, 'room', (t, k) => {
  place(you, M, [-0.45, 0, 0.9]); L.act(you, {face: t > word('haircut') ? 'shock' : 'tired', tilt: t > word('haircut') ? 5 * Math.sin(t * 22) : 2}); place(gen, M, [0.8, 0, 0.7]); snip(Math.abs(Math.sin(t * 10)) * 0.5); SCIS.position.set(...V(M, [0.22, 1.2, 1.15])); SCIS.rotation.z = 1.15; SCIS.scale.setScalar(0.9); L.act(gen, {face: t > word('haircut') ? 'happy' : 'smirk', reachL: V(M, [0.28, 1.11, 1.1])});
  CRT.position.set(...V(M, [1.3, 0, -0.9]));
  view(M, [0.3, 1.4, 0.7, 7.2, 8, 4], [0.35, 1.35, 0.7, 6.3, -5, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('haircut'), 0.12, 0.2]]}, focusOn: () => V(M, [0.2, 1.3, 0.8]), whipIn: 1, fade: 0});
