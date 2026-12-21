
// ---------- shots ----------
let shots = [];
function view(o, a, b, k) { const g = mix(a.slice(0, 3), b.slice(0, 3), k), d = a[3] + (b[3] - a[3]) * k, az = (a[4] + (b[4] - a[4]) * k) * PI / 180, el = (a[5] + (b[5] - a[5]) * k) * PI / 180;
  camera.position.set(o[0] + g[0] + Math.sin(az) * Math.cos(el) * d, o[1] + g[1] + Math.sin(el) * d, o[2] + g[2] + Math.cos(az) * Math.cos(el) * d); camera.lookAt(o[0] + g[0], o[1] + g[1], o[2] + g[2]); }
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

// A-hook positions
const HEDY_A = [0.62, 0, 0.75], ADM_A = [0.9, 0, -2.55];
// 1. Hook (expectation): the admiral lifts a giant APPROVED stamp, Hedy beside the TOP SECRET crate. Drum roll.
S(0, 1.15, A, 'office', (t, k) => {
  crate(0); place(hedy, A, HEDY_A); L.act(hedy, {face: 'smirk', reach: V(A, [0.3, 0.95, 0.45])});
  place(admiral, A, ADM_A); L.act(admiral, {face: 'happy', reach: V(A, [0.9, 1.3 + 0.05 * Math.sin(t * 9), -1.58])});
  STAMP_A.position.set(...V(A, [0.9, 1.25 + 0.05 * Math.sin(t * 9), -1.58])); STAMP_A.scale.setScalar(1.6);
  view(A, [0.35, 0.25, -0.6, 6.2, 2, 20], [0.35, 0.25, -0.6, 5.7, 0, 20], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.6, 1.0, -0.8]), whipOut: 1, fade: 0});
