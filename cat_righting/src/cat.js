// #22 cute cartoon cat (and friends) drawn on a 2D canvas, used as cut-outs like the kit's people.
// Canvas 1400 x 2100, ground line at y = 2065 (same as drawPerson), so L.person(canvas, at, h) stands it on the ground.
import {INK} from '/cartoon/person.js';

const GROUND = 2065;
function ell(g, x, y, rx, ry, fill, lw = 16, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } }
function path(g, pts, close = true) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); if (close) g.closePath(); }
function curve(g, pts, lw, col = INK) { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; g.quadraticCurveTo(pts[i][0], pts[i][1], ...m); } g.lineTo(...pts[pts.length - 1]); g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
// a fat stroke with an ink edge (tails, legs)
function limb(g, pts, w, fill) { curve(g, pts, w + 30, INK); curve(g, pts, w, fill); }

export const FUR = {
  mau:    {fur: '#e6c896', dark: '#9c7448', belly: '#fbf0dc', ear: '#f4a9a6', iris: '#b5d84a', nose: '#f08a8a'},
  ginger: {fur: '#f2a95a', dark: '#c46a2a', belly: '#fff1dc', ear: '#f7b0a8', iris: '#7cc8e8', nose: '#f08a8a'},
  grey:   {fur: '#b9bec8', dark: '#6f7580', belly: '#f2f3f6', ear: '#f4b0b4', iris: '#f2c94a', nose: '#e88a96'},
  black:  {fur: '#3a3440', dark: '#221e26', belly: '#5a5262', ear: '#c98a9a', iris: '#f2d24a', nose: '#c87a8a'},
  bronze: {fur: '#6f5a3a', dark: '#3e3222', belly: '#8a7450', ear: '#8a7450', iris: '#e8c45a', nose: '#3e3222'},
};

