// The horse: a skinned model moved by computed gaits. Walk: four separate beats. Trot: diagonal pairs. Canter: three beats and a moment in the air.
// Each hoof has a path: on the ground it stays at one point of the street while the body passes over it, then it swings forward to the next. The joints of the leg follow from the place of the hoof.
import * as THREE from 'three/webgpu';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { cast, loadBody, shell } from './people.js'; import { bags, dress, eyes } from './coat.js';
export const loadHorse = async () => cast(await dress(await loadBody('./actors/horse.glb')));
// Order of legs: left hind, left fore, right hind, right fore. `off`: when each lands; `duty`: share of the cycle a hoof stays down; `lift`: height of the swing; `sink`: how much the body is lower than standing.
export const GAITS = { walk: { off: [0, .25, .5, .75], duty: .61, stride: v => .85 + .4 * v, lift: .09, sink: .03 }, trot: { off: [0, .5, .5, 1], duty: .37, stride: v => 1.25 + .28 * v, lift: .15, sink: .045 }, canter: { off: [0, .33, .33, .62], duty: .24, stride: v => 1.9 + .23 * v, lift: .2, sink: .06 } };
// Joints of the legs in the resting pose as [height, forward]; `flex`: how far each joint turns when the leg shortens, on the ground and in the air. The hind joints fold together, as tendons couple them in a horse;
// the knee of a foreleg is straight while it carries weight.
const LEGS = [0, 1, 2, 3].map(i => i % 2 ? { bones: ['UpperArm', 'Forearm', 'Hand', 'Finger0'], at: [[1.143, .623], [.801, .435], [.485, .448], [.192, .474]], toe: [0, .6], x: .149, flex: [[-1, 0], [-.45, 1]], least: -.5 } : { bones: ['Thigh', 'Calf', 'Foot', 'Toe0'], at: [[1.26, -.724], [.909, -.586], [.541, -.759], [.169, -.734]], toe: [0, -.63], x: .135, flex: [[1, -1], [1, -1.15]], least: -.42 }).map((l, i) => ({ ...l, side: i < 2 ? 'L_' : 'R_', seg: [0, 1, 2].map(k => [l.at[k + 1][0] - l.at[k][0], l.at[k + 1][1] - l.at[k][1]]), foot: [l.at[3][0] - l.toe[0], l.at[3][1] - l.toe[1]] }));
const smooth = u => u * u * (3 - 2 * u), turned = ([y, z], a) => [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)], angle = ([y, z]) => Math.atan2(-z, -y), J = new THREE.Vector3(), U = new THREE.Vector3(), I = new THREE.Matrix4();
export class Horse {
  // `far`: a horse of the crowd, with a quarter of the triangles
  constructor(body, far) {
    const kept = body.userData; body.userData = {}; this.group = SkeletonUtils.clone(body); body.userData = kept; if (far) this.group.traverse(m => { if (m.isSkinnedMesh && m.material.name === 'coat') m.geometry = kept.plain; }); this.group.updateMatrixWorld(true); this.b = {}; this.group.traverse(b => { if (b.isBone || b.name === 'Bip01') { const w = b.getWorldQuaternion(new THREE.Quaternion()); this.b[b.name.replace('horse_', '')] = { o: b, q: b.quaternion.clone(), w, i: w.clone().invert() }; } }); this.hip = this.b.Bip01.o.position.clone(); this.phase = 0; this.mix = { walk: 1, trot: 0, canter: 0 }; this.t = Math.random() * 20; this.amp = 0;
    const D = body.userData; for (const [n, g] of [['Spine', bags(D.leather, shell, D.surface)], ['Head', eyes(D.eye)]]) { const o = this.b[n].o; new THREE.Matrix4().copy(o.matrixWorld).invert().decompose(g.position, g.quaternion, g.scale); o.add(cast(g)); }
  }
  // Rotates a bone around a model axis (x: nodding forward is positive), on top of the pose of its parents.
  bend(n, x, y = 0, z = 0) { const b = this.b[n]; if (!b) return; E.set(x, y, z); A.setFromEuler(E); b.o.quaternion.copy(b.q).multiply(B.copy(b.i).multiply(A).multiply(b.w)); }
  // `yaw`: turning rate in radians a second; `ground(x, z)`: height of the street under a point of the horse's own space, for hooves on slopes, kerbs and steps
  update(v, dt, turn = 0, yaw = 0, ground = null) {
    const s = Math.abs(v), was = this.gait; this.t += dt; const want = s < (was === 'walk' ? 2.4 : 2.1) ? 'walk' : s < (was === 'canter' ? 4.9 : 5.4) ? 'trot' : 'canter'; let sum = 0; for (const k in this.mix) { this.mix[k] += ((k === want ? 1 : 0) - this.mix[k]) * Math.min(1, dt * 4); sum += this.mix[k]; } this.amp += (Math.min(1, s / .5) - this.amp) * Math.min(1, dt * 5); const mean = f => { let r = 0; for (const k in GAITS) r += f(GAITS[k]) * this.mix[k] / sum; return r; }, stride = mean(g => g.stride(s)), duty = mean(g => g.duty), lift = mean(g => g.lift), old = this.phase; this.phase += v * dt / stride; this.gait = want;
    // Hoof beats since the last step, for sound
    this.beats = 0; if (s > .3) for (const o of GAITS[want].off) if (Math.floor(this.phase - o) !== Math.floor(old - o)) this.beats++;
    const w = this.phase * Math.PI * 2, m = this.mix, A1 = this.amp, bob = (Math.sin(w * 2) * (m.walk * .018 + m.trot * .045) + Math.sin(w + .8) * m.canter * .075) * A1, rock = Math.sin(w) * m.canter * .07 * A1, idle = 1 - A1; this.bob = bob; this.rock = rock;
    this.b.Bip01.o.position.set(this.hip.x + Math.sin(w) * .8 * m.walk * A1, this.hip.y + (bob - mean(g => g.sink) * A1) * 100, this.hip.z); this.bend('Pelvis', rock); this.bend('Spine1', -rock * .4, turn * .06); this.bend('Spine2', 0, turn * .06);
    const nod = Math.sin(w * 2 + 1.2) * .05 * m.walk * A1 + Math.sin(w + 2.2) * .09 * m.canter * A1, low = idle * (.12 + .1 * Math.sin(this.t * .23)), ahead = m.canter * .2 * A1; this.bend('Neck1', nod + low + ahead, turn * .14); this.bend('Neck2', nod * .6 + low * .7, turn * .16); this.bend('Head', -nod * .8 + low * .5 - ahead * .3, turn * .14 + idle * .14 * Math.sin(this.t * .41)); const f = Math.max(0, Math.sin(this.t * .9) - .93) * 5; this.bend('Ear_L', f, 0, f); this.bend('Ear_R', -f * .5);
    const sw = Math.sin(this.t * 1.7) * .16 + Math.sin(this.t * .37) * .14; this.bend('Tail', -.95 + ahead * 1.6, 0, sw * .5); this.bend('Tail1', -.45 + ahead, 0, sw * .6); this.bend('Tail2', -.1, 0, sw * .8); this.bend('Tail3', -.05, 0, sw);
    this.legs(v, stride, duty, lift, yaw, ground, mean);
  }
  legs(v, stride, duty, lift, yaw, ground, mean) {
    this.group.updateMatrixWorld(true); I.copy(this.group.matrixWorld).invert(); const A1 = this.amp, T = Math.abs(v) > .05 ? stride / Math.abs(v) : 0;
    LEGS.forEach((l, i) => {
      const p = ((this.phase - mean(g => g.off[i])) % 1 + 1) % 1, half = stride * duty / 2, w = (i < 2 ? 1 : -1) * l.x, down = p < duty, u = down ? 0 : (p - duty) / (1 - duty);
      // Place of the toe `k` of a stance from its middle (-1 to 1): it moves back as the body advances, and to the side as the body turns
      const place = k => { const a = yaw * k * T * duty / 2, c = Math.cos(a), n = Math.sin(a); return [w * c - l.toe[1] * n, l.toe[1] * c + w * n - k * half]; };
      let x, z, y = 0, tilt = 0; if (down) { const k = 2 * p / duty - 1; [x, z] = place(k); tilt = k > .45 ? .55 * smooth((k - .45) / .55) : 0; } else { const [x0, z0] = place(1), [x1, z1] = place(-1), e = smooth(u), m = -2 * half * (1 - duty) / duty * .55, h = (u * (1 - u) * (1 - u) - u * u * (1 - u)) * m; x = x0 + (x1 - x0) * e; z = z0 + (z1 - z0) * e + h; y = lift * Math.sin(Math.PI * Math.pow(u, .85)) ** 1.3; tilt = u < .35 ? .55 + .65 * smooth(u / .35) : 1.2 * (1 - smooth((u - .35) / .65)); }
      x = w + (x - w) * A1; z = l.toe[1] + (z - l.toe[1]) * A1; y *= A1; tilt *= A1; if (ground) y += Math.max(-.3, Math.min(.3, ground(x, z)));
      const b = this.b[l.side + l.bones[0]].o, up = b.parent; J.setFromMatrixPosition(b.matrixWorld).applyMatrix4(I); const rest = this.b[up.name.replace('horse_', '')], q = Q1.setFromRotationMatrix(I).multiply(Q2.setFromRotationMatrix(U1.extractRotation(up.matrixWorld))).multiply(rest.i); U.set(0, 0, 1).applyQuaternion(q); const lean = Math.atan2(-U.y, U.z), foot = turned(l.foot, tilt), aim = [y + foot[0] - J.y, z + foot[1] - J.z], far = Math.hypot(...aim), air = down ? 0 : Math.sin(Math.PI * u) ** .5, f = [0, 1].map(k => l.flex[0][k] + (l.flex[1][k] - l.flex[0][k]) * air);
      // How far the leg must fold for the fetlock to come to its place
      const chain = k => { const a = turned(l.seg[0], 0), b = turned(l.seg[1], f[0] * k), c = turned(l.seg[2], (f[0] + f[1]) * k); return [a[0] + b[0] + c[0], a[1] + b[1] + c[1]]; }; let a = l.least, c = 1.7; for (let n = 0; n < 13; n++) { const k = (a + c) / 2; if (Math.hypot(...chain(k)) > far) a = k; else c = k; } const k = (a + c) / 2, r = angle(aim) - angle(chain(k)), side = Math.asin(Math.max(-.4, Math.min(.4, (x - J.x) / far)));
      this.bend(l.side + l.bones[0], r - lean, 0, side); this.bend(l.side + l.bones[1], f[0] * k); this.bend(l.side + l.bones[2], f[1] * k); this.bend(l.side + l.bones[3], tilt - r - (f[0] + f[1]) * k, 0, -side);
    });
  }
}
const A = new THREE.Quaternion(), B = new THREE.Quaternion(), E = new THREE.Euler(), Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), U1 = new THREE.Matrix4();
