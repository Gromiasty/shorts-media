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
const T = {gi: c('giant', 2.9) - 0.1, st: c('stuffed', 4), ro: c('Romans', 5.3), tw: c('wild', 7.2) - 0.12, th: c('They', 8.5), ki: c('kicked', 9.8), ru: c('Rude', 11.7), it: c('had', 13.2) - 0.12, ja: c('jammed', 14.2), ei: c('Eight', 16.6), tn: c('Then', 18.5), wi: c('With', 19.8), ve: c('Very', 20.95), bu: c('But', 22.3), an: c('and', 24.5), no: c('Not', 26.7), yo: c('Yours', 28.05), of: c('Roman', 28.97) - 0.15, sw: c('swore', 29.6), so: c('So', 31.2), he: c("Here's", 32.2), s1: c('the', 33.1), a1: c('The', 34.3), is: c("It's", 35.6), so2: c('and', 37.5), np: c('No', 39.3), fr: c('The', 40.3), ev: c('and', 41.6), dk: c("That's", 43.7), sp: c('So', 45.1), di: c('and', 47), en: c('enemy', 49.7) - 0.1, yk: c('You', 50.95), re: c('Roman', 52), ma: c('Masters', 53.2), if: c('So', 54.5), rem: c('remember', 56.2)};
const HG = 1.3;
const mark = (m, o, p, s) => { m.position.set(...V(o, p)); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); };
const hold = (g, o, p, rz = 0, s = 1, ry = 0) => { g.position.set(...V(o, p)); g.rotation.set(0, ry, rz); g.scale.setScalar(s); };
const spearTo = (o, tip, tail, wob = 0, opt = {}) => { const d = new THREE.Vector3(tip[0] - tail[0], tip[1] - tail[1], tip[2] - tail[2]), len = d.length(), k = len / (SP1 - SP0 + 0.36); d.normalize(); const p = [tail[0] - d.x * SP0 * k, tail[1] - d.y * SP0 * k, tail[2] - d.z * SP0 * k]; spear(o, p, Math.atan2(d.x, d.z) + wob, Math.asin(d.y), {s: k, ...opt}); };
const OS = 1.15, YM = p => V(p, [0, 0, 0]);
// the thrown stone: follows a parabola from the sling, slow = time scale of the flight
const throwStone = (f, slow = 1, vx = 13, vy = 6, r = 1.15) => { if (f.fly <= 0) return; const l = f.fly * slow; const p = onO(0.35 + vx * l, 3.45 + vy * l - 6 * l * l); SHOT.position.set(...p); SHOT.scale.setScalar(r); SHOT.rotation.z = -l * 9; };
const shake = (t, t0, a = 0.07) => { const l = t - t0; return l < 0 ? 0 : a * Math.sin(l * 70) * Math.exp(-l * 7); };
// 1. HOOK (expectation): the catapult snores in a giant bed, its arm goes off and the bed explodes.
const bedShot = (t, t0, face) => { const f = fire(t - t0, {d: 0.14}), l = t - t0 - 0.14; BED.position.set(...V(R, [0, 0, 0])); BU.set(l); ona(R, [0, (l > 0 ? 0.62 - 0.28 * (1 - Math.exp(-l * 9)) + 0.3 * Math.abs(Math.sin(l * 13)) * Math.exp(-l * 4) : 0.62), 0.0], {...f, pillow: null, face, cap: true}, {s: OS, ry: -PI / 2, rx: 0}); return [f, l]; };
S(0, HG, R, 'room', (t, k) => {
  const [f, l] = bedShot(t, 0.02, t > 0.2 ? 'hit' : 'sleep'); if (f.fly > 0) { SHOT.position.set(...V(R, [0.5 * f.fly, 4.2 + 3 * f.fly, 0.8 + 11 * f.fly])); SHOT.scale.setScalar(1); }
  feathers(t, V(R, [0, 1.3, 0.8]), -0.12, {n: 150, v: 13, up: 9, s: 1.25, fall: 1.6}); zzz(t + 0.4, V(R, [0.9, 3.6, 1.6])); const j = shake(t, 0.16, 0.12);
  view(R, [j, 2.2, 0.4, 11.4, 5, 13], [j, 2.2, 0.4, 10.6, -3, 13], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(R, [0, 2.2, 1.6]), fade: 0, sun: [3, 8, 12]});
// 2. HOOK (reality): an engineer solemnly pats the cushion on a real machine.
S(HG, T.gi, G, 'field', (t, k) => {
  const pat = 0.5 + 0.5 * Math.sin((t - HG) * 13), sq = 0.12 * pat; ona(G, [0, 0, 0], {th: 78, pillow: 'happy', sq}, {s: OS}); romans(t, G, {cols: 9, rows: 2, z: -5});
  place(rom, G, [1.75, 0, 1.55]); L.act(rom, {face: t > at_('pillow', 1.9) ? 'happy' : 'smirk', tilt: 3 * Math.sin(t * 6), reachL: V(G, [0.98, 1.95 + 0.14 * pat, 1.45])});
  view(G, [0.75, 1.75, 0.8, 7.4, 6, 5], [0.75, 1.75, 0.8, 6.5, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('pillow', 1.9), 0.07, 0.2]]}, focusOn: () => V(G, [0.6, 1.9, 0.8]), whipIn: 1, fade: 0});
// 3. "A giant one," / "stuffed with chaff."
S(T.gi, T.st, A, 'field', (t, k) => {
  const u = popU(t, at_('giant', 2.9) - 0.05, 0.22); pil(A, [0, 1.75 * u + 0.05, 0], 'smug', {s: Math.max(0.01, 2.6 * u), rz: 0.06 * Math.sin(t * 6), sq: 0.12 * Math.sin((t - T.gi) * 18) * Math.exp(-(t - T.gi) * 4)}); place(rom2, A, [2.3, 0, 1.2]); L.act(rom2, {face: 'shock', tilt: 5 * Math.sin(t * 20)}); sparks(t, V(A, [0, 2.2, 1.6]), at_('giant', 2.9), 10, 2.2);
  view(A, [0.4, 1.75, 0, 11.2, -7, 5], [0.4, 1.75, 0, 10.6, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('giant', 2.9), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.7, 1.1]), whipIn: -1});
