# builds chk.js from draft.js: the overlay becomes a collision test that logs "COLL" lines
s = open('/tmp/w20/scene/draft.js').read()
a = "function overlay(t, g) {"
assert a in s
checker = r"""
const _EX = new Set(); const _ex = o => o && o.traverse && o.traverse(m => _EX.add(m));
function _chk(t) {
  [HELD, SACKP, PUDDLE, ...CUPS, ...SHARDS, ...DROPS, FLASH, BULLET, SPARK].forEach(_ex);
  const out = [], tmp = new THREE.Box3(), meshes = [];
  scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || _EX.has(m) || ALL.includes(m) || m.layers.mask === (1 << L.AIR)) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) v = false; if (!v) return;
    if (m.geometry.type === 'PlaneGeometry' && Math.abs(m.rotation.x + Math.PI / 2) < 0.01 && !m.parent?.isGroup) return;   // grounds
    const bb = new THREE.Box3().setFromObject(m); if (bb.distanceToPoint(camera.position) > 25) return; meshes.push([m, bb]); });
  const cam = camera.position;
  for (const [m, b] of meshes) if (b.containsPoint(cam) && !(m.material && m.material.transparent)) out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1)));
  for (const p of ALL) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.7, w = h * 0.14, d = h * 0.06;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    const mini = new Set(); if (p === sailor) MINI.traverse(q => mini.add(q));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.1 * h / 1.74 || !b.intersectsBox(pb) || mini.has(m) || (p === sailor && m.material && m.material.transparent)) continue; if (b.getSize(new THREE.Vector3()).length() > 60) continue;
      out.push((p === sailor ? 'sailor' : p === worker ? 'worker' : p === eng ? 'eng' : p === cmdr ? 'cmdr' : p === gent ? 'gent' : p === waiter ? 'waiter' : p === typist ? 'typist' : 'gen' + [gen1, gen2, gen3].indexOf(p)) + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2))); } }
  // moving props against the set
  const mov = [[MINI, 'carrier'], [TOY, 'toyplane'], [LONE, 'lonecube'], [BIG, 'bigplane'], [HAB, 'ship']].filter(([o]) => new THREE.Box3().setFromObject(o).distanceToPoint(camera.position) < 25);
  for (const [o, n] of mov) { let v = true; for (let q = o; q; q = q.parent) if (!q.visible) v = false; if (!v || o.position.y < -5) continue;
    const ob = new THREE.Box3().setFromObject(o); ob.expandByScalar(-Math.min(...ob.getSize(new THREE.Vector3()).toArray()) * 0.1); const own = new Set(); o.traverse(m => own.add(m));
    for (const [m, b] of meshes) { if (own.has(m) || !b.intersectsBox(ob)) continue; const sz = b.getSize(new THREE.Vector3()); if (sz.length() > 60 || b.max.y <= ob.min.y + 0.03) continue;
      if (m.material && m.material.transparent && n === 'carrier') continue; const gp = m.geometry.parameters; if (m.geometry.type === 'CylinderGeometry' && gp.radiusTop < 0.02) { let hit = false; for (let j = 0; j <= 16; j++) { const q = new THREE.Vector3(0, gp.height * (j / 16 - 0.5), 0).applyMatrix4(m.matrixWorld); if (ob.distanceToPoint(q) < gp.radiusTop * m.getWorldScale(new THREE.Vector3()).x) hit = true; } if (!hit) continue; } out.push(n + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2))); } }
  if (out.length) console.error('COLL ' + t.toFixed(2) + ' ' + [...new Set(out)].join(' | '));
}
function overlay(t, g) { _chk(t); return; """
s = s.replace(a, checker, 1)
open('/tmp/w20/scene/chk.js', 'w').write(s)
print('ok')
