// Self-test of the scene gate: loads a real scene, then plants known mistakes at known times.
// qa_scene.mjs <scene.js> --selftest must report every planted mistake as FAIL (and exit 1).
// Times from t0 (default 2 s; --selftest <t0>):
//   t0+0  a person inside a box          t0+2  a person through a wall (plane)
//   t0+4  a box sliding through a box    t0+6  the camera inside a box
//   t0+8  two people in one spot (both need people in shot)
import * as THREE from 'three';
const q = new URL(import.meta.url).searchParams, scene = q.get('s'), T0 = +(q.get('t0') || 2);   // pick a t0 where people are in shot
await import(scene);
const C = window.CARTOON, clip = C.clip, S = C.scene, cam = C.camera;
const mat = new THREE.MeshStandardMaterial({color: '#ff00ff'});
const mk = (geo, name) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.position.y = -100; S.add(m); return m; };
const BOX = mk(new THREE.BoxGeometry(0.6, 0.6, 0.6), 'TEST_box'), WALL = mk(new THREE.PlaneGeometry(3, 3), 'TEST_wall');
const STILL = mk(new THREE.BoxGeometry(0.5, 0.5, 0.5), 'TEST_still'), SLIDE = mk(new THREE.BoxGeometry(0.3, 0.3, 0.3), 'TEST_slide');
const CAGE = mk(new THREE.BoxGeometry(1, 1, 1), 'TEST_cage');
const seen = () => clip.people.filter(p => p.visible && p.position.y > -8 && p.position.distanceTo(cam.position) < 25);
const run0 = clip.run, saved = new Map(); let fix = null;
window.QA_DEBUG = () => seen().map(p => [p.name, p.visible, p.position.toArray()]);
clip.run = (shot, tt) => { const t = tt - T0 + 2;
  for (const [p, y] of saved) p.position.copy(y); saved.clear();
  run0(shot, tt); cam.updateMatrixWorld(true); [BOX, WALL, STILL, SLIDE, CAGE].forEach(m => { m.position.y = -100; });
  const ps = seen(), p = ps[0];
  if (t >= 2 && t < 2.6 && p) BOX.position.copy(p.position).setY(p.position.y + 0.2);
  if (t >= 4 && t < 4.6 && p) { WALL.position.copy(p.position); WALL.lookAt(cam.position.x, p.position.y, cam.position.z); WALL.rotateY(Math.PI / 2); }
  if (t >= 6 && t < 6.6) { if (t < 6.05 || !fix) fix = new THREE.Vector3(0, 0, -3).applyMatrix4(cam.matrixWorld); STILL.position.copy(fix); SLIDE.position.copy(fix).x += (t - 6.3) * 2; }
  if (t >= 8 && t < 8.6) CAGE.position.copy(cam.position);
  if (t >= 10 && t < 10.6 && ps.length > 1) { saved.set(ps[1], ps[1].position.clone()); ps[1].position.x = p.position.x + 0.05; ps[1].position.z = p.position.z; }
  S.updateMatrixWorld(true);
};
