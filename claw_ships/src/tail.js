// ---------- the overlay: hook text, karaoke, labels, stamps, whip blur ----------
const HOOK = {from: 0, to: 2.3, lines: [['ONE CLAW.', '#ffffff'], ['60 SHIPS.', '#e6b543']]};
const STAMPS = [{t: at_('sixty', 4.96), to: T.gr - 0.03, text: '60 SHIPS', words: [], y: 0.12}, {t: at_('walls', 8.54), to: T.on - 0.03, text: 'VERY THICK', words: [], y: 0.11}, {t: at_('him', 12.96) - 0.2, to: T.gi - 0.03, text: 'OOPS', words: [], y: 0.11}, {t: at_('grabbed', 16.08) + 0.15, to: T.up - 0.03, text: 'GOTCHA', words: [], y: 0.12}, {t: at_('swear', 19.16), to: T.so - 0.03, text: 'WE SWEAR', words: [], y: 0.11}, {t: at_('ran', 23.06), to: T.fr - 0.03, text: 'NOPE NOPE', words: [], y: 0.11}, {t: at_("doesn't", 27.39), to: T.he - 0.03, text: 'TOO HEAVY', words: [], y: 0.1},
  {t: at_('go', 41.92) + 0.1, to: T.sm - 0.03, text: 'BYE', words: [], y: 0.1}, {t: at_('flipped', 43.34) + 0.1, to: T.ot - 0.03, text: 'FLIP', words: [], y: 0.12}, {t: at_('bathtubs', 44.74) + 0.05, to: T.co - 0.03, text: 'BUBBLES INCLUDED', words: [], y: 0.12}, {t: at_('cups', 48.39), to: T.rq - 0.03, text: 'CHEERS', words: [], y: 0.1}, {t: at_('attacking', 49.92), to: T.wa - 0.03, text: 'WE QUIT', words: [], y: 0.11}, {t: at_('fishing', 52.96) + 0.05, to: T.pk - 0.03, text: 'CATCH OF THE DAY', words: [], y: 0.1}];
