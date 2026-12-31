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
const c = (w, near) => wn(w, near) - 0.12, at_ = (w, near) => wn(w, near);
const T = {li: c('Like', 2.15), ol: c('Older', 3.15), bu: c('burning', 4.23), so: c('So', 5.15), gl: c('glowed', 6.55), sm: c('And', 8.15), ra: c('Rain', 9.03), no: c('No', 9.75), tr: c('And', 10.91), wh: c('while', 12.35), th: c('Then', 14.41), nr: c('with', 15.09), yo: c('You', 17.11), em: c('The', 18.85), in: c('In', 20.63), be: c('Because', 22.79), bt: c('But', 25.01), fi: c('make', 25.95), he: c("Here's", 27.81), lg: c("it's", 28.77), ins: c('Inside', 30.23), ke: c('A', 32.51), ag: c('against', 33.49), cl: c('Click', 34.99), li2: c('A', 36.53), on: c('presses', 37.21), pu: c('Pull', 39.03), sp: c('the', 39.91), sk: c('Sparks', 40.93), ba: c('Bang', 42.21), yr: c('Your', 42.91), it: c('It', 44.29), lo: c('Lose', 46.51), co: c('Congratulations', 47.31), yw: c('You', 48.33), rn: c('Renaissance', 49.43) - 0.05, ma: c('Masters', 50.83), sb: c('So', 52.73), re: c('remember', 53.99)};
const HG = 1.3;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const shake = (t, t0, a = 0.07) => { const l = t - t0; return l < 0 ? 0 : a * Math.sin(l * 70) * Math.exp(-l * 7); };
const arrow = (k, o, p, rz, s) => hold(ARW[k], o, p, rz, s);

const pens = (t, n = 4, z = -2.6) => PEN.slice(0, n).forEach((g, i) => { hold(g, TY, [-2.4 + i * 1.6, 0.12 * Math.abs(Math.sin(t * 9 + i)), z], 0.06 * Math.sin(t * 9 + i), 1.05); });
const benchGun = (t, st = {}, x = -0.35) => gun(0, WK, [x, BENCH + 0.72, 0.75], {s: 0.42, ...st});
// 1. HOOK (expectation): a wind-up gun marches across the toy room.
S(0, HG, TY, 'cool', (t, k) => {
  const x = -1.3 + 2.4 * k; pens(t, 4); PEN.forEach(g => { g.userData.f.material.map = PF.shock; }); gun(0, TY, [x, 0.9 + 0.16 * Math.abs(Math.sin(t * 11)), 0.4], {s: 0.64, ry: -0.22, rz: 0.1 * Math.sin(t * 11), face: 'happy', k: t * 16, walk: t * 11}); dustAt(t, V(TY, [x - 1.4, 0, 0.6]), 6, 0.7, 0.6);
  view(TY, [-0.5, 1.7, 0, 10.8, -8, 5], [0.7, 1.8, 0, 9.8, 4, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onG(0, 1.5, 0.6, 0.6), fade: 0, sun: [3, 8, 12]});
// 2. HOOK (reality): a man fights with a tiny key while the gun waits.
S(HG, T.li, WK, 'room', (t, k) => {
  const a = 0.5 + 0.35 * Math.sin(t * 9); benchGun(t, {face: 'bored', sp: a}); const h = onG(0, 0.15 - Math.sin(a) * 1.25, 0.24 + Math.cos(a) * 1.25, 1.2); place(smith, WK, [-0.95, 0.66, -0.4]); L.act(smith, {face: 'angry', reach: h, lean: 5 * Math.sin(t * 9), tilt: 6 * Math.sin(t * 9)}); DROPS(t, V(WK, [-1.1, 1.85, 0]), 8, 0.35);
  view(WK, [-0.1, 1.6, 0.4, 7.4, 7, 4], [-0.1, 1.6, 0.4, 6.6, -3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('winding', 0.89) + 0.45, 0.06, 0.2]]}, focusOn: () => V(WK, [-0.1, 1.6, 0.8]), whipIn: 1, fade: 0});
// 3. "Like a toy."
S(T.li, T.ol, TY, 'cool', (t, k) => {
  const h = at_('toy', 2.43), l = t - h, u = ease(at(t, h, h + 0.3)); pens(t, 4); gun(0, TY, [0.3 - 0.9 * u, 0.9 + 0.9 * u * (1 - u) * 2 + 0.1 * u, 0.5], {s: 0.6, ry: -0.2, rz: 0.55 * u + 0.05 * Math.sin(t * 13), face: l > 0 ? 'hit' : 'happy', k: t * 18, walk: t * 14}); PEN[3].position.y = -0.1 + 0.3 * u; if (u > 0) hold(PEN[3], TY, [2.6 + 0.5 * u, 0.15, 0.2], -1.45 * u, 1.05); sparks(t, V(TY, [1.9, 1.7, 1.0]), h, 8, 1.4);
  view(TY, [0.3, 1.9, 0, 10.2, 6, 5], [0.3, 1.9, 0, 9.4, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('toy', 2.43), 0.08, 0.2]]}, focusOn: () => onG(0, 1.2, 0.6, 0.6), whipIn: -1, sun: [3, 8, 12]});
// 4. "Older guns were lit" / "with a burning rope."
S(T.ol, T.bu, FD, 'field', (t, k) => {
  place(musk, FD, [-0.6, 0, 0.4]); old(FD, [0.3, 1.25, 0.75], 0.22 + 0.03 * Math.sin(t * 6), t, {s: 1.05}); L.act(musk, {face: 'smirk', reach: V(FD, [0.05, 1.15, 0.8]), reachL: V(FD, [-0.75, 1.0, 0.8]), tilt: 3 * Math.sin(t * 5)});
  view(FD, [0.05, 1.5, 0.4, 6.8, 9, 3], [0.05, 1.5, 0.4, 6.0, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('lit', 3.85), 0.05, 0.2]]}, focusOn: () => V(FD, [0.0, 1.4, 0.8]), whipIn: 1});