// 2. Reality: the crate falls open, a grand piano. The stamp slams: NO.
const T_OPEN = 1.4, T_NO = 1.95;
S(1.15, 2.5, A, 'office', (t, k) => {
  crate(ease(at(t, T_OPEN, T_OPEN + 0.3)) + (t > T_OPEN + 0.3 ? 0 : 0)); PIANO_A.userData.lid.rotation.z = 0.6 + 0.1 * Math.sin(t * 6) * (t > T_OPEN + 0.3 ? 1 : 0);
  place(hedy, A, HEDY_A); L.act(hedy, {face: 'happy', wave: t > T_OPEN + 0.2 ? 70 : undefined});
  place(admiral, A, ADM_A); L.act(admiral, {face: t > T_OPEN + 0.2 ? 'shock' : 'happy', reach: V(A, [0.9, 0.9 + 0.4 * (t < T_NO ? 1 - Math.pow(at(t, T_NO - 0.3, T_NO), 2) : 0), -1.58])});
  STAMP_A.scale.setScalar(1.6); STAMP_A.position.set(...V(A, [0.9, 0.81 + 0.44 * (t < T_NO ? 1 - Math.pow(at(t, T_NO - 0.3, T_NO), 2) : 0), -1.58])); if (t > T_NO) showPrints(1);
  view(A, [0.3, 0.3, -0.6, 5.9, 0, 18], [0.3, 0.3, -0.6, 5.4, -2, 18], smooth(k));
}, {zoom: {start: 1.0, punches: [[T_OPEN + 0.2, 0.14, 0.2], [T_NO, 0.16, 0.2]]}, focusOn: () => V(A, [-0.8, 0.9, -0.6]), whipIn: 1, fade: 0});
// 3. "Nineteen forty-one. Hedy Lamarr is a Hollywood star by day." The film set: lights, camera, clapperboard.
S(2.5, 5.95, B, 'studio', (t, k) => {
  const clap = word('Hollywood'); place(hedy, B, [0, 0, -1.2]); L.act(hedy, {face: t > 4.0 ? 'happy' : 'smirk', wave: t > word('star') ? 120 + 20 * Math.sin(t * 5) : undefined, tilt: 6 * Math.sin(t * 1.5)});
  place(director, B, [-0.95, 0, 0.55]); L.act(director, {face: 'happy', wave: 60 + 30 * Math.sin(t * 7)});
  place(cameraman, B, [1.55, 0, 1.45]); L.act(cameraman, {face: 'tired', reach: V(B, [1.3, 1.35, 1.0])});
  if (t < clap + 0.6) { CLAP.position.set(...V(B, [0.5, 0.95, -0.5])); CLAP_TOP.rotation.z = t < clap ? 0.5 : 0; }
  STARS_B.forEach((s, i) => { const q = (t * 0.8 + i / 6) % 1; s.position.set(...V(B, [Math.sin(i * 2.1) * 0.8, 0.8 + i * 0.22, -1.0])); s.scale.setScalar(Math.sin(q * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
  view(B, [0, 1.05, -0.8, 6.0, -10, 4], [0, 1.05, -0.9, 5.2, -4, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Hollywood'), 0.12, 0.25], [word('star'), 0.1, 0.25]]}, focusOn: () => V(B, [0, 1.0, -1.2]), whipIn: 1});
// 4. "By night, she designs a weapon." The study at 3 a.m.: still in the gown, at the drafting table.
S(5.95, 8.05, C, 'night', (t, k) => {
  CLOCK_C.rotation.z = 0; place(hedy, C, [0.0, 0, -1.25]); L.act(hedy, {face: t > 7.0 ? 'smirk' : 'tired', reach: V(C, [0.5, 1.0 + 0.04 * Math.sin(t * 9), -1.75])});
  view(C, [0.2, 1.05, -1.6, 4.6, 22, 6], [0.2, 1.05, -1.6, 4.1, 16, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('weapon', 2), 0.12, 0.25]]}, focusOn: () => V(C, [0.2, 1.0, -1.6]), whipIn: 1});
// 5. "A radio-guided torpedo has one flaw. One radio channel." Ship talks to torpedo on one channel.
const TP = (t, t0, x0, speed = 0.9) => V(D, [x0 + (t - t0) * speed, -0.05, 0.6]);
S(8.05, 11.85, D, 'sea', (t, k) => {
  const p = TP(t, 8.05, -2.4); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20;
  rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), '#7fe0ff', 5, 1.0);
  GULLS.forEach((g, i) => g.position.set(...V(D, [-2 + i * 1.3 + Math.sin(t + i) * 0.4, 3.2 + 0.2 * Math.sin(t * 2 + i), -3])));
  view(p, [0.2, -0.35, -0.6, 4.4, 18, 16], [0.4, -0.35, -0.5, 3.9, 10, 16], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('flaw'), 0.12, 0.25], [word('channel'), 0.12, 0.25]]}, focusOn: () => TORP_D.position.toArray(), whipIn: 1});
// 6. "The enemy finds it, jams it, and your torpedo goes for a swim." Jammer zaps, torpedo flips over in shades.
S(11.85, 15.45, D, 'sea', (t, k) => {
  const tj = word('jams'), ts = word('swim');
  DISH_H.rotation.y = t < word('finds') + 0.3 ? 0.8 * Math.sin(t * 3) : -0.6;
  const x = t < tj ? 0.9 + (t - 11.85) * 0.9 : 0.9 + (tj - 11.85) * 0.9 + 0.3 * Math.sin((t - tj) * 1.5);
  const p = V(D, [x, -0.05 + (t > tj + 0.4 ? 0.12 * smooth(at(t, tj + 0.4, tj + 1.0)) : 0), 0.6]);
  TORP_D.position.set(...p); TORP_D.rotation.set(t > tj + 0.3 ? PI * smooth(at(t, tj + 0.3, tj + 1.0)) : 0, t > tj ? 0.6 * Math.sin((t - tj) * 1.2) : 0, 0);
  TORP_D.userData.prop.rotation.x = t < tj ? t * 20 : t * 2; TORP_D.userData.shades.visible = t > ts - 0.6;
  if (t < tj) rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), '#7fe0ff', 5, 1.0); else RINGS.forEach(r => { r.position.y = HIDE; });
  if (t > tj - 0.15 && t < tj + 1.6) ZAPS.forEach((z, i) => { const from = V(ENEMY.position.toArray(), [-0.4, 2.85, 0]); const q = 0.35 + i * 0.18; z.position.set(...mix(from, V(p, [0, 0.4, 0]), q)); z.quaternion.copy(camera.quaternion); z.rotation.z = Math.atan2(p[1] + 0.4 - from[1], p[0] - from[0]) + Math.sin(t * 40 + i) * 0.1; z.scale.set(1, 1 + 0.4 * Math.sin(t * 50 + i), 1); });
  if (t > tj && t < tj + 1.2) QS.slice(0, 2).forEach((q, i) => { q.position.set(...V(p, [-0.3 + i * 0.6, 0.9 + 0.1 * Math.sin(t * 6 + i), 0])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(Math.min(1, (t - tj) * 5)); });
  splash(t, tj + 0.45, V(p, [0, 0.1, 0]));
  if (t < tj + 0.3) view(D, [1.8, 1.0, -1.2, 8.0, 15, 14], [1.6, 0.8, -0.6, 6.4, 20, 13], smooth(at(t, 11.85, tj + 0.3))); else view(p, [0, 0.2, 0, 3.6, 25, 22], [0, 0.2, 0, 3.0, 35, 22], smooth(at(t, tj + 0.3, 15.45)));
}, {zoom: {start: 1.0, punches: [[word('jams'), 0.16, 0.2], [word('swim'), 0.14, 0.25]]}, focusOn: () => TORP_D.position.toArray(), whipIn: 1});
// 7. "Her idea: don't stay. Jump." A light bulb, and the toy frog jumps across the table.
S(15.45, 17.5, C, 'night', (t, k) => {
  const ti = word('idea'), tj = word('Jump');
  place(hedy, C, [-0.65, 0, -1.0]); L.act(hedy, {face: t > ti ? 'happy' : 'smirk', wave: t > ti ? 150 : undefined});
  if (t > ti - 0.1) { BULB.position.set(...V(C, [-0.65, 2.0 + 0.03 * Math.sin(t * 8), -0.95])); BULB.scale.setScalar(Math.min(1, (t - ti + 0.1) * 6)); BULB.quaternion.copy(camera.quaternion); }
  const fj = at(t, tj - 0.05, tj + 0.45); FROG.position.set(...V(C, [-0.15 + 0.35 * smooth(fj), 0.78 + 0.35 * Math.sin(fj * PI), -1.6])); FROG.rotation.z = -0.5 * Math.sin(fj * PI);
  view(C, [-0.45, 1.1, -1.3, 3.8, 6, 6], [-0.45, 1.1, -1.3, 3.4, 2, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('idea'), 0.12, 0.2], [word('Jump'), 0.16, 0.2]]}, focusOn: () => V(C, [-0.5, 1.2, -1.3]), whipIn: 1});
// 8. "But how do two machines jump at random, in perfect sync, without talking?" Blueprint: two strips, markers hop, out of sync.
S(17.5, 21.45, E, 'plan', (t, k) => {
  const ts = word('sync'), tw = word('without'); const step = Math.floor(t * 3);
  hop(STRIP_S, SEQ[step % SEQ.length]); hop(STRIP_T, t < ts ? SEQ[(step + 5) % SEQ.length] : SEQ[step % SEQ.length]);
  if (t < ts) { XS.position.set(...V(E, [0.9, 3.5, 0.4])); XS.scale.setScalar(0.8 + 0.05 * Math.sin(t * 8)); XS.quaternion.copy(camera.quaternion); }
  if (t > tw) QS.forEach((q, i) => { q.position.set(...V(E, [i % 2 ? 1.0 : -1.0, (i < 2 ? 3.45 : 2.55) + 0.1 * Math.sin(t * 5 + i), 0.3])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(Math.min(1, (t - tw - i * 0.08) * 5)); });
  BOX_TORP.userData.prop.rotation.x = t * 15;
  view(E, [0, 2.75, 0, 5.4, 0, 2], [0, 2.75, 0, 5.0, 0, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('random'), 0.1, 0.2], [word('talking'), 0.14, 0.25]]}, focusOn: () => V(E, [0, 2.75, 0]), whipIn: 1});
// 9. "She files a patent in nineteen forty-two." Hedy proudly holds the patent; the gold seal lands.
S(21.45, 23.9, C, 'night', (t, k) => {
  const tp = word('patent'); place(hedy, C, [-0.25, 0, -0.9]); L.act(hedy, {face: 'happy', reach: V(C, [0.3, 1.1, -0.6])});
  PATENT_C.position.set(...V(C, [0.45, 1.05, -0.55])); PATENT_C.rotation.set(0, -0.15, 0.05);
  if (t > tp) { SEAL.position.set(...V(C, [0.57, 0.9, -0.5])); SEAL.rotation.set(0, -0.15, 0.2); SEAL.scale.setScalar(1 + 1.5 * (1 - smooth(at(t, tp, tp + 0.15)))); }
  view(C, [0.25, 1.15, -0.7, 3.4, 12, 4], [0.25, 1.15, -0.7, 3.0, 8, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('patent'), 0.14, 0.2]]}, focusOn: () => V(C, [0.3, 1.2, -0.6]), whipIn: 1});
