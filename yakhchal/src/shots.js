// ---------- shots ----------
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
  shots.push({from, to, fade: o.fade, whipIn: o.whipIn, whipOut: o.whipOut, zoom: z, focusOn: o.focusOn, camera(t, k) { hideAll(); env(envName, set, o.sun); fn(t, k);
    ALL.forEach(m => { if (m.position.y > -40) L.face(m); }); whip(t, this); }}); }
const ws = i => WORDS[i].s;
const strip = w => w.replace(/[.,?!:"]+/g, '');
const wi = (w, n = 1) => { let c = 0; for (let i = 0; i < WORDS.length; i++) if (strip(WORDS[i].w).toLowerCase() === w.toLowerCase() && ++c === n) return i; throw new Error('no word ' + w); };
const word = (w, n = 1) => ws(wi(w, n));
const bounce = (t, t0, a = 0.08) => t < t0 ? 0 : a * Math.abs(Math.sin((t - t0) * 14)) * Math.exp(-(t - t0) * 5);
const wn = (w, near) => { let best = null; WORDS.forEach(x => { if (strip(x.w).toLowerCase() === w.toLowerCase() && (best === null || Math.abs(x.s - near) < Math.abs(best - near))) best = x.s; }); if (best === null) throw new Error('no word ' + w); return best; };
const wsb = (w, n = 1) => word(w, n) - 0.12;   // a cut a hair before the word

let SX = 0;
const DOOR = V(D, [0, 0, 2.08]);            // the door of the yakhchal (world)
const hide = (...a) => a.forEach(x => { x.position.y = HIDE; });
const dropBall = (m, t, t0, from, to, dur = 0.35) => { const u = at(t, t0, t0 + dur); if (t < t0 || u >= 1) { m.position.y = HIDE; return; } m.position.set(from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u - 0 + 0.6 * Math.sin(u * PI), from[2] + (to[2] - from[2]) * u); };
// =====================================================================================
// 1. HOOK (expectation): the sun melts the ice cube on the sand in a blink.
S(0, 1.65, D, 'hot', (t, k) => {
  const m = ease(at(t, 0.35, 1.45)); cubeAt(V(D, [0, 0, 25]), 'plain', 1 - 0.93 * m); CUBEF.cool.position.y = HIDE; if (m > 0.95) CUBEF.plain.position.y = HIDE;
  PUDDLE.position.set(...V(D, [0, 0.02, 25])); PUDDLE.scale.set(0.2 + 1.6 * m, 1, 0.2 + 1.6 * m); if (m < 0.01) PUDDLE.position.y = HIDE;
  sunAt(V(D, [0.9, 3.8, 25.4]), 'cool', 1.8 + 0.1 * Math.sin(t * 20)); const a = V(D, [0.75, 3.4, 25.3]), b = V(D, [0, 1.0 - 0.6 * m, 25.1]); if (t > 0.3) beam(BEAM, a, b, 0.14 + 0.02 * Math.sin(t * 40)); else BEAM.position.y = HIDE;
  wisps(t, V(D, [0, 0.9, 25]), t > 0.4 ? 8 : 0, 2.2, '#ffffff', 0.9, 0.35);
  view(D, [0, 2.6, 25, 8.2, 180, 5], [0, 2.5, 25, 7.4, 180, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(D, [0, 1.0, 25]), fade: 0});
// 2. HOOK (reality): the same cube sits cool in the doorway of a mud cone, the sun sweats, CLOSED.
S(1.65, wsb('Persia'), D, 'hot', (t, k) => {
  YK.userData.closed.visible = t > 2.15; cubeAt(V(D, [0.1, 0.1, 2.75]), 'cool', 1);
  sunAt(V(D, [-1.5, 4.9, 3.6]), 'sweat', 2.0 + 0.1 * Math.sin(t * 8)); wisps(t, V(D, [0.1, 0.4, 2.9]), 5, 1.2, '#bfefff', 0.6, 0.3);
  if (t > 1.9 && t < 2.4) sparks(t, V(D, [0.1, 1.7, 3.0]), 1.95, 6, 0.8);
  view(D, [0, 2.6, 2.3, 11, 8, 4], [0, 2.4, 2.3, 9, -6, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[2.15, 0.1, 0.2]]}, focusOn: () => V(D, [0.1, 0.8, 2.75]), fade: 0});
// 3. "Persia, four hundred B.C." A far shot of the desert with the yakhchal and a year board.
S(wsb('Persia'), wsb('The'), D, 'day', (t, k) => {
  const u = Math.min(1, (t - word('Persia')) * 3); YEAR.position.set(...V(D, [3.2, 2.3, 8])); YEAR.scale.setScalar(0.01 + u * 1.6); YEAR.quaternion.copy(camera.quaternion);
  place(wk[0], D, [-3.2, 0, 6.5]); L.act(wk[0], {face: 'happy', wave: 100});
  view(D, [0, 4.0, 1, 24, 26, 12], [0, 4.4, 2, 20, 8, 10], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(D, [0, 2.0, 3]), fade: 0.1, whipIn: 1});
// 4. "The desert hits forty degrees." A thermometer climbs, the sun glares, a servant fans himself.
S(wsb('The'), wsb('No'), D, 'hot', (t, k) => {
  THERM.position.set(...V(D, [-1.2, 0, 4.0])); const h = ease(at(t, word('hits') - 0.2, word('degrees') + 0.1)); THM.scale.y = 0.2 + 2.6 * h; THM.position.y = 0.3 + 0.5 * (0.2 + 2.6 * h);
  sunAt(V(D, [0.9, 5.6, 3.2]), h > 0.6 ? 'sweat' : 'cool', 1.9);
  place(servant, D, [1.5, 0, 4.3]); L.act(servant, {face: 'tired', wave: 80 + 20 * Math.sin(t * 9), tilt: 3 * Math.sin(t * 3)});
  wisps(t, V(D, [0.2, 0.3, 4.2]), 6, 2.4, '#ff8a4a', 0.8, 1.6);
  view(D, [0, 3.0, 4.0, 9.5, 0, 5], [0, 3.1, 4.0, 8.5, -6, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('forty'), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.4, 4.0]), fade: 0.1});
// 5. "No fridge. No electricity." A fridge and a plug, both crossed out.
S(wsb('No'), wn('The', 8.1) - 0.1, D, 'day', (t, k) => {
  FRIDGE.position.set(...V(D, [-1.5, 0, 4.2])); PLUG.position.set(...V(D, [1.6, 0, 4.6]));
  const u1 = Math.min(1, Math.max(0, (t - word('fridge')) * 6)), u2 = Math.min(1, Math.max(0, (t - word('electricity')) * 6));
  NOX.position.set(...V(D, [-1.5, 1.3, 4.82])); NOX.scale.setScalar(0.01 + 1.0 * u1); NOX.quaternion.copy(camera.quaternion); NOX2.position.set(...V(D, [1.6, 0.9, 4.9])); NOX2.scale.setScalar(0.01 + 1.0 * u2); NOX2.quaternion.copy(camera.quaternion);
  if (u1 > 0 && u1 < 1) sparks(t, V(D, [-1.5, 1.3, 4.9]), word('fridge'), 5, 0.6);
  view(D, [0, 1.4, 4.4, 10, 12, 4], [0, 1.4, 4.4, 8.4, -8, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('fridge'), 0.1, 0.2], [word('electricity'), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.2, 4.4]), whipIn: -1});
// 6. "The king still wants frozen dessert." The king taps his spoon; the cook panics.
S(wn('The', 8.1) - 0.1, wsb('So'), K, 'room', (t, k) => {
  place(king, K, [-0.2, 0, -2.0]); L.act(king, {face: t > word('dessert') ? 'angry' : 'smirk', reach: V(K, [0.6, 1.0, -1.8]), tilt: 2 * Math.sin(t * 5)});
  place(cook, K, [-1.5, 0, -1.2]); L.act(cook, {face: t > word('wants') ? 'shock' : 'tired', tilt: 6 * Math.sin(t * 8)});
  KDESS.position.set(...V(K, [1.5, 0.57, -2.2])); KDESS.visible = t > word('frozen');
  sparks(t, V(K, [1.5, 1.0, -2.0]), word('dessert'), 6, 0.6);
  view(K, [0.2, 1.0, -2, 6.4, 0, 6], [0.2, 1.1, -2, 5.4, -10, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('dessert'), 0.1, 0.2]]}, focusOn: () => V(K, [0, 1.0, -2]), whipIn: 1, sun: [4, 8, 6]});
// 7. "So Persians build a mud cone, eighteen meters tall." The cone grows while workers pile mud.
S(wsb('So'), wsb('Walls'), D, 'day', (t, k) => {
  const u = ease(at(t, word('build'), word('tall') + 0.1)); YK.scale.set(1, 0.03 + 0.97 * u, 1);
  wk.forEach((w, i) => { place(w, D, [-5.4 + i * 3.6, 0, 5.4 - 0.4 * (i % 2)]); L.act(w, {face: i % 2 ? 'tired' : 'happy', lean: 8, wave: i === 0 ? 100 + 20 * Math.sin(t * 8) : undefined}); });
  dustAt(t, V(D, [0, 0, 4.0]), 8, 1.8, 4);
  view(D, [0, 3.0, 0, 34 - 6 * k, 22 - 14 * k, 8], [0, 5.0, 0, 28, 8, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('tall'), 0.1, 0.2]]}, focusOn: () => V(D, [0, 3, 0]), fade: 0.1, whipIn: -1});
// 8. "Walls two meters thick." The cutaway: a red bar across the wall.
S(wsb('Walls'), wsb('Outside'), I, 'day', (t, k) => {
  const u = ease(at(t, word('two') - 0.1, word('meters', 2))); BAR.position.set(...V(I, [-4.4, 1.4, 0.15])); BAR.scale.set(0.02 + u, 1, 1);
  view(I, [-2.6, 2.6, 0, 14, 0, 5], [-2.4, 2.4, 0, 10.5, 4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('thick'), 0.1, 0.2]]}, focusOn: () => V(I, [-3.3, 1.4, 0]), whipIn: 1});
// 9. "Outside, the sun does its best." The sun blasts the cone, nothing happens.
S(wsb('Outside'), wsb('Inside'), D, 'hot', (t, k) => {
  sunAt(V(D, [-6.5, 12.5, 7]), 'sweat', 5.2 + 0.2 * Math.sin(t * 10)); const w = 0.07 + 0.01 * Math.sin(t * 30);
  beam(BEAM, V(D, [-6.0, 11.4, 6.6]), V(D, [-1.5, 4.8, 1.8]), w * 2.2);
  wisps(t, V(D, [-1.2, 3.8, 2.0]), 8, 3.0, '#ff7a3a', 1.1, 1.8);
  view(D, [0, 8.0, 0, 32, 12, 12], [0, 8.2, 0, 27, 2, 10], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(D, [0, 4.5, 0]), whipIn: -1});
// 10a. "Inside, nothing melts." Down into the ice pit; a cool cube sits on the stack.
S(wsb('Inside'), wsb('Not'), I, 'cool', (t, k) => {
  cubeAt(V(I, [0.0, -0.2, -2.0]), 'cool', 1); wisps(t, V(I, [0, -0.1, -2]), 6, 1.6, '#bfefff', 0.8, 2.6);
  view(I, [0, -1.0, -2, 17 - 6 * k, 0, 6], [0, -1.0, -2, 10, 6, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('melts'), 0.1, 0.2]]}, focusOn: () => V(I, [0, -1.2, -2]), fade: 0.1});
// 10b. "Not for a day. For months." Calendar pages flip over the pit.
S(wsb('Not'), wsb('Servants'), I, 'cool', (t, k) => {
  const n = t < word('day') + 0.1 ? 0 : t < word('months') ? 1 : 2; CALS.forEach((c, i) => { c.position.set(...V(I, [3.2, 3.0, 0.3])); c.visible = i === n; c.scale.setScalar(1); });
  cubeAt(V(I, [0.0, -0.2, -2.0]), 'cool', 1); wisps(t, V(I, [0, -0.1, -2]), 6, 1.6, '#bfefff', 0.8, 2.6);
  view(I, [1.6, 0.6, -1.5, 13, -8, 6], [1.8, 0.8, -1.5, 11, 8, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('months'), 0.1, 0.2]]}, focusOn: () => V(I, [3, 0.6, 0]), whipIn: 1});
// 11. "Servants fetch ice like it's nothing." The servant strolls out with a block.
S(wsb('Servants'), wsb('So', 2), D, 'day', (t, k) => {
  const x = -2.5 + 3.0 * k; SX = x; place(servant, D, [x, 0, 3.4]); BLK[0].position.set(...V(D, [x + 0.35, 1.0, 3.6])); BLK[0].rotation.set(0, 0.2, 0.15 * Math.sin(t * 6));
  L.act(servant, {face: 'happy', reach: V(D, [x + 0.35, 0.95, 3.5]), reachL: V(D, [x + 0.3, 0.8, 3.5])});
  view(D, [x, 1.2, 3.4, 8.2, 14, 4], [x, 1.2, 3.4, 7.2, -4, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('nothing'), 0.1, 0.2]]}, focusOn: () => V(D, [SX, 1.0, 3.4]), whipIn: -1, fade: 0.1});
