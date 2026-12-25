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
const T = {ob: wsb('One'), nb: wsb('No'), ns: wsb('No', 2), of: wsb('Often'), rg: wsb('It'), wd: wsb('The'), an: wsb('And'), ev: wsb('Every'), bu: wsb('But'), fr: wsb('Falling'), le: wsb('Let'), dy: wsb('and', 2), ho: wsb('So'), al: wsb('all'), nf: wsb("It's"), nh: wsb("Nobody's"), he: wsb("Here's"), ra: wn('the', word('trick') + 0.7) - 0.12, as: wsb('It', 2), rp: wsb('Its'), lk: wsb('like'), tw: wsb('Two', 2), ol: wsb('One', 3), oo: wsb('other') - 0.1, ab: wsb('Above'), th: wsb('then'), es: wsb('Every', 2), tk: wsb('Tick'), so: wsb('So', 2), ca: wsb("It's", 2), me: wsb('Medieval'), ma: wsb('Masters'), en: wsb('So', 3)};
const HG = 0.95, TS = 0.95;
const jit = (t, a = 0.03) => a * Math.sin(t * 47);
const stp = p => { const n = Math.floor(p), f = p - n; return n + ease(at(f, 0.5, 0.7)); };
const FC = [0, SH, 0];                                   // where the clock stands in the clock room
const tower = (t, p, y, face, s = 0.95, spin = null, rz = 0) => { setC(T0, [-0.19, TF, 0], TS, p, 0, spin); if (y != null) hang(y, s, face, rz); };
// 1. HOOK (expectation): a boulder flattens a giant alarm clock.
S(0, HG, A, 'day', (t, k) => {
  const h = 0.22, l = t - h, u = at(t, 0, h), sq = l > 0 ? 1 - 0.62 * at(l, 0, 0.1) + 0.05 * Math.sin(l * 40) * Math.exp(-l * 6) : 1; ALARM.position.set(...V(A, [0, 0, 0])); ALARM.scale.set(1 + (1 - sq) * 0.5, sq, 1); ALARM.rotation.z = l > 0 ? 0 : 0.03 * Math.sin(t * 90);
  setR(V(A, [0, l > 0 ? 3.05 + 0.35 * Math.abs(Math.sin(l * 9)) * Math.exp(-l * 3) - 0.35 : 6.0 - 3.3 * u * u, 0.1]), 3.1, l > 0 ? 'happy' : 'scream', 0.05 * Math.sin(t * 7)); burst(l, A); if (l > 0) { dustAt(t + 0.4, V(A, [0, 0.1, 1.4]), 10, 1.5, 2.4); sparks(t, V(A, [0, 2.0, 2.2]), h, 10, 2.6); }
  view(A, [0, 2.3, 0, 9.8, 7, 7], [0, 2.2, 0, 9.0, -5, 7], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 2.4, 1]), fade: 0});
// 2. HOOK (reality): a small polite rock hangs under a clock and gets a pat on the head.
S(HG, T.ob, F, 'room', (t, k) => {
  setC(F, FC, CS, t * 1.7); const x = 0.03 * Math.sin(t * 3); hang(0.5, 0.72, 'happy', 0, x); const pat = 0.05 * Math.abs(Math.sin(t * 8));
  place(eng, F, [1.2, 0, 0.75]); L.act(eng, {face: 'happy', reachL: V(F, [0.52 + x, 0.62 + pat, 0.7]), lean: -5}); place(monk, F, [-1.2, 0, 0.7]); L.act(monk, {face: 'tired', tilt: 6 * Math.sin(t * 2)});
  view(F, [0, 1.33, 0, 8.6, -9, 5], [0, 1.23, 0, 7.6, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('rock'), 0.1, 0.2]]}, focusOn: () => V(F, [0, 1.6, 0.3]), fade: 0});