S(T.st, T.ro, A, 'field', (t, k) => {
  const h = at_('chaff', 4.6), n = 0.5 + 0.5 * Math.sin((t - T.st) * 24), l = t - h; pil(A, [0, 1.7, 0], l > 0 ? 'hit' : 'side', {s: 2.5 * (1 + 0.03 * n), rz: 0.05 * Math.sin(t * 9), sq: l > 0 ? 0.16 * Math.sin(l * 20) * Math.exp(-l * 4) : 0}); for (let i = 0; i < 3; i++) feathers(t, V(A, [0, 5.4, 0.8]), T.st + i * 0.2 - 0.1, {n: 26, v: 2.6, up: 0.4, col: '#f2c040', s: 1.15, fall: 9, life: 0.9}); feathers(t, V(A, [0, 1.6, 1.2]), h, {n: 90, v: 7, up: 5, col: '#f2c040', s: 1.2, fall: 3}); 
  place(rom, A, [-2.0, 0, 1.4]); L.act(rom, {face: 'happy', wave: 60 + 30 * Math.sin(t * 14)});
  view(A, [-0.3, 1.8, 0, 11.0, 5, 5], [-0.3, 1.8, 0, 10.6, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('chaff', 4.6), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.7, 1.1]), fade: 0});
// 4. "Romans called it the onager." / "The wild donkey."
S(T.ro, T.tw, G, 'field', (t, k) => {
  ona(G, [0, 0, 0], {th: 78 - 74 * ease(at(t, T.ro + 0.1, at_('onager', 6.2))), stone: false, rope: false, pillow: 'smug', sl: 0}, {s: OS}); romans(t, G, {cols: 11, rows: 3, z: -3.4, hop: 0.14}); place(rom, G, [-2.35, 0, 1.3]); L.act(rom, {face: 'happy', wave: 100 + 25 * Math.sin(t * 9)});
  view(G, [0, 1.7, -0.3, 12.6, 34, 11], [0, 1.7, -0.3, 10.8, 12, 9], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('onager', 6.2), 0.07, 0.2]]}, focusOn: () => V(G, [0, 1.5, 0]), whipIn: 1});
S(T.tw, T.th, G, 'field', (t, k) => {
  const u = popU(t, at_('wild', 7.2) - 0.1, 0.2); ona(G, [0.9, 0, -1.6], {th: 4, stone: false, rope: false, pillow: 'side'}, {s: OS}); donk(G, [-0.45, 0, 1.4], t, {s: Math.max(0.01, 1.25 * u), eyes: t > at_('donkey', 7.7) ? 'smug' : 'calm', head: 0.1 * Math.sin(t * 9)}); romans(t, G, {cols: 11, rows: 2, z: -5});
  view(G, [0.15, 1.6, 0.6, 9.4, -7, 6], [0.15, 1.6, 0.6, 8.4, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('donkey', 7.7), 0.08, 0.2]]}, focusOn: () => V(G, [0, 1.5, 1.6]), fade: 0});
// 5. "They say wild donkeys / kicked rocks at hunters." / "Rude, but effective."
S(T.th, T.ki, D, 'hot', (t, k) => {
  donk(D, [1.0, 0, 0], t, {s: 1.2, eyes: t > at_('donkeys', 9.3) ? 'back' : 'calm', head: -0.35 + 0.35 * at(t, 9.2, 9.4)}); P0ROCK(t, -1); const x = -2.0 + 0.4 * k; place(hun, D, [x, 0, 1.0]); L.act(hun, {face: 'smirk', walk: t * 6, reach: V(D, [x + 0.45, 1.25, 1.15])}); spearTo(D, [x + 1.5, 1.5, 1.2], [x - 0.5, 0.95, 1.2]);
  view(D, [0.55, 1.75, 0.4, 12.8, 6, 5], [0.55, 1.75, 0.4, 12.2, -3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(D, [0.5, 1.4, 0.6]), whipIn: -1});
const KT = () => at_('kicked', 9.8) + 0.1; function P0ROCK(t, l) { if (l < 0) { SHOT.position.set(...V(D, [-0.05, 0.27, 0.3])); SHOT.scale.setScalar(1.1); } else { SHOT.position.set(...V(D, [-0.05 - 9 * l, 0.8 + 5.2 * l - 6 * l * l, 0.3])); SHOT.scale.setScalar(1.1); SHOT.rotation.z = l * 14; } }
S(T.ki, T.ru, D, 'hot', (t, k) => {
  const kt = KT(), l = t - kt, hb = l - 0.21; donk(D, [1.0, 0, 0], t, {s: 1.2, eyes: 'back', kick: kickU(t, kt)}); if (hb < 0) P0ROCK(t, l - 0.02); else { SHOT.position.set(...V(D, [-2.0 + 2.2 * hb * 0.6, 1.6 + 2 * hb - 5 * hb * hb < 0.27 ? 0.27 : 1.6 + 2 * hb - 5 * hb * hb, 0.9])); }
  if (l > 0 && l < 0.5) dustAt(t * 2, V(D, [0.1, 0.1, 0.4]), 10, 1.0, 0.8); hold(DSIGN, D, [-2.3, 0, 0.0], 0); DSB.rotation.z = hb > 0 ? -1.35 * (1 - Math.exp(-hb * 8) * Math.cos(hb * 20)) : 0; sparks(t, V(D, [-2.1, 1.7, 0.5]), kt + 0.21, 9, 0.9);
  const j = l > 0.1 ? 0.45 * Math.abs(Math.sin((l - 0.1) * 9)) * Math.exp(-(l - 0.1) * 2) : 0; place(hun, D, [-1.0, j, 2.4]); L.act(hun, {face: l > 0.05 ? 'shock' : 'smirk', tilt: l > 0.05 ? 8 * Math.sin(t * 24) : 0, reachL: l > 0.05 ? V(D, [-1.4, 1.6 + j, 2.5]) : undefined, reach: l > 0.05 ? V(D, [-0.6, 1.6 + j, 2.5]) : undefined});
  view(D, [0.35, 1.8, 0.4, 12.6, -4, 5], [0.3, 1.8, 0.4, 12.0, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('kicked', 9.8) + 0.12, 0.09, 0.2]]}, focusOn: () => V(D, [-0.4, 1.4, 0.6]), fade: 0});
S(T.ru, T.it, D, 'hot', (t, k) => {
  donk(D, [-0.7, 0, 0.4], t, {s: 1.5, eyes: 'smug', head: 0.12 * Math.sin(t * 5) + (t > at_('effective', 12.6) ? 0.15 : 0)}); sparks(t, V(D, [2.0, 3.4, 0.9]), at_('effective', 12.6), 8, 0.9); hold(DSIGN, D, [-2.3, 0, -1.6], 0); DSB.rotation.z = -1.35 + 0.1 * Math.sin(t * 5);
  view(D, [0.3, 2.35, 0.4, 9.0, 14, 4], [0.4, 2.4, 0.4, 8.0, 5, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('effective', 12.6), 0.07, 0.2]]}, focusOn: () => V(D, [0.9, 2.5, 0.8]), whipIn: 1});
