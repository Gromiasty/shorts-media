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
const wn = (w, near) => { let best = null; WORDS.forEach(x => { if (strip(x.w).toLowerCase() === w.toLowerCase() && (best === null || Math.abs(x.s - near) < Math.abs(best - near))) best = x.s; }); if (best === null) throw new Error('no word ' + w); return best; };
const wsb = (w, n = 1) => word(w, n) - 0.12;   // a cut a hair before the word

// ---------- effects ----------
const dustAt = (t, p, n = 8, size = 0.9, spread = 1.4) => DUST.forEach((d, i) => { if (i >= n) { d.position.y = HIDE; return; } const q = (t * 0.9 + i / n) % 1;
  d.position.set(p[0] + Math.sin(i * 5.1) * spread, p[1] + 0.2 + q * 0.9, p[2] + Math.cos(i * 3.7) * 0.8 + q * 0.5); d.scale.setScalar(size * (0.5 + q)); d.material.opacity = 0.65 * (1 - q); d.quaternion.copy(camera.quaternion); });
const mud = (m, t = 0) => { MUD.position.set(MUDC[0], 0.045, MUDC[2]); MUD.scale.set(3.6 * m + 0.001, 1, 3.0 * m + 0.001);
  BUB.forEach((b, i) => { if (m < 0.2) { b.position.y = HIDE; return; } const q = (t * 0.7 + i / 9) % 1; b.position.set(MUDC[0] + Math.sin(i * 2.3) * 2.6 * m, 0.1, MUDC[2] + Math.cos(i * 1.9) * 2.0 * m); b.scale.setScalar(Math.sin(q * PI) * 1.3 + 0.01); }); };
const splat = (t, t0, o, spread = 1.6) => SPLAT.forEach((s, i) => { const dt = t - t0; if (dt < 0 || dt > 1.1) { s.position.y = HIDE; return; } const a = i * 2.4, v = 2.2 + (i % 4) * 0.5;
  s.position.set(o[0] + Math.cos(a) * dt * spread, o[1] + v * dt - 4.9 * dt * dt, o[2] + Math.sin(a) * dt * spread * 0.6 + 0.4 * dt); if (s.position.y < 0.05) s.position.y = HIDE; });
const drops = (t, o, n = 14, h = 2.0, spread = 0.5) => DROPS.forEach((d, i) => { if (i >= n) { d.position.y = HIDE; return; } const q = (t * 1.3 + i / n) % 1;
  d.position.set(o[0] + Math.sin(i * 4.1) * spread, o[1] + h * (1 - q), o[2] + Math.cos(i * 2.9) * spread * 0.5); d.quaternion.copy(camera.quaternion); });
const sparks = (t, o, t0, n = 6, r = 0.5) => SPARK.forEach((s, i) => { const dt = t - t0; if (i >= n || dt < 0 || dt > 0.5) { s.position.y = HIDE; return; } const a = i * 1.05;
  s.position.set(o[0] + Math.cos(a) * r * dt * 2, o[1] + Math.sin(a) * r * dt * 2 + 0.1, o[2] + 0.05); s.scale.setScalar(Math.sin(dt / 0.5 * PI) * 1.2); s.quaternion.copy(camera.quaternion); });
const stream = (t, on) => { if (!on) { hideAt(HOLE_A, STREAM); return; } HOLE_A.position.set(3, 0.7, -6.52); STREAM.position.set(3, 0.5, -5.0); waterTex.offset.y = -t * 1.6; };
const setTower = (z, t, o = {}) => { towerAt(0, o.y || 0, z, {...o, spin: o.spin ?? z / 0.55, t}); };
const twFront = z => V([0, 0, z], [0, 0, -1.6]);       // the middle of the tower's front

