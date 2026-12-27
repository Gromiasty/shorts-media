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
const T = {on: wsb('On'), af: wsb('After'), th: wsb('The'), vo: wsb('the', 3), an: wsb('And'), tm: wsb('Total'), so: wsb('Sorry'), bu: wsb('But'), lv: wsb('leaving'), ty: wsb("They'd"), sh: wsb('So'), im: wsb('in', 2), st: wsb('It', 2), ab: wsb('a', 3), wi: wsb('With', 2), he: wsb("Here's"), ys: wsb('you', 2), ei: wsb('Eighty'), sv: wsb('Seventy-six'), yn: wsb('Your', 2), yh: wsb('Your', 4), ay: wsb('And', 2), tv: wsb("That's", 2), se: wsb('Senators'), po: wsb('Poor'), ho: wsb('Hope'), sw: wsb("Show's"), ev: wsb('Everyone'), ou: wsb('Out'), rm: wsb('Roman'), ma: wsb('Masters'), ym: wsb('Your', 7), ne: wsb('So', 2), re: wsb('remember')};
const HG = 1.25;
const sky = (t, u, o, y = 9.6, z = -4) => { const n = Math.floor(u) % 2, q = u % 1, m = n ? MOONF : SUNF; m.position.set(...V(o, [-3.6 + 7.2 * q, y + 1.0 * Math.sin(q * PI), z])); m.scale.setScalar(1.3); m.quaternion.copy(camera.quaternion); return n; };
// a fountain of Romans out of the mouth; they land on their feet and bounce away. u = seconds since it began
const fountain = (t, t0, n, sp = 1) => { for (let i = 0; i < n; i++) { const l = t - t0 - i * 0.021 / sp; if (l < 0) continue; const a = (hsh(i, 1) - 0.5) * 2.3, v = 2.6 + 3.4 * hsh(i, 2), vy = 3.0 + 4.6 * hsh(i, 3), g = 13, T1 = (vy + Math.sqrt(vy * vy + 2 * g * 2.6)) / g, f = Math.min(l, T1), r = v * f + Math.max(0, l - T1) * 0.9; const y = l < T1 ? 2.6 + vy * l - g * l * l / 2 : 0.18 * Math.abs(Math.sin((l - T1) * 11)); peg(i, A, [Math.sin(a) * r, Math.max(0, y), CR + 0.35 + Math.cos(a) * r], {s: 0.35 + 0.45 * Math.min(1, l * 5), ry: a + (l < T1 ? l * 5 : 0), rx: l < T1 ? (i % 2 ? 1 : -1) * 6.283 * l / T1 : 0}); } };
// people strolling out of every arch, all around the building
const allOut = (t, t0, n = 260, sp = 2.2) => { for (let i = 0; i < n; i++) { const a = -1.6 + 3.2 * ((i * 0.6180) % 1), l = (t - t0) * sp * (0.7 + 0.6 * hsh(i, 4)) - hsh(i, 5) * 3.2; if (l < 0) continue; const r = CR + 0.1 + l; peg(i, A, [Math.sin(a) * r, 0.08 * Math.abs(Math.sin(t * 14 + i)), Math.cos(a) * r], {s: 0.62, ry: a}); } };
const rim = (t, n = 30, hop = 0.12) => { for (let i = 0; i < n; i++) { const a = -1.2 + 2.4 * i / (n - 1); peg(i + 500, A, [Math.sin(a) * (CR + 0.02), 6.98 + hop * Math.abs(Math.sin(t * 11 + i * 2)), Math.cos(a) * (CR + 0.02)], {s: 0.62, ry: a}); } };
// 1. HOOK (expectation): the Colosseum turns green and throws up fifty thousand people.
S(0, HG, A, 'field', (t, k) => {
  const j = 0.05 * Math.sin(t * 60); face('wide', 'o', 0.35 + 0.1 * Math.sin(t * 40), 0.85, 1.12 + 0.08 * Math.sin(t * 45)); COL.position.x = j; COL.scale.set(1 + 0.02 * Math.sin(t * 30), 1 - 0.03 * Math.sin(t * 30), 1); fountain(t, -0.75, 170);
  view(A, [0, 3.9, 3, 14.2, 7, 6], [0, 3.6, 3, 13.0, -5, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 3.2, CR + 0.6]), fade: 0});
