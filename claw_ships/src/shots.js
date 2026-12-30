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
const T = {by: c('By', 2.4), ro: c('Rome', 4.44), gr: c('grab', 6.0) - 0.05, sy: c('Syracuse', 7.5), on: c('and', 9.08), fo: c('The', 11.53), gi: c('A', 13.46), gb: c('grabbed', 16.08), up: c('and', 16.83), th: c('Three', 17.89), so: c('Soon', 20.57), ru: c('the', 22.68), fr: c('From', 23.68), bu: c('But', 24.52), it: c('It', 27.26), he: c("Here's", 28.26), li: c('it', 29.12), se: c('The', 30.74), be: c('Behind', 32.36), le: c('Lead', 34.53), cl: c('claw', 35.84), we: c('Weight', 36.93), nu: c('nose', 37.8), no: c('Now', 38.79), an: c('And', 40.74), sm: c('Some', 42.81) - 0.3, ot: c('Others', 44.03), co: c('The', 45.83), ar: c('Archimedes', 47.19), rq: c('So', 49.34), wa: c('and', 50.37), en: c('Greek', 51.27), ma: c('Masters', 52.34), pk: c('So', 53.66), re: c('remember', 55.34)};
const HG = 1.3;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const shake = (t, t0, a = 0.07) => { const l = t - t0; return l < 0 ? 0 : a * Math.sin(l * 70) * Math.exp(-l * 7); };
const splash = (t, o, t0, s = 1) => { spray(t, o, t0, s); if (t > t0 && t < t0 + 0.9) dustAt(t * 1.6, V(o, [0, 0, 0.6]), 10, 1.3 * s, 1.8 * s); };
const spray = (t, o, t0, s) => { const l = t - t0; if (l < 0 || l > 1.2) return; for (let i = 0; i < 80; i++) { const a = hsh(i, 1) * 6.28, v = (1.2 + 3.2 * hsh(i, 2)) * s, y = (4 + 6 * hsh(i, 3)) * s * l - 9 * l * l; if (y < -0.4) continue; _p2.set(o[0] + Math.cos(a) * (1.6 + v * l), o[1] + y, o[2] + Math.sin(a) * 0.5 * v * l); _q2.identity(); _s2.setScalar(s * (0.6 + 1.1 * hsh(i, 4)) * (1 - 0.5 * l)); _m2.compose(_p2, _q2, _s2); I_SPL(_m2); } };
const bg = (t, n = 5) => { for (let i = 0; i < n; i++) fleet(t, SY, [-13 + (i * 5.3) % 13, 0, -9 - i * 3.4], i, {s: 0.75, ry: 0.15 * Math.sin(i * 3)}); };
const arrow = (k, o, p, rz, s) => hold(ARW[k], o, p, rz, s);
// the arcade: ship 0 dangles from the claw between three others
const arcade = (t, u, cf) => { const top = V(AR, [0.4 - 0.5 * u + 0.15 * Math.sin(t * 5), 8.1, -1.0]), y = 4.6 + 1.6 * u; ship(1, AR, [-2.4, 2.8, -1.9], t, {s: 0.5, face: 'scared', sail: false, th: 6 + 3 * Math.sin(t * 5)}); ship(2, AR, [-0.4, 2.75, -1.4], t, {s: 0.5, face: 'shock', sail: false, th: 8 + 3 * Math.sin(t * 6 + 1)}); ship(3, AR, [-2.55, 2.7, -0.7], t, {s: 0.46, face: 'side', sail: false, th: 3 + 2 * Math.sin(t * 4)});
  const th = 58 + 6 * Math.sin(t * 6), a = th * PI / 180, s = 0.6; ship(0, AR, [top[0] - AR[0] - (4.95 * Math.cos(a) - 1.75 * Math.sin(a)) * s, y - (4.95 * Math.sin(a) + 1.75 * Math.cos(a)) * s, -0.6], t, {s, th, face: 'hit', fl: 1}); const g = onS(0, 5.05, 1.75); const hub = [g[0], g[1] + 0.66, g[2]]; claw(hub, {face: cf, s: 0.72}); chain([hub[0] + 0.05, 8.1, hub[2]], [hub[0], hub[1] + 0.5, hub[2]], 0.8); JOY.rotation.z = 0.45 * Math.sin(t * 9); };
// 1. HOOK (expectation): an arcade claw machine full of warships.
S(0, HG, AR, 'room', (t, k) => {
  arcade(t, ease(k), 'happy'); place(arc, AR, [-1.75, 0, 1.75]); L.act(arc, {face: 'happy', reach: V(AR, [-0.72, 2.45, 1.05]), tilt: 6 * Math.sin(t * 9)}); sparks(t, V(AR, [0.2, 5.6, 0.6]), 0.1, 10, 2.6);
  view(AR, [0, 5.0, 0, 13.4, 6, 3], [0, 5.3, 0, 12.4, -3, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(AR, [0, 5.2, -0.4]), fade: 0, sun: [3, 8, 12]});
// 2. HOOK (reality): the silent claw comes down over a real wall; the warship looks up.
S(HG, T.by, SY, 'sea', (t, k) => {
  bg(t); const y = 5.6 - 2.1 * ease(k); dangle(t, 4, y, {open: 0.7, face: 'smug'}); ship(0, SY, [-5.6, 0.05 * Math.sin(t * 2), 0], t, {face: 'side', row: 0.3}); crew(0, t);
  view(SY, [-1.6, 2.0, 0, 14.2, -9, 4], [-1.6, 1.7, 0, 12.8, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('warships', 1.5), 0.06, 0.2]]}, focusOn: () => V(SY, [-1.4, 2.4, 0.4]), whipIn: 1, fade: 0});
// 3. "By the nose." / "Like bath toys."
S(T.by, c('Like', 3.37), SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, T.by, at_('nose', 2.68) + 0.2)); haul(t, 4 + 18 * u, 4 + 26 * u, {face: 'shock', cf: 'happy'}); crew(0, t, [0.95, 2.9], {th: 30 * u, jit: 0.1 * u});
  view(SY, [-1.9, 3.0, 0, 9.6, 8, 4], [-1.7, 3.8, 0, 9.0, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('nose', 2.68), 0.08, 0.2]]}, focusOn: () => onS(0, 4.4, 0.8, 0.8), fade: 0});
