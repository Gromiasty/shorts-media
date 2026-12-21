// Scene QA for cartoon Shorts: collisions, camera and framing, checked on every draft frame without rendering.
// Loaded by qa_scene.mjs into the kit page once the scene is READY. Needs nothing from the scene itself:
// qa_scene.mjs adds window.CARTOON.clip (shots, world, run, people) to the kit's play() when it serves look.js.
// Optional, set by a scene:
//   window.NAMES  = Map(person mesh -> name)              names in the report
//   window.QA_ALLOW = [{match: 'regex', why: 'reason'}]   known exceptions (guideline 2c: every exception has a reason)
//   window.QA_IGNORE = [object3D, ...]                    meshes (and children) left out of every test (glows, helpers)
//   window.QA_ZONES = {...}                               override the screen zones below
import * as THREE from 'three';

const ZONES = {
  ui: [[0, 0, 1, 0.07, 'pasek u góry'], [0, 0.8, 1, 1, 'tytuł/opis na dole'], [0.86, 0.4, 1, 0.85, 'przyciski z prawej']],   // x0, y0, x1, y1 from top-left, 0..1
  captions: [0.585, 0.725],                                                                                              // karaoke band (60% of the height, up to 2 lines)
};
const FLAT = new Set(['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry']);
const BOXY = new Set(['BoxGeometry', 'RoundedBoxGeometry']);
const v3 = () => new THREE.Vector3();
const fmt = v => v.toArray().map(x => x.toFixed(2)).join(',');