// =====================================================================================
// 1. HOOK (expectation): the tower launches like a rocket.
S(0, wsb('mud') + 0.2, A, 'day', (t, k) => {
  const y = 1.6 + 3.2 * k; setTower(2, t, {y, rx: 0.03});
  FLAME.position.set(0, y - 1.4 + 0.2 * Math.sin(t * 40), 2.1); FLAME.scale.set(1.3 + 0.2 * Math.sin(t * 50), 1.8 + 0.3 * Math.sin(t * 37), 1); FLAME.quaternion.copy(camera.quaternion);
  dustAt(t, [0, 0.2, 2.6], 14, 2.2, 2.6);
  view([0, 0, 2], [0, y - 0.8, 0, 19, 12, 5], [0, y - 0.4, 0, 21, 6, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, 2], fade: 0});
// 2. HOOK (reality): the same tower, stuck in mud, wheels spinning, OUT OF ORDER.
S(wsb('mud') + 0.2, 3.2, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.6, t, {y: -1.7, rx: 0.1, rz: 0.04, spin: t * 30}); splat(t, 1.75, [-1.8, 0.2, -2.2]); splat(t, 2.05, [1.8, 0.2, -2.0]);
  const u = ease(at(t, 2.45, 2.7)); SIGN_OOO.position.set(0.2, 6.0 - 0.5 * (1 - u), 0.3); SIGN_OOO.scale.setScalar(1.5 * u + 0.01); SIGN_OOO.quaternion.copy(camera.quaternion); sparks(t, [0.3, 6.0, 0.4], 2.45, 6, 0.9);
  view([0, 3.5, -2.6], [0, 0.8, 0, 14.5, -14, 8], [0, 1.0, 0, 13, -6, 7], smooth(k));
}, {zoom: {start: 1.0, punches: [[2.45, 0.1, 0.2]]}, focusOn: () => [0, 4, -2.6], fade: 0});
// 3. "Three hundred five B.C." Demetrius brings the tower.
S(3.2, wsb('biggest'), A, 'day', (t, k) => {
  place(demetrius, A, [-0.25, 0, 3.2]); L.act(demetrius, {face: 'smirk', wave: t > word('Demetrius') ? 110 + 15 * Math.sin(t * 6) : undefined});
  setTower(-4.0 + 2.2 * k, t, {}); dustAt(t, [0, 0, -3.4 + 2.2 * k], 6, 1.2);
  view([0, 0, 3.2], [0.4, 0.8, 0, 3.6, -16, 4], [0.3, 0.8, 0, 3.0, -8, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-0.25, 0.5, 3.2]), whipIn: 1});
// 4. "...the biggest siege tower of its day, to Rhodes": wide, tower rolls toward the city.
S(wsb('biggest'), wsb('Forty'), A, 'day', (t, k) => {
  setTower(6 - 6 * k, t, {}); dustAt(t, [0, 0, 6.8 - 6 * k], 8, 1.4);
  place(demetrius, A, [-3.6, 0, 3.2]); L.act(demetrius, {face: 'smirk', reach: V(A, [-1.5, 1.0, 1.0])});
  view([0, 0, 0], [0, 4.0, -2, 27, -30, 10], [0, 4.6, -3, 22, -16, 9], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, -1], fade: 0.1});
// 5. "Forty meters tall." A measuring pole shoots up beside the tower.
S(wsb('Forty'), wsb('One'), A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); MEASURE.position.set(-2.4, 0, 0.6); MEASURE.scale.y = Math.max(0.02, ease(at(t, word('Forty'), word('tall') + 0.1)));
  place(rhod[0], A, [-1.6, 0, 1.6]); L.act(rhod[0], {face: 'shock', wave: 100});
  view([0, 0, 0], [0, 1.4, 0, 9.5, -16, 4], [0, 5.2, 0, 17, -8, 3], ease(k));
}, {zoom: {start: 1.0, punches: [[word('tall'), 0.1, 0.2]]}, focusOn: () => [0, 4, 0], whipIn: -1});
// 6. "One hundred fifty tons." Low on the wheels, the ground squashes down.
S(wsb('One'), wsb('Iron'), A, 'day', (t, k) => {
  setTower(0.5 - 0.8 * k, t, {}); dustAt(t, [0, 0, 1.0 - 0.8 * k], 10, 1.2, 1.8);
  view([0, 0, 0.2], [0.4, 1.7, 0, 7.4, -48, 4], [-0.2, 1.8, 0, 6.6, -30, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('tons'), 0.1, 0.2]]}, focusOn: () => [0.5, 1.0, 0], whipIn: 1});