// 3. "One big rock, sinking down a church tower." The tower, cut open.
S(T.ob, T.nb, T0, 'field', (t, k) => {
  tower(t, t * 1.7, 4.2 - 1.5 * k - 0.1 * stp(t * 1.7 % 1), k > 0.55 ? 'happy' : 'calm', 1.05); place(monk, T0, [-1.05, 0, 0.7]); L.act(monk, {face: 'shock', tilt: -6}); place(vil, T0, [1.05, 0, 0.7]); L.act(vil, {face: 'happy', wave: 100 + 15 * Math.sin(t * 9)});
  view(T0, [0, 5.1, 0, 12.4, -12, 5], [0, 3.4, 0, 10.8, 6, 6], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => [ROCK.position.x, ROCK.position.y, 0], whipIn: -1});
// 4a. "No battery."  4b. "No spring."
S(T.nb, T.ns, F, 'room', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, t > word('battery') + 0.1 ? 'smug' : 'calm'); place(vil2, F, [-1.2, 0, 0.8]); const b = V(F, [-0.75, 1.15 + 0.04 * Math.sin(t * 14), 1.3]); BATT.position.set(...b); BATT.rotation.z = 0.12 * Math.sin(t * 9); L.act(vil2, {face: t > word('battery') + 0.1 ? 'shock' : 'happy', reach: [b[0] - 0.2, b[1] - 0.25, b[2]]}); place(eng, F, [1.2, 0, 0.8]); L.act(eng, {face: 'smirk', tilt: 7 * Math.sin(t * 13)});
  view(F, [0, 1.33, 0, 8.4, 9, 5], [0, 1.33, 0, 7.6, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('battery'), 0.1, 0.2]]}, focusOn: () => V(F, [-0.5, 1.2, 0.9]), whipIn: 1});
S(T.ns, T.of, F, 'room', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'smug'); const w = word('spring'), l = t - w, b = V(F, [0.78, 1.15, 1.3]); COIL.position.set(b[0], b[1] + (l > 0 ? 5 * l - 5 * l * l : 0), b[2]); COIL.scale.set(0.9, 0.75 + 0.3 * Math.abs(Math.sin(t * 16)), 0.9); place(vil, F, [1.2, 0, 0.8]); L.act(vil, {face: l > 0 ? 'shock' : 'happy', reachL: [b[0] + 0.2, b[1] - 0.2, b[2]]}); place(eng, F, [-1.2, 0, 0.8]); L.act(eng, {face: 'tired', tilt: 7 * Math.sin(t * 13)});
  view(F, [0, 1.33, 0, 8.4, -9, 5], [0, 1.33, 0, 7.6, 2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('spring'), 0.1, 0.2]]}, focusOn: () => V(F, [0.5, 1.2, 0.9]), fade: 0});
