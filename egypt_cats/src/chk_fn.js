
function _chk(t) {
  const out = [], meshes = []; scene.updateMatrixWorld(true);
  scene.traverse(m => { if (!m.isMesh || ALL.includes(m) || m.layers.mask !== 1) return;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible || p.position.y < -8) v = false; if (!v) return;
    if (m.material && m.material.transparent) return; if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) return;
    const gt = m.geometry.type; if (['PlaneGeometry', 'CircleGeometry', 'ShapeGeometry', 'RingGeometry'].includes(gt) && Math.abs(Math.abs(m.rotation.x) - Math.PI / 2) < 0.01) return;
    const bb = new THREE.Box3().setFromObject(m); if (bb.isEmpty() || bb.distanceToPoint(camera.position) > 30) return; meshes.push([m, bb]); });
  const cam = camera.position;
  for (const [m, b] of meshes) { if (!b.containsPoint(cam)) continue; const sz = b.getSize(new THREE.Vector3()); if (m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.openEnded) continue; out.push('camera inside ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(1))); }
  for (const p of ALL) { if (p.position.y < -40) continue;
    const h = p.geometry.parameters.height * p.scale.y, feet = p.position.y - h / 2 + h * 0.035, top = feet + h * 0.7, w = h * 0.14, d = h * 0.06;
    const pb = new THREE.Box3(new THREE.Vector3(p.position.x - w, feet + h * 0.06, p.position.z - d), new THREE.Vector3(p.position.x + w, top, p.position.z + d));
    for (const [m, b] of meshes) { if (b.max.y < feet + 0.06 * h || !b.intersectsBox(pb)) continue; if (b.getSize(new THREE.Vector3()).length() > 60) continue;
      out.push(NAMES.get(p) + ' x ' + m.geometry.type + ' @' + b.getCenter(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(',')); } }
  if (out.length) console.error('COLL ' + t.toFixed(2) + ' ' + [...new Set(out)].join(' | '));
}