S(c('Like', 3.37), T.ro, BT, 'room', (t, k) => {
  const u = ease(at(t, c('Like', 3.37), at_('toys', 3.72) + 0.1)), th = 14 + 44 * u, a = th * PI / 180, s = 0.62; const px = -1.6; ship(0, BT, [px, 2.05, -0.1], t, {s, th, face: 'hit', fl: 1, sail: true}); const g = onS(0, 5.05, 1.75), hub = [g[0], g[1] + 0.68, g[2]]; claw(hub, {face: 'happy', s: 0.72}); chain([hub[0], 11, hub[2]], [hub[0], hub[1] + 0.5, hub[2]], 0.8); hold(DUCK[0], BT, [1.55, 2.2 + 0.05 * Math.sin(t * 6), 0.35], 0.08 * Math.sin(t * 5), 1.5, PI); hold(DUCK[1], BT, [2.35, 2.2 + 0.05 * Math.sin(t * 6 + 2), 0.1], 0.08 * Math.sin(t * 5 + 1), 1.0, PI); DROPS(t, onS(0, 1.5, 0), 8, 0.7);
  view(BT, [0, 3.3, 0, 12.2, -6, 5], [0, 3.5, 0, 11.4, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('toys', 3.72), 0.08, 0.2]]}, focusOn: () => V(BT, [0.2, 3.4, 0]), whipIn: -1, sun: [3, 8, 12]});
// 4. "Rome sent sixty of them" / "to grab one Greek city."
S(T.ro, T.gr, O6, 'sea', (t, k) => {
  for (let i = 0; i < 60; i++) { const r = (i / 6) | 0, q = i % 6; fleet(t, O6, [-7.6 + q * 2.55 + (r % 2) * 1.2, 0, 3.5 - r * 3.1 - (t - T.ro) * 1.1], i, {s: 0.42, ry: 0.5}); }
  view(O6, [0, 1.6, -8, 19.5, -8, 24], [0, 1.8, -9, 18.5, 4, 21], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('sixty', 4.96), 0.07, 0.2]]}, focusOn: () => V(O6, [0, 0.8, -4]), whipIn: 1});
S(T.gr, T.sy, O6, 'sea', (t, k) => {
  for (let i = 0; i < 26; i++) { const r = (i / 6) | 0, q = i % 6; fleet(t, O6, [-7.6 + q * 2.6 + (r % 2) * 1.2, 0, -24 - r * 3.0], i, {s: 0.46, ry: 0.5}); } ship(0, O6, [-3.4, 0, -15], t, {face: 'smug', s: 1.25}); ship(3, O6, [0.6, 0, -19], t, {face: 'brave', s: 1.1});
  view(O6, [0.6, 2.2, -16, 17.5, 6, 6], [0.8, 2.0, -17, 15.8, -2, 6], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('one', 6.29), 0.06, 0.2]]}, focusOn: () => V(O6, [0, 1.6, -14.4]), fade: 0});
// 5. "Syracuse had thick walls," / "and one old math guy. Archimedes."
S(T.sy, T.on, F, 'field', (t, k) => {
  for (let i = 0; i < 6; i++) sol(i, F, [-4 + i * 1.6, FTOP + 0.05 * Math.abs(Math.sin(t * 6 + i)), -3.5], {team: 'm', s: 1.35}); place(rom, F, [0.1, 0, -1.35]); L.act(rom, {face: 'shock', reach: V(F, [0.75, 1.7, -2.4]), tilt: t > at_('walls', 8.54) ? 5 * Math.sin(t * 22) : -6}); sparks(t, V(F, [0.8, 1.7, -1.2]), at_('thick', 8.23), 7, 0.7);
  view(F, [0, 2.2, -2, 13.6, -10, 3], [0, 1.8, -2, 11.6, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('walls', 8.54), 0.06, 0.2]]}, focusOn: () => V(F, [0.1, 2.4, -1.4]), whipIn: -1});
S(T.on, T.fo, F, 'field', (t, k) => {
  const r = t > at_('Archimedes', 10.54) - 0.05; place(arc, F, [0, FTOP, -2.9]); L.act(arc, {face: r ? 'happy' : 'smirk', wave: r ? 100 + 28 * Math.sin(t * 12) : undefined, reach: r ? undefined : V(F, [0.45, FTOP + 1.1, -2.7]), tilt: 4 * Math.sin(t * 5)}); for (let i = 0; i < 4; i++) sol(i, F, [[-2.7, -1.7, 1.7, 2.7][i], FTOP, -3.6], {team: 'm', s: 1.3, rz: 0.06 * Math.sin(t * 6 + i)}); sparks(t, V(F, [0, FTOP + 2.0, -2.6]), at_('Archimedes', 10.54), 9, 1.1);
  view(F, [0, FTOP + 0.75, -2.6, 9.0, 8, 0], [0, FTOP + 0.95, -2.6, 7.2, -2, 0], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('math', 9.77), 0.05, 0.2], [at_('Archimedes', 10.54), 0.08, 0.2]]}, focusOn: () => V(F, [0, FTOP + 1.2, -2.7]), fade: 0});
