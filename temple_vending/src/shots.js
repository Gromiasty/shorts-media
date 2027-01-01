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
  shots.push({from, to, fade: o.fade ?? 0.07, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); env(envName, set, o.sun || (set === TE ? [4, 8, 11] : undefined)); fn(t, k); camera.updateMatrixWorld(true); hideAll(); fn(t, k);   // twice: billboards and hands need this frame's camera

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
const c = (w, near) => wn(w, near) - 0.12, at_ = (w, near) => wn(w, near);
const T = {tw: c('Two', 2.24), at: c('a', 3.44), it: c('It', 5.16), ho: c('Holy', 6.56), vi: c('Visitors', 7.57), bu: c('But', 9.04), pe: c('people', 9.87), th: c('than', 10.74), st: c('Stealing', 11.87), fr: c('From', 12.76), on: c('On', 13.84), hi: c('Hire', 15.05), ex: c('Expensive', 15.93), an: c('And', 16.79), so: c('So', 17.73), de: c('designed', 19.45), th2: c('that', 20.09), co: c('Coin', 21.6), wa: c('Water', 22.24), te: c('Then', 22.99), by: c('By', 23.78), no1: c('No', 24.72), no3: c('No', 26.18), how: c('So', 27.93), kn: c('know', 28.83), he: c("Here's", 29.95), id: c('it', 30.77), fe: c('It', 31.54), tc: c('The', 32.75), pl: c('The', 34.2), yo: c('Your', 35.87), ot: c('The', 37.05), li: c('And', 38.19), wt: c('Water', 39.23), bn: c('But', 39.94), sl: c('So', 41.18), ti: c('The', 42.73), dr: c('The', 43.93), sh: c('Shop', 44.99), wm: c('Want', 45.98), pa: c('Pay', 46.74), mo: c('The', 47.49), in: c('in', 48.43), ps: c('It', 49.69), ae: c('Ancient', 50.91), ma: c('Masters', 52.04), sn: c('So', 53.83), ea: c('eats', 54.79), re: c('remember', 55.74)};
const HG = 1.3;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const shake = (t, t0, a = 0.07) => { const l = t - t0; return l < 0 ? 0 : a * Math.sin(l * 70) * Math.exp(-l * 7); };
const arrow = (k, o, p, rz, s) => hold(ARW[k], o, p, rz, s);
const drop = (t, t0, h, g = 14) => { const l = Math.max(0, t - t0), f = Math.sqrt(2 * h / g); return l < f ? h - g * l * l / 2 : 0.12 * h * Math.abs(Math.sin((l - f) * 12)) * Math.exp(-(l - f) * 9); };
const MSUN = {sun: [3, 8, 12]};

const volley = (t, t0, n = 10) => AM.slice(0, n).forEach((a, i) => { const b = t0 + i * 0.16, l = t - b; if (l < 0 || l > 1.5) return; const vx = -2.5 + 5.0 * ((i * 0.37 + 0.2) % 1), vy = 8.2 + 2.4 * hsh(i, 3); hold(a, HK, [-0.3 + vx * l, 2.6 + vy * l - 6.5 * l * l, 1.2 + 3.6 * l], (i % 2 ? 1 : -1) * 7 * l, 1.0 + 0.45 * l); a.userData.f.material.map = PF[i % 2 ? 'shock' : 'hit']; });
// 1. HOOK (expectation): a marble vending machine the size of a house fires amphorae.
S(0, HG, HK, 'field', (t, k) => {
  const w = 0.05 * Math.sin(t * 34); BIG.rotation.z = w * 0.6; BIG.position.x = HK[0] + w; BIG.position.y = 0.12 * Math.abs(Math.sin(t * 17)); BIGF.material.map = PF.strong; volley(t, -0.85); dustAt(t * 1.4, V(HK, [0, 0, 1.2]), 12, 1.6, 3); coinRain(t, V(HK, [0, 0, 2]), -0.9, 26);
  for (let i = 0; i < 6; i++) peg(i + 1, HK, [[-2.9, -2.1, 2.2, 3.0, -3.3, 3.4][i], 0.25 * Math.abs(Math.sin(t * 12 + i)), [1.9, 2.8, 2.7, 1.8, 3.2, 3.2][i]], {s: 1.5, ry: i < 2 ? 0.4 : -0.4, rz: 0.2 * Math.sin(t * 12 + i)});
  view(HK, [0, 4.6, 0, 17.5, -7, 1], [0, 4.4, 0, 16.0, 5, 1], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(HK, [0, 5.4, 0.3]), fade: 0, ...MSUN});
// 2. HOOK (reality): one small machine, one coin, one drop.
S(HG, T.tw, TE, 'field', (t, k) => {
  const h = HG + 0.38, l = t - h; urn(t, TE, [0.25, 0, 0], {face: l > 0.1 ? 'smug' : 'up', s: 0.95}); if (l < 0.02) coin(0, TE, [0.25, 2.72 + 3.4 * (h - t), 0], 0.38, t * 6, 'happy', t * 9); const q = at(t, h + 0.2, h + 0.5); if (q > 0 && q < 1) stream(t, V(TE, [0.25, 0.8, 1.1]), 0.35, {n: 5, s: 0.5}); place(vis, TE, [-1.15, 0, 0.1]); L.act(vis, {face: 'happy', reach: V(TE, [-0.55, 2.2 - 0.5 * at(t, h, h + 0.3), 0.3]), tilt: 4 * Math.sin(t * 5)});
  view(TE, [-0.1, 1.7, 0, 8.4, 7, 3], [-0.1, 1.65, 0, 7.4, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[HG + 0.38, 0.07, 0.15]]}, focusOn: () => V(TE, [0.1, 1.6, 0.5]), whipIn: 1, fade: 0});
// 3. "Two thousand years ago," / "a temple got a vending machine."
S(T.tw, T.at, TE, 'field', (t, k) => {
  for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; peg(i, TE, [s * (0.7 + (i * 0.53) % 3.0) + 0.25 * t * s * -0.3, 0.06 * Math.abs(Math.sin(t * 9 + i)), -1.6 + (i * 0.71) % 3.6], {s: 1.5, ry: -s * 0.7, rz: 0.06 * Math.sin(t * 9 + i)}); }
  view(TE, [0, 4.2, -5, 16.5, -12, 4], [0, 4.0, -5, 14.5, 2, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(TE, [0, 3.5, -4]), whipIn: -1});
S(T.at, T.it, TE, 'field', (t, k) => {
  const h = at_('vending', 4.18), y = t < h ? 0.5 * 30 * (h - t) * (h - t) : 0, l = t - h, j = shake(t, h, 0.09); urn(t, TE, [0.3, y, 0], {face: l > 0.15 ? 'happy' : 'shock', sq: l > 0 ? 1 - 0.22 * Math.exp(-l * 7) * Math.cos(l * 22) : 1.08}); if (l > 0) { dustAt(t * 1.5, V(TE, [0.3, 0, 0.5]), 12, 1.0, 1.6); confetti(t, V(TE, [0, 0, 0]), h + 0.1); } place(priest, TE, [-1.2, 0.25 * Math.max(0, Math.sin(l * 9)) * Math.exp(-l * 2) * (l > 0 ? 1 : 0), 0.15]); L.act(priest, {face: l > 0.1 ? 'happy' : 'shock', wave: l > 0.1 ? 14 + 10 * Math.sin(t * 12) : undefined, tilt: -5}); peg(3, TE, [1.9, 0.2 * Math.abs(Math.sin(t * 10)) * (l > 0 ? 1 : 0), -0.3], {s: 1.5, ry: -0.4}); peg(8, TE, [-2.2, 0.2 * Math.abs(Math.sin(t * 10 + 1)) * (l > 0 ? 1 : 0), -0.6], {s: 1.5, ry: 0.4});
  view(TE, [0 + j, 1.9 + j, 0, 9.4, 6, 3], [0, 1.75, 0, 7.8, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('vending'), 0.08, 0.15]]}, focusOn: () => V(TE, [0.1, 1.5, 0.4]), fade: 0});
// 4. "It sold one thing." / "Holy water."
S(T.it, T.ho, TE, 'field', (t, k) => {
  brd(TE, [0.55, -0.35, -1.0], 'menu', 1.0); place(priest, TE, [-1.15, 0, 0.35]); L.act(priest, {face: 'smirk', reach: V(TE, [-0.6, 2.35 - 0.1 * Math.sin(t * 8), 0.2]), tilt: 4 * Math.sin(t * 5)});
  view(TE, [0.1, 1.95, 0, 8.2, -7, 3], [0.1, 2.0, 0, 7.4, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('one', 5.48), 0.07, 0.2]]}, focusOn: () => V(TE, [0.3, 2.0, -0.5]), whipIn: 1});
S(T.ho, T.vi, TE, 'field', (t, k) => {
  urn(t, TE, [0, 0, 0], {face: 'grin', flow: 1, rz: 0.03 * Math.sin(t * 9)}); SPARK.forEach((s, i) => { const q = (t * 1.1 + i / 10) % 1, a = i * 2.4; s.position.set(...V(TE, [Math.cos(a) * 1.35, 0.6 + 2.3 * ((i * 0.37) % 1), 1.0])); s.scale.setScalar(1.6 * Math.sin(q * PI)); s.quaternion.copy(camera.quaternion); });
  view(TE, [0, 1.6, 0.4, 7.0, 6, 3], [0, 1.45, 0.4, 5.8, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('water', 7.13), 0.07, 0.2]]}, focusOn: () => V(TE, [0, 1.4, 0.9]), fade: 0});