// 6. "It had one arm," / "jammed into a bundle of twisted rope."
S(T.it, T.ja, G, 'field', (t, k) => {
  ona(G, [0, 0, 0], {th: 25 + 26 * Math.sin((t - T.it) * 9), stone: false, rope: false, pillow: 'happy'}, {s: OS}); OU.rod.material = M_GOLDARM; romans(t, G, {cols: 11, rows: 2, z: -5});
  view(G, [-0.2, 1.9, 0, 9.6, 14, 6], [-0.2, 1.9, 0, 8.8, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('one', 13.3), 0.08, 0.2]]}, focusOn: () => V(G, [-0.2, 1.7, 0]), whipIn: -1});
S(T.ja, T.ei, G, 'field', (t, k) => {
  const tw = (t - T.ja) * 2.2; ona(G, [0, 0, 0], {th: 8 + 34 * smooth(k), stone: false, rope: false, pillow: 'side', lev: 0.4 + tw}, {s: OS}); OU.sk.rotation.z += 0; OU.sk.children.forEach((m, i) => { m.rotation.y = i ? 0 : tw; }); M_SK.map.offset.x = tw * 0.25; for (const q of [0, 1]) mark(ARC[q], G, [0, YP * OS, q ? 1.2 : 1.21], q ? 0.01 : 1.9 + 0.1 * Math.sin(t * 12)); ARC[0].rotateZ(-t * 6);
  view(G, [0, 1.15, 0.3, 5.6, 42, 17], [0, 1.15, 0.3, 4.9, 24, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('twisted', 15.3), 0.08, 0.2]]}, focusOn: () => V(G, [0, 0.95, 0.8]), fade: 0});
// 7. "Eight men cranked it almost flat."
S(T.ei, T.tn, G, 'field', (t, k) => {
  const u = ease(at(t, at_('cranked', 17) - 0.25, at_('flat', 17.9) + 0.1)), th = 6 + 72 * u; ona(G, [0.5, 0, 0], {th, sl: 0, pillow: 'scared', tw: 0}, {s: OS}); OU.drum.rotation.z = th * 0.14;
  for (let i = 0; i < 8; i++) { const s = i < 4 ? 1 : -1, j = i % 4, a = t * 11 + j * 1.2; sol(i + 20, G, [-2.75 + j * 0.62, 0.06 * Math.abs(Math.sin(a)), s * 1.75 + (s > 0 ? 0.1 * (j % 2) : 0)], {team: 'r', ry: s > 0 ? 0.35 : 0.2, rx: 0.16 * Math.sin(a), rz: 0.14 * Math.sin(a), s: 1.55}); }
  view(G, [-0.1, 1.55, 0.2, 12.0, -10, 14], [-0.1, 1.55, 0.2, 11.2, 0, 12], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('flat', 17.9), 0.07, 0.2]]}, focusOn: () => V(G, [-0.4, 1.3, 0.5]), whipIn: 1});
// 8. "Then one guy fired it." / "With a hammer." / "Very high tech."
S(T.tn, T.wi, G, 'field', (t, k) => {
  const x = -3.7 + 1.1 * ease(k); ona(G, [0.7, 0, 0], {th: 78, pillow: 'scared'}, {s: OS}); place(rom2, G, [x, 0, 1.15]); L.act(rom2, {face: 'smirk', walk: t * 9, reach: V(G, [x + 0.35, 1.05, 1.3])}); hold(HAM, G, [x + 0.42, 1.0, 1.35], -0.5, 1.1); romans(t, G, {cols: 11, rows: 2, z: -4.6});
  view(G, [-0.6, 1.7, 0.4, 12.4, -5, 6], [-0.6, 1.7, 0.4, 11.6, 3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('guy', 18.9), 0.05, 0.2]]}, focusOn: () => V(G, [-1.4, 1.4, 0.6]), fade: 0});