// 5. "Often, not even a face." An empty dial, two puzzled villagers.
S(T.of, T.rg, A, 'day', (t, k) => {
  const h = word('face'); BLANK.position.set(...A); BLANK.rotation.z = 0.05 * Math.sin((t - T.of) * 14) * Math.exp(-(t - T.of) * 4); place(vil, A, [-1.28, 0, 0.8]); L.act(vil, {face: 'shock', tilt: 10 * Math.sin(t * 5), reach: V(A, [-0.75, 1.75, 0.6])}); place(lady, A, [1.28, 0, 0.8]); L.act(lady, {face: t > h ? 'shock' : 'happy', tilt: -9}); QS.slice(0, 3).forEach((q, i) => { q.position.set(...V(A, [-0.42 + i * 0.42, 2.15 + 0.08 * Math.sin(t * 7 + i), 0.3])); q.scale.setScalar(1.0 * popU(t, word('even') + i * 0.14)); q.quaternion.copy(camera.quaternion); });
  view(A, [0, 1.75, 0, 7.8, 9, 5], [0, 1.75, 0, 7.0, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('face'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 2.0, 0.2]), whipIn: -1});
// 6. "It just rang a bell."
const ring = (t, t0) => t < t0 ? 0 : 0.55 * Math.cos((t - t0) * 9) * Math.exp(-(t - t0) * 0.9);
S(T.rg, T.wd, A, 'field', (t, k) => {
  const h = word('rang'); BELLP.position.set(...A); BELL.rotation.z = ring(t, h) || 0.12 * Math.sin(t * 9); for (const [m, x] of [[monk, -1.35], [monk2, 1.35]]) { place(m, A, [x + (t > h ? jit(t, 0.025) : 0), 0, 0.9]); L.act(m, {face: t > h ? 'shock' : 'tired', tilt: t > h ? 5 * Math.sin(t * 40) : 0}); } if (t > h) sparks(t, V(A, [0, 1.9, 0.9]), h, 10, 1.6); if (t > h + 0.45) sparks(t, V(A, [0, 1.9, 0.9]), h + 0.45, 10, 1.6);
  view(A, [0, 1.95, 0, 8.4, -9, 5], [0, 1.95, 0, 7.6, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('rang'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 2.1, 0]), whipIn: 1});
// 7. "The word clock even comes from an old word for bell." The abbot lectures.
S(T.wd, T.an, A, 'dawn', (t, k) => {
  const h = word('bell', 2); WORD.position.set(...V(A, [0.2, 0, -0.1])); WORD.scale.setScalar(0.96); place(abbot, A, [-1.28, 0, 0.8]); L.act(abbot, {face: t > h - 0.1 ? 'happy' : 'smirk', reach: V(A, [-0.75, t > h - 0.2 ? 1.75 : 2.25, 0.5]), tilt: 3 * Math.sin(t * 6)}); place(vil2, A, [1.28, 0, 0.9]); L.act(vil2, {face: t > h ? 'shock' : 'tired', tilt: 6 * Math.sin(t * 2.4)}); sparks(t, V(A, [0.9, 1.9, 0.4]), h, 9, 0.9);
  view(A, [0, 1.8, 0, 8.4, 10, 4], [0, 1.8, 0, 7.2, -3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('clock', 2), 0.06, 0.2], [h0('bell', 2), 0.08, 0.2]]}, focusOn: () => V(A, [0, 2.0, 0.2]), whipIn: -1});
// 8a. "And the first ones may have been hours off." Lunch bell at midnight.
S(T.an, T.ev, A, 'night', (t, k) => {
  const h = word('hours'); BELLP.position.set(...V(A, [0, 0, -0.4])); BELL.rotation.z = 0.5 * Math.sin(t * 8); place(monk, A, [-1.28, 0, 0.8]); L.act(monk, {face: 'happy', wave: 110 + 20 * Math.sin(t * 12)}); place(lady, A, [0.72, 0, 1.0]); L.act(lady, {face: t > h ? 'angry' : 'tired', tilt: 8 * Math.sin(t * 2)}); place(vil2, A, [1.4, 0, 0.7]); L.act(vil2, {face: 'tired', tilt: -8 * Math.sin(t * 2.3)});
  MOONF.position.set(...V(A, [-1.9, 4.5, -3])); MOONF.quaternion.copy(camera.quaternion);
  view(A, [0, 2.1, 0, 9.0, 8, 4], [0, 2.1, 0, 8.0, -4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('hours'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.6, 0.4]), whipIn: 1});
// 8b. "Every single day." The clockmaker shrugs.
S(T.ev, T.bu, F, 'night', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'smug', 0.1 * Math.sin(t * 5)); place(eng, F, [-1.2, 0, 0.8]); L.act(eng, {face: 'smirk', wave: 60 + 10 * Math.sin(t * 9), tilt: 6}); place(abbot, F, [1.2, 0, 0.8]); L.act(abbot, {face: 'angry', tilt: 6 * Math.sin(t * 15), reachL: V(F, [0.7, 1.5, 0.9])});
  view(F, [0, 1.33, 0, 8.3, -8, 5], [0, 1.33, 0, 7.4, 4, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(F, [0, 1.5, 0.6]), fade: 0});
// 9. "But there's a problem." The rock grins.
S(T.bu, T.fr, F, 'room', (t, k) => {
  const h = word('problem'); setC(F, FC, CS, 0); hang(0.55, 1.0, t > h ? 'smug' : 'calm', 0.12 * Math.sin(t * 6)); place(eng, F, [1.2, 0, 0.9]); L.act(eng, {face: t > h ? 'shock' : 'smirk', tilt: t > h ? 5 * Math.sin(t * 30) : 0, reachL: V(F, [0.72, 0.85, 1.0])});
  view(F, [0.1, 1.15, 0.3, 7.0, 10, 5], [0.15, 1.15, 0.3, 5.6, -3, 5], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('problem'), 0.12, 0.2]]}, focusOn: () => V(F, [0.15, 0.8, 0.4]), whipIn: -1});
// 10. "Falling rocks speed up." The rock tears down the shaft.
S(T.fr, T.le, T0, 'field', (t, k) => {
  const u = at(t, T.fr, T.le), y = 4.5 - 3.4 * u * u; tower(t, 0, y, u > 0.3 ? 'scream' : 'calm', 1.1, t * 14 * u); if (u > 0.25) speed(t, V(T0, [0, y, 0.6]), 0.55); place(monk2, T0, [-1.05, 0, 0.7]); L.act(monk2, {face: 'shock'}); place(vil, T0, [1.05, 0, 0.7]); L.act(vil, {face: 'shock', wave: 110});
  view(T0, [0, 4.9, 0, 9.4, -9, 4], [0, 1.8, 0, 8.4, 5, 7], u * u);
}, {zoom: {start: 1.0, punches: [[h0('speed'), 0.08, 0.2]]}, focusOn: () => [ROCK.position.x, ROCK.position.y, 0.3], whipIn: 1});
// 11a. "Let one drop," Snip: it hits the floor.
S(T.le, T.dy, T0, 'field', (t, k) => {
  const d = word('drop'), h = d + 0.3, l = t - h, u = at(t, d, h), y = l > 0 ? 0.52 + 0.35 * Math.abs(Math.sin(l * 10)) * Math.exp(-l * 5) : 2.7 - 2.18 * u * u; setC(T0, [-0.19, TF, 0], TS, 0, 0, u > 0 ? t * 20 : 0); hang(y, 1.1, l > 0 ? 'happy' : u > 0 ? 'scream' : 'beg'); if (l > 0) { dustAt(t + 0.3, V(T0, [0, 0.1, 1.2]), 9, 0.9, 1.0); sparks(t, V(T0, [0, 0.7, 1.4]), h, 10, 1.4); }
  for (const [m, x] of [[monk2, -1.1], [vil, 1.1]]) { place(m, T0, [x, l > 0 ? 0.35 * Math.max(0, Math.sin(l * 9)) * Math.exp(-l * 3) : 0, 0.75]); L.act(m, {face: 'shock', tilt: l > 0 ? Math.sign(x) * 7 : 0}); }
  view(T0, [0, 1.75, 0, 7.8, 8, 5], [0, 1.2, 0, 7.2, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('drop') + 0.3, 0.14, 0.2]]}, focusOn: () => V(T0, [0, 1.4, 0.4]), fade: 0});