// 7. "Iron plates." Close on the riveted iron, a glint.
S(wsb('Iron'), wsb('Catapults'), A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); sparks(t, [0.5, 3.3, 1.35], word('plates'), 6, 0.6);
  view([0, 0, 1.2], [0.3, 3.1, 0, 4.6, 14, 3], [0.7, 3.2, 0, 3.8, 24, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0.4, 3.1, 1.3], fade: 0.1});
// 8. "Catapults on seven floors." The arms swing floor by floor.
S(wsb('Catapults'), wsb('Three', 2), A, 'day', (t, k) => {
  setTower(7, t, {spin: 0}); const tw = TW.userData;
  tw.arms.forEach((a, i) => { const fl = Math.floor(i / 2), sz = a.userData.sz, t0 = word('Catapults') + 0.1 + fl * 0.18; a.rotation.x = -sz * (0.5 - 2.0 * Math.sin(Math.min(1, Math.max(0, (t - t0) / 0.3)) * PI) * 0.8); tw.flaps[i].rotation.x = -sz * (t > t0 - 0.05 ? -0.9 : 0.2); });
  view([0, 0, 7], [0, 4.6, -1.3, 11.5, -14, 5], [0, 4.4, -1.3, 9.5, 12, 5], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4.2, 5.7], whipIn: -1});
// 9. "Three thousand four hundred men to push it." The pushing crowd behind.
S(wsb('Three', 2), wn('The', 14.5) - 0.12, A, 'day', (t, k) => {
  setTower(0, t, {spin: t * 4}); dustAt(t, [0, 0, 3.4], 12, 1.0, 2.4);
  SOLD.forEach((s, i) => { place(s, A, [-1.9 + (i % 6) * 0.76, 0, 3.3 + Math.floor(i / 6) * 0.9]); L.act(s, {face: i % 3 ? 'tired' : 'angry', lean: 12, reach: V(A, [-1.9 + (i % 6) * 0.76, 0.5, 1.9])}); });
  view([0, 0, 3.4], [0, 1.6, 0, 6.2, 22, 12], [0, 1.9, 0, 5.4, 6, 14], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('thousand'), 0.1, 0.2]]}, focusOn: () => [0, 1.2, 3.8], fade: 0.1});