S(T.bu, T.so, FD, 'field', (t, k) => {
  old(FD, [-0.35, 1.3, 0.75], 0.12, t, {s: 1.9, lit: 1.3}); place(musk, FD, [-0.95, 0.42, 0.1]); L.act(musk, {face: t > at_('rope', 4.51) ? 'shock' : 'smirk', tilt: -4}); 
  view(FD, [-0.1, 1.75, 0.7, 5.6, -7, 3], [-0.1, 1.85, 0.7, 4.8, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rope', 4.51), 0.08, 0.2]]}, focusOn: () => onO(0.22, 0.45, 0.2), fade: 0});
// 5. "So every secret ambush" / "glowed in the dark."
S(T.so, T.gl, NF, 'night', (t, k) => {
  MOONF.position.set(...V(NF, [1.7, 4.6, -7])); MOONF.quaternion.copy(camera.quaternion); place(musk, NF, [0, -0.12 + 0.05 * Math.sin(t * 5), 0.1]); L.act(musk, {face: 'smirk', tilt: 7 * Math.sin(t * 4)});
  view(NF, [0, 1.7, 0.4, 8.2, -9, 4], [0, 1.5, 0.4, 6.6, 0, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('secret', 5.71), 0.05, 0.2]]}, focusOn: () => V(NF, [0, 1.4, 0.2]), whipIn: -1});
S(T.gl, T.sm, NF, 'night', (t, k) => {
  const B = [[0, 1.42, 1.0, 1.5], [-3.0, 1.35, -1.0, 1.2], [3.0, 1.35, -0.8, 1.2], [-1.4, 1.25, -3.0, 1.1], [1.6, 1.25, -3.1, 1.1]]; MOONF.position.set(...V(NF, [0.4, 5.6, -7])); MOONF.quaternion.copy(camera.quaternion);
  place(musk, NF, [0, -0.12, 0.1]); L.act(musk, {face: t > at_('dark', 7.35) ? 'shock' : 'smirk', reach: V(NF, [0.42, 1.55, 0.6]), tilt: 5 * Math.sin(t * 5)}); [[-3, -2.4], [3, -2.2], [-1.4, -4.4], [1.6, -4.5]].forEach(([x, z], i) => peg(i + 3, NF, [x, 0.25, z], {s: 1.5, rz: 0.08 * Math.sin(t * 6 + i), c: TUNIC[i + 1]}));
  B.forEach(([x, y, z, s], i) => { const u = popU(t, at_('glowed', 6.55) + i * 0.11); if (u > 0.01) { ember(i, V(NF, [x + 0.42, y + 0.22, z]), s * u, t); ember(i + 5, V(NF, [x + 0.42, y + 0.22, z + 0.02]), s * u * 0.45, t); } });
  view(NF, [0.1, 1.9, 0, 10.6, 4, 5], [0.1, 1.9, 0, 11.6, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('glowed', 6.55), 0.07, 0.2]]}, focusOn: () => V(NF, [0.2, 1.6, 0.5]), fade: 0});
// 6. "And smelled."
S(T.sm, T.ra, NF, 'night', (t, k) => {
  const r = t > at_('smelled', 8.47); place(musk, NF, [-0.45, -0.08, 0.1]); L.act(musk, {face: r ? 'down' : 'smirk', tilt: r ? -9 : 0}); ember(0, V(NF, [0.35, 1.5, 0.9]), 0.8, t); wisps(t * 0.8, V(NF, [0.35, 1.45, 0.9]), 14, 1.9, '#b8e07a', 1.1, 0.6); peg(4, NF, [1.05, 0.45 + (r ? 0.05 * Math.abs(Math.sin(t * 14)) : 0), 0.2], {s: 1.5, ry: -0.3, rz: r ? -0.3 : 0, c: TUNIC[2]});
  view(NF, [0.2, 1.55, 0.4, 6.2, -5, 3], [0.2, 1.6, 0.4, 5.6, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('smelled', 8.47), 0.08, 0.2]]}, focusOn: () => V(NF, [0.1, 1.5, 0.5]), fade: 0});
// 7. "Rain?" / "No gun today."
S(T.ra, T.no, FD, 'cool', (t, k) => {
  rain(t, FD); PUD.forEach(m => { m.position.y = 0.03; }); hold(NCL, FD, [0.3, 3.75, -0.6], 0, 1.0); NCF.material.map = PF.smug; place(musk, FD, [-0.55, 0, 0.3]); old(FD, [0.35, 1.2, 0.65], 0.2, t, {s: 1.05, lit: 1}); L.act(musk, {face: 'shock', reach: V(FD, [0.1, 1.1, 0.7]), reachL: V(FD, [-0.7, 0.95, 0.7])});
  view(FD, [0.1, 2.25, 0, 8.6, 6, 3], [0.1, 2.15, 0, 7.8, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Rain', 9.03), 0.07, 0.2]]}, focusOn: () => V(FD, [0.1, 2.0, 0.4]), whipIn: 1});
S(T.no, T.tr, FD, 'cool', (t, k) => {
  rain(t, FD); PUD.forEach(m => { m.position.y = 0.03; }); hold(NCL, FD, [0.2, 3.6 + 0.05 * Math.sin(t * 5), -0.6], 0, 1.0); NCF.material.map = PF.happy; const u = ease(at(t, at_('gun', 9.97), at_('today', 10.19) + 0.2)); place(musk, FD, [-0.55, 0, 0.3]); old(FD, [0.35, 1.2 - 0.25 * u, 0.65], 0.2 - 0.8 * u, t, {s: 1.05, lit: 0}); const e = onO(0.22, 0.5, 0.2); if (t < at_('gun', 9.97) + 0.5) wisps(t, e, 10, 1.0, '#d8dce4', 0.55, 0.12); L.act(musk, {face: 'down', reach: V(FD, [0.1, 1.12 - 0.25 * u, 0.7]), reachL: V(FD, [-0.7, 0.95, 0.7]), tilt: -8 * u}); DROPS(t, V(FD, [-0.55, 1.75, 0.5]), 8, 0.4);
  view(FD, [0.1, 2.15, 0, 7.8, -4, 3], [0.1, 2.1, 0, 7.0, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('today', 10.19), 0.06, 0.2]]}, focusOn: () => V(FD, [0.1, 1.9, 0.4]), fade: 0});
// 8. "And try steering a horse" / "while babysitting a fire."
const ride = (t, x, st) => { const b = 0.1 * Math.abs(Math.sin(t * 9)); hold(HORSE, FD, [x, b, -0.35], 0.05 * Math.sin(t * 9), 1.05); HLEG.forEach((l, i) => { l.rotation.z = 0.55 * Math.sin(t * 10 + [0, PI, PI, 0][i]); }); place(rider, FD, [x - 0.1, 0.72 + b, -0.35]); L.act(rider, st); return b; };
S(T.tr, T.wh, FD, 'field', (t, k) => {
  const x = -1.2 + 2.0 * k, b = 0.1 * Math.abs(Math.sin(t * 9)); old(FD, [x - 0.2, 2.0 + b, 0.35], 0.3 + 0.25 * Math.sin(t * 7), t, {s: 0.95}); ride(t, x, {face: 'shock', reach: V(FD, [x + 0.65, 1.75 + b, 0.1]), reachL: V(FD, [x - 0.55, 1.75 + b, 0.3]), lean: 7 * Math.sin(t * 7)}); dustAt(t, V(FD, [x - 1.3, 0, 0.2]), 8, 0.8, 0.8);
  view(FD, [x * 0.8, 1.75, -0.2, 8.8, 8, 4], [x * 0.8, 1.75, -0.2, 8.0, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('horse', 12.07), 0.06, 0.2]]}, focusOn: () => [HORSE.position.x, 1.8, 0], whipIn: -1});
S(T.wh, T.th, FD, 'field', (t, k) => {
  const x = 0.35, b = 0.1 * Math.abs(Math.sin(t * 9)), r = t > at_('fire', 13.45) - 0.1; old(FD, [x - 0.55, 1.95 + b, 0.35], 2.7 + 0.15 * Math.sin(t * 8), t, {s: 0.95, lit: 0}); ride(t, x, {face: r ? 'shock' : 'tired', reach: V(FD, [x + 0.65, 1.75 + b, 0.1]), reachL: V(FD, [x - 0.65, 1.95 + b, 0.35]), lean: 5 * Math.sin(t * 8), tilt: 10 * Math.sin(t * 5)}); const tl = V(FD, [x - 1.3, 0.75 + b, 0.05]); ember(0, onO(0.22, 0.47, 0.25), 0.9, t); if (r) { flame(1, tl, 0.6, t); flame(2, [tl[0] - 0.16, tl[1] - 0.2, tl[2] + 0.05], 0.42, t); } wisps(t, [tl[0], tl[1] + 0.3, tl[2]], r ? 9 : 4, 1.6, '#e0dcd8', 0.6, 0.25);
  view(FD, [0.05, 1.7, -0.2, 7.8, -6, 4], [0.0, 1.7, -0.2, 7.2, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('fire', 13.45), 0.08, 0.2]]}, focusOn: () => V(FD, [0.2, 1.8, 0]), fade: 0});
// 9. "Then came a gun" / "with no rope, and no flame."
S(T.th, T.nr, WK, 'room', (t, k) => {
  hold(CUSH, WK, [0, BENCH, 0.6]); const u = ease(at(t, T.th - 0.05, at_('gun', 14.95))); gun(0, WK, [-0.35, BENCH + 1.05 + 1.6 * (1 - u), 0.75], {s: 0.45, face: 'smug', rz: 0.04 * Math.sin(t * 6)}); place(smith, WK, [-1.25, 0.62, -0.5]); L.act(smith, {face: 'happy', reach: V(WK, [-1.1, 1.75, -0.1]), tilt: 5}); sparks(t, V(WK, [0, 1.8, 1.1]), at_('gun', 14.95), 10, 1.8);
  view(WK, [0, 1.95, 0.4, 7.8, 8, 3], [0, 1.85, 0.4, 7.0, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('gun', 14.95), 0.07, 0.2]]}, focusOn: () => onG(0, 1, 0.3, 0.6), whipIn: 1});
S(T.nr, T.yo, WK, 'room', (t, k) => {
  hold(CUSH, WK, [0, BENCH, 0.6]); gun(0, WK, [-0.35, BENCH + 1.05, 0.75], {s: 0.45, face: t > at_('flame', 16.35) ? 'happy' : 'smug', rz: 0.04 * Math.sin(t * 6), ry: 0.12 * Math.sin(t * 2)}); [at_('rope', 15.59) - 0.1, at_('flame', 16.35) - 0.1].forEach((h, i) => { const u = popU(t, h); if (u > 0.01) mark(NOX[i], WK, [i ? 0.78 : -0.78, 2.95 + 0.05 * Math.sin(t * 5 + i), 0.9], u * 1.15); });
  view(WK, [0, 2.0, 0.4, 7.0, -5, 3], [0, 2.1, 0.4, 6.4, 4, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rope', 15.59), 0.05, 0.2], [at_('flame', 16.35), 0.06, 0.2]]}, focusOn: () => onG(0, 1, 0.3, 0.6), fade: 0});
// 10. "You could hide it under your coat."
S(T.yo, T.em, FD, 'dawn', (t, k) => {
  const h = at_('hide', 17.37), u = ease(at(t, h, at_('under', 17.79) + 0.1)); place(band, FD, [0, 0, 0.3]); const gx = -0.05 - 0.2 * u; gun(0, FD, [gx, 1.35 - 0.35 * u, 0.75 - 1.0 * u], {s: 0.3, rz: 0.05 + 0.35 * u, face: u > 0.8 ? 'side' : 'happy'}); L.act(band, {face: 'smirk', reach: u < 0.5 ? V(FD, [0.25, 1.3, 0.8]) : undefined, reachL: u < 0.5 ? V(FD, [-0.4, 1.15, 0.8]) : undefined, wave: u >= 0.5 && t > at_('coat', 18.19) ? 60 + 25 * Math.sin(t * 9) : undefined, tilt: u > 0.8 ? 8 * Math.sin(t * 5) : 0}); if (u > 0.5) { hold(CLOAK, FD, [-0.02, 0, 0.36]); }
  view(FD, [0.05, 1.5, 0.3, 6.6, 7, 3], [0.05, 1.5, 0.3, 5.8, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('coat', 18.19), 0.07, 0.2]]}, focusOn: () => V(FD, [0, 1.4, 0.4]), whipIn: -1});
// 11. "The Emperor hated that." / "In 1517, he banned it."
S(T.em, T.in, PL, 'room', (t, k) => {
  const r = t > at_('hated', 19.37) - 0.05; place(emp, PL, [0, 0.3, 0.2]); L.act(emp, {face: r ? 'angry' : 'shock', wave: r ? 30 + 26 * Math.sin(t * 15) : undefined, tilt: r ? 5 * Math.sin(t * 21) : 0}); if (r) wisps(t, V(PL, [0, 2.1, 0.3]), 10, 1.4, '#ffffff', 0.6, 0.55); for (let i = 0; i < 4; i++) peg(i + 2, PL, [[-2.1, -1.3, 1.4, 2.1][i], 0.06 * Math.abs(Math.sin(t * 9 + i)), [0.2, 1.1, 1.1, 0.2][i]], {s: 1.35, ry: i < 2 ? 0.5 : -0.5, rz: r ? (i < 2 ? 0.25 : -0.25) : 0, c: TUNIC[(i * 3 + 1) % 9]});
  view(PL, [0, 1.95, 0, 9.0, -8, 4], [0, 1.85, 0, 7.4, 2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('hated', 19.37), 0.08, 0.2]]}, focusOn: () => V(PL, [0, 1.8, 0.3]), whipIn: 1, sun: [3, 8, 12]});
S(T.in, T.be, PL, 'room', (t, k) => {
  const h = at_('banned', 22.03) - 0.05, u = ease(at(t, at_('1517', 20.73), at_('1517', 20.73) + 0.35)), j = shake(t, h, 0.09); brd(PL, [0.55, -4.2 * (1 - u) + 0.0, 0.4], 'ban', 1.0); place(emp, PL, [-1.45, 0, 1.15]); L.act(emp, {face: t > h ? 'happy' : 'angry', reach: V(PL, [-0.75, 1.5 + 0.3 * at(t, h - 0.3, h), 1.2]), tilt: 4 * Math.sin(t * 7)}); if (t > h) dustAt(t * 1.4, V(PL, [0.5, 1.2, 0.9]), 8, 0.6, 1.2);
  view(PL, [-0.1 + j, 2.15 + j, 0.4, 8.6, 6, 3], [-0.1, 2.15, 0.4, 7.8, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('banned'), 0.08, 0.2]]}, focusOn: () => V(PL, [0, 2.1, 0.8]), fade: 0, sun: [3, 8, 12]});
// 12. "Because bandits love paperwork."
S(T.be, T.bt, FD, 'dawn', (t, k) => {
  const h = at_('love', 23.57); brd(FD, [0.75, 0, -0.5], 'ban', 0.95); place(band, FD, [-0.85, 0, 0.55]); gun(0, FD, [-1.05, 0.95, 0.15], {s: 0.29, rz: 0.4, face: 'side'}); hold(CLOAK, FD, [-0.87, 0, 0.6]); hold(SCROLL, FD, [-0.25, 1.05, 0.95], 0.08 * Math.sin(t * 4), 0.75); L.act(band, {face: t > h ? 'happy' : 'smirk', reach: V(FD, [-0.45, 0.98, 1.0]), tilt: t > h ? 9 * Math.sin(t * 9) : -4});
  view(FD, [0.05, 1.85, 0, 7.9, -7, 3], [0.05, 1.8, 0, 7.1, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('paperwork', 23.99), 0.07, 0.2]]}, focusOn: () => V(FD, [-0.3, 1.6, 0.5]), whipIn: -1});
// 13. "But how does a gun" / "make fire from nothing?"
S(T.bt, T.fi, WK, 'room', (t, k) => {
  hold(CUSH, WK, [0, BENCH, 0.6]); gun(0, WK, [-0.35, BENCH + 1.05, 0.75], {s: 0.45, face: 'smug', rz: 0.03 * Math.sin(t * 5)}); place(smith, WK, [-1.25, 0.62, -0.5]); L.act(smith, {face: 'smirk', tilt: 6 * Math.sin(t * 4)}); QS.forEach((q, i) => { const u = popU(t, at_('how', 25.11) + i * 0.15); if (u > 0.01) mark(q, WK, [-0.95 + i * 0.75, 2.85 + 0.25 * (i % 2) + 0.08 * Math.sin(t * 6 + i), 0.9], u * 1.5); });
  view(WK, [0, 1.9, 0.4, 7.8, -7, 3], [0, 1.95, 0.4, 7.0, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('how', 25.11), 0.06, 0.2]]}, focusOn: () => onG(0, 1, 0.3, 0.6), whipIn: 1});
