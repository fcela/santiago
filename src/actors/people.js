// Pilgrims: skinned models, motion clips, limbs that reach for a point, and gear (rucksack, shell, hat, staff).
import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { weave } from './coat.js';
const Q = () => new THREE.Quaternion(), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), q1 = Q(), q2 = Q(), q3 = Q(), v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V(), v6 = V(), m1 = new THREE.Matrix4();
export const cast = o => { o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.layers.enable(1); } }); return o; };
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
// One mesh per material instead of one per exported group.
export async function loadBody(url) {
  const g = (await new GLTFLoader().loadAsync(url)).scene, by = new Map(); g.traverse(m => { if (m.isSkinnedMesh) (by.get(m.material.name) || by.set(m.material.name, []).get(m.material.name)).push(m); });
  for (const list of by.values()) { const [a, ...rest] = list; if (rest.length) a.geometry = mergeGeometries(list.map(m => m.geometry)); for (const m of rest) m.removeFromParent(); a.frustumCulled = false; a.material.envMapIntensity = 1; if (a.material.map) a.material.map.anisotropy = 4; }
  const o = new THREE.Group(); g.scale.setScalar(.01); o.add(g); o.updateMatrixWorld(true); return cast(o);
}
export async function loadPeople() {
  const [bodies, clips] = await Promise.all([Promise.all(Array.from({ length: 8 }, (_, i) => loadBody(`./actors/p${i}.glb`))), Promise.all(['m', 'f'].map(async s => { const j = await (await fetch(`./actors/clips_${s}.json`)).json(); for (const c of Object.values(j.clips)) { const a = new Int16Array(bytes(c.q).buffer); c.q = Float32Array.from(a, v => v / 32767); const n = c.n - 1; c.y = []; for (let i = 0; i < c.n; i++) c.y.push((c.p[i * 3] - c.p[0] - (c.p[n * 3] - c.p[0]) * i / n) / 100, c.p[i * 3 + 1] / 100, (c.p[i * 3 + 2] - c.p[2] - (c.p[n * 3 + 2] - c.p[2]) * i / n) / 100); } return j; }))]);
  return { bodies, clips };
}
const GRIP = V(0, 0, 1), CLOTH = weave(); CLOTH.repeat.set(5, 5); CLOTH.colorSpace = THREE.NoColorSpace;
const std = (color, roughness = .85, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o });
const STRAW = std('#c9ad74', .95), FELT = std('#4a3b2c', .95), SHELL = std('#efe6d8', .45), RED = std('#a3161c', .6), STICK = std('#7a5634', .8), STRAP = std('#25272a', .8), MAT = std('#5d7a86', .9), PACKS = ['#8a2f2a', '#2f5674', '#41603a', '#b8862b', '#4b4f57', '#7a4263'].map(c => { const m = std(c, .82, { normalMap: CLOTH }); m.normalScale.set(.7, .7); return m; }); for (const m of [MAT, FELT, STRAP]) { m.normalMap = CLOTH; m.normalScale.set(.45, .45); }
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
// Scallop shell, about 9 cm wide, with the red cross of Saint James.
let shellGeo; export function shell(size = 1, cross = true) {
  if (!shellGeo) { const n = 26, k = 6, P = [], I = []; for (let j = 0; j <= k; j++) for (let i = 0; i <= n; i++) { const t = i / n, a = Math.PI * (.08 + .84 * t), r = j / k * (.05 + .004 * Math.cos(t * Math.PI * 22) * j / k); P.push(-Math.cos(a) * r, Math.sin(a) * r - .022, Math.sin(j / k * Math.PI * .85) * .013 + Math.cos(t * Math.PI * 22) * .0022 * j / k); } for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); } shellGeo = new THREE.BufferGeometry(); shellGeo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); shellGeo.setIndex(I); shellGeo.computeVertexNormals(); SHELL.side = THREE.DoubleSide; }
  const g = new THREE.Group(); g.add(mesh(shellGeo, SHELL)); if (cross) { g.add(mesh(new THREE.BoxGeometry(.006, .04, .004), RED, 0, .004, .0145), mesh(new THREE.BoxGeometry(.024, .006, .004), RED, 0, .012, .0145)); } g.scale.setScalar(size); return g;
}
const FOLDED = new Map(); // each panel is made once and shared by all pilgrims
function pack(m, roll) {
  // Cloth panels sag and crease: each is pushed in and out by a few centimetres of folds.
  const g = new THREE.Group(), fold = (q, k, e) => { const a = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + e, y = a.getY(i) + e * 2, z = a.getZ(i), f = k * (Math.sin(y * 31 + Math.sin(x * 23) * 1.4) * .5 + Math.sin(x * 37 + y * 19 + z * 29) * .35 + Math.sin(y * 71 + x * 13) * .22 - 1.1 * Math.pow(Math.abs(Math.sin(y * 13)), 9)); a.setXYZ(i, a.getX(i) + n.getX(i) * f, a.getY(i) + n.getY(i) * f, a.getZ(i) + n.getZ(i) * f); } q.computeVertexNormals(); return q; };
  const panel = (w, h, d, r, soft, e) => { const k = [w, h, d, soft && e].join(); if (!FOLDED.has(k)) FOLDED.set(k, soft ? fold(new RoundedBoxGeometry(w, h, d, 5, r), .007 * Math.min(1, w / .2), e) : new RoundedBoxGeometry(w, h, d, 1, r)); return FOLDED.get(k); };
  const b = (w, h, d, r, mat, x, y, z) => g.add(mesh(panel(w, h, d, r, mat === m, x + y), mat, x, y, z)); for (const y of [.17, -.02]) for (const s of [-1, 1]) { b(.006, .018, .19, .002, STRAP, s * .162, y, 0); b(.012, .026, .03, .004, STRAP, s * .165, y, -.05); } b(.3, .008, .008, .003, STRAP, 0, .205, -.107); b(.2, .007, .006, .002, STRAP, 0, -.015, -.163); b(.045, .03, .01, .004, STRAP, .09, .12, -.108); b(.045, .03, .01, .004, STRAP, -.09, .12, -.108); b(.31, .48, .2, .07, m, 0, 0, 0); b(.29, .13, .23, .06, m, 0, .27, .005); b(.22, .2, .08, .035, m, 0, -.08, -.12); for (const s of [-1, 1]) { b(.06, .2, .12, .028, m, s * .17, -.1, 0); b(.02, .5, .006, .003, STRAP, s * .09, .02, -.104); g.add(mesh(new THREE.TorusGeometry(.17, .017, 6, 14, Math.PI * 1.05).rotateY(Math.PI / 2).rotateX(-.1), STRAP, s * .1, .06, .1)); g.children.at(-1).scale.set(1.5, 1.25, .95); }
  if (roll) { const r = mesh(new THREE.CylinderGeometry(.062, .062, .38, 14), MAT, 0, -.3, -.02); r.rotation.z = Math.PI / 2; g.add(r); } const s = shell(1.25); s.position.set(0, .06, -.118); s.rotation.y = Math.PI; g.add(s); return g;
}
function hat(kind) { const g = new THREE.Group(), m = kind === 'straw' ? STRAW : FELT, p = [[.0, .125], [.05, .123], [.082, .11], [.096, .075], [.102, .02], [.106, .004], [.15, -.002], [.19, .004], [.192, -.002], [.15, -.008], [.1, -.004]].map(([a, b]) => new THREE.Vector2(a, b)); const h = mesh(new THREE.LatheGeometry(p, 24), m); h.material.side = THREE.DoubleSide; h.scale.z = 1.12; g.add(h, mesh(new THREE.CylinderGeometry(.105, .107, .022, 24, 1, true), STRAP, 0, .018, 0)); g.children[1].scale.z = 1.12; return g; }
export class Person {
  // o: { pack: colour index or -1, hat: 'straw' | 'felt' | null, staff: bool }
  constructor(lib, i, o = {}) {
    this.group = SkeletonUtils.clone(lib.bodies[i]); this.set = lib.clips[i % 2]; this.names = this.set.bones; const all = {}; this.group.traverse(b => { if (b.isBone || b.name === 'Bip01') all[b.name] = b; }); this.all = all; this.list = this.names.map(n => all[n]); this.group.updateMatrixWorld(true); this.root = all.Bip01; this.hip = this.root.position.clone(); this.scale = this.hip.y / 90; this.t = Math.random() * 9; this.now = 'idle'; this.before = null; this.fade = 1; this.o = o; this.phase = 0;
    q1.identity(); this.up = this.root.parent.getWorldQuaternion(Q()).invert(); const on = (b, g, x, y, z) => { g.position.set(x, y, z); g.updateMatrix(); m1.copy(all[b].matrixWorld).invert().multiply(g.matrix); m1.decompose(g.position, g.quaternion, g.scale); all[b].add(g); return cast(g); }, H = v3.setFromMatrixPosition(all.Bip01_Head.matrixWorld).clone(), S = v3.setFromMatrixPosition(all.Bip01_Spine2.matrixWorld).clone();
    if (o.pack >= 0) this.pack = on('Bip01_Spine2', pack(PACKS[o.pack % PACKS.length], i % 3 !== 1), 0, S.y - .05, S.z - .235); if (o.hat) this.hat = on('Bip01_Head', hat(o.hat), 0, H.y + .165, H.z + .03);
    if (o.staff) { const s = this.staff = new THREE.Group(); s.add(mesh(new THREE.CylinderGeometry(.013, .016, 1.55, 8), STICK, 0, .775, 0), mesh(new THREE.SphereGeometry(.024, 8, 6), STICK, 0, 1.55, 0)); const c = shell(.8, false); c.position.set(0, 1.4, .02); s.add(c); const gourd = mesh(new THREE.LatheGeometry([[0, 0], [.035, .01], [.045, .045], [.026, .08], [.03, .105], [.012, .125], [0, .13]].map(p => new THREE.Vector2(...p)), 10), std('#9a6b35', .5), .03, 1.18, 0); s.add(gourd); this.group.add(cast(s)); }
  }
  play(name, blend = .3) { if (name === this.now) return; this.before = this.now; this.tb = this.t; this.now = name; if (!(this.gait(name) && this.gait(this.before))) this.t = 0; this.fade = 0; this.blend = blend; }
  gait(n) { return n === 'walk' || n === 'brisk' || n === 'run'; }
  sample(name, t, w) {
    const c = this.set.clips[name], f = ((t / c.dur) % 1 + 1) % 1 * c.n, a = f | 0, b = (a + 1) % c.n, k = f - a, n = this.names.length;
    for (let i = 0; i < n; i++) { const x = this.list[i]; q1.fromArray(c.q, (a * n + i) * 4); q2.fromArray(c.q, (b * n + i) * 4); if (q1.dot(q2) < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); q1.set(q1.x + (q2.x - q1.x) * k, q1.y + (q2.y - q1.y) * k, q1.z + (q2.z - q1.z) * k, q1.w + (q2.w - q1.w) * k).normalize(); if (!i) q1.premultiply(this.up0 ||= this.group.children[0].quaternion.clone().invert()); if (w >= 1) x.quaternion.copy(q1); else x.quaternion.slerp(q1, w); }
    const y = c.y; v1.set(y[a * 3] + (y[b * 3] - y[a * 3]) * k * (b ? 1 : 0), y[a * 3 + 1] + (y[b * 3 + 1] - y[a * 3 + 1]) * k, y[a * 3 + 2] + (y[b * 3 + 2] - y[a * 3 + 2]) * k * (b ? 1 : 0)).multiplyScalar(100); if (w >= 1) this.root.position.copy(v1); else this.root.position.lerp(v1, w);
  }
  // Walks at `speed` metres a second; clips are played at the pace that keeps the feet from sliding.
  move(speed, dt, height = null) {
    const C = this.set.clips, s = Math.abs(speed), n = s < .12 ? 'idle' : s < 1.35 ? 'walk' : s < (this.now === 'run' ? 2.3 : 2.6) ? 'brisk' : 'run'; if (this.gait(n) || this.gait(this.now)) this.play(n, .25); const g = this.gait(this.now); this.tick(dt * (g ? Math.min(2.4, Math.max(.3, s) / C[this.now].move) * Math.sign(speed || 1) : 1), dt); if (height) this.plant(height, dt); if (this.staff) this.walkStaff(g, height, dt);
  }
  tick(dt, real = dt) { this.t += dt; if (this.before && this.fade < 1) { this.fade = Math.min(1, this.fade + real / this.blend); if (this.gait(this.before) && this.gait(this.now)) this.tb = this.t / this.set.clips[this.now].dur * this.set.clips[this.before].dur; else this.tb += real; this.sample(this.before, this.tb, 1); this.sample(this.now, this.t, this.fade * this.fade * (3 - 2 * this.fade)); } else { this.before = null; this.sample(this.now, this.t, 1); } }
  // The staff is planted ahead, passed, and lifted forward again once every two steps; a runner carries it level at the side. The hand closes round it, thumb towards the top.
  walkStaff(g, height, dt) {
    if (this.staff.visible === false) return; const G = this.group, c = this.set.clips[this.now], p = g ? ((this.t / c.dur + .1) % 1 + 1) % 1 : .3, st = g ? c.move * c.dur : 0, stance = p < .62, k = stance ? p / .62 : (p - .62) / .38, z = .42 + (stance ? .5 - k : k - .5) * st * .62, hz = .3 + (z - .42) * .45, tip = v4.set(-.36, stance ? 0 : Math.sin(k * Math.PI) * .14, z), hand = this.all.Bip01_R_Hand;
    this.carry = (this.carry || 0) + ((this.now === 'run' ? 1 : 0) - (this.carry || 0)) * Math.min(1, dt * 6); if (height) { const w = G.localToWorld(v1.copy(tip)); tip.y += Math.max(-.3, Math.min(.3, height(w.x, w.z) - G.getWorldPosition(v2).y)); } G.updateMatrixWorld(true);
    const o = this.carry, grip = v5.set(-.33, 1.12 * this.scale + (stance ? 0 : tip.y * .5), hz), d = v6.copy(grip).sub(tip).normalize(), down = GRIP.clone(); if (o > .01) { const w = G.worldToLocal(V().setFromMatrixPosition(hand.matrixWorld)); grip.lerp(w.add(v1.set(.02, -.07, .02)), o); d.lerp(v1.set(.04, .3, 1).normalize(), o).normalize(); down.set(0, -o, 1 - o); }
    // Hand space: x along the fingers, y out of the palm, z towards the thumb
    down.addScaledVector(d, -down.dot(d)).normalize(); const palm = V().crossVectors(d, down); this.staff.quaternion.setFromUnitVectors(v3.set(0, 1, 0), d); this.staff.position.copy(grip).addScaledVector(d, -(1.12 + (.86 - 1.12) * o)); const wrist = V().copy(grip).addScaledVector(down, -.085).addScaledVector(palm, -.03);
    this.reach('R', 'arm', G.localToWorld(wrist), v3.set(-.5, -.6, -.6).transformDirection(G.matrixWorld).clone()); const q = G.getWorldQuaternion(Q()).multiply(q1.setFromRotationMatrix(m1.makeBasis(down, palm, d))); hand.parent.getWorldQuaternion(q2); hand.quaternion.copy(q2.invert().multiply(q)); hand.updateMatrixWorld(true); this.fist(d.transformDirection(G.matrixWorld).clone());
  }
  // Fingers of the right hand closed round a stick; worked out once for each person
  fist(axis) {
    const names = [0, 1, 2, 3, 4].flatMap(f => ['', 1, 2].map(j => `Bip01_R_Finger${f}${j}`)).filter(n => this.all[n]); if (!this.closed) { this.closed = {}; for (const n of names) this.turnWorld(this.all[n], q1.setFromAxisAngle(axis, /Finger0/.test(n) ? .25 : n.length === 14 ? .75 : n.endsWith('1') ? 1.15 : .8).clone()); for (const n of names) this.closed[n] = this.all[n].quaternion.clone(); } for (const n of names) this.all[n].quaternion.copy(this.closed[n]);
  }
  // Keeps a foot at its place in the street while it carries weight, and sets both on the ground under them: slopes, kerbs, steps. `height(x, z)`: height of the street.
  plant(height, dt) {
    const G = this.group; G.updateMatrixWorld(true); const E = G.matrixWorld.elements, x0 = E[12], y0 = E[13], z0 = E[14], F = this.feet ||= ['L', 'R'].map(s => ({ s, foot: this.all[`Bip01_${s}_Foot`], toe: this.all[`Bip01_${s}_Toe0`], x: 0, z: 0, ox: 0, oz: 0, up: 0, held: false, ankle: V(), tip: V() })); let low = 0;
    if (Math.hypot(x0 - (this.px ?? 1e9), z0 - this.pz) > .6) for (const f of F) { f.held = false; f.ox = f.oz = f.up = 0; } this.px = x0; this.pz = z0;
    for (const f of F) {
      f.ankle.setFromMatrixPosition(f.foot.matrixWorld); f.tip.setFromMatrixPosition(f.toe.matrixWorld); const x = f.tip.x, z = f.tip.z, h = f.tip.y - y0; f.rest = Math.min(f.rest ?? 1, Math.max(.01, h)); const down = h < f.rest + (f.held ? .035 : .02);
      if (down) { if (!f.held) { f.held = true; f.x = x + f.ox; f.z = z + f.oz; } f.ox = f.x - x; f.oz = f.z - z; if (Math.hypot(f.ox, f.oz) > .16) f.held = false; } else f.held = false; if (!f.held) { const k = Math.exp(-dt * 11); f.ox *= k; f.oz *= k; }
      const g = Math.max(-.35, Math.min(.35, height(x + f.ox, z + f.oz) - y0)); f.up += (g - f.up) * Math.min(1, dt * 18); low = Math.min(low, f.up);
    }
    this.low = (this.low || 0) + (low - (this.low || 0)) * Math.min(1, dt * 10); this.root.position.y += this.low * 100; G.updateMatrixWorld(true); const pole = V(0, .1, 1).transformDirection(G.matrixWorld);
    for (const f of F) { const q = f.foot.getWorldQuaternion(Q()); this.reach(f.s, 'leg', f.ankle.clone().add(v6.set(f.ox, f.up, f.oz)), pole); f.foot.parent.getWorldQuaternion(q2); f.foot.quaternion.copy(q2.invert().multiply(q)); f.foot.updateMatrixWorld(true); }
  }
  turnWorld(b, d) { b.parent.getWorldQuaternion(q2); b.getWorldQuaternion(q3); q3.premultiply(d); b.quaternion.copy(q2.invert().multiply(q3)); b.updateMatrixWorld(true); }
  // Bends an arm or leg so that hand or ankle is at `to`, with the elbow or knee towards `pole` (world directions).
  reach(side, limb, to, pole) {
    const [a, b, c] = (limb === 'arm' ? ['UpperArm', 'Forearm', 'Hand'] : ['Thigh', 'Calf', 'Foot']).map(n => this.all[`Bip01_${side}_${n}`]), A = V().setFromMatrixPosition(a.matrixWorld), B = V().setFromMatrixPosition(b.matrixWorld), C = V().setFromMatrixPosition(c.matrixWorld), l1 = A.distanceTo(B), l2 = B.distanceTo(C), d = to.clone().sub(A), D = Math.min(d.length(), (l1 + l2) * .999); d.normalize(); const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), K = A.clone().addScaledVector(d, x).addScaledVector(p, h);
    this.turnWorld(a, q1.setFromUnitVectors(B.sub(A).normalize(), K.clone().sub(A).normalize()).clone()); B.setFromMatrixPosition(b.matrixWorld); C.setFromMatrixPosition(c.matrixWorld); this.turnWorld(b, q1.setFromUnitVectors(C.sub(B).normalize(), A.addScaledVector(d, D).sub(B).normalize()).clone());
  }
  // Sits: hip height above the group's origin, forward lean; hands and feet are group-space points.
  seat({ y, z = 0, lean = 0, hands, feet, knee = [.25, .1, 1], toes = 0, look = 0 }) {
    if (this.staff) this.staff.visible = false; const G = this.group; this.sample('idle', this.t, 1); this.root.position.set(0, y * 100, z * 100); G.updateMatrixWorld(true); const X = V(1, 0, 0).transformDirection(G.matrixWorld); this.turnWorld(this.all.Bip01_Spine, q1.setFromAxisAngle(X, lean * .5).clone()); this.turnWorld(this.all.Bip01_Spine1, q1.setFromAxisAngle(X, lean * .3).clone()); this.turnWorld(this.all.Bip01_Spine2, q1.setFromAxisAngle(X, lean * .2).clone()); this.turnWorld(this.all.Bip01_Head, q1.setFromAxisAngle(X, -lean * .75 + look).clone());
    for (const [s, i] of [['L', 1], ['R', -1]]) { const w = p => G.localToWorld(V(p[0] * i, p[1], p[2])); this.reach(s, 'leg', w(i > 0 ? feet[0] : feet[1]), V(knee[0] * i, knee[1], knee[2]).transformDirection(G.matrixWorld)); const f = this.all[`Bip01_${s}_Foot`], t = this.all[`Bip01_${s}_Toe0`], a = V().setFromMatrixPosition(f.matrixWorld), b = V().setFromMatrixPosition(t.matrixWorld).sub(a).normalize(), n = V(.12 * i, -.45 + toes, 1).normalize().transformDirection(G.matrixWorld); this.turnWorld(f, q1.setFromUnitVectors(b, n).clone()); this.reach(s, 'arm', w(i > 0 ? hands[0] : hands[1] || hands[0]), V(.8 * i, -.7, -.35).transformDirection(G.matrixWorld)); }
  }
}