// 10. "The Greeks called it City Taker." The name plate.
S(wn('The', 14.5) - 0.12, wsb('Rhodes', 2) - 0.1, A, 'day', (t, k) => {
  setTower(0, t, {spin: 0}); place(demetrius, A, [1.5, 0, 3.4]); L.act(demetrius, {face: 'smirk', reach: V(A, [1.0, 1.0, 2.9])});
  view([0, 0, 1.3], [0, 2.4, 0, 6.6, -6, 2], [0, 2.5, 0, 5.4, 8, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Taker'), 0.1, 0.2]]}, focusOn: () => [0, 2.4, 1.3]});
// 11. "Rhodes has walls. Walls are not enough." Three Rhodians on the wall, the tower looming behind them.
S(wsb('Rhodes', 2) - 0.1, wsb('You'), A, 'day', (t, k) => {
  setTower(-1.0, t, {spin: 0}); rhod.forEach((r, i) => { place(r, A, [-0.9 + i * 0.9, 3.0, -7.25]); L.act(r, {face: t > wn('Walls', 17.2) ? 'shock' : 'tired', tilt: 4 * Math.sin(t * 2 + i)}); });
  view([0, 0, -7], [0, 3.9, 0, 5.2, 180, 3], [0, 4.2, 0, 4.4, 186, 3], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [0, 3.5, -7]), whipIn: 1});
// 12. "You can't burn iron." A torch flies at the plates and gives up.
S(wsb('You'), wsb('You', 2), A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); const tt = at(t, word('burn') - 0.3, word('burn') + 0.35), hit = wn('iron', 19.0);
  place(rhod[2], A, [0.0, 0, -5.0]); L.act(rhod[2], {face: t > hit ? 'tired' : 'angry', wave: t < word('burn') - 0.25 ? 100 : undefined});
  const pz = -4.8 + 1.4 * tt, py = 0.8 + 0.7 * Math.sin(tt * PI) - 0.1 * tt; TORCH.position.set(0, t > hit + 0.3 ? HIDE : py, pz); TORCH.rotation.x = tt * 6; TFL.scale.setScalar(t > hit ? Math.max(0.01, 1 - (t - hit) * 4) : 1);
  sparks(t, [0.1, 0.9, -3.35], hit, 6, 0.5);
  view([0, 0, -3.8], [0, 1.2, 0, 6.2, 80, 6], [0, 1.3, 0, 5.4, 98, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 1.0, -4.0], fade: 0.1});
// 13. "You can't climb forty meters." The ladder is a joke.
S(wsb('You', 2), wsb('So'), A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); LADDER.position.set(0.5, 0, -3.5); LADDER.rotation.set(0.12, 0, 0);
  place(rhod[1], A, [-0.5, 0, -4.1]); L.act(rhod[1], {face: 'shock', reach: V(A, [0.0, 0.9, -3.7]), reachL: V(A, [0.0, 0.6, -3.7])});
  view([0, 0, -3.0], [0, 1.4, 0, 7.0, 88, 3], [0, 4.6, 0, 16, 84, 14], ease(k));
}, {zoom: {start: 1.0, punches: [[word('forty', 2), 0.1, 0.2]]}, focusOn: () => [0, 2.0, -3.7], whipIn: -1});
// 14. "So how do you stop it?" Question marks over the Rhodians.
S(wsb('So'), wsb('Arrows'), A, 'day', (t, k) => {
  setTower(-1.0, t, {spin: 0}); rhod.forEach((r, i) => { place(r, A, [-0.9 + i * 0.9, 3.0, -7.25]); L.act(r, {face: 'tired', tilt: 6 * Math.sin(t * 4 + i)}); });
  QS.forEach((q, i) => { q.position.set(-0.9 + i * 0.9, 4.0 + 0.1 * Math.sin(t * 6 + i) + (i === 1 ? 0.15 : 0), -7.05); q.scale.setScalar(Math.min(1, (t - word('stop') + 0.7 + i * 0.1) * 3) * (i === 1 ? 1.3 : 1)); q.quaternion.copy(camera.quaternion); });
  view([0, 0, -7], [0, 3.9, 0, 4.4, 176, 3], [0, 3.9, 0, 3.6, 184, 3], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('stop'), 0.12, 0.2]]}, focusOn: () => V(A, [0, 3.5, -7]), whipIn: 1});