S(T.fi, T.he, WK, 'room', (t, k) => {
  hold(CUSH, WK, [0, BENCH, 0.6]); const n = at_('nothing', 26.9); gun(0, WK, [-0.35, BENCH + 1.05, 0.75], {s: 0.45, face: t > n ? 'smug' : 'side', rz: 0.03 * Math.sin(t * 5), dog: 0.5 + 0.5 * Math.sin(t * 5)}); const f = at(t, at_('fire', 26.21) - 0.1, at_('fire', 26.21) + 0.1) * (1 - at(t, n, n + 0.12)); const p = onG(0, 0.9, 1.25, 0.6); if (f > 0) flame(0, p, 1.0 * f, t); if (t > n) { wisps(t, p, 7, 0.9, '#ffffff', 0.5, 0.15); mark(QS[0], WK, [0.1, 3.0, 0.9], 2.2 * popU(t, n + 0.1)); }
  view(WK, [0.0, 1.95, 0.7, 6.0, 7, 3], [0.0, 2.05, 0.7, 5.4, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('nothing', 26.9), 0.08, 0.2]]}, focusOn: () => onG(0, 0.8, 0.5, 0.6), fade: 0});
// 14. "Here's the trick:" / "it's a giant lighter."
S(T.he, T.lg, WK, 'room', (t, k) => {
  place(smith, WK, [0, 0.6, -0.4]); L.act(smith, {face: 'happy', wave: 8 + 6 * Math.sin(t * 12), tilt: 4 * Math.sin(t * 6)}); benchGun(t, {s: 0.3, face: 'smug'}, -0.2); GUN[0].position.y = BENCH + 0.54; const u = popU(t, at_('trick', 28.21) - 0.05); if (u > 0.01) mark(BULB, WK, [0, 3.0, 0.1], 1.5 * u);
  view(WK, [0, 1.75, 0, 6.6, -6, 3], [0, 1.75, 0, 5.8, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('trick', 28.21), 0.08, 0.2]]}, focusOn: () => V(WK, [0, 1.6, 0]), whipIn: -1});