// 11b. "and your whole day is over in two seconds." The sun races past, then the moon.
S(T.dy, T.ho, A, 'day', (t, k) => {
  const u = at(t, T.dy + 0.1, word('seconds')), n = u > 0.62; env(n ? 'night' : u > 0.45 ? 'dawn' : 'day', A); const arc = q => [-2.9 + 5.8 * q, 2.9 + 1.7 * Math.sin(q * PI), -2.2]; if (!n) SUNF.position.set(...V(A, arc(u / 0.62))); else MOONF.position.set(...V(A, arc((u - 0.62) / 0.76))); SUNF.quaternion.copy(camera.quaternion); MOONF.quaternion.copy(camera.quaternion);
  feast.position.set(...V(A, [0, 0, 0.6])); if (t > word('seconds') - 0.1) feast.position.y += 0; place(vil, A, [-0.62, 0, -0.35]); L.act(vil, {face: u > 0.35 ? 'shock' : 'happy', tilt: 4 * Math.sin(t * 20)}); place(lady, A, [0.62, 0, -0.35]); L.act(lady, {face: u > 0.35 ? 'shock' : 'happy', tilt: -4 * Math.sin(t * 20)});
  view(A, [0, 2.2, 0, 8.6, -5, 5], [0, 2.2, 0, 7.8, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('over'), 0.06, 0.2], [h0('seconds'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1.6, 0]), whipIn: -1});
// 12a. "So how do you make a rock fall slowly," With a parachute, obviously.
S(T.ho, T.al, T0, 'field', (t, k) => {
  const y = 3.5 - 1.5 * k, sw = 0.12 * Math.sin(t * 3.2); setC(T0, [-0.19, TF, 0], TS, 0); setR(V(T0, [sw, y, 0.2]), 0.95, 'happy', sw); PARA.position.set(...V(T0, [sw * 0.6, y + 1.72, 0.2])); PARA.rotation.z = -sw * 0.8; PARA.scale.setScalar(1.15); place(monk, T0, [-1.05, 0, 0.7]); L.act(monk, {face: 'happy', wave: 100 + 15 * Math.sin(t * 9)}); place(eng, T0, [1.05, 0, 0.7]); L.act(eng, {face: 'tired', tilt: 6 * Math.sin(t * 8)});
  view(T0, [0, 2.9, 0, 9.8, 10, 4], [0, 2.0, 0, 9.0, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('slowly'), 0.08, 0.2]]}, focusOn: () => [ROCK.position.x, ROCK.position.y + 0.6, 0.3], whipIn: 1});