// 12. "So where does the cold come from?" Question marks over the cone.
S(wsb('So', 2), wsb('Not', 2), D, 'day', (t, k) => {
  QS.forEach((q, i) => { const a = i * 1.6 + t * 0.6; q.position.set(...V(D, [Math.cos(a) * 5.2, 5.5 + i * 1.1 + 0.15 * Math.sin(t * 5 + i), -2 + Math.sin(a) * 3.5 + 3])); q.scale.setScalar(Math.min(1, (t - word('where') + 0.4 + i * 0.1) * 3) * 1.8); q.quaternion.copy(camera.quaternion); });
  view(D, [0, 5.0, 0, 28, 40 - 70 * k, 10], [0, 5.4, 0, 25, -30, 12], ease(k));
}, {zoom: {start: 1.0, punches: [[word('cold'), 0.12, 0.2]]}, focusOn: () => V(D, [0, 4.5, 0]), whipIn: 1});
// 13a. "Not a magic spell." A wizard waves his stick; nothing but a sad fizzle.
S(wsb('Not', 2), wsb('Not', 3), D, 'day', (t, k) => {
  place(WIZ, D, [-0.4, 0, 4.4]); L.act(WIZ, {face: t > word('spell') + 0.1 ? 'tired' : 'smirk', wave: t < word('spell') + 0.1 ? 105 + 25 * Math.sin(t * 14) : 40});
  WAND.position.set(...V(D, [0.15, 1.35 + 0.1 * Math.sin(t * 14), 4.6])); WAND.rotation.z = -0.5 + 0.4 * Math.sin(t * 14);
  sparks(t, V(D, [0.3, 2.1, 4.6]), word('spell') - 0.1, 6, 0.7); wisps(t, V(D, [0.35, 2.0, 4.6]), t > word('spell') ? 4 : 0, 0.8, '#9a9aa4', 0.7, 0.2);
  view(D, [0, 1.3, 4.4, 5.8, 8, 4], [0, 1.3, 4.4, 5.0, -6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('spell'), 0.1, 0.2]]}, focusOn: () => V(D, [-0.2, 1.0, 4.4]), whipIn: -1, fade: 0.1});