// 2. HOOK (reality): one polite senator walks out with a cushion.
S(HG, T.on, B, 'field', (t, k) => {
  const u = ease(at(t, HG - 0.1, HG + 1.0)); place(sen, B, [0.05, 0.04 * Math.abs(Math.sin(t * 9)) * (1 - u), 0.75 + 0.7 * u]); L.act(sen, {face: u > 0.98 ? 'smirk' : 'happy', walk: u < 0.98 ? t * 9 : undefined, wave: u > 0.98 ? 75 + 10 * Math.sin(t * 8) : undefined, tilt: 4 * Math.sin(t * 4)}); CUSH.position.set(...V(B, [-0.33, 0.78, 1.5 - 0.75 * (1 - u)])); CUSH.rotation.z = 0.2; FLYD.position.set(...V(B, [1.55 + 0.8 * Math.sin(t * 2), 2.3 + 0.25 * Math.sin(t * 5), 1.2]));
  view(B, [0, 1.45, 0.4, 7.6, 10, 5], [0, 1.2, 0.6, 6.6, -2, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(B, [0, 1.3, 1.3]), whipIn: 1, fade: 0});
// 3. "On purpose." / "After every show."
S(T.on, T.af, A, 'field', (t, k) => {
  face('smug', 'smile', 0, 0); rim(t); allOut(t, T.on - 1.2, 90, 1.6);
  view(A, [0, 4.4, 3, 14.6, -9, 4], [0, 4.4, 3, 13.2, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('purpose'), 0.09, 0.2]]}, focusOn: () => V(A, [0, 4.2, CR]), whipIn: -1});
S(T.af, T.th, A, 'field', (t, k) => {
  const u = (t - T.af) / 0.42, n = sky(t, u, A), q = u % 1, b = Math.sin(q * PI); env(n ? 'night' : 'field', A); face(q < 0.45 ? 'down' : 'wide', q < 0.35 ? 'shut' : 'o', 1 - q, 0.5, 0.75 + 0.35 * b); COL.scale.set(1 + 0.04 * (1 - q), 1 - 0.03 * (1 - q), 1); fountain(t, T.af + Math.floor(u) * 0.42 + 0.08, 60, 2.2);
  view(A, [0, 5.2, 3, 16.0, 3, 4], [0, 5.2, 3, 15.0, -4, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 4.4, CR]), fade: 0});
// 4. "The Romans even named the part that does it:" / "the vomitorium."
S(T.th, T.vo, B, 'field', (t, k) => {
  place(eng, B, [-0.75, 0, 1.0]); L.act(eng, {face: 'happy', reach: V(B, [0.05, 1.75, 1.0]), tilt: 5 * Math.sin(t * 6)}); place(hero, B, [0.9, 0, 0.95]); L.act(hero, {face: t > word('named') ? 'shock' : 'smirk', tilt: 4 * Math.sin(t * 5)}); for (let i = 0; i < 9; i++) { const q = (t * 0.35 + i / 9) % 1; peg(i, B, [(i % 3 - 1) * 0.45, 3.1 * (1 - q) * 0.95, -4.9 + 3.6 * q], {s: 0.95}); }
  QS.slice(0, 2).forEach((q, i) => { q.position.set(...V(B, [-0.25 + i * 0.6, 2.85 + 0.08 * Math.sin(t * 7 + i), 0.9])); q.scale.setScalar(1.2 * popU(t, T.th + 0.25 + i * 0.2)); q.quaternion.copy(camera.quaternion); });
  view(B, [0, 1.65, 0.2, 8.0, -10, 5], [0, 1.6, 0.2, 7.0, 3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(B, [0, 1.6, 1.0]), whipIn: 1});
S(T.vo, T.an, B, 'field', (t, k) => {
  const h = word('vomitorium') + 0.05, l = t - h, u = at(t, T.vo, h); BIGSIGN.position.set(...V(B, [0, l > 0 ? 2.95 + 0.25 * Math.abs(Math.sin(l * 9)) * Math.exp(-l * 4) : 6.5 - 3.55 * u * u, 0.75])); BIGSIGN.rotation.z = l > 0 ? 0.07 * Math.sin(l * 13) * Math.exp(-l * 3) : 0; if (l > 0) sparks(t, V(B, [0, 2.95, 1.0]), h, 10, 2.2);
  place(eng, B, [-0.8, 0, 1.0]); L.act(eng, {face: 'smirk', wave: 115 + 12 * Math.sin(t * 10)}); place(hero, B, [0.85, 0, 0.95]); L.act(hero, {face: 'shock', tilt: 7 * Math.sin(t * 14) * Math.exp(-Math.max(0, l) * 3)});
  view(B, [0, 1.7, 0.4, 7.4, 8, 3], [0, 1.65, 0.4, 6.6, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('vomitorium'), 0.08, 0.2]]}, focusOn: () => V(B, [0, 2.4, 0.9]), fade: 0});
// 5. "And no, that's not a room for throwing up." / "Total myth." / "Sorry, senator. Wrong bucket."
S(T.an, T.tm, D, 'room', (t, k) => {
  const h = word('throwing'), s = t > word('no'); place(sen, D, [-0.55, 0, 0.35]); L.act(sen, {face: t > h ? 'shock' : 'tired', tilt: 9 * Math.sin(t * (t > h ? 22 : 5)), reachL: V(D, [-0.75, 0.95, 0.6])}); BUCKET.position.set(...V(D, [-0.62, 0.42 + 0.02 * Math.sin(t * 20), 0.68])); wisps(t, V(D, [-0.5, 1.7, 0.4]), 7, 0.9, '#a8d060', 0.4, 0.35);
  place(wife, D, [1.0, 0, 0.25]); L.act(wife, {face: 'angry', tilt: s ? 10 * Math.sin(t * 13) : 0, wave: 100 + 24 * Math.sin(t * 13)});
  view(D, [0.1, 1.9, 0, 8.2, -10, 5], [0.1, 1.75, 0, 7.0, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('no'), 0.06, 0.2], [h0('throwing'), 0.07, 0.2]]}, focusOn: () => V(D, [0, 1.4, 0.3]), whipIn: -1});
S(T.tm, T.so, D, 'room', (t, k) => {
  const h = word('myth'); place(sen, D, [-0.7, 0, 0.35]); L.act(sen, {face: 'shock', tilt: -6}); BUCKET.position.set(...V(D, [-0.78, 0.42, 0.68])); place(eng, D, [0.65, 0, 0.35]); L.act(eng, {face: 'smirk', wave: 95 + 24 * Math.sin(t * 15), tilt: 9 * Math.sin(t * 15)}); sparks(t, V(D, [0, 3.75, -2.4]), h, 9, 2.0);
  view(D, [0, 1.9, -0.6, 8.6, 6, 3], [0, 1.85, -0.6, 7.8, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('myth'), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.6, 0.2]), fade: 0});
S(T.so, T.bu, D, 'room', (t, k) => {
  const h = word('Wrong'), l = t - h; place(sen, D, [0, 0, 0.3]); L.act(sen, {face: l > 0 ? 'tired' : 'shock', tilt: l > 0 ? 8 : 5 * Math.sin(t * 9), reach: V(D, [0.3, 0.85, 0.6]), reachL: V(D, [-0.3, 0.85, 0.6])}); BUCKET.position.set(...V(D, [0, 0.48 + 0.02 * Math.sin(t * 8), 0.72])); if (l > 0) QS[0].position.set(...V(D, [0.75, 2.0 + 0.06 * Math.sin(t * 7), 0.3])), QS[0].scale.setScalar(1.3 * popU(t, h)), QS[0].quaternion.copy(camera.quaternion);
  view(D, [0, 1.55, 0.2, 6.6, -7, 5], [0, 1.5, 0.2, 5.8, 2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('Wrong'), 0.08, 0.2]]}, focusOn: () => V(D, [0, 1.3, 0.4]), whipIn: 1});