// 5. "Visitors had to wash first."
S(T.vi, T.bu, TE, 'field', (t, k) => {
  const h = at_('wash', 8.19), r = t > h - 0.05; urn(t, TE, [0.75, 0, -0.1], {face: r ? 'happy' : 'side', flow: r ? 1 : 0, s: 0.9}); place(vis, TE, [-0.55, 0, 0.5]); L.act(vis, {face: r ? 'happy' : 'down', reach: r ? V(TE, [0.5 + 0.1 * Math.sin(t * 20), 0.75 + 0.06 * Math.sin(t * 23), 1.1]) : undefined, lean: r ? 7 : 0, tilt: 6 * Math.sin(t * 7)}); if (r) DROPS(t, V(TE, [0.55, 0.8, 1.2]), 10, 0.3); else wisps(t, V(TE, [-0.55, 1.5, 0.5]), 9, 1.2, '#a8c060', 0.55, 0.5); for (let i = 0; i < 3; i++) peg(i + 4, TE, [-1.5 - i * 0.55, 0.05 * Math.abs(Math.sin(t * 8 + i)), -0.5 - i * 0.5], {s: 1.5, ry: 0.7});
  view(TE, [0.05, 1.55, 0.2, 7.6, -6, 3], [0.1, 1.45, 0.2, 6.8, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('wash'), 0.08, 0.2]]}, focusOn: () => V(TE, [0.1, 1.4, 0.6]), whipIn: -1});
// 6. "But, they say," / "people took more" / "than they paid for."
S(T.bu, T.pe, TE, 'hot', (t, k) => {
  place(priest, TE, [-0.75, 0, 0.6]); L.act(priest, {face: 'down', reach: V(TE, [-0.35, 1.55, 0.9]), tilt: 9}); place(thief, TE, [0.85, 0, 0.0]); L.act(thief, {face: 'smirk', reach: V(TE, [1.45, 1.0, 0.3]), walk: t * 9}); hold(BUCK[0], TE, [1.5, 0.45, 0.35], 0.1 * Math.sin(t * 9), 0.9);
  view(TE, [0.1, 1.6, 0.2, 7.0, 7, 3], [0.1, 1.55, 0.2, 6.4, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('say', 9.32), 0.05, 0.2]]}, focusOn: () => V(TE, [0, 1.5, 0.3]), whipIn: 1});
S(T.pe, T.th, TE, 'hot', (t, k) => {
  const n = 1 + Math.floor((t - T.pe) / 0.13); urn(t, TE, [0.9, 0, -0.4], {face: 'shock', s: 0.85, flow: 1}); place(thief, TE, [-0.5, 0, 0.1]); L.act(thief, {face: 'happy', lean: 5 * Math.sin(t * 9), reach: V(TE, [0.12, 1.05, 0.6]), reachL: V(TE, [-1.1, 1.05, 0.6])}); [[0.15, 0.4, 0.7, 0], [-1.15, 0.4, 0.7, 0], [-1.0, 0, 1.6, 0], [0.0, 0, 1.7, 0], [-0.5, 0.0, 2.0, 0], [-0.48, 1.86, 0.15, 1]].forEach(([x, y, z, hd], i) => { if (i < n) hold(BUCK[i], TE, [x, y + 0.1 * popU(t, T.pe + i * 0.13) - 0.1, z], 0.08 * Math.sin(t * 11 + i), 0.85); });
  view(TE, [0, 1.55, 0.3, 7.8, -6, 4], [0, 1.5, 0.3, 7.2, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('more', 10.4), 0.07, 0.2]]}, focusOn: () => V(TE, [0, 1.4, 0.4]), fade: 0});
