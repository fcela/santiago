// Trees and grass. Trees near the player are detailed models, those farther away simplified ones, distant ones rounded shapes.
import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Fn, attribute, cameraPosition, clamp, dot, float, hash, instanceIndex, length, max, mix, normalViewGeometry, normalWorld, transformNormalToView, positionLocal, positionWorld, pow, sin, smoothstep, texture, uv, varying, vec2, vec3 } from 'three/tsl';
import { clock, rgb, sunward, wet } from './materials.js';
import { oldTown } from './ground.js';
import { Wild } from './wild.js';
const KINDS = [['oak', 12.5, 9, '#839a68'], ['plane', 13.2, 9, '#98a872'], ['pine', 15.4, 9, '#6f8463'], ['gum', 20, 9, '#8fa092'], ['oak', 12.5, 9, '#8a5560']];
const LOD = [55, 170, 520, 1500], CAP = [90, 600, 4000, 9000], WIDTH = Math.cos(1.05); // trees outside a cone of 60 degrees each side of the view are left out
export class Plants {
  static async load(scene, W, M) {
    const load = async n => [await new GLTFLoader().loadAsync(`./trees/${n}.glb`), await new THREE.TextureLoader().loadAsync(`./trees/${n}.webp`)], got = {}, files = await Promise.all(KINDS.map(([n]) => got[n] ||= load(n))); return new Plants(scene, W, M, files);
  }
  constructor(scene, W, M, files) {
    this.W = W; this.scene = scene; this.at = [1e9, 1e9, 0, 0]; this.kinds = []; const S = M.shared, gust = (p, k) => sin(clock.mul(1.1).add(p.x.mul(.07)).add(p.z.mul(.05))).mul(.6).add(sin(clock.mul(2.7).add(p.x.mul(.9)).add(p.y.mul(.6))).mul(.25)).mul(k);
    KINDS.forEach(([name, tall, , colour], k) => {
      const [g, map] = files[k]; map.colorSpace = THREE.SRGBColorSpace; map.flipY = false; map.anisotropy = 4; const part = n => g.scene.getObjectByName(n).geometry;
      const leaf = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, alphaTest: .42 }), t = texture(map, uv()), seed = hash(instanceIndex), l = dot(t.rgb, vec3(.35, .5, .15)), base = k === 3 ? vec3(l).mul(rgb('#8fa58e')).mul(1.15) : k === 4 ? vec3(l).mul(rgb(colour)).mul(1.1) : t.rgb.mul(rgb(colour)).mul(1.3);
      leaf.colorNode = base.mul(mix(vec3(.78, .86, .8), vec3(1.16, 1.06, .86), seed)).mul(mix(float(1), float(.7), wet)); leaf.opacityNode = t.a; leaf.roughnessNode = mix(float(.95), float(.7), wet); leaf.envMapIntensity = .6;
      // Light shining through the leaves when looking towards the sun
      leaf.emissiveNode = base.mul(vec3(1, 1.05, .4)).mul(pow(max(dot(positionWorld.sub(cameraPosition).normalize(), sunward), 0), 3)).mul(.35).mul(float(1).sub(wet)); leaf.normalNode = normalViewGeometry;
      const sway = Fn(() => { const p = positionLocal, h = smoothstep(2, 12, attribute('position').y); return p.add(vec3(gust(p, .16), gust(p.zxy, .05), gust(p.zyx, .12)).mul(h)); })(); leaf.positionNode = sway;
      const wood = new THREE.MeshStandardNodeMaterial({ roughness: .95 }); wood.colorNode = S.T.bark ? texture(S.T.bark.c.map, uv().mul(vec2(1, .5))).depth(S.T.bark.c.layer).rgb.mul(k === 3 ? 2.1 : k === 1 ? 1.7 : 1.05) : rgb('#5b5042'); wood.positionNode = sway;
      const far = new THREE.MeshStandardNodeMaterial({ roughness: .95 }), n = S.N(positionWorld.xz.add(positionWorld.y).mul(.11)).r; far.colorNode = rgb(['#46552c', '#55612f', '#2c3a24', '#4d5c48', '#3d2229'][k]).mul(n.mul(1.1).add(.4)).mul(smoothstep(-.7, .9, normalWorld.y).mul(.55).add(.55)).mul(mix(vec3(.8, .9, .85), vec3(1.15, 1.05, .85), seed));
      const add = (geo, mat, cap, cast) => { const m = new THREE.InstancedMesh(geo, mat, cap); m.count = 0; m.frustumCulled = false; m.castShadow = cast; m.receiveShadow = true; if (cast) m.layers.enable(1); m.matrixAutoUpdate = false; scene.add(m); return m; };
      this.kinds.push({ tall, sets: [[add(part('near_wood'), wood, CAP[0], true), add(part('near_leaf'), leaf, CAP[0], true)], [add(part('mid_wood'), wood, CAP[1], false), add(part('mid_leaf'), leaf, CAP[1], false)], [add(crown(k, tall, 2), far, CAP[2], false)], [add(crown(k, tall, 1), far, CAP[3], false)], [add(crown(k, tall, 1), far, CAP[1], true)]] }); this.kinds.at(-1).sets[4][0].layers.disable(0); // simple shapes that only cast the shadows of trees at middle distance
    });
    // Trees standing in a building or in the middle of a street are left out; a sixth value of 1 marks a tree seen on a pavement.
    this.trees = []; const r = W.route; let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647; for (const [x, z, h, k, r, kerb] of W.trees) { const a = R() * 6.28, s = R(); if (W.blocked(x, z) || (!kerb && W.way(x, z) < .7) || (x > -62 && x < 40 && z > -50 && z < 72) || (x > 60 && x < 150 && z > -100 && z < -30) || (x > 90 && x < 176 && z > -34 && z < 82) || (x > 232 && x < 292 && z > -72 && z < -50) || (x > 296 && x < 322 && z > -116 && z < -98) || W.onRoute(x, z).d < 1.8) continue; // the photographs show no tall trees in Obradoiro, Inmaculada and Cervantes, nor in front of the Capela de Ánimas
      this.trees.push([x, W.ground(x, z) - .1, z, Math.max(4, h) / KINDS[k][1], a, k, r ? Math.max(.75, Math.min(1.5, r * 1.15 / (.42 * Math.max(4, h)))) : .9 + s * .25]); W.disc(x, z, .4); }
    this.grass(S); this.wild = new Wild(scene, W);
  }
  grass(S) {
    const N = this.blades = 60000, R = 30, geo = new THREE.BufferGeometry(), P = [], U = [], I = []; for (let c = 0; c < 7; c++) { const a = c * 2.4, x = Math.cos(a), z = Math.sin(a), o = P.length / 3, w = .005, ox = Math.cos(c * 1.9) * .024 * c, oz = Math.sin(c * 1.9) * .024 * c, tl = .6 + .4 * Math.abs(Math.sin(c * 5.1)); for (const [s, y, b] of [[-1, 0, 0], [1, 0, 0], [-.7, .5, .02], [.7, .5, .02], [0, 1, .07]]) { P.push(ox + x * w * s + z * b, y * tl, oz + z * w * s - x * b); U.push(s, y); } I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); geo.setIndex(I);
    const m = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, roughness: .8 }), h = uv().y, seed = hash(instanceIndex); m.positionNode = positionLocal.add(vec3(sin(clock.mul(1.9).add(positionLocal.x.mul(.6)).add(positionLocal.z.mul(.4))).mul(.07), 0, sin(clock.mul(1.4).add(positionLocal.x.mul(.3))).mul(.05)).mul(h.mul(h)));
    m.colorNode = mix(rgb('#33431c'), mix(rgb('#5f7a34'), rgb('#8a9152'), seed.mul(seed)), h.mul(.85).add(.1)).mul(mix(float(1), float(.75), wet)); m.normalNode = transformNormalToView(vec3(0, 1, 0)); const g = this.lawn = new THREE.InstancedMesh(geo, m, N); g.count = 0; g.frustumCulled = false; g.receiveShadow = true; this.scene.add(g); this.lawnAt = [1e9, 1e9]; this.lawnR = R;
  }
  // `green(x, z)` tells whether grass grows at a point.
  sow(x, z, green) {
    if (Math.hypot(x - this.lawnAt[0], z - this.lawnAt[1]) < 7) return; this.lawnAt = [x, z]; const R = this.lawnR, g = this.lawn, a = g.instanceMatrix.array; let n = 0; const step = .2;
    for (let i = Math.floor((x - R) / step); i < (x + R) / step && n < this.blades; i++) for (let j = Math.floor((z - R) / step); j < (z + R) / step && n < this.blades; j++) { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h ^= h >>> 16; const u = (h & 1023) / 1023, v = (h >>> 10 & 1023) / 1023, w = (h >>> 20 & 1023) / 1023, X = (i + u) * step, Z = (j + v) * step, d = Math.hypot(X - x, Z - z); if (d > R || !green(X, Z)) continue; const s = (.09 + .16 * w * w) * (1 - Math.max(0, d / R - .7) * 2.4), t = 1 + w * .5, c = Math.cos(u * 6.3) * t, e = Math.sin(u * 6.3) * t, o = n++ * 16; a.set([c, 0, e, 0, 0, s, 0, 0, -e, 0, c, 0, X, this.W.ground(X, Z) - .01, Z, 1], o); }
    g.count = n; g.instanceMatrix.needsUpdate = true;
  }
  // (vx, vz) is the direction of the view.
  update(x, z, green, force, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz) || 1; vx /= v; vz /= v; if (green) { this.sow(x, z, green); this.wild.update(x, z); } if (!force && Math.hypot(x - this.at[0], z - this.at[1]) < 9 && vx * this.at[2] + vz * this.at[3] > .985) return; this.at = [x, z, vx, vz]; const n = KINDS.map(() => [0, 0, 0, 0, 0]), close = KINDS.map(() => []);
    // In a wood with more trees than the set of detailed models holds, the nearest ones get them
    for (const [X, , Z, , , k] of this.trees) { const d = Math.hypot(X - x, Z - z); if (d < LOD[0]) close[k].push(d); } const reach = close.map((c, k) => c.length > CAP[0] ? c.sort((a, b) => a - b)[CAP[0] - 1] : LOD[0]);
    for (const [X, Y, Z, s, a, k, w] of this.trees) { const d = Math.hypot(X - x, Z - z); let l = LOD.findIndex(r => d < r); if (l < 0) continue; if (!l && d > reach[k]) l = 1; const seen = l === 0 || !(vx || vz) || (X - x) * vx + (Z - z) * vz > d * WIDTH; if (!seen && l > 1) continue; while (l < 3 && n[k][l] >= CAP[l]) l++; if (n[k][l] >= CAP[l]) continue; for (const L of l === 1 ? (seen ? [1, 4] : [4]) : [l]) { if (L === 4 && n[k][4] >= CAP[1]) continue; const c = Math.cos(a) * s * w, e = Math.sin(a) * s * w, o = n[k][L]++ * 16; for (const m of this.kinds[k].sets[L]) { const A = m.instanceMatrix.array; A[o] = c; A[o + 1] = 0; A[o + 2] = -e; A[o + 3] = 0; A[o + 4] = 0; A[o + 5] = s; A[o + 6] = 0; A[o + 7] = 0; A[o + 8] = e; A[o + 9] = 0; A[o + 10] = c; A[o + 11] = 0; A[o + 12] = X; A[o + 13] = Y; A[o + 14] = Z; A[o + 15] = 1; } } }
    this.kinds.forEach((K, k) => K.sets.forEach((s, l) => { for (const m of s) { m.count = n[k][l]; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; } }));
  }
}
// Rounded crown on a stem for trees far away.
function crown(k, tall, fine) { const g = new THREE.IcosahedronGeometry(1, fine), p = g.attributes.position, v = new THREE.Vector3(), W = [.42, .42, .3, .28, .42][k] * tall, H = [.38, .38, .42, .36, .38][k] * tall; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const b = 1 + .16 * Math.sin(v.x * 7 + v.y * 5) * Math.cos(v.z * 6 + v.y * 3); const taper = k === 2 ? 1 - .45 * v.y : 1; p.setXYZ(i, v.x * W * b * taper, tall - H + v.y * H * b, v.z * W * b * taper); } g.computeVertexNormals(); return g; }
