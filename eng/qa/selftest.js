// Self-test of the scene gate: loads a real scene, then plants known mistakes at known times.
// qa_scene.mjs <scene.js> --selftest must report every planted mistake as FAIL (and exit 1).
// Five mistakes, planted one after another from t0 (default 2 s; --selftest <t0>), each for 0.6 s, at least 1.4 s apart:
//   box: a person inside a box   wall: a person through a wall (plane)   slide: a box sliding through a box
//   cage: the camera inside a box   pair: two people in one spot
// A mistake that needs people waits for the first moment when the camera sees enough of them (a mistake out of frame is ignored by the gate,
// so planting it there proves nothing). window.QA_PLANTED lists what was planted and when; qa_scene.mjs checks every entry against its FAIL rows.
import * as THREE from 'three';
const q = new URL(import.meta.url).searchParams, scene = q.get('s'), T0 = +(q.get('t0') || 2);   // pick a t0 where people are in shot
await import(scene);
const C = window.CARTOON, clip = C.clip, S = C.scene, cam = C.camera;
const mat = new THREE.MeshStandardMaterial({color: '#ff00ff'});
const mk = (geo, name) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.position.y = -100; S.add(m); return m; };
const BOX = mk(new THREE.BoxGeometry(0.6, 0.6, 0.6), 'TEST_box'), WALL = mk(new THREE.PlaneGeometry(3, 3), 'TEST_wall');
const STILL = mk(new THREE.BoxGeometry(0.5, 0.5, 0.5), 'TEST_still'), SLIDE = mk(new THREE.BoxGeometry(0.3, 0.3, 0.3), 'TEST_slide');
const CAGE = mk(new THREE.BoxGeometry(1, 1, 1), 'TEST_cage');
const NDC = new THREE.Vector3();
const inShot = p => { NDC.copy(p.position).project(cam); const h = p.geometry.parameters.height * p.scale.y / (0.93 * p.position.distanceTo(cam.position));   // h = share of the frame height
  return NDC.z > -1 && NDC.z < 1 && Math.abs(NDC.x) < 0.8 && NDC.y > -0.7 && NDC.y < 0.7 && h > 0.12; };   // far, tiny people give only "too small to see" warnings by design   // a planted mistake out of frame is ignored by the gate, so plant only on people the camera sees
const seen = () => clip.people.filter(p => p.visible && p.position.y > -8 && p.position.distanceTo(cam.position) < 25 && inShot(p));
const run0 = clip.run, saved = new Map(); let fix = null, who = [], k = 0, start = null, last = -1e9, prevCam = null, prevT = 0, speed = 0;
const PLAN = [['box', 1], ['wall', 1], ['slide', 0], ['cage', 0], ['pair', 2]];   // [name, people needed in shot]
window.QA_PLANTED = [];
clip.run = (shot, tt) => {
  for (const [p, y] of saved) p.position.copy(y); saved.clear();
  run0(shot, tt); cam.updateMatrixWorld(true); [BOX, WALL, STILL, SLIDE, CAGE].forEach(m => { m.position.y = -100; });
  const ps = seen(); speed = prevCam && tt > prevT ? cam.position.distanceTo(prevCam) / (tt - prevT) : 0; prevCam = cam.position.clone(); prevT = tt;   // a fast camera carries the still planted box out of frame
  if (k < PLAN.length && start === null && tt >= T0 && tt - last >= 1.4 && ps.length >= PLAN[k][1] && (PLAN[k][0] !== 'slide' || speed < 1.5)) { start = tt; fix = null; who = ps.slice(0, 2); window.QA_PLANTED.push({name: PLAN[k][0], from: tt, to: tt + 0.6}); }
  if (start !== null) {
    if (tt >= start + 0.6) { last = start + 0.6; start = null; k++; }
    else { const n = PLAN[k][0];
      const dist = who[0] ? who[0].position.distanceTo(cam.position) : 5;   // far people are small in frame: scale the planted solids so they are not a "too small to see" collision
      if (n === 'box') { BOX.scale.setScalar(Math.max(1, 0.2 * dist / 0.6, 1.3 * who[0].geometry.parameters.height * who[0].scale.y / 0.6)); BOX.position.copy(who[0].position).setY(who[0].position.y + 0.2); }
      if (n === 'wall') { WALL.scale.setScalar(Math.max(1, 0.6 * dist / 3, 1.6 * who[0].geometry.parameters.height * who[0].scale.y / 3)); WALL.position.copy(who[0].position); WALL.lookAt(cam.position.x, who[0].position.y, cam.position.z); WALL.rotateY(Math.PI / 2); }
      if (n === 'slide') { if (!fix) fix = new THREE.Vector3(0, 0, -3).applyMatrix4(cam.matrixWorld); STILL.position.copy(fix); SLIDE.position.copy(fix).x += (tt - start - 0.3) * 2; }
      if (n === 'cage') CAGE.position.copy(cam.position);
      if (n === 'pair') { saved.set(who[1], who[1].position.clone()); who[1].position.x = who[0].position.x + 0.05; who[1].position.z = who[0].position.z; } }
  }
  S.updateMatrixWorld(true);
};