// 15. "Arrows bounce off."
S(wsb('Arrows'), wn('The', 23.8) - 0.1, A, 'day', (t, k) => {
  setTower(-1.4, t, {spin: 0}); ARROWS.forEach((a, i) => { const t0 = word('Arrows') + i * 0.1, u = at(t, t0, t0 + 0.25), v = at(t, t0 + 0.25, t0 + 0.8);
    const z = -5.6 + 2.2 * u + 0.9 * v, y = 1.0 + 0.5 * i * 0.3 + 0.9 * Math.sin(v * PI) - 0.9 * v * v * 0.5; a.position.set(-0.4 + 0.25 * i, t < t0 ? HIDE : y, z); a.rotation.set(0, PI / 2, u < 1 ? 0.2 : 0.2 + v * 6); });
  sparks(t, [0.0, 1.3, -3.4], word('Arrows') + 0.25, 6, 0.6);
  view([0, 0, -3.8], [0, 1.5, 0, 6.4, 82, 6], [0, 1.6, 0, 5.6, 96, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 1.3, -4.2], fade: 0.1});
// 16. "The tower rolls closer every hour." The tower creeps to the wall as the sun swings.
S(wn('The', 23.8) - 0.1, wsb('Rhodes', 3) - 0.1, A, 'warm', (t, k) => {
  setTower(2.0 - 3.5 * k, t, {}); dustAt(t, [0, 0, 2.8 - 3.5 * k], 8, 1.2);
  view([0, 0, -2], [0, 3.4, 0, 18, -26 + 40 * k, 8], [0, 3.6, 0, 14, 14, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, -2], sun: [-8 + 14 * 0.5, 7, 7]});
// 17. "Rhodes is out of ideas." Shrugs and a blank bubble.
S(wsb('Rhodes', 3) - 0.1, wsb('Here\'s'), A, 'warm', (t, k) => {
  rhod.forEach((r, i) => { place(r, A, [-4.2 + i * 0.7, 0, -5.4]); L.act(r, {face: i === 1 ? 'tired' : 'shock', tilt: 8 * Math.sin(t * 3 + i * 2), bob: 0.01 * Math.sin(t * 5 + i)}); });
  QS.forEach((q, i) => { q.position.set(-4.2 + i * 0.7, 0.95, -5.3); q.scale.setScalar(0.7); q.quaternion.copy(camera.quaternion); });
  view([-3.5, 0, -5.4], [0, 0.55, 0, 3.4, 22, 6], [0, 0.55, 0, 2.9, 8, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => V(A, [-3.5, 0.5, -5.4]), whipIn: -1, fade: 0.1});
// 18. "Here's the trick: don't fight it." The architect has an idea.
S(wsb('Here\'s'), wsb('Drown'), A, 'day', (t, k) => {
  place(diognetos, A, [-3.5, 0, -4.6]); L.act(diognetos, {face: t > word('trick') ? 'smirk' : 'tired', reachL: t > word('trick') ? V(A, [-3.2, 1.25, -4.5]) : undefined});
  const u = Math.min(1, Math.max(0, (t - word('trick')) * 4)); BULB.position.set(-3.4, 1.4 + 0.05 * Math.sin(t * 8), -4.5); BULB.scale.setScalar(u * 1.6 + 0.01); BULB.quaternion.copy(camera.quaternion);
  rhod.forEach((r, i) => { place(r, A, [-5.0 + i * 1.5, 0, -5.4]); L.act(r, {face: 'happy', wave: t > word('fight') ? 120 : undefined}); });
  view([-3.5, 0, -4.6], [0, 0.8, 0, 3.6, 16, 4], [0, 0.85, 0, 3.0, 6, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('trick'), 0.12, 0.2]]}, focusOn: () => V(A, [-3.5, 0.8, -4.6]), fade: 0.1});
// 19. "Drown the road." Water pours onto the road, a puddle starts.
S(wsb('Drown'), wsb('Vitruvius'), A, 'day', (t, k) => {
  mud(0.18 + 0.3 * k, t); drops(t, [0, 0.0, -3.4], 14, 3.0, 0.7); BUCKET_UP.position.set(0, 3.0, -3.4);
  place(rhod[0], A, [-1.6, 0, -2.0]); L.act(rhod[0], {face: 'happy', wave: 110});
  view([0, 0, -3.4], [0, 1.0, 0, 6.0, 16, 38], [0, 0.4, 0, 5.2, 4, 46], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('road'), 0.1, 0.2]]}, focusOn: () => [0, 0.5, -3.4], whipIn: 1});
// 20. "Vitruvius says they dug through their own wall at night." Night set: diggers, a hole opens.
S(wsb('Vitruvius'), wsb('Water'), N, 'night', (t, k) => {
  const open = ease(at(t, word('dug'), word('night') + 0.2));
  HOLE_N.position.set(N[0] + 1.5, 0.75, N[2] - 0.5); HOLE_N.scale.set(open + 0.01, open + 0.01, 1);
  RUBBLE.forEach((r, i) => { r.position.y = open > 0.3 ? 0.07 + 0.01 * i : HIDE; });
  place(vitr, N, [-2.1, 0, -3.4]); L.act(vitr, {face: 'smirk', reachL: V(N, [-1.7, 1.1, -3.3])});
  DIG.forEach((d, i) => { place(d, N, [0.4 + i * 1.2, 0, -1.9]); const sw = Math.max(0, Math.sin(t * 7 + i * 2)); L.act(d, {face: i === 1 ? 'tired' : 'happy', reach: V(N, [1.4, 0.4 + 0.9 * sw, -0.6]), lean: 10 * sw}); });
  NTORCH.forEach((tt, i) => { tt.position.set(...V(N, [-1.6 + i * 5.8, 0, -1.2])); });
  STARS.forEach((s, i) => { s.position.set(...V(N, [-6 + i * 1.4, 6.2 + 0.6 * Math.sin(i * 3), 3])); s.scale.setScalar(0.6 + 0.5 * Math.sin(t * 3 + i)); s.quaternion.copy(camera.quaternion); });
  view(N, [0.6, 1.0, -1.2, 4.2, 184, 6], [1.0, 1.0, -1.2, 3.4, 170, 6], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('night'), 0.1, 0.2]]}, focusOn: () => V(N, [1.2, 0.9, -1.5]), whipIn: 1});