// 6. "The Romans forgot to plan for him."
S(T.fo, T.gi, RC, 'field', (t, k) => {
  const r = t > at_('him', 12.96) - 0.35; hold(BOARD, RC, [0.45, 0, -0.6]); PLP.material.map = PLT[r ? 1 : 0]; place(gen, RC, [-1.35, 0, 0.6]); L.act(gen, {face: r ? 'shock' : 'smirk', reach: V(RC, [-0.7, r ? 1.5 : 2.4, 0.2]), tilt: r ? 6 * Math.sin(t * 22) : -3}); for (let i = 0; i < 8; i++) sol(i, RC, [-4 + i * 1.15, 0.04 * Math.abs(Math.sin(t * 7 + i)), -3.6], {team: 'r', s: 1.5});
  view(RC, [0.05, 1.95, 0, 9.4, -7, 3], [0.05, 1.95, 0, 8.4, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('him', 12.96) - 0.3, 0.08, 0.2]]}, focusOn: () => V(RC, [0, 1.9, 0.2]), whipIn: 1});
// 7. "A giant iron claw dropped over the wall," / "grabbed a ship," / "and up it went."
S(T.gi, T.gb, SY, 'sea', (t, k) => {
  bg(t); const d = at(t, at_('dropped', 14.79) - 0.15, at_('wall', 15.63) + 0.15), y = 7.9 - 0.4 * k - 4.0 * ease(d), b = -4 + 24 * (1 - d); dangle(t, b, Math.min(y, 5.9), {open: 0.9, face: d > 0.5 ? 'happy' : 'smug', s: 1.15}); ship(0, SY, [-5.8, 0.05 * Math.sin(t * 2), 0], t, {face: d > 0.2 ? 'shock' : 'side', row: 1 - d}); crew(0, t, [0.95, 3.2, 3.95], {jit: 0.12 * d}); place(arc, SY, [3.0, WH2, 0.0 + 0.95]); L.act(arc, {face: 'smirk', reachL: V(SY, [2.5, 5.7, 1.0])});
  view(SY, [-0.8, 3.6, 0, 14.6, 9, 3], [-1.0, 2.3, 0, 13.6, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('claw', 14.46), 0.05, 0.2]]}, focusOn: () => [CLAW.position.x, CLAW.position.y, 0.5], whipIn: -1});
S(T.gb, T.up, SY, 'sea', (t, k) => {
  bg(t); const h = at_('grabbed', 16.08) + 0.12, l = t - h; haul(t, 4, 2 + 5 * Math.max(0, Math.min(1, l * 3)), {face: 'hit', cf: 'happy', fl: 1}); if (l < 0) CU.fg.forEach(f => { f.rotation.z = 0.5; }); const g = onS(0, 4.8, 1.3, 0.8); sparks(t, g, h, 10, 1.3); crew(0, t, [0.95, 2.9], {jit: 0.2}); const j = shake(t, h, 0.1);
  view(SY, [-2.0 + j, 1.5 + j, 0, 9.4, -6, 4], [-1.9, 1.5, 0, 8.6, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('grabbed', 16.08) + 0.12, 0.09, 0.2]]}, focusOn: () => onS(0, 4.3, 0.9, 0.8), fade: 0});
S(T.up, T.th, SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, T.up, at_('went', 17.32) + 0.2)); haul(t, 4 + 32 * u, 6 + 56 * u, {face: 'shock', cf: 'happy', wf: 'happy'}); crew(0, t, [0.95, 2.6, 3.7], {th: 56 * u, jit: 0.15, slide: 0.5 * u}); DROPS(t, onS(0, 3, -0.6, 0.8), 12, 0.8);
  view(SY, [-1.4, 3.2, 0, 14.0, 4, 3], [-1.2, 4.4, 0, 14.6, -4, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('up', 16.92), 0.07, 0.2]]}, focusOn: () => onS(0, 3.6, 0.6, 0.6), fade: 0});
// 8. "Three ancient historians swear it happened."
S(T.th, T.so, LB, 'room', (t, k) => {
  const h = at_('swear', 19.16) - 0.1, l = t > h; [[pol, -1.35, 0.3], [liv, 0, 0.9], [plu, 1.35, 0.3]].forEach(([m, x, z], i) => { const on = t > T.th + 0.05 + i * 0.28, j = on ? 0.25 * Math.abs(Math.sin((t - T.th - i * 0.28) * 9)) * Math.exp(-(t - T.th - i * 0.28) * 4) : 0; place(m, LB, [x, j, z]); L.act(m, {face: l ? 'happy' : 'smirk', wave: l ? 150 + 6 * Math.sin(t * 16 + i) : undefined, reachL: V(LB, [x - 0.3, 0.95, z + 0.2]), tilt: 3 * Math.sin(t * 5 + i * 2)}); hold(SCR[i], LB, [x - 0.28, 0.85 + j, z + 0.32], 0.1 * Math.sin(t * 5 + i), 0.75); });
  view(LB, [0, 1.45, 0.3, 9.8, 7, 3], [0, 1.4, 0.3, 8.6, -3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('historians', 18.6), 0.05, 0.2], [at_('swear', 19.16), 0.07, 0.2]]}, focusOn: () => V(LB, [0, 1.6, 0.8]), whipIn: 1, sun: [3, 8, 12]});