// 6. "But picture fifty thousand people / leaving through one single door."
const jam = (t, n, tight = 1) => { for (let i = 0; i < n; i++) { const r = 0.55 + Math.sqrt(i) * 0.36 * tight, a = (i * 2.39996) % PI - PI / 2; const x = Math.sin(a) * r * 1.0, z = 0.35 + Math.cos(a) * r; peg(i, F, [x + 0.03 * Math.sin(t * 17 + i), 0.13 * Math.abs(Math.sin(t * 9 + i * 1.9)), z], {s: 0.95, ry: 0.9 * Math.sin(t * 2 + i * 1.3), rz: 0.08 * Math.sin(t * 11 + i)}); } };
S(T.bu, T.lv, F, 'field', (t, k) => {
  jam(t, 420); view(F, [0, 1.9, 1.6, 9.0, 14, 16], [0, 2.4, 3.0, 17.5, 0, 26], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('fifty', 2), 0.05, 0.2]]}, focusOn: () => V(F, [0, 1.0, 2.5]), whipIn: -1});
S(T.lv, T.ty, F, 'field', (t, k) => {
  const h = word('single'); jam(t, 230, 0.92); for (let i = 0; i < 3; i++) peg(600 + i, F, [(i - 1) * 0.34, i === 1 ? 0.9 : 0.02, 0.2], {s: 0.95, rz: (i - 1) * -0.35 + 0.06 * Math.sin(t * 30 + i), ry: 0});
  view(F, [0, 2.0, 0.6, 9.6, -8, 13], [0, 2.0, 0.6, 7.6, 2, 11], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('single'), 0.09, 0.2]]}, focusOn: () => V(F, [0, 1.6, 0.4]), fade: 0});
// 7. "They'd still be in there today."
S(T.ty, T.sh, F, 'dawn', (t, k) => {
  [[old1, -0.95, 'tired'], [old2, 0, 'angry'], [old3, 0.95, 'shock']].forEach(([m, x, f], i) => { place(m, F, [x, 0, 1.0]); L.act(m, {face: t > word('today') && i === 1 ? 'tired' : f, tilt: 6 * Math.sin(t * 2.4 + i * 2)}); }); WEB[0].position.set(...V(F, [-0.2, 2.35, 0.5])); WEB[1].position.set(...V(F, [0.95, 1.9, 0.5])); hideAt(WEB[1]); for (let i = 0; i < 26; i++) peg(i, F, [-3.2 + (i % 9) * 0.8 + 0.2 * hsh(i), 0, 0.35 + (i > 8 ? -0.05 : 0) + 0.02 * (i % 3)], {s: 0.85, c: SKIN[0], rz: 0.1 * Math.sin(t * 2 + i)});
  view(F, [0, 1.6, 0.6, 7.6, -8, 4], [0, 1.5, 0.6, 6.6, 3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('today'), 0.07, 0.2]]}, focusOn: () => V(F, [0, 1.3, 1.0]), whipIn: 1});