// 21. "Water, mud and sewage flood the field." Outside: the stream gushes, the mud pit grows.
S(wsb('Water'), wsb('Morning'), A, 'day', (t, k) => {
  stream(t, true); mud(ease(at(t, word('Water'), word('field') + 0.5)), t); drops(t, [3, 0.3, -4.6], 10, 1.2, 0.4);
  view([3, 0, -5.4], [0, 0.6, 0, 4.6, 8 - 30 * k, 14], [-0.6, 0.5, 0.6, 6.2, -26, 22], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('mud', 2), 0.1, 0.2], [word('sewage'), 0.1, 0.2]]}, focusOn: () => [3, 0.5, -5.2], whipIn: -1});
// 22. "Morning." Dawn over the fresh mud, a Rhodian waves from the wall.
S(wsb('Morning'), wn('The', 36.5) - 0.1, A, 'dawn', (t, k) => {
  stream(t, true); mud(1, t); place(rhod[1], A, [-1.6, 3.0, -7.25]); L.act(rhod[1], {face: 'smirk', wave: 100 + 20 * Math.sin(t * 6)});
  view([0, 0, -4], [0, 2.2, 0, 11, 8, 6], [0, 2.4, 0, 9.5, -6, 6], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 2, -5], sun: [-9, 6, -4], fade: 0.1});
// 23. "The tower rolls in."
S(wn('The', 36.5) - 0.1, wsb('One', 2), A, 'day', (t, k) => {
  mud(1, t); setTower(5.0 - 5.0 * k, t, {}); dustAt(t, [0, 0, 5.8 - 5.0 * k], 8, 1.4); stream(t, true);
  view([0, 0, 0], [0, 3.6, 0, 22, -24, 9], [0, 3.4, -1, 17, -10, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 4, 0], whipIn: 1, fade: 0.1});
// 24. "One hundred fifty tons, on soft ground." The wheels meet the mud.
S(wsb('One', 2), wn('It', 40.6) - 0.12, A, 'day', (t, k) => {
  mud(1, t); const u = at(t, word('soft') - 0.2, word('ground') + 0.3); setTower(-0.1 - 1.4 * k, t, {y: -0.35 * ease(u), rx: 0.03 * u}); stream(t, true);
  view([0, 0, -1.4], [0.8, 1.2, 0, 7.6, -52, 4], [0.4, 1.3, 0, 6.8, -34, 4], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('ground'), 0.1, 0.2]]}, focusOn: () => [0, 1.0, -1.6], fade: 0.1});