// 12b. "all day long?" Heads scratch.
S(T.al, T.nf, F, 'day', (t, k) => {
  setC(F, FC, CS, 0); hang(0.5, 0.72, 'beg'); QS.forEach((q, i) => { q.position.set(...V(F, [-1.5 + i * 1.0, 2.35 + 0.1 * Math.sin(t * 6 + i) + (i % 3 ? 0.55 : 0), 0.9])); q.scale.setScalar(1.15 * popU(t, T.al + 0.1 + i * 0.1)); q.quaternion.copy(camera.quaternion); }); place(eng, F, [-1.2, 0, 0.8]); L.act(eng, {face: 'tired', tilt: 7, reach: V(F, [-1.1, 1.35, 0.9])}); place(monk2, F, [1.2, 0, 0.8]); L.act(monk2, {face: 'shock', tilt: -7});
  view(F, [0, 1.33, 0, 8.4, -9, 5], [0, 1.33, 0, 7.6, 3, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(F, [0, 1.6, 0.5]), whipIn: -1});
// 13a. "It's not friction." A plank on the barrel, smoke, nope.
S(T.nf, T.nh, F, 'room', (t, k) => {
  setC(F, FC, CS, 0, 0, null); hang(0.5, 0.72, 'angry', 0.06 * Math.sin(t * 30)); const b = onC(-0.42, 0.62, 0.42); PLANK.position.set(b[0] + jit(t, 0.03), b[1], b[2] + 0.15); PLANK.rotation.z = -0.3; wisps(t, onC(-0.1, 0.8, 0.5), 8, 1.1, '#fff4e0', 0.6, 0.2); sparks(t, onC(-0.1, 0.7, 0.6), word('friction') - 0.15, 9, 0.8); place(eng, F, [-1.2, 0, 0.85]); L.act(eng, {face: t > word('friction') + 0.2 ? 'shock' : 'angry', reach: V(F, [-0.92, 1.72, 0.85]), lean: 4 + 3 * Math.sin(t * 20)});
  view(F, [0, 1.23, 0, 7.6, 9, 6], [0, 1.23, 0, 6.8, -2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('friction'), 0.1, 0.2]]}, focusOn: () => V(F, [-0.3, 1.6, 0.4]), whipIn: 1});
// 13b. "Nobody's holding the rope." The monks show empty hands.
S(T.nh, T.he, F, 'day', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'calm', 0); const h = word('holding'); place(monk, F, [-1.2, 0, 0.8]); L.act(monk, {face: 'smirk', wave: 120 + 8 * Math.sin(t * 12), tilt: 4 * Math.sin(t * 6)}); place(monk2, F, [1.2, 0, 0.8]); L.act(monk2, {face: 'happy', wave: 120 + 8 * Math.sin(t * 12 + 2), tilt: -4 * Math.sin(t * 6)});
  view(F, [0, 1.28, 0, 8.2, -8, 5], [0, 1.18, 0, 7.2, 4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('rope'), 0.08, 0.2]]}, focusOn: () => V(F, [0, 1.3, 0.4]), fade: 0});
// 14a. "Here's the trick:" All eyes on the clock.
S(T.he, T.ra, F, 'room', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'calm'); BULB.position.set(...V(F, [-1.15, 2.15 + 0.03 * Math.sin(t * 9), 0.9])); BULB.scale.setScalar(1.1 * popU(t, word('trick') - 0.1)); BULB.quaternion.copy(camera.quaternion); place(eng, F, [-1.2, 0, 0.8]); L.act(eng, {face: 'happy', reach: V(F, [-0.95, 1.75, 0.9])});
  view(F, [0, 1.38, 0, 8.2, 12, 5], [0, 1.48, 0, 7.0, 2, 6], ease(k));
}, {zoom: {start: 1.0, punches: [[h0('trick'), 0.08, 0.2]]}, focusOn: () => V(F, [0, 1.8, 0.3]), whipIn: -1});
// 14b. "the rock isn't allowed to fall." It pulls, the clock holds.
S(T.ra, T.as, F, 'room', (t, k) => {
  const h = word('allowed'), l = t - h; setC(F, FC, CS, 0); hang(0.46 - 0.05 * Math.abs(Math.sin(t * 11)), 1.0, 'angry', 0.1 * Math.sin(t * 13)); rain(t, V(F, [0.15, 1.15, 0.9]), 0.5, 0.5);
  place(eng, F, [1.2, 0, 0.85]); L.act(eng, {face: 'smirk', wave: 95 + 8 * Math.sin(t * 16)});
  view(F, [0.1, 1.15, 0.2, 7.0, -9, 5], [0.1, 1.30, 0.2, 6.2, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('allowed'), 0.1, 0.2]]}, focusOn: () => V(F, [0.15, 1.0, 0.4]), fade: 0});
// 14c. "It has to ask." MAY I? NO.
S(T.as, T.rp, F, 'room', (t, k) => {
  const a = word('ask') - 0.25, n = word('ask') + 0.28; setC(F, FC, CS, 0); hang(0.5, 1.12, t > n ? 'sad' : 'beg', 0.05 * Math.sin(t * 5)); BUBM.position.set(...V(F, [0.88, 1.3, 0.75])); BUBM.scale.setScalar(0.72 * popU(t, a)); BUBM.quaternion.copy(camera.quaternion); BUBN.position.set(...V(F, [0.7, 2.42, 0.75])); BUBN.scale.setScalar(0.95 * popU(t, n)); BUBN.quaternion.copy(camera.quaternion);
  view(F, [0.1, 1.25, 0.2, 6.9, 6, 5], [0.1, 1.20, 0.2, 6.3, -2, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('ask') + 0.28, 0.08, 0.2]]}, focusOn: () => V(F, [0.15, 0.9, 0.5]), whipIn: 1});