S(T.lg, T.ins, WK, 'room', (t, k) => {
  const h = at_('lighter', 29.45), u = popU(t, h - 0.15, 0.22), a = 1 - at(t, h - 0.2, h - 0.08); if (a > 0) benchGun(t, {s: 0.45, face: 'smug', rz: 0.12 * Math.sin(t * 30)}, -0.35); GUN[0].position.y = a > 0 ? BENCH + 0.95 : HIDE; if (a <= 0) lighter(WK, [0, BENCH, 0.65], t, {s: 0.95 * u, face: 'happy', fl: at(t, h + 0.05, h + 0.2), rz: 0.05 * Math.sin(t * 8)}); if (Math.abs(t - h) < 0.45) dustAt(t * 1.8, V(WK, [0, 1.6, 1.1]), 12, 1.1, 1.2); place(smith, WK, [-1.25, 0.62, -0.5]); L.act(smith, {face: t > h ? 'happy' : 'smirk', reach: V(WK, [-1.1, 1.8, -0.1])});
  view(WK, [0, 2.1, 0.4, 7.2, 6, 3], [0, 2.35, 0.4, 6.8, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('lighter', 29.45), 0.08, 0.2]]}, focusOn: () => V(WK, [0, 2.0, 0.9]), fade: 0});
// 15. "Inside, a steel wheel with teeth."
S(T.ins, T.ke, MX, 'room', (t, k) => {
  const h = at_('teeth', 31.87); lock(t, {wa: -1.2 * (t - T.ins), w: 0, dog: 1, wf: t > h - 0.05 ? 'grin' : 'happy', sf: 'sleep', st: 'side'}); sparks(t, V(MX, [0.75, 2.6, 0.8]), h, 6, 0.9); const u = ease(at(t, T.ins, at_('wheel', 31.29)));
  view(MX, [0, 3.6 - 0.4 * u, 0, 15.5 - 5.0 * u, -8, 2], [0, 3.6 - 0.4 * u, 0, 15.5 - 5.6 * u, 4, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('teeth', 31.87), 0.09, 0.2]]}, focusOn: () => V(MX, [0, 3.1, 0.6]), whipIn: 1, sun: [4, 9, 12]});
