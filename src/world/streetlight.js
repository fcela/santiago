// Light and reflections of the street in the surfaces: walls and paving take the light that the walls opposite and the ground send back,
// and glass and wet paving show the houses across the street. Both use the height and colour grid of `src/engine/streetlight.js`.
import * as THREE from 'three/webgpu';
import { Break, Fn, If, Loop, abs, cameraPosition, clamp, dot, float, floor, fract, hash, length, lights, log2, max, min, mix, normalWorldGeometry, normalize, positionWorld, pow, reflect, smoothstep, step, texture, texture3D, uniform, vec2, vec3, vec4 } from 'three/tsl';
import { CELL, FLOORS, SIZE, STEP, bake, cityGrid } from '../engine/streetlight.js';
const BASE = 200, SPAN = CELL * SIZE, STRIDE = 20; // zero of the stored heights; width of the lit area; metres walked before it is worked out again
export class StreetLight {
  constructor(W, stage) {
    this.W = W; this.stage = stage; const nx = Math.ceil(W.width / STEP), nz = Math.ceil(W.depth / STEP), box = () => { const t = new THREE.Data3DTexture(new Uint16Array(SIZE * SIZE * FLOORS * 8), SIZE, SIZE, FLOORS * 2); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
    this.box = box(); // colour of the light in the lower half of the layers, direction in the upper half: one texture, because a surface may read only 16
    this.tops = new THREE.DataTexture(new Uint16Array(nx * nz * 2), nx, nz, THREE.RGFormat, THREE.HalfFloatType); this.walls = new THREE.DataTexture(new Uint8Array(nx * nz * 4), nx, nz); for (const t of [this.tops, this.walls]) { t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; }
    const lx = this.lx = Math.ceil(W.width / 4), lz = this.lz = Math.ceil(W.depth / 4); this.posts = new THREE.DataTexture(new Uint16Array(lx * lz * 4), lx, lz, THREE.RGBAFormat, THREE.HalfFloatType); this.posts.needsUpdate = true; // for each 4 m square, where its two nearest lamps are
    this.origin = uniform(new THREE.Vector2()); this.on = uniform(0); this.mean = uniform(new THREE.Color(.1, .095, .08)); this.lights = lights([stage.sun]); this.at = null; this.id = 0; this.done = 0;
  }
  // The buildings are final only after all models have set their heights
  begin() {
    const G = this.grid = cityGrid(this.W); const H = THREE.DataUtils.toHalfFloat, d = this.tops.image.data; for (let i = 0; i < G.top.length; i++) { d[i * 2] = H(Math.max(0, G.top[i] - BASE)); d[i * 2 + 1] = H(Math.max(0, G.floor[i] - BASE)); } this.walls.image.data.set(G.rgb); this.tops.needsUpdate = this.walls.needsUpdate = true;
    try { const w = this.worker = new Worker(new URL('../engine/streetlight-worker.js', import.meta.url), { type: 'module' }); w.onmessage = e => { this.busy = false; if (e.data.id === this.id) this.take(e.data); }; w.onerror = e => { console.warn('light of the streets stays on the main thread', e.message); this.worker = null; this.busy = false; }; w.postMessage({ grid: G }); } catch { this.worker = null; }
  }
  // Lamps: [x, y, z] of each
  lamps(list) {
    const { W, lx, lz } = this, R = 18, near = new Map(), H = THREE.DataUtils.toHalfFloat; for (const [x, , z] of list) { const u = x - W.bounds.x0, v = z - W.bounds.z0; for (let j = Math.max(0, Math.floor((v - R) / 4)); j <= Math.min(lz - 1, (v + R) / 4); j++) for (let i = Math.max(0, Math.floor((u - R) / 4)); i <= Math.min(lx - 1, (u + R) / 4); i++) { const dx = u - (i + .5) * 4, dz = v - (j + .5) * 4, k = j * lx + i, l = near.get(k) || near.set(k, []).get(k); l.push([dx * dx + dz * dz, dx, dz]); } }
    const d = this.posts.image.data.fill(H(500)); for (const [k, l] of near) { l.sort((a, b) => a[0] - b[0]); l.slice(0, 2).forEach((p, n) => { d[k * 4 + n * 2] = H(p[1]); d[k * 4 + n * 2 + 1] = H(p[2]); }); } this.posts.needsUpdate = true;
  }
  // Height of the ground, and the light of the two nearest lamps on this point
  ground = p => texture(this.tops, p.sub(vec2(this.W.bounds.x0, this.W.bounds.z0)).div(vec2(this.W.width, this.W.depth))).g.add(BASE);
  lamplight(on) {
    const { W, lx, lz } = this, q = positionWorld.xz.sub(vec2(W.bounds.x0, W.bounds.z0)).div(4), c = floor(q).add(.5), t = texture(this.posts, c.div(vec2(lx, lz)), 0), up = positionWorld.y.sub(this.ground(positionWorld.xz)); let s = float(0);
    for (const o of [t.xy, t.zw]) { const l = vec3(c.x.sub(q.x).mul(4).add(o.x), float(3.75).sub(up), c.y.sub(q.y).mul(4).add(o.y)), d = max(dot(l, l), .5); s = s.add(max(dot(normalWorldGeometry, l).div(d.sqrt()), 0).div(d.add(.6)).mul(smoothstep(300, 90, d))); }
    return vec3(1, .6, .27).mul(s).mul(on).mul(26);
  }
  light() { const s = this.stage, c = s.sun.color, p = s.sun.intensity; return { sun: [c.r * p, c.g * p, c.b * p], dir: s.dir.toArray(), sky: s.skylight.value.toArray() }; }
  take(r) { this.box.image.data.set(r.colour); this.box.image.data.set(r.from, r.colour.length); this.box.needsUpdate = true; this.origin.value.set(r.x, r.z); this.mean.value.setRGB(...r.mean); this.on.value = 1; this.stage.returned(r.mean); this.done++; }
  // `now` waits for the result; otherwise it arrives some frames later
  update(x, z, now) {
    const mood = this.stage.moodId; if (!this.grid || this.busy && !now) return; if (this.at && this.mood === mood && Math.hypot(x - this.at[0], z - this.at[1]) < STRIDE) return;
    this.at = [x, z]; this.mood = mood; this.id++; if (now || !this.worker) this.take(bake(this.grid, x, z, this.light())); else { this.busy = true; this.worker.postMessage({ x, z, light: this.light(), id: this.id }); }
  }
  // Light returned to this point of a surface, as a multiple of its colour
  returned(groundAt) {
    const n = normalWorldGeometry, p = positionWorld, up = max(p.y.sub(groundAt(p.xz)), 0), k = clamp(log2(up.div(1.5).add(1)).sub(1), 0, FLOORS - 1), q = p.xz.add(n.xz.mul(1.6)).sub(this.origin).div(SPAN), at = l => vec3(q, k.add(l + .5).div(FLOORS * 2)), a = texture3D(this.box, at(0)), d = texture3D(this.box, at(FLOORS));
    const share = max(a.a, .001), near = max(abs(q.x.sub(.5)), abs(q.y.sub(.5))), inside = smoothstep(.49, .4, near).mul(smoothstep(.03, .3, a.a)).mul(this.on); return mix(vec3(this.mean).mul(.9), a.rgb.div(share).mul(max(dot(n, d.xyz.div(share)).mul(2).add(1), 0)), inside);
  }
  // What a mirror with normal `n` shows at this point: colour, and 1 where it is a building or the ground, 0 where it is the sky
  mirror(n, groundAt, on, soft = .01) { // soft: blur of the window pattern, for wet stone
    const { W, stage: S } = this, at = p => p.sub(vec2(W.bounds.x0, W.bounds.z0)).div(vec2(W.width, W.depth)), top = p => texture(this.tops, at(p), 0).r.add(BASE);
    return Fn(() => {
      const dir = reflect(positionWorld.sub(cameraPosition).normalize(), n).toVar(), from = positionWorld.add(normalWorldGeometry.mul(vec3(2.4, .3, 2.4))).toVar(), t = float(1.2).toVar(), dt = float(1.3).toVar(), hit = float(0).toVar(), out = vec4(0).toVar();
      Loop(22, () => { const p = from.add(dir.mul(t)); If(top(p.xz).greaterThan(p.y), () => { hit.assign(1); Break(); }); t.addAssign(dt); dt.mulAssign(1.17); });
      If(hit.greaterThan(.5), () => {
        const b = t.toVar(), a = max(t.sub(dt), 0).toVar(); Loop(4, () => { const m = a.add(b).mul(.5), p = from.add(dir.mul(m)); If(top(p.xz).greaterThan(p.y), () => { b.assign(m); }).Else(() => { a.assign(m); }); });
        const p = from.add(dir.mul(b)).toVar(), q = p.xz.add(dir.xz.mul(1.2)), e = 2, g = vec2(top(q.add(vec2(e, 0))).sub(top(q.sub(vec2(e, 0)))), top(q.add(vec2(0, e))).sub(top(q.sub(vec2(0, e))))), H = top(q), base = groundAt(p.xz), wall = step(1.5, H.sub(base)), w = normalize(g.negate().add(vec2(1e-4))), N = mix(vec3(0, 1, 0), vec3(w.x, 0, w.y), wall);
        const s = S.sunray, shade = float(1).toVar(), o = p.add(N.mul(2.6)); for (const d of [2, 5, 9, 15, 24, 38]) shade.mulAssign(step(top(o.xz.add(s.xz.mul(d))), o.y.add(s.y.mul(d))));
        const raw = texture(this.walls, at(q), 0).rgb, high = p.y.sub(base), along = mix(p.x, p.z, step(abs(w.y), abs(w.x))), fv = fract(high.div(3.05)), fu = fract(along.div(2.35)), pane = smoothstep(.3 - soft, .3 + soft, fv).mul(smoothstep(.82 + soft, .82 - soft, fv)).mul(smoothstep(.3 - soft, .3 + soft, fu)).mul(smoothstep(.7 + soft, .7 - soft, fu)).mul(1 - soft * 2).mul(wall).mul(smoothstep(75, 30, b));
        const tile = smoothstep(1.3, .7, top(p.xz.add(dir.xz.mul(3.4))).sub(p.y)).mul(wall), c = mix(mix(raw.mul(raw), vec3(.02, .025, .03), pane.mul(.85)), vec3(.2, .1, .065), tile);
        const lit = step(hash(floor(along.div(2.35)).mul(13.1).add(floor(high.div(3.05)).mul(47.7)).add(9000)), .42).mul(pane).mul(on); out.assign(vec4(vec3(1, .5, .17).mul(lit).mul(2.2).add(c.mul(S.sunlight.mul(max(dot(N, s), 0)).mul(shade).div(Math.PI).add(S.skylight.mul(mix(float(.8), float(.5), wall))).add(this.mean))), 1));
      }); return out;
    })();
  }
}
// Rings where raindrops meet standing water: in each square one drop falls again and again at its own time. Returns a slope.
export const rings = (p, clock) => { let s = vec2(0); for (const [k, r] of [[2.6, 1.1], [4.1, 1.5]]) { const q = p.mul(k).add(k * 7), i = floor(q), id = i.x.mul(17.3).add(i.y.mul(91.7)), t = clock.mul(r).add(hash(id.add(5000)).mul(9)), n = floor(t), age = fract(t), c = vec2(hash(id.add(n.mul(3.1)).add(1000)), hash(id.add(n.mul(5.7)).add(3000))).mul(.4).add(.3), d = fract(q).sub(c), l = length(d), wave = l.sub(age.mul(.3)); s = s.add(d.div(max(l, .01)).mul(wave.mul(70).sin()).mul(smoothstep(.07, 0, abs(wave))).mul(age.oneMinus())); } return s; };
export const fresnel = (n, f0) => { const v = positionWorld.sub(cameraPosition).normalize(); return pow(float(1).sub(clamp(abs(dot(v, n)), 0, 1)), 5).mul(1 - f0).add(f0); };