// 8. "So how do you empty a stadium / in minutes?"
S(T.sh, T.im, A, 'field', (t, k) => {
  face(Math.sin(t * 6) > 0 ? 'down' : 'wide', 'shut', 0.75 + 0.25 * Math.sin(t * 9), 0.45 + 0.4 * k); COL.scale.set(1 + 0.025 * Math.sin(t * 9), 1 - 0.02 * Math.sin(t * 9), 1); rim(t, 34, 0.25); QS.forEach((q, i) => { if (i > 2) return; q.position.set(...V(A, [-2.6 + i * 2.6, 9.0 + 0.2 * Math.sin(t * 6 + i) + (i === 1 ? 0.5 : 0), 1])); q.scale.setScalar(3.4 * popU(t, T.sh + 0.12 + i * 0.16)); q.quaternion.copy(camera.quaternion); });
  view(A, [0, 5.0, 2, 17.0, 10, 5], [0, 5.0, 2, 15.6, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('empty'), 0.06, 0.2]]}, focusOn: () => V(A, [0, 4.4, CR]), whipIn: -1});
S(T.im, T.st, B, 'field', (t, k) => {
  GLASS.position.set(...V(B, [0.75, 0.0, 1.1])); GLASS.rotation.z = 0.05 * Math.sin(t * 16); place(eng, B, [-0.65, 0, 1.0]); L.act(eng, {face: 'smirk', reach: V(B, [0.2, 1.25, 1.2]), tilt: 4 * Math.sin(t * 5)}); sparks(t, V(B, [0.75, 1.2, 1.4]), word('minutes'), 9, 1.1);
  view(B, [0, 1.7, 0.4, 7.0, -8, 4], [0, 1.6, 0.4, 6.0, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('minutes'), 0.09, 0.2]]}, focusOn: () => V(B, [0, 1.4, 1.0]), fade: 0});
// 9. "It starts with your ticket:" / "a broken piece of pot." / "With a number on it."
S(T.st, T.ab, B, 'field', (t, k) => {
  const h = word('ticket'), u = popU(t, h - 0.1); SHARD.scale.setScalar(0.3 * u); SNUM.visible = false; const p = V(B, [0.22, 1.52, 1.35]); if (t > h - 0.1) SHARD.position.set(...p); place(hero, B, [-0.35, 0, 1.0]); L.act(hero, {face: t > h ? 'happy' : 'smirk', reach: V(B, [0.18, 1.35, 1.2]), tilt: 5 * Math.sin(t * 7)}); place(sen, B, [1.05, 0, 0.7]); L.act(sen, {face: 'smirk', tilt: 4 * Math.sin(t * 4)}); sparks(t, V(B, [0.22, 1.55, 1.5]), h, 8, 0.8);
  view(B, [0.1, 1.6, 0.6, 6.8, 9, 5], [0.1, 1.55, 0.6, 5.8, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('ticket'), 0.09, 0.2]]}, focusOn: () => V(B, [0, 1.3, 1.1]), whipIn: 1});
S(T.ab, T.wi, B, 'field', (t, k) => {
  const h = word('broken') + 0.08, l = t - h; SNUM.visible = false; if (l < 0) BPOT.position.set(...V(B, [0, 1.15, 1.6])); else { const u = popU(t, h, 0.2); SHARD.position.set(...V(B, [0, 1.95 + 0.04 * Math.sin(t * 5), 1.6])); SHARD.scale.setScalar(1.05 * u); SHARD.rotation.set(0, 0.35 * Math.sin(t * 3), 0.1 * Math.sin(t * 2.3)); BITS.forEach((b, i) => { const a = i * 0.79, y = 1.7 + 3.4 * Math.sin(a) * l + 1.6 * l - 7 * l * l; b.position.set(...V(B, [Math.cos(a) * 3.2 * l, Math.max(0.05, y), 1.6 + 0.8 * l * Math.sin(i * 2.1)])); b.rotation.set(l * 7, l * 5 + i, l * 9); }); }
  place(eng, B, [1.12, 0, 0.75]); L.act(eng, {face: l > 0 ? 'happy' : 'smirk'}); place(hero, B, [-1.15, 0, 0.75]); L.act(hero, {face: l > 0 ? 'shock' : 'happy', tilt: 5 * Math.sin(t * 5)});
  view(B, [0, 1.85, 1, 6.6, -6, 4], [0, 1.85, 1, 5.8, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('broken'), 0.1, 0.2]]}, focusOn: () => V(B, [0, 1.9, 1.6]), fade: 0});