// 16. "A key winds it" / "against a strong spring."
const wind = t => ease(at(t, at_('winds', 32.93) - 0.1, T.cl - 0.05)), KA = w => -0.3 + 4.4 * w;
S(T.ke, T.ag, MX, 'room', (t, k) => {
  const w = wind(t), a = KA(w); lock(t, {wa: a, w: 0.9 * w, dog: 1, key: a, sf: 'side', st: 'up'}); place(smith, MX, [-1.2, 0.95, 1.5]); hold(STOOL, MX, [-1.2, 0, 1.5]); const h = V(MX, [-Math.sin(a) * 1.6, 3.0 + Math.cos(a) * 1.6, 1.5]); L.act(smith, {face: 'angry', reach: h, lean: 6 * Math.sin(t * 8), tilt: 5 * Math.sin(t * 8)});
  view(MX, [-0.1, 3.3, 0, 13.2, 7, 2], [-0.1, 3.3, 0, 12.2, -2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('key', 32.65), 0.05, 0.2]]}, focusOn: () => V(MX, [-0.1, 3.1, 1]), whipIn: -1, sun: [4, 9, 12]});
S(T.ag, T.cl, MX, 'room', (t, k) => {
  const w = wind(t), a = KA(w); lock(t, {wa: a, w: 0.9 * w + 0.1 * Math.max(0, Math.sin(t * 24)) * w, dog: 1, key: a, sf: 'strong', st: 'side'}); DROPS(t, [MX[0] - 2.45, SCAP.position.y + 2.2, 0.5], 8, 0.4);
  view(MX, [-1.55, 3.0, 0, 9.8, -8, 2], [-1.55, 3.0, 0, 8.8, 2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('spring', 34.27), 0.07, 0.2]]}, focusOn: () => [MX[0] - 2.2, SCAP.position.y + 1.6, 0.5], fade: 0, sun: [4, 9, 12]});