// the head: big, round, with huge eyes (the cute part); cx, cy = centre, s = scale
function head(g, cx, cy, s, o, c) {
  const RX = 300 * s, RY = 245 * s;
  // ears
  for (const sg of [-1, 1]) {
    const e = [[cx + sg * RX * 0.92, cy - RY * 0.15], [cx + sg * RX * 0.88, cy - RY * 1.28], [cx + sg * RX * 0.28, cy - RY * 0.78]];
    path(g, e); g.fillStyle = c.fur; g.fill(); g.lineWidth = 16 * s; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    const ei = [[cx + sg * RX * 0.8, cy - RY * 0.35], [cx + sg * RX * 0.82, cy - RY * 1.05], [cx + sg * RX * 0.42, cy - RY * 0.72]];
    path(g, ei); g.fillStyle = c.ear; g.fill();
  }
  if (o.earring) { g.lineWidth = 12 * s; g.strokeStyle = '#e8b830'; g.beginPath(); g.arc(cx - RX * 0.72, cy - RY * 0.38, 26 * s, 0.3, Math.PI * 2 - 0.3); g.stroke(); ell(g, cx - RX * 0.72, cy - RY * 0.38 + 26 * s, 9 * s, 9 * s, '#f6d860', 0); }
  ell(g, cx, cy, RX, RY, c.fur, 18 * s);
  // cheeks fluff + muzzle
  g.save(); g.beginPath(); g.ellipse(cx, cy, RX, RY, 0, 0, 7); g.clip();
  ell(g, cx, cy + RY * 0.55, RX * 0.55, RY * 0.5, c.belly, 0);
  // tabby "M" on the forehead and cheek stripes
  g.lineCap = 'round'; g.lineWidth = 18 * s; g.strokeStyle = c.dark;
  for (const dx of [-0.16, 0, 0.16]) { g.beginPath(); g.moveTo(cx + dx * RX, cy - RY * 0.95); g.lineTo(cx + dx * RX * 0.8, cy - RY * 0.62); g.stroke(); }
  for (const sg of [-1, 1]) for (const dy of [0.05, 0.25]) { g.beginPath(); g.moveTo(cx + sg * RX * 1.0, cy + dy * RY); g.lineTo(cx + sg * RX * 0.78, cy + (dy + 0.04) * RY); g.stroke(); }
  g.restore();
  // blush
  g.fillStyle = 'rgba(255,120,130,0.35)'; for (const sg of [-1, 1]) { g.beginPath(); g.ellipse(cx + sg * RX * 0.58, cy + RY * 0.33, 52 * s, 30 * s, 0, 0, 7); g.fill(); }
  // eyes
  const ex = RX * 0.41, ey = cy - RY * 0.0, ER = 86 * s;
  const eyes = o.eyes || 'big';
  for (const sg of [-1, 1]) {
    const x = cx + sg * ex;
    if (eyes === 'happy') { curve(g, [[x - ER * 0.7, ey + 12 * s], [x, ey - ER * 0.6], [x + ER * 0.7, ey + 12 * s]], 18 * s); continue; }
    if (eyes === 'closed') { curve(g, [[x - ER * 0.7, ey], [x, ey + ER * 0.4], [x + ER * 0.7, ey]], 16 * s); continue; }
    const ry = eyes === 'shock' ? ER * 1.08 : ER * 1.15, rx = eyes === 'shock' ? ER * 1.0 : ER * 0.92;
    ell(g, x, ey, rx, ry, '#ffffff', 14 * s);
    if (eyes === 'shock') { ell(g, x, ey, rx * 0.28, ry * 0.28, '#1c1418', 0); continue; }
    ell(g, x, ey + 6 * s, rx * 0.82, ry * 0.86, c.iris, 0);
    const pr = eyes === 'love' ? 0.72 : 0.62;
    ell(g, x, ey + 10 * s, rx * pr, ry * (pr + 0.06), '#1c1418', 0);
    ell(g, x - rx * 0.28, ey - ry * 0.32, rx * 0.26, ry * 0.22, '#ffffff', 0);   // big highlight
    ell(g, x + rx * 0.25, ey + ry * 0.3, rx * 0.12, ry * 0.1, '#ffffff', 0);     // small highlight
    if (eyes === 'love') ell(g, x + rx * 0.05, ey - ry * 0.05, rx * 0.1, ry * 0.09, '#ffffff', 0);
    if (eyes === 'smug') { g.save(); g.beginPath(); g.ellipse(x, ey, rx + 8 * s, ry + 8 * s, 0, 0, 7); g.clip(); g.fillStyle = c.fur; g.fillRect(x - rx - 10, ey - ry - 10, rx * 2 + 20, ry * 1.05); g.restore();
      curve(g, [[x - rx, ey - ry * 0.05], [x + rx, ey - ry * 0.05 + sg * -6 * s]], 16 * s); }
  }
  // nose and mouth
  const ny = cy + RY * 0.3;
  path(g, [[cx - 22 * s, ny - 10 * s], [cx + 22 * s, ny - 10 * s], [cx, ny + 14 * s]]); g.fillStyle = c.nose; g.fill(); g.lineWidth = 8 * s; g.strokeStyle = INK; g.stroke();
  if (o.mouth === 'open' || eyes === 'shock') { ell(g, cx, ny + 50 * s, 26 * s, 32 * s, '#7a2a3a', 10 * s); ell(g, cx, ny + 66 * s, 16 * s, 10 * s, '#f08a9a', 0); }
  else { curve(g, [[cx - 46 * s, ny + 26 * s], [cx - 22 * s, ny + 44 * s], [cx, ny + 22 * s]], 10 * s); curve(g, [[cx, ny + 22 * s], [cx + 22 * s, ny + 44 * s], [cx + 46 * s, ny + 26 * s]], 10 * s); }
  // whiskers
  g.lineWidth = 6 * s; g.strokeStyle = INK; g.lineCap = 'round';
  for (const sg of [-1, 1]) for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(cx + sg * RX * 0.45, ny + 10 * s + k * 16 * s); g.lineTo(cx + sg * RX * 1.12, ny - 10 * s + k * 34 * s); g.stroke(); }
}

function collar(g, cx, cy, s) {
  g.save(); g.lineCap = 'butt';
  for (const [r, col] of [[0, '#e8b830'], [1, '#2f8fb0'], [2, '#e8b830']]) { g.beginPath(); g.ellipse(cx, cy, (190 - r * 0) * s, (70 + r * 26) * s, 0, 0.1 * Math.PI, 0.9 * Math.PI); g.lineWidth = 26 * s; g.strokeStyle = col; g.stroke(); }
  g.beginPath(); g.ellipse(cx, cy, 190 * s, 135 * s, 0, 0.1 * Math.PI, 0.9 * Math.PI); g.lineWidth = 6 * s; g.strokeStyle = INK; g.stroke();
  ell(g, cx, cy + 128 * s, 24 * s, 28 * s, '#f6d860', 7 * s); g.restore();
}

