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
const boingB = (t, t0, b) => t < t0 ? 0 : b * (1 - Math.cos((t - t0) * 26) * Math.exp(-(t - t0) * 7));   // a wobbling bend
const holdR = (m, o, s, p, rz, look, b = 0, from = 0.2) => { put(s, o, p, rz, b, from); L.act(m, {...look, reach: V(o, p)}); };
const T = {bz: wsb('bronze') + 0.03, ir: wsb('This', 2), gk: wsb('One'), ga: wsb('Gauls'), ft: wsb('With'), so: wsb('So'), n1: wsb('Not'), gd: wsb('Good'), n2: wsb('Not', 2), fu: wsb('Their', 2), it: wsb('It', 5), bt: wsb('So', 2), hi: wsb('Hint'), nd: wsb('Bronze', 4), an: wsb('And'), sh: wsb('One', 2), mi: wsb('mine'), he: wsb("Here's"), io: wsb('iron', 3), hl: wsb('Hills'), sw: wsb('Swamps'), my: wsb('Maybe'), nb: wsb('So', 3), ev: wsb('iron', 4), th: wsb('Then'), qu: wsb('and', 2), st: wsb('Steel'), ia: wsb('iron', 5), ma: wsb('Masters'), lo: wsb('So', 4)};
const HG = 0.8;
// 1. HOOK (expectation): a giant sword falls from the sky and slices an anvil like a cake.
S(0, HG, A, 'field', (t, k) => {
  const u = at(t, 0, 0.2), c = ease(at(t, 0.1, 0.5)); PLINTH.position.set(...V(A, [0, 0, 1])); const y = 0.5 + 0.24 * c;
  ANVL.position.set(...V(A, [-0.02 - 0.55 * c, y, 1])); ANVL.rotation.z = 0.5 * c; ANVR.position.set(...V(A, [0.02 + 0.55 * c, y, 1])); ANVR.rotation.z = -0.5 * c;
  BIG.position.set(...V(A, [0, 6.9 - 1.0 * Math.min(1, 0.45 + 0.55 * u) , 1.45])); BIG.rotation.z = PI; dustAt(t + 0.4, V(A, [0, 0.5, 1.7]), 8, 1.2, 1.3); sparks(t, V(A, [0, 1.7, 2.0]), 0.05, 10, 2.2);
  place(ismith, A, [-1.75, 0, -0.6]); L.act(ismith, {face: 'shock'}); place(bsmith, A, [1.75, 0, -0.6]); L.act(bsmith, {face: 'shock'});
  view(A, [0, 2.2, 1, 9.6, 8, 5], [0, 2.1, 1, 8.8, -3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.4, 1]), fade: 0});
// 2. HOOK (reality): the same move on a watermelon. The sword bends, the melon is bored.
S(HG, T.bz, A, 'field', (t, k) => {
  const h = HG + 0.2, sw = at(t, HG - 0.05, h); PLINTH.position.set(...V(A, [0.4, 0, 1])); melonAt(A, [0.4, 0.5, 1], 'bored', 0.12 * Math.max(0, Math.sin((t - h) * 24)) * Math.exp(-Math.max(0, t - h) * 6) * (t > h ? 1 : 0));
  place(ismith, A, [-1.35, 0, 1.0]); holdR(ismith, A, BIGI, [-0.85, 1.25, 1.65], 0.35 + 0.95 * sw, {face: t > h ? 'shock' : 'angry'}, 0, 0.2); BIGI.scale.setScalar(0.62); BIGI.rotation.z = -(0.2 + 0.92 * sw); BIGI.userData.bend(-boingB(t, h, 1.5), 0.45);
  sparks(t, V(A, [0.4, 1.8, 1.8]), h, 6, 1.0);
  view(A, [-0.3, 1.45, 1, 6.4, -6, 4], [-0.2, 1.4, 1, 5.7, 4, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0.2, 1.1, 1]), fade: 0});