S(T.th, T.st, TE, 'hot', (t, k) => {
  brd(TE, [0.12, -0.35, -1.2], 'bill', 1.05); place(priest, TE, [-1.25, 0, 0.45]); L.act(priest, {face: t > at_('paid', 11.08) ? 'shock' : 'down', reach: V(TE, [-0.75, 2.0, 0.3]), tilt: 6 * Math.sin(t * 8)});
  view(TE, [-0.1, 1.95, 0, 8.0, 6, 3], [-0.1, 2.0, 0, 7.2, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('paid', 11.08), 0.07, 0.2]]}, focusOn: () => V(TE, [0, 2.0, -0.5]), fade: 0});
// 7. "Stealing." / "From the gods." / "On the doorstep."
S(T.st, T.fr, TE, 'dusk2', (t, k) => {
  const x = -0.9 + 1.5 * k; place(thief, TE, [x, 0.05 * Math.abs(Math.sin(t * 9)), 0.5]); L.act(thief, {face: 'smirk', walk: t * 9, reach: V(TE, [x + 0.62, 1.0, 0.9]), lean: 6}); hold(BUCK[0], TE, [x + 0.66, 0.42, 0.95], 0.12 * Math.sin(t * 9), 0.95); DROPS(t, V(TE, [x + 0.66, 0.9, 1.0]), 6, 0.2);
  view(TE, [0, 1.55, 0.3, 7.2, 5, 3], [0.1, 1.5, 0.3, 6.6, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Stealing', 11.87), 0.07, 0.2]]}, focusOn: () => V(TE, [thief.position.x - TE[0], 1.4, 0.5]), whipIn: -1});
S(T.fr, T.on, SK, 'cool', (t, k) => {
  const r = t > at_('gods', 13.14) - 0.08; place(zeus, SK, [-0.15, 1.1, 0.5]); L.act(zeus, {face: r ? 'angry' : 'shock', reach: V(SK, [1.15, 2.9 + 0.12 * Math.sin(t * 16), 0.8]), tilt: r ? 4 * Math.sin(t * 24) : 0}); hold(BOLT, SK, [1.3, 3.1 + 0.12 * Math.sin(t * 16), 0.9], -0.2 + 0.1 * Math.sin(t * 20), r ? 1.0 : 0.8); if (r) sparks(t, V(SK, [1.3, 3.1, 1.2]), at_('gods', 13.14) - 0.05, 10, 2.0);
  view(SK, [0.1, 2.7, 0, 9.4, -6, -3], [0.1, 2.75, 0, 8.2, 2, -3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('gods', 13.14), 0.09, 0.15]]}, focusOn: () => V(SK, [0.1, 2.7, 0.6]), whipIn: 1, ...MSUN});
S(T.on, T.hi, TE, 'dusk2', (t, k) => {
  const h = at_('doorstep', 14.18); place(thief, TE, [-0.1, 0, 0.7]); L.act(thief, {face: t > h ? 'shock' : 'smirk', reach: V(TE, [0.5, 1.02, 1.1]), tilt: t > h ? -8 : 4}); hold(BUCK[0], TE, [0.56, 0.45, 1.15], 0.03 * Math.sin(t * 30), 0.95); const y = 3.25 + 0.06 * Math.sin(t * 5); if (t > h - 0.1) { const u = popU(t, h - 0.1); hold(CLOUDP, TE, [0.1, y + 0.1, -0.9], 0, 0.9 * u); hold(BOLT, TE, [0.1, y + 0.1, 0.0], 0.1 * Math.sin(t * 22), 0.62 * u); } for (let i = 0; i < 3; i++) peg(i + 2, TE, [[-1.7, 1.55, 2.1][i], 0, -0.9 - 0.4 * i], {s: 1.5, ry: i ? -0.6 : 0.6, rz: 0.05 * Math.sin(t * 7 + i)});
  view(TE, [0.05, 1.85, 0.2, 7.8, -5, 3], [0.05, 2.0, 0.2, 7.2, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('doorstep'), 0.07, 0.2]]}, focusOn: () => V(TE, [0, 1.7, 0.6]), whipIn: -1});
// 8. "Hire a guard?" / "Expensive." / "And he naps."
S(T.hi, T.ex, TE, 'field', (t, k) => {
  const h = at_('guard', 15.53), y = t < h ? 9 * (h - t) * (h - t) * 3 : 0; place(guard, TE, [0.1, y, 0.5]); hold(SPEAR, TE, [0.85, y, 0.6], 0, 0.95); L.act(guard, {face: 'angry', reach: V(TE, [0.8, 1.25 + y, 0.7])}); if (t > h) dustAt(t * 1.5, V(TE, [0.1, 0, 0.8]), 8, 0.7, 0.9);
  view(TE, [0.1, 1.7, 0.3, 7.6, 6, 2], [0.1, 1.65, 0.3, 6.6, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('guard', 15.53), 0.08, 0.15]]}, focusOn: () => V(TE, [0.1, 1.6, 0.5]), whipIn: 1});
S(T.ex, T.an, TE, 'field', (t, k) => {
  place(guard, TE, [0.65, 0, 0.1]); hold(SPEAR, TE, [1.42, 0, 0.2], 0, 0.95); L.act(guard, {face: 'happy', reach: V(TE, [1.37, 1.25, 0.3]), reachL: V(TE, [0.0, 1.2, 0.6])}); place(priest, TE, [-1.0, 0, 0.2]); L.act(priest, {face: 'tired', reach: V(TE, [-0.35, 1.25, 0.6]), tilt: -6}); const n = Math.floor(36 * at(t, T.ex, T.ex + 0.5)); pile(V(TE, [-0.15, 0, 1.2]), 8 + n, 0.75, 0.9); for (let i = 0; i < 6; i++) { const q = (t * 2.2 + i / 6) % 1; _p2.set(TE[0] - 0.35 + 0.35 * q, 1.35 + 1.2 * q - 2.2 * q * q, 0.8 + 0.2 * q); _e2.set(t * 9 + i, 0, t * 7); _q2.setFromEuler(_e2); _s2.setScalar(0.45); _m2.compose(_p2, _q2, _s2); I_COIN(_m2); }
  view(TE, [0.1, 1.6, 0.3, 7.6, -5, 3], [0.1, 1.55, 0.3, 7.0, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Expensive', 15.93), 0.07, 0.2]]}, focusOn: () => V(TE, [0, 1.4, 0.4]), fade: 0});
S(T.an, T.so, TE, 'field', (t, k) => {
  place(guard, TE, [0.5, 0, 0.3]); hold(SPEAR, TE, [1.2, 0, 0.4], -0.1, 0.95); L.act(guard, {face: 'down', reach: V(TE, [1.15, 1.1, 0.5]), tilt: 15 + 3 * Math.sin(t * 3), lean: 4}); zzz(t, V(TE, [0.6, 2.05, 0.8])); const x = -0.3 - 1.0 * k; place(thief, TE, [x - 0.3, 0.05 * Math.abs(Math.sin(t * 10)), 0.9]); L.act(thief, {face: 'smirk', walk: t * 10, reachL: V(TE, [x - 0.85, 1.0, 1.3]), lean: -6}); hold(BUCK[1], TE, [x - 0.9, 0.42, 1.3], 0.1 * Math.sin(t * 9), 0.9);
  view(TE, [0, 1.75, 0.3, 7.8, 5, 3], [0, 1.7, 0.3, 7.2, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('naps', 17.03), 0.07, 0.2]]}, focusOn: () => V(TE, [0.3, 1.6, 0.4]), fade: 0});
// 9. "So a Greek engineer, Hero," / "designed a box" / "that never sleeps."
S(T.so, T.de, WS, 'room', (t, k) => {
  place(hero, WS, [0.05, 0, 0.6]); const r = t > at_('Hero', 18.93); L.act(hero, {face: r ? 'happy' : 'smirk', wave: r ? 12 + 12 * Math.sin(t * 13) : undefined, reachL: V(WS, [-0.55, 1.25, 1.0]), tilt: 5 * Math.sin(t * 5)}); hold(SCROLL, WS, [-0.62, 1.2, 1.05], 0.1 * Math.sin(t * 4), 0.7); hold(DUCK, WS, [1.3, 0.0, 1.0], 0, 1.0);
  view(WS, [0.1, 1.75, 0, 7.8, -8, 3], [0.1, 1.7, 0, 6.6, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Hero', 18.93), 0.08, 0.2]]}, focusOn: () => V(WS, [0.05, 1.6, 0.6]), whipIn: -1});
S(T.de, T.th2, WS, 'room', (t, k) => {
  const h = at_('box', 19.91), u = popU(t, h - 0.12, 0.2); if (u > 0.02) urn(t, WS, [0.5, 0, 0], {face: 'happy', s: 0.95 * u}); if (Math.abs(t - h) < 0.4) dustAt(t * 1.8, V(WS, [0.5, 0.8, 0.8]), 12, 1.1, 1.1); place(hero, WS, [-1.05, 0, 0.3]); L.act(hero, {face: t > h ? 'happy' : 'smirk', reach: V(WS, [-0.4, 1.9, 0.5]), tilt: 5});
  view(WS, [0, 1.75, 0, 7.8, 6, 3], [0, 1.7, 0, 7.2, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('box', 19.91), 0.08, 0.15]]}, focusOn: () => V(WS, [0.2, 1.5, 0.4]), fade: 0});
S(T.th2, T.co, TE, 'night', (t, k) => {
  MOONF.position.set(...V(TE, [1.55, 3.55, -1.6])); MOONF.quaternion.copy(camera.quaternion); urn(t, TE, [0.35, 0, 0], {face: 'wide'}); UF.scale.setScalar(1.08 + 0.05 * Math.sin(t * 3)); place(guard, TE, [-1.05, 0, 0.3]); L.act(guard, {face: 'down', tilt: 13, lean: 3}); zzz(t, V(TE, [-1.0, 2.05, 0.7]));
  view(TE, [0, 1.85, 0.2, 8.0, -5, 3], [0, 1.8, 0.2, 7.0, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('never', 20.31), 0.07, 0.2]]}, focusOn: () => V(TE, [0.3, 1.6, 0.6]), fade: 0});
// 10. "Coin in." / "Water out." / "Then it stops." / "By itself."
S(T.co, T.wa, TE, 'field', (t, k) => {
  const h = at_('in', 21.78) + 0.05, u = at(t, T.co, h); urn(t, TE, [0, 0, 0], {face: 'up', rz: shake(t, h, 0.05)}); if (t < h) coin(0, TE, [0.0, 2.85 + 1.0 * (1 - u * u), 0.1], 0.45, 0, 'happy', 0); sparks(t, V(TE, [0, 2.8, 0.4]), h, 8, 1.1);
  view(TE, [0, 2.2, 0.2, 6.6, 7, 2], [0, 2.1, 0.2, 6.0, 1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('in', 21.78), 0.07, 0.12]]}, focusOn: () => V(TE, [0, 2.2, 0.5]), whipIn: 1});
S(T.wa, T.te, TE, 'field', (t, k) => {
  urn(t, TE, [0, 0, 0], {face: 'hit', flow: 1, rz: 0.02 * Math.sin(t * 30)}); DROPS(t, V(TE, [0, 0.9, 1.6]), 10, 0.45);
  view(TE, [0, 1.5, 0.4, 6.2, -6, 3], [0, 1.4, 0.4, 5.6, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('out', 22.44), 0.06, 0.15]]}, focusOn: () => V(TE, [0, 1.35, 0.9]), fade: 0});
S(T.te, T.by, TE, 'field', (t, k) => {
  const h = at_('stops', 23.19); urn(t, TE, [0.5, 0, 0], {face: t > h ? 'smug' : 'hit', flow: t < h ? 1 : 0, s: 0.95}); place(vis, TE, [-0.95, 0, 0.3]); L.act(vis, {face: t > h ? 'shock' : 'happy', reach: V(TE, [0.15, 0.95, 1.1]), lean: 5}); if (t > h && t < h + 0.35) stream(t, V(TE, [0.5, 0.78, 1.1]), 0.35, {n: 3, s: 0.5, v: 2.4});
  view(TE, [0, 1.55, 0.3, 7.2, 5, 3], [0, 1.5, 0.3, 6.6, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('stops', 23.19), 0.06, 0.15]]}, focusOn: () => V(TE, [0.1, 1.4, 0.6]), fade: 0});
S(T.by, T.no1, TE, 'field', (t, k) => {
  urn(t, TE, [0.1, 0, 0], {face: 'smug', rz: 0.04 * Math.sin(t * 6)}); place(vis, TE, [-1.25, 0, -0.3]); place(priest, TE, [1.4, 0, -0.3]); L.act(vis, {face: 'shock', tilt: 7}); L.act(priest, {face: 'shock', tilt: -7}); sparks(t, V(TE, [0.1, 1.9, 1.2]), at_('itself', 23.91), 9, 2.2);
  view(TE, [0.1, 1.65, 0.2, 7.8, -4, 3], [0.1, 1.6, 0.2, 7.0, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('itself', 23.91), 0.07, 0.15]]}, focusOn: () => V(TE, [0.1, 1.5, 0.5]), fade: 0});
// 11. "No wires. No battery." / "No tiny priest inside."
S(T.no1, T.no3, TE, 'field', (t, k) => {
  urn(t, TE, [0, 0, 0], {face: t > at_('battery', 25.58) ? 'derp' : 'side', s: 0.95}); [at_('wires', 24.86) - 0.12, at_('battery', 25.58) - 0.12].forEach((h, i) => { const u = popU(t, h); if (u > 0.01) mark(NOX[i], TE, [i ? 0.72 : -0.72, 3.0 + 0.05 * Math.sin(t * 5 + i), 0.7], u * 1.15); });
  view(TE, [0, 1.95, 0.3, 7.2, 6, 3], [0, 2.0, 0.3, 6.6, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('wires', 24.86), 0.05, 0.15], [at_('battery', 25.58), 0.05, 0.15]]}, focusOn: () => V(TE, [0, 1.9, 0.6]), whipIn: -1});
S(T.no3, T.how, TE, 'field', (t, k) => {
  const o = ease(at(t, at_('tiny', 26.44) - 0.1, at_('priest', 26.8))), cl = ease(at(t, at_('inside', 27.12) + 0.35, at_('inside', 27.12) + 0.6)), d = o - cl; urn(t, TE, [0, 0, 0], {}); UF.visible = false; DOORH.visible = true; DLEAF.rotation.y = -2.0 * d; if (d > 0.1) { place(tiny, TE, [0.0, 0.95, 1.06]); L.act(tiny, {face: 'happy', wave: 10 + 16 * Math.sin(t * 17), tilt: 5 * Math.sin(t * 9)}); }
  view(TE, [0, 1.6, 0.6, 6.0, -5, 2], [0, 1.6, 0.6, 5.0, 2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('priest', 26.8), 0.09, 0.2]]}, focusOn: () => V(TE, [0, 1.5, 1.0]), fade: 0});
