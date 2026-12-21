
// ---------- people ----------
const BASE = {apron: null, buttons: false, hat: false, holding: 'none', pockets: false, tie: null, zip: false};
const ALL = [], NAMES = new Map();
const pp = (name, looks, h = 1.7) => { const m = L.person(looks, [0, -50, 0], h); ALL.push(m); NAMES.set(m, name); return m; };
const hedy = pp('hedy', {...BASE, seed: 41, top: '#c4323e', topShade: '#962530', hair: '#2a1c18', face: 'smirk', cap: {type: 'waves', color: '#2a1c18'}, lips: '#c42b3a', lashes: true, pearls: true}, 1.68);
const admiral = pp('admiral', {...BASE, seed: 42, top: '#1f2c4a', topShade: '#16203a', hair: '#d8d4cc', face: 'angry', cap: {type: 'navy', color: '#1f2c4a', top: '#f4f3f6', band: '#1d1a1c', badge: '#e3c34a'}, buttons: true, medals: 6, mustache: '#d8d4cc', belt: '#e3c34a'}, 1.76);
const sailor = pp('sailor', {...BASE, seed: 43, top: '#f4f3f6', topShade: '#cfd2dc', hair: '#6a4a2a', face: 'happy', cap: {type: 'sailor', band: '#1f2c4a'}, collar: '#1f2c4a'}, 1.7);
const george = pp('george', {...BASE, seed: 44, top: '#6a5a44', topShade: '#54473a', hair: '#3a2a1c', face: 'happy', tie: '#2f4a8a', buttons: true}, 1.72);
const director = pp('director', {...BASE, seed: 45, top: '#e8dcc0', topShade: '#cfc2a4', hair: '#2a2420', face: 'happy', cap: {type: 'bowler', color: '#2a2420'}, glasses: true}, 1.7);
const cameraman = pp('cameraman', {...BASE, seed: 46, top: '#3f6fa0', topShade: '#2f5680', hair: '#8a5a2a', face: 'tired', cap: {type: 'sailor', top: '#e0623f', band: '#e0623f'}}, 1.7);
const jammer = pp('jammer', {...BASE, seed: 47, top: '#7a8070', topShade: '#5e6456', hair: '#c8a46a', face: 'shock', cap: {type: 'officer', color: '#7a8070', top: '#7a8070', badge: '#bfc4c8'}}, 1.7);
const place = (m, o, p) => { m.position.set(o[0] + p[0], o[1] + p[1] + m.geometry.parameters.height * m.scale.y / 2, o[2] + p[2]); m.visible = true; };
const MOVERS = [];