const HT = () => at_('hammer', 20.2) + 0.08;
S(T.wi, T.ve, G, 'field', (t, k) => {
  const h = HT(), l = t - h, f = fire(l), up = ease(at(t, T.wi, h - 0.13)), dn = at(t, h - 0.1, h); ona(G, [0.7, 0, 0], {...f, pin: l < 0 ? 1 : 0, pillow: l > 0.14 ? 'hit' : 'scared'}, {s: OS}); throwStone(f, 1.0); const a = 1.15 * up - 2.75 * dn * dn, x = -2.55; place(rom2, G, [x, 0, 1.15]); L.act(rom2, {face: l > 0 ? 'happy' : 'angry', lean: l > 0 ? 8 : -5 * up, reach: V(G, [x + 0.45 + 0.15 * dn, 1.25 + 0.25 * up - 0.35 * dn, 1.3])}); hold(HAM, G, [x + 0.5 + 0.15 * dn, 1.25 + 0.25 * up - 0.4 * dn, 1.35], a, 1.2); sparks(t, V(G, [-1.35, 0.95, 1.4]), h, 9, 0.9); if (l > 0.16) dustAt(t * 2, V(G, [0.9, 0, 0.8]), 9, 1.2, 2); const j = shake(t, h + 0.16, 0.09);
  view(G, [-0.45 + j, 1.9 + j, 0.3, 12.0, 4, 6], [-0.35 + j, 1.9, 0.3, 11.6, -2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('hammer', 20.2) + 0.08, 0.09, 0.2]]}, focusOn: () => V(G, [-0.4, 1.5, 0.6]), fade: 0});
S(T.ve, T.bu, G, 'field', (t, k) => {
  ona(G, [1.4, 0, -1.6], {th: -3, sl: 10 * Math.sin(t * 4), stone: false, pillow: 'side', rope: false}, {s: OS}); place(rom2, G, [-0.15, 0, 1.3]); L.act(rom2, {face: 'happy', reach: V(G, [0.42, 1.55, 1.45]), tilt: 2 * Math.sin(t * 3)}); hold(HAM, G, [0.48, 1.55, 1.5], -0.12 + 0.03 * Math.sin(t * 5), 1.15);
  view(G, [0.1, 1.7, 0.8, 7.0, 5, 4], [0.1, 1.7, 0.8, 6.0, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('high', 21.3), 0.07, 0.2]]}, focusOn: () => V(G, [0, 1.5, 1.3]), whipIn: -1});
// 9. "But put this thing on top of a stone wall," / "and the wall falls apart."
S(T.bu, T.an, WL, 'field', (t, k) => {
  const h = at_('stone', 23.7) - 0.05, l = t - h, y = l < 0 ? WTOP + 3.2 * Math.pow(1 - ease(at(t, T.bu - 0.15, h)), 1.4) : WTOP + 0.35 * Math.abs(Math.sin(l * 11)) * Math.exp(-l * 5); ona(WL, [0.1, y, 0], {th: 78, pillow: null, rz: 0}, {s: 1.05, rz: l < 0 ? 0.08 * Math.sin(t * 8) : 0}); if (l > 0 && l < 0.6) dustAt(t * 2, V(WL, [0, WTOP, 1.2]), 10, 1.0, 1.8); place(rom, WL, [-2.0, 0, 2.6]); L.act(rom, {face: 'happy', wave: 110 + 20 * Math.sin(t * 10)}); place(rom2, WL, [2.0, 0, 2.8]); L.act(rom2, {face: 'smirk', reach: V(WL, [2.45, 1.75, 2.9])});
  view(WL, [0, 2.75, 0.4, 15.4, -12, 5], [0, 2.75, 0.4, 14.0, 2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('stone', 23.7), 0.06, 0.2]]}, focusOn: () => V(WL, [0, 3.0, 1.2]), whipIn: 1});
const CT = () => at_('falls', 25.2) - 0.05;
S(T.an, T.no, WL, 'field', (t, k) => {
  const h = CT(), f = fire(t - (h - 0.2), {bare: true}), l = t - h; crumble(l); ona(WL, [0.1, fallY(l), 0], {...f, pillow: null}, {s: 1.05, rz: 0.22 * ease(at(l, 0.1, 0.7)), rx: 0.08 * at(l, 0.2, 0.6)}); throwStone(f); rings(t, V(WL, [0.6, 4.4, 1.6]), h - 0.05, 4); if (l > 0.1) dustAt(t * 1.3, V(WL, [0, 0.4, 1.6]), 12, 2.3, 3.4);
  place(rom, WL, [-2.0, 0, 3.4]); L.act(rom, {face: l > 0 ? 'shock' : 'happy', tilt: l > 0 ? 8 * Math.sin(t * 22) : 0}); place(rom2, WL, [2.0, 0, 3.6]); L.act(rom2, {face: l > 0 ? 'shock' : 'smirk', tilt: l > 0 ? -8 * Math.sin(t * 21) : 0}); const j = shake(t, h, 0.14);
  view(WL, [j, 2.5 + j, 0.4, 14.6, 5, 5], [j, 2.2, 0.4, 13.4, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('falls', 25.2), 0.08, 0.2]]}, focusOn: () => V(WL, [0, 2.0, 1.6]), fade: 0});
// 10. "Not the enemy's wall." / "Yours."
S(T.no, T.yo, E, 'field', (t, k) => {
  for (let i = 0; i < 5; i++) if (i !== 2) sol(i, E, [-2.6 + i * 1.3, WTOP + 0.12 * Math.abs(Math.sin(t * 9 + i)), 0.4], {team: 'm', s: 1.4, rz: 0.12 * Math.sin(t * 8 + i)}); place(mac, E, [0, WTOP, 0.5]); L.act(mac, {face: 'happy', wave: 100 + 35 * Math.sin(t * 9), tilt: 4 * Math.sin(t * 6)}); sparks(t, V(E, [-1.5, 1.6, 1.5]), T.no + 0.25, 8, 1.6);
  view(E, [0, 3.2, 0.2, 13.0, -10, 3], [0, 3.3, 0.2, 11.4, 2, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_("enemy's", 27.1), 0.06, 0.2]]}, focusOn: () => V(E, [0, 3.8, 0.8]), whipIn: -1});