S(T.wi, T.he, B, 'field', (t, k) => {
  const h = word('number'), u = at(t, T.wi, h); SHARD.position.set(...V(B, [0, 1.95 + 0.04 * Math.sin(t * 5), 1.8])); SHARD.scale.setScalar(1.12); SHARD.rotation.set(0, 6.283 * (1 - ease(u)), 0.06 * Math.sin(t * 3)); SNUM.visible = u > 0.75; sparks(t, V(B, [0, 1.95, 2.1]), h, 10, 1.8); place(eng, B, [1.12, 0, 0.75]); L.act(eng, {face: 'smirk', tilt: 4}); place(hero, B, [-1.15, 0, 0.75]); L.act(hero, {face: 'happy', tilt: 6 * Math.sin(t * 9)});
  view(B, [0, 1.85, 1, 6.2, 5, 4], [0, 1.85, 1, 5.4, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('number'), 0.1, 0.2]]}, focusOn: () => V(B, [0, 1.9, 1.8]), whipIn: -1});
// 10. "Here's the trick:" / "you split the crowd before it's a crowd."
S(T.he, T.ys, B, 'field', (t, k) => {
  const h = word('trick'); place(eng, B, [0, 0, 1.2]); L.act(eng, {face: 'happy', reach: V(B, [0.42, 1.85, 1.3]), tilt: 3 * Math.sin(t * 6)}); BULB.position.set(...V(B, [0.02, 2.3 + 0.03 * Math.sin(t * 9), 1.2])); BULB.scale.setScalar(1.3 * popU(t, h - 0.1)); BULB.quaternion.copy(camera.quaternion); place(hero, B, [-1.2, 0, 0.8]); L.act(hero, {face: t > h ? 'shock' : 'tired', tilt: -6}); place(sen, B, [1.2, 0, 0.8]); L.act(sen, {face: 'smirk'});
  view(B, [0, 1.65, 0.8, 7.0, 8, 4], [0, 1.6, 0.8, 6.0, -2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('trick'), 0.08, 0.2]]}, focusOn: () => V(B, [0, 1.5, 1.1]), whipIn: 1});
S(T.ys, T.ei, A, 'field', (t, k) => {
  const u = ease(at(t, word('split') - 0.1, word('before') + 0.6)); face('down', 'smile'); const N = 336; for (let i = 0; i < N; i++) { const l = i % 8, m = Math.floor(i / 8), r0 = Math.sqrt(i + 1) * 0.17, a0 = i * 2.39996, x0 = Math.sin(a0) * r0, z0 = 11 + Math.cos(a0) * r0 * 0.8, a = -0.95 + l * 1.9 / 7, r = CR + 0.35 + m * 0.21 + 0.5 * (1 - ((t * 1.6) % 1) * 0.42), x1 = Math.sin(a) * r, z1 = Math.cos(a) * r; peg(i, A, [x0 + (x1 - x0) * u, 0.1 * Math.abs(Math.sin(t * 13 + i)), z0 + (z1 - z0) * u], {s: 0.62, ry: PI * (0.75 + 0.5 * hsh(i)) * u + (1 - u) * 6 * hsh(i), c: [CLS.sen, CLS.mid, CLS.low, CLS.red][l % 4]}); }
  view(A, [0, 2.0, 6.5, 17, 9, 30], [0, 2.0, 5.4, 19, -4, 38], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('split'), 0.07, 0.2]]}, focusOn: () => V(A, [0, 1, 7.5]), fade: 0});
// 11. "Eighty arches." / "Seventy-six of them numbered."
S(T.ei, T.sv, A, 'field', (t, k) => {
  face('smug', 'smile'); COL.rotation.y = 0; rim(t, 30); GLOWS.forEach((g, i) => { const a = -1.25 + 2.5 * i / (GLOWS.length - 1), on = t > T.ei + 0.15 + i * 0.045; g.position.set(...V(A, [Math.sin(a) * (CR + 0.12), on ? 0.95 : HIDE, Math.cos(a) * (CR + 0.12)])); g.rotation.set(0, a, 0); g.scale.setScalar(popU(t, T.ei + 0.15 + i * 0.045)); });
  view(A, [0, 2.7, 3, 16.6, -16, 6], [0, 2.6, 3, 15.6, 10, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('arches'), 0.07, 0.2]]}, focusOn: () => V(A, [0, 3, CR]), whipIn: -1});