// 13b. "Not a secret fridge." The fridge is crossed out again; the engineer shakes his head.
S(wsb('Not', 3), wsb('Hint'), D, 'day', (t, k) => {
  FRIDGE.position.set(...V(D, [-1.4, 0, 4.0])); const u = Math.min(1, Math.max(0, (t - word('fridge', 2)) * 5)); NOX.position.set(...V(D, [-1.4, 1.3, 4.62])); NOX.scale.setScalar(0.01 + u); NOX.quaternion.copy(camera.quaternion);
  place(eng, D, [1.3, 0, 4.1]); L.act(eng, {face: 'smirk', tilt: 7 * Math.sin(t * 7)});
  view(D, [0, 1.3, 4.1, 7.6, 10, 5], [0, 1.4, 4.1, 6.8, -8, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('fridge', 2), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.2, 4.1]), whipIn: 1});
// 14. "Hint: it's not July." A January calendar in a snowy field.
S(wsb('Hint'), wsb('Here\'s'), W2, 'cool', (t, k) => {
  CALJ.position.set(...V(W2, [0, 2.0, 6])); CALJ.scale.setScalar(0.01 + Math.min(1, (t - word('Hint') + 0.1) * 4) * 1.6); CALJ.quaternion.copy(camera.quaternion);
  snow(t, V(W2, [0, 0, 6]), 24, 5, 6); place(servant, W2, [2.2, 0, 5.5]); L.act(servant, {face: 'tired', tilt: 4 * Math.sin(t * 10)});
  view(W2, [0, 2.0, 6, 9, 0, 4], [0, 2.1, 6, 8, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[wn('July', 27.2), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 2.0, 6]), whipIn: -1});
// 15. "Here's the trick: winter makes the ice." The engineer gets an idea in the snow.
S(wsb('Here\'s'), wn('A', 30.0) - 0.12, W2, 'cool', (t, k) => {
  place(eng, W2, [-1.0, 0, 5.5]); L.act(eng, {face: t > word('trick') ? 'smirk' : 'tired', reachL: t > word('trick') ? V(W2, [-0.8, 1.55, 5.6]) : undefined});
  const u = Math.min(1, Math.max(0, (t - word('trick')) * 4)); BULB.position.set(...V(W2, [-0.9, 1.7 + 0.05 * Math.sin(t * 8), 5.6])); BULB.scale.setScalar(u * 1.5 + 0.01); BULB.quaternion.copy(camera.quaternion);
  freeze(Math.max(0, (t - word('winter')) * 0.5)); snow(t, V(W2, [0, 0, 6]), 24, 6, 6);
  wk.forEach((w, i) => { place(w, W2, [-4.5 + i * 2.8, 0, 5.5]); L.act(w, {face: 'happy', wave: t > word('winter') ? 110 : undefined}); });
  view(W2, [-0.5, 1.2, 6.8, 6.6, 8, 5], [0, 1.4, 6.8, 7.2, -6, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2]]}, focusOn: () => V(W2, [-1, 0.9, 6.6]), whipIn: 1, fade: 0.1});