// 25. "It sinks."
S(wn('It', 40.6) - 0.12, wsb('Wheels'), A, 'day', (t, k) => {
  mud(1, t); const u = ease(k); setTower(-1.5 - 0.9 * k, t, {y: -0.35 - 1.1 * u, rx: 0.04 + 0.08 * u, spin: 4 * t});
  splat(t, word('sinks'), [0.0, 0.1, -1.8], 1.2); view([0, 0, -2], [0, 1.4, 0, 8.4, -34, 4], [0, 1.6, 0, 7.4, -22, 5], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('sinks'), 0.12, 0.2]]}, focusOn: () => [0, 2, -2], fade: 0.1});
// 26. "Wheels first, then pride." The wheels vanish, the flag droops, a SORRY flag pops up.
S(wsb('Wheels'), wsb('Stuck'), A, 'day', (t, k) => {
  mud(1, t); const u = ease(at(t, word('Wheels'), word('then') + 0.2)); setTower(-2.4, t, {y: -1.15 - 0.55 * u, rx: 0.1 + 0.02 * u, rz: 0.03, spin: 8 * t, flagDrop: -1.3 * ease(at(t, word('pride') - 0.2, word('pride') + 0.3))});
  const v = ease(at(t, word('pride'), word('pride') + 0.25)); SIGN_SORRY.position.set(0.1, 7.3 + 0.2 * v, 0.2); SIGN_SORRY.scale.setScalar(v * 1.9 + 0.01); SIGN_SORRY.quaternion.copy(camera.quaternion);
  sparks(t, [0.1, 7.5, 0.3], word('pride'), 6, 0.8); splat(t, word('first'), [-1.8, 0.2, -2.4], 1.0);
  view([0, 0, -2.4], [0, 1.2, 0, 8.5, -22, 10], [0, 4.4, 0, 15, -12, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: t => [0, 1.8 + 3.8 * ease(at(t, wsb('Wheels'), wsb('Stuck'))), -2.4], fade: 0.1});
// 27. "Stuck." The tilted tower, dead still, bubbles.
S(wsb('Stuck'), wsb('Demetrius', 2), A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3}); place(rhod[2], A, [-2.6, 0, -0.5]); L.act(rhod[2], {face: 'shock'});
  SIGN_OOO.position.set(0.0, 5.4, -3.2); SIGN_OOO.scale.setScalar(1.2); SIGN_OOO.quaternion.copy(camera.quaternion);
  view([0, 0, -2.5], [0, 3.6, 0, 16, -8, 6], [0, 3.6, 0, 12.5, -4, 8], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Stuck'), 0.12, 0.2]]}, focusOn: () => [0, 3.8, -2.5], fade: 0});
// 28. "Demetrius gives up and leaves everything behind." He walks away, the army trails after.
S(wsb('Demetrius', 2), wsb('Rhodes', 4) - 0.05, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  const dx = -1.0 - k * 5.2; place(demetrius, A, [dx, 0, 3.2]); L.act(demetrius, {face: 'tired', walk: t * 8, tilt: 6});
  SOLD.slice(0, 6).forEach((s, i) => { place(s, A, [dx - 1.0 - i * 0.55, 0, 3.0 + (i % 2) * 0.5]); L.act(s, {face: 'tired', walk: t * 8 + i}); });
  view([dx, 0, 3.2], [1.6, 1.1, 0, 6.2, 24, 4], [1.0, 1.1, 0, 5.6, 34, 4], smooth(k));
}, {zoom: {start: 1.0}, focusOn: t => V(A, [-1.0 - 5.2 * at(t, wsb('Demetrius', 2), wsb('Rhodes', 4) - 0.05), 0.6, 3.2]), whipIn: 1, fade: 0.1});
// 29. "Rhodes sells the gear..." The stall, the vendor, a wheel at -50%.
S(wsb('Rhodes', 4) - 0.05, word('builds') - 0.15, A, 'sale', (t, k) => {
  STALL.position.set(...V(A, [0, 0, 3.0])); STALL.rotation.set(0, 0, 0); place(vendor, A, [0.2, 0, 2.2]); L.act(vendor, {face: 'happy', wave: 100 + 25 * Math.sin(t * 9)});
  place(rhod[0], A, [-1.5, 0, 3.8]); L.act(rhod[0], {face: 'happy', reach: V(A, [-0.5, 0.9, 3.2])});
  view([0, 0, 3.0], [0, 1.0, 0, 4.4, 14, 8], [0.4, 1.0, 0, 3.7, -8, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('gear'), 0.08, 0.2]]}, focusOn: () => V(A, [0, 1, 3.0]), whipIn: 1});