// 9. "Soon, if a bit of rope showed on the wall," / "the Romans ran." / "From a rope."
const army = (t, run, o = F) => { for (let i = 0; i < 16; i++) { const r = (i / 8) | 0, q = i % 8, x = -3.1 + q * 0.9 + r * 0.4; sol(i, o, [x * (1 + 0.12 * run), 0.05 * Math.abs(Math.sin(t * (run ? 16 : 5) + i)) * (run ? 5 : 1), -1.2 + r * 0.95 + run * (3.4 + hsh(i) * 1.4)], {team: 'r', s: 1.35, ry: run ? 0.25 * Math.sin(i * 2 + t * 6) : PI + 0.2 * Math.sin(i), rz: run ? 0.2 * Math.sin(t * 15 + i) : 0.03 * Math.sin(t * 4 + i), rx: run ? 0.2 : 0}); } };
S(T.so, T.ru, F, 'field', (t, k) => {
  const u = ease(at(t, at_('rope', 21.54) - 0.35, at_('rope', 21.54) + 0.15)); ropeAt(F, 0.6, FTOP + 0.05, -2.35, 0.1 + 1.5 * u, t, 0.2); for (let i = 0; i < 5; i++) sol(i + 3, F, [-2.6 + i * 1.3, 0.05 * Math.abs(Math.sin(t * 5 + i)), -0.9], {team: 'r', s: 1.35, ry: PI - 0.3 + 0.15 * i}); place(rom, F, [-1.0, 0, 0.6]); L.act(rom, {face: u > 0.4 ? 'shock' : 'smirk', reach: u > 0.4 ? V(F, [0.0, 2.6, 0.2]) : undefined, tilt: u > 0.4 ? 5 * Math.sin(t * 24) : 0});
  view(F, [0, 2.9, -1.6, 13.0, -7, 1], [0.1, 2.5, -1.6, 12.0, 3, 1], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rope', 21.54), 0.07, 0.2]]}, focusOn: () => V(F, [0.3, 3.4, -1.8]), whipIn: -1});
S(T.ru, T.fr, F, 'field', (t, k) => {
  ropeAt(F, 0.6, FTOP + 0.05, -2.35, 1.6, t, 0.2); army(t, ease(at(t, T.ru - 0.1, T.fr + 0.35))); place(rom, F, [-0.7 + 0.3 * k, 0.12 * Math.abs(Math.sin(t * 14)), 1.6 + 1.6 * k]); L.act(rom, {face: 'shock', walk: t * 20, lean: 8 * Math.sin(t * 14), wave: 140}); dustAt(t * 2, V(F, [0, 0, 1.4]), 12, 1.1, 2.8);
  view(F, [0, 2.1, 0, 13.4, 8, 6], [0, 1.6, 0.8, 13.0, -2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('ran', 23.06), 0.08, 0.2]]}, focusOn: () => V(F, [0, 1.9, 1.2]), fade: 0});
S(T.fr, T.bu, F, 'field', (t, k) => {
  ropeAt(F, 0.55, FTOP + 0.75, -2.3, 1.5, t, 0.25); place(arc, F, [-0.35, FTOP, -2.75]); L.act(arc, {face: 'happy', reach: V(F, [0.5, FTOP + 0.8, -2.4]), tilt: 5 * Math.sin(t * 6)});
  view(F, [0.1, FTOP + 0.35, -2.4, 7.6, 5, -1], [0.1, FTOP + 0.4, -2.4, 6.6, -2, -1], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rope', 23.94), 0.08, 0.2]]}, focusOn: () => V(F, [0, FTOP + 1.0, -2.5]), fade: 0});
// 10. "But how does a wall lift a whole warship?" / "It doesn't."
S(T.bu, T.it, SY, 'sea', (t, k) => {
  bg(t); haul(t, 26 + 3 * Math.sin(t * 2), 40 + 3 * Math.sin(t * 2), {face: 'side', cf: 'smug', fl: 0.5}); crew(0, t, [0.95, 2.4], {th: 40, jit: 0.1}); QS.slice(0, 3).forEach((q, i) => mark(q, SY, [-4.2 + i * 1.5, 6.3 + (i === 1 ? 0.5 : 0) + 0.12 * Math.sin(t * 7 + i), 0.9], 2.6 * popU(t, at_('how', 24.86) + i * 0.16)));
  view(SY, [-1.5, 3.9, 0, 15.6, -10, 3], [-1.5, 3.9, 0, 14.0, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('whole', 26.17), 0.07, 0.2]]}, focusOn: () => onS(0, 3.4, 0.6, 0.7), whipIn: 1});
S(T.it, T.he, SY, 'sea', (t, k) => {
  bg(t); const tp = rig(36 - 4 * k, 'hit'), x0 = tp[0] - 2.6, y = 3.0 + 0.12 * Math.sin(t * 30); ship(0, SY, [x0, y, 0], t, {th: 3 * Math.sin(t * 9), face: 'smug', row: 0.2}); const hub = [tp[0], y + 4.6, 0]; const a = onS(0, 0.6, 1.0), b = onS(0, 4.6, 1.3); claw([tp[0], y + 3.4, 0], {face: 'hit', open: 0.6 + 0.2 * Math.sin(t * 30)}); chain(tp, [tp[0], y + 4.1, 0]); chain([tp[0] - 0.3, y + 3.1, 0], a); chain([tp[0] + 0.3, y + 3.1, 0], b); DROPS(t, [tp[0], y + 3.4, 0.7], 10, 0.6);
  view(SY, [-0.7, 4.7, 0, 14.6, 5, 2], [-0.7, 4.7, 0, 13.8, -2, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_("doesn't", 27.39), 0.08, 0.2]]}, focusOn: () => onS(0, 3.2, 0.5, 0.8), fade: 0});
// 11. "Here's the trick:" / "it only lifts the nose." / "The sea holds the rest."
S(T.he, T.li, F, 'field', (t, k) => {
  const h = at_('trick', 28.68); place(arc, F, [0, FTOP, -2.8]); L.act(arc, {face: 'happy', reach: V(F, [0.5, FTOP + 1.75, -2.6]), tilt: 4 * Math.sin(t * 6)}); mark(BULB, F, [-0.02, FTOP + 2.65 + 0.03 * Math.sin(t * 9), -2.6], 1.35 * popU(t, h - 0.1));
  view(F, [0, FTOP + 1.15, -2.6, 7.4, 7, 0], [0, FTOP + 1.15, -2.6, 6.4, -2, 0], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('trick', 28.68), 0.08, 0.2]]}, focusOn: () => V(F, [0, FTOP + 1.3, -2.7]), whipIn: -1});
S(T.li, T.se, SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, at_('lifts', 29.57) - 0.1, at_('nose', 30.06) + 0.25)); haul(t, 6 + 16 * u, 6 + 24 * u, {face: 'shock', cf: 'happy', fl: 0.6}); const g = onS(0, 5.0, 0.2, 1.2); arrow(0, SY, [g[0] + 1.0, g[1] + 0.9 + 0.25 * Math.sin(t * 11), 1.0], 0, 0.8 * popU(t, at_('nose', 30.06) - 0.2)); crew(0, t, [0.95, 2.9], {th: 26 * u});
  view(SY, [-1.0, 2.6, 0, 11.8, -6, 4], [-0.8, 3.0, 0, 11.0, 3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('nose', 30.06), 0.08, 0.2]]}, focusOn: () => onS(0, 4.4, 0.7, 0.8), fade: 0});