// 10. "The Navy reads it. A piano? Inside a torpedo? Too bulky. No." The admiral, the plan, the model torpedo; NO.
S(23.9, 28.45, A, 'office', (t, k) => {
  const tp = word('piano', 2), tt = word('Inside'), tb = word('bulky'), tn = word('No');
  place(admiral, A, ADM_A); L.act(admiral, {face: t < tp ? 'tired' : t < tn ? 'shock' : 'angry', reach: t < tt ? V(A, [1.3, 1.0, -1.5]) : V(A, [0.9, 0.9, -1.58])});
  PLAN_A.position.set(...V(A, [1.42, 1.08, -1.5])); PLAN_A.rotation.set(0, -0.2, 0.08); PLAN_A.visible = t < tt;
  if (t > tt) { TORP_A.position.set(...V(A, [0.48, 0.92, -1.5])); TORP_A.rotation.set(0, 0.25, t > tb ? -0.25 * smooth(at(t, tb, tb + 0.3)) : 0); TINYP.position.set(0.05, -0.12 + 0.12 * smooth(at(t, tt + 0.4, tt + 0.7)), 0); TINYP.scale.setScalar(0.5 * (1 + 0.6 * smooth(at(t, tb, tb + 0.3)))); }
  stampAnim(t, tn); if (t > tn) showPrints(1);
  view(A, [0.85, 1.1, -1.7, 3.2, -8, 6], [0.85, 1.05, -1.7, 2.8, -4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('piano', 2), 0.14, 0.2], [word('torpedo', 3), 0.12, 0.2], [word('No'), 0.18, 0.2]]}, focusOn: () => V(A, [0.9, 1.1, -1.7]), whipIn: 1});