// 16. "A tall wall shades shallow pools." Crane down the wall to the pools.
S(wn('A', 30.0) - 0.12, wsb('At'), W2, 'cool', (t, k) => {
  freeze(0.1); snow(t, V(W2, [0, 0, 6]), 14, 8, 6);
  view(W2, [0, 3.0 + 2.4 * (1 - k), 4.5, 30 - 4 * k, -26 + 26 * k, 14 - 5 * k], [0, 3.0, 6, 24, 6, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('shades'), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 2.0, 5]), fade: 0.1, sun: [-8, 8, 12]});
// 17. "At night, the clear sky steals their heat." Night, stars, heat arrows leave the water.
S(wsb('At'), wn('The', 34.7) - 0.1, W2, 'night', (t, k) => {
  freeze(0.15 + 0.4 * k); STARS.forEach((s, i) => { s.position.set(...V(W2, [-14 + i * 2.2, 16 + (i % 4) * 1.2, -8])); s.scale.setScalar(0.6 + 0.4 * Math.sin(t * 5 + i)); s.quaternion.copy(camera.quaternion); });
  heatUp(t, V(W2, [0, 0.8, 4.0]), 8);
  view(W2, [0, 3.2, 7.5, 24, 6, 14], [0, 3.8, 7.5, 21, -8, 16], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('steals'), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 1.5, 7]), whipIn: -1, sun: [-6, 8, 10]});
