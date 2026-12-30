// Keeps detailed buildings around the player and simple ones farther away. Work is spread over frames.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder } from '../engine/geometry.js';
import { house, farHouse } from './houses.js';
import { buildOccluderGrid } from '../engine/occlusion.js';
const SIZE = 96, WIDE = 240;
const grids = new WeakMap(); // one occluder grid shared by both city sets
export class City {
  // `only` picks the buildings this set holds: checked and estimated ones are kept apart so that each can be hidden.
  constructor(scene, W, M, special, only = () => true) {
    this.W = W; this.M = M; this.group = new THREE.Group(); scene.add(this.group); this.chunks = new Map(); this.reach = 165; this.supers = new Map();
    for (const b of W.buildings) { if (b.own && special[b.own] || !only(b)) continue; let x = 0, z = 0; for (let i = 0; i < b.r[0].length; i += 2) { x += b.r[0][i]; z += b.r[0][i + 1]; } x /= b.r[0].length / 2; z /= b.r[0].length / 2; const i = Math.floor(x / SIZE), j = Math.floor(z / SIZE), k = i + ',' + j; let c = this.chunks.get(k); if (!c) this.chunks.set(k, c = { key: k, x: (i + .5) * SIZE, z: (j + .5) * SIZE, list: [], near: null, y: b.y, top: -1e9, occluded: false }); c.top = Math.max(c.top, b.y + b.h); c.list.push(b); }
  }
  *far() { for (const c of this.chunks.values()) { const B = new Builder(c.x, c.y, c.z); for (const b of c.list) farHouse(B, b, this.W); c.far = B.build(this.M); this.group.add(c.far); freeze(c.far); yield; } }
  // Joins the simple models of 4 x 4 chunks, for blocks beyond WIDE metres; those cast no shadow.
  join() {
    for (const c of this.chunks.values()) { const k = Math.floor((c.x / SIZE) / 4) + ',' + Math.floor((c.z / SIZE) / 4); let S = this.supers.get(k); if (!S) this.supers.set(k, S = { x: (Math.floor(c.x / SIZE / 4) * 4 + 2) * SIZE, z: (Math.floor(c.z / SIZE / 4) * 4 + 2) * SIZE, list: [], on: null }); S.list.push(c); }
    for (const S of this.supers.values()) { const by = new Map(), g = S.mesh = new THREE.Group(); for (const c of S.list) c.far.traverse(m => { if (!m.isMesh) return; const q = m.geometry.clone().applyMatrix4(m.matrixWorld); q.translate(-S.x, 0, -S.z); (by.get(m.material) || by.set(m.material, []).get(m.material)).push(q); }); for (const [mat, l] of by) { const m = new THREE.Mesh(mergeGeometries(l), mat); m.position.set(S.x, 0, S.z); g.add(m); } this.group.add(g); freeze(g); }
  }
  // A joined block shows only while at least one of its chunks is not
  // occluded; a single chunk shows only while it is not occluded and
  // its block is not joined. Detailed chunks are never occluded: the
  // worker only hides chunks beyond the detailed reach.
  applyVisibility() {
    for (const S of this.supers.values()) {
      if (S.mesh) S.mesh.visible = !!S.on && S.list.some(c => !c.occluded);
      for (const c of S.list) if (c.far) c.far.visible = !S.on && !c.occluded;
    }
  }
  // Starts the occlusion worker. Failure leaves everything visible,
  // which is the safe direction.
  startOcclusion() {
    try {
      let grid = grids.get(this.W);
      if (!grid) { grid = buildOccluderGrid(this.W); grids.set(this.W, grid); }
      const worker = this.occlusionWorker = new Worker(
        new URL('../engine/occlusion-worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = event => {
        if (event.data.kind !== 'hidden') return;
        const hidden = new Set(event.data.keys);
        let changed = false;
        for (const c of this.chunks.values()) {
          const occluded = hidden.has(c.key) && !c.near;
          if (occluded !== c.occluded) { c.occluded = occluded; changed = true; }
        }
        this.occludedCount = hidden.size;
        if (changed) this.applyVisibility();
      };
      worker.onerror = () => { this.occlusionWorker = null; };
      const top = grid.top.slice();
      worker.postMessage({
        kind: 'init', top: top.buffer, nx: grid.nx, nz: grid.nz,
        cell: grid.cell, bounds: grid.bounds,
        chunks: [...this.chunks.values()].map(c => ({ key: c.key, x: c.x, z: c.z, y: c.top, radius: SIZE * .72 })),
      }, [top.buffer]);
    } catch (error) {
      console.warn('occlusion worker did not start', error);
      this.occlusionWorker = null;
    }
  }
  askOcclusion(x, y, z) {
    if (!this.occlusionWorker) return;
    const last = this.occlusionAt;
    if (last && Math.hypot(x - last.x, z - last.z) < 8 && Math.abs(y - last.y) < 3) return;
    this.occlusionAt = { x, y, z };
    this.occlusionWorker.postMessage({ kind: 'camera', camera: { x, y, z } });
  }
  detail(x, z) { for (const S of this.supers.values()) { const d = Math.hypot(Math.max(0, Math.abs(S.x - x) - SIZE * 2), Math.max(0, Math.abs(S.z - z) - SIZE * 2)), on = d > WIDE; if (on !== S.on) { S.on = on; this.applyVisibility(); } if (!on) for (const c of S.list) { const k = this.gap(c, x, z) < 230; if (k !== c.cast) { c.cast = k; c.far.traverse(m => m.layers[k ? 'enable' : 'disable'](1)); } } } }
  // Distance from a point to the square of a chunk.
  gap(c, x, z) { return Math.hypot(Math.max(0, Math.abs(c.x - x) - SIZE / 2), Math.max(0, Math.abs(c.z - z) - SIZE / 2)); }
  update(x, z, budget = 4, cameraY = null) {
    const t = performance.now(); if (t > (this.next || 0)) { this.next = t + 300; this.detail(x, z); if (cameraY !== null) this.askOcclusion(x, cameraY, z); for (const c of this.chunks.values()) if (c.near) { const close = this.gap(c, x, z) < 42; if (close !== c.close) { c.close = close; for (const m of c.near.children) if (/trim|iron|bars|paint|roof/.test(m.name)) m.layers[close ? 'enable' : 'disable'](1); } } }
    if (!this.job) { let best = null, bd = this.reach; for (const c of this.chunks.values()) { const d = this.gap(c, x, z); if (c.near && d > this.reach + 60) { this.group.remove(c.near); c.near.traverse(o => o.geometry?.dispose()); c.near = null; c.close = undefined; c.far.traverse(o => o.layers.enable(0)); } if (!c.near && d < bd) { bd = d; best = c; } } if (best) this.job = { c: best, B: new Builder(best.x, best.y, best.z), i: 0 }; }
    const J = this.job; if (!J) return false;
    while (J.i < J.c.list.length) { const b = J.c.list[J.i++]; try { house(J.B, b, this.W); } catch (e) { console.warn('building', b.id, e.message); } if (performance.now() - t > budget) return true; }
    J.c.near = J.B.build(this.M); this.group.add(J.c.near); freeze(J.c.near); J.c.far.traverse(o => o.layers.disable(0)); // from here on it only casts shadows
    for (const m of J.c.near.children) m.layers.disable(1); this.job = null; return true;
  }
}
export function freeze(o) { o.updateMatrixWorld(true); o.traverse(c => { c.matrixAutoUpdate = false; c.matrixWorldAutoUpdate = false; }); }