// 11. "Navy. Masters of no." Stamps everywhere: the patent, the mug, the sailor's sandwich.
S(28.45, 29.98, A, 'office', (t, k) => {
  const hits = [28.55, 28.85, 29.15, 29.45, 29.7]; let n = 0; hits.forEach(h => { if (t > h) n++; });
  const cur = hits.findIndex(h => t < h), h = cur < 0 ? 99 : hits[cur], spot = PRINT_SPOTS[Math.min(n, 5)];
  place(admiral, A, ADM_A); L.act(admiral, {face: 'angry', reach: V(A, [spot[0], 0.95, spot[1]])});
  const lift = cur < 0 ? 0 : 1 - Math.pow(at(t, h - 0.15, h), 2); STAMP_A.position.set(...V(A, [spot[0], 0.81 + 0.3 * lift, spot[1]])); STAMP_A.rotation.y = spot[2];
  showPrints(n + 1);
  view(A, [0.9, 1.0, -1.6, 3.4, -14, 28], [0.9, 1.0, -1.6, 3.1, -18, 28], smooth(k));
}, {zoom: {start: 1.0, punches: hits_(28.55, 29.7)}, focusOn: () => V(A, [0.9, 0.9, -1.8]), whipIn: 1});
function hits_(a, b) { return [[a, 0.06, 0.12], [b, 0.1, 0.2]]; }
// 12. "Here's the trick: they don't talk. They share a song." Two music boxes, the same song.
S(29.98, 33.24, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T); const ts = word('song');
  MBOX.forEach((b, i) => { b.position.set(...V(E, [0, (i ? 1.85 : 2.75) + 0.04 * Math.sin(t * 3 + i), 0])); b.rotation.y = i ? -0.2 : 0.2; b.userData.roll.offset.y = -t * 0.25; });
  if (t > word('share')) notes(t, V(E, [0, 1.9, 0.4]), 2.0, 1.4, 8);
  if (t < word('talk') + 0.6 && t > word('talk') - 0.1) { XS.position.set(...V(E, [0, 2.45, 0.4])); XS.quaternion.copy(camera.quaternion); XS.scale.setScalar(0.7); }
  view(E, [0, 1.95, 0, 4.2, 0, 4], [0, 1.95, 0, 3.8, 0, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2], [word('song'), 0.14, 0.25]]}, focusOn: () => V(E, [0, 2.3, 0]), whipIn: 1});
