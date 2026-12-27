// The horse: a skinned model moved by computed gaits. Walk: four separate beats. Trot: diagonal pairs. Canter: three beats and a moment in the air.
import * as THREE from 'three/webgpu';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { cast, loadBody, shell } from './people.js';
export const loadHorse = () => loadBody('./actors/horse.glb');
// Order of legs: left hind, left fore, right hind, right fore. `duty` is the share of the cycle a hoof stays down.
export const GAITS = { walk: { off: [0, .25, .5, .75], duty: .62, stride: 1.75, bob: .018, lift: .75 }, trot: { off: [0, .5, .5, 0], duty: .42, stride: 2.7, bob: .045, lift: 1 }, canter: { off: [.0, .33, .33, .62], duty: .3, stride: 3.9, bob: .075, lift: 1.15 } };
export class Horse {
  constructor(body) {
    this.group = SkeletonUtils.clone(body); this.group.updateMatrixWorld(true); this.b = {}; this.group.traverse(b => { if (b.isBone || b.name === 'Bip01') { const w = b.getWorldQuaternion(new THREE.Quaternion()); this.b[b.name.replace('horse_', '')] = { o: b, q: b.quaternion.clone(), w, i: w.clone().invert() }; } }); this.hip = this.b.Bip01.o.position.clone(); this.phase = 0; this.mix = { walk: 1, trot: 0, canter: 0 }; this.t = Math.random() * 20; this.amp = 0;
    const bags = new THREE.Group(), L = new THREE.MeshStandardMaterial({ color: '#4c2f1c', roughness: .7 }); for (const s of [-1, 1]) { const m = new THREE.Mesh(new RoundedBoxGeometry(.15, .34, .36, 4, .06), L); m.position.set(s * .33, 1.2, -.52); m.rotation.z = s * .12; bags.add(m); const c = shell(1.5); c.position.set(s * .405, 1.22, -.52); c.rotation.y = s * Math.PI / 2; bags.add(c); } const S = this.b.Spine.o; bags.updateMatrix(); const m = new THREE.Matrix4().copy(S.matrixWorld).invert(); m.decompose(bags.position, bags.quaternion, bags.scale); S.add(cast(bags));
  }
  // Rotates a bone around a model axis (x: nodding forward is positive), on top of the pose of its parents.
  bend(n, x, y = 0, z = 0) { const b = this.b[n]; if (!b) return; E.set(x, y, z); A.setFromEuler(E); b.o.quaternion.copy(b.q).multiply(B.copy(b.i).multiply(A).multiply(b.w)); }
  update(v, dt, turn = 0) {
    const s = Math.abs(v); this.t += dt; const want = s < 2.3 ? 'walk' : s < 5 ? 'trot' : 'canter'; let sum = 0; for (const k in this.mix) { this.mix[k] += ((k === want ? 1 : 0) - this.mix[k]) * Math.min(1, dt * 5); sum += this.mix[k]; } this.amp += (Math.min(1, s / .6) - this.amp) * Math.min(1, dt * 6); let stride = 0; for (const k in GAITS) stride += GAITS[k].stride * this.mix[k] / sum; stride *= .72 + .28 * Math.min(1.3, s / { walk: 1.6, trot: 3.6, canter: 7 }[want]); const old = this.phase; this.phase += v * dt / stride; this.gait = want;
    // Hoof beats since the last step, for sound
    this.beats = 0; if (s > .3) for (const o of GAITS[want].off) if (Math.floor(this.phase - o) !== Math.floor(old - o)) this.beats++;
    const legs = [['Thigh', 'Calf', 'Foot', 'L', 'Toe0'], ['UpperArm', 'Forearm', 'Hand', 'L'], ['Thigh', 'Calf', 'Foot', 'R', 'Toe0'], ['UpperArm', 'Forearm', 'Hand', 'R']];
    legs.forEach(([a, b, c, side, d], i) => { let swing = 0, fold = 0; for (const k in GAITS) { const g = GAITS[k], w = this.mix[k] / sum, p = ((this.phase - g.off[i]) % 1 + 1) % 1, reach = Math.min(.62, Math.asin(Math.min(.9, stride * g.duty / 2 / 1.25))); if (p < g.duty) swing += w * reach * (2 * p / g.duty - 1); else { const u = (p - g.duty) / (1 - g.duty), e = u * u * (3 - 2 * u); swing += w * reach * (1 - 2 * e); fold += w * g.lift * Math.sin(Math.PI * Math.pow(u, .8)); } } swing *= this.amp; fold *= this.amp;
      if (d) { this.bend(side + '_' + a, swing * .95 - fold * .3); this.bend(side + '_' + b, fold * .62); this.bend(side + '_' + c, -fold * .55 + swing * .06); this.bend(side + '_' + d, fold * .75); } else { this.bend(side + '_Clavicle', swing * .22); this.bend(side + '_' + a, swing * .78 - fold * .42); this.bend(side + '_' + b, -fold * .18); this.bend(side + '_' + c, fold * 1.25); } });
    const w = this.phase * Math.PI * 2, m = this.mix, A1 = this.amp, bob = (Math.sin(w * 2) * (m.walk * .018 + m.trot * .045) + Math.sin(w + .8) * m.canter * .075) * A1, rock = Math.sin(w) * m.canter * .07 * A1, idle = 1 - A1; this.bob = bob; this.rock = rock;
    this.b.Bip01.o.position.set(this.hip.x + Math.sin(w) * .8 * m.walk * A1, this.hip.y + bob * 100, this.hip.z); this.bend('Pelvis', rock); this.bend('Spine1', -rock * .4, turn * .06); this.bend('Spine2', 0, turn * .06);
    const nod = Math.sin(w * 2 + 1.2) * .05 * m.walk * A1 + Math.sin(w + 2.2) * .09 * m.canter * A1, low = idle * (.12 + .1 * Math.sin(this.t * .23)), ahead = m.canter * .2 * A1; this.bend('Neck1', nod + low + ahead, turn * .14); this.bend('Neck2', nod * .6 + low * .7, turn * .16); this.bend('Head', -nod * .8 + low * .5 - ahead * .3, turn * .14 + idle * .14 * Math.sin(this.t * .41)); const f = Math.max(0, Math.sin(this.t * .9) - .93) * 5; this.bend('Ear_L', f, 0, f); this.bend('Ear_R', -f * .5);
    const sw = Math.sin(this.t * 1.7) * .16 + Math.sin(this.t * .37) * .14; this.bend('Tail', -.95 + ahead * 1.6, 0, sw * .5); this.bend('Tail1', -.45 + ahead, 0, sw * .6); this.bend('Tail2', -.1, 0, sw * .8); this.bend('Tail3', -.05, 0, sw);
  }
}
const A = new THREE.Quaternion(), B = new THREE.Quaternion(), E = new THREE.Euler();