// ---------- A: the Navy office, 1942 ----------
const A = [0, 0, 0];
plane(A, 12, 10, M_WOOD, 0);
mesh(scene, new THREE.CircleGeometry(1.6, 40), M_RUG, V(A, [0, 0.012, -0.4]), [-PI / 2, 0, 0], false).scale.set(1.4, 1, 1);
wall(A, 12, 3.6, M_NAVYW, [0, 1.8, -3.2]); wall(A, 10, 3.6, M_NAVYW, [-4.5, 1.8, 1.5], PI / 2); wall(A, 10, 3.6, M_NAVYW, [4.5, 1.8, 1.5], -PI / 2);
const DESK_A = P.table(scene, V(A, [0.9, 0, -1.9]), 1.8, 0.85, 0.78, '#6a3e22');
rb(scene, 1.7, 0.66, 0.06, M_DWOOD, V(A, [0.9, 0.42, -1.5]), 0.01);              // desk front panel
P.lamp(scene, V(A, [1.6, 0.8, -2.1]), '#2f6b4a'); P.phone(scene, V(A, [0.25, 0.8, -2.05]), 0.3); P.papers(scene, V(A, [1.25, 0.8, -1.9]), 6);
const MUG = grp(scene, V(A, [0.55, 0.8, -1.75])); cyl(MUG, 0.05, 0.045, 0.11, mat('mug', {color: '#f6f1e6'}), [0, 0.055, 0], [0, 0, 0], 14); panel(MUG, sign([['NO', '#cf3b2c', 120]], {w: 128, h: 128, bg: '#f6f1e6', border: false}), 0.07, 0.07, [0, 0.06, 0.051]);
// in-tray "REJECTED", piled high
const TRAY = grp(scene, V(A, [0.0, 0.8, -1.95])); rb(TRAY, 0.36, 0.06, 0.28, mat('tray', {color: '#8a8f78'}), [0, 0.03, 0], 0.01);
for (let i = 0; i < 9; i++) rb(TRAY, 0.3, 0.012, 0.22, mat('paperW', {color: '#f6efdc'}), [0.01 * Math.sin(i * 3), 0.07 + i * 0.016, 0], 0.003).rotation.y = 0.12 * Math.sin(i * 7);
panel(TRAY, sign([['REJECTED', '#cf3b2c', 80]], {w: 384, h: 96, bg: '#f6efdc', size: 80, border: false}), 0.34, 0.08, [0, 0.03, 0.142]);
// flags, a ship painting, a globe, a filing cabinet, a ship model
P.flagpole(scene, V(A, [2.3, 0, -2.8]), 2.4, tex(256, 160, (g, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b8323a'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#2a3a6a'; g.fillRect(0, 0, w * 0.42, h * 0.54); g.fillStyle = '#ffffff'; for (let i = 0; i < 20; i++) g.fillRect(8 + (i % 5) * 20, 8 + Math.floor(i / 5) * 20, 6, 6); }));
const PAINT_A = grp(scene, V(A, [-0.6, 2.05, -3.15]));
rb(PAINT_A, 1.5, 0.95, 0.05, mat('frame', {color: '#c9a24a'}), [0, 0, 0], 0.02);
panel(PAINT_A, tex(384, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2c58a'); gr.addColorStop(0.6, '#e88a5a'); gr.addColorStop(0.61, '#2f6f9a'); gr.addColorStop(1, '#1f4f7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#4a4e56'; g.beginPath(); g.moveTo(60, 150); g.lineTo(320, 150); g.lineTo(300, 175); g.lineTo(80, 175); g.fill(); g.fillRect(150, 115, 70, 36); g.fillRect(175, 85, 16, 30); g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(300, 70, 26, 0, 7); g.fill(); }), 1.36, 0.82, [0, 0, 0.03]);
P.clock(scene, V(A, [1.5, 2.4, -3.15]), [0, 0, 0]);
P.cabinet(scene, V(A, [-2.6, 0, -2.8]), 0); P.cabinet(scene, V(A, [-2.05, 0, -2.8]), 0);
panel(scene, sign([['NO', '#2a2320', 90]], {w: 256, h: 128, bg: '#f3e9cf', size: 90}), 0.3, 0.15, V(A, [-2.6, 1.1, -2.49]));
panel(scene, sign([['NEVER', '#2a2320', 70]], {w: 256, h: 128, bg: '#f3e9cf', size: 70}), 0.3, 0.15, V(A, [-2.05, 1.1, -2.49]));
const GLOBE = grp(scene, V(A, [-2.35, 1.3, -2.8])); cyl(GLOBE, 0.12, 0.15, 0.04, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0, 0.02, 0], [0, 0, 0], 12);
const GLOBE_B = ball(GLOBE, 0.2, paint({map: tex(256, 128, (g, w, h) => { g.fillStyle = '#5a9ac4'; g.fillRect(0, 0, w, h); g.fillStyle = '#8ab86a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd() * w, 20 + rnd() * 90, 12 + rnd() * 26, 8 + rnd() * 20, rnd(), 0, 7); g.fill(); } })}), [0, 0.26, 0], 20);
P.tickers.push(t => { GLOBE_B.rotation.y = t * 0.6; });
P.ship(scene, V(A, [1.0, 1.66, -3.0]), 0.09, '#8d969c');                     // little ship model on the shelf
rb(scene, 1.0, 0.04, 0.25, M_DWOOD, V(A, [1.0, 1.62, -3.05]), 0.01);
P.plant(scene, V(A, [-3.6, 0, -2.6]), 1.3); P.plant(scene, V(A, [3.4, 0, -2.6]), 1.1); P.window_(scene, V(A, [3.5, 1.8, -3.15]), 1.0, 1.2, [0, 0, 0], '#9fc8e8');
// the crate with the "secret weapon" (front panel falls open), the grand piano inside
const CRATE = grp(scene, V(A, [-0.55, 0, -0.3]), [0, 0, 0], 0.72);
const cw = mat('crate', {color: '#b5844f'});
rb(CRATE, 1.9, 0.05, 1.7, cw, [0, 0.025, 0], 0.01);                                    // floor board
const CR_BACK = rb(CRATE, 1.9, 1.6, 0.05, cw, [0, 0.8, -0.85], 0.01);
const CR_L = rb(CRATE, 0.05, 1.6, 1.7, cw, [-0.95, 0.8, 0], 0.01), CR_R = rb(CRATE, 0.05, 1.6, 1.7, cw, [0.95, 0.8, 0], 0.01);
const CR_TOP = rb(CRATE, 1.9, 0.05, 1.7, cw, [0, 1.62, 0], 0.01);
const CR_FRONT = grp(CRATE, [0, 0.0, 0.85]);                                           // hinge at the bottom edge
rb(CR_FRONT, 1.9, 1.6, 0.05, cw, [0, 0.8, 0], 0.01);
panel(CR_FRONT, sign([['TOP SECRET', '#cf3b2c', 90], ['WEAPON', '#2a2320', 100]], {w: 512, h: 288, bg: '#e8c890', size: 90}), 1.4, 0.8, [0, 0.95, 0.03]);
for (const y of [0.25, 1.4]) rb(CR_FRONT, 1.9, 0.1, 0.03, mat('crateS', {color: '#8a5a32'}), [0, y, 0.035], 0.01);
const PIANO_A = grandPiano(scene, V(A, [-0.55, 0, -0.2]), 0.66, 0.0);
const crate = (open, lift = 0) => { CR_FRONT.rotation.x = open * PI / 2; CR_TOP.position.y = 1.62 + lift; CR_TOP.visible = lift < 2; for (const m of [CR_L, CR_R, CR_BACK]) m.visible = true; };
// the big stamp in the admiral's hand area and the stamp prints on the desk
const STAMP_A = stampTool(scene, V(A, [0.7, 0.81, -2.1]), 1.0);
const PRINTS = []; for (let i = 0; i < 6; i++) { const d = decal(inkNo, 0.26, 0.13); d.rotation.x = -PI / 2; PRINTS.push(d); }
const PRINT_SPOTS = [[0.9, -1.58, 0.1], [1.35, -1.62, -0.3], [0.75, -1.55, 0.4], [0.45, -1.5, -0.1], [1.2, -2.15, 0.25], [0.85, -2.12, -0.35]];
const showPrints = n => PRINTS.forEach((d, i) => { if (i < n) { const [x, z, r] = PRINT_SPOTS[i]; d.position.set(...V(A, [x, 0.813 + i * 0.001, z])); d.rotation.z = r; } else d.position.y = HIDE; });
// the patent and the piano plan on the desk
const PATENT_A = panel(scene, patentTex, 0.34, 0.42, V(A, [0.9, 0.81, -1.75]), [-PI / 2, 0, 0.1]);
const PLAN_A = panel(scene, pianoPlanTex, 0.48, 0.36, V(A, [0.95, 1.2, -1.55]), [0, 0, 0]);
const TORP_A = torpedo(scene, V(A, [0.9, 0.9, -1.85]), 0.35);
const TINYP = grandPiano(TORP_A, [0.05, -0.12, 0.0], 0.5, 0.0);                         // a piano bursting out of the model torpedo
const SHH = decal(tex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = FONT(80); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#2a2320'; g.strokeText('SHH...', w / 2, h / 2); g.fillStyle = '#ffffff'; g.fillText('SHH...', w / 2, h / 2); }), 0.7, 0.35);
MOVERS.push(() => { hideAt(PATENT_A, PLAN_A, TORP_A, SHH); showPrints(0); STAMP_A.position.set(...V(A, STAMP_REST)); STAMP_A.rotation.set(0, 0, 0); STAMP_A.scale.setScalar(1); crate(0); });
const STAMP_REST = [0.7, 0.81, -2.1];
const stampAnim = (t, hit, from = [0.9, 1.35, -1.58], to = [0.9, 0.81, -1.58]) => {
  if (t < hit - 0.5) { STAMP_A.position.set(...V(A, STAMP_REST)); return; }
  if (t < hit - 0.25) { STAMP_A.position.set(...V(A, mix(STAMP_REST, from, smooth(at(t, hit - 0.5, hit - 0.25))))); return; }
  const up = t < hit ? 1 - Math.pow(at(t, hit - 0.25, hit), 2) : 0.08 * Math.max(0, 1 - (t - hit) * 4);
  STAMP_A.position.set(...V(A, mix(to, from, up))); };

// ---------- B: the Hollywood film set, by day ----------
const B = [300, 0, 0];
plane(B, 14, 12, M_SFLOOR, 0);
wall(B, 14, 6, M_CURT, [0, 3, -4]);
const BACKDROP = panel(scene, tex(512, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb0c8'); gr.addColorStop(1, '#ffe0a0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.7, 2 + rnd() * 3, 0, 7); g.fill(); } g.fillStyle = '#3a8a5a'; for (let x = 20; x < w; x += 70) { g.fillRect(x, h * 0.55, 8, h * 0.45); g.beginPath(); g.ellipse(x + 4, h * 0.55, 40, 14, 0.3, 0, 7); g.fill(); } }), 5.5, 3.6, V(B, [0, 1.8, -3.6]));
const SIGN_B = panel(scene, sign([['STAGE 7', '#ffffff', 90], ['QUIET! ROLLING', '#ffe14a', 56]], {w: 512, h: 256, bg: '#7a2a2a', size: 90}), 1.2, 0.6, V(B, [-2.5, 2.8, -3.5]));
// spotlights on stands, a movie camera on a tripod, a director's chair, a clapperboard, a boom mic
function spot(o, p, ry) { const g = grp(scene, V(o, p), [0, ry, 0]); for (const a of [0, 2.1, 4.2]) { const l = cyl(g, 0.02, 0.02, 1.0, mat('tri', {color: '#2a2a2e'}), [Math.sin(a) * 0.2, 0.45, Math.cos(a) * 0.2], [Math.cos(a) * 0.4, 0, -Math.sin(a) * 0.4], 6); }
  cyl(g, 0.025, 0.025, 1.3, mat('tri', {}), [0, 1.3, 0], [0, 0, 0], 6); const head = grp(g, [0, 2.0, 0]); cyl(head, 0.22, 0.16, 0.4, mat('spotB', {color: '#2a2a2e'}), [0, 0, 0], [PI / 2, 0, 0], 16);
  cyl(head, 0.2, 0.2, 0.02, glow('#fff2c8', 1.4), [0, 0, 0.21], [PI / 2, 0, 0], 16); head.rotation.x = 0.35; return g; }
spot(B, [-2.0, 0, 0.2], 0.9); spot(B, [2.2, 0, 0.4], -0.9); spot(B, [-3.0, 0, -2.2], 0.6);
const CAM_B = grp(scene, V(B, [1.3, 0, 1.0]), [0, -0.5, 0]);
for (const a of [0, 2.1, 4.2]) cyl(CAM_B, 0.025, 0.02, 1.2, mat('tri', {}), [Math.sin(a) * 0.25, 0.55, Math.cos(a) * 0.25], [Math.cos(a) * 0.45, 0, -Math.sin(a) * 0.45], 6);
rb(CAM_B, 0.45, 0.35, 0.3, mat('camB', {color: '#2a2a2e'}), [0, 1.3, 0], 0.04); cyl(CAM_B, 0.08, 0.1, 0.3, mat('camL', {color: '#1a1a1e'}), [0, 1.3, -0.28], [PI / 2, 0, 0], 14);
const REELS = []; for (const z of [-0.08, 0.12]) { const r = cyl(CAM_B, 0.16, 0.16, 0.06, mat('reel', {color: '#3a3a40'}), [0, 1.62, z], [0, 0, PI / 2], 18); REELS.push(r); }
P.tickers.push(t => REELS.forEach(r => { r.rotation.x = t * 4; }));
const CHAIR_B = grp(scene, V(B, [-1.4, 0, 1.2]), [0, 0.6, 0]);
for (const x of [-0.22, 0.22]) for (const z of [-0.2, 0.2]) cyl(CHAIR_B, 0.02, 0.02, 0.5, mat('chairW', {color: '#c9a062'}), [x, 0.25, z], [z > 0 ? 0.25 : -0.25, 0, 0], 6);
rb(CHAIR_B, 0.5, 0.03, 0.4, mat('canvas', {color: '#3a2a2a'}), [0, 0.5, 0], 0.01);
panel(CHAIR_B, sign([['HEDY', '#ffffff', 110]], {w: 256, h: 96, bg: '#3a2a2a', size: 110, border: false}), 0.5, 0.2, [0, 0.82, -0.2], [0, PI, 0]);
rb(CHAIR_B, 0.5, 0.22, 0.02, mat('canvas', {}), [0, 0.82, -0.205], 0.01);
const CLAP = grp(scene, V(B, [0.2, HIDE, 0])); rb(CLAP, 0.34, 0.24, 0.02, mat('clapB', {color: '#1d1a20'}), [0, 0, 0], 0.01);
panel(CLAP, sign([['SCENE 41', '#ffffff', 60], ['TAKE 1', '#ffffff', 60]], {w: 256, h: 192, bg: '#1d1a20', size: 60, border: false}), 0.3, 0.2, [0, -0.01, 0.012]);
const CLAP_TOP = grp(CLAP, [-0.17, 0.12, 0]); rb(CLAP_TOP, 0.34, 0.05, 0.02, paint({map: tex(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#1d1a20'; g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 32, 0); g.lineTo(i * 32 + 16, h); g.lineTo(i * 32 - 16, h); g.fill(); } })}), [0.17, 0.025, 0], 0.005);
MOVERS.push(() => { CLAP.position.y = HIDE; });
const BOOM = grp(scene, V(B, [2.6, 0, -1.0])); cyl(BOOM, 0.02, 0.02, 2.4, mat('tri', {}), [0, 1.2, 0], [0, 0, 0], 6); cyl(BOOM, 0.015, 0.015, 2.0, mat('tri', {}), [-0.95, 2.35, 0], [0, 0, 1.3], 6);
cyl(BOOM, 0.06, 0.06, 0.3, mat('mic', {color: '#5a5a60'}), [-1.9, 2.15, 0], [0, 0, PI / 2], 10);
const STARS_B = []; for (let i = 0; i < 6; i++) { const s = decal(sparkleTex, 0.2, 0.2); STARS_B.push(s); }

// ---------- C: Hedy's study, by night ----------
const C = [600, 0, 0];
plane(C, 12, 10, M_DWOOD, 0);
mesh(scene, new THREE.CircleGeometry(1.5, 40), M_RUG, V(C, [0.2, 0.012, -0.6]), [-PI / 2, 0, 0], false).scale.set(1.3, 1, 1);
wall(C, 12, 3.6, M_NIGHTW, [0, 1.8, -3.0]); wall(C, 10, 3.6, M_NIGHTW, [-4.2, 1.8, 1.5], PI / 2); wall(C, 10, 3.6, M_NIGHTW, [4.2, 1.8, 1.5], -PI / 2);
P.window_(scene, V(C, [-1.6, 1.9, -2.95]), 1.3, 1.4, [0, 0, 0], '#1c2a5a');
const MOON = ball(scene, 0.16, glow('#fff3c8', 1.3), V(C, [-1.3, 2.25, -3.05]), 16);
for (let i = 0; i < 7; i++) ball(scene, 0.015, glow('#ffffff', 1.4), V(C, [-2.1 + (i * 0.37) % 1.1, 1.4 + (i * 0.53) % 0.9, -3.03]), 6);
// drafting table with blueprints, a lamp, a teacup, a clock at 3
const DRAFT_C = grp(scene, V(C, [0.6, 0, -1.9]));
for (const x of [-0.6, 0.6]) rb(DRAFT_C, 0.06, 0.9, 0.06, mat('dtLeg', {color: '#5a3a24'}), [x, 0.45, 0], 0.01);
const BOARD = grp(DRAFT_C, [0, 0.92, 0.05], [-0.45, 0, 0]); rb(BOARD, 1.4, 0.04, 0.9, mat('board', {color: '#e8e0d0'}), [0, 0, 0], 0.01);
panel(BOARD, blueprintTex, 1.1, 0.7, [0, 0.025, 0], [-PI / 2, 0, 0]);
P.lamp(scene, V(C, [1.4, 0, -2.3]), '#b8323a').scale.setScalar(4.2);
P.teacup(scene, V(C, [-0.35, 0.78, -1.65]), 1.1);
const SIDE_C = P.table(scene, V(C, [-0.35, 0, -1.75]), 0.6, 0.5, 0.75, '#6a3e22');
const CLOCK_C = P.clock(scene, V(C, [0.6, 2.45, -2.95]), [0, 0, 0]);
for (let i = 0; i < 5; i++) { const pin = panel(scene, blueprintTex, 0.5, 0.36, V(C, [1.9 + (i % 2) * 0.55, 1.4 + Math.floor(i / 2) * 0.42, -2.97]), [0, 0, (i - 2) * 0.06]); }
P.books(scene, V(C, [-0.5, 0.78, -1.9]), 4); P.plant(scene, V(C, [-3.4, 0, -2.4]), 1.2);
const PLAYER = playerPiano(scene, V(C, [-2.4, 0, -2.45]), 1.0, 0.0);
// a toy frog that jumps on the side table ("Jump.")
const FROG = grp(scene, V(C, [-0.2, 0.78, -1.6])); { const fg = mat('frog', {color: '#5fb04a'}); const b = ball(FROG, 0.06, fg, [0, 0.05, 0], 14); b.scale.set(1.2, 0.8, 1); for (const z of [-0.03, 0.03]) { ball(FROG, 0.022, mat('frogE', {color: '#ffffff'}), [0.03, 0.1, z], 8); ball(FROG, 0.011, mat('ink', {color: '#2a2320'}), [0.045, 0.1, z], 6); } }
const BULB = decal(bulbTex, 0.45, 0.45);
const PATENT_C = panel(scene, patentTex, 0.48, 0.6, [0, HIDE, 0]);
const SEAL = decal(tex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#c9a24a'; g.beginPath(); for (let k = 0; k < 24; k++) { const a = k * PI / 12, r = k % 2 ? 100 : 124; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.fill(); g.fillStyle = '#b8323a'; g.beginPath(); g.arc(128, 128, 80, 0, 7); g.fill(); g.font = FONT(46); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText('1942', 128, 145); }), 0.22, 0.22);
const HAND_ROLL = grp(scene, [0, HIDE, 0]); cyl(HAND_ROLL, 0.05, 0.05, 0.4, mat('rollP', {color: '#efe4c8'}), [0, 0, 0], [0, 0, PI / 2], 14); for (const x of [-0.21, 0.21]) cyl(HAND_ROLL, 0.06, 0.06, 0.02, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [x, 0, 0], [0, 0, PI / 2], 14);
const NOTES = []; for (let i = 0; i < 8; i++) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), tmat(noteTex)); n.position.y = HIDE; n.layers.set(2); scene.add(n); NOTES.push(n); }
MOVERS.push(() => { hideAt(BULB, PATENT_C, SEAL, HAND_ROLL, ...NOTES); FROG.position.set(...V(C, [-0.2, 0.78, -1.6])); FROG.rotation.set(0, 0, 0); });
const notes = (t, o, spread = 0.8, rise = 1.0, n = 8) => NOTES.forEach((m, i) => { if (i >= n) return; const q = (t * 0.6 + i / n) % 1; m.position.set(o[0] + Math.sin(i * 2.3 + t) * spread * 0.5, o[1] + q * rise, o[2] + Math.cos(i * 1.7) * 0.2); m.material.opacity = Math.sin(q * PI); m.rotation.z = 0.3 * Math.sin(t * 3 + i); m.quaternion.copy(camera.quaternion); });

// ---------- D: the sea ----------
const D = [900, 0, 0];
const SEA = plane(D, 80, 80, M_SEA, 0); P.tickers.push(t => { seaTex.offset.set(t * 0.02, t * 0.012); });
for (let i = 0; i < 8; i++) P.cloud(scene, V(D, [-20 + i * 6, 8 + (i % 3), -25 - (i % 2) * 6]), 1.6);
const GULLS = []; for (let i = 0; i < 3; i++) GULLS.push(P.gull(scene, V(D, [i * 2, 4, -4]), 0.45, i));
const SHIP_D = P.ship(scene, V(D, [-4.5, 0, -2.0]), 1.0, '#8d969c');
const ROLLBOX_S = rollBox(SHIP_D, [-1.6, 0.65, 0.35], 1.0, 0);
const ENEMY = P.ship(scene, V(D, [5.5, 0, -6.0]), 1.0, '#6a6e66'); ENEMY.rotation.y = PI;
const DISH = grp(ENEMY, [-0.3, 2.3, 0]); cyl(DISH, 0.04, 0.04, 0.9, mat('ant', {color: '#2a2a2e'}), [0, 0, 0], [0, 0, 0], 6);
const DISH_H = grp(DISH, [0, 0.55, 0]); cyl(DISH_H, 0.6, 0.1, 0.25, mat('dish', {color: '#c8ccd0', metalness: 0.3, roughness: 0.4}), [0, 0, 0], [PI / 2, 0, 0], 20); ball(DISH_H, 0.06, glow('#ff5a4a', 1.2), [0, 0, 0.3], 8);
const TORP_D = torpedo(scene, V(D, [0, HIDE, 0]), 1.0);
const TARGET = grp(scene, V(D, [8.9, 0, -1.0])); rb(TARGET, 1.6, 0.4, 1.0, mat('barge', {color: '#8a5a32'}), [0, 0.15, 0], 0.05);
const TGT_BOARD = panel(TARGET, tex(256, 256, (g, w, h) => { for (let r = 5; r > 0; r--) { g.fillStyle = r % 2 ? '#cf3b2c' : '#ffffff'; g.beginPath(); g.arc(128, 128, r * 24, 0, 7); g.fill(); } }), 1.0, 1.0, [0, 0.9, 0.0], [0, -PI / 2, 0]);
rb(TARGET, 0.05, 0.6, 0.05, mat('ant', {}), [0.02, 0.6, 0], 0.01);
const RINGS = []; for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 40), new THREE.MeshBasicMaterial({color: '#7fe0ff', transparent: true, toneMapped: false})); r.position.y = HIDE; r.layers.set(2); scene.add(r); RINGS.push(r); }
const ZAPS = []; for (let i = 0; i < 4; i++) { const z = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), tmat(zapTex)); z.position.y = HIDE; z.layers.set(2); scene.add(z); ZAPS.push(z); }
const QS = []; for (let i = 0; i < 4; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), tmat(qTex)); q.position.y = HIDE; q.layers.set(2); scene.add(q); QS.push(q); }
const SPLASH = []; for (let i = 0; i < 14; i++) SPLASH.push(ball(scene, 0.09, mat('foam', {color: '#ffffff'}), [0, HIDE, 0], 8));
MOVERS.push(() => { hideAt(TORP_D, ...RINGS, ...ZAPS, ...QS, ...SPLASH); TORP_D.rotation.set(0, 0, 0); TORP_D.userData.shades.visible = false; TORP_D.userData.mini.visible = false; DISH_H.rotation.set(0, 0, 0); });
// radio rings travelling from a to b (u: 0..1 phase), colour per ring
const rings = (t, a, b, colour, n = 5, speed = 1.2) => RINGS.forEach((r, i) => { if (i >= n) { r.position.y = HIDE; return; } const q = (t * speed + i / n) % 1; r.position.set(...mix(a, b, q)); r.lookAt(...b); r.material.color.set(Array.isArray(colour) ? colour[i % colour.length] : colour); r.material.opacity = Math.sin(q * PI) * 0.9; r.scale.setScalar(0.6 + q * 0.6); });
const splash = (t, t0, o) => SPLASH.forEach((s, i) => { const dt = t - t0; if (dt < 0 || dt > 0.9) { s.position.y = HIDE; return; } const a = i * 2.4, v = 1.5 + (i % 4) * 0.4; s.position.set(o[0] + Math.cos(a) * dt * 0.9, o[1] + v * dt - 4.9 * dt * dt, o[2] + Math.sin(a) * dt * 0.9); if (s.position.y < o[1] - 0.05) s.position.y = HIDE; });

// ---------- E: the blueprint space (how it works) ----------
const E = [1200, 0, 0];
plane(E, 40, 40, M_GRID, 0);
const EO = V(E, [0, 1.2, 0]);
const BOX_SHIP = grp(scene, V(E, [0, 3.35, 0])); P.ship(BOX_SHIP, [0, 0, 0], 0.22, '#8d969c');
const BOX_TORP = torpedo(scene, V(E, [0, 2.45, 0]), 0.85);
const STRIP_S = freqStrip(scene, V(E, [0, 4.05, 0]), 12, 2.2, '#ffe14a'), STRIP_T = freqStrip(scene, V(E, [0, 2.95, 0]), 12, 2.2, '#ff8a4a');
const XS = decal(noTex, 0.6, 0.6);
const MBOX = []; for (const x of [-1.6, 1.6]) { const g = grp(scene, V(E, [x, HIDE, 0])); rb(g, 0.7, 0.45, 0.45, mat('mbox', {color: '#c9a24a'}), [0, 0.22, 0], 0.05); const roll = panel(g, rollTex, 0.5, 0.25, [0, 0.25, 0.228]); roll.material.map = rollTex.clone(); roll.material.map.needsUpdate = true; roll.material.map.repeat.set(1, 0.25); cyl(g, 0.02, 0.02, 0.4, mat('brassP', {color: '#d9b44a', metalness: 0.5, roughness: 0.3}), [0.4, 0.3, 0], [0, 0, PI / 2], 8); g.userData.roll = roll.material.map; MBOX.push(g); }
// an 88-key keyboard with a frequency band above it
const KB = grp(scene, V(E, [0, HIDE, 0]));
{ const kw = mat('keyW', {color: '#f6f2ea'}), kb = mat('pianoB', {color: '#1d1a20'}); rb(KB, 4.6, 0.1, 0.6, kb, [0, 0, 0], 0.02);
  for (let i = 0; i < 52; i++) rb(KB, 4.4 / 52 * 0.9, 0.06, 0.5, kw, [-2.2 + (i + 0.5) * 4.4 / 52, 0.07, 0.02], 0.005);
  for (let i = 0; i < 51; i++) if ([0, 2, 3, 5, 6].includes((i + 5) % 7)) rb(KB, 4.4 / 52 * 0.55, 0.06, 0.3, kb, [-2.2 + (i + 1) * 4.4 / 52, 0.12, -0.08], 0.005); }
const KB_STRIP = freqStrip(scene, V(E, [0, HIDE, 0]), 22, 4.4, '#ffe14a'), KB_STRIP2 = freqStrip(scene, V(E, [0, HIDE, 0]), 22, 4.4, '#ff8a4a');
const KEYLIT = rb(scene, 4.4 / 52 * 0.9, 0.02, 0.5, glow('#ffe14a', 1.3), [0, HIDE, 0], 0.005);
// Bluetooth: a phone and earbuds, a 79-channel strip
const PHONE = grp(scene, V(E, [-1.3, HIDE, 0])); rb(PHONE, 0.75, 1.45, 0.08, mat('phoneB', {color: '#1d1a20'}), [0, 0.73, 0], 0.1);
panel(PHONE, tex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#4a8ad8'); gr.addColorStop(1, '#9a5ad8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = FONT(44); g.textAlign = 'center'; g.fillText('♪ NOW', w / 2, 220); g.fillText('PLAYING', w / 2, 280); g.fillRect(40, 360, 176, 10); }), 0.66, 1.3, [0, 0.73, 0.045], [0, 0, 0], true);
const BUDS = grp(scene, V(E, [1.3, HIDE, 0])); for (const x of [-0.25, 0.25]) { ball(BUDS, 0.16, mat('bud', {color: '#f6f6f8'}), [x, 0.5, 0], 16); cyl(BUDS, 0.05, 0.05, 0.35, mat('bud', {}), [x, 0.25, 0], [0, 0, 0], 10); }
const BT_STRIP = freqStrip(scene, V(E, [0, HIDE, 0]), 40, 4.0, '#7fe0ff');
MOVERS.push(() => { hideAt(XS, KB, KB_STRIP, KB_STRIP2, KEYLIT, PHONE, BUDS, BT_STRIP, ...MBOX); BOX_SHIP.position.y = 3.35; BOX_TORP.position.y = 2.45; STRIP_S.position.y = 4.05; STRIP_T.position.y = 2.95; });

// ---------- F: the award stage, 1997 ----------
const F = [1500, 0, 0];
plane(F, 14, 12, M_DWOOD, 0); wall(F, 14, 6, M_CURT, [0, 3, -3.5]);
rb(scene, 6, 0.4, 2.6, mat('stageB', {color: '#3a2430'}), V(F, [0, 0.2, -1.8]), 0.03);
const POD = grp(scene, V(F, [0.8, 0.4, -1.4])); rb(POD, 0.7, 1.1, 0.5, mat('pod', {color: '#6a3e22'}), [0, 0.55, 0], 0.04);
panel(POD, sign([['PIONEER', '#ffe14a', 70], ['AWARD', '#ffffff', 70], ['1997', '#ffe14a', 70]], {w: 256, h: 256, bg: '#6a3e22', size: 70, border: false}), 0.5, 0.5, [0, 0.6, 0.255]);
const TROPHY = grp(scene, V(F, [0.8, 1.5, -1.45])); { const gd = mat('gold', {color: '#e3c34a', metalness: 0.6, roughness: 0.25}); rb(TROPHY, 0.24, 0.08, 0.18, mat('pod', {}), [0, 0.04, 0], 0.01); cyl(TROPHY, 0.03, 0.05, 0.25, gd, [0, 0.2, 0], [0, 0, 0], 10); cyl(TROPHY, 0.14, 0.06, 0.2, gd, [0, 0.42, 0], [0, 0, 0], 16); for (const x of [-0.16, 0.16]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 16, PI), gd); h.position.set(x, 0.44, 0); h.rotation.z = x > 0 ? -PI / 2 : PI / 2; TROPHY.add(h); } }
const EASEL = grp(scene, V(F, [-1.0, 0.4, -1.6])); for (const x of [-0.35, 0.35]) cyl(EASEL, 0.025, 0.025, 1.9, mat('chairW', {color: '#c9a062'}), [x, 0.9, 0], [0, 0, x > 0 ? -0.12 : 0.12], 6);
rb(EASEL, 1.0, 0.05, 0.1, mat('chairW', {}), [0, 0.7, 0.06], 0.01); rb(EASEL, 1.0, 1.25, 0.05, mat('frame', {color: '#c9a24a'}), [0, 1.35, 0.08], 0.02);
const PORTRAIT = panel(EASEL, (() => { const c = document.createElement('canvas'); c.width = 640; c.height = 800; const g = c.getContext('2d'); g.fillStyle = '#e8b0b8'; g.fillRect(0, 0, 640, 800); g.drawImage(hedy.userData.canvas, 380, 420, 640, 800, 0, 0, 640, 800); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), 0.88, 1.1, [0, 1.35, 0.11]);
const CONF = []; for (let i = 0; i < 24; i++) { const c = rb(scene, 0.05, 0.005, 0.08, mat('conf' + (i % 4), {color: ['#ffe14a', '#cf3b2c', '#7fe0ff', '#ffffff'][i % 4]}), [0, HIDE, 0], 0.002); CONF.push(c); }
const SPOT_F = ball(scene, 0.25, glow('#fff2c8', 1.4), V(F, [0, 4.5, 1.0]), 12);
MOVERS.push(() => { hideAt(...CONF); });
const confetti = (t, t0, o) => CONF.forEach((c, i) => { const dt = t - t0; if (dt < 0) { c.position.y = HIDE; return; } const y = o[1] + 2.2 - ((dt * (0.5 + (i % 5) * 0.08) + i * 0.13) % 2.2); c.position.set(o[0] + Math.sin(i * 7.1) * 1.6 + Math.sin(t * 2 + i) * 0.1, y, o[2] + Math.cos(i * 3.3) * 0.6); c.rotation.set(t * 3 + i, t * 2, i); });

function hideAll() { ALL.forEach(m => { m.position.y = -50; }); MOVERS.forEach(f => f()); }