S(T.sv, T.yn, B, 'field', (t, k) => {
  NUM.forEach((n, i) => { const t0 = word('Seventy-six') + 0.1 + i * 0.28; n.scale.setScalar(popU(t, t0)); if (t > t0 && t < t0 + 0.27) sparks(t, V(B, [(i - 1) * BW, 3.62, 0.4]), t0, 9, 1.1); }); place(poor, B, [0.2, 0, 1.2]); L.act(poor, {face: 'happy', tilt: -8 + 14 * k, wave: t > word('numbered') ? 105 : undefined}); for (let i = 0; i < 12; i++) { const q = (t * 0.4 + i / 12) % 1, c = i % 3 - 1; peg(i, B, [c * BW + 0.3 * Math.sin(i), 0.06 * Math.abs(Math.sin(t * 12 + i)), 1.0 - 2.4 * q], {s: 1.1, ry: PI * 0.85}); }
  view(B, [-0.7, 2.05, 0, 9.4, -8, 3], [0.6, 2.05, 0, 9.0, 5, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('numbered'), 0.06, 0.2]]}, focusOn: () => V(B, [0, 2.8, 0.2]), fade: 0});
// 12. "Your number is your arch."
S(T.yn, T.yh, B, 'field', (t, k) => {
  const h = word('arch'), u = ease(at(t, word('number', 2), h)); place(hero, B, [-0.1, 0, 1.1]); L.act(hero, {face: t > h ? 'shock' : 'happy', reach: u < 0.05 ? V(B, [0.45, 1.5, 1.3]) : undefined, wave: u >= 0.05 ? 110 + 14 * Math.sin(t * 10) : undefined}); SHARD.position.set(...V(B, [0.5 - 0.5 * u, 1.75 + 0.95 * u, 1.45 - 0.75 * u])); SHARD.scale.setScalar(0.42 + 0.22 * u); if (t > h) { NUM[1].scale.setScalar(1.15 + 0.06 * Math.sin(t * 12)); sparks(t, V(B, [0, 3.6, 0.6]), h, 10, 1.8); }
  view(B, [0, 1.75, 0.4, 8.0, 9, 3], [0, 1.75, 0.4, 7.3, -2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('arch'), 0.09, 0.2]]}, focusOn: () => V(B, [0, 2.6, 0.6]), whipIn: 1});
// 13. "Your arch leads to your stairs." / "And your stairs end in one small tunnel."
S(T.yh, T.ay, C, 'field', (t, k) => {
  flow(t, 0.17); seatC(t, 0.55); view(C, [2.6, 1.7, -0.4, 10.5, 7, 5], [1.5, 2.6, -0.4, 11.5, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('stairs'), 0.07, 0.2]]}, focusOn: () => V(C, [1.4, 1.6, -0.5]), whipIn: -1});
S(T.ay, T.tv, C, 'field', (t, k) => {
  flow(t, 0.17); seatC(t, 0.7); view(C, [1.2, 2.9, -0.4, 11.0, -3, 5], [-0.7, 2.95, -0.4, 8.6, 3, 6], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('tunnel'), 0.08, 0.2]]}, focusOn: () => V(C, [0, 2.4, -0.5]), fade: 0});
// 14. "That's the vomitorium."
S(T.tv, T.se, E, 'field', (t, k) => {
  const h = word('vomitorium', 2); seats(t, E, (q, x, i) => hsh(q) < 0.62 ? {dy: 0.05 * Math.abs(Math.sin(t * 8 + q)), ry: 0.5 * Math.sin(q)} : null); spill(t, E, 18, 1, 0.7); if (t > h) sparks(t, V(E, [0, 3.6, -3.4]), h, 10, 2.4);
  view(E, [0, 3.7, -3.2, 10.5, -9, 9], [0, 3.6, -3.4, 8.8, 2, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('vomitorium', 2), 0.09, 0.2]]}, focusOn: () => V(E, [0, 3.2, -3.6]), whipIn: 1});
// 15. "Senators down front." / "Poor people up top." / "Hope you like stairs."
const clsSeat = (t, hop = 0.05) => (q, x, i) => hsh(q) < 0.85 ? {dy: hop * Math.abs(Math.sin(t * 8 + q)), ry: 0.4 * Math.sin(q), c: i < 3 ? (q % 3 ? CLS.sen : CLS.white) : i < 7 ? CLS.mid : CLS.low} : null;
S(T.se, T.po, E, 'field', (t, k) => {
  seats(t, E, clsSeat(t)); place(sen, E, [-0.45, 0, 1.35]); L.act(sen, {face: 'smirk', wave: 80 + 10 * Math.sin(t * 9), tilt: 5 * Math.sin(t * 5)}); place(eng, E, [0.75, 0, 1.3]); L.act(eng, {face: 'tired'}); eng.position.y = -50; amphE.position.set(...V(E, [0.7, 0, 1.3]));
  view(E, [0, 1.9, 0.6, 8.6, 9, 5], [0, 1.8, 0.6, 7.4, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('front'), 0.07, 0.2]]}, focusOn: () => V(E, [0, 1.4, 1.2]), fade: 0});