// 15a. "Its rope turns a wheel with teeth" Follow the pull up to the wheel.
S(T.rp, T.lk, F, 'day', (t, k) => {
  const p = (t - T.rp) * 2.4; setC(F, FC, CS, p); hang(0.36 - 0.03 * stp(p) + 0.05, 0.72, 'happy'); if (t > word('wheel')) sparks(t, onC(0.42, CY + 0.42, 0.4), word('wheel'), 7, 0.6); if (t > word('teeth')) sparks(t, onC(-0.42, CY + 0.42, 0.4), word('teeth'), 7, 0.6);
  view(F, [0.1, 1.20, 0, 6.8, -14, 6], [0, 1.95, 0, 4.4, -20, 9], ease(at(t, T.rp + 0.2, word('teeth'))));
}, {zoom: {start: 1.0}, focusOn: () => onC(0, 0.9, 0.2), whipIn: -1});
// 15b. "like a crown." The abbot tries it on.
S(T.lk, T.tw, F, 'dawn', (t, k) => {
  const h = word('crown'), u = at(t, h - 0.3, h), hy = 1.27; setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'calm'); place(abbot, F, [0, 0, 2.2]); L.act(abbot, {face: t > h ? 'happy' : 'shock', tilt: 0}); HATW.position.set(...V(F, [0, hy + 1.6 * (1 - u) * (1 - u) + bounce(t, h, 0.05), 2.2])); HATW.scale.setScalar(0.62); if (t > h) sparks(t, V(F, [0, 1.35, 2.5]), h, 9, 0.7); place(eng, F, [-1.2, 0, 1.7]); L.act(eng, {face: 'smirk'}); place(monk, F, [1.2, 0, 1.7]); L.act(monk, {face: t > h ? 'shock' : 'tired'});
  view(F, [0, 1.35, 2.0, 6.2, 8, 8], [0, 1.10, 2.0, 5.4, 0, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('crown'), 0.12, 0.2]]}, focusOn: () => V(F, [0, 1.5, 2.2]), fade: 0});