// drawCat(canvas, {pose, eyes, fur, tail, step, tilt, collar, earring, mouth, z})
//   pose: 'sit' | 'loaf' | 'sleep' | 'walk' | 'paws' (front paws up)   step: walk phase   tail: wag phase
export function drawCat(c, o = {}) {
  c.width = 1400; c.height = 2100; const g = c.getContext('2d'); g.clearRect(0, 0, 1400, 2100);
  const C = FUR[o.fur || 'mau'], pose = o.pose || 'sit', s = 1, X = 700, tw = Math.sin(o.tail || 0);
  g.lineJoin = 'round'; g.lineCap = 'round';
  if (pose === 'sleep' || pose === 'loaf') {
    const by = GROUND - 170;
    limb(g, [[X + 300, by + 60], [X + 420, by - 60 + tw * 20], [X + 360, by - 180], [X + 250, by - 150]], 60, C.fur);
    ell(g, X + 40, by, 380, 175, C.fur, 18);
    g.save(); g.beginPath(); g.ellipse(X + 40, by, 380, 175, 0, 0, 7); g.clip(); g.fillStyle = C.dark; for (const [x, y] of [[180, -110], [280, -60], [330, -130], [80, -140]]) { g.beginPath(); g.ellipse(X + x, by + y, 34, 22, 0.3, 0, 7); g.fill(); } g.restore();
    ell(g, X - 120, GROUND - 22, 70, 40, C.belly, 14); ell(g, X + 60, GROUND - 22, 70, 40, C.belly, 14);
    if (pose === 'sleep') limb(g, [[X + 380, by + 120], [X + 100, by + 175], [X - 200, by + 150]], 56, C.fur);
    head(g, pose === 'sleep' ? X - 230 : X - 150, by - 150, 0.82, {...o, eyes: pose === 'sleep' ? 'closed' : o.eyes}, C);
    if (pose === 'sleep') { g.font = '700 120px "Archivo Black", sans-serif'; g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 14; const z = (o.z || 0) % 1;
      [['z', 0], ['Z', 0.5]].forEach(([ch, d]) => { const k = (z + d) % 1; g.globalAlpha = Math.sin(k * Math.PI); const x = X - 30 + k * 160, y = by - 430 - k * 260; g.strokeText(ch, x, y); g.fillText(ch, x, y); }); g.globalAlpha = 1; }
    if (o.collar) collar(g, X - 150, by - 40, 0.7);
    return c;
  }
  const step = o.step ?? 0, walking = pose === 'walk', bob = walking ? Math.abs(Math.sin(step)) * 30 : 0;
  // tail curling up behind
  limb(g, [[X + 160, GROUND - 120], [X + 330, GROUND - 200], [X + 360 + tw * 40, GROUND - 420], [X + 290 + tw * 70, GROUND - 560]], 62, C.fur);
  g.lineWidth = 62; g.strokeStyle = C.dark; g.beginPath(); g.moveTo(X + 300 + tw * 68, GROUND - 545); g.lineTo(X + 286 + tw * 70, GROUND - 565); g.stroke();
  // body (pear)
  const BY = GROUND - 270 - bob;
  if (walking) for (const [dx, ph] of [[-110, 0], [110, Math.PI]]) { const lift = Math.max(0, Math.sin(step + ph)) * 50; limb(g, [[X + dx * 1.2, BY], [X + dx * 1.3, GROUND - 40 - lift]], 70, C.fur); ell(g, X + dx * 1.3, GROUND - 26 - lift, 66, 38, C.belly, 14); }
  ell(g, X, BY, 225, 265, C.fur, 18);
  g.save(); g.beginPath(); g.ellipse(X, BY, 245, 285, 0, 0, 7); g.clip();
  ell(g, X, BY + 60, 140, 230, C.belly, 0); g.fillStyle = C.dark;
  for (const [x, y] of [[-190, -60], [-170, 60], [180, -40], [190, 80], [-150, 170], [160, 190]]) { g.beginPath(); g.ellipse(X + x, BY + y, 34, 24, 0.4, 0, 7); g.fill(); }
  g.restore();
  // front legs and paws
  if (pose === 'paws') {
    for (const sg of [-1, 1]) { limb(g, [[X + sg * 120, BY - 120], [X + sg * 300, BY - 330], [X + sg * 330, BY - 470]], 66, C.fur); ell(g, X + sg * 335, BY - 500, 62, 58, C.belly, 14);
      for (const k of [-1, 0, 1]) ell(g, X + sg * 335 + k * 26, BY - 530, 12, 10, C.ear, 0); }
    ell(g, X - 110, GROUND - 26, 70, 40, C.belly, 14); ell(g, X + 110, GROUND - 26, 70, 40, C.belly, 14);
  } else if (!walking) {
    for (const sg of [-1, 1]) { limb(g, [[X + sg * 80, BY + 40], [X + sg * 88, GROUND - 40]], 74, C.fur); ell(g, X + sg * 92, GROUND - 28, 74, 42, C.belly, 14);
      for (const k of [-1, 1]) curve(g, [[X + sg * 92 + k * 22, GROUND - 40], [X + sg * 92 + k * 22, GROUND - 14]], 6); }
  } else {
    for (const [dx, ph] of [[-80, Math.PI], [80, 0]]) { const lift = Math.max(0, Math.sin(step + ph)) * 60; limb(g, [[X + dx, BY + 40], [X + dx, GROUND - 40 - lift - bob * 0.3]], 70, C.fur); ell(g, X + dx, GROUND - 28 - lift - bob * 0.3, 70, 40, C.belly, 14); }
  }
  // head
  const tilt = (o.tilt || 0) * Math.PI / 180, HY = BY - 400;
  g.save(); g.translate(X, HY + 200); g.rotate(tilt); g.translate(-X, -(HY + 200));
  if (o.collar) collar(g, X, HY + 190, 1);
  if (o.tie) { const ty = HY + 250; path(g, [[X - 34, ty], [X + 34, ty], [X + 22, ty + 60], [X + 60, ty + 300], [X, ty + 380], [X - 60, ty + 300], [X - 22, ty + 60]]); g.fillStyle = o.tie; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 16; for (const d of [120, 210, 300]) { g.beginPath(); g.moveTo(X - 40, ty + d); g.lineTo(X + 40, ty + d - 50); g.stroke(); } }
  head(g, X, HY, 1.18, o, C);
  g.restore();
  return c;
}

