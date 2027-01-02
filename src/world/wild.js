// Tall grass and ferns on the verges of country roads, drawn round the player. `W.wild(x, z)` gives the share of tufts of grass and of ferns at a point, as [grass, ferns], or nothing where neither grows.
import * as THREE from 'three/webgpu';
import { float, hash, instanceIndex, mix, positionLocal, sin, transformNormalToView, uv, vec3 } from 'three/tsl';
import { clock, rgb, wet } from './materials.js';
const R = 36, GRASS = 11000, FERNS = 2000;
const geometry = (P, U) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); return g; };
// uv: x = share of the plant that is a seed head, y = height
function tuft() {
  const P = [], U = []; for (let i = 0; i < 15; i++) { const a = i * 2.4, d = .035 * Math.sqrt(i) * 1.5, x = Math.cos(a) * d, z = Math.sin(a) * d, h = .55 + .45 * Math.abs(Math.sin(i * 5.3)), c = Math.cos(i * 1.7), s = Math.sin(i * 1.7), lean = .1 + .22 * Math.abs(Math.sin(i * 3.1)), w = .0045, at = (t, o) => [x + Math.cos(a) * lean * t * t + c * o, h * t, z + Math.sin(a) * lean * t * t + s * o];
    const tri = (p, q, r, k) => { P.push(...p, ...q, ...r); U.push(k, p[1], k, q[1], k, r[1]); }; tri(at(0, -w), at(0, w), at(.55, w * .8), 0); tri(at(0, -w), at(.55, w * .8), at(.55, -w * .8), 0); tri(at(.55, -w * .8), at(.55, w * .8), at(1, 0), 0); if (i % 3 === 0) { tri(at(.8, -.002), at(.9, .011), at(1.06, 0), 1); tri(at(.8, .002), at(1.06, 0), at(.9, -.011), 1); } }
  return geometry(P, U);
}
function fern() {
  const P = [], U = []; for (let i = 0; i < 8; i++) { const a = i * .785 + Math.sin(i * 7) * .3, L = .75 + .3 * Math.abs(Math.sin(i * 2.9)), up = .75 + .3 * Math.sin(i * 4.1), c = Math.cos(a), s = Math.sin(a), at = (t, o, e = 0) => { const r = L * (.25 * t + .6 * t * t), y = up * L * (1.35 * t - .62 * t * t) - Math.abs(o) * .25 + e; return [c * r - s * o, y, s * r + c * o]; };
    const tri = (p, q, r) => { P.push(...p, ...q, ...r); U.push(0, p[1], 0, q[1], 0, r[1]); }; tri(at(0, -.006), at(0, .006), at(1, 0));
    for (let k = 0; k < 11; k++) { const t = .2 + k * .073, w = .25 * Math.sin(Math.min(1, (1.04 - t) * 1.35) * 1.57) * L; for (const e of [-1, 1]) tri(at(t, 0), at(t + .058, 0), at(t + .07, e * w)); } }
  return geometry(P, U);
}
export class Wild {
  constructor(scene, W) {
    this.W = W; this.at = [1e9, 1e9]; const h = uv().y, seed = hash(instanceIndex), make = (geo, n, colour) => { const m = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, roughness: .85 }); m.positionNode = positionLocal.add(vec3(sin(clock.mul(1.7).add(seed.mul(20))).mul(.05), 0, sin(clock.mul(1.3).add(seed.mul(31))).mul(.04)).mul(h.mul(h))); m.colorNode = colour.mul(mix(float(1), float(.75), wet)); m.normalNode = transformNormalToView(vec3(0, 1, 0)); const g = new THREE.InstancedMesh(geo, m, n); g.count = 0; g.frustumCulled = false; g.receiveShadow = true; g.visible = false; scene.add(g); return g; };
    this.grass = make(tuft(), GRASS, mix(mix(rgb('#3c4b20'), mix(rgb('#75873c'), rgb('#b0a05e'), seed), h.mul(1.25).clamp(0, 1)), rgb('#bfa873'), uv().x.mul(.8)));
    this.ferns = make(fern(), FERNS, mix(rgb('#26351a'), mix(rgb('#56792f'), rgb('#7c9440'), seed.mul(seed)), h.mul(1.5).clamp(0, 1)));
  }
  update(x, z) {
    const W = this.W; if (!W.wild || Math.hypot(x - this.at[0], z - this.at[1]) < 6) return; this.at = [x, z];
    for (const [g, step, k, cap, low, high] of [[this.grass, .33, 0, GRASS, .45, .8], [this.ferns, .62, 1, FERNS, .55, .75]]) {
      const a = g.instanceMatrix.array; let n = 0; for (let i = Math.floor((x - R) / step); i < (x + R) / step && n < cap; i++) for (let j = Math.floor((z - R) / step); j < (z + R) / step && n < cap; j++) {
        let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + k * 977 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h ^= h >>> 16; const u = (h & 1023) / 1023, v = (h >>> 10 & 1023) / 1023, w = (h >>> 20 & 1023) / 1023, X = (i + u) * step, Z = (j + v) * step, d = Math.hypot(X - x, Z - z); if (d > R) continue; const q = W.wild(X, Z); if (!q || w > q[k]) continue;
        const s = (low + high * v * u) * (1 - Math.max(0, d / R - .75) * 2.6), t = s * (.9 + .5 * v), c = Math.cos(u * 6.28) * t, e = Math.sin(u * 6.28) * t, o = n++ * 16; a.set([c, 0, e, 0, 0, s, 0, 0, -e, 0, c, 0, X, W.ground(X, Z) - .02, Z, 1], o);
      }
      g.count = n; g.visible = n > 0; g.instanceMatrix.needsUpdate = true;
    }
  }
}