export async function run({step = 1 / 15, from = 0, to = Infinity} = {}) {
  const C = window.CARTOON, clip = C.clip; if (!clip) throw new Error('no CARTOON.clip: run through qa_scene.mjs');
  const {scene, camera} = C, {shots, world, people} = clip, seconds = Math.min(clip.seconds, to);
  const zones = Object.assign({}, ZONES, window.QA_ZONES || {});
  const names = window.NAMES instanceof Map ? window.NAMES : new Map();
  const ignored = new Set(); (window.QA_IGNORE || []).forEach(o => o && o.traverse(m => ignored.add(m)));
  const pname = p => names.get(p) || p.name || ('postać' + people.indexOf(p));
  const label = m => { let n = m.name; for (let p = m.parent; !n && p && p !== scene; p = p.parent) n = p.name;
    const b = new THREE.Box3().setFromObject(m); return (n ? n + ':' : '') + m.geometry.type.replace('Geometry', '') + '@' + fmt(b.getCenter(v3())); };
  const ray = new THREE.Raycaster(), issues = [], last = new Map();
  const add = (t, shot, sev, kind, text) => issues.push({t, shot, sev, kind, text});

  // ---- geometry helpers ----
  const lbox = m => { const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox; };
  const inv = new Map(); const invOf = m => { let i = inv.get(m); if (!i) { i = m.matrixWorld.clone().invert(); inv.set(m, i); } return i; };
  const scaleOf = m => { const s = m.getWorldScale(v3()); return Math.min(Math.abs(s.x), Math.abs(s.y), Math.abs(s.z)) || 1; };
  // is a world point inside a solid mesh (1 cm margin)? boxes by their own box, other solids by counting crossings of a ray
  function inside(m, p, margin = 0.01) {
    const l = p.clone().applyMatrix4(invOf(m)), b = lbox(m).clone(), k = margin / scaleOf(m);
    b.min.addScalar(k); b.max.subScalar(k); if (b.isEmpty() || !b.containsPoint(l)) return false;
    const gt = m.geometry.type; if (BOXY.has(gt)) return true;
    if (gt === 'CylinderGeometry' && m.geometry.parameters.openEnded) return false;
    const side = m.material.side; m.material.side = THREE.DoubleSide;
    let n = 0; for (const d of [new THREE.Vector3(1, 0.013, 0.007), new THREE.Vector3(-0.011, 1, 0.017)]) {
      ray.set(p, d.normalize()); ray.far = Infinity; const hits = []; m.raycast(ray, hits); n += hits.length % 2; }
    m.material.side = side; return n === 2;        // two rays must agree (open shells and planes give even counts)
  }
  // a vertical sheet (wall made of a plane): does a set of points sit on both sides of it, inside its outline?
  function crosses(m, pts) {
    const lb = lbox(m); let pos = 0, neg = 0;
    for (const p of pts) { const l = p.clone().applyMatrix4(invOf(m));
      if (l.x < lb.min.x || l.x > lb.max.x || l.y < lb.min.y || l.y > lb.max.y) continue;
      const z = l.z * scaleOf(m); if (z > 0.03) pos++; else if (z < -0.03) neg++; }
    return pos >= 3 && neg >= 3;
  }
  const isFloor = m => { const n = new THREE.Vector3(0, 0, 1).transformDirection(m.matrixWorld); return Math.abs(n.y) > 0.8; };

  // ---- a person's drawn outline as points in the world (cached per picture) ----
  const sil = new Map(), small = document.createElement('canvas'); small.width = 28; small.height = 42;
  const sg = small.getContext('2d', {willReadFrequently: true});
  function outline(p) {
    const map = p.material.map, key = map ? map.uuid + ':' + map.version : 'x';
    let s = sil.get(p); if (s && s.key === key) return s;
    const src = map && map.image; const cells = []; let top = 1;
    if (src) { sg.clearRect(0, 0, 28, 42); sg.drawImage(src, 0, 0, 28, 42); const a = sg.getImageData(0, 0, 28, 42).data;
      const on = (x, y) => x >= 0 && y >= 0 && x < 28 && y < 42 && a[(y * 28 + x) * 4 + 3] > 128;
      for (let y = 0; y < 42; y++) for (let x = 0; x < 28; x++) if (on(x, y)) { top = Math.min(top, y / 42);
        if (y < 39 && on(x - 1, y) && on(x + 1, y) && on(x, y - 1) && on(x, y + 1)) cells.push([(x + 0.5) / 28, (y + 0.5) / 42]); } }   // eroded by one cell: outlines and feet on the ground do not count
    s = {key, cells, top}; sil.set(p, s); return s;
  }
  function personPoints(p) {
    const {width, height} = p.geometry.parameters, sx = p.scale.x, sy = p.scale.y, d = 0.05 * height * sy;
    const pts = []; for (const [u, v] of outline(p).cells) for (const z of [-d, 0, d]) pts.push(new THREE.Vector3((u - 0.5) * width, (0.5 - v) * height, z / sy).applyMatrix4(p.matrixWorld));
    return pts;
  }
  const headOf = p => { const {height} = p.geometry.parameters, top = outline(p).top; return new THREE.Vector3(0, (0.5 - top - 0.1) * height, 0).applyMatrix4(p.matrixWorld); };
  // two meshes of one model (a cat's leg and body, a tank's turret and hull) may overlap: their nearest common group is smaller than 6 m
  const lca = new Map();
  function sameModel(a, b) { const up = new Set(); for (let p = a.parent; p; p = p.parent) up.add(p);
    let c = b.parent; while (c && !up.has(c)) c = c.parent; if (!c || c === scene) return false;
    let d = lca.get(c); if (d === undefined) { const bb = new THREE.Box3();
      c.traverse(m => { if (!m.isMesh || !shown(m)) return; const mb = new THREE.Box3().setFromObject(m); if (!mb.isEmpty() && mb.max.y > -8) bb.union(mb); });
      d = bb.isEmpty() ? 0 : bb.getSize(v3()).length(); lca.set(c, d); } return d < 6; }
  const shown = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };

  // ---- one moment ----
  function check(t, si, main) {
    scene.updateMatrixWorld(true); camera.updateMatrixWorld(true); inv.clear(); lca.clear();
    const cam = camera.position.clone(), statics = [], movers = [], solid = [];
    const pset = new Set(people);
    scene.traverse(m => {
      if (!m.isMesh || pset.has(m) || ignored.has(m) || m.layers.mask !== 1 || !shown(m)) return;
      const mt = m.material; if (!mt || Array.isArray(mt) || mt.transparent || mt.visible === false) return;
      if (mt.isMeshBasicMaterial && mt.toneMapped === false) return;                // glows and diagram arrows are drawn graphics, not things
      const b = new THREE.Box3().setFromObject(m); if (b.isEmpty() || b.max.y < -8 || b.distanceToPoint(cam) > 40) return;
      const e = m.matrixWorld.elements, prev = last.get(m); last.set(m, [si, e.slice()]);
      const moving = prev && prev[0] === si && prev[1].some((x, i) => Math.abs(x - e[i]) > 1e-4);
      const flat = FLAT.has(m.geometry.type); if (flat && isFloor(m)) return;
      const item = {m, b, flat}; (moving ? movers : statics).push(item); solid.push(item);
    });
    // camera inside something / scraping something
    for (const {m, b, flat} of solid) if (!flat && b.containsPoint(cam) && inside(m, cam, 0)) add(t, si, 'FAIL', 'kamera', 'kamera w środku ' + label(m));
    ray.setFromCamera(new THREE.Vector2(0, 0), camera);
    const near = []; for (const [x, y] of [[0, 0], [-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) { ray.setFromCamera(new THREE.Vector2(x, y), camera); ray.far = 0.15;
      const h = ray.intersectObjects(solid.map(s => s.m), false)[0]; if (h) near.push(h); }
    if (near.length) add(t, si, 'WARN', 'kamera', 'kamera ociera się o ' + label(near[0].object));
    // people against the set, and against each other
    const live = people.filter(p => shown(p) && p.position.y > -8 && p.position.distanceTo(cam) < 40);
    for (const p of live) {
      const pts = personPoints(p), pb = new THREE.Box3().setFromPoints(pts);
      for (const {m, b, flat} of solid) { if (!b.intersectsBox(pb)) continue;
        const hs = hitSev(b.clone().intersect(pb)); if (!hs) continue;
        if (flat) { if (crosses(m, pts)) add(t, si, hs, 'kolizja', pname(p) + ' przechodzi przez ' + label(m)); continue; }
        let n = 0; for (const q of pts) if (b.containsPoint(q) && inside(m, q) && ++n >= 3) break;
        if (n >= 3) add(t, si, hs, 'kolizja', pname(p) + ' w ' + label(m)); }
      // drawn sideways: the flat picture is no longer turned to the camera
      const nrm = new THREE.Vector3(0, 0, 1).transformDirection(p.matrixWorld), to = cam.clone().sub(p.position).setY(0).normalize();
      const ang = Math.acos(Math.min(1, Math.abs(nrm.setY(0).normalize().dot(to)))) * 180 / Math.PI;
      if (main && ang > 35 && inFrame(p.position)) add(t, si, 'WARN', 'twarz', pname(p) + ' płaski z boku (' + ang.toFixed(0) + '°)');
    }
    for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) { const a = live[i], b = live[j];
      const ha = a.geometry.parameters.height * a.scale.y, hb = b.geometry.parameters.height * b.scale.y;
      const dxz = Math.hypot(a.position.x - b.position.x, a.position.z - b.position.z), lowA = a.position.y - ha / 2, lowB = b.position.y - hb / 2;
      if (dxz < 0.12 * (ha + hb) / 2 && lowA < lowB + hb * 0.8 && lowB < lowA + ha * 0.8) { const hs = hitSev(new THREE.Box3().setFromObject(a)); if (hs) add(t, si, hs, 'kolizja', pname(a) + ' w ' + pname(b)); } }
    // moving things against the still set (both ways, a grid of 27 points in each box, shrunk by 10%)
    const grid = (m) => { const b = lbox(m), s = b.getSize(v3()), pad = s.clone().multiplyScalar(0.1), out = [];
      for (const fx of [0.5, 0.25, 0.75, 0, 1]) for (const fy of [0.5, 0.25, 0.75, 0, 1]) for (const fz of [0.5, 0.25, 0.75, 0, 1])
        out.push(new THREE.Vector3(b.min.x + pad.x + fx * (s.x - 2 * pad.x), b.min.y + pad.y + fy * (s.y - 2 * pad.y), b.min.z + pad.z + fz * (s.z - 2 * pad.z)).applyMatrix4(m.matrixWorld));
      return out; };
    for (const mv of movers) { if (mv.flat) continue; const gm = grid(mv.m), mb = mv.b.clone().expandByScalar(-0.02);
      const mh = mv.b.max.y - mv.b.min.y, mc = mv.b.getCenter(v3());
      for (const st of statics) { if (st.flat || !st.b.intersectsBox(mb) || sameModel(mv.m, st.m)) continue;
        if (st.b.max.y < mv.b.min.y + 0.2 * mh) continue;                                   // the floor or road it stands or drives on
        if (st.b.getCenter(v3()).distanceTo(mc) < 0.02) continue;                           // built as one piece (same centre)
        const hs = hitSev(mv.b); if (!hs) continue;
        if (st.b.min.y < -0.3) { if (inside(st.m, mc, 0.02)) add(t, si, hs, 'kolizja', 'ruchomy ' + label(mv.m) + ' zakopany w ' + label(st.m)); continue; }   // hills: only a buried centre counts
        let hit = gm.some(q => st.b.containsPoint(q) && inside(st.m, q, 0.02));
        if (!hit && st.b.getSize(v3()).length() < 30) hit = grid(st.m).some(q => mb.containsPoint(q) && inside(mv.m, q, 0.02));
        if (hit) add(t, si, hs, 'kolizja', 'ruchomy ' + label(mv.m) + ' w ' + label(st.m)); } }
    if (!main || t - shots[si].from < 0.2 || shots[si].to - t < 0.2) return;    // cut and whip edges are not framing
    // framing: the shot's subject (focusOn) and every big face
    const f = shots[si].focusOn ? shots[si].focusOn(t) : null;
    if (f) { const fp = new THREE.Vector3(...f), z = zone(fp);
      if (z === 'poza') add(t, si, 'FAIL', 'kadr', 'cel ujęcia poza kadrem'); else if (z) add(t, si, 'WARN', 'kadr', 'cel ujęcia pod: ' + z);
      const by = blocker(fp, solid); if (by) add(t, si, 'WARN', 'kadr', 'cel ujęcia zasłania ' + label(by)); }
    for (const p of live) { const h = p.geometry.parameters.height * p.scale.y, head = headOf(p);
      const a = head.clone().project(camera), b = p.position.clone().setY(p.position.y - h / 2).project(camera), size = (a.y - b.y) / 2;
      if (a.z > 1 || size < 0.18) continue;                                          // only people that fill at least 18% of the height
      const z = zone(head); if (z === 'poza') { if (Math.abs(b.x) < 1 && b.y < 1) add(t, si, 'WARN', 'kadr', 'głowa ' + pname(p) + ' ucięta kadrem'); continue; }
      if (z) add(t, si, 'WARN', 'kadr', 'głowa ' + pname(p) + ' pod: ' + z);
      const by = blocker(head, solid); if (by) add(t, si, 'WARN', 'kadr', 'twarz ' + pname(p) + ' zasłania ' + label(by)); }
  }
  // how big a box is on screen (share of the frame height, 0 = not in frame): a collision nobody can see is not an error
  function onScreen(b) { const ps = [], c = [b.min, b.max]; for (let i = 0; i < 8; i++) { const q = new THREE.Vector3(c[i & 1].x, c[(i >> 1) & 1].y, c[(i >> 2) & 1].z).project(camera); if (q.z < 1) ps.push(q); }
    if (!ps.length) return 0; const x0 = Math.max(-1, Math.min(...ps.map(q => q.x))), x1 = Math.min(1, Math.max(...ps.map(q => q.x))), y0 = Math.max(-1, Math.min(...ps.map(q => q.y))), y1 = Math.min(1, Math.max(...ps.map(q => q.y)));
    return x1 <= x0 || y1 <= y0 ? 0 : (y1 - y0) / 2; }
  const hitSev = b => { const s = onScreen(b); return s === 0 ? null : s < 0.04 ? 'WARN' : 'FAIL'; };
  function inFrame(p) { const q = p.clone().project(camera); return q.z < 1 && Math.abs(q.x) <= 1 && Math.abs(q.y) <= 1; }
  function zone(p) { const q = p.clone().project(camera); if (q.z > 1 || Math.abs(q.x) > 1 || Math.abs(q.y) > 1) return 'poza';
    const x = (q.x + 1) / 2, y = (1 - q.y) / 2;
    for (const [x0, y0, x1, y1, n] of zones.ui) if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return n;
    if (y >= zones.captions[0] && y <= zones.captions[1]) return 'napisy'; return null; }
  function blocker(p, solid) { const d = p.distanceTo(camera.position); ray.set(camera.position, p.clone().sub(camera.position).normalize()); ray.far = d - 0.6;   // parts within 0.6 m belong to the target itself
    for (const h of ray.intersectObjects(solid.map(s => s.m), false)) { if (h.object.geometry.type !== 'PlaneGeometry' || !isFloor(h.object)) if (!inside(h.object, p, 0)) return h.object; }
    return null; }

  // ---- every frame of the draft (and both shots of a cross-fade) ----
  const fps = Math.round(1 / step), N = Math.floor(seconds * fps);
  let checked = 0;
  for (let f = Math.ceil(from * fps); f < N; f++) {
    const t = f / fps; window.FRAME_NOW = f; world(t);
    let i = shots.findIndex(s => t < s.to); if (i < 0) i = shots.length - 1;
    const shot = shots[i], next = shots[i + 1], fadeK = next ? clip.at(t, shot.to - (shot.fade ?? clip.fade), shot.to) : 0;
    clip.run(shot, t); turn(); check(t, i, fadeK < 0.5);
    if (fadeK > 0 && fadeK < 1) { clip.run(next, t); turn(); check(t, i + 1, fadeK >= 0.5); }
    checked++;
    if (f % 30 === 0) await new Promise(r => setTimeout(r));
  }
  function turn() { for (const m of people) if (!m.userData.turned) { m.lookAt(camera.position.x, m.position.y, camera.position.z); m.userData.turned = true; } }

  // ---- report: same problem on neighbouring frames = one line with a time range ----
  const allow = (window.QA_ALLOW || []).map(a => ({re: new RegExp(a.match), why: a.why}));
  const groups = new Map();
  for (const it of issues) { const key = it.sev + '|' + it.kind + '|' + it.shot + '|' + it.text.replace(/@[-0-9.,]+/g, ''); let g = groups.get(key);   // a moving thing keeps one line
    if (g && it.t - g.to <= step * 3 + 1e-6) { g.to = it.t; g.n++; continue; }
    if (g) groups.set(key + '|' + g.from, g);
    groups.set(key, {sev: it.sev, kind: it.kind, shot: it.shot + 1, text: it.text, from: it.t, to: it.t, n: 1}); }
  const rows = [...groups.values()].sort((a, b) => a.from - b.from).map(g => { const a = allow.find(x => x.re.test(g.text)); return a ? Object.assign(g, {sev: 'OK', why: a.why}) : g; });
  // a subject out of frame for under half a second is a whip or a pan passing by: a warning, not an error
  rows.forEach(r => { if (r.sev === 'FAIL' && r.kind === 'kadr' && r.to - r.from < 0.5) r.sev = 'WARN'; });
  // a warning that lasts one frame only is noise
  const keep = rows.filter(r => r.sev === 'FAIL' || (r.sev === 'WARN' && r.n >= 2) || r.sev === 'OK');
  return {frames: checked, step, seconds, fail: keep.filter(r => r.sev === 'FAIL').length, warn: keep.filter(r => r.sev === 'WARN').length, rows: keep};
}
