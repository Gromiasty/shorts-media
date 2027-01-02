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
const T = {ld: c('on', 1.24) + 0.04, ro: 2.14, gs: c('Great', 4.28), ts: c('Terrible', 5.3), en: c('And', 6.54), bn: c('The', 8.06), th: c('Then', 9.42), ag: c('ran', 11.12), cp: c('So', 12.08), hu: c('A', 13.32), op: c('Only', 14.52), cr: c('The', 15.38), be: c('So', 16.62), rw: c('and', 18.02), fp: c('For', 19.22), ca: c('Carthage', 20), ch: c('and', 21.32), cf: c('Cheerfully', 22.84), ft: c('The', 23.4), ac: c('All', 25), ad: c('The', 25.86), bo: c('In', 26.64), so: c('So', 27.94), bt: c('beat', 29.14), he: c("Here's", 31.08), st: c('they', 32.02), ev: c('On', 33.68), an: c('And', 35.7), tx: c('Thirty-six', 37.22), sp: c('With', 38.46), ec: c('Enemy', 39.96), dr: c('Drop', 40.98), bi: c('The', 41.84), nl: c('Now', 43.38), wk: c('And', 44.62), su: c('Suddenly', 46.58), lb: c('is', 47.54), vg: c('And', 48.84), re: c('Roman', 50.48), ma: c('Masters', 51.86), cw: c('So', 52.95), bl: c('bring', 54.6), rm: c('And', 55.08)};
const HG = T.ld;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const shake = (t, t0, a = 0.07) => { const l = t - t0; return l < 0 ? 0 : a * Math.sin(l * 70) * Math.exp(-l * 7); };
const spray = (t, o, t0, s) => { const l = t - t0; if (l < 0 || l > 1.2) return; for (let i = 0; i < 80; i++) { const a = hsh(i, 1) * 6.28, v = (1.2 + 3.2 * hsh(i, 2)) * s, y = (4 + 6 * hsh(i, 3)) * s * l - 9 * l * l; if (y < -0.4) continue; _p2.set(o[0] + Math.cos(a) * (1.6 * s + v * l), o[1] + y, o[2] + Math.sin(a) * 0.5 * v * l); _q2.identity(); _s2.setScalar(s * (0.6 + 1.1 * hsh(i, 4)) * (1 - 0.5 * l)); _m2.compose(_p2, _q2, _s2); I_SPL(_m2); } };
const splash = (t, o, t0, s = 1) => { spray(t, o, t0, s); if (t > t0 && t < t0 + 0.9) dustAt(t * 1.6, V(o, [0, 0, 0.6]), 10, 1.3 * s, 1.8 * s); };
const bow = (t, o, s = 1) => { for (let i = 0; i < 14; i++) { const q = (t * 2.2 + i / 14) % 1, a = hsh(i) * 2 - 1; _p2.set(o[0] + a * 0.8 * q, o[1] + (1.5 * q - 1.8 * q * q) * (0.8 + hsh(i, 1)), o[2] + 0.5 * q); _q2.identity(); _s2.setScalar(s * (1.1 - q)); _m2.compose(_p2, _q2, _s2); I_SPL(_m2); } };
const bg = (t, n = 5, cc = 1) => { for (let i = 0; i < n; i++) fleet(t, SY, [-11 + (i * 7.3) % 24, 0, -9 - i * 3.4], i, {s: 0.75, ry: 0.15 * Math.sin(i * 3) + (cc > 2 ? PI : 0), c: cc}); };
const arrow = (k, o, p, rz, s) => hold(ARW[k], o, p, rz, s);
const easeIn = u => u * u;
const XS = -6.2, XE = 6.0;   // sterns of the Roman and of the enemy ship when the bridge can reach
// duel: Roman ship on the left with its bridge at deg, the enemy on the right, bow to bow
const duel = (t, deg, {rf = 'smug', ef = 'side', bf = 'smug', gap = 0, efl = 0, er = 1, wob = 0, sail = true} = {}) => { const b = 0.05 * Math.sin(t * 2.1); ship(0, SY, [XS - gap * 0.4, b, 0], t, {face: rf, row: gap > 0.05 ? 1 : 0.15, roll: 0.03 * Math.sin(t * 1.9), sail}); ship(2, SY, [XE + gap, b + wob * 0.1 * Math.sin(t * 15), 0], t, {ry: PI, face: ef, row: er, fl: efl, roll: wob * 0.08 * Math.sin(t * 13), sail}); br(0, deg, bf); };
const camp = (t, rows = 3, cols = 9) => romans(t, RC, {rows, cols, z: -2.6, sp: 0.95, hop: 0.05});
const O = {zoom: {start: 1.0}};
const zm = (ps, o = {}) => ({zoom: {start: 1.0, punches: ps.map(p => [p, 0.07, 0.2])}, ...o});