// a wrapped cat mummy (cute: painted face, two pointy ears)
export function drawMummy(c, o = {}) {
  c.width = 1400; c.height = 2100; const g = c.getContext('2d'); g.clearRect(0, 0, 1400, 2100); const X = 700;
  const pts = [[X - 150, 2060], [X - 190, 1700], [X - 170, 1350], [X - 210, 1150], [X - 200, 960], [X - 120, 900], [X + 120, 900], [X + 200, 960], [X + 210, 1150], [X + 170, 1350], [X + 190, 1700], [X + 150, 2060]];
  for (const sg of [-1, 1]) { path(g, [[X + sg * 190, 980], [X + sg * 200, 760], [X + sg * 60, 920]]); g.fillStyle = '#d8c49a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); }
  path(g, pts); g.fillStyle = '#e0cfa4'; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  g.save(); path(g, pts); g.clip(); g.lineWidth = 12; g.strokeStyle = 'rgba(120,90,50,0.55)';
  for (let y = 1200; y < 2080; y += 60) { g.beginPath(); g.moveTo(X - 250, y + 30); g.lineTo(X + 250, y - 30); g.stroke(); g.beginPath(); g.moveTo(X - 250, y - 30); g.lineTo(X + 250, y + 30); g.stroke(); }
  g.fillStyle = '#c98a3a'; g.fillRect(X - 250, 1180, 500, 40); g.fillStyle = '#2f6fa0'; g.fillRect(X - 250, 1220, 500, 24); g.restore();
  // painted face
  ell(g, X, 1050, 170, 130, '#eed9a8', 12);
  for (const sg of [-1, 1]) { ell(g, X + sg * 65, 1040, 34, 40, '#ffffff', 10); ell(g, X + sg * 65, 1046, 20, 26, '#1c1418', 0); ell(g, X + sg * 58, 1032, 8, 8, '#ffffff', 0); }
  path(g, [[X - 14, 1092], [X + 14, 1092], [X, 1108]]); g.fillStyle = '#f08a8a'; g.fill();
  curve(g, [[X - 28, 1120], [X - 12, 1132], [X, 1118], [X + 12, 1132], [X + 28, 1120]], 7);
  return c;
}

// Bastet: a goddess standing, a cat's head on a woman's body (painted statue colours)
export function drawBastet(c, o = {}) {
  c.width = 1400; c.height = 2100; const g = c.getContext('2d'); g.clearRect(0, 0, 1400, 2100); const X = 700, C = FUR.black;
  // dress
  const dress = [[X - 150, 960], [X + 150, 960], [X + 210, 1500], [X + 230, 2060], [X - 230, 2060], [X - 210, 1500]];
  path(g, dress); g.fillStyle = '#2f9a8a'; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  g.save(); path(g, dress); g.clip(); g.fillStyle = '#e8b830'; for (let y = 1100; y < 2060; y += 130) g.fillRect(X - 260, y, 520, 22); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(X + 60, 900, 260, 1200); g.restore();
  // arms: one holds a sistrum (rattle), the other a basket
  limb(g, [[X - 140, 1010], [X - 250, 1250], [X - 200, 1420]], 54, '#3a3440');
  limb(g, [[X + 140, 1010], [X + 260, 1200], [X + 330, 1080]], 54, '#3a3440');
  g.lineWidth = 16; g.strokeStyle = '#e8b830'; g.beginPath(); g.ellipse(X + 340, 960, 50, 80, 0, 0, 7); g.stroke(); limb(g, [[X + 335, 1040], [X + 330, 1120]], 20, '#e8b830');
  ell(g, X - 200, 1480, 90, 60, '#c98a3a', 14);
  // collar + head
  collar(g, X, 960, 1.05);
  head(g, X, 700, 0.95, {eyes: o.eyes || 'big', earring: true}, C);
  return c;
}

export function drawMouse(c, o = {}) {
  c.width = 1400; c.height = 2100; const g = c.getContext('2d'); g.clearRect(0, 0, 1400, 2100); const X = 700, B = 2065, st = o.step || 0;
  curve(g, [[X + 260, B - 110], [X + 420, B - 160 + Math.sin(st * 2) * 40], [X + 540, B - 90]], 20);
  ell(g, X + 40, B - 170, 260, 160, '#b9b2bf', 18);
  for (const dx of [-120, 60, 180]) ell(g, X + dx, B - 18 - Math.max(0, Math.sin(st + dx)) * 30, 50, 24, '#f4b8c0', 10);
  for (const dx of [-170, -20]) { ell(g, X + dx, B - 400, 110, 110, '#b9b2bf', 16); ell(g, X + dx, B - 400, 66, 66, '#f4b8c0', 0); }
  ell(g, X - 120, B - 230, 150, 130, '#cfc8d4', 16);
  const sh = o.eyes === 'shock';
  for (const dx of [-170, -70]) { ell(g, X + dx, B - 250, 34, 42, '#ffffff', 10); ell(g, X + dx, B - 244, sh ? 9 : 22, sh ? 9 : 28, '#1c1418', 0); if (!sh) ell(g, X + dx - 8, B - 258, 8, 8, '#ffffff', 0); }
  ell(g, X - 250, B - 200, 22, 18, '#f08a9a', 8);
  if (sh) ell(g, X - 150, B - 160, 20, 26, '#7a2a3a', 8);
  return c;
}

export function drawSnake(c, o = {}) {
  c.width = 1400; c.height = 2100; const g = c.getContext('2d'); g.clearRect(0, 0, 1400, 2100); const X = 700, B = 2065, ph = o.wave || 0;
  const pts = []; for (let i = 0; i <= 10; i++) pts.push([X + 450 - i * 80, B - 60 - (i > 7 ? (i - 7) * 170 : 0) + Math.sin(ph + i * 0.9) * 30 * (i < 8)]);
  curve(g, pts, 120, INK); curve(g, pts, 92, '#6fae4a');
  g.lineWidth = 22; g.strokeStyle = '#e8d060'; g.setLineDash([24, 40]); curve(g, pts, 22, '#e8d060'); g.setLineDash([]);
  const hx = pts[10][0] - 40, hy = pts[10][1] - 60;
  ell(g, hx, hy, 140, 105, '#6fae4a', 16);
  const sh = o.eyes === 'shock';
  for (const dx of [-55, 50]) { ell(g, hx + dx, hy - 30, 36, 44, '#ffffff', 10); ell(g, hx + dx, hy - 24, sh ? 9 : 20, sh ? 9 : 28, '#1c1418', 0); if (!sh) ell(g, hx + dx - 8, hy - 38, 8, 8, '#ffffff', 0); }
  curve(g, [[hx - 60, hy + 40], [hx, hy + 60], [hx + 60, hy + 40]], 10);
  if (!sh) curve(g, [[hx, hy + 60], [hx + 4, hy + 120], [hx - 14, hy + 140]], 8, '#d84a5a');
  return c;
}
