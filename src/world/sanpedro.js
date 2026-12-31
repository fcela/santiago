// Igrexa de San Pedro: white front with a granite centre, a bell gable of two arches, and the clipped bushes and gateway beside it. Drawn from street pictures of September and October 2024 on Mapillary.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { arc, coping, ends, flatter, grille, H, level, on, plane, under } from './chapels.js';
import { door, random, surround, wall } from './houses.js';
import { bell } from './parishes.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dfded8'), BLUE = lin('#4a5a78'), GREEN = lin('#1f3a30'), IRON = lin('#1c1d1f'), CREAM = lin('#b3a27c', .4), TILE = lin('#a5583f');
const ID = 96960013, FRONT = [[639.37, -61.07], [638.61, -45.87]], EAVE = 4.75, U0 = 4.7, U1 = 11.7, M = 8.2, SHOULDER = 6.9, TOP = 8.3;
// Bush clipped to a ball: a dark core covered with small leaves, each tilted a little out of the surface and of its own green
export function clipped(K, f, u, v, w, r) {
  K.ball(f, u, v + r * .93, w, r * .93, 12, .95, lin('#141d0f', .3)); const N = Math.round(1500 * r * r), at = (a, h, q) => { const s = Math.sqrt(Math.max(0, 1 - h * h)); return [Math.cos(a) * s * q, h * q * .95, Math.sin(a) * s * q]; }, rnd = random(Math.round(u * 100 + r * 10));
  for (let i = 0; i < N; i++) {
    const h = -.86 + 1.84 * (i + .5) / N, a = i * 2.39996, q = r * (.96 + rnd() * .09 + .03 * Math.sin(a * 3 + h * 5)), o = at(a, h, q), n = at(a, h, 1), t = [-Math.sin(a), 0, Math.cos(a)], b = [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]], g = rnd() * 6.28, l = .055 + rnd() * .035, k = .5 + rnd() * .75, x = (rnd() - .5) * 1.1, y = (rnd() - .5) * 1.1;
    const X = t.map((e, j) => e * Math.cos(g) + b[j] * Math.sin(g) + n[j] * x), Y = t.map((e, j) => b[j] * Math.cos(g) - e * Math.sin(g) + n[j] * y), P = [[1, 0], [0, .55], [-1, 0], [0, -.55]].map(([p, m]) => f.p(u + o[0] + (X[0] * p + Y[0] * m) * l, v + r * .95 + o[1] + (X[1] * p + Y[1] * m) * l, w + o[2] + (X[2] * p + Y[2] * m) * l));
    const nn = [0, 1, 2].map(j => f.t[j] * n[0] + (j === 1 ? n[1] : 0) + f.n[j] * n[2]), e = P[1].map((c, j) => c - P[0][j]), d = P[2].map((c, j) => c - P[0][j]), z = (e[1] * d[2] - e[2] * d[1]) * nn[0] + (e[2] * d[0] - e[0] * d[2]) * nn[1] + (e[0] * d[1] - e[1] * d[0]) * nn[2]; f.B.poly('paint', z > 0 ? P : P.reverse(), [[0, 0], [.1, 0], [.1, .1], [0, .1]], [.045 * k, .085 * k, .022 * k, .3], nn);
  }
}
// Setts from the street to the church front
export const square = [622.6, -68, 632, -65, 640, -62.6, 639.4, -61, 638.6, -45.9, 634, -47, 623, -48];
export function planSanPedro(W) {
  const b = W.buildings.find(b => b.id === ID); if (!b) return; const near = on(FRONT), r = b.r[0], n = r.length / 2;
  b.h = level(W, FRONT) + EAVE - b.y; b.fit = b.done = 1; b.skip = near; b.flush = i => near({ ax: r[2 * i], az: r[2 * i + 1], bx: r[2 * ((i + 1) % n)], bz: r[2 * ((i + 1) % n) + 1] }); flatter(b, 3.1);
}
export function sanPedro(B, K, W, c) {
  const g0 = Frame.wall(B, ...FRONT[0], ...FRONT[1], level(W, FRONT)), f = g0.shift(0, 0, .05), L = f.length = g0.length, R = random(ID), back = f.n.map(x => -x);
  // White flanks, each with a barred window in a granite frame
  const wins = [H(2.45, 1.75, .95, 1.75), H(13.4, 1.9, .75, 1.6)]; wall(f, 'plaster', 0, U0, -1.5, EAVE, [wins[0]], WHITE, { depth: .3 }); wall(f, 'plaster', U1, L, -1.5, EAVE, [wins[1]], WHITE, { depth: .3 });
  for (const h of wins) { grille(f, h, 5); for (let i = 1; i < 5; i++) f.box('iron', h.u, h.v + h.h * i / 5 - .013, -.1, h.u + h.w, h.v + h.h * i / 5 + .013, -.075, IRON, ''); surround(f, h, c, .2, .03); }
  for (const [a, b] of [[-.02, .34], [L - .34, L + .02]]) f.box('trim', a, -1.5, -.3, b, EAVE - .1, .05, c); for (const [a, b] of [[-.2, U0], [U1, L + .2]]) f.box('trim', a, EAVE - .12, -.2, b, EAVE + .02, .2, c, '');
  // Granite centre: door under a pale panel, half-round window, sloping shoulders
  const g = f.shift(0, 0, .12), gate = H(M, .1, 1.5, 3), lamp = H(M, 5, 1.45, .85, .72); wall(g, 'ashlar', U0, U1, -1.5, 4.35, [gate], c, { depth: .35 }); wall(g, 'ashlar', U0, U1, 4.35, SHOULDER, [lamp], c, { depth: .35 }); door(g, gate, BLUE, R); surround(g, gate, c, .2, .05, false); grille(g, lamp, 4); arc(K, g, M, 5.13, .8, .02, .07);
  g.box('trim', M - 1.1, 3.28, 0, M + 1.1, 3.42, .2, c, ''); g.box('plaster', M - .72, 3.42, 0, M + .72, 4.3, .03, CREAM); g.box('plaster', M - .14, 3.55, .03, M + .14, 3.95, .06, lin('#e8e6df')); g.box('trim', U0, 4.35, 0, U1, 4.5, .09, c, '');
  const slope = [[U0, SHOULDER], [M - 1.5, TOP], [M + 1.5, TOP], [U1, SHOULDER]]; under(g, 'ashlar', slope, SHOULDER, -.6, 0, c); coping(g, slope, -.7, .12, .14, c); ends(g.shift(U0, 0, 0), 'ashlar', U1 - U0, EAVE - .4, SHOULDER, .7, c); plane(B, 'ashlar', [g.p(U0, EAVE, -.7), g.p(U1, EAVE, -.7), g.p(U1, SHOULDER, -.7), g.p(U0, SHOULDER, -.7)], back, c);
  // Nave behind the granite wall: white sides and a tiled roof that runs into the main roof
  const D = 7.5, mid = (U0 + U1) / 2, ridge = 8.1; for (const [u, n] of [[U0 + .15, f.t.map(x => -x)], [U1 - .15, f.t]]) plane(B, 'plaster', [f.p(u, EAVE - .4, -.5), f.p(u, SHOULDER - .1, -.5), f.p(u, SHOULDER - .1, -D), f.p(u, EAVE - .4, -D)], n, WHITE);
  for (const e of [-1, 1]) { const u = mid + e * (mid - U0 + .2), a = f.p(u, SHOULDER - .1, -.5), b = f.p(u, SHOULDER - .1, -D), p = f.p(mid, ridge, -D), q = f.p(mid, ridge, -.5), l = Math.hypot(mid - U0 + .2, ridge - SHOULDER + .1), P = e < 0 ? [a, b, p, q] : [b, a, q, p], uv = [[0, 0], [D - .5, 0], [D - .5, l], [0, l]]; const x = P[1].map((v, i) => v - P[0][i]), y = P[3].map((v, i) => v - P[0][i]), ny = x[2] * y[0] - x[0] * y[2]; B.poly('roof', ny > 0 ? P : P.slice().reverse(), ny > 0 ? uv : uv.slice().reverse(), TILE); }
  // Bell gable
  const w = 2.7, d = .95, t = g.shift(M - w / 2, 0, .04), A = 9.1, Z = 11.6, arches = [-1, 1].map(e => H(w / 2 + e * .56, A + .3, .68, 1.7, .34)), q = t.shift(w, 0, -d).turn(Math.PI);
  t.box('ashlar', -.12, TOP - .5, -d - .05, w + .12, A - .12, .06, c, 'b'); t.box('trim', -.2, A - .12, -d - .14, w + .2, A + .04, .14, c, ''); wall(t, 'ashlar', 0, w, A, Z, arches, c, { depth: d }); wall(q, 'ashlar', 0, w, A, Z, arches, c, { depth: .01 }); ends(t, 'ashlar', w, A, Z, d, c); for (const h of arches) bell(K, t, h.u + .34, A + .72, -d / 2, .24);
  t.box('trim', -.2, Z, -d - .18, w + .2, Z + .13, .18, c, ''); const cap = [[-.24, Z + .13], [w / 2, Z + 1], [w + .24, Z + .13]]; under(t, 'ashlar', cap, Z + .13, -d, 0, c); under(q, 'ashlar', cap, Z + .13, -d, 0, c); coping(t, cap, -d - .2, .2, .13, c);
  t.box('trim', w / 2 - .26, Z + .95, -d / 2 - .22, w / 2 + .26, Z + 1.35, -d / 2 + .22, c, ''); K.cross(t, w / 2, Z + 1.3, -d / 2, 1.15, c);
  // Clipped bushes
  for (const [u, w, r] of [[4.9, 2.6, .55], [8.1, 4.1, .95], [10.5, 4.3, .95], [13, 4.4, 1], [15.4, 4.2, .85]]) { const p = f.p(u, 0, w), y = W.ground(p[0], p[2]) - p[1]; clipped(K, f, u, y - r * .28, w, r); }
  // Gateway with a granite lintel, and white wall as far as the neighbouring house
  const a = [638.5, -45.95], e = [634.1, -47], s = Frame.wall(B, ...a, ...e, Math.min(W.ground(...a), W.ground(...e))), l = s.length, G = H(1.35, 0, 1.5, 2.35); wall(s, 'plaster', 0, l, -1, 2.7, [G], WHITE, { depth: .3 }); surround(s, G, c, .28, .05, false); s.box('trim', -.05, 2.7, -.4, l + .05, 2.85, .08, c, '');
  for (let u = G.u + .08; u < G.u + G.w; u += .13) s.box('iron', u - .012, .05, -.2, u + .012, 2.05, -.176, IRON, ''); for (const v of [.2, 1.1, 1.95]) s.box('iron', G.u, v, -.21, G.u + G.w, v + .05, -.17, IRON, '');
}