// 17. "Click." / "Now it waits."
S(T.cl, T.li2, MX, 'room', (t, k) => {
  const h = at_('Click', 34.99), r = t > at_('waits', 35.79), j = shake(t, h, 0.07); lock(t, {wa: KA(1), w: 1, dog: 1, wf: r ? 'side' : 'happy', sf: 'strong', st: r ? 'side' : 'up', pin: 1 - at(t, h - 0.06, h)}); sparks(t, V(MX, [1.5, 2.35, 0.7]), h, 8, 0.8);
  view(MX, [0.1 + j, 3.1 + j, 0, 13.4, 5, 2], [0.1, 3.1, 0, 12.6, -2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('Click', 34.99), 0.09, 0.15]]}, focusOn: () => V(MX, [0, 3.0, 0.6]), whipIn: 1, sun: [4, 9, 12]});
// 18. "A little arm" / "presses a stone onto the wheel."
S(T.li2, T.on, MX, 'room', (t, k) => {
  const u = 0.2 * ease(at(t, at_('arm', 36.91), T.on)); lock(t, {wa: KA(1), w: 1, dog: 1 - u, wf: 'up', st: 'shock', pin: 0}); arrow(0, MX, [1.55, 5.35 + 0.15 * Math.sin(t * 11), 1.1], PI, 0.5 * popU(t, at_('arm', 36.91) - 0.1));
  view(MX, [1.2, 4.1, 0, 12.0, -6, 2], [1.0, 4.1, 0, 11.2, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('arm', 36.91), 0.06, 0.2]]}, focusOn: () => V(MX, [1.5, 4.2, 0.5]), whipIn: -1, sun: [4, 9, 12]});
S(T.on, T.pu, MX, 'room', (t, k) => {
  const h = at_('wheel', 38.49), u = 0.2 + 0.8 * ease(at(t, at_('stone', 37.69), h)), r = t > h; lock(t, {wa: KA(1), w: 1, dog: 1 - u, wf: r ? 'grin' : 'up', st: r ? 'hit' : 'scared', pin: 0}); sparks(t, V(MX, [0, 4.4, 0.8]), h, 8, 1.0);
  view(MX, [0.4, 4.0, 0, 10.6, 6, 2], [0.2, 3.9, 0, 9.6, -3, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('wheel', 38.49), 0.09, 0.2]]}, focusOn: () => V(MX, [0.2, 3.9, 0.6]), fade: 0, sun: [4, 9, 12]});
// 19. "Pull the trigger," / "the wheel spins."
S(T.pu, T.sp, MX, 'room', (t, k) => {
  const h = at_('trigger', 39.35), u = ease(at(t, h, h + 0.35)); lock(t, {wa: KA(1), w: 1, dog: 0, wf: 'shock', st: 'scared', pull: u, pin: at(t, h + 0.25, h + 0.4)}); hold(STOOL, MX, [2.55, 0, 1.2]); place(smith, MX, [2.55, 0.95, 1.2]); L.act(smith, {face: 'happy', reachL: V(MX, [1.75 - 0.15 * u, 0.95, 0.9]), tilt: -6 * u});
  view(MX, [1.0, 2.8, 0, 11.6, -5, 3], [1.0, 2.7, 0, 10.8, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('trigger', 39.35), 0.08, 0.2]]}, focusOn: () => V(MX, [1.4, 2.2, 0.8]), whipIn: 1, sun: [4, 9, 12]});
const SP = t => { const l = Math.max(0, t - T.sp - 0.08); return KA(1) + 22 * l; };
S(T.sp, T.sk, MX, 'room', (t, k) => {
  const l = t - T.sp; lock(t, {wa: SP(t), w: Math.max(0, 1 - l * 1.1), dog: 0, wf: 'hit', wfr: 0.25 * Math.sin(t * 30), sf: 'happy', st: 'hit'}); const j = 0.03 * Math.sin(t * 60); MST.position.y = 1.1 + 0.05 * Math.sin(t * 70); spray(t, V(MX, [-0.3, 4.3, 0.5]), T.sp + 0.1, T.sk + 0.2, PI * 0.85, {n: 70, v: 5, s: 0.7});
  view(MX, [0.1 + j, 3.7, 0, 10.8, -3, 2], [0 + j, 3.8, 0, 9.8, 4, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('spins', 40.15), 0.07, 0.2]]}, focusOn: () => V(MX, [0, 3.7, 0.6]), fade: 0, sun: [4, 9, 12]});