S(T.se, T.be, SY, 'sea', (t, k) => {
  bg(t); haul(t, 22, 30, {face: 'side', cf: 'smug', fl: 0.4}); crew(0, t, [0.95, 2.4], {th: 30}); const g = onS(0, 0.9, 0); const p = popU(t, at_('sea', 30.83)); SEAF.position.set(g[0] + 1.35, -0.32 + 0.06 * Math.sin(t * 5), 5.95); SEAF.scale.setScalar(Math.max(0.01, 0.8 * p)); SEAF.material.map = PF[t > at_('holds', 31.08) ? 'happy' : 'smug']; for (const q of [0]) arrow(2, SY, [g[0] - 1.0, 0.95 + 0.22 * Math.sin(t * 10), 1.5], 0, 0.7 * popU(t, at_('holds', 31.08)));
  view(SY, [-2.5, 0.7, 0, 12.4, 6, 5], [-2.8, 0.1, 0, 11.6, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rest', 31.58), 0.07, 0.2]]}, focusOn: () => onS(0, 1.4, 0.6, 0.8), fade: 0});
// 12. "Behind the wall, a giant seesaw." / "Lead weight on one end," / "claw on the other."
S(T.be, T.le, SY, 'sea', (t, k) => {
  const u = ease(at(t, T.be, at_('giant', 33.3) + 0.2)); haul(t, 8 + 7 * Math.sin((t - T.be) * 2.6), 12 + 9 * Math.sin((t - T.be) * 2.6), {face: 'scared', cf: 'happy', wf: 'happy'}); for (let i = 0; i < 3; i++) sol(i + 2, SY, [5.4 + i * 1.7, 1.22 + 0.2 * Math.abs(Math.sin(t * 6 + i)), 0.7], {team: 'm', s: 1.25});
  view(SY, [0.6 + 2.4 * u, 4.3, 0, 14.5 + 4.0 * u, -4, 3], [0.6 + 2.4 * u, 4.3, 0, 14.5 + 3.7 * u, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('seesaw', 33.61), 0.06, 0.2]]}, focusOn: () => V(SY, [3.0, 5.4, 0.6]), whipIn: 1});
S(T.le, T.cl, SY, 'sea', (t, k) => {
  const w = at_('weight', 34.73); haul(t, 10, 14, {wf: t > w ? 'smug' : 'sleep'}); place(mac, SY, [5.05, 1.22, 0.9]); L.act(mac, {face: 'happy', reach: V(SY, [5.75, 2.9, 1.0]), tilt: 4 * Math.sin(t * 6)}); sparks(t, [WGT.position.x, WGT.position.y - 0.8, 1.0], w, 8, 1.3);
  view(SY, [6.1, 3.5, 0, 9.6, 8, 3], [6.2, 3.5, 0, 8.4, -1, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('weight', 34.73), 0.07, 0.2]]}, focusOn: () => [WGT.position.x, WGT.position.y - 0.7, 0.6], fade: 0});
S(T.cl, T.we, SY, 'sea', (t, k) => {
  bg(t); const y = 4.3 + 0.1 * Math.sin(t * 6), l = t - at_('claw', 35.84); dangle(t, 12, y, {open: 0.5 + 0.5 * Math.abs(Math.sin(l * 9)), face: 'happy', s: 1.25});
  view(SY, [-1.1, 4.1, 0, 7.8, -7, 1], [-1.1, 4.1, 0, 6.8, 2, 1], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('claw', 35.84), 0.07, 0.2]]}, focusOn: () => [CLAW.position.x, CLAW.position.y, 0.5], fade: 0});