// 3. "bronze. Hard. Shiny. Never rusts." The bronze smith shows off his sword; the rain gives up.
S(T.bz, T.ir, A, 'field', (t, k) => {
  place(bsmith, A, [-0.35, 0, 1]); const rs = t > word('Never') - 0.1; holdR(bsmith, A, SW.bronze, [0.32, 1.1, 1.2], -0.12 + 0.06 * Math.sin(t * 4), {face: rs ? 'happy' : 'smirk', tilt: 3 * Math.sin(t * 3)}); SW.bronze.scale.setScalar(1.35);
  sparks(t, V(A, [0.35, 2.0, 1.4]), word('Hard'), 6, 0.6); if (t > word('Shiny') - 0.05 && !rs) sparks(t, V(A, [0.4, 1.8, 1.4]), word('Shiny'), 9, 0.9);
  if (rs) { CLOUDP.position.set(...V(A, [0.3, 3.15 + 1.2 * (1 - popU(t, word('Never') - 0.1, 0.2)), 1])); rain(t, V(A, [0.3, 3.0, 1.35]), 0.8, 2.6); }
  view(A, [0, 1.6, 1, 6.6, 10, 4], [0.05, 1.6, 1, 5.6, -6, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Hard'), 0.08, 0.2], [word('Shiny'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.3, 1]), fade: 0.08, whipIn: -1});
// 4. "This is early iron. It bends." The iron smith's sword droops.
S(T.ir, T.gk, A, 'field', (t, k) => {
  const b = boingB(t, word('bends') - 0.02, 2.5); place(ismith, A, [-0.45, 0, 1]); holdR(ismith, A, SW.iron, [0.2, 1.1, 1.2], -0.25, {face: b > 0.1 ? 'shock' : 'smirk', tilt: b > 0.1 ? 6 : 0}, b, 0.2); SW.iron.scale.setScalar(1.45);
  place(bsmith, A, [1.75, 0, -0.1]); L.act(bsmith, {face: b > 0.1 ? 'happy' : 'tired', tilt: b > 0.1 ? 5 * Math.sin(t * 16) : 0});
  view(A, [0.25, 1.45, 1, 6.6, -10, 4], [0.25, 1.45, 1, 5.9, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('bends'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 1.2, 1]), whipIn: 1});
// 5a. "One Greek writer says" the writer reads from his scroll.
S(T.gk, T.ga, A, 'field', (t, k) => {
  place(poly, A, [0, 0, 1]); SCROLL.position.set(...V(A, [0.38, 0.72, 1.35])); SCROLL.scale.setScalar(0.72); SCROLL.rotation.z = 0.04 * Math.sin(t * 6); L.act(poly, {face: 'smirk', reach: V(A, [0.68, 0.75, 1.4]), reachL: V(A, [0.1, 0.72, 1.4]), tilt: 3 * Math.sin(t * 5)});
  view(A, [0.1, 1.35, 1, 5.2, 12, 4], [0.1, 1.35, 1, 4.7, 2, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.3, 1]), whipIn: -1});
// 5b. "Gauls had to straighten their swords mid-battle." Bent sword; the opponent looks at his nails.
const battle = (t, stomp) => { SOL.slice(0, 6).forEach((m, i) => { const sd = i < 3 ? -1 : 1, j = i % 3; place(m, A, [sd * (2.3 + j * 0.95), 0, -1.2 - j * 0.9]); holdR(m, A, RACK[i], [sd * (2.3 + j * 0.95) + 0.45, 1.05, -1.0 - j * 0.9], -sd * 0.3 + 0.25 * Math.sin(t * 9 + i), {face: i % 2 ? 'angry' : 'smirk', lean: -sd * 4}); }); };
S(T.ga, T.ft, A, 'field', (t, k) => {
  battle(t); const st = ease(at(t, word('straighten') - 0.1, word('swords'))); place(gaul, A, [-0.75, 0, 1.1]); holdR(gaul, A, SW.iron, [-0.15, 1.15, 1.35], -0.35 - 0.1 * Math.sin(t * 11) * st, {face: t < word('straighten') ? 'shock' : 'angry', lean: 3 * st * Math.sin(t * 11)}, 2.2 - 0.35 * st * (1 + Math.sin(t * 11)), 0.2); SW.iron.scale.setScalar(1.25);
  place(rom, A, [1.35, 0, 0.8]); holdR(rom, A, SW.iron2, [1.85, 1.0, 1.0], -0.4, {face: 'tired', tilt: 5 * Math.sin(t * 2.5)});
  view(A, [0.3, 1.4, 1, 8.4, -10, 6], [0.25, 1.4, 1, 6.4, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('mid-battle'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.2, 1]), whipIn: 1});
// 5c. "With a foot." The sword lies on a stone, the Gaul jumps on it.
S(T.ft, T.so, A, 'field', (t, k) => {
  battle(t); const h = word('foot') + 0.02, j = t < h ? Math.sin(at(t, h - 0.42, h) * PI) * 0.45 : 0, s2 = t < h ? 0 : 1; put(SW.iron, A, [-1.0, 0.13, 1.5], -PI / 2, s2 ? 0.12 * Math.exp(-(t - h) * 5) * Math.sin((t - h) * 40) : -1.3, 0.15); SW.iron.scale.setScalar(1.6);
  place(gaul, A, [-0.1, 0.16 + j, 1.25]); L.act(gaul, {face: s2 ? 'happy' : 'angry', wave: s2 ? 110 : 60}); sparks(t, V(A, [-0.1, 0.45, 1.7]), h, 8, 1.2);
  place(rom, A, [1.45, 0, 0.8]); holdR(rom, A, SW.iron2, [1.95, 1.0, 1.0], -0.4, {face: 'tired', tilt: 8});
  view(A, [0.3, 1.15, 1.2, 6.6, 6, 6], [0.3, 1.1, 1.2, 5.8, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('foot'), 0.14, 0.2]]}, focusOn: () => V(A, [0, 0.9, 1.3]), whipIn: -1});
// 6. "So why did armies dump bronze for this?" Bronze swords fly into the bin.
S(T.so, T.n1, A, 'day', (t, k) => {
  BIN.position.set(...V(A, [0, 0, 1.4])); const t0 = word('dump') - 0.35; DROPS.forEach((d, i) => { const u = at(t, t0 + i * 0.16, t0 + 0.45 + i * 0.16); if (u <= 0 || u >= 1) return; const sd = i % 2 ? 1 : -1; d.position.set(...V(A, [sd * 1.7 * (1 - u), 1.25 + 1.5 * Math.sin(u * PI * 0.8) - 0.4 * u, 1.4])); d.rotation.z = sd * u * 7; });
  [0, 1, 2, 3].forEach(i => { const x = [-2.0, -1.35, 1.35, 2.0][i], z = i % 3 ? 0.3 : 0.9; place(SOL[i], A, [x, 0, z]); L.act(SOL[i], {face: t > word('this', 3) - 0.1 ? 'shock' : 'happy', wave: 90 + 25 * Math.sin(t * 9 + i)}); });
  if (t > word('this', 3) - 0.35) { put(SW.iron, A, [0, 1.5, 1.6], -0.2, 2.2, 0.2); SW.iron.scale.setScalar(1.2 * popU(t, word('this', 3) - 0.35)); }
  QS.forEach((q, i) => { const u = popU(t, word('why') + i * 0.12); q.position.set(...V(A, [-1.5 + i * 1.0, 2.5 + 0.12 * Math.sin(t * 6 + i) + (i % 2) * 0.35, 0.8])); q.scale.setScalar(u); q.quaternion.copy(camera.quaternion); });
  view(A, [0, 1.15, 1, 8.6, 12, 7], [0, 1.05, 1, 7.4, -4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('this', 3), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.0, 1.2]), whipIn: 1});
// 7a. "Not because iron was harder." Two swords cross, nobody wins.
S(T.n1, T.gd, A, 'field', (t, k) => {
  const c = Math.abs(Math.sin((t - T.n1) * 7)), hit = 0.35 * c; place(bsmith, A, [-1.2, 0, 1]); place(ismith, A, [1.2, 0, 1]);
  put(SW.bronze, A, [-0.62, 1.1, 1.2], -(0.55 - hit)); put(SW.iron, A, [0.62, 1.1, 1.26], 0.55 - hit); SW.bronze.scale.setScalar(1.2); SW.iron.scale.setScalar(1.2);
  L.act(bsmith, {face: 'angry', reach: V(A, [-0.62, 1.1, 1.2]), lean: 3}); L.act(ismith, {face: 'angry', reachL: V(A, [0.62, 1.1, 1.26]), lean: -3}); sparks(t, V(A, [0, 1.85, 1.4]), T.n1 + 0.44, 8, 1.0); if (t > T.n1 + 0.95) sparks(t, V(A, [0, 1.85, 1.4]), T.n1 + 0.95, 8, 1.0);
  view(A, [0, 1.45, 1, 7.0, -8, 4], [0, 1.45, 1, 6.2, 8, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('harder'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.4, 1]), whipIn: -1});
const hammer = (m, o, x, z, t, f, look) => { const a = Math.max(0, Math.sin(t * f)), p = [x, 1.05 + 0.4 * a, z]; HAM.position.set(...V(o, p)); HAM.rotation.z = 1.35 - 1.1 * a; L.act(m, {...look, reach: V(o, p)}); return a; };
// 7b. "Good hammered bronze could match it." The bronze smith hammers his blade at the anvil.
S(T.gd, T.n2, F, 'forge', (t, k) => {
  place(bsmith, F, [-0.75, 0, -0.1]); hammer(bsmith, F, 0.05, 0.25, t, 12, {face: 'happy'}); put(SW.bronze, F, [0.0, 0.95, 0.0], -PI / 2); 
  for (let i = 0; i < 5; i++) { const h = (i * 2 + 1) * PI / 12; const t0 = Math.ceil((T.gd * 12 - PI) / (2 * PI)) * (2 * PI) / 12 + i * PI / 6 + PI / 12; if (t > t0 && t < t0 + 0.3) sparks(t, V(F, [0.35, 1.05, 0.4]), t0, 7, 0.8); }
  place(ismith, F, [1.2, 0, -0.9]); L.act(ismith, {face: 'tired', tilt: 4 * Math.sin(t * 4)});
  view(F, [0.3, 1.45, -0.2, 6.2, 12, 5], [0.3, 1.4, -0.2, 5.5, -4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('match'), 0.1, 0.2]]}, focusOn: () => V(F, [0.2, 1.1, 0]), whipIn: 1, sun: [4, 7, 8]});
// 8a. "Not because it was easy." The iron smith collapses beside his furnace.
S(T.n2, T.fu, F, 'forge', (t, k) => {
  anvF(2.9, -0.2); place(ismith, F, [-0.1, 0, -0.5]); L.act(ismith, {face: 'tired', lean: 7 * Math.sin(t * 5), tilt: 10 * Math.sin(t * 5 + 1)}); wisps(t, V(F, [-1.75, 2.6, -1.5]), 8, 1.6, '#8a7a72', 0.9, 0.3);
  rain(t * 0.5, V(F, [-0.1, 1.85, -0.35]), 0.3, 0.5);
  view(F, [-0.8, 1.6, -1, 6.6, -10, 5], [-0.8, 1.6, -1, 6.0, 6, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(F, [-0.6, 1.2, -0.8]), whipIn: -1, sun: [4, 7, 8]});
// 8b. "Their furnaces couldn't even melt it." The thermometer stops below the line.
S(T.fu, T.it, F, 'forge', (t, k) => {
  anvF(2.9, -0.2); THERM.position.set(...V(F, [0.0, 0, -0.3])); const h = 0.62 * ease(at(t, T.fu, word('even'))) + 0.02 * Math.sin(t * 22); THM.scale.y = 0.2 + 2.0 * h; THM.position.y = 0.3 + 0.5 * THM.scale.y;
  place(ismith, F, [0.95, 0, -0.4]); L.act(ismith, {face: t > word('melt') ? 'shock' : 'angry', reachL: V(F, [0.3, 1.2, -0.1])}); wisps(t, V(F, [-1.75, 2.6, -1.5]), 10, 1.6, '#ffb070', 1.0, 0.3);
  view(F, [-0.2, 1.6, -0.8, 7.0, 8, 4], [-0.1, 1.6, -0.8, 6.3, -6, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('melt'), 0.1, 0.2]]}, focusOn: () => V(F, [0, 1.3, -0.6]), whipIn: 1, sun: [4, 7, 8]});
// 9a. "It came out as a hot, dirty sponge." The glowing bloom lands on the anvil.
S(T.it, T.bt, F, 'forge', (t, k) => {
  const u = at(t, T.it, T.it + 0.45), l = t - T.it - 0.45, sq = l > 0 ? 0.35 * Math.exp(-l * 6) * Math.cos(l * 25) : 0; anvF(0.1, 0.1); BLOOM.position.set(...V(F, [-1.6 + 1.7 * u, 0.93 + 1.3 * Math.sin(u * PI), 0.1])); BLOOM.scale.set(1.5 * (1 + sq * 0.5), 1.5 * (1 - sq), 1.5); BLOOM.rotation.y = t < T.it + 0.45 ? t * 6 : 0;
  wisps(t, V(F, [0.1, 1.5, 0.1]), 8, 1.2, '#ffcfa0', 0.6, 0.3); place(ismith, F, [1.15, 0, -0.45]); L.act(ismith, {face: t > word('dirty') ? 'shock' : 'happy', tilt: t > word('dirty') ? -8 : 0});
  view(F, [0.4, 1.2, 0, 5.8, -8, 7], [0.4, 1.15, 0, 5.2, 6, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('sponge'), 0.12, 0.2]]}, focusOn: () => V(F, [0.2, 1.3, 0.1]), whipIn: -1, sun: [4, 7, 8]});
// 9b. "So they beat the dirt out." Hammering, dirt flies.
S(T.bt, T.hi, F, 'forge', (t, k) => {
  anvF(0.35, 0.1); const f = 11, p0 = PI / f, n = Math.floor((t - T.bt) / (2 * p0)); place(ismith, F, [-0.75, 0, 0.1]); const a = Math.max(0, Math.sin((t - T.bt) * f)); const p = [-0.05, 1.12 + 0.42 * a, 0.45]; HAM.position.set(...V(F, p)); HAM.rotation.z = -1.25 + 1.0 * a; L.act(ismith, {face: 'angry', reach: V(F, p), lean: 4 * a});
  BLOOM.position.set(...V(F, [0.45, 0.92, 0.1])); const g = 1.5 - 0.35 * k; BLOOM.scale.set(g * (1.1 + 0.1 * (1 - a)), g * (0.65 + 0.12 * a), g); slag(t, V(F, [0.45, 1.15, 0.1]), T.bt + (2 * n + 1) * p0);
  place(bsmith, F, [1.35, 0, -1.0]); L.act(bsmith, {face: 'smirk'});
  view(F, [0.3, 1.2, 0, 5.6, 10, 6], [0.3, 1.15, 0, 5.2, -6, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('dirt'), 0.1, 0.2]]}, focusOn: () => V(F, [0.3, 1.2, 0.1]), whipIn: 1, sun: [4, 7, 8]});
// 10. "Hint: check the shopping list." The list drops down in the merchant's room.
S(T.hi, T.nd, M, 'room', (t, k) => {
  const u = popU(t, T.hi + 0.1, 0.25); LIST.position.set(...V(M, [0.15, 1.95 + 2.5 * (1 - u), 0.3])); LIST.rotation.z = 0.03 * Math.sin(t * 5); place(noble, M, [-1.25, 0, 0.7]); L.act(noble, {face: 'smirk', reach: V(M, [-0.75, 1.5, 0.9])}); place(bsmith, M, [1.3, 0, 0.7]); L.act(bsmith, {face: 'shock', tilt: 4});
  view(M, [0.05, 1.75, 0.3, 7.6, -8, 4], [0.05, 1.75, 0.3, 6.6, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('shopping'), 0.1, 0.2]]}, focusOn: () => V(M, [0, 1.8, 0.3]), whipIn: -1});
// 11. "Bronze needs copper, plus tin." Ingots land on the table.
S(T.nd, T.an, M, 'room', (t, k) => {
  TBL.position.set(...V(M, [0, 0, 0.4])); const tc = word('copper') - 0.1; INGC.forEach((b, i) => { const u = at(t, tc + i * 0.06, tc + 0.25 + i * 0.06); if (u > 0) b.position.set(...V(M, [-0.7 + (i % 3) * 0.0 + (i > 2 ? 0.28 : 0) - (i < 3 ? 0.27 * (i - 1) * -1.9 : 0) * 1, 0.91 + (i > 2 ? 0.15 : 0) + 1.8 * (1 - u) * (1 - u), 0.5 - (i > 2 ? 0 : 0)])); if (i > 2) b.position.x = M[0] - 0.7 + (i - 3.5) * 0.53; });
  const u2 = at(t, word('tin') - 0.12, word('tin') + 0.12); if (u2 > 0) INGT.position.set(...V(M, [0.85, 0.89 + 1.8 * (1 - u2) ** 2, 0.5])); sparks(t, V(M, [0.85, 1.15, 0.8]), word('tin') + 0.1, 7, 0.7);
  place(bsmith, M, [0.1, 0, -0.5]); L.act(bsmith, {face: t > word('tin') ? 'shock' : 'happy', reachL: V(M, [-0.45, 1.25, -0.1])});
  view(M, [0, 1.35, 0.2, 6.2, 10, 8], [0, 1.3, 0.2, 5.4, -5, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('copper'), 0.08, 0.2], [word('tin'), 0.1, 0.2]]}, focusOn: () => V(M, [0, 1.0, 0.4]), whipIn: 1});
// 12. "And tin was rare." One tiny bar on a velvet cushion, two guards.
S(T.an, T.sh, M, 'room', (t, k) => {
  CUSH.position.set(...V(M, [0, 0, 0.8])); INGT.position.set(...V(M, [0, 1.25 + 0.05 * Math.sin(t * 5), 0.8])); INGT.rotation.set(0.3, t * 2.5, 0); INGT.scale.setScalar(1.15); sparks(t, V(M, [0, 1.3, 1.1]), word('tin', 2), 8, 0.8); if (t > word('rare')) sparks(t, V(M, [0, 1.3, 1.1]), word('rare') + 0.05, 8, 0.8);
  [0, 2].forEach((j, i) => { const x = i ? 0.95 : -1.1; place(SOL[j], M, [x, 0, 0.6]); holdR(SOL[j], M, RACK[j], [x + 0.45, 1.05, 0.9], 0, {face: 'angry', tilt: (i ? -1 : 1) * 5}); });
  view(M, [0.05, 1.25, 0.5, 6.6, -6, 5], [0.05, 1.25, 0.5, 5.9, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('rare'), 0.1, 0.2]]}, focusOn: () => V(M, [0, 1.2, 0.8]), whipIn: -1});
// 13a. "One shipwreck carried tin" The ship meets the rocks and goes glug.
S(T.sh, T.mi, O, 'sea', (t, k) => {
  const s = ease(at(t, word('shipwreck') + 0.1, T.mi + 0.1)), x = -1.3 + 1.3 * at(t, T.sh, word('shipwreck') + 0.15); SHIP.position.set(...V(O, [x, 0.3 + 0.08 * Math.sin(t * 6) - 1.3 * s, 0])); SHIP.rotation.z = -0.08 * Math.sin(t * 4) + 0.5 * s;
  RING.forEach((r, i) => { if (s < 0.1) return; const q = (t * 1.4 + i / 6) % 1; r.position.set(...V(O, [x - 1.0 + i * 0.45, 0.1 + q * 0.6, 1.1])); r.scale.setScalar(0.4 + 0.4 * q); }); dustAt(t, V(O, [x + 1.4, 0, 0.8]), s > 0 ? 7 : 0, 0.8, 0.8);
  view(O, [0.3, 1.7, 0, 10.0, -14, 8], [0.4, 1.4, 0, 8.6, 6, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('shipwreck'), 0.1, 0.2]]}, focusOn: () => V(O, [0.4, 1.0, 0]), whipIn: 1});