// 13. "Her partner, composer George Antheil, punches the same pattern into two paper rolls, like a player piano."
S(33.24, 38.83, C, 'night', (t, k) => {
  const tpn = word('punches'), tr = word('rolls');
  place(george, C, [-2.0, 0, -1.6]); L.act(george, {face: 'happy', reach: V(C, [-2.25, 1.0 + 0.05 * Math.abs(Math.sin(t * 9)), -2.1]), tilt: 5 * Math.sin(t * 3)});
  place(hedy, C, [-0.9, 0, -1.2]); L.act(hedy, {face: t > tr ? 'happy' : 'smirk', reach: t > tr - 0.3 ? V(C, [-1.15, 1.15, -1.05]) : undefined});
  PLAYER.userData.roll.offset.y = -t * 0.15;
  if (t > tr - 0.3) { HAND_ROLL.position.set(...V(C, [-1.15, 1.15, -1.0])); HAND_ROLL.rotation.y = 0.2; }
  if (t > 37.6) notes(t, V(C, [-2.4, 1.4, -2.3]), 0.9, 1.0, 6);
  view(C, [-1.45, 1.05, -1.6, 4.4, 10, 6], [-1.45, 1.05, -1.7, 3.8, 4, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('punches'), 0.12, 0.2], [word('rolls'), 0.12, 0.2]]}, focusOn: () => V(C, [-1.7, 1.1, -1.8]), whipIn: 1});
// 14. "One roll on the ship. One in the torpedo." The ship's roll box and a little window in the torpedo.
S(38.83, 40.94, D, 'sea', (t, k) => {
  const tt = word('torpedo', 4) - 0.3; const p = V(D, [-1.4 + (t - 38.83) * 0.5, 0.15, 0.6]); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20; TORP_D.userData.mini.visible = true; TORP_D.userData.mini.material.map.offset.y = -t * 0.3;
  ROLLBOX_S.userData.roll.offset.y = -t * 0.3;
  const sp = V(SHIP_D.position.toArray(), [-1.6, 1.0, 0.35]);
  if (t < tt) view(sp, [0, 0, 0, 2.4, 20, 10], [0, 0, 0, 2.1, 16, 10], smooth(at(t, 38.83, tt))); else view(p, [0.15, 0.05, 0, 1.6, 10, 8], [0.15, 0.05, 0, 1.4, 6, 8], smooth(at(t, tt, 40.94)));
}, {zoom: {start: 1.0, punches: [[word('ship'), 0.12, 0.2], [word('torpedo', 4), 0.12, 0.2]]}, focusOn: t => t < word('torpedo', 4) - 0.3 ? V(SHIP_D.position.toArray(), [-1.6, 1.0, 0.35]) : TORP_D.position.toArray(), whipIn: 1});
// 15. "Both play the same notes at the same moment. Eighty-eight keys, eighty-eight frequencies."
S(40.94, 45.48, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T);
  KB.position.set(...V(E, [0, 1.95, 0.4])); KB.rotation.x = 0.5; KB_STRIP.position.set(...V(E, [0, 2.75, 0])); KB_STRIP2.position.set(...V(E, [0, 3.15, 0]));
  const step = Math.floor(t * 3.2), idx = SEQ[step % SEQ.length] * 1.8 | 0; hop(KB_STRIP, idx); hop(KB_STRIP2, idx);
  const ki = Math.round((idx + 0.5) / 22 * 52 - 0.5); KEYLIT.position.set(...KB.localToWorld(new THREE.Vector3(-2.2 + (ki + 0.5) * 4.4 / 52, 0.12, 0.02)).toArray());
  view(E, [0, 2.3, 0.2, 5.8, 0, 6], [0, 2.3, 0.2, 5.3, 0, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('same', 3), 0.1, 0.2], [word('keys'), 0.12, 0.2], [word('frequencies'), 0.14, 0.2]]}, focusOn: () => V(E, [0, 2.6, 0.2]), whipIn: 1});