// 1. HOOK (expectation): a warship gallops across a meadow and smashes a haystack.
const gallop = (t, l, x0, v) => { const x = x0 + v * l, hp = Math.abs(Math.sin(l * 11)); ship(0, RC, [x, 0.95 + 0.5 * hp, 0], t, {th: 7 * Math.sin(l * 11 + 0.8), face: 'brave', fl: 1}); crew(0, t, [0.95, 3.3, 4.1], {jit: 0.12}); dustAt(t * 2, V(RC, [x + 1.5, 0, 0.9]), 12, 1.3, 2.4); return x; };
S(0, HG, RC, 'field', (t, k) => {
  const x = gallop(t, t, -5.1, 3.1), h = 0.52; if (t < h) hold(HAY, RC, [3.3, 0, 0], 0.05 * Math.sin(t * 40), 1.15); feathers(t, V(RC, [3.0, 1.4, 0.4]), h, {n: 220, v: 9, up: 4.5, col: '#f6c84a', s: 1.5, fall: 4, wz: 0.5}); const j = shake(t, h, 0.16);
  view(RC, [-0.4 + j, 2.5 + j, 0, 14.6, -8, 4], [0.9, 2.5, 0, 13.6, 4, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onS(0, 3.4, 1.0, 0.6), fade: 0});
// 2. HOOK (reality): dead serious Romans row the air on benches.
S(HG, T.ro, RC, 'field', (t, k) => {
  rowers(t); hold(DRUM, RC, [0, 0, -6.1], 0, 1.0); place(gen, RC, [0, 0.95, -6.75]); L.act(gen, {face: 'angry', wave: 120 + 30 * Math.sin(t * 7)});
  view(RC, [0, 1.9, -1.5, 12.2, -9, 10], [0, 1.8, -1.5, 11.2, 3, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[1.56, 0.06, 0.2]]}, focusOn: () => V(RC, [0, 1.6, -1.4]), whipIn: 1, fade: 0});
// 3. "Rome, 260 BC." / "Great soldiers." / "Terrible sailors."
S(T.ro, T.gs, RC, 'field', (t, k) => {
  camp(t, 4, 9); place(gen, RC, [0, 0, 0.6]); L.act(gen, {face: 'smirk', wave: 110 + 12 * Math.sin(t * 6), tilt: 3 * Math.sin(t * 4)});
  view(RC, [0, 2.0, -0.8, 12.8, 9, 7], [0, 1.8, -0.6, 11.2, -3, 5], smooth(k));
}, zm([at_('260', 2.76)], {focusOn: () => V(RC, [0, 1.6, 0.5]), whipIn: -1}));
S(T.gs, T.ts, RC, 'field', (t, k) => {
  camp(t, 3, 9); const u = at(t, at_('soldiers', 4.52) - 0.05, at_('soldiers', 4.52) + 0.1); place(rom, RC, [0, bounce(t, at_('soldiers', 4.52), 0.2), 0.9]); L.act(rom, {face: 'smirk', wave: 70 + 80 * u, tilt: 4 * Math.sin(t * 6)}); sparks(t, V(RC, [0.5, 2.2, 1.0]), at_('soldiers', 4.52), 9, 1.3);
  view(RC, [0, 1.55, 0.6, 7.6, -6, 2], [0, 1.55, 0.6, 6.7, 3, 2], ease(k));
}, zm([at_('soldiers', 4.52)], {focusOn: () => V(RC, [0, 1.5, 0.9]), fade: 0}));
S(T.ts, T.en, SY, 'sea', (t, k) => {
  const l = t - T.ts, a = l * 4.2; bg(t, 4, 1); ship(0, SY, [-2.9 * Math.cos(a), 0.15 * Math.sin(t * 7), 2.9 * Math.sin(a) - 3.8], t, {ry: a, face: 'scared', fl: 1, roll: 0.22 * Math.sin(t * 8)}); crew(0, t, [0.95, 3.4, 4.1], {jit: 0.3}); splash(t, V(SY, [0, 0, -1.5]), at_('sailors', 5.78) - 0.1, 0.5);
  view(SY, [0, 1.9, -3.4, 13.6, -4, 9], [0, 1.7, -3.4, 12.6, 4, 8], smooth(k));
}, zm([at_('sailors', 5.78)], {focusOn: () => V(SY, [0, 1.3, -3.0]), whipIn: 1}));
// 4. "And the enemy? Carthage." / "The best navy around."
S(T.en, T.bn, SY, 'sea', (t, k) => {
  bg(t, 6, 3); const u = ease(at(t, T.en - 0.1, at_('Carthage', 7.32) + 0.1)); ship(2, SY, [7.6 - 4.9 * u, 0.06 * Math.sin(t * 2), 0], t, {ry: PI, face: t > at_('Carthage', 7.32) ? 'smug' : 'side'}); crew2(2, t, [0.95, 3.3, 4.1]); bow(t, onS(2, 5.9, 0, 0), 0.9);
  view(SY, [0.4, 1.8, 0, 12.8, 7, 4], [0.0, 1.8, 0, 11.4, -3, 4], smooth(k));
}, zm([at_('Carthage', 7.32)], {focusOn: () => onS(2, 3.4, 0.9, -0.6), whipIn: -1}));
S(T.bn, T.th, O6, 'sea', (t, k) => {
  for (let i = 0; i < 48; i++) { const r = (i / 6) | 0, q = i % 6; fleet(t, O6, [-6.2 + q * 2.55 + (r % 2) * 1.2 - (t - T.bn) * 1.2, 0, 3.0 - r * 3.1], i, {s: 0.42, ry: PI - 0.5, c: 3 + i % 2, hc: C('#8a6a88')}); }
  view(O6, [0, 1.6, -8, 19.0, 8, 24], [0, 1.8, -9, 17.6, -4, 20], smooth(k));
}, zm([at_('navy', 8.42)], {focusOn: () => V(O6, [0, 0.8, -4]), fade: 0}));
// 5. "Then one Carthaginian warship" / "ran aground."
S(T.th, T.ag, SY, 'sea', (t, k) => {
  bg(t, 4, 3); ship(2, SY, [5.0 - 2.4 * k, 0.07 * Math.sin(t * 2.4), 0], t, {ry: PI, face: 'smug'}); place(mac, [0, 0, 0], onS(2, 3.7, 0.97, -0.25)); L.act(mac, {face: 'smirk', wave: 95 + 18 * Math.sin(t * 7)}); crew2(2, t, [0.95]); bow(t, onS(2, 5.9, 0, 0), 0.9);
  view(SY, [0.6, 1.6, 0, 11.6, -6, 3], [0.0, 1.6, 0, 10.8, 3, 3], smooth(k));
}, zm([at_('warship', 10.7)], {focusOn: () => onS(2, 3.5, 1.6, 0), whipIn: 1}));
S(T.ag, T.cp, BE, 'sea', (t, k) => {
  const h = at_('aground', 11.38) + 0.08, u = Math.min(1, at(t, T.ag - 0.15, h)), j = shake(t, h, 0.14); ship(2, BE, [7.4 - 4.5 * u, 0.5 * u, -0.4], t, {ry: PI, th: 13 * easeIn(u) + 2 * shake(t, h, 1), roll: -0.1 * u, face: u < 1 ? 'shock' : 'hit', fl: u < 1 ? 1 : 0.15}); crew2(2, t, [0.95, 3.4], {jit: 0.25 * (1 - at(t, h, h + 0.4))}); feathers(t, V(BE, [-2.4, 0.4, 0.4]), h - 0.05, {n: 90, v: 7, up: 2.6, col: '#e4cd9c', s: 1.1, fall: 5, wz: 0.5}); dustAt(t * 1.5, V(BE, [-1.8, 0, 0.8]), u > 0.6 ? 10 : 0, 1.3, 1.8);
  view(BE, [-0.2 + j, 2.1 + j, 0, 12.6, 5, 5], [-0.2, 2.0, 0, 11.8, -2, 5], smooth(k));
}, zm([at_('aground', 11.38) + 0.08], {focusOn: () => onS(2, 3.6, 0.9, -0.5), fade: 0}));
// 6. "So Rome copied it." / "A hundred times."
const copier = (t, face) => { ship(2, CP, [1.85, 3.36, -1.55], t, {s: 0.6, ry: PI, face, row: 0.1}); const q = (t * 1.1) % 2, x = q < 1 ? q : 2 - q; SCAN.position.set(...V(CP, [-2.0 + 4.0 * x, 2.97, -1.6])); };
S(T.cp, T.hu, CP, 'room', (t, k) => {
  copier(t, t > at_('copied', 12.56) ? 'shock' : 'side'); place(gen, CP, [1.75, 0, 1.0]); const p = t > at_('copied', 12.56) - 0.08 && t < at_('copied', 12.56) + 0.3; L.act(gen, {face: 'smirk', reach: V(CP, [2.0, p ? 2.0 : 2.35, 0.3]), tilt: 3 * Math.sin(t * 6)}); sparks(t, V(CP, [0, 3.4, 0.2]), at_('copied', 12.56), 10, 2.4);
  view(CP, [0.1, 2.1, 0, 14.0, -8, 6], [0.1, 2.0, 0, 13.0, 2, 6], smooth(k));
}, zm([at_('copied', 12.56)], {focusOn: () => V(CP, [0, 3.0, -0.4]), fade: 0, sun: [3, 9, 12]}));
S(T.hu, T.op, CP, 'room', (t, k) => {
  copier(t, 'hit'); const l = t - T.hu; for (let i = 0; i < 44; i++) { const t0 = i * 0.024, q = (l - t0) / 0.38; if (q < 0) continue; const u = Math.min(1, q), x1 = -2.6 + ((i * 37) % 11) * 0.5, z1 = 0.9 + ((i * 17) % 7) * 0.42, y1 = 0.14 + Math.floor(i / 15) * 0.34; fleet(u < 1 ? t * 3 : 0, CP, [-0.3 + (x1 + 0.3) * u - 0.4, 1.3 + (y1 - 1.3) * u + 2.2 * u * (1 - u), -0.1 + (z1 + 0.1) * u], i, {s: 0.26, ry: 0.5 * Math.sin(i * 2.1), c: 1}); }
  view(CP, [0, 2.3, 0.4, 13.0, 6, 9], [0, 2.1, 0.5, 12.2, -3, 10], smooth(k));
}, zm([at_('hundred', 13.46)], {focusOn: () => V(CP, [0, 1.7, 0.4]), fade: 0, sun: [3, 9, 12]}));
// 7. "Only problem?" / "The crews couldn't row."
S(T.op, T.cr, RC, 'field', (t, k) => {
  camp(t, 2, 9); place(gen, RC, [-0.62, 0, 0.9]); L.act(gen, {face: 'smirk', tilt: 4 * Math.sin(t * 7)}); place(rom2, RC, [0.72, 0, 0.9]); L.act(rom2, {face: 'shock', wave: 60 + 15 * Math.sin(t * 9), tilt: -5 * Math.sin(t * 9)}); mark(QS[0], RC, [0.1, 2.45 + 0.06 * Math.sin(t * 9), 1.0], 1.7 * popU(t, at_('problem', 14.7)));
  view(RC, [0.1, 1.65, 0.6, 7.6, 6, 2], [0.1, 1.65, 0.6, 6.9, -2, 2], smooth(k));
}, zm([at_('problem', 14.7)], {focusOn: () => V(RC, [0.1, 1.6, 0.9]), whipIn: 1}));
S(T.cr, T.be, SY, 'sea', (t, k) => {
  bg(t, 3, 1); ship(0, SY, [-3.0 + 0.3 * Math.sin(t * 3), 0.12 * Math.sin(t * 8), 0], t, {face: 'scared', fl: 1, roll: 0.16 * Math.sin(t * 9), th: 4 * Math.sin(t * 7)}); crew(0, t, [0.95, 3.4, 4.1], {jit: 0.35}); DROPS(t, onS(0, 1.8, 0, 0.8), 12, 1.2); splash(t, V(SY, [-0.6, 0, 0.8]), at_("couldn't", 15.76), 0.7); for (let i = 0; i < 2; i++) swimmer(i, SY, [-3.2 + i * 5.4, 0.1, 1.2], t);
  view(SY, [0, 1.6, 0, 11.6, -7, 5], [0, 1.6, 0, 10.6, 3, 5], smooth(k));
}, zm([at_("couldn't", 15.76)], {focusOn: () => onS(0, 3.4, 0.9, 0.5), fade: 0}));
// 8. "So they put benches on the grass," / "and rowed... nothing." / "For practice."
S(T.be, T.rw, RC, 'field', (t, k) => {
  const dy = i => { const l = (t - (T.be + 0.08 + i * 0.12)) / 0.3; return l <= 0 ? 7 : l < 1 ? 5.5 * (1 - l * l) : 0.25 * Math.abs(Math.sin((l - 1) * 5)) * Math.exp(-(l - 1) * 1.6); }; rowers(t, {dy, row: 0}); for (let i = 0; i < 6; i++) if (dy(i) < 0.3 && i % 2) dustAt(t, V(RC, [0, 0, 0.3]), 8, 0.9, 1.8);
  view(RC, [0, 2.3, -1.2, 13.0, 8, 9], [0, 1.9, -1.2, 11.8, -3, 8], smooth(k));
}, zm([at_('grass', 17.58)], {focusOn: () => V(RC, [0, 1.5, -0.8]), whipIn: -1}));
S(T.rw, T.fp, RC, 'field', (t, k) => {
  rowers(t); 
  view(RC, [0.9, 1.5, -0.2, 8.0, 12, 4], [0.5, 1.5, -0.2, 7.0, 2, 4], smooth(k));
}, zm([at_('nothing', 18.61)], {focusOn: () => V(RC, [0.8, 1.5, -0.1]), fade: 0}));
S(T.fp, T.ca, RC, 'field', (t, k) => {
  const h = at_('practice', 19.32) + 0.05; rowers(t, {sad: 1}); place(gen, RC, [0, 0, 1.3]); const u = at(t, h - 0.12, h + 0.06); hold(PAIL, RC, [0.85, 1.25 + 0.55 * u, 1.35], -1.9 * u); L.act(gen, {face: 'happy', reach: V(RC, [0.75, 1.25 + 0.5 * u, 1.35])}); spray(t, V(RC, [1.5, 1.4, 0.9]), h, 0.55);
  view(RC, [0.2, 1.7, 0.2, 9.2, -6, 5], [0.2, 1.7, 0.2, 8.4, 2, 5], smooth(k));
}, zm([at_('practice', 19.32)], {focusOn: () => V(RC, [0.1, 1.5, 1.2]), fade: 0}));
// 9. "Carthage saw this fleet coming" / "and charged straight in." / "Cheerfully."
S(T.ca, T.ch, SY, 'sea', (t, k) => {
  bg(t, 4, 3); ship(2, SY, [3.6, 0.06 * Math.sin(t * 2), 0], t, {ry: PI, face: t > at_('fleet', 20.82) ? 'happy' : 'side', row: 0.3}); place(mac, [0, 0, 0], onS(2, 3.7, 0.97, -0.25)); L.act(mac, {face: t > at_('fleet', 20.82) ? 'happy' : 'smirk', wave: t > at_('fleet', 20.82) ? 150 + 20 * Math.sin(t * 14) : 100, tilt: 6 * Math.sin(t * 10)}); crew2(2, t, [0.95], {hop: 0.2});
  view(SY, [0.4, 1.7, 0, 11.0, 6, 3], [0.2, 1.7, 0, 10.2, -3, 3], smooth(k));
}, zm([at_('fleet', 20.82)], {focusOn: () => onS(2, 3.6, 1.6, 0), whipIn: 1}));
S(T.ch, T.cf, SY, 'sea', (t, k) => {
  const l = t - T.ch; fleet(t, SY, [6.5 - 5.5 * l, 0, -7], 0, {s: 0.9, ry: PI, c: 3}); fleet(t, SY, [9 - 5 * l, 0, -11], 1, {s: 0.9, ry: PI, c: 4}); ship(3, SY, [8.6 - 4.3 * l, 0.1 * Math.abs(Math.sin(t * 9)), -3.2], t, {ry: PI, face: 'happy', fl: 0.5, th: 3 * Math.sin(t * 8)}); ship(2, SY, [6.6 - 3.4 * l, 0.16 * Math.abs(Math.sin(t * 8)), 0], t, {ry: PI, face: 'happy', fl: 0.4, th: 5 + 3 * Math.sin(t * 8)}); crew2(2, t, [0.95, 3.4, 4.1], {hop: 0.25}); bow(t, onS(2, 5.8, 0, 0), 1.5);
  view(SY, [1.6, 1.9, -0.5, 13.4, -9, 5], [0.0, 1.7, -0.5, 12.2, 3, 5], smooth(k));
}, zm([at_('straight', 21.96)], {focusOn: () => onS(2, 3.6, 0.9, -0.4), fade: 0}));
S(T.cf, T.ft, SY, 'sea', (t, k) => {
  ship(2, SY, [3.75, 0.14 * Math.abs(Math.sin(t * 8)), 0], t, {ry: PI, face: 'happy', fl: 0.4, th: 4 * Math.sin(t * 8)}); crew2(2, t, [3.3, 4.1], {hop: 0.3}); bow(t, onS(2, 5.8, 0, 0), 1.3); bg(t, 3, 3);
  view(SY, [-0.1, 1.2, 0, 6.8, 4, 3], [-0.1, 1.2, 0, 6.2, -2, 3], ease(k));
}, zm([at_('Cheerfully', 22.84)], {focusOn: () => onS(2, 3.9, 0.6, -0.7), fade: 0}));
// 10. "The first thirty ships to attack?" / "All captured."
const thirty = (t, u) => { for (let i = 0; i < 30; i++) { const r = (i / 5) | 0, q = i % 5, d = at(u, i / 34, i / 34 + 0.12), hop = Math.sin(d * PI) * 0.9; fleet(t, O6, [-4.3 + q * 2.75 + (r % 2) * 0.7, hop, 1.6 - r * 3.1], i, {s: 0.46, ry: PI - 0.45, c: d > 0.5 ? 6 : 3 + i % 2, hc: C(d > 0.5 ? '#c07a48' : '#8a6a88'), rz: 0}); } };
S(T.ft, T.ac, O6, 'sea', (t, k) => {
  thirty(t, 0); view(O6, [0.4, 1.5, -5, 17.6, -8, 26], [0.4, 1.5, -5.4, 16.2, 2, 24], smooth(k));
}, zm([at_('thirty', 23.74)], {focusOn: () => V(O6, [0.4, 0.8, -4]), whipIn: -1}));
S(T.ac, T.ad, O6, 'sea', (t, k) => {
  thirty(t, at(t, T.ac, at_('captured', 25.16) + 0.35)); view(O6, [0.4, 1.5, -5.4, 16.2, 2, 24], [0.4, 1.5, -5.6, 15.4, 6, 23], smooth(k));
}, zm([at_('captured', 25.16)], {focusOn: () => V(O6, [0.4, 0.8, -4]), fade: 0}));
// 11. "The admiral escaped." / "In a tiny rowboat."
S(T.ad, T.bo, SY, 'sea', (t, k) => {
  bg(t, 4, 1); ship(2, SY, [5.0, 0.05 * Math.sin(t * 2), -1.0], t, {ry: PI, face: 'shock', row: 0.1}); crew(2, t, [1.0, 1.7, 3.9]); const l = t - T.ad, u = Math.min(1, l / 0.62); place(mac, SY, [1.0 - 2.6 * u, 1.2 + 2.6 * u - 3.4 * u * u, 0.75]); L.act(mac, {face: 'shock', wave: 140, tilt: -14 * u});
  view(SY, [0.2, 1.7, 0, 12.0, 7, 3], [0.0, 1.5, 0, 11.2, -2, 3], smooth(k));
}, zm([at_('escaped', 26.3)], {focusOn: () => [mac.position.x, mac.position.y + 0.3, 0.75], whipIn: 1}));
S(T.bo, T.so, SY, 'sea', (t, k) => {
  const l = t - T.bo, x = 0.9 - 0.7 * l, y = 0.1 + 0.07 * Math.sin(t * 5), q = Math.sin(t * 9); hold(BOAT, SY, [x, y, 0.3], 0.07 * Math.sin(t * 5), 1.0); place(mac, SY, [x, y - 0.1, 0.32]); L.act(mac, {face: 'tired', tilt: 5 * Math.sin(t * 5)}); for (const s of [-1, 1]) oar(SY, [x + s * 0.5, y + 0.95, 0.85], s, 0.4 * Math.cos(t * 9), -0.5 + 0.18 * q, 0, 0.62); hold(DUCK[0], SY, [x + 2.0 + 0.2 * Math.sin(t * 2), 0.1 + 0.06 * Math.sin(t * 6), 0.5], 0.08 * Math.sin(t * 5), 1.2, PI); bg(t, 5, 1);
  view(SY, [0.5, 1.5, 0.3, 8.6, -6, 4], [0.3, 1.4, 0.3, 9.4, 4, 4], smooth(k));
}, zm([at_('tiny', 27.06)], {focusOn: () => [mac.position.x, mac.position.y + 0.2, 0.4], fade: 0}));
// 12. "So how do bad sailors" / "beat the best navy on earth?"
S(T.so, T.bt, SY, 'sea', (t, k) => {
  bg(t, 3, 1); ship(0, SY, [-3.1, 0.12 * Math.sin(t * 6), 0], t, {face: 'scared', fl: 1, roll: 0.12 * Math.sin(t * 8), th: 4 * Math.sin(t * 6)}); crew(0, t, [0.95, 3.4, 4.1], {jit: 0.25}); QS.slice(0, 3).forEach((q, i) => mark(q, SY, [-1.6 + i * 1.6, 4.5 + (i === 1 ? 0.4 : 0) + 0.12 * Math.sin(t * 7 + i), 0.9], 2.0 * popU(t, at_('how', 28.2) + i * 0.14)));
  view(SY, [0, 2.3, 0, 12.4, -7, 4], [0, 2.3, 0, 11.6, 3, 4], smooth(k));
}, zm([at_('sailors', 28.74)], {focusOn: () => onS(0, 3.4, 1.0, 0.5), whipIn: -1}));
S(T.bt, T.he, SY, 'sea', (t, k) => {
  bg(t, 6, 3); ship(2, SY, [4.4, 0.06 * Math.sin(t * 2), -2.0], t, {ry: PI, s: 1.45, face: 'smug', row: 0.3}); ship(0, SY, [-3.5, 0.1 + 0.06 * Math.sin(t * 5), 0.6], t, {s: 0.42, face: 'scared', fl: 0.7}); 
  view(SY, [0, 1.9, -0.5, 14.4, 8, 3], [0, 1.8, -0.5, 13.4, -2, 3], smooth(k));
}, zm([at_('best', 29.7)], {focusOn: () => onS(2, 3.6, 0.8, -0.6), fade: 0}));
// 13. "Here's the trick:" / "they stop being sailors."
S(T.he, T.st, RC, 'field', (t, k) => {
  camp(t, 2, 9); place(gen, RC, [0, 0, 0.9]); L.act(gen, {face: 'happy', wave: 120 + 10 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 6)}); mark(BULB, RC, [0, 2.75 + 0.03 * Math.sin(t * 9), 1.0], 1.35 * popU(t, at_('trick', 31.46) - 0.1));
  view(RC, [0, 1.85, 0.6, 7.8, 7, 2], [0, 1.85, 0.6, 6.9, -2, 2], ease(k));
}, zm([at_('trick', 31.46)], {focusOn: () => V(RC, [0, 1.8, 0.9]), whipIn: 1}));
S(T.st, T.ev, RC, 'field', (t, k) => {
  const h = at_('stop', 32.12), l = Math.max(0, t - h); for (let i = 0; i < 7; i++) { sol(i * 2 + 1, RC, [-3.0 + i * 1.0, 0.25 * Math.abs(Math.sin(t * 9 + i)), -1.6 - (i % 2) * 0.9], {team: 'r', s: 1.5}); const y = 1.3 + 7.5 * l - 5.5 * l * l; if (y > 0.1) { _e2.set(0, i + l * 2, l * 9 * (i % 2 ? 1 : -1) + 0.6); _q2.setFromEuler(_e2); _p2.set(RC[0] - 3.0 + i * 1.0, y, -1.2 - (i % 2) * 0.9); _s2.setScalar(0.8); _m2.compose(_p2, _q2, _s2); I_OAR(_m2); I_OARB(_m2); } } place(rom, RC, [0, 0.2 * Math.abs(Math.sin(t * 9)), 0.7]); L.act(rom, {face: 'happy', wave: 140 + 15 * Math.sin(t * 12)});
  view(RC, [0, 2.1, -0.4, 10.6, -6, 3], [0, 2.0, -0.4, 9.6, 3, 3], smooth(k));
}, zm([at_('stop', 32.12), at_('sailors', 32.8)], {focusOn: () => V(RC, [0, 1.6, 0.6]), fade: 0}));
// 14. "On every ship, they put a pole." / "And on the pole, a bridge."
S(T.ev, T.an, SY, 'sea', (t, k) => {
  bg(t, 4, 1); const h = at_('pole', 35.06) - 0.02, u = at(t, h - 0.45, h); ship(0, SY, [-3.5, 0.06 * Math.sin(t * 2) - 0.14 * Math.abs(shake(t, h, 1)), 0], t, {face: u > 0 && t < h + 0.4 ? 'shock' : 'side', row: 0.2}); crew(0, t, [0.95]); br(0, 80, 'smug', {only: true, py: 6 * (1 - u * u)}); sparks(t, onS(0, 3.55, 1.1, 0.5), h, 9, 1.2);
  view(SY, [-0.4, 2.0, 0, 13.4, 8, 4], [-0.2, 2.0, 0, 12.6, -3, 4], smooth(k));
}, zm([at_('pole', 35.06)], {focusOn: () => onS(0, 3.5, 1.5, 0.5), whipIn: -1}));
S(T.an, T.tx, SY, 'sea', (t, k) => {
  bg(t, 4, 1); const h = at_('bridge', 36.54) + 0.02, u = at(t, h - 0.45, h); ship(0, SY, [-3.5, 0.06 * Math.sin(t * 2), 0], t, {face: t < h + 0.35 ? 'shock' : 'happy', row: 0.2}); crew(0, t, [0.95]); br(0, 78 + 5 * shake(t, h, 1), t > h ? 'happy' : 'smug', {dy: 8 * (1 - u * u)}); sparks(t, onS(0, 3.7, 1.5, 0.6), h, 9, 1.4);
  view(SY, [-0.2, 2.7, 0, 15.6, -6, 3], [0, 2.7, 0, 15.0, 2, 3], smooth(k));
}, zm([at_('bridge', 36.54)], {focusOn: () => onS(0, 3.8, 2.4, 0.5), fade: 0}));
// 15. "Thirty-six feet long." / "With a giant iron spike."
S(T.tx, T.sp, SY, 'sea', (t, k) => {
  bg(t, 4, 1); const u = ease(at(t, T.tx - 0.05, T.tx + 0.5)); ship(0, SY, [-5.4, 0.05 * Math.sin(t * 2), 0], t, {face: 'side', row: 0.2}); br(0, 78 - 66 * u, 'side'); for (let i = 0; i < 4; i++) { const g = at(t, T.tx + 0.35 + i * 0.14, T.tx + 0.55 + i * 0.14); if (g > 0) { const p = onB(0, 0.75 + i * 0.95, 0.1 + 0.5 * Math.sin(g * PI), -0.1); sol(i * 2 + 1, [0, 0, 0], p, {team: 'r', s: 0.95 * g}); } }
  view(SY, [0.1, 2.0, 0, 10.8, -7, 3], [0.2, 2.0, 0, 10.0, 3, 3], smooth(k));
}, zm([at_('long', 37.96)], {focusOn: () => onB(0, 2.2, 0.3, 0.3), fade: 0}));
S(T.sp, T.ec, SY, 'sea', (t, k) => {
  bg(t, 3, 1); ship(0, SY, [-7.2, 0.05 * Math.sin(t * 2), 0], t, {face: 'side', row: 0.2}); const h = at_('spike', 39.28); br(0, 14 + 3 * Math.sin(t * 5), t > h ? 'brave' : 'smug'); const b = onB(0, BLEN + 0.1, -0.9, 0.3); sparks(t, b, h, 9, 1.0);
  const g = onB(0, BLEN + 0.1, 0, 0); view([0, 0, 0], [g[0] - 0.35, g[1] + 0.05, 0, 6.4, 8, -2], [g[0] - 0.25, g[1] - 0.05, 0, 5.4, -4, -2], ease(k));
}, zm([at_('spike', 39.28)], {focusOn: () => onB(0, BLEN + 0.1, 0, 0.5), fade: 0}));
// 16. "Enemy comes close?" / "Drop the bridge." / "The spike bites into the deck." / "Now nobody can leave."
S(T.ec, T.dr, SY, 'sea', (t, k) => {
  const u = ease(at(t, T.ec - 0.1, at_('close', 40.4) + 0.25)); duel(t, 78 + 2 * Math.sin(t * 5), {rf: 'side', ef: 'happy', bf: 'smug', gap: 3.4 * (1 - u)}); crew(0, t, [0.95, 2.9]); crew2(2, t, [0.95, 3.3], {hop: 0.15}); bow(t, onS(2, 5.9, 0, 0), 1.0);
  view(SY, [0.2, 2.5, 0, 16.4, -7, 4], [0.1, 2.5, 0, 15.6, 2, 4], smooth(k));
}, zm([at_('close', 40.4)], {focusOn: () => V(SY, [0.2, 2.6, 0.4]), whipIn: 1}));
S(T.dr, T.bi, SY, 'sea', (t, k) => {
  const h = at_('bridge', 41.26) + 0.22, u = at(t, at_('Drop', 40.98) + 0.05, h), j = shake(t, h, 0.13); duel(t, 78 * (1 - u * u * u) + (t > h ? 4 * Math.abs(shake(t, h, 1)) : 0), {rf: 'happy', ef: u > 0.45 ? 'shock' : 'happy', bf: t > h ? 'hit' : 'brave', wob: t > h ? 1 : 0, er: 0.3}); crew(0, t, [0.95, 2.9]); crew2(2, t, [0.95, 3.0], {jit: u > 0.5 ? 0.2 : 0}); feathers(t, V(SY, [1.9, 1.1, 0.5]), h, {n: 70, v: 7, up: 3, col: '#c89a68', s: 0.9, fall: 6, wz: 0.5});
  view(SY, [0.1 + j, 2.4 + j, 0, 15.4, 4, 4], [0.4, 1.7, 0, 13.4, -2, 4], smooth(k));
}, zm([at_('bridge', 41.26) + 0.22], {focusOn: () => V(SY, [0.5, 2.0, 0.4]), fade: 0}));
S(T.bi, T.nl, SY, 'sea', (t, k) => {
  const h = at_('bites', 42.2); duel(t, -2 + 3 * Math.abs(Math.sin((t - T.bi) * 7)) * (t < h + 0.6 ? 1 : 0), {rf: 'happy', ef: 'hit', bf: t > h ? 'happy' : 'brave', wob: 0.6, er: 0.2}); crew2(2, t, [0.95], {jit: 0.2}); sparks(t, V(SY, [2.0, 1.1, 0.7]), h, 10, 1.4); feathers(t, V(SY, [1.9, 1.0, 0.5]), h, {n: 50, v: 5, up: 3, col: '#c89a68', s: 0.7, fall: 6, wz: 0.5});
  view(SY, [1.9, 1.0, 0, 8.0, -7, 4], [2.0, 1.0, 0, 7.2, 3, 4], smooth(k));
}, zm([at_('bites', 42.2)], {focusOn: () => V(SY, [1.9, 1.3, 0.5]), fade: 0}));
S(T.nl, T.wk, SY, 'sea', (t, k) => {
  const l = t - T.nl, tug = Math.abs(Math.sin(l * 9)); duel(t, -2, {rf: 'smug', ef: 'scared', bf: 'smug', wob: 1, efl: 1, er: 1}); SHIP[2].position.x += 0.12 * tug; crew(0, t, [0.95, 2.9]); crew2(2, t, [0.95, 3.0], {jit: 0.3}); DROPS(t, onS(2, 1.8, 0, -0.8), 12, 1.3);
  view(SY, [1.3, 1.5, 0, 13.4, 7, 5], [1.5, 1.5, 0, 12.4, -3, 5], smooth(k));
}, zm([at_('nobody', 43.57)], {focusOn: () => V(SY, [1.6, 1.6, 0.4]), fade: 0}));
// 17. "And the Romans just... walk over."
const queue = (t, x0, n = 9, sp = 0.72) => { for (let i = 0; i < n; i++) { const x = x0 - i * sp; if (x < 0.25 || x > BLEN - 0.55) continue; const p = onB(0, x, 0.08 + 0.09 * Math.abs(Math.sin(t * 7 + i)), 0.02); sol(i * 2 + 1, [0, 0, 0], p, {team: 'r', s: 1.05, ry: 0.5, rz: 0.07 * Math.sin(t * 7 + i)}); } };
S(T.wk, T.su, SY, 'sea', (t, k) => {
  const ps = at(t, at_('just', 45.02), at_('walk', 45.56) - 0.05), x = t < at_('just', 45.02) + 0.05 ? 1.5 : t < at_('walk', 45.56) ? 1.5 : 1.5 + (t - at_('walk', 45.56)) * 2.4; duel(t, -2, {rf: 'smug', ef: t > at_('walk', 45.56) ? 'shock' : 'side', bf: 'happy', er: 0.1}); queue(t * (t > at_('walk', 45.56) || t < at_('just', 45.02) ? 1 : 0), x, 7); crew(0, t, [0.95, 2.9]); place(mac, [0, 0, 0], onS(2, 3.05, 0.97, -0.35)); L.act(mac, {face: 'shock', tilt: t > at_('walk', 45.56) ? 6 * Math.sin(t * 20) : 0});
  view(SY, [0.7, 1.5, 0, 11.8, -7, 4], [1.1, 1.5, 0, 10.8, 3, 4], smooth(k));
}, zm([at_('walk', 45.56)], {focusOn: () => V(SY, [1.0, 1.9, 0.3]), whipIn: -1}));
// 18. "Suddenly, a sea battle" / "is a land battle."
S(T.su, T.lb, SY, 'sea', (t, k) => {
  bg(t, 6, 1); duel(t, -2, {rf: 'happy', ef: 'side', bf: 'smug', er: 0.1}); queue(t, 3.4, 5); crew(0, t, [0.95, 2.9]); crew2(2, t, [0.95, 3.0], {jit: 0.1});
  view(SY, [0.3, 3.0, 0, 18.6, -8, 9], [0.3, 2.6, 0, 16.4, 2, 8], smooth(k));
}, zm([at_('sea', 47.1)], {focusOn: () => V(SY, [0.3, 1.8, 0.3]), fade: 0}));
S(T.lb, T.vg, SY, 'sea', (t, k) => {
  const h = at_('land', 47.98), u = at(t, h - 0.28, h); duel(t, -2, {rf: 'happy', ef: 'shock', bf: 'hit', er: 0.1}); hold(LAWN, SY, [0.05, 1.33 + 5 * (1 - u * u), 0.1], 0.03 * shake(t, h, 8), 1.0); hold(LAND, SY, [0.95, 1.75 + 5 * (1 - u * u), 0.2], 0.05 * Math.sin(t * 6), 0.95); crew2(2, t, [0.95, 3.0], {jit: 0.15}); sparks(t, V(SY, [0.3, 2.3, 0.9]), h, 10, 2.0);
  view(SY, [0.3, 2.0, 0, 11.4, 7, 4], [0.3, 1.9, 0, 10.6, -2, 4], smooth(k));
}, zm([at_('land', 47.98)], {focusOn: () => V(SY, [0.4, 2.3, 0.4]), fade: 0}));
// 19. "And Rome is very good at those."
S(T.vg, T.re, SY, 'sea', (t, k) => {
  bg(t, 4, 1); ship(2, SY, [3.9, 0.05 * Math.sin(t * 2), 0], t, {ry: PI, face: 'scared', row: 0.1}); const h = at_('good', 49.64); place(rom, [0, 0, 0], onS(2, 3.9, 0.97, -0.3)); L.act(rom, {face: t > h ? 'happy' : 'smirk', wave: 150 + 12 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 6)}); for (let i = 0; i < 3; i++) { const p = onS(2, 0.75 + i * 0.5, 0.97 + 0.06 * Math.abs(Math.sin(t * 6 + i)), -0.15); sol(i + 60, [0, 0, 0], p, {team: 'm', s: 1.0, rz: 0.08 * Math.sin(t * 8 + i)}); } const w = onS(2, 1.0, 1.0, -0.42); hold(WFLAG, [0, 0, 0], w, 0.25 * Math.sin(t * 8), 1.15 * popU(t, h)); sparks(t, onS(2, 3.9, 3.0, -0.5), h, 9, 1.2);
  view(SY, [0.9, 1.5, 0, 10.6, -7, 3], [0.8, 1.5, 0, 9.8, 3, 3], smooth(k));
}, zm([at_('good', 49.64)], {focusOn: () => onS(2, 3.4, 1.9, -0.3), whipIn: 1}));
// 20. "Roman engineers." / "Masters of cheating."
const lab = (t, n, f) => { hold(BOARD, RC, [0.6, 0, -0.6]); PLP.material.map = PLT[n]; place(gen, RC, [-1.3, 0, 0.6]); L.act(gen, {face: f, reach: V(RC, [-0.55, 2.3, 0.2]), tilt: 3 * Math.sin(t * 6)}); for (let i = 0; i < 8; i++) sol(i * 2 + 1, RC, [-4 + i * 1.15, 0.05 * Math.abs(Math.sin(t * 7 + i)), -3.6], {team: 'r', s: 1.5}); };
S(T.re, T.ma, RC, 'field', (t, k) => {
  lab(t, 0, 'smirk'); view(RC, [0.05, 1.95, 0, 9.4, 8, 3], [0.05, 1.95, 0, 8.6, 1, 3], smooth(k));
}, zm([at_('engineers', 50.98)], {focusOn: () => V(RC, [0, 1.9, 0.2]), whipIn: -1}));
S(T.ma, T.cw, RC, 'field', (t, k) => {
  lab(t, t > at_('cheating', 52.38) - 0.05 ? 1 : 0, 'happy'); view(RC, [0.05, 1.95, 0, 8.6, 1, 3], [0.05, 1.95, 0, 7.6, -4, 3], ease(k));
}, zm([at_('cheating', 52.38)], {focusOn: () => V(RC, [0, 1.9, 0.2]), fade: 0}));
// 21. "So if you can't win at sea," / "bring the land." / "And remember..."
S(T.cw, T.bl, SY, 'sea', (t, k) => {
  bg(t, 5, 3); ship(0, SY, [-3.2, 0.1 * Math.sin(t * 3), 0], t, {face: 'scared', row: 0.4, roll: 0.06 * Math.sin(t * 3)}); place(rom2, [0, 0, 0], onS(0, 3.75, 0.97, 0.2)); L.act(rom2, {face: 'tired', tilt: 5 * Math.sin(t * 3)}); crew(0, t, [0.95]);
  view(SY, [0, 2.0, 0, 11.0, -7, 3], [0, 2.0, 0, 10.2, 2, 3], smooth(k));
}, zm([at_('win', 53.86)], {focusOn: () => onS(0, 3.6, 1.6, 0.3), whipIn: 1}));
S(T.bl, T.rm, SY, 'sea', (t, k) => {
  const h = at_('land', 54.82), u = at(t, h - 0.3, h); ship(0, SY, [-3.2, 0.1 * Math.sin(t * 3) - 0.2 * Math.abs(shake(t, h, 1)), 0], t, {face: t > h ? 'happy' : 'shock', row: 0.4, sail: false}); const p = onS(0, 2.5, 1.0, 0.05); hold(LAWN, [0, 0, 0], [p[0], p[1] + 6 * (1 - u * u), p[2]], 0, 1.1); hold(LAND, [0, 0, 0], [p[0] + 0.95, p[1] + 0.42 + 6 * (1 - u * u), p[2] + 0.1], 0.05 * Math.sin(t * 6), 0.95); bg(t, 5, 3); sparks(t, [p[0], p[1] + 0.9, 0.9], h, 10, 2.0);
  view(SY, [0, 1.7, 0, 12.2, 2, 3], [0, 1.7, 0, 11.8, -3, 3], smooth(k));
}, zm([at_('land', 54.82)], {focusOn: () => onS(0, 2.8, 1.4, 0.3), fade: 0}));
S(T.rm, SEC, RC, 'field', (t, k) => {
  const l = t - SEC; gallop(l + 20 * PI / 11, l, -5.1, 1.5); hold(HAY, RC, [3.3, 0, 0], 0.05 * Math.sin(t * 40), 1.15);
  view(RC, [-2.4, 2.6, 0, 16.4, 6, 4], [-0.4, 2.5, 0, 14.6, -8, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(RC, [-0.6, 1.6, 0.4]), whipIn: -1});