// 13b. "from a mine two thousand miles away." The red line crawls across the map.
S(T.mi, T.he, M, 'room', (t, k) => {
  const n = 26 * ease(at(t, word('mine') + 0.05, word('miles') + 0.2)); DOTM.forEach((d, i) => { if (i < n) d.position.set(...V(M, mp(...DOTS[i]))); });
  place(poly, M, [-1.35, 0, -0.9]); L.act(poly, {face: 'shock', reach: V(M, [-0.8, 1.6, -0.8])}); place(noble, M, [1.45, 0, -0.9]); L.act(noble, {face: t > word('miles') ? 'shock' : 'smirk'});
  view(M, [0.05, 2.35, -2, 9.6, 6, 3], [0.05, 2.35, -2, 8.9, -4, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('thousand'), 0.06, 0.2]]}, focusOn: () => V(M, [0, 2.8, -2.7]), whipIn: -1});
// 14a. "Here's the trick:" The iron smith gets an idea.
S(T.he, T.io, G, 'field', (t, k) => {
  ORES.forEach(([g]) => { g.position.y = -3; }); place(ismith, G, [0, 0, 3]); L.act(ismith, {face: t > word('trick') ? 'happy' : 'smirk', wave: 100}); BULB.position.set(...V(G, [0, 2.2, 3.1])); BULB.scale.setScalar(1.3 * popU(t, word('trick') - 0.05)); BULB.quaternion.copy(camera.quaternion);
  view(G, [0, 1.55, 3, 5.6, -6, 4], [0, 1.6, 3, 5.0, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2]]}, focusOn: () => V(G, [0, 1.4, 3]), whipIn: 1});