// 29b. "...and builds a giant statue." The Colossus rises behind the wall.
S(word('builds') - 0.15, wn('Forty', 49.1) - 0.12, A, 'sale', (t, k) => {
  const rise = ease(at(t, word('builds') - 0.1, word('builds') + 0.5)); COLO.position.set(...V(A, [8, -8.5 + 8.5 * rise, -11]));
  view([8, 0, -9], [0, 3.8 + 1.5 * rise, 0, 20, -22, 6], [0, 4.2 + 1.5 * rise, 0, 17, -10, 8], smooth(k));
}, {zoom: {start: 1.0}, focusOn: () => [8, 4, -11], whipIn: -1});
// 30. "Forty meters of tower, beaten by a puddle." Crane out from the stuck tower.
S(wn('Forty', 49.1) - 0.12, wsb('Engineers'), A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  view([0, 0, -2.5], [0, 3.4, 0, 8.5, -6, 4], [0, 3.4, 0, 22, -26, 18], ease(k));
}, {zoom: {start: 1.0}, focusOn: () => [0, 3.6, -2.5], whipIn: -1, fade: 0.1});
// 31. "Engineers. Masters of overkill." Demetrius facepalms, the stuck tower behind him.
S(wsb('Engineers'), wn('And', 54.1) - 0.05, A, 'day', (t, k) => {
  mud(1, t); setTower(-2.5, t, {y: -1.75, rx: 0.12, rz: 0.03, spin: 0, flagDrop: -1.3});
  place(demetrius, A, [-0.3, 0, 3.0]); L.act(demetrius, {face: t > word('Masters') ? 'tired' : 'shock', reach: V(A, [-0.3, 1.35, 3.1]), tilt: -4});
  view([0, 0, 0], [-0.2, 0.9, 2.6, 3.4, 6, 2], [-0.2, 1.0, 2.6, 2.7, -4, 2], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('overkill'), 0.1, 0.2]]}, focusOn: () => V(A, [-0.3, 0.8, 3.0]), whipIn: 1, fade: 0.1});
// 32. "And the hero of Rhodes? Well." The mud, wearing a medal. Loop.
S(wn('And', 54.1) - 0.05, SEC, A, 'day', (t, k) => {
  HERO.position.set(...V(A, [0, 0, 0])); sparks(t, [0.5, 1.7, 0.2], word('hero'), 6, 0.7); sparks(t, [-0.4, 1.0, 0.2], word('Well'), 6, 0.7);
  for (const [i, r] of rhod.entries()) { place(r, A, [-1.2 + i * 1.2, 0, -1.4]); L.act(r, {face: 'happy', wave: 120 + 20 * Math.sin(t * 8 + i)}); }
  view([0, 0, 0], [0, 0.9, 0, 5.4, 14, 8], [0, 1.0, 0, 4.4, -6, 10], smooth(k));
}, {zoom: {start: 1.0, punches: [[word('Well'), 0.1, 0.2]]}, focusOn: () => V(A, [0, 0.6, 0]), whipIn: 1, fade: 0});