// 16. "Two metal flags block those teeth." The flags light up.
S(T.tw, T.ol, F, 'room', (t, k) => {
  const p = 2 * smooth(at(t, word('flags'), word('teeth', 2) + 0.3)); setC(F, FC, CS, p); hang(0.42, 0.6, 'calm'); if (t > word('Two', 2)) sparks(t, onC(0, CY + FR, 0.5), word('metal'), 7, 0.6); if (t > word('flags')) sparks(t, onC(0, CY - FR, 0.5), word('flags') + 0.1, 7, 0.6);
  view(F, [0, 2.03, 0, 3.9, 14, 8], [0, 2.0, 0, 3.4, 24, 11], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onC(0, CY, 0.2), whipIn: 1});
// 17a. "One lets a tooth slip,"  17b. "the other slams the door."
S(T.ol, T.oo, F, 'room', (t, k) => {
  const p = 0.72 * at(t, word('lets') - 0.05, word('slip') + 0.25); setC(F, FC, CS, p); hang(0.42, 0.6, 'calm'); sparks(t, onC(0.15, CY + FR, 0.5), word('tooth') + 0.12, 8, 0.7);
  view(F, [0, 2.0, 0, 3.5, 26, 13], [0, 1.97, 0, 3.1, 18, 14], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onC(0, CY + 0.25, 0.2), fade: 0});
S(T.oo, T.ab, F, 'room', (t, k) => {
  const h = word('slams') + 0.06, p = 0.72 + 0.28 * at(t, h - 0.12, h); setC(F, FC, CS, p); if (t > h) C.position.x += 0.02 * Math.sin((t - h) * 60) * Math.exp(-(t - h) * 7); hang(0.42, 0.6, 'calm'); sparks(t, onC(0, CY - FR, 0.55), h, 9, 0.6);
  view(F, [0, 1.95, 0, 3.5, 22, 5], [0, 1.9, 0, 3.1, 14, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('slams') + 0.06, 0.14, 0.2]]}, focusOn: () => onC(0, CY - 0.3, 0.3), fade: 0});
// 18. "Above, a heavy bar swings left, then right." Everybody ducks.
S(T.ab, T.th, F, 'day', (t, k) => {
  const p = 1 + ease(at(t, word('swings') - 0.1, word('left') + 0.3)); setC(F, FC, CS, p); hang(0.36, 0.6, 'left'); place(eng, F, [-1.2, 0, 1.0]); L.act(eng, {face: 'shock', tilt: -8}); place(monk2, F, [1.2, 0, 1.0]); L.act(monk2, {face: 'tired', tilt: 6 * Math.sin(t * 3)}); sparks(t, onC(0, 2.45, 0.4), word('bar'), 8, 1.4);
  view(F, [0, 1.95, 0, 8.4, 14, 20], [0, 1.95, 0, 7.4, 8, 24], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onC(0, 2.2, 0.2), whipIn: 1});
S(T.th, T.es, F, 'day', (t, k) => {
  const p = 2 + ease(at(t, T.th, word('right') + 0.25)); setC(F, FC, CS, p); hang(0.36, 0.6, 'right'); place(eng, F, [-1.2, 0, 1.0]); L.act(eng, {face: 'tired', tilt: 6 * Math.sin(t * 3)}); place(monk2, F, [1.2, 0, 1.0]); L.act(monk2, {face: 'shock', tilt: 8});
  view(F, [0, 1.95, 0, 7.6, -8, 24], [0, 1.95, 0, 7.0, -14, 20], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => onC(0, 2.2, 0.2), fade: 0});
// 19. "Every swing, the rock drops a tiny bit, then stops." The whole chain at once.
S(T.es, T.tk, T0, 'field', (t, k) => {
  const a = word('drops') - 0.1, b = word('stops'), p = t < a ? at(t, T.es, a) * 0.5 : t < b ? 0.5 + (t - a) / (b - a) * 3.3 : 4, s = stp(Math.min(p, 4)); setC(T0, [-0.19, TF, 0], TS, p); hang(3.6 - 0.36 * s, 1.1, t > b ? 'sad' : s % 1 > 0.05 ? 'scream' : 'calm'); place(monk, T0, [-1.05, 0, 0.7]); L.act(monk, {face: 'smirk', tilt: -5}); place(eng, T0, [1.05, 0, 0.7]); L.act(eng, {face: 'happy', wave: 100});
  view(T0, [0, 3.7, 0, 11.4, -11, 5], [0, 2.6, 0, 10.0, 5, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('stops'), 0.1, 0.2]]}, focusOn: () => [ROCK.position.x, ROCK.position.y, 0.3], whipIn: -1});
// 20. "Tick. Tock."
S(T.tk, T.so, F, 'room', (t, k) => {
  const a = word('Tick'), b = word('Tock'), p = t < b ? ease(at(t, a - 0.1, a + 0.12)) : 1 + ease(at(t, b - 0.02, b + 0.18)); setC(F, FC, CS, p); hang(0.5 - 0.04 * stp(p), 1.1, t < b ? 'left' : 'right', (t < b ? 0.12 : -0.12) * Math.exp(-(t - (t < b ? a : b)) * 3)); sparks(t, V(F, [0.15, 0.9, 1.0]), t < b ? a : b, 8, 1.2);
  view(F, [0.1, 1.18, 0, 7.2, 5, 5], [0.1, 1.25, 0, 6.8, -3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('Tick'), 0.07, 0.12], [h0('Tock'), 0.07, 0.12]]}, focusOn: () => V(F, [0.15, 1.0, 0.4]), fade: 0});
// 21a. "So that sound?" Ears up.
S(T.so, T.ca, F, 'dawn', (t, k) => {
  const p = (t - T.so) * 2.6; setC(F, FC, CS, p); hang(0.5, 0.72, 'calm'); for (const [m, x, s] of [[vil, -1.2, 1], [lady, 1.2, -1]]) { place(m, F, [x, 0, 0.85]); L.act(m, {face: 'shock', lean: s * 6, tilt: s * 8, ...(s > 0 ? {reach: V(F, [x + 0.42, 1.38, 1.0])} : {reachL: V(F, [x - 0.42, 1.38, 1.0])})}); } notes(t, onC(0, 1.9, 0.6), 0, 4, 0.4, 0.8);
  view(F, [0, 1.33, 0, 8.0, -9, 5], [0, 1.28, 0, 7.2, 3, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('sound'), 0.08, 0.2]]}, focusOn: () => V(F, [0, 1.5, 0.5]), whipIn: 1});