// 13. "Weight goes down, nose goes up."
S(T.we, T.no, SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, at_('Weight', 36.93), at_('up', 38.2) + 0.15)); haul(t, -4 + 40 * u, 2 + 58 * u, {face: 'shock', cf: 'happy', wf: 'happy'}); crew(0, t, [0.95, 2.6], {th: 58 * u, jit: 0.1}); arrow(1, SY, [WGT.position.x + 1.35, WGT.position.y - 0.6 + 0.2 * Math.sin(t * 11), 0.9], PI, 0.75 * popU(t, at_('down', 37.27) - 0.15)); const g = onS(0, 5, 0.2); arrow(0, SY, [g[0] - 2.3, g[1] + 0.9 + 0.2 * Math.sin(t * 11), 1.0], 0, 0.75 * popU(t, at_('nose', 37.8) - 0.05));
  view(SY, [2.0, 4.1, 0, 20.4, -4, 3], [1.75, 4.3, 0, 19.4, 3, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('up', 38.2), 0.06, 0.2]]}, focusOn: () => V(SY, [1.6, 5.0, 0.6]), whipIn: -1});
// 14. "Now the ship stands on its tail."
S(T.no, T.an, SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, T.no, at_('tail', 40.12))); haul(t, 36 + 5 * u, 60 + 19 * u, {face: t > at_('tail', 40.12) ? 'hit' : 'scared', cf: 'smug', wf: 'happy'}); for (let i = 0; i < 2; i++) swimmer(i, SY, [-4.0 + i * 0.9 - 0.2 * k, 0.12, 1.15], t); hold(DUCK[0], SY, [-4.9, 0.1 + 0.06 * Math.sin(t * 5), 1.0], 0.08 * Math.sin(t * 4), 1.0);
  view(SY, [-1.0, 3.5, 0, 13.4, 8, 3], [-0.9, 3.7, 0, 12.8, -3, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('tail', 40.12), 0.08, 0.2]]}, focusOn: () => onS(0, 3.5, 0.5, 0.8), fade: 0});
// 15. "And then Archimedes lets go."
S(T.an, c('lets', 41.68), SY, 'sea', (t, k) => {
  haul(t, 41, 79, {face: 'scared', fl: 0.4}); place(arc, SY, [3.05, WH2 + 0.14, 0.9]); L.act(arc, {face: 'smirk', reach: V(SY, [3.5, 6.0, 1.0]), tilt: 3 * Math.sin(t * 5)}); hold(LINE, SY, [3.55, 5.3, 0.95], 0, 1.7);
  view(SY, [2.2, 5.3, 0.4, 9.2, -9, 1], [2.4, 5.4, 0.6, 8.0, -1, 1], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('Archimedes', 41.06), 0.07, 0.2]]}, focusOn: () => V(SY, [3.0, 5.7, 0.9]), whipIn: 1});
S(c('lets', 41.68), T.sm, SY, 'sea', (t, k) => {
  bg(t); const h = at_('go', 41.92), l = t - h; const hub = haul(t, 41, 79, {face: 'hit', cf: l > 0 ? 'happy' : 'smug', fl: l > 0 ? 1 : 0.2}); if (l > 0) { CU.fg.forEach(f => { f.rotation.z = 0.62; }); const q = Math.max(0, l - 0.28), g = SHIP[0].position; ship(0, SY, [g.x, 0.1, 0], t, {th: 79 - 60 * q * q * 2.2, face: 'shock', fl: 1}); }
  view(SY, [-0.9, 4.6, 0, 12.4, 4, 2], [-1.0, 4.4, 0, 12.0, -1, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('go', 41.92), 0.08, 0.2]]}, focusOn: () => onS(0, 3.6, 0.5, 0.8), fade: 0});
// 16. "Some ships flipped." / "Others filled like bathtubs."
S(T.sm, T.ot, SY, 'sea', (t, k) => {
  bg(t); dangle(t, 30, 6.2, {open: 0.8, face: 'happy'}); const h = T.sm + 0.22, l = t - h, u = at(t, T.sm - 0.05, h), r = ease(at(l, 0.12, 0.62)); ship(0, SY, [-4.7, l < 0 ? 0.1 : 0.1 + 0.45 * r + 0.12 * Math.sin(l * 9) * Math.exp(-l * 1.5), 0], t, {th: l < 0 ? 48 * (1 - u * u) : 4 * Math.sin(l * 8) * Math.exp(-l * 2), roll: PI * r, face: 'hit', fl: 1, sail: r < 0.4}); splash(t, V(SY, [-2.2, 0, 0.7]), h, 1); if (l > 0.55) { SEAF.position.set(...V(SY, [-1.6, 0.98, 1.0])); SEAF.scale.setScalar(0.72); SEAF.material.map = PF.hit; } for (let i = 0; i < 2; i++) if (l > 0.4) swimmer(i, SY, [-5.2 + i * 6.0, 0.1, 1.2], t); const j = shake(t, h, 0.12);
  view(SY, [-2.0 + j, 2.0 + j, 0, 12.4, -5, 5], [-2.0, 1.8, 0, 11.6, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('flipped', 43.34), 0.08, 0.2]]}, focusOn: () => V(SY, [-2.0, 0.9, 0.9]), fade: 0});