// 12. "So how does a box" / "know you paid?"
S(T.how, T.kn, TE, 'field', (t, k) => {
  urn(t, TE, [0.45, 0, 0], {face: 'smug'}); place(vis, TE, [-1.0, 0, 0.3]); L.act(vis, {face: 'down', tilt: 8 * Math.sin(t * 4), reach: V(TE, [-0.5, 1.75, 0.5])}); QS.forEach((q, i) => { const u = popU(t, at_('how', 28.09) + i * 0.14); if (u > 0.01) mark(q, TE, [-1.3 + i * 0.8, 3.15 + 0.25 * (i % 2) + 0.08 * Math.sin(t * 6 + i), 0.6], u * 1.5); });
  view(TE, [-0.1, 1.85, 0.2, 7.8, 6, 3], [-0.1, 1.85, 0.2, 7.2, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('how', 28.09), 0.06, 0.15]]}, focusOn: () => V(TE, [0, 1.7, 0.5]), whipIn: 1});
S(T.kn, T.he, TE, 'field', (t, k) => {
  urn(t, TE, [0, 0, 0], {face: t > at_('paid', 29.19) ? 'wide' : 'side'}); coin(0, TE, [0.95, 2.55 + 0.1 * Math.sin(t * 5), 1.0], 0.55, 0.15 * Math.sin(t * 5), 'smug', 0.3 * Math.sin(t * 4)); mark(QS[0], TE, [-0.95, 2.7, 0.9], 2.0 * popU(t, T.kn + 0.05));
  view(TE, [0, 1.75, 0.5, 6.4, -6, 2], [0, 1.7, 0.5, 5.4, 1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('paid', 29.19), 0.08, 0.2]]}, focusOn: () => V(TE, [0.1, 1.7, 0.8]), fade: 0});