// 14b. "iron ore is almost everywhere." Red rocks pop out of the ground everywhere.
S(T.io, T.hl, G, 'field', (t, k) => {
  const t0 = word('iron', 3) - 0.1; ORES.forEach(([g, x, z], i) => { const u = popU(t, t0 + i * 0.045, 0.18); g.position.y = -1.0 * (1 - u); if (Math.abs(x) < 0.9 && Math.abs(z - 3) < 1.0) g.position.y = -3; });
  place(ismith, G, [0, 0, 3]); L.act(ismith, {face: t > word('almost') ? 'shock' : 'happy', tilt: 9 * Math.sin(t * 7)});
  view(G, [0, 1.5, 3, 7, 0, 7], [0, 1.6, 1, 15, 10, 17], ease(k));
}, {zoom: {start: 1.0, punches: [[word('everywhere'), 0.08, 0.2]]}, focusOn: () => V(G, [0, 1.0, 3]), fade: 0});
// 15a. "Hills."
S(T.hl, T.sw, HO, 'hot', (t, k) => {
  place(SOL[1], HO, [0.5, 0, 1.6]); L.act(SOL[1], {face: 'happy', wave: 105 + 20 * Math.sin(t * 14)});
  view(HO, [0, 1.6, -0.8, 7.6, 14, 6], [0, 1.6, -0.8, 6.8, 4, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(HO, [0, 0.9, 0]), whipIn: -1});
// 15b. "Swamps." A frog guards a lump of ore.
S(T.sw, T.my, SWP, 'cool', (t, k) => {
  FROG.position.y = 0.5 + bounce(t, word('Swamps'), 0.5); view(SWP, [0, 1.05, 0, 5.2, -10, 8], [0, 1.0, 0, 4.4, 2, 9], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(SWP, [0, 0.7, 0.3]), whipIn: 1});
// 15c. "Maybe under your garden." The ore pushes up, a carrot flies, the gnome watches.
S(T.my, T.nb, GD, 'field', (t, k) => {
  const g0 = word('garden') - 0.05, u = popU(t, g0, 0.2); GORE.position.y = -0.75 + 1.0 * Math.min(1.1, u); if (t < g0) GORE.position.x = GD[0] + 0.03 * Math.sin(t * 50); else GORE.position.x = GD[0];
  const dt = Math.max(0, t - g0); FCAR.position.set(...V(GD, [0 + dt * 1.0, 0.55 + 5.2 * dt - 7 * dt * dt, 0.35])); FCAR.rotation.z = -dt * 8; if (dt > 0.75) FCAR.position.y = HIDE;
  GNOME.position.set(...V(GD, [-0.85, 0.0 + bounce(t, g0, 0.35), 1.2])); GNOME.rotation.y = 0.3; dustAt(t, V(GD, [0, 0.2, 0.7]), t > g0 ? 8 : 0, 0.7, 0.7);
  view(GD, [-0.1, 1.15, 0, 6.6, 10, 9], [-0.2, 1.1, 0, 5.4, -4, 9], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('garden'), 0.12, 0.2]]}, focusOn: () => V(GD, [-0.3, 0.7, 0.4]), whipIn: -1});
// 16a. "So bronze armed the nobles." One noble, one golden sword, alone.
S(T.nb, T.ev, A, 'dawn', (t, k) => {
  place(noble, A, [-0.25, 0, 1]); holdR(noble, A, SW.bronze, [0.4, 1.15, 1.2], -0.1, {face: 'smirk', tilt: 3 * Math.sin(t * 4)}); SW.bronze.scale.setScalar(1.3); sparks(t, V(A, [0.45, 2.1, 1.4]), word('nobles'), 8, 0.9);
  view(A, [0.05, 1.55, 1, 6.4, -10, 3], [0.05, 1.5, 1, 5.6, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('nobles'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.3, 1]), whipIn: 1});
// 16b. "Iron armed everybody." The whole crowd, swords up, even the gnome.
S(T.ev, T.th, A, 'field', (t, k) => {
  SOL.forEach((m, i) => { const row = i < 3 ? 0 : i < 6 ? 1 : 2, j = i < 3 ? i : i < 6 ? i - 3 : i - 6, x = row === 0 ? -1.75 + j * 1.55 : row === 1 ? -2.6 + j * 2.3 : -1.6 + j * 2.6, z = 1.6 - row * 1.5, h = 0.12 * Math.abs(Math.sin(t * 9 + i)); place(m, A, [x, h, z]); const up = popU(t, word('armed', 2) - 0.2 + i * 0.05, 0.2);
    holdR(m, A, RACK[i], [x + 0.42, 0.95 + 0.35 * Math.min(1, up) + h, z + 0.18], -0.12 + 0.1 * Math.sin(t * 9 + i), {face: i % 3 === 1 ? 'shock' : 'happy'}); });
  GNOME.position.set(...V(A, [0.62, bounce(t, word('everybody'), 0.5), 2.0])); put(SW.iron2, A, [0.98, 0.55 + GNOME.position.y, 2.1], -0.1); SW.iron2.scale.setScalar(0.7);
  view(A, [0, 1.5, 0.8, 7.6, 8, 6], [0, 1.6, 0.4, 10.4, -4, 9], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 1.2, 1]), fade: 0.08});
// 17a. "Then smiths learned to add carbon" Carbon dots dive into the hot blade.
S(T.th, T.qu, F, 'forge', (t, k) => {
  anvF(0.45, 0.1); put(SW.hot, F, [-0.05, 0.96, 0.12], -PI / 2); SW.hot.scale.setScalar(1.25); place(ismith, F, [-0.75, 0, 0.0]); L.act(ismith, {face: 'happy', reach: V(F, [-0.12, 0.96, 0.2])}); wisps(t, V(F, [0.6, 1.2, 0.2]), 6, 1.0, '#ffb070', 0.5, 0.5);
  const c0 = word('smiths') + 0.1; CARB.forEach((c, i) => { const u = at(t, c0 + i * 0.16, c0 + 0.6 + i * 0.16); if (u <= 0 || u >= 1) return; c.position.set(...V(F, [0.25 + (i % 4) * 0.25, 2.5 - 1.45 * u * u, 0.45])); c.scale.setScalar(1.3 - 0.5 * u); c.quaternion.copy(camera.quaternion); });
  view(F, [0.3, 1.45, 0, 6.0, 12, 6], [0.3, 1.4, 0, 5.0, -4, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('carbon'), 0.1, 0.2]]}, focusOn: () => V(F, [0.3, 1.25, 0.1]), whipIn: 1, sun: [4, 7, 8]});