S(T.ot, T.co, SY, 'sea', (t, k) => {
  bg(t); const u = ease(at(t, at_('filled', 44.23), at_('bathtubs', 44.74) + 0.4)); ship(1, SY, [-4.9, -0.1 - 0.42 * u + 0.05 * Math.sin(t * 3), 0], t, {th: 5 + 4 * u, face: u > 0.6 ? 'happy' : 'scared', row: 0, sail: false}); const a = [1.1, 2.0, 2.9]; a.forEach((x, i) => { const p = onS(1, x, 0.8, 0); sol(i + 33, [0, 0, 0], p, {team: 'r', s: 1.15, rz: 0.12 * Math.sin(t * 7 + i * 2)}); }); const d = onS(1, 3.75, 1.02, 0.1); hold(DUCK[0], [0, 0, 0], [d[0], d[1] + 0.06 * Math.sin(t * 6), d[2]], 0.1 * Math.sin(t * 5), 1.35); BUB.forEach((b, i) => { const p = onS(1, 0.5 + (i * 0.41) % 3.9, 1.0 + 0.12 * hsh(i), -0.3 + 0.75 * hsh(i, 2)); b.position.set(...p); b.scale.setScalar(Math.max(0.01, u * (0.9 + 0.2 * Math.sin(t * 5 + i)))); }); wisps(t, onS(1, 2.2, 1.6, 0.4), 6, 1.6, '#ffffff', 0.6, 1.4);
  view(SY, [-2.3, 1.7, 0, 10.8, 6, 6], [-2.3, 1.7, 0, 9.8, -3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('bathtubs', 44.74), 0.08, 0.2]]}, focusOn: () => onS(1, 2.8, 0.8, 0.6), whipIn: -1});
// 17. "The Roman commander joked" / "that Archimedes used them as cups."
S(T.co, T.ar, RC, 'field', (t, k) => {
  place(gen, RC, [-0.65, 0, 1.0]); L.act(gen, {face: t > at_('joked', 46.57) ? 'happy' : 'smirk', reach: V(RC, [0.05, 1.45, 1.2]), tilt: 5 * Math.sin(t * 8)}); place(rom2, RC, [0.95, 0, 0.7]); L.act(rom2, {face: t > at_('joked', 46.57) + 0.2 ? 'happy' : 'shock', tilt: -5 * Math.sin(t * 9)}); for (let i = 0; i < 7; i++) sol(i, RC, [-3.6 + i * 1.2, 0.1 * Math.abs(Math.sin(t * 9 + i)), -3.2], {team: 'r', s: 1.5});
  view(RC, [0.1, 1.65, 0.6, 8.2, -7, 3], [0.1, 1.65, 0.6, 7.2, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('joked', 46.57), 0.07, 0.2]]}, focusOn: () => V(RC, [0, 1.4, 0.9]), whipIn: 1});
S(T.ar, T.rq, F, 'field', (t, k) => {
  const h = at_('cups', 48.39) - 0.15, u = ease(at(t, h - 0.45, h)); place(arc, F, [-0.55, FTOP, -2.9]); const p = [0.35 - 0.0 * u, FTOP + 1.05 + 0.42 * u, -2.35]; const th = 178 - 0 * u; ship(2, F, [p[0] + 1.12, p[1] - 0.16 + 0.42 * u, p[2]], t, {s: 0.36, th: 0, ry: PI, face: 'scared', row: 0, sail: false}); SHIP[2].userData.in.rotation.z = -0.35 * u; SHIP[2].userData.f.visible = false; L.act(arc, {face: u > 0.8 ? 'happy' : 'smirk', reach: V(F, [p[0] + 0.1, p[1] + 0.05, p[2]]), tilt: -8 * u}); DROPS(t, V(F, [p[0] - 0.3, p[1] + 0.35, p[2]]), u > 0.5 ? 7 : 0, 0.15); for (let i = 0; i < 2; i++) sol(i, F, [i ? 2.6 : -2.6, FTOP, -3.6], {team: 'm', s: 1.3});
  view(F, [0.15, FTOP + 1.0, -2.5, 7.6, 5, 0], [0.15, FTOP + 1.05, -2.5, 6.6, -2, 0], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('cups', 48.39), 0.08, 0.2]]}, focusOn: () => V(F, [0, FTOP + 1.3, -2.5]), fade: 0});
// 18. "So Rome quit attacking," / "and waited."
S(T.rq, T.wa, F, 'field', (t, k) => {
  const h = at_('quit', 49.7); for (let i = 0; i < 7; i++) sol(i, F, [-3.3 + i * 1.1, 0.04 * Math.abs(Math.sin(t * 8 + i)), -0.7], {team: 'r', s: 1.35, ry: 0.2 * Math.sin(i), rz: 0.06 * Math.sin(t * 8 + i)}); place(gen, F, [0, 0, 0.7]); L.act(gen, {face: 'down', wave: 60 + 20 * Math.sin(t * 9), tilt: 5}); dangle2(t);
  view(F, [0.1, 1.9, -0.6, 10.8, 7, 3], [0.2, 1.7, -0.4, 10.0, -2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('quit', 49.7), 0.06, 0.2]]}, focusOn: () => V(F, [0, 1.6, 0.4]), whipIn: -1});