// 13. "Here's the trick:" / "it doesn't." / "It just feels weight."
S(T.he, T.id, WS, 'room', (t, k) => {
  place(hero, WS, [0, 0, 0.5]); L.act(hero, {face: 'happy', wave: 8 + 6 * Math.sin(t * 12), tilt: 4 * Math.sin(t * 6)}); const u = popU(t, at_('trick', 30.33) - 0.05); if (u > 0.01) mark(BULB, WS, [0, 2.65, 0.6], 1.5 * u);
  view(WS, [0, 1.75, 0, 7.0, -5, 3], [0, 1.75, 0, 6.2, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('trick', 30.33), 0.08, 0.2]]}, focusOn: () => V(WS, [0, 1.6, 0.5]), whipIn: -1});
S(T.id, T.fe, WS, 'room', (t, k) => {
  urn(t, WS, [0.1, 0, 0.2], {face: 'derp', rz: 0.09 * Math.sin(t * 8)}); mark(QS[1], WS, [-0.9, 2.9, 0.8], 1.3); mark(QS[2], WS, [1.05, 3.0, 0.8], 1.3);
  view(WS, [0.1, 1.7, 0.4, 6.4, 5, 3], [0.1, 1.65, 0.4, 5.6, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_("doesn't", 30.89), 0.08, 0.15]]}, focusOn: () => V(WS, [0.1, 1.5, 0.8]), fade: 0});
S(T.fe, T.tc, MX, 'room', (t, k) => {
  mech(t, 0.05 * Math.sin(t * 5), {flow: false}); place(hero, MX, [-1.1, 0.0, 2.6]); L.act(hero, {face: 'smirk', reach: V(MX, [-0.45, 2.3, 2.4]), tilt: 4 * Math.sin(t * 6)});
  view(MX, [0, 3.7, 0, 15.6, -9, 2], [0, 3.6, 0, 13.8, 2, 2], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('weight', 32.18), 0.06, 0.2]]}, focusOn: () => V(MX, [0, 3.7, 0.4]), whipIn: 1, sun: [4, 9, 12]});