// 20. "Sparks hit the powder." / "Bang."
S(T.sk, T.ba, MX, 'room', (t, k) => {
  const h = at_('powder', 41.61); lock(t, {wa: SP(t), w: 0, dog: 0, wf: 'happy', sf: 'happy', st: 'hit'}); spray(t, V(MX, [-0.3, 4.35, 0.5]), T.sk - 0.3, T.ba, PI * 0.93, {n: 110, v: 4.4, s: 0.8, spread: 0.6}); if (t > h) { const u = at(t, h, h + 0.3); for (let i = 0; i < 5; i++) flame(i, V(MX, [-1.85 + i * 0.22, 4.35, 0.5 + 0.05 * i]), (0.9 + 0.5 * (i % 2)) * u * 1.5, t); wisps(t, V(MX, [-1.45, 5.4, 0.6]), 12, 2.0, '#f4f0ea', 1.2, 0.6); }
  view(MX, [-0.8, 4.2, 0, 9.6, 5, 2], [-0.95, 4.4, 0, 8.4, -2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('powder', 41.61), 0.09, 0.2]]}, focusOn: () => V(MX, [-1.1, 4.4, 0.6]), fade: 0, sun: [4, 9, 12]});
S(T.ba, T.yr, FD, 'field', (t, k) => {
  const h = T.ba + 0.05, l = t - h, u = Math.exp(-Math.max(0, l) * 5) * (l > 0 ? 1 : 0), j = shake(t, h, 0.09); hold(STAND, FD, [-1.35, 0, 0.3]); gun(0, FD, [-1.55 - 0.35 * u, 1.55, 0.35], {s: 0.36, rz: 0.22 * u, face: l > 0 ? 'happy' : 'smug', wa: t * 20}); hold(POST, FD, [1.75, 0, 0.3]); if (l < 0.07) hold(POT, FD, [1.75, 1.26, 0.3], 0, 0.9); else feathers(t, V(FD, [1.75, 1.7, 0.35]), h + 0.07, {n: 60, v: 4, up: 4, col: '#d8683c', s: 1.5, fall: 7, life: 1.5}); const m = onG(0, 4.5, 0.62, 0.2); if (l > 0 && l < 0.35) for (let i = 0; i < 3; i++) flame(i, [m[0] + 0.12 * i, m[1] - 0.25, m[2] + 0.05 * i], 0.8 * (1 - l / 0.35), t); wisps(t, m, 12, 1.0, '#ffffff', 0.9, 0.45); rings(t, m, h, 2.0);
  view(FD, [0.1 + j, 1.9 + j, 0.2, 9.0, 4, 3], [0.1, 1.9, 0.2, 8.6, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[T.ba + 0.08, 0.1, 0.15]]}, focusOn: () => V(FD, [0.1, 1.7, 0.4]), fade: 0});
// 21. "Your lighter still does that."
S(T.yr, T.it, HM, 'room', (t, k) => {
  const h = at_('still', 43.31), u = at(t, h - 0.05, h + 0.15); lighter(HM, [-0.35, 0.88, 0.7], t, {s: 0.5, rz: 0.06 * Math.sin(t * 8), face: 'grin', fl: u}); place(mod, HM, [-1.3, 0, -0.45]); L.act(mod, {face: u > 0 ? 'happy' : 'smirk', reach: V(HM, [-0.68, 1.35, 0.5]), tilt: 6 * Math.sin(t * 7)}); for (let i = 0; i < 3; i++) if (t > h + 0.12 + i * 0.14) flame(i + 1, V(HM, [0.7 + i * 0.45, 1.93, 0.8]), 0.42, t); spray(t, V(HM, [-0.5, 2.1, 0.9]), h - 0.2, h + 0.1, PI * 0.4, {n: 24, v: 2, s: 0.35});
  view(HM, [0.05, 1.85, 0.3, 7.4, -7, 4], [0.05, 1.85, 0.3, 6.6, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('still', 43.31), 0.07, 0.2]]}, focusOn: () => V(HM, [0, 1.6, 0.7]), whipIn: 1, sun: [3, 8, 12]});
// 22. "It was as fancy as a clock."
S(T.it, T.lo, WK, 'room', (t, k) => {
  const h = at_('clock', 45.79), r = t > h - 0.1; hold(GCL, WK, [1.35, 0, -1.7], 0.03 * Math.sin(t * 6), 0.95); PEND.rotation.z = 0.35 * Math.sin(t * 6); GF.material.map = r ? PF.smug : PF.side; benchGun(t, {s: 0.36, face: r ? 'smug' : 'happy', rz: 0.05 * Math.sin(t * 6), wa: t * 3}, -0.7); GUN[0].position.y = BENCH + 0.62; place(smith, WK, [-1.1, 0.55, -0.5]); L.act(smith, {face: r ? 'happy' : 'smirk', reach: V(WK, [-0.55, 1.9, -0.2]), tilt: 5 * Math.sin(t * 6)});
  view(WK, [0.0, 2.1, 0, 8.6, 7, 3], [0.1, 2.15, 0, 7.6, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('clock', 45.79), 0.07, 0.2]]}, focusOn: () => V(WK, [0, 1.9, 0]), whipIn: -1});
// 23. "Lose the key?" / "Congratulations." / "You own a hammer."
S(T.lo, T.co, WK, 'room', (t, k) => {
  const l = t - at_('Lose', 46.51), y = 2.6 + 1.6 * l - 5.5 * l * l; place(smith, WK, [-0.45, 0.6, -0.4]); L.act(smith, {face: 'shock', reach: V(WK, [0.3, 2.3, 0]), reachL: V(WK, [-1.2, 2.25, 0]), tilt: 6}); hold(KEY, WK, [0.95, Math.max(0.2, y), 1.7], t * 9, 0.8); benchGun(t, {s: 0.3, face: 'shock'}, -0.6); GUN[0].position.y = BENCH + 0.54;
  view(WK, [0.1, 1.75, 0.3, 7.4, 5, 3], [0.1, 1.65, 0.3, 6.8, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('key', 46.85), 0.07, 0.2]]}, focusOn: () => V(WK, [0, 1.6, 0.5]), whipIn: 1});