// 18. "The water freezes. In the desert." The pool turns to ice at dawn, a cactus watches.
S(wn('The', 34.7) - 0.1, wsb('Workers'), W2, 'dawn', (t, k) => {
  freeze(0.55 + 0.45 * ease(at(t, word('freezes') - 0.3, word('freezes') + 0.7))); sparks(t, V(W2, [0, 0.8, 7.4]), word('freezes') + 0.2, 6, 1.0); sparks(t, V(W2, [-4, 0.8, 7.4]), word('freezes') + 0.4, 6, 1.0);
  place(wk[2], W2, [0.9, 0, 9.3]); L.act(wk[2], {face: 'shock'}); place(wk[3], W2, [-1.0, 0, 9.3]); L.act(wk[3], {face: 'happy', wave: 110});
  view(W2, [0, 0.8, 8, 12 - 3 * k, 70 - 90 * k, 5], [0, 1.0, 8, 9, -20, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('freezes'), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 0.5, 7.6]), whipIn: 1, sun: [8, 6, 8]});
// 19a. "Workers cut it, pack it in straw" cut slabs and bundle them.
S(wsb('Workers'), wsb('and'), W2, 'dawn', (t, k) => {
  freeze(1); const sw = Math.sin(t * 14);
  place(wk[0], W2, [-1.0, 0, 9.3]); L.act(wk[0], {face: 'happy', lean: 14, reach: V(W2, [-0.6 + 0.2 * sw, 0.55, 10.3])});
  place(wk[1], W2, [1.6, 0, 9.3]); L.act(wk[1], {face: 'tired', lean: 10, reach: V(W2, [1.2, 0.5, 10.3])});
  SAW.position.set(...V(W2, [-0.6 + 0.2 * sw, 0.55, 10.2])); BLK.forEach((b, i) => { if (i < 4) { const pk = t > word('pack') + 0.1 + i * 0.1; b.position.set(...V(W2, pk ? [1.0 + i * 0.5, 0.65, 13.4] : [-0.6 - i * 0.6, 0.45, 10.6])); b.rotation.y = 0.3 * i; } });
  STRAWB.forEach(s => { s.position.z = W2[2] + 13.4; });
  view(W2, [0.4, 0.8, 10.5, 6.4, -20 + 40 * k, 6], [0.4, 0.9, 10.5, 5.4, 14, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('straw'), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 0.8, 11.5]), whipIn: -1, fade: 0.1, sun: [6, 7, 9]});