// 16. "The enemy hears chaos. The torpedo hears music." The jammer spins in panic; the torpedo glides with notes to the target. Ding.
S(45.48, 48.41, D, 'sea', (t, k) => {
  const tm = word('music'), hit = 47.9;
  place(jammer, D, [ENEMY.position.x - D[0] + 1.5, 0.65, ENEMY.position.z - D[2] + 0.3]); L.act(jammer, {face: 'shock', wave: 80 + 40 * Math.sin(t * 12), tilt: 10 * Math.sin(t * 9)});
  DISH_H.rotation.y = t * 9; DISH_H.rotation.x = 0.4 * Math.sin(t * 7);
  QS.forEach((q, i) => { q.position.set(...V(ENEMY.position.toArray(), [-0.3 + i * 0.6, 2.9 + 0.15 * Math.sin(t * 5 + i), 0.4])); q.quaternion.copy(camera.quaternion); q.scale.setScalar(t < tm - 0.9 ? 1 : 0.001); });
  const p = V(D, [5.6 + (Math.min(t, hit) - 45.48) * 0.62, -0.05, -1.0 + 0.0]); TORP_D.position.set(...p); TORP_D.userData.prop.rotation.x = t * 20;
  if (t > tm - 0.9) { rings(t, V(SHIP_D.position.toArray(), [0.6, 2.4, 0]), V(p, [0.1, 0.4, 0]), ['#ffe14a', '#ff8a4a', '#7fe0ff', '#a0ff7a', '#ff7ad8'], 5, 1.6); notes(t, V(p, [0, 0.2, 0]), 0.9, 1.0, 6); }
  splash(t, hit, V(TARGET.position.toArray(), [-0.8, 0.2, 0])); TARGET.rotation.z = bounce(t, hit, 0.12);
  if (t < tm - 0.6) view(ENEMY.position.toArray(), [1.0, 1.7, 0.45, 4.6, 25, 8], [1.0, 1.7, 0.45, 4.2, 20, 8], smooth(at(t, 45.48, tm - 0.6)));
  else view(p, [0.4, -0.1, 0, 3.6, -40, 12], [0.4, -0.1, 0, 3.4, -30, 12], smooth(at(t, tm - 0.6, 48.41)));
}, {zoom: {start: 1.0, punches: [[word('chaos'), 0.14, 0.2], [word('music'), 0.12, 0.25]]}, focusOn: t => t < word('music') - 0.6 ? V(ENEMY.position.toArray(), [0.7, 1.7, 0.45]) : TORP_D.position.toArray(), whipIn: 1});
// 17. "Years later, the Navy quietly uses the same idea." 1962: the admiral sneaks the patent out of REJECTED. Shh.
S(48.41, 51.54, A, 'office', (t, k) => {
  const tq = word('quietly');
  place(admiral, A, [0.25, 0, -1.25]); L.act(admiral, {face: t > tq ? 'smirk' : 'tired', reach: t > 49.0 ? V(A, [0.1, 1.15 + 0.2 * smooth(at(t, 49.0, 49.8)), -1.4]) : V(A, [0.0, 0.95, -1.9]), tilt: -8});
  PATENT_A.position.set(...V(A, [0.1, 1.2 + 0.2 * smooth(at(t, 49.0, 49.8)), -1.35])); PATENT_A.rotation.set(0, 0.2, 0);
  if (t > tq) { SHH.position.set(...V(A, [0.75, 2.1, -1.2])); SHH.quaternion.copy(camera.quaternion); SHH.scale.setScalar(Math.min(1, (t - tq) * 6)); }
  place(sailor, A, [1.1, 0, -0.85]); L.act(sailor, {face: "smirk", reach: V(A, [0.9, 1.05, -0.7])});
  view(A, [0.6, 1.15, -1.2, 4.2, 18, 6], [0.6, 1.15, -1.2, 3.7, 12, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('quietly'), 0.12, 0.25]]}, focusOn: () => V(A, [0.4, 1.2, -1.3]), whipIn: 1});