// 17b. "and quench it." Into the tub. Tsss.
S(T.qu, T.st, F, 'forge', (t, k) => {
  anvF(-0.6, -0.6); const u = ease(at(t, word('quench') - 0.15, word('quench') + 0.2)); place(ismith, F, [1.5, 0, -0.75]); const p = [2.15, 2.0 - 0.55 * u, -0.72]; put(SW.hot, F, [2.12, p[1], -1.3], PI); L.act(ismith, {face: u > 0.5 ? 'happy' : 'angry', reach: V(F, [2.1, p[1], -1.2])});
  if (u > 0.4) wisps(t, V(F, [2.3, 1.0, -1.1]), 14, 2.4, '#ffffff', 1.3, 0.6);
  view(F, [1.9, 1.6, -1, 6.0, -10, 6], [1.95, 1.5, -1, 5.2, 4, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('quench'), 0.12, 0.2]]}, focusOn: () => V(F, [2.0, 1.3, -1]), whipIn: -1, sun: [4, 7, 8]});
// 18. "Steel. Cheap and hard." The watermelon again. This time it loses.
S(T.st, T.ia, A, 'field', (t, k) => {
  const h = word('Cheap') - 0.05, sw = ease(at(t, h - 0.22, h)), c = ease(at(t, h, h + 0.4)); PLINTH.position.set(...V(A, [0.45, 0, 1])); place(ismith, A, [-1.25, 0, 1]);
  const p = [-0.72, 1.5 - 0.25 * sw, 1.75]; put(SW.steel, A, p, -(0.05 + 1.5 * sw)); SW.steel.scale.setScalar(1.7); L.act(ismith, {face: t > h ? 'happy' : 'angry', reach: V(A, p)}); if (t < h) { melonAt(A, [0.45, 0.5, 1], t > word('Steel') + 0.2 ? 'shock' : 'bored'); } else { MELH[0].position.set(...V(A, [0.45 - 0.05 - 0.22 * c, 0.5, 1])); MELH[0].rotation.z = 0.45 * c; MELH[1].position.set(...V(A, [0.45 + 0.05 + 0.22 * c, 0.5, 1])); MELH[1].rotation.z = -0.45 * c; }
  sparks(t, V(A, [-0.4, 2.6, 1.9]), word('Steel') + 0.05, 7, 0.9); if (t > h) sparks(t, V(A, [0.45, 1.5, 1.9]), h, 9, 1.4);
  view(A, [-0.2, 1.5, 1, 6.6, 8, 4], [-0.1, 1.4, 1, 5.8, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Cheap'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 1.1, 1]), whipIn: 1});
// 19a. "Iron Age smiths." The proud smith and his nearly straight swords.
const crooked = (t) => { for (let i = 0; i < 5; i++) { const x = -1.9 + i * 0.95; put(RACK[i], F, [x, 1.95, -3.0], 0, [0.25, -0.2, 0.0, 0.5, -0.35][i], 0.1); RACK[i].scale.setScalar(1.5); } };
S(T.ia, T.ma, F, 'forge', (t, k) => {
  crooked(t); anvF(1.3, -0.4); place(ismith, F, [0, 0, 0.3]); L.act(ismith, {face: 'smirk', tilt: 3 * Math.sin(t * 3)});
  view(F, [0.1, 1.7, 0, 7.2, -10, 3], [0.1, 1.7, 0, 6.6, 0, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(F, [0, 1.3, 0.3]), whipIn: -1, sun: [4, 7, 8]});
// 19b. "Masters of good enough." Thumbs up; one sword droops behind him.
S(T.ma, T.lo, F, 'forge', (t, k) => {
  crooked(t); anvF(1.3, -0.4); RACK[3].userData.bend(0.5 + boingB(t, word('enough') + 0.1, 1.9), 0.1); place(ismith, F, [0, 0, 0.3]); L.act(ismith, {face: t > word('enough') + 0.15 ? 'shock' : 'happy', wave: 100 + 10 * Math.sin(t * 10)});
  view(F, [0.1, 1.7, 0, 6.6, 0, 3], [0.15, 1.75, 0, 5.8, 6, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('good'), 0.1, 0.2]]}, focusOn: () => V(F, [0, 1.3, 0.3]), fade: 0, sun: [4, 7, 8]});
// 20. "So the best metal lost, because..." The podium: iron first, bronze second. (loop)
S(T.lo, SEC, A, 'field', (t, k) => {
  POD.position.set(...V(A, [0, 0, 1])); place(ismith, A, [0.62, 0.97 + 0.08 * Math.abs(Math.sin(t * 7)), 1.05]); L.act(ismith, {face: 'happy', wave: 105 + 15 * Math.sin(t * 9)}); place(bsmith, A, [-0.72, 0.62, 1.05]); L.act(bsmith, {face: t > word('lost') ? 'angry' : 'tired', tilt: t > word('lost') ? -8 : 0});
  [0, 1, 2, 3].forEach(i => { const x = [-2.7, -1.9, 1.95, 2.75][i]; place(SOL[i], A, [x, 0.1 * Math.abs(Math.sin(t * 8 + i)), -0.6]); L.act(SOL[i], {face: 'happy', wave: 100 + 20 * Math.sin(t * 9 + i)}); });
  view(A, [0, 1.45, 1, 7.4, -8, 4], [0, 1.5, 1, 8.6, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('lost'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.7, 1]), whipIn: 1, fade: 0});