const LABELS = [
  {from: at_('Greek', 6.6), to: T.sy - 0.02, text: 'SYRACUSE', sub: 'SICILY, 213 BC', at: () => V(O6, [0, 6.4, -40])},
  {from: at_('Archimedes', 10.54) + 0.1, to: T.fo - 0.02, text: 'ARCHIMEDES', sub: 'OLD MATH GUY', at: () => V(F, [0, FTOP + 1.9, -2.8])},
  {from: at_('claw', 14.46), to: T.gb - 0.02, text: 'THE CLAW', sub: '', at: () => [CLAW.position.x, CLAW.position.y + 0.5, 0.3]},
  {from: at_('rope', 21.54) + 0.1, to: T.ru - 0.02, text: 'ROPE', sub: 'JUST HANGING', at: () => V(F, [0.6, 4.3, -2.2])},
  {from: at_('rope', 23.94), to: T.bu - 0.02, text: 'STILL ROPE', sub: '', at: () => V(F, [0.6, FTOP + 0.6, -2.2])},
  {from: at_('nose', 30.06), to: T.se - 0.02, text: 'ONLY THIS END', sub: '', at: () => onS(0, 5.0, 1.2, 0.3)},
  {from: at_('holds', 31.08), to: T.be - 0.02, text: 'STILL FLOATING', sub: '', at: () => onS(0, 0.6, 1.0, 0.5)},
  {from: at_('seesaw', 33.61), to: T.le - 0.02, text: 'SEESAW', sub: 'NOT FOR FUN', at: () => V(SY, [3.0, 6.6, 0.4])},
  {from: at_('weight', 34.73) + 0.1, to: T.cl - 0.02, text: 'LEAD', sub: 'JOB: FALLING', at: () => [WGT.position.x, WGT.position.y, 0.4]},
  {from: at_('claw', 35.84) + 0.15, to: T.we - 0.02, text: 'CLAW', sub: 'JOB: GRABBING', at: () => [CLAW.position.x, CLAW.position.y + 0.5, 0.4]},
  {from: at_('tail', 40.12) - 0.1, to: T.an - 0.02, text: 'NOT NORMAL', sub: 'FOR A SHIP', at: () => onS(0, 4.4, 0.9, 0.6)},
  {from: at_('commander', 46.17), to: T.ar - 0.02, text: 'MARCELLUS', sub: 'BAD WEEK', at: () => V(RC, [-0.65, 2.0, 1.0])},
];
const skip = new Set(); WORDS.forEach((w, i) => { if (w.s < HOOK.to) skip.add(i); STAMPS.forEach(s => { if (s.words.includes(w.w) && Math.abs(w.s - s.t) < 0.6) skip.add(i); }); });
const groups = []; { let g = []; WORDS.forEach((w, i) => { if (skip.has(i)) { if (g.length) groups.push(g); g = []; return; } g.push(i); const end = /[.,?!:]$/.test(w.w); const gap = WORDS[i + 1] ? WORDS[i + 1].s - w.e : 9; if (end || g.length >= 3 || gap > 0.3 || g.map(j => WORDS[j].w).join(' ').length >= 15) { groups.push(g); g = []; } }); if (g.length) groups.push(g); }
const clean = s => (/\.\.\.$/.test(s) ? s : s.replace(/[.,:]$/, '')).toUpperCase();
function karaoke(g, t) {
  const gi = groups.findIndex((gr, j) => t >= WORDS[gr[0]].s - 0.05 && t < (groups[j + 1] ? Math.min(WORDS[groups[j + 1][0]].s - 0.05, WORDS[gr[gr.length - 1]].e + 0.6) : WORDS[gr[gr.length - 1]].e + 0.6));
  if (gi < 0) return; const gr = groups[gi];
  const size = Math.round(W * 0.092); g.font = FONT(size); g.textBaseline = 'top'; g.lineJoin = 'round';
  const parts = gr.map(i => clean(WORDS[i].w)); const space = size * 0.3;
  const widths = parts.map(p => g.measureText(p).width); let total = widths.reduce((a, b) => a + b, 0) + space * (parts.length - 1);
  let lines = [[0, parts.length]]; const maxW = W * 0.9;
  if (total > maxW && parts.length > 1) lines = [[0, Math.ceil(parts.length / 2)], [Math.ceil(parts.length / 2), parts.length]];
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((x, y) => x + y, 0) + space * (b - a - 1); let x = (W - lw) / 2; const y = H * 0.6 + li * size * 1.12;
    const sc = Math.min(1, maxW / lw); g.save(); if (sc < 1) { g.translate(W / 2, y); g.scale(sc, sc); g.translate(-W / 2, -y); }
    for (let j = a; j < b; j++) { const w = WORDS[gr[j]], active = t >= w.s - 0.03 && t < w.e + 0.08;
      g.lineWidth = W * 0.036; g.strokeStyle = '#000'; g.strokeText(parts[j], x, y); g.fillStyle = active ? '#e6b543' : '#ffffff'; g.fillText(parts[j], x, y); x += widths[j] + space; }
    g.restore();
  });
}
function hook(g, t) {
  if (t >= HOOK.to) return; const size = Math.round(W * 0.115), pop = Math.min(1, t / 0.12);
  g.save(); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
  g.translate(W / 2, H * 0.58); g.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop);
  const mw = Math.max(...HOOK.lines.map(([s]) => g.measureText(s).width)); if (mw > W * 0.9) g.scale(W * 0.9 / mw, W * 0.9 / mw);
  HOOK.lines.forEach(([s, c], i) => { g.lineWidth = W * 0.044; g.strokeStyle = '#000'; g.strokeText(s, 0, i * size * 1.05); g.fillStyle = c; g.fillText(s, 0, i * size * 1.05); });
  g.restore();
}
function stamp(g, t) {
  const s = STAMPS.find(s => t >= s.t && t < s.to); if (!s) return; const u = Math.min(1, (t - s.t) / 0.12), sc = 1.6 - 0.6 * (1 - Math.pow(1 - u, 3));
  g.save(); g.translate(W / 2, H * (s.y ?? 0.2)); g.rotate(-0.1); g.scale(sc, sc); g.font = PIX(Math.round(W * 0.1)); g.textAlign = 'center'; g.textBaseline = 'middle';
  const q = W / 1080, w = g.measureText(s.text).width + 70 * q, h = W * 0.15; if (w * sc > W * 0.9) g.scale(W * 0.9 / (w * sc), W * 0.9 / (w * sc));
  g.fillStyle = '#cf3b2c'; g.fillRect(-w / 2, -h / 2, w, h); g.lineWidth = 10 * q; g.strokeStyle = '#ffffff'; g.strokeRect(-w / 2 + 12 * q, -h / 2 + 12 * q, w - 24 * q, h - 24 * q);
  g.fillStyle = '#ffffff'; g.fillText(s.text, 0, 6 * q); g.restore();
}
function label(g, t) {
  for (const l of LABELS) { if (t < l.from || t >= l.to - 0.12) continue; const p = new THREE.Vector3(...l.at()).project(camera); if (p.z > 1) continue;
    const x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H, u = Math.min(1, (t - l.from) / 0.15);
    const big = Math.round(W * 0.056), small = Math.round(W * 0.04), q = W / 1080; g.save(); g.globalAlpha = u;
    const isNum = /\d/.test(l.text); g.font = isNum ? FONT(big) : PIX(big); const tw = Math.max(g.measureText(l.text).width, (g.font = PIX(small), g.measureText(l.sub).width)) + 40 * q;
    let bx = Math.min(W * 0.95 - tw, Math.max(W * 0.05, x - tw / 2)), by = Math.max(H * 0.12, y - 260 * q);
    g.strokeStyle = '#ffffff'; g.lineWidth = 5 * q; g.beginPath(); g.moveTo(x, y); g.lineTo(bx + tw / 2, by + (l.sub ? 130 : 80) * q); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 9 * q, 0, 7); g.fill();
    const bh = (l.sub ? 130 : 80) * q; g.fillStyle = '#cf3b2c'; g.fillRect(bx, by, tw, bh); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'top';
    g.font = isNum ? FONT(big) : PIX(big); g.fillText(l.text, bx + tw / 2, by + 12 * q); if (l.sub) { g.font = PIX(small); g.fillText(l.sub, bx + tw / 2, by + 80 * q); }
    g.restore(); }
}
const blurC = document.createElement('canvas'); blurC.width = W; blurC.height = H; const bg2 = blurC.getContext('2d');
function whipBlur(g, t) {
  let v = 0; for (const s of shots) { if (s.whipIn && t >= s.from && t < s.from + WH) v = Math.max(v, Math.pow(1 - at(t, s.from, s.from + WH), 2)); if (s.whipOut && t >= s.to - WH && t < s.to) v = Math.max(v, Math.pow(at(t, s.to - WH, s.to), 2)); }
  if (v < 0.02) return; bg2.clearRect(0, 0, W, H); bg2.drawImage(g.canvas, 0, 0); const n = 8, d = v * 140 * W / 1080;
  g.globalAlpha = 1 / n; for (let i = 0; i < n; i++) g.drawImage(blurC, (i / (n - 1) - 0.5) * d, 0); g.globalAlpha = 1;
}
function overlay(t, g) { if (globalThis.NO_OVERLAY) return; whipBlur(g, t); label(g, t); stamp(g, t); hook(g, t); karaoke(g, t); }