S(T.yo, T.of, WL, 'smoke', (t, k) => {
  crumble(3); ona(WL, [0.4, 0.95, 0], {th: -20, stone: false, rope: false, pillow: null, sl: 12 * Math.sin(t * 5)}, {s: 1.05, rz: 0.22, rx: 0.08}); dustAt(t * 0.7, V(WL, [0, 0.8, 1.4]), 12, 1.8, 3.2); place(rom, WL, [-0.9, 0, 3.8]); L.act(rom, {face: 'shock', tilt: 3 * Math.sin(t * 25), reachL: V(WL, [-1.3, 1.6, 3.9]), reach: V(WL, [-0.5, 1.6, 3.9])});
  view(WL, [-0.2, 1.75, 1.5, 10.0, 6, 5], [-0.4, 1.75, 1.8, 8.6, 0, 5], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('Yours', 28.05), 0.08, 0.2]]}, focusOn: () => V(WL, [-0.9, 1.4, 3.6]), whipIn: 1});
// 11. "A Roman officer / swore it wasn't the weight."
S(T.of, T.sw, WL, 'field', (t, k) => {
  place(gen, WL, [0, 0, 3.2]); L.act(gen, {face: 'smirk', reachL: V(WL, [-0.42, 0.95, 3.4]), reach: V(WL, [0.42, 0.95, 3.4]), tilt: 3 * Math.sin(t * 6)}); hold(SCROLL, WL, [0, 0.82, 3.55], 0.05 * Math.sin(t * 9), 0.95);
  view(WL, [0, 1.6, 2.6, 7.4, 8, 4], [0, 1.6, 2.6, 6.6, -2, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(WL, [0, 1.4, 3.2]), whipIn: -1});
S(T.sw, T.so, WL, 'field', (t, k) => {
  const h = at_("wasn't", 30.3) - 0.05, l = t - h, y = l < 0 ? WTOP + 3.4 * (1 - Math.pow(at(t, h - 0.45, h), 2)) : WTOP; hold(HEAVY, WL, [0, y, 0], 0, 1.5); if (l > 0 && l < 0.7) dustAt(t * 2, V(WL, [0, WTOP, 1.3]), 10, 1.0, 1.8); if (l > 0.25) WFACE.position.set(...V(WL, [0, 1.75, 1.3])); WFACE.material.map = PF.smug; place(gen, WL, [-2.25, 0, 2.6]); L.act(gen, {face: l > 0 ? 'happy' : 'smirk', reach: V(WL, [-1.75, 1.75, 2.7]), tilt: 3 * Math.sin(t * 5)}); 
  view(WL, [-0.1, 2.75, 0.4, 14.4, 7, 4], [-0.1, 2.75, 0.4, 13.2, -2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_("wasn't", 30.3), 0.06, 0.2]]}, focusOn: () => V(WL, [0, 3.0, 1.2]), fade: 0});
// 12. "So what was it?" / "Here's the trick:"
S(T.so, T.he, G, 'field', (t, k) => {
  ona(G, [0, 0, 0], {th: 78, pillow: 'side'}, {s: OS}); romans(t, G, {cols: 11, rows: 2, z: -4.6}); QS.slice(0, 3).forEach((q, i) => mark(q, G, [-1.6 + i * 1.5, 3.3 + (i === 1 ? 0.35 : 0) + 0.1 * Math.sin(t * 7 + i), 0.6], 1.9 * popU(t, T.so + 0.1 + i * 0.13)));
  view(G, [0, 1.95, 0, 11.0, 9, 6], [0, 1.95, 0, 9.8, -3, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('was', 31.5), 0.08, 0.2]]}, focusOn: () => V(G, [0, 1.7, 0.4]), whipIn: 1});
S(T.he, T.s1, G, 'field', (t, k) => {
  const h = at_('trick', 32.6); ona(G, [1.2, 0, -1.8], {th: 78, pillow: 'smug'}, {s: OS}); place(rom, G, [0, 0, 1.2]); L.act(rom, {face: 'happy', reach: V(G, [0.5, 1.7, 1.35]), tilt: 4 * Math.sin(t * 6)}); mark(BULB, G, [-0.02, 2.6 + 0.03 * Math.sin(t * 9), 1.25], 1.35 * popU(t, h - 0.1));
  view(G, [0, 1.7, 0.7, 7.0, 7, 4], [0, 1.7, 0.7, 6.0, -2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('trick', 32.6), 0.08, 0.2]]}, focusOn: () => V(G, [0, 1.5, 1.2]), fade: 0});
// 13. "the stone leaves." / "The arm doesn't."
S(T.s1, T.a1, G, 'field', (t, k) => {
  const h = at_('leaves', 33.6) - 0.3, f = fire(t - h, {d: 0.42}); ona(G, [-0.6, 0, 0], {...f, pillow: 'scared', stone: f.fly < 0}, {s: OS}); throwStone(f, 0.42, 11, 5); if (f.fly > 0) for (let i = 0; i < 3; i++) feathers(t, [SHOT.position.x - 0.5 - i * 0.4, SHOT.position.y, SHOT.position.z], t - 0.05, {n: 3, v: 1, up: 0.5, s: 0.8}); romans(t, G, {cols: 11, rows: 2, z: -4.8});
  view(G, [-0.3, 2.3, 0, 12.4, 3, 5], [0.2, 2.5, 0, 12.0, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('leaves', 33.6), 0.06, 0.2]]}, focusOn: () => V(G, [-0.2, 2.2, 0]), whipIn: -1});