// 19b. "...and carry it down." A line of workers carries the blocks down into the cone's doorway.
S(wsb('and'), (wn('The', 39.2) - 0.12), D, 'day', (t, k) => {
  [0, 1, 2].forEach(i => { const x = -4.0 + 2.6 * k + i * 1.5, z = 6.2 - 2.4 * k; place(wk[i], D, [x, 0, z]); L.act(wk[i], {face: 'tired', lean: 8, reach: V(D, [x + 0.3, 0.9, z + 0.1]), reachL: V(D, [x + 0.3, 0.7, z + 0.1])}); BLK[i].position.set(...V(D, [x + 0.35, 0.95, z + 0.2])); BLK[i].rotation.set(0, 0.3, 0); });
  YK.userData.closed.visible = false; dustAt(t, V(D, [0, 0, 5]), 6, 1.2, 2.4);
  view(D, [0, 1.8, 4.2, 12, -26 + 36 * k, 5], [0, 1.8, 3.6, 10, 10, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(D, [0, 1.0, 5]), whipIn: 1, fade: 0.1});
// 20a. "The mortar is mud, lime," in the yard: stirring the pit while the piles fall in.
S((wn('The', 39.2) - 0.12), wsb('egg'), MX, 'day', (t, k) => {
  PILES.position.set(...V(MX, [0, 0, 3.4])); PADDLE.position.set(...V(MX, [0.4 * Math.sin(t * 5), 1.4, 0.2])); PADDLE.rotation.set(0.4, 0, 0.25 * Math.sin(t * 5));
  place(wk[3], MX, [2.4, 0, 0.8]); L.act(wk[3], {face: 'tired', lean: 10, reach: V(MX, [0.5, 1.4, 0.3])});
  dropBall(TUFTS[0], t, word('mud'), V(MX, [-3.2, 1.4, 3.4]), V(MX, [-0.3, 0.7, 0.3])); dropBall(TUFTS[1], t, word('lime'), V(MX, [-1.6, 1.4, 3.4]), V(MX, [0.3, 0.7, 0.2]));
  view(MX, [0, 0.9, 1.4, 9.2, 14 - 34 * k, 10], [0, 0.9, 1.4, 8, -16, 12], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(MX, [0, 0.6, 1.4]), whipIn: -1, sun: [4, 9, 8]});
// 20b. "egg whites, goat hair" the hen and the goat at the edge of the yard.
S(wsb('egg'), wsb('ash') - 0.05, MX, 'day', (t, k) => {
  HEN.position.set(...V(MX, [-1.7, 0, 2.2])); HEN.rotation.y = 0.5; HEN.userData.hat.rotation.z = 0.15 * Math.sin(t * 9);
  EGGS.position.set(...V(MX, [-3.6, 0, 2.6])); dropBall(EGG, t, word('whites') - 0.1, V(MX, [-2.2, 1.2, 2.4]), V(MX, [0.2, 0.7, 0.2]), 0.5);
  GOAT.position.set(...V(MX, [1.8, 0, 2.2])); GOAT.rotation.y = -PI / 2 + 0.5; place(wk[3], MX, [0.2, 0, 3.4]); L.act(wk[3], {face: 'happy', reach: V(MX, [1.2, 1.0, 2.6])});
  TUFTS.slice(2).forEach((tf, i) => dropBall(tf, t, word('hair') + i * 0.06, V(MX, [1.8 - 0.1 * i, 1.1, 2.2]), V(MX, [0.4, 0.7, 0.3 + 0.1 * i]), 0.45));
  view(MX, [0, 1.0, 1.8, 9, -8 + 22 * k, 7], [0, 1.0, 1.8, 8.4, 12, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('goat'), 0.1, 0.2]]}, focusOn: () => V(MX, [0, 0.8, 1.6]), whipIn: 1, fade: 0.1, sun: [4, 9, 8]});
// 20c. "and ash." Ash pile puffs into the pit.
S(wsb('ash') - 0.05, wsb('Yes'), MX, 'day', (t, k) => {
  PILES.position.set(...V(MX, [0, 0, 3.4])); PADDLE.position.set(...V(MX, [0.3 * Math.sin(t * 6), 1.4, 0.2])); PADDLE.rotation.set(0.4, 0, 0.3 * Math.sin(t * 6));
  dropBall(TUFTS[5], t, word('ash'), V(MX, [1.6, 1.4, 3.4]), V(MX, [0.0, 0.7, 0.3])); dustAt(t, V(MX, [0.2, 0.6, 0.4]), t > word('ash') ? 8 : 0, 1.1, 0.9);
  view(MX, [0.4, 1.0, 1.0, 6.6, 18 - 36 * k, 14], [0.4, 1.0, 1.0, 5.8, -12, 16], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(MX, [0, 0.7, 0.8]), whipIn: -1, fade: 0.1, sun: [4, 9, 8]});
// 21. "Yes, egg whites." The hen in her hard hat, winking.
S(wsb('Yes'), wsb('Hot'), MX, 'day', (t, k) => {
  HEN.position.set(...V(MX, [0, 0, 3.0])); HEN.rotation.y = 0.15 * Math.sin(t * 3); HEN.userData.hat.rotation.z = 0.12 * Math.sin(t * 7);
  sparks(t, V(MX, [0.3, 1.5, 3.4]), word('egg', 2) + 0.2, 6, 0.8);
  view(MX, [0, 0.95, 3.0, 4.6 - 0.8 * k, 12, 6], [0, 1.0, 3.0, 3.8, -4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('whites', 2), 0.1, 0.2]]}, focusOn: () => V(MX, [0, 1.0, 3.0]), whipIn: 1, fade: 0.1, sun: [4, 9, 8]});
// 22a. "Hot air rises out the top." Red wisps climb the inside of the cone and leave through the vent.
S(wsb('Hot'), wn('Cold', 45.7) - 0.12, I, 'day', (t, k) => {
  wisps(t, V(I, [0, 1.2, -1.2]), 12, 8.0, '#ff6a3a', 1.1, 1.2);
  view(I, [0, 4.6, -1.2, 24 - 2 * k, 0, 8], [0, 5.6, -1.2, 23, 0, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('top'), 0.1, 0.2]]}, focusOn: () => V(I, [0, 5.2, -1.2]), whipIn: -1});
// 22b. "Cold air stays below." Blue wisps pool around the ice, the cube chills.
S(wn('Cold', 45.7) - 0.12, wsb('Winter', 2), I, 'cool', (t, k) => {
  cubeAt(V(I, [0.4, -0.2, -2.0]), 'cool', 1); wisps(t, V(I, [0, -0.5, -2.2]), 12, 1.6, '#8fd8ff', 1.2, 3.4);
  view(I, [0, -0.8, -2, 14 - 4 * k, 6, 6], [0, -0.8, -2, 10, -6, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('below'), 0.1, 0.2]]}, focusOn: () => V(I, [0.4, -0.5, -2]), whipIn: 1, fade: 0.1});