// collision check (make_chk.mjs calls window.chkAll()); the 3D cat is checked as a box too
function _chk(t) {
  const out = [], meshes = [], catMeshes = new Set(); scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || catMeshes.has(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry', 'TorusGeometry', 'ConeGeometry'].includes(gt)) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 30) return; meshes.push([m, bb]); });
  const cam3 = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam3)) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of [...ALL]) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.6, w = h * 0.12, d = h * 0.05;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 11) continue;
      out.push(NAMES.get(p) + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  return [...new Set(out)];
}
window.chkAll = () => { const res = []; for (let t = 0.1; t < SEC; t += 0.25) { const i = shots.findIndex(s => t < s.to); const s = shots[i < 0 ? shots.length - 1 : i]; world(t); s.camera(t, at(t, s.from, s.to)); const c = _chk(t); if (c.length) res.push(t.toFixed(2) + ' ' + c.join(' | ')); } return res; };
function world(t) { window.T_NOW = t; P.tickers.forEach(f => f(t)); }

window.SHOTS = shots.map(s => [s.from, s.to]);
window.WHIPS = shots.flatMap(s => [s.whipIn ? s.from : null, s.whipOut ? s.to : null]).filter(v => v != null);
window.NAMES = NAMES; window.ALLP = ALL;
window.QA_IGNORE = [...FLORA, ...PEG, ...INST, HAM, SCROLL, BULB, ...QS, SEAF];   // instanced crowds and chain, hand-held props, waves, the machine that sits in its own wall and holds the ships
window.QA_ALLOW = [];
L.play({seconds: SEC, fps: DRAFT ? 15 : 30, shots, captions: [], overlay, world});