S(T.a1, T.is, G, 'field', (t, k) => {
  const l = t - T.a1, w = 14 * Math.sin(l * 17) * Math.exp(-l * 1.8); ona(G, [0, 0, 0], {th: 34 + w, stone: false, rope: false, pillow: 'shock', sl: -20 - w * 2}, {s: OS}); OU.rod.material = M_GOLDARM; if (t > at_('arm', 34.4)) rings(t, onO(-1.1, 2.35, 0.2), at_("doesn't", 34.8) - 0.05, 2.4); romans(t, G, {cols: 11, rows: 2, z: -5});
  view(G, [-0.3, 1.95, 0, 9.4, 12, 5], [-0.3, 1.95, 0, 8.4, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_("doesn't", 34.8), 0.08, 0.2]]}, focusOn: () => V(G, [-0.4, 1.9, 0]), fade: 0});
// 14. "It's still swinging at full speed," / "and something has to stop it."
const ghosts = (o, base, a0, n) => GHOST.forEach((g, i) => { if (i >= n) return; const a = (a0 + 7 * (i + 1)) * PI / 180; g.position.set(...V(o, [base, YP * OS, 0.1])); g.rotation.z = a; g.scale.setScalar(OS); g.children[0].material.opacity = 0.5 * (1 - i / 7); });
S(T.is, T.so2, G, 'field', (t, k) => {
  const th = 74 - 52 * k; ona(G, [0, 0, 0], {th, stone: false, rope: false, pillow: 'scared', sl: 150 - 60 * k}, {s: OS}); OU.rod.material = M_GOLDARM; ghosts(G, 0, th, 6); mark(SWOOSH, G, [-0.75, 2.55, 0.5], 0.01); romans(t, G, {cols: 11, rows: 2, z: -5}); const j = 0.02 * Math.sin(t * 60);
  view(G, [-0.45 + j, 1.95, 0, 9.8, -8, 5], [-0.2 + j, 1.95, 0, 8.8, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('full', 36.6), 0.07, 0.2]]}, focusOn: () => V(G, [-0.4, 1.9, 0]), whipIn: 1});
S(T.so2, T.np, G, 'field', (t, k) => {
  const th = 24 - 20 * ease(k); ona(G, [0, 0, 0], {th, stone: false, rope: false, pillow: 'scared', sl: 80}, {s: OS}); OU.rod.material = M_GOLDARM; ghosts(G, 0, th, 4); OU.pil.rotation.z = 0.05 * Math.sin(t * 40); DROPS(t, onO(0.5, 2.2, 0.8), 8, 0.4);
  view(G, [0.35, 1.95, 0.4, 6.6, 8, 4], [0.45, 1.95, 0.6, 5.0, -2, 4], ease(k));
}, {zoom: {start: 1.0, punches: [[at_('stop', 38.6), 0.08, 0.2]]}, focusOn: () => V(G, [0.5, 1.95, 0.7]), fade: 0});
// 15. "No pillow?" / "The frame takes the hit," / "and everything underneath shatters."
S(T.np, T.fr, G, 'field', (t, k) => {
  const u = ease(at(t, at_('pillow', 39.7) - 0.15, at_('pillow', 39.7) + 0.2)); ona(G, [-0.5, 0, 0], {th: 60, stone: false, rope: true, pillow: null}, {s: OS}); pil(G, [0.1 + 1.2 * u, 1.95 - 1.4 * u + 0.9 * Math.sin(u * PI), 0.9 + 0.7 * u], u >= 1 ? 'smug' : 'side', {s: 0.8, rz: -PI * 2 * u + (u >= 1 ? 0.05 * Math.sin(t * 8) : 0)}); romans(t, G, {cols: 11, rows: 2, z: -5});
  view(G, [0.1, 1.65, 0.2, 10.4, 6, 5], [0.2, 1.6, 0.2, 9.8, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('pillow', 39.7), 0.07, 0.2]]}, focusOn: () => V(G, [0.4, 1.4, 0.8]), whipIn: -1});
S(T.fr, T.ev, G, 'field', (t, k) => {
  const h = at_('hit', 41.3), f = fire(t - h + 0.2, {bare: true, d: 0.2}); const l = t - h; ona(G, [-0.6, 0.12 * Math.abs(Math.sin(Math.max(0, l) * 20)) * Math.exp(-Math.max(0, l) * 5), 0], {...f, stone: false, pillow: null}, {s: OS, rz: l > 0 ? -0.09 * Math.exp(-l * 4) * Math.cos(l * 22) : 0}); OU.rod.material = M_GOLDARM; rings(t, onO(0.85, 1.85, 0.6), h, 4.2); sparks(t, onO(0.85, 1.85, 0.9), h, 10, 1.4); if (l > 0) dustAt(t * 2, V(G, [0, 0, 0.9]), 10, 1.2, 2.4); romans(t, G, {cols: 11, rows: 2, z: -5, hop: l > 0 ? 0.3 : 0.03}); const j = shake(t, h, 0.13);
  view(G, [0.1 + j, 1.9 + j, 0, 9.4, 9, 5], [0.15 + j, 1.9, 0, 8.8, 0, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('hit', 41.3), 0.1, 0.2]]}, focusOn: () => V(G, [0.1, 1.8, 0]), fade: 0});