// 14. "The coin lands on a plate." / "The plate sits on a seesaw."
const CX = -AR - 0.1, CY = 0.73, CS = 1.05;
S(T.tc, T.pl, MX, 'room', (t, k) => {
  const h = at_('plate', 33.78) - 0.25, u = at(t, T.tc + 0.05, h), l = t - h, d = l > 0 ? 0.13 * Math.exp(-l * 6) * Math.sin(l * 20) : 0; mech(t, Math.max(-0.1, d), {flow: false, pf: 'sleep'}); const b = onB(CX, CY, d); coin(0, MX, [b[0], b[1] + 3.6 * (1 - u * u), 0.15], CS, 0, l > 0 ? 'happy' : 'hit'); sparks(t, V(MX, [b[0], b[1] - 0.4, 0.9]), h, 8, 1.3);
  view(MX, [-0.9, 5.4, 0, 11.6, 6, 2], [-0.9, 4.7, 0, 10.4, -1, 2], smooth(at(t, T.tc, h + 0.1)));
}, {zoom: {start: 1.0, punches: [[at_('plate', 33.78) - 0.25, 0.07, 0.15]]}, focusOn: () => V(MX, [-1.2, 5.0, 0.4]), fade: 0, sun: [4, 9, 12]});
const TIP = t => ease(at(t, at_('side', 36.03), at_('down', 36.47) + 0.3));
S(T.pl, T.yo, MX, 'room', (t, k) => {
  const d = 0.1 * Math.max(0, Math.sin((t - T.pl) * 6)); mech(t, d, {flow: false, pf: 'sleep'}); const b = onB(CX, CY, d); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 * d, 'smug');
  view(MX, [0, 4.1, 0, 12.6, -6, 2], [0, 4.1, 0, 11.8, 3, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('seesaw', 35.16), 0.07, 0.2]]}, focusOn: () => V(MX, [0, 4.2, 0.4]), fade: 0, sun: [4, 9, 12]});
// 15. "Your side goes down." / "The other goes up."
S(T.yo, T.ot, MX, 'room', (t, k) => {
  const u = TIP(t) * 0.55; mech(t, u, {flow: false, pf: 'up'}); const b = onB(CX, CY, u); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 * u, 'strong'); arrow(1, MX, [-2.25, 6.2 - 0.5 * u + 0.14 * Math.sin(t * 11), 1.0], PI, 0.5 * popU(t, at_('side', 36.03)));
  view(MX, [-0.8, 4.3, 0, 11.8, 5, 2], [-0.8, 4.2, 0, 10.8, -1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('down', 36.47), 0.07, 0.2]]}, focusOn: () => V(MX, [-0.8, 4.4, 0.4]), whipIn: -1, sun: [4, 9, 12]});
S(T.ot, T.li, MX, 'room', (t, k) => {
  const u = 0.55 + 0.1 * ease(k); mech(t, u, {flow: false, pf: 'shock'}); const b = onB(CX, CY, u); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 * u, 'strong'); arrow(2, MX, [2.3, 5.6 + 0.14 * Math.sin(t * 11), 1.0], 0, 0.5 * popU(t, at_('goes', 37.39) - 0.1));
  view(MX, [0.8, 4.0, 0, 11.8, -5, 2], [0.8, 3.9, 0, 10.8, 1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('up', 37.59), 0.07, 0.2]]}, focusOn: () => V(MX, [0.9, 4.0, 0.4]), fade: 0, sun: [4, 9, 12]});
// 16. "And lifts a plug." / "Water!"
S(T.li, T.wt, MX, 'room', (t, k) => {
  const u = 0.1 + 0.9 * ease(at(t, at_('lifts', 38.33), at_('plug', 38.71) + 0.15)); mech(t, u, {flow: false, pf: u > 0.3 ? 'hit' : 'up'}); const b = onB(CX, CY, u); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 * u, 'happy');
  view(MX, [1.1, 3.2, 0, 9.6, 6, 2], [1.1, 3.1, 0, 8.6, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('plug', 38.71), 0.08, 0.2]]}, focusOn: () => V(MX, [1.5, 2.7, 0.5]), whipIn: 1, sun: [4, 9, 12]});