S(T.po, T.ho, C, 'field', (t, k) => {
  flow(t, 0.2, [2], 12); seatC(t, 0.9); view(C, [1.6, 4.2, -0.6, 12.5, 5, 4], [2.2, 5.6, -0.6, 10.0, -3, 5], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('top'), 0.07, 0.2]]}, focusOn: () => V(C, [1.9, 4.8, -0.6]), whipIn: -1});
S(T.ho, T.sw, B, 'field', (t, k) => {
  const st = 6, h = word('stairs', 3); place(poor, B, [0, 0.27 * st + 0.03 * Math.abs(Math.sin(t * 6)), -1.6 - (st - 1) * 0.3 + 0.02]); L.act(poor, {face: t > h ? 'shock' : 'tired', lean: 6 * Math.sin(t * 5), tilt: 12 * Math.sin(t * 5 + 1), wave: undefined}); DROPS(t, V(B, [0, 0.27 * st + 1.55, -2.9])); for (let i = 0; i < 5; i++) peg(i, B, [(i % 2 ? 1 : -1) * 0.62, 0.27 * (2 + i * 2), -1.6 - (1 + i * 2) * 0.3], {s: 0.9, ry: 0.3 * (i % 2 ? -1 : 1), rz: 0.15 * Math.sin(t * 5 + i), c: CLS.low});
  view(B, [0, 2.45, -2.0, 7.0, 0, 6], [0, 2.4, -2.0, 6.0, 0, 6], smooth(k));
}, {sun: [2, 5, 12], zoom: {start: 1.0, punches: [[h0('stairs', 3), 0.08, 0.2]]}, focusOn: () => V(B, [0, 2.4, -2.9]), fade: 0});
// 16. "Show's over?" / "Everyone turns around, and..." / "Out in minutes."
S(T.sw, T.ev, E, 'field', (t, k) => {
  seats(t, E, (q, x, i) => ({dy: 0.28 * Math.abs(Math.sin(t * 9 + q * 1.7)), ry: 0.3 * Math.sin(q + t * 4), c: clsSeat(t)(q, x, i)?.c}));
  view(E, [0, 3.6, -3, 12.0, 8, 9], [0, 3.6, -3, 11.0, -2, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('over'), 0.07, 0.2]]}, focusOn: () => V(E, [0, 3.2, -3]), whipIn: 1});
S(T.ev, T.ou, E, 'field', (t, k) => {
  const h = word('turns'), a = word('and', 3); seats(t, E, (q, x, i) => { const u = ease(at(t, h + 0.25 * hsh(q), h + 0.35 + 0.25 * hsh(q))); return {ry: PI * u * (x > 0 ? -1 : 1), dy: 0.2 * Math.sin(u * PI) - (t > a ? 0.05 : 0), sq: t > a ? 0.9 : 1, c: clsSeat(t)(q, x, i)?.c}; });
  view(E, [0, 3.6, -3, 11.4, -4, 9], [0, 3.6, -3, 9.6, 2, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('and', 3), 0.08, 0.3]]}, focusOn: () => V(E, [0, 3.2, -3]), fade: 0});
S(T.ou, T.rm, A, 'field', (t, k) => {
  const l = t - T.ou - 0.06; face('wide', 'o', 0, 0.2, 1.0 + 0.08 * Math.sin(t * 40)); COL.scale.set(1 + 0.05 * Math.sin(l * 30) * Math.exp(-l * 4), 1 - 0.06 * Math.sin(l * 30) * Math.exp(-l * 4), 1); COL.position.x = 0.04 * Math.sin(t * 55) * Math.exp(-l * 2); fountain(t, T.ou, 110, 1.6); for (let i = 0; i < 300; i++) { const a = -1.75 + 3.5 * ((i * 0.618) % 1), q = l * 6.2 * (0.6 + 0.6 * hsh(i, 4)) - hsh(i, 5) * 3; if (q < 0) continue; const r = CR + 0.1 + q; peg(i + 120, A, [Math.sin(a) * r, 0.12 * Math.abs(Math.sin(t * 16 + i)), Math.cos(a) * r], {s: 0.62, ry: a}); } dustAt(t * 1.4, V(A, [0, 0.2, CR + 1.2]), 12, 2.0, 5);
  view(A, [0, 3.8, 3.5, 15.5, 6, 14], [0, 3.4, 3.8, 18.0, -4, 19], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('minutes', 2), 0.06, 0.2]]}, focusOn: () => V(A, [0, 2, CR + 2]), whipIn: -1, fade: 0});