// 23a. "Winter ice." An ice block on straw, snowing.
S(wsb('Winter', 2), wsb('Summer'), W2, 'cool', (t, k) => {
  BLK[0].scale.setScalar(2.2); BLK[0].position.set(...V(W2, [0, 0.6, 9.8])); BLK[0].rotation.y = 0.5 + t * 0.4; STRAWB[0].position.set(...V(W2, [0, 0.25, 9.8])); snow(t, V(W2, [0, 0, 9.8]), 22, 4, 5);
  sparks(t, V(W2, [0.5, 1.5, 10.2]), word('ice', 4), 6, 0.7);
  view(W2, [0, 0.8, 9.8, 6.2, 10, 5], [0, 0.9, 9.8, 5.2, -12, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('ice', 4), 0.1, 0.2]]}, focusOn: () => V(W2, [0, 0.8, 9.8]), whipIn: -1, fade: 0.1});
// 23b. "Summer dessert." A bowl at the cone's door, the sun sweats.
S(wsb('Summer'), wsb('Persian'), D, 'hot', (t, k) => {
  DESSERT.position.set(...V(D, [0, 0.0, 3.3])); DESSERT.scale.setScalar(2.4); sunAt(V(D, [-1.6, 5.0, 4.0]), 'sweat', 2.2); cubeAt(V(D, [1.6, 0.1, 2.9]), 'cool', 1);
  place(servant, D, [-1.7, 0, 4.7]); L.act(servant, {face: 'happy', reach: V(D, [-0.9, 0.9, 3.6])});
  sparks(t, V(D, [0, 1.3, 3.5]), word('dessert', 2), 6, 0.8);
  view(D, [0, 1.5, 3.8, 9.0, 6, 5], [0, 1.6, 3.8, 7.6, -6, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('dessert', 2), 0.1, 0.2]]}, focusOn: () => V(D, [0, 0.8, 3.5]), whipIn: 1});