function dangle2(t) { claw(V(F, [1.75, FTOP - 1.5 + 0.15 * Math.sin(t * 3), -1.7]), {open: 0.5, face: 'smug'}); chain(V(F, [1.75, 12, -1.7]), V(F, [1.75, FTOP - 0.8 + 0.15 * Math.sin(t * 3), -1.7])); }
S(T.wa, T.en, RC, 'dawn', (t, k) => {
  const n = Math.min(3, Math.floor(at(t, T.wa, at_('waited', 50.59) + 0.35) * 4)); CHAIR.slice(0, 2).forEach((c2, i) => { hold(c2, RC, [i ? 1.25 : -1.1, 0, 0.2], 0, 1.25); sol(i, RC, [i ? 1.35 : -1.0, 0.5, 0.35], {team: 'r', s: 1.45, rz: 0.35 + 0.03 * Math.sin(t * 3 + i)}); }); hold(DAYS, RC, [0.05, 0.35, -1.3], 0, 1.15); DPL.material.map = DTX[n]; zzz(t, V(RC, [-1.6, 2.0, 0.8]));
  view(RC, [0.1, 1.75, 0, 9.6, -6, 4], [0.1, 1.75, 0, 8.6, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('waited', 50.59), 0.06, 0.2]]}, focusOn: () => V(RC, [0, 1.6, 0.2]), fade: 0});
// 19. "Greek engineers." / "Masters of fishing."
S(T.en, T.ma, SY, 'sea', (t, k) => {
  bg(t); dangle(t, 14, 4.6, {open: 0.3, face: 'happy'}); place(arc, SY, [3.0, WH2 + 0.14, 0.9]); L.act(arc, {face: 'smirk', reachL: V(SY, [2.4, 5.9, 1.0]), tilt: 3 * Math.sin(t * 5)});
  view(SY, [0.9, 4.9, 0.4, 12.4, 9, 1], [1.0, 5.0, 0.4, 11.4, 1, 1], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(SY, [2.0, 5.4, 0.8]), whipIn: 1});
S(T.ma, T.pk, F, 'field', (t, k) => {
  const h = at_('fishing', 52.96), l = t - h, u = ease(at(t, T.ma, h)); place(arc, F, [-1.1, FTOP, -2.75]); const hand = [-0.6, FTOP + 0.95, -2.35], a = -0.75 + 0.05 * Math.sin(t * 6); hold(ROD, F, hand, a); const tip = [hand[0] - Math.sin(a) * 3.4, hand[1] + Math.cos(a) * 3.4, -2.35]; const th = 82 + 5 * Math.sin(t * 7), s = 0.5, y = 2.0 + 1.0 * u + 0.1 * Math.sin(t * 7); const ang = th * PI / 180, bx = (4.95 * Math.cos(ang) - 1.75 * Math.sin(ang)) * s; ship(0, F, [tip[0] - bx, y, -1.5], t, {s, th, face: l > 0 ? 'hit' : 'scared', fl: 1}); const g = onS(0, 5.05, 1.8); seg(LINE, V(F, tip), g); L.act(arc, {face: 'happy', reach: V(F, hand), reachL: V(F, [hand[0] - 0.25, hand[1] - 0.2, -2.4]), lean: -5, tilt: 3 * Math.sin(t * 6)}); DROPS(t, onS(0, 0.4, 0, 0.5), 8, 0.4);
  view(F, [0.35, FTOP - 0.3, -2, 12.8, -5, 1], [0.35, FTOP - 0.2, -2, 11.8, 3, 1], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('fishing', 52.96), 0.08, 0.2]]}, focusOn: () => V(F, [0.3, FTOP + 0.3, -1.9]), fade: 0});
// 20. "So before you park your warship," / "remember..."
S(T.pk, T.re, SY, 'sea', (t, k) => {
  bg(t); const x = -9.4 + 3.6 * ease(at(t, T.pk - 0.2, at_('warship', 54.61))); ship(0, SY, [x, 0.05 * Math.sin(t * 2), 0], t, {face: t > at_('warship', 54.61) + 0.2 ? 'side' : 'happy'}); crew(0, t); hold(NOP, SY, [0.75, 0.9, 0.55]); const y = 8.2 - 2.4 * ease(at(t, at_('park', 54.23), T.re)); dangle(t, 22, Math.min(y, 7.0), {open: 0.8, face: 'smug'});
  view(SY, [-1.7, 2.1, 0, 14.6, 7, 4], [-1.6, 1.9, 0, 13.4, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('park', 54.23), 0.06, 0.2]]}, focusOn: () => V(SY, [-1.4, 2.4, 0.6]), whipIn: -1});
S(T.re, SEC, AR, 'room', (t, k) => {
  arcade(t - T.re, 0, 'smug'); place(arc, AR, [-1.75, 0, 1.75]); L.act(arc, {face: 'smirk', reach: V(AR, [-0.72, 2.45, 1.05]), tilt: 6 * Math.sin(t * 7)});
  view(AR, [0, 4.8, 0, 13.8, -4, 3], [0, 5.0, 0, 13.4, 6, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(AR, [0, 5.0, -0.4]), whipIn: 1, sun: [3, 8, 12]});