S(T.wt, T.bn, MX, 'room', (t, k) => {
  mech(t, 1, {pf: 'happy'}); const b = onB(CX, CY, 1); coin(0, MX, [b[0] , b[1], 0.15], CS, 0.36, 'happy'); DROPS(t, V(MX, [TX, 1.3, 2.4]), 12, 0.7); place(vis, MX, [-0.15, 0, 2.4]); L.act(vis, {face: 'happy', reach: V(MX, [1.0, 0.95, 2.2]), lean: 6, tilt: 6 * Math.sin(t * 9)}); hold(DUCK, MX, [TX + 0.25, 0.45 + 0.03 * Math.sin(t * 9), 1.9], 0.1 * Math.sin(t * 7), 0.9);
  view(MX, [0.6, 2.2, 0.6, 10.2, -4, 3], [0.6, 2.1, 0.6, 9.4, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Water', 39.23), 0.09, 0.15]]}, focusOn: () => V(MX, [0.8, 1.8, 1.4]), fade: 0, sun: [4, 9, 12]});
// 17. "But now the plate is tilted." / "So the coin slides off."
S(T.bn, T.sl, MX, 'room', (t, k) => {
  const u = 1, sx = -0.25 * ease(at(t, at_('tilted', 40.68), T.sl)); mech(t, u, {pf: 'happy'}); const b = onB(CX + sx, CY, u); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 * u + 0.06 * Math.sin(t * 26) * k - sx * 1.5, t > at_('plate', 40.38) ? 'scared' : 'side');
  view(MX, [-0.7, 4.2, 0, 11.0, -6, 2], [-0.9, 4.1, 0, 9.8, 1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('tilted', 40.68), 0.07, 0.2]]}, focusOn: () => V(MX, [-1.2, 4.2, 0.4]), whipIn: -1, sun: [4, 9, 12]});
S(T.sl, T.ti, MX, 'room', (t, k) => {
  const s0 = at_('slides', 41.76) - 0.15, off = s0 + 0.32, u = 1 - 0.0 * k; mech(t, u, {pf: 'shock'}); const sx = -0.25 - 0.5 * Math.pow(at(t, s0, off), 1.6), l = t - off; if (l < 0) { const b = onB(CX + sx, CY, u); coin(0, MX, [b[0], b[1], 0.15], CS, 0.36 + 0.4 - sx * 1.8, 'hit'); } else { const b = onB(CX - 0.75, CY, u), y = Math.max(1.35, b[1] - 1.0 * l - 8 * l * l); coin(0, MX, [Math.max(-2.05, b[0] + 0.05 * l), y, 0.15 + 0.1 * Math.min(1, l * 4)], 0.95, 2.1 + 5 * Math.min(l, 0.45), y > 1.36 ? 'hit' : 'sad'); if (y <= 1.36) sparks(t, V(MX, [-2.0, 1.4, 0.9]), off + 0.42, 8, 1.2); }
  view(MX, [-0.9, 3.8, 0, 11.4, 5, 2], [-0.9, 3.1, 0, 10.8, -1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('off', 42.06), 0.08, 0.2]]}, focusOn: () => V(MX, [-1.2, 3.3, 0.4]), fade: 0, sun: [4, 9, 12]});
// 18. "The seesaw tips back." / "The plug drops." / "Shop closed."
const coinDown = () => coin(0, MX, [-2.05, 1.35, 0.25], 0.95, 0.25, 'sad');
S(T.ti, T.dr, MX, 'room', (t, k) => {
  const u = 1 - 0.55 * ease(at(t, at_('tips', 43.17) - 0.1, at_('back', 43.37) + 0.3)); mech(t, u, {pf: 'scared'}); coinDown(); arrow(0, MX, [-2.2, 5.3 + 0.14 * Math.sin(t * 11), 1.0], 0, 0.5 * popU(t, at_('tips', 43.17) - 0.1));
  view(MX, [0, 3.9, 0, 13.0, -6, 2], [0, 3.8, 0, 12.2, 1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('back', 43.37), 0.06, 0.2]]}, focusOn: () => V(MX, [0, 4.0, 0.4]), whipIn: 1, sun: [4, 9, 12]});
S(T.dr, T.sh, MX, 'room', (t, k) => {
  const h = at_('drops', 44.27), u = 0.45 * (1 - Math.pow(at(t, h - 0.08, h + 0.08), 2)); mech(t, u, {pf: t > h + 0.08 ? 'smug' : 'hit', flow: t < h + 0.08}); coinDown(); sparks(t, V(MX, [TX, 2.1, 0.9]), h + 0.08, 8, 1.6);
  const j = shake(t, h + 0.08, 0.06); view(MX, [1.1 + j, 3.0 + j, 0, 9.8, 5, 2], [1.1, 2.9, 0, 8.8, -1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('drops', 44.27) + 0.05, 0.09, 0.12]]}, focusOn: () => V(MX, [1.5, 2.5, 0.5]), fade: 0, sun: [4, 9, 12]});
S(T.sh, T.wm, TE, 'field', (t, k) => {
  urn(t, TE, [0.45, 0, 0], {face: 'smug', s: 0.95}); place(vis, TE, [-0.95, 0, 0.35]); L.act(vis, {face: 'shock', reach: V(TE, [0.1, 0.85, 1.15]), lean: 7, tilt: 6});
  view(TE, [0, 1.6, 0.3, 7.4, -5, 3], [0, 1.55, 0.3, 6.8, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('closed', 45.21), 0.07, 0.15]]}, focusOn: () => V(TE, [0.1, 1.4, 0.6]), whipIn: -1});
// 19. "Want more?" / "Pay again."
S(T.wm, T.pa, TE, 'field', (t, k) => {
  urn(t, TE, [0, 0, 0], {face: t > at_('more', 46.14) ? 'grin' : 'side', rz: 0.05 * Math.sin(t * 8)});
  view(TE, [0, 1.65, 0.4, 6.4, 5, 2], [0, 1.6, 0.4, 5.2, -1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('more', 46.14), 0.08, 0.15]]}, focusOn: () => V(TE, [0, 1.55, 0.8]), fade: 0});
S(T.pa, T.mo, TE, 'field', (t, k) => {
  const h = at_('again', 46.9); urn(t, TE, [0.5, 0, 0], {face: 'happy', s: 0.95, flow: t > h + 0.12 ? 1 : 0}); place(vis, TE, [-0.9, 0, 0.3]); L.act(vis, {face: 'tired', reach: V(TE, [-0.05, 2.3, 0.4]), tilt: -7}); if (t < h + 0.05) coin(1, TE, [0.1 + 0.35 * at(t, T.pa, h), 2.55 + 0.5 * Math.sin(PI * at(t, T.pa, h)) + 0.15, 0.2], 0.36, t * 5, 'sad');
  view(TE, [-0.05, 1.75, 0.3, 7.6, -4, 3], [-0.05, 1.7, 0.3, 7.0, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('again', 46.9), 0.07, 0.15]]}, focusOn: () => V(TE, [0.1, 1.6, 0.5]), fade: 0});
// 20. "The modern version came" / "in 1883." / "It sold postcards."
S(T.mo, T.in, LN, 'cool', (t, k) => {
  const x = -1.9 + 1.15 * ease(k); place(gent, LN, [x, 0.05 * Math.abs(Math.sin(t * 9)), 0.4]); L.act(gent, {face: 'happy', walk: k < 0.9 ? t * 9 : undefined, tilt: 4}); PMF.material.map = PF.side; wisps(t, V(LN, [-2.4, 0.2, -1.6]), 12, 2.6, '#f0f4f8', 1.3, 1.4);
  view(LN, [0, 2.3, -0.5, 10.4, -7, 3], [0, 2.1, -0.5, 9.0, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('modern', 47.68), 0.05, 0.2]]}, focusOn: () => V(LN, [0, 1.9, 0]), whipIn: 1, ...MSUN});
S(T.in, T.ps, LN, 'cool', (t, k) => {
  place(gent, LN, [-0.75, 0, 0.4]); const h = at_('1883', 48.59) + 0.35; PMF.material.map = PF[t > h ? 'grin' : 'happy']; L.act(gent, {face: 'happy', reach: V(LN, [-0.1, 1.9, 0.5]), tilt: 5 * Math.sin(t * 5)}); if (t < h) coin(0, LN, [0.0 + 0.5 * at(t, h - 0.3, h), 2.0, 0.55], 0.34, t * 4, 'happy'); sparks(t, V(LN, [0.6, 2.0, 0.6]), h, 8, 1.2);
  view(LN, [0.1, 1.75, 0, 7.8, 5, 3], [0.1, 1.7, 0, 7.0, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('1883'), 0.07, 0.2]]}, focusOn: () => V(LN, [0.1, 1.6, 0.2]), fade: 0, ...MSUN});