S(T.ev, T.dk, WL, 'field', (t, k) => {
  const h = at_('shatters', 42.6), l = t - h, b = Math.max(0, at(t, T.ev, h)); crumble(l); ona(WL, [0, fallY(l) + (l < 0 ? 0.05 * Math.abs(Math.sin(t * 34)) : 0), 0], {th: -26 + 3 * Math.sin(t * 40), stone: false, rope: false, pillow: null, sl: -20}, {s: 1.05, rz: l > 0 ? -0.2 * ease(at(l, 0.1, 0.7)) : 0}); ARROW.forEach((a, i) => { if (l > 0.1) return; const q = ((t - T.ev) * 1.6 + i * 0.5) % 1; a.position.set(...V(WL, [i ? 1.2 : -1.2, 3.0 - 1.5 * q, 1.7])); a.scale.setScalar(0.62); }); if (l > 0.05) dustAt(t * 1.4, V(WL, [0, 0.5, 1.6]), 12, 2.4, 3.4); const j = shake(t, h, 0.15) + (l < 0 ? 0.03 * Math.sin(t * 60) : 0);
  view(WL, [j, 2.6 + j, 0.3, 14.0, -6, 4], [j, 2.2, 0.3, 13.2, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('shatters', 42.6), 0.09, 0.2]]}, focusOn: () => V(WL, [0, 2.0, 1.4]), whipIn: 1});
// 16. "That's the donkey kick."
S(T.dk, T.sp, D, 'hot', (t, k) => {
  const kt = at_('kick', 44.6) - 0.02, l = t - kt; donk(D, [0.9, 0, 0.2], t, {s: 1.3, eyes: l > 0.3 ? 'smug' : 'back', kick: kickU(t, kt)}); for (let i = 0; i < 9; i++) { const c2 = i % 3, r = (i / 3) | 0, w = Math.max(0, l - 0.02), p = [-1.35 - c2 * 0.62 - w * (5 + 3 * hsh(i)), 0.32 + r * 0.58 + w * (3 + 3 * hsh(i, 1)) - 6 * w * w, 0.2 + w * (hsh(i, 2) - 0.3) * 3]; if (p[1] > -1) { const b = DB9[i]; b.position.set(...V(D, [p[0], Math.max(0.28, p[1]), p[2]])); b.rotation.set(w * 5 * hsh(i, 3), 0, w * 8 * hsh(i, 4)); } } if (l > 0) { sparks(t, V(D, [-0.9, 1.1, 0.8]), kt, 10, 1.3); if (l < 0.6) dustAt(t * 2, V(D, [-0.8, 0.2, 0.8]), 11, 1.3, 1.4); } const j = shake(t, kt, 0.1);
  view(D, [0.45 + j, 1.8, 0.2, 12.6, 5, 5], [0.45 + j, 1.8, 0.2, 12.0, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('kick', 44.6), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.4, 0.4]), whipIn: -1});
// 17. "So the pillow catches the arm," / "and dirt or mud bricks soak up the rest."
S(T.sp, T.di, G, 'field', (t, k) => {
  const h = at_('catches', 46) + 0.05, l = t - h, th = l < 0 ? 40 * Math.pow(1 - at(t, T.sp, h), 1.2) - 3 : -3 - 11 * Math.sin(Math.min(1, l / 0.7) * PI) * (l < 0.7 ? 1 : 0) - 1.2 * Math.sin(l * 9) * Math.exp(-l * 2); ona(G, [0, 0, 0], {th, stone: false, rope: false, pillow: l < 0 ? 'brave' : l < 0.65 ? 'hit' : 'happy', sl: l < 0 ? 100 : 330 + 20 * Math.sin(l * 8)}, {s: OS}); OU.rod.material = M_GOLDARM; feathers(t, onO(0.5, 2.0, 0.8), h, {n: 60, v: 5, up: 4, col: '#f2c040', s: 0.9, fall: 3});
  view(G, [0.35, 1.95, 0.4, 6.8, -6, 4], [0.4, 1.95, 0.5, 6.0, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('catches', 46) + 0.05, 0.09, 0.2]]}, focusOn: () => V(G, [0.5, 1.95, 0.7]), whipIn: 1});
S(T.di, T.en, G, 'field', (t, k) => {
  const h = at_('soak', 48.2), f = fire(t - h + 0.16), l = t - h, q = l < 0 ? 0 : 0.16 * Math.sin(l * 13) * Math.exp(-l * 3); hold(MND, G, [0, 0, 0]); MND.scale.set(1 + q * 0.4, 1 - q, 1 + q * 0.4); ona(G, [0, MTOP * (1 - q), 0], {...f, pillow: l > 0 ? 'happy' : 'brave'}, {s: OS}); throwStone(f); if (l > 0 && l < 1) dustAt(t * 1.5, V(G, [0, 0.2, 1.8]), 10, 1.0, 2.6); place(rom, G, [1.7, 0, 2.7]); L.act(rom, {face: l > 0 ? 'happy' : 'smirk', wave: l > 0 ? 110 + 25 * Math.sin(t * 11) : 40}); romans(t, G, {cols: 11, rows: 2, z: -5});
  view(G, [0.1, 1.95, 0.2, 11.8, 9, 8], [0.1, 1.95, 0.2, 10.8, -2, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('soak', 48.2), 0.07, 0.2]]}, focusOn: () => V(G, [0.2, 1.6, 0.8]), fade: 0});
// 18. "The enemy gets the rock." / "You keep the wall."
S(T.en, T.yk, E, 'field', (t, k) => {
  const h = at_('rock', 50.5) - 0.05, l = t - h, u = at(t, T.en, h); SHOT.scale.setScalar(2.4); if (l < 0) SHOT.position.set(...V(E, [-1.5 - 3.4 * (1 - u), WTOP + 0.55 + 4.6 * (1 - u * u), 0.9])); else SHOT.position.set(...V(E, [-1.5, WTOP + 0.55 + 0.35 * Math.abs(Math.sin(l * 12)) * Math.exp(-l * 4), 0.9])); if (l > 0) dustAt(t * 2, V(E, [-1.5, WTOP, 1.3]), 9, 1.0, 1.0);
  const j = l > 0 ? 0.5 * Math.abs(Math.sin(l * 8)) * Math.exp(-l * 2) : 0; place(mac, E, [0.45, WTOP + j, 0.6]); L.act(mac, {face: l > -0.35 ? 'shock' : 'happy', tilt: l > 0 ? 8 * Math.sin(t * 22) : 0}); for (let i = 3; i < 5; i++) sol(i, E, [-1.0 + i * 0.95, WTOP + j * 0.8, 0.2], {team: 'm', s: 1.4});
  view(E, [-0.35, 3.85, 0.2, 11.0, 5, 2], [-0.35, 3.85, 0.2, 10.0, -3, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('rock', 50.5), 0.08, 0.2]]}, focusOn: () => V(E, [-0.3, 3.9, 0.8]), whipIn: 1});