// 17. "Roman engineers." / "Masters of crowd control."
S(T.rm, T.ma, B, 'dawn', (t, k) => {
  place(eng, B, [0, 0, 1.2]); L.act(eng, {face: 'smirk', tilt: 4 * Math.sin(t * 5)}); SHADES.position.set(...V(B, [0, 0, 0])); hideAt(SHADES); for (let i = 0; i < 22; i++) { const q = (t * 0.42 + i / 22) % 1, c = i % 3 - 1; peg(i, B, [c * BW + (c === 0 ? (i % 2 ? 0.62 : -0.62) : 0.3 * Math.sin(i)) * (0.6 + q), 0.07 * Math.abs(Math.sin(t * 12 + i)), -1.2 + 4.4 * q], {s: 1.0}); }
  view(B, [0, 1.8, 0.8, 7.8, 8, 5], [0, 1.7, 0.8, 6.8, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('engineers'), 0.07, 0.2]]}, focusOn: () => V(B, [0, 1.4, 1.2]), whipIn: 1});
S(T.ma, T.ym, E, 'dawn', (t, k) => {
  place(eng, E, [0, 0, 1.6]); const w = Math.sin(t * 9); L.act(eng, {face: 'happy', wave: 100 + 40 * w, tilt: 6 * w}); seats(t, E, (q, x, i) => hsh(q) < 0.9 ? {ry: 0.55 * w, dx: 0.06 * w, dy: 0.12 * Math.max(0, Math.sin(t * 9 - Math.abs(x) * 0.6 + i * 0.4)), c: clsSeat(t)(q, x, i)?.c} : null); spill(t, E, 14, -1, 0.6);
  view(E, [0, 1.6, 0, 10.4, -8, 6], [0, 1.6, 0, 9.4, 3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('crowd', 3), 0.08, 0.2]]}, focusOn: () => V(E, [0, 1.6, 1.2]), fade: 0});
// 18. "Your stadium still does this."
S(T.ym, T.ne, M, 'field', (t, k) => {
  seats(t, M, (q, x, i) => hsh(q) < 0.8 ? {dy: 0.2 * Math.abs(Math.sin(t * 9 + q)), ry: 0.3 * Math.sin(q), c: q % 3 ? CLS.red : CLS.white} : null); spill(t, M, 18, 1, 0.6, i => i % 3 ? CLS.red : CLS.white); place(fan, M, [-0.7, 0, 1.6]); const p = [-0.1, 1.72 + 0.05 * Math.sin(t * 12), 1.7]; L.act(fan, {face: 'happy', reach: V(M, p), tilt: 6 * Math.sin(t * 7)}); FOAM.position.set(...V(M, p)); FOAM.rotation.z = 0.25 * Math.sin(t * 12); place(fan2, M, [0.95, 0, 1.5]); L.act(fan2, {face: t > word('still') ? 'shock' : 'smirk', tilt: 5 * Math.sin(t * 5)});
  view(M, [0, 2.15, -0.6, 10.8, 9, 5], [0, 2.05, -0.6, 9.8, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('still', 2), 0.07, 0.2]]}, focusOn: () => V(M, [0, 2.0, 1.0]), whipIn: -1});
// 19. "So next time you leave a game," / "remember..." (loop into the first frame)
S(T.ne, T.re, M, 'dawn', (t, k) => {
  const h = word('leave'), w = Math.max(0, t - h); seats(t, M, (q, x, i) => hsh(q) < 0.45 * (1 - k) + 0.1 ? {ry: PI, c: q % 3 ? CLS.red : CLS.white} : null); spill(t, M, 22, -1, 0.7, i => i % 3 ? CLS.red : CLS.white); place(fan, M, [-0.5, 0.04 * Math.abs(Math.sin(t * 9)), 1.6]); L.act(fan, {face: 'happy', walk: t * 9, tilt: 4 * Math.sin(t * 9)}); place(fan2, M, [0.7, 0.04 * Math.abs(Math.sin(t * 9 + 1)), 1.5]); L.act(fan2, {face: 'tired', walk: t * 9 + 2});
  view(M, [0, 1.95, -0.6, 10.2, -8, 6], [0, 1.95, -0.8, 9.4, 3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('game'), 0.06, 0.2]]}, focusOn: () => V(M, [0, 1.8, 1.0]), whipIn: 1});
S(T.re, SEC, A, 'field', (t, k) => {
  const u = at(t, T.re, SEC), sh = u * u; face(u > 0.45 ? 'wide' : 'down', 'shut', 0.2 + 1.0 * ease(at(u, 0.05, 0.9)), 0.1 + 0.75 * u, 0.9); COL.position.x = 0.09 * sh * Math.sin(t * 60); COL.scale.set(1 + 0.05 * sh, 1 - 0.04 * sh, 1); for (let i = 0; i < 40; i++) { const a = -0.85 + 1.7 * hsh(i, 1), r = CR + 1.6 + 2.6 * hsh(i, 2) + 1.4 * u; peg(i, A, [Math.sin(a) * r, 0.14 * Math.abs(Math.sin(t * 15 + i)), Math.cos(a) * r], {s: 0.62, ry: a + 0.6 * Math.sin(i)}); }
  view(A, [0, 4.4, 3, 15.6, -6, 5], [0, 3.9, 3, 14.2, 7, 6], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 3.6, CR]), whipIn: -1, fade: 0});
