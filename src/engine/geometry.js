// Collects triangles per material and turns them into meshes. Positions are absolute; every chunk has its own origin.
import * as THREE from 'three/webgpu';
class Part {
  constructor() { this.n = 0; this.cap = 1024; this.p = new Float32Array(this.cap * 3); this.q = new Float32Array(this.cap * 3); this.u = new Float32Array(this.cap * 2); this.c = new Float32Array(this.cap * 4); this.i = []; }
  grow() { this.cap *= 2; for (const [k, s] of [['p', 3], ['q', 3], ['u', 2], ['c', 4]]) { const a = new Float32Array(this.cap * s); a.set(this[k]); this[k] = a; } }
  vertex(x, y, z, nx, ny, nz, u, v, c) { if (this.n === this.cap) this.grow(); const n = this.n; this.p[n * 3] = x; this.p[n * 3 + 1] = y; this.p[n * 3 + 2] = z; this.q[n * 3] = nx; this.q[n * 3 + 1] = ny; this.q[n * 3 + 2] = nz; this.u[n * 2] = u; this.u[n * 2 + 1] = v; this.c[n * 4] = c[0]; this.c[n * 4 + 1] = c[1]; this.c[n * 4 + 2] = c[2]; this.c[n * 4 + 3] = c[3] ?? 0; return this.n++; }
}
const WHITE = [1, 1, 1, 0], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export class Builder {
  constructor(ox = 0, oy = 0, oz = 0) { this.o = [ox, oy, oz]; this.parts = new Map(); this.color = WHITE; this.uv = [0, 0]; }
  part(m) { let p = this.parts.get(m); if (!p) this.parts.set(m, p = new Part()); return p; }
  v(P, a, n, u, v, c = this.color) { return P.vertex(a[0] - this.o[0], a[1] - this.o[1], a[2] - this.o[2], n[0], n[1], n[2], u + this.uv[0], v + this.uv[1], c); }
  // Flat polygon with corners in counter-clockwise order seen from outside; uv: one pair per corner.
  poly(m, pts, uv, c = this.color, n) {
    n ||= unit(cross(sub(pts[1], pts[0]), sub(pts.at(-1), pts[0]))); const P = this.part(m), s = P.n; pts.forEach((p, i) => this.v(P, p, n, uv[i][0], uv[i][1], c));
    for (let i = 2; i < pts.length; i++) P.i.push(s, s + i - 1, s + i);
  }
  quad(m, a, b, c, d, u0 = 0, v0 = 0, u1 = 1, v1 = 1, col = this.color, n) { this.poly(m, [a, b, c, d], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], col, n); }
  // Grid of points [row][column] with smooth normals. Where a row shrinks to a point, the direction across comes from the row beside it.
  grid(m, pts, uv, c = this.color, closed = false) {
    const P = this.part(m), R = pts.length, C = pts[0].length, s = P.n;
    for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) { const l = pts[r][k ? k - 1 : closed ? C - 2 : 0], q = pts[r][k < C - 1 ? k + 1 : closed ? 1 : C - 1], d = pts[r ? r - 1 : 0][k], t = pts[r < R - 1 ? r + 1 : r][k]; let across = sub(q, l); if (Math.hypot(...across) < 1e-6) { const o = pts[r ? r - 1 : 1]; across = sub(o[k < C - 1 ? k + 1 : closed ? 1 : C - 1], o[k ? k - 1 : closed ? C - 2 : 0]); } this.v(P, pts[r][k], unit(cross(across, sub(t, d))), uv[r][k][0], uv[r][k][1], c); }
    for (let r = 0; r < R - 1; r++) for (let k = 0; k < C - 1; k++) { const a = s + r * C + k; P.i.push(a, a + 1, a + C + 1, a, a + C + 1, a + C); }
  }
  count() { let n = 0; for (const p of this.parts.values()) n += p.i.length / 3; return n; }
  build(mats, group = new THREE.Group()) {
    for (const [m, P] of this.parts) {
      if (!P.n) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P.p.slice(0, P.n * 3), 3)); const q = new Int8Array(P.n * 4); for (let i = 0; i < P.n; i++) for (let k = 0; k < 3; k++) q[i * 4 + k] = Math.round(P.q[i * 3 + k] * 127); g.setAttribute('normal', new THREE.BufferAttribute(q, 4, true));
      g.setAttribute('uv', new THREE.BufferAttribute(P.u.slice(0, P.n * 2), 2)); const c = new Uint8Array(P.n * 4); for (let i = 0; i < P.n * 4; i++) c[i] = Math.max(0, Math.min(255, Math.round(P.c[i] * 255))); g.setAttribute('tint', new THREE.BufferAttribute(c, 4, true)); g.setIndex(P.n > 65535 ? new THREE.BufferAttribute(Uint32Array.from(P.i), 1) : new THREE.BufferAttribute(Uint16Array.from(P.i), 1));
      const mat = mats[m]; if (!mat) throw new Error('no material ' + m); const e = new THREE.Mesh(g, mat); e.name = m; e.castShadow = mat.userData.shadow !== false; e.receiveShadow = true; e.layers.enable(1); group.add(e); // layer 1: seen by the shadow cameras
    }
    group.position.set(...this.o); return group;
  }
}
// A frame on a wall: u metres along it, v up, w out of it.
export class Frame {
  constructor(B, o, t, n) { this.B = B; this.o = o; this.t = t; this.n = n; }
  static wall(B, ax, az, bx, bz, y) { const l = Math.hypot(bx - ax, bz - az) || 1, t = [(bx - ax) / l, (bz - az) / l]; const f = new Frame(B, [ax, y, az], [t[0], 0, t[1]], [-t[1], 0, t[0]]); f.length = l; return f; }
  p(u, v, w = 0) { const { o, t, n } = this; return [o[0] + t[0] * u + n[0] * w, o[1] + v, o[2] + t[2] * u + n[2] * w]; }
  shift(u, v, w = 0) { const f = new Frame(this.B, this.p(u, v, w), this.t, this.n); f.length = this.length; return f; }
  turn(a) { const c = Math.cos(a), s = Math.sin(a), r = ([x, , z]) => [x * c + z * s, 0, -x * s + z * c]; return new Frame(this.B, this.o, r(this.t), r(this.n)); }
  // Rectangle facing outwards.
  rect(m, u0, v0, u1, v1, w = 0, c, k = 1) { this.B.quad(m, this.p(u0, v0, w), this.p(u1, v0, w), this.p(u1, v1, w), this.p(u0, v1, w), u0 * k, v0 * k, u1 * k, v1 * k, c, this.n); }
  // Box; `skip` lists faces to leave out: b back, f front, l r left right, t d top bottom.
  box(m, u0, v0, w0, u1, v1, w1, c, skip = 'b') {
    const B = this.B, p = (u, v, w) => this.p(u, v, w); 
    if (!skip.includes('f')) B.quad(m, p(u0, v0, w1), p(u1, v0, w1), p(u1, v1, w1), p(u0, v1, w1), u0, v0, u1, v1, c);
    if (!skip.includes('b')) B.quad(m, p(u1, v0, w0), p(u0, v0, w0), p(u0, v1, w0), p(u1, v1, w0), u0, v0, u1, v1, c);
    if (!skip.includes('l')) B.quad(m, p(u0, v0, w0), p(u0, v0, w1), p(u0, v1, w1), p(u0, v1, w0), w0, v0, w1, v1, c);
    if (!skip.includes('r')) B.quad(m, p(u1, v0, w1), p(u1, v0, w0), p(u1, v1, w0), p(u1, v1, w1), w0, v0, w1, v1, c);
    if (!skip.includes('t')) B.quad(m, p(u0, v1, w1), p(u1, v1, w1), p(u1, v1, w0), p(u0, v1, w0), u0, w0, u1, w1, c);
    if (!skip.includes('d')) B.quad(m, p(u0, v0, w0), p(u1, v0, w0), p(u1, v0, w1), p(u0, v0, w1), u0, w0, u1, w1, c);
  }
  // Box with its front edges chamfered, so a sill or cornice catches a
  // highlight line instead of ending in a CG-sharp corner. The back is
  // left open, as with box() and its default skip.
  bevelBox(m, u0, v0, w0, u1, v1, w1, c, chamfer = .018) {
    const B = this.B, p = (u, v, w) => this.p(u, v, w);
    const k = Math.min(chamfer, (u1 - u0) / 3, (v1 - v0) / 3, Math.max(0, w1 - w0));
    if (!(k > .002)) { this.box(m, u0, v0, w0, u1, v1, w1, c); return; }
    B.quad(m, p(u0 + k, v0 + k, w1), p(u1 - k, v0 + k, w1), p(u1 - k, v1 - k, w1), p(u0 + k, v1 - k, w1), u0, v0, u1, v1, c);
    B.quad(m, p(u0, v0, w1 - k), p(u1, v0, w1 - k), p(u1 - k, v0 + k, w1), p(u0 + k, v0 + k, w1), u0, v0, u1, v0 + k, c);
    B.quad(m, p(u1, v1, w1 - k), p(u0, v1, w1 - k), p(u0 + k, v1 - k, w1), p(u1 - k, v1 - k, w1), u0, v1 - k, u1, v1, c);
    B.quad(m, p(u0, v1, w1 - k), p(u0, v0, w1 - k), p(u0 + k, v0 + k, w1), p(u0 + k, v1 - k, w1), u0, v0, u0 + k, v1, c);
    B.quad(m, p(u1, v0, w1 - k), p(u1, v1, w1 - k), p(u1 - k, v1 - k, w1), p(u1 - k, v0 + k, w1), u1 - k, v0, u1, v1, c);
    B.quad(m, p(u0, v0, w0), p(u0, v0, w1 - k), p(u0, v1, w1 - k), p(u0, v1, w0), w0, v0, w1, v1, c);
    B.quad(m, p(u1, v0, w1 - k), p(u1, v0, w0), p(u1, v1, w0), p(u1, v1, w1 - k), w0, v0, w1, v1, c);
    B.quad(m, p(u0, v1, w1 - k), p(u1, v1, w1 - k), p(u1, v1, w0), p(u0, v1, w0), u0, w0, u1, w1, c);
    B.quad(m, p(u0, v0, w0), p(u1, v0, w0), p(u1, v0, w1 - k), p(u0, v0, w1 - k), u0, w0, u1, w1, c);
  }
  // Moulding: profile [[out, up], …] from bottom to top, run from u0 to u1; the ends are closed when `ends`.
  mould(m, prof, u0, u1, v, c, ends = true, w = 0) {
    const B = this.B; let l = 0;
    for (let i = 1; i < prof.length; i++) { const [a, b] = prof[i - 1], [e, d] = prof[i], s = Math.hypot(e - a, d - b); if (s < 1e-5) continue; B.quad(m, this.p(u0, v + b, w + a), this.p(u1, v + b, w + a), this.p(u1, v + d, w + e), this.p(u0, v + d, w + e), u0, v + l, u1, v + l + s, c); l += s; }
    if (ends) for (const [u, q] of [[u0, 1], [u1, 0]]) { const pts = prof.map(([a, b]) => this.p(u, v + b, w + a)), uv = prof.map(([a, b]) => [a, v + b]); const first = prof[0], last = prof.at(-1); if (last[0] > .001) { pts.push(this.p(u, v + last[1], w)); uv.push([0, v + last[1]]); } if (first[0] > .001) { pts.push(this.p(u, v + first[1], w)); uv.push([0, v + first[1]]); } if (q) B.poly(m, pts.reverse(), uv.reverse(), c, [-this.t[0], 0, -this.t[2]]); else B.poly(m, pts, uv, c, this.t); }
  }
  // Turned shape around a vertical axis: profile [[radius, up], …].
  lathe(m, prof, u, v, w, seg = 10, c, a0 = 0, a1 = Math.PI * 2) {
    const pts = [], uv = []; let l = 0; prof.forEach(([r, y], i) => { if (i) l += Math.hypot(r - prof[i - 1][0], y - prof[i - 1][1]); const row = [], q = []; for (let k = 0; k <= seg; k++) { const a = a0 + (a1 - a0) * k / seg; row.push(this.p(u - Math.cos(a) * r, v + y, w + Math.sin(a) * r)); q.push([a * .6, v + l]); } pts.push(row); uv.push(q); });
    this.B.grid(m, pts, uv, c, a1 - a0 > 6.28);
  }
}