S(T.co, T.yw, WK, 'room', (t, k) => {
  place(smith, WK, [-0.1, 0.6, -0.4]); L.act(smith, {face: 'tired', tilt: -5}); benchGun(t, {s: 0.3, face: 'sad'}, -0.25); GUN[0].position.y = BENCH + 0.54; confetti(t, V(WK, [0, 0, 0]), T.co - 0.25);
  view(WK, [0, 1.75, 0.3, 6.6, -4, 3], [0, 1.75, 0.3, 5.8, 1, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(WK, [-0.1, 1.6, 0]), fade: 0});
S(T.yw, T.rn, WK, 'room', (t, k) => {
  const h = at_('hammer', 48.77), hits = [h - 0.32, h, h + 0.34], near = Math.min(...hits.map(x => Math.abs(t - x))), u = Math.max(0, 1 - near / 0.13), n = hits.filter(x => t > x).length, j = u * 0.03; const a = 1.15 - 0.85 * u; hold(NAIL, WK, [0.75, BENCH - 0.12 * n, 0.8], 0, 0.85); gun(0, WK, [0.95 - 0.95 * Math.sin(a) * 0.4, 1.72 + 0.55 * (1 - u), 0.8], {s: 0.3, ry: PI, rz: 0, face: u > 0.3 ? 'hit' : 'scared'}); const g = GUN[0]; g.rotation.set(0, 0, 0); g.userData.in.rotation.z = PI * 0.5 + a * 0.75; g.position.set(WK[0] + 0.12, BENCH + 1.05 + 0.6 * (1 - u), 0.82); g.updateMatrixWorld(true); place(smith, WK, [-0.85, 0.2, -0.4]); const hp = onG(0, 1.6, 0.1, 0.5); L.act(smith, {face: 'tired', reach: hp, tilt: 4 * u}); hits.forEach(x => { if (t > x && t < x + 0.3) sparks(t, V(WK, [0.75, BENCH + 0.5, 1.0]), x, 8, 0.7); });
  view(WK, [0.1 + j, 1.75 + j, 0.4, 7.0, 6, 3], [0.1, 1.7, 0.4, 6.4, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('hammer', 48.77), 0.08, 0.15]]}, focusOn: () => V(WK, [0.2, 1.6, 0.6]), fade: 0});
// 24. "Renaissance engineers." / "Masters of overthinking."
S(T.rn, T.ma, MX, 'room', (t, k) => {
  lock(t, {wa: t * 1.5, w: 0.5, dog: 1, wf: 'happy', sf: 'happy', st: 'side'}); place(smith, MX, [-0.75, 0, 2.0]); L.act(smith, {face: 'smirk', wave: 14 + 10 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 6)}); place(rider, MX, [0.85, 0, 1.9]); L.act(rider, {face: 'happy', reach: V(MX, [1.5, 1.9, 1.9]), tilt: -4 * Math.sin(t * 6)});
  view(MX, [0, 2.0, 1, 9.6, 9, 3], [0, 1.9, 1, 8.2, 0, 3], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(MX, [0, 2.0, 1.6]), whipIn: 1, sun: [4, 9, 12]});
S(T.ma, T.sb, WK, 'room', (t, k) => {
  const h = at_('overthinking', 51.45); brd(WK, [0.4, 0.35, -1.3], 'door', 1.12); place(smith, WK, [-1.25, 0.4, -0.45]); L.act(smith, {face: t > h ? 'happy' : 'smirk', reach: V(WK, [-0.6, 2.2, -0.6]), tilt: 6 * Math.sin(t * 7)}); benchGun(t, {s: 0.26, face: 'bored'}, 0.5); GUN[0].position.y = BENCH + 0.48;
  view(WK, [0.05, 2.45, 0, 8.8, -6, 3], [0.1, 2.5, 0, 7.8, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('overthinking', 51.45), 0.08, 0.2]]}, focusOn: () => V(WK, [0, 2.4, -0.6]), fade: 0});
// 25. "So before you leave home," / "remember..."
S(T.sb, T.re, WK, 'room', (t, k) => {
  brd(WK, [0.6, 0.35, -1.3], 'list', 1.05); place(smith, WK, [-1.1, 0.4, -0.45]); L.act(smith, {face: t > at_('home', 53.43) ? 'shock' : 'smirk', reach: V(WK, [-0.45, 2.0, -0.6]), tilt: 5 * Math.sin(t * 7)}); benchGun(t, {s: 0.3, face: 'side'}, 0.1); GUN[0].position.y = BENCH + 0.54;
  view(WK, [0.05, 2.35, 0, 8.4, 6, 3], [0.05, 2.35, 0, 7.4, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('home', 53.43), 0.07, 0.2]]}, focusOn: () => V(WK, [0, 2.1, -0.6]), whipIn: -1});
S(T.re, SEC, TY, 'cool', (t, k) => {
  const l = t - T.re; pens(t, 4); PEN.forEach(g => { g.userData.f.material.map = PF.scared; }); gun(0, TY, [-1.4 + 0.15 * k, 0.9 + 0.03 * Math.sin(t * 30) * k, 0.4], {s: 0.64, ry: -0.22, face: l > 0.6 ? 'grin' : 'smug', k: 9 * l * l, walk: 0.35 * Math.sin(t * 20) * k});
  view(TY, [-0.5, 1.8, 0, 11.4, 5, 5], [-0.5, 1.7, 0, 10.8, -8, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onG(0, 1.5, 0.6, 0.6), whipIn: 1, sun: [3, 8, 12]});