// 21b. "It's a rock, getting caught." Mugshot.
S(T.ca, T.me, N, 'room', (t, k) => {
  const h = word('caught'), c = t > h; setR(V(N, [0, 1.62 + bounce(t, T.ca + 0.1, 0.1), 0]), 1.75, c ? 'sad' : 'smug', c ? 0 : 0.05 * Math.sin(t * 9)); PLATE.position.set(...V(N, [0, 0.98, 0.95])); PLATE.rotation.z = 0.03 * Math.sin(t * 6); for (const f0 of [word('rock', 6), h]) { const l = t - f0; if (l > 0 && l < 0.3) { FLASH.position.set(...V(N, [0, 2.0, 1.4])); FLASH.material.opacity = 0.5 * (1 - l / 0.3); FLASH.quaternion.copy(camera.quaternion); } }
  place(abbot, N, [-1.4, 0, 0.6]); L.act(abbot, {face: 'angry', reach: V(N, [-1.05, 1.5, 0.8])}); place(eng, N, [1.4, 0, 0.6]); L.act(eng, {face: 'smirk', tilt: 4 * Math.sin(t * 7)});
  view(N, [0, 1.6, 0, 7.9, 0, 4], [0, 1.5, 0, 7.0, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('caught'), 0.1, 0.15]]}, focusOn: () => V(N, [0, 1.5, 0.6]), whipIn: -1});
// 22a. "Medieval engineers." Proud crew.
S(T.me, T.ma, F, 'day', (t, k) => {
  setC(F, FC, CS, t * 1.7); hang(0.5, 0.72, 'happy'); place(eng, F, [0, 0, 1.9]); L.act(eng, {face: 'smirk', tilt: 3 * Math.sin(t * 4)}); [[monk, -1.1], [monk2, 1.1]].forEach(([m, x]) => { place(m, F, [x, 0, 1.4]); L.act(m, {face: 'smirk'}); });
  view(F, [0, 1.23, 0.8, 7.8, -9, 4], [0, 1.18, 0.8, 7.0, 2, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(F, [0, 1.3, 1.9]), whipIn: 1});
// 22b. "Masters of being fashionably late." The feast is over, the sunglasses arrive.
S(T.ma, T.en, A, 'night', (t, k) => {
  const h = word('fashionably'), u = ease(at(t, T.ma, h - 0.1)), x = -0.35, z = 1.5 ; feast.position.set(...V(A, [0.75, 0, 0.2])); place(eng, A, [-3.0 + 2.1 * u, 0.08 * Math.abs(Math.sin(t * 12)) * (1 - u), 1.3]); L.act(eng, {face: 'smirk', walk: u < 1 ? t * 14 : undefined, wave: u >= 1 ? 100 + 10 * Math.sin(t * 9) : undefined}); if (t > h) { SHADES.position.set(eng.position.x, 1.13 + 0.5 * (1 - at(t, h, h + 0.12)), 1.42); SHADES.quaternion.copy(camera.quaternion); sparks(t, V(A, [eng.position.x + 0.2, 1.2, 1.7]), h + 0.12, 7, 0.8); }
  place(abbot, A, [0.35, 0, -0.65]); L.act(abbot, {face: 'angry', tilt: 3 * Math.sin(t * 14)}); place(lady, A, [1.28, 0, -0.65]); L.act(lady, {face: 'tired', tilt: 7 * Math.sin(t * 2)}); MOONF.position.set(...V(A, [1.5, 4.2, -3])); MOONF.quaternion.copy(camera.quaternion);
  view(A, [0.1, 1.75, 0, 7.8, 6, 4], [0.05, 1.65, 0, 6.9, -3, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('fashionably'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 1.3, 0.6]), whipIn: -1});
// 23. "So next time you're late, remember..." The new alarm clock on the night stand. (loop)
S(T.en, SEC, M, 'room', (t, k) => {
  const h = word('late', 2); place(you, M, [-0.75, 0, 0.9]); L.act(you, {face: t > h - 0.4 ? 'shock' : 'tired', tilt: t > h ? 6 * Math.sin(t * 26) : 4 * Math.sin(t * 3), ...(t > h ? {wave: 120} : {})}); const s = 1.1, b = t > h ? 0.12 * Math.abs(Math.sin((t - h) * 13)) * Math.exp(-(t - h) * 1.2) : 0; setR(V(M, [0.85, 0.905 + 0.5 * s + b, 0.5]), s, t > word('remember') ? 'smug' : 'happy', 0.07 * Math.sin(t * 9)); if (t > h) sparks(t, V(M, [0.85, 1.7, 1.0]), h, 9, 1.1);
  view(M, [0.1, 1.5, 0.4, 7.4, -8, 4], [0.2, 1.45, 0.4, 6.4, 5, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[h0('late', 2), 0.1, 0.2]]}, focusOn: () => V(M, [0.2, 1.3, 0.7]), whipIn: 1, fade: 0});