// 24. "Persian engineers. Masters of patience." The engineer, arms crossed, the workers waiting.
S(wsb('Persian'), wn('And', 51.1) - 0.12, D, 'dawn', (t, k) => {
  place(eng, D, [0, 0, 5.2]); L.act(eng, {face: 'smirk', tilt: 2 * Math.sin(t * 2)}); wk.forEach((w, i) => { place(w, D, [-3.6 + i * 2.4 + (i > 1 ? 1.2 : 0), 0, 6.4]); L.act(w, {face: i % 2 ? 'tired' : 'happy', tilt: 5 * Math.sin(t * 1.5 + i)}); });
  view(D, [0, 3.0, 2.0, 21 - 4 * k, 20 - 30 * k, 8], [0, 3.4, 2.0, 17, -6, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('patience'), 0.1, 0.2]]}, focusOn: () => V(D, [0, 1.0, 5.2]), whipIn: -1, fade: 0.1, sun: [-6, 5, 8]});
// 25. "And July? Well." The cube in sunglasses, the sun waves a white flag. (loop)
S(wn('And', 51.1) - 0.12, SEC, D, 'hot', (t, k) => {
  YK.userData.closed.visible = true; cubeAt(V(D, [0.1, 0.1, 2.75]), 'cool', 1);
  sunAt(V(D, [-1.5, 4.9, 3.6]), 'sweat', 2.0 + 0.1 * Math.sin(t * 8)); wisps(t, V(D, [0.1, 0.4, 2.9]), 5, 1.2, '#bfefff', 0.6, 0.3);
  view(D, [0, 2.4, 2.3, 9, -6, 5], [0, 2.6, 2.3, 11, 8, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Well'), 0.1, 0.2]]}, focusOn: () => V(D, [0.1, 0.8, 2.75]), whipIn: 1, fade: 0});
