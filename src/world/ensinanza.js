// Retaining wall between Rúa da Virxe da Cerca and Rúa de Tras San Fiz de Solovio, from a photograph on Wikimedia Commons taken at the foot of Rúa da Ensinanza:
// brown rubble with plants growing from the joints, and a parapet of granite blocks along the upper street.
import * as THREE from 'three/webgpu';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RUBBLE = lin('#b3ab98', .5), GREENS = ['#566a3a', '#61733f', '#75704a', '#4b5c38'].map(h => lin(h));
// Line of the wall from south to north; u is positive on the upper side
const LINE = [[353, 207], [365, 156], [372, 127], [384, 82], [388, 70], [397, 30]], SEG = []; let LEN = 0;
for (let i = 1; i < LINE.length; i++) { const [a, b] = [LINE[i - 1], LINE[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); SEG.push({ a, d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], l, s: LEN }); LEN += l; }
const at = (s, u) => { const g = SEG.findLast(g => s >= g.s) || SEG[0], t = s - g.s; return [g.a[0] + g.d[0] * t + g.d[1] * u, g.a[1] + g.d[1] * t - g.d[0] * u]; };
const along = (x, z) => { let m = 1e9, r = null; for (const g of SEG) { const X = x - g.a[0], Z = z - g.a[1], t = Math.max(0, Math.min(g.l, X * g.d[0] + Z * g.d[1])), px = X - g.d[0] * t, pz = Z - g.d[1] * t, q = Math.hypot(px, pz); if (q < m) { m = q; r = [g.s + t, Math.sign(X * g.d[1] - Z * g.d[0]) * q]; } } return r; };
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, share = s => Math.min(smooth(s / 42), smooth((LEN - s) / 26));
const JUMP = .7, BACK = 2.7;
// Both streets are level across; the survey behind the terrain has points 5 m apart and draws the wall as a slope
const low = (W, s) => W.survey(...at(s, -10.5)), high = (W, s) => W.survey(...at(s, 5));
export function cutEnsinanza(W) {
  W.barriers = W.barriers.filter(b => !(b.k === 'retaining_wall' && Math.hypot(b.p[0] - LINE[0][0], b.p[1] - LINE[0][1]) < 2));
  W.cuts.push({ b: [336, 22, 412, 216], f(x, z, h) { const [s, u] = along(x, z); if (u < -11 || u > 7) return h; const k = share(s); if (k <= 0) return h; const to = u < JUMP ? low(W, s) + (u + 10.5) * .015 : high(W, s), w = u < -9 ? (u + 11) / 2 : u > 5 ? (7 - u) / 2 : 1; return h + (to - h) * k * w; } });
  W.floors.push((x, z) => { if (x < 336 || x > 412 || z < 22 || z > 216) return null; const [s, u] = along(x, z); return u > .1 && u < BACK && s > 1 && s < LEN - 1 ? W.survey(x, z) + (high(W, s) - W.survey(x, z)) * share(s) : null; });
  for (let s = 0; s < LEN; s += .35) W.disc(...at(s, .05), .3);
}
export function ensinanza(B, K, W, c) {
  const foot = s => W.ground(...at(s, -.3)), top = s => { const y = W.survey(...at(s, BACK)); return y + (high(W, s) - y) * share(s); }, q = (s, u, h) => { const [x, z] = at(s, u); return [x, h, z]; }, wob = (t, i) => { const v = Math.sin(Math.round(t * 10) * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (const g of SEG) { const n = Math.ceil(g.l / 2), out = [-g.d[1], 0, g.d[0]], back = [g.d[1], 0, -g.d[0]], up = [0, 1, 0]; for (let i = 0; i < n; i++) { const s = g.s + g.l * i / n + .001, e = g.s + g.l * (i + 1) / n - .001, f0 = foot(s) - .4, f1 = foot(e) - .4, t0 = top(s), t1 = top(e), p0 = t0 + .95, p1 = t1 + .95;
    // Foot of the wall stands 25 cm further out than its head
    B.quad('rubble', q(s, -.45, f0), q(e, -.45, f1), q(e, -.2, t1), q(s, -.2, t0), s, 0, e, t0 - f0, RUBBLE, out); B.quad('ashlar', q(s, -.24, t0), q(e, -.24, t1), q(e, -.24, p1), q(s, -.24, p0), s, 0, e, .95, c, out); B.quad('trim', q(s, -.3, p0 - .16), q(e, -.3, p1 - .16), q(e, -.3, p1), q(s, -.3, p0), s, 0, e, .16, c, out); B.quad('slabs', q(s, -.3, p0), q(e, -.3, p1), q(e, .3, p1), q(s, .3, p0), s, 0, e, .6, c, up); B.quad('ashlar', q(e, .28, t1 - .1), q(s, .28, t0 - .1), q(s, .28, p0), q(e, .28, p1), s, 0, e, 1, c, back); B.quad('slabs', q(s, .2, t0 + .01), q(e, .2, t1 + .01), q(e, BACK + .3, t1 + .02), q(s, BACK + .3, t0 + .02), s, 0, e, 2.8, c, up);
    // Plants hang from the joints, most of them just below the parapet, thick in some lengths and few in others
    const thick = Math.max(.12, .5 + .5 * Math.sin(s * .37) * Math.cos(s * .11 + 1));
    if (t0 - f0 > 1.6) for (let j = 0; j < (K.fine ? 60 : 16) * thick; j++) { const a = s + wob(s + j, 1) * (e - s), r = wob(s + j, 2) * (.35 + thick * .65), m = (a - s) / (e - s), T = t0 + (t1 - t0) * m, F = f0 + .5 + (f1 - f0) * m, v = T - (T - F) * r * .95, k = (K.fine ? .05 : .1) + wob(s + j, 3) * .11, u = -.2 - .25 * (T - v) / (T - F) - .05, col = GREENS[wob(s + j, 4) * 4 | 0], h = k * (1 + wob(s + j, 5) * 1.6); B.poly('plaster', [q(a - k, u, v), q(a - k * .5, u - .1, v - h), q(a + k * .3, u - .12, v - h * .8), q(a + k, u, v - h * .2), q(a + k * .4, u - .04, v + k * .7)], [[0, .5], [.2, 0], [.6, 0], [1, .4], [.6, 1]], col, out); } } }
}