// 18. "Her award? Nineteen ninety-seven." The stage, the trophy, her portrait, confetti.
S(51.54, 53.45, F, 'stage', (t, k) => {
  confetti(t, word('Nineteen', 3) - 0.1, V(F, [0, 0.6, -1.2])); TROPHY.rotation.y = t * 1.2;
  view(F, [-0.1, 1.65, -1.4, 5.0, 6, 4], [-0.1, 1.65, -1.4, 4.5, 2, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('award'), 0.12, 0.2], [word('Nineteen', 3), 0.12, 0.2]]}, focusOn: () => V(F, [-0.1, 1.6, -1.5]), whipIn: 1});
// 19. "Today Bluetooth hops sixteen hundred times a second." A phone, earbuds, a 79-channel strip with a blur of hops.
S(53.45, 56.27, E, 'plan', (t, k) => {
  hideAt(BOX_SHIP, BOX_TORP, STRIP_S, STRIP_T);
  PHONE.position.set(...V(E, [-0.55, 1.8, 0])); PHONE.scale.setScalar(0.85); PHONE.rotation.y = 0.25; BUDS.position.set(...V(E, [0.8, 2.2, 0])); BUDS.scale.setScalar(0.8); BUDS.rotation.y = -0.3 + 0.1 * Math.sin(t * 3);
  BT_STRIP.position.set(...V(E, [0, 3.75, 0])); const fast = t > word('hops') ? 40 : 4; hop(BT_STRIP, Math.floor((Math.sin(Math.floor(t * fast) * 12.9898) * 43758.5453 % 1 + 1) % 1 * 40));
  rings(t, V(E, [-0.6, 2.7, 0.2]), V(E, [0.75, 2.6, 0.2]), ['#7fe0ff', '#ffe14a', '#ff8a4a'], 5, t > word('hops') ? 3.0 : 1.0);
  view(E, [0, 2.55, 0, 5.0, 0, 3], [0, 2.55, 0, 4.6, 0, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('hops'), 0.14, 0.2], [word('second'), 0.1, 0.2]]}, focusOn: () => V(E, [0, 2.6, 0]), whipIn: 1});
// 20. Loop: "Never underestimate the real secret weapon:" Hedy closes the crate on the piano, the admiral lifts APPROVED again.
S(56.27, SEC, A, 'office', (t, k) => {
  crate(1 - ease(at(t, 57.4, 58.2)));
  place(hedy, A, HEDY_A); L.act(hedy, {face: 'smirk', reach: V(A, [-1.2, 0.95, 0.35])});
  place(admiral, A, ADM_A); L.act(admiral, {face: t > 58.0 ? 'happy' : 'tired', reach: V(A, [0.9, 0.9 + 0.35 * smooth(at(t, 57.9, 58.5)), -1.58])});
  STAMP_A.scale.setScalar(1.6); STAMP_A.position.set(...V(A, [0.9, 0.81 + 0.44 * smooth(at(t, 57.9, 58.5)), -1.58]));
  view(A, [0.0, 0.7, -0.2, 3.2, 0, 14], [0.35, 0.25, -0.6, 6.2, 2, 20], ease(k));
}, {zoom: {start: 1.0, punches: [[word('secret', 2), 0.1, 0.25]]}, focusOn: () => V(A, [-0.8, 1.0, -0.6]), whipIn: 1, fade: 0});