S(T.ps, T.ae, LN, 'cool', (t, k) => {
  const h = at_('postcards', 49.99), u = ease(at(t, h - 0.2, h + 0.15)); PMF.material.map = PF.happy; place(gent, LN, [-0.95, 0, 0.3]); if (u > 0) hold(CARD, LN, [0.45 - 0.35 * u, 0.9 + 1.35 * u, 0.3 + 0.9 * u], 0.25 * (1 - u) + 0.04 * Math.sin(t * 5), 0.5 + 0.55 * u); L.act(gent, {face: u > 0.5 ? 'happy' : 'shock', reach: V(LN, [-0.5, 1.9 * u + 1.2 * (1 - u), 1.0]), tilt: 5});
  view(LN, [0, 1.85, 0.2, 7.2, -5, 3], [0, 1.9, 0.2, 6.6, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('postcards'), 0.08, 0.2]]}, focusOn: () => V(LN, [0, 1.8, 0.5]), fade: 0, ...MSUN});
// 21. "Ancient engineers." / "Masters of small change."
S(T.ae, T.ma, WS, 'room', (t, k) => {
  brd(WS, [0.5, 0, -1.3], 'change', 1.05); place(hero, WS, [-1.0, 0, 0.1]); L.act(hero, {face: 'smirk', reach: V(WS, [-0.45, 2.1, -0.3]), tilt: 5 * Math.sin(t * 6)}); hold(DUCK, WS, [1.3, 0, 0.9], 0, 1.0);
  view(WS, [0.1, 2.1, 0, 8.2, 6, 3], [0.1, 2.15, 0, 7.6, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('engineers', 51.25), 0.06, 0.2]]}, focusOn: () => V(WS, [0.1, 2.0, -0.5]), whipIn: -1});
S(T.ma, T.sn, WS, 'room', (t, k) => {
  const h = at_('small', 52.8); urn(t, WS, [0.65, 0, 0], {face: 'grin', s: 0.95, rz: 0.03 * Math.sin(t * 9)}); place(hero, WS, [-0.95, 0.12 * Math.abs(Math.sin(t * 9)) * (t > h ? 1 : 0), 0.3]); L.act(hero, {face: 'happy', wave: 14 + 12 * Math.sin(t * 12), tilt: 5 * Math.sin(t * 7)}); coinRain(t, V(WS, [0, 0, 1.5]), T.ma + 0.15, 90); pile(V(WS, [-0.1, 0, 1.5]), Math.floor(60 * at(t, T.ma + 0.6, T.sn)), 1.3, 0.9);
  view(WS, [0, 1.75, 0, 8.0, -5, 3], [0, 1.7, 0, 7.2, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('small'), 0.08, 0.2]]}, focusOn: () => V(WS, [0, 1.5, 0.4]), fade: 0});
// 22. "So next time a machine" / "eats your coin," / "remember..."
S(T.sn, T.ea, OF, 'cool', (t, k) => {
  hold(VM, OF, [0.75, 0, -0.6]); VMF.material.map = PF[t > at_('machine', 54.53) ? 'grin' : 'side']; place(mod, OF, [-1.05, 0, 0.3]); const u = at(t, T.sn, at_('machine', 54.53)); L.act(mod, {face: 'happy', reach: V(OF, [-0.4 + 1.5 * u, 1.9, 0.5]), lean: 5 * u}); if (u < 0.98) coin(0, OF, [-0.25 + 1.55 * u, 2.02, 0.5], 0.3, 0, 'happy');
  view(OF, [0.05, 1.9, 0, 8.4, 6, 3], [0.05, 1.85, 0, 7.6, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('machine', 54.53), 0.06, 0.2]]}, focusOn: () => V(OF, [0.1, 1.8, 0.2]), whipIn: 1, ...MSUN});
S(T.ea, T.re, OF, 'cool', (t, k) => {
  const w = Math.sin(t * 21); hold(VM, OF, [0.75, 0, -0.6], 0.035 * w); VMF.material.map = PF.smug; place(mod, OF, [-0.95, 0, 0.35]); L.act(mod, {face: 'angry', reach: V(OF, [-0.15 + 0.06 * w, 1.75, 0.3]), reachL: V(OF, [-0.25 + 0.06 * w, 1.25, 0.5]), lean: 5 + 5 * w}); DROPS(t, V(OF, [-0.95, 1.9, 0.5]), 8, 0.35);
  view(OF, [0, 1.85, 0, 7.8, -5, 3], [0, 1.9, 0, 7.0, 1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('coin', 55.23), 0.07, 0.15]]}, focusOn: () => V(OF, [0, 1.7, 0.2]), fade: 0, ...MSUN});
S(T.re, SEC, HK, 'field', (t, k) => {
  const w = 0.05 * Math.sin(t * 34) * k; BIG.rotation.z = w * 0.6; BIG.position.x = HK[0] + w; BIG.position.y = 0.12 * Math.abs(Math.sin(t * 17)) * k; BIGF.material.map = PF[k > 0.5 ? 'strong' : 'smug']; dustAt(t * 1.4, V(HK, [0, 0, 1.2]), 10, 1.5 * k + 0.05, 3); for (let i = 0; i < 6; i++) peg(i + 1, HK, [[-2.9, -2.1, 2.2, 3.0, -3.3, 3.4][i], 0.1 * k * Math.abs(Math.sin(t * 12 + i)), [1.9, 2.8, 2.7, 1.8, 3.2, 3.2][i]], {s: 1.5, ry: i < 2 ? 0.4 : -0.4}); coin(0, HK, [1.99, 5.0 + 1.6 * (1 - Math.min(1, 2.5 * k)), 0.7], 0.6, t * 4, 'happy'); if (k > 0.42) COIN[0].position.y = HIDE;
  view(HK, [0, 4.7, 0, 18.0, 6, 1], [0, 4.6, 0, 17.5, -7, 1], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(HK, [0, 5.4, 0.3]), whipIn: 1, ...MSUN});