S(T.yk, T.re, WL, 'field', (t, k) => {
  WFACE.position.set(...V(WL, [0.1, 1.95, 1.3])); WFACE.material.map = PF.happy; place(rom, WL, [-1.6, 0, 2.2]); L.act(rom, {face: 'happy', reach: V(WL, [-1.15, 1.35, 1.7]), tilt: 6 + 2 * Math.sin(t * 7)}); place(rom2, WL, [1.8, 0, 2.2]); L.act(rom2, {face: 'happy', reachL: V(WL, [1.45, 1.35, 1.7]), tilt: -6 - 2 * Math.sin(t * 7)});
  view(WL, [0.1, 2.05, 0.8, 11.6, -7, 4], [0.1, 2.05, 0.8, 10.8, 3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('wall', 51.4), 0.07, 0.2]]}, focusOn: () => V(WL, [0.1, 1.8, 1.5]), fade: 0});
// 19. "Roman engineers." / "Masters of bedding."
const shop = (t) => { hold(RSIGN, R, [0, 4.15, -4.2]); PSTK.forEach((p, i) => { p.position.set(...V(R, [-1.75, 0.24 + i * 0.44, 0.4])); p.rotation.y = 0.2 * Math.sin(i * 2); p.rotation.z = 0.03 * Math.sin(t * 5 + i); }); };
S(T.re, T.ma, R, 'room', (t, k) => {
  shop(t); place(rom, R, [0.1, 0, 0.9]); L.act(rom, {face: 'smirk', tilt: 3 * Math.sin(t * 5)}); place(gen, R, [1.4, 0, 0.1]); L.act(gen, {face: 'smirk', tilt: -3 * Math.sin(t * 5)});
  view(R, [0, 2.0, 0, 9.8, 8, 4], [0, 2.0, 0, 8.6, -2, 4], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => V(R, [0.4, 1.5, 0.6]), whipIn: -1, sun: [3, 8, 12]});
S(T.ma, T.if, R, 'room', (t, k) => {
  const h = at_('bedding', 53.9), l = t - h; shop(t); const p = [0.75, 1.15 + 0.05 * Math.sin(t * 9), 1.3]; pil(R, p, l > 0 ? 'smug' : 'happy', {s: 0.72 * (1 + 0.15 * bounce(t, h, 1)), rz: 0.08 * Math.sin(t * 7)}); place(rom, R, [-0.35, 0, 0.9]); L.act(rom, {face: 'happy', reach: V(R, [0.15, 1.0, 1.1]), tilt: 3 * Math.sin(t * 6)}); feathers(t, V(R, [0.2, 3.8, 0.4]), T.ma - 0.6, {n: 46, v: 7, up: 0.6, s: 0.9, fall: 0.8}); sparks(t, V(R, [1.4, 2.1, 1.8]), h, 7, 0.6);
  view(R, [0.1, 1.65, 0.6, 7.2, -5, 4], [0.1, 1.65, 0.6, 6.4, 3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('bedding', 53.9), 0.08, 0.2]]}, focusOn: () => V(R, [0.2, 1.4, 1.1]), fade: 0, sun: [3, 8, 12]});
// 20. "So if your weapon ever kicks back," / "remember..."
S(T.if, T.rem, D, 'hot', (t, k) => {
  const kt = at_('back', 55.6) - 0.1, l = t - kt, b = l < 0 ? 0 : l; donk(D, [1.25, 0, 0], t, {s: 1.25, eyes: l > 0.35 ? 'shock' : 'back', kick: kickU(t, kt)}); const q = l > 0 && l < 0.22 ? 0.45 * Math.sin(l / 0.22 * PI) : 0, x = -1.3 - 0.4 * (1 - Math.exp(-b * 7)); place(rom, D, [x - 0.55, 0.15 * Math.abs(Math.sin(Math.min(1, b * 2) * PI)), 0.9]); L.act(rom, {face: l > 0.05 ? 'happy' : 'smirk', reach: V(D, [x - 0.1, 1.15, 1.1]), tilt: l > 0 ? -7 * Math.exp(-l * 3) : 0}); pil(D, [x + 0.35, 1.05, 1.2], l < 0 ? 'brave' : q > 0.05 ? 'hit' : 'smug', {s: 0.95, sq: q, rz: 0.04 * Math.sin(t * 8)}); if (l > 0) feathers(t, V(D, [x + 0.7, 1.2, 1.2]), kt, {n: 60, v: 6, up: 4, col: '#f2c040', s: 1, fall: 3});
  view(D, [0.25, 1.8, 0.3, 13.0, -5, 5], [0.2, 1.8, 0.3, 12.4, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[at_('back', 55.6) - 0.1, 0.09, 0.2]]}, focusOn: () => V(D, [-0.4, 1.4, 0.6]), whipIn: 1});
S(T.rem, SEC, R, 'room', (t, k) => {
  bedShot(-1 + 0.0 * t, 0, 'sleep'); OU.set({th: 78 + 1.5 * Math.sin(t * 9), pillow: null, face: 'sleep', cap: true}); zzz(t, V(R, [0.9, 3.4, 1.6]));
  view(R, [0, 2.2, 0.4, 12.0, -3, 13], [0, 2.2, 0.4, 11.4, 5, 13], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(R, [0, 2.0, 1.6]), whipIn: -1, sun: [3, 8, 12]});
