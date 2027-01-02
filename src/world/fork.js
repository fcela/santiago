// The house at the fork of Rúa do Franco and Rúa do Vilar, from photographs on Wikimedia Commons and panoramas of October 2026 on Mapillary: a granite half with an iron balcony that turns the corner,
// and a taller half in white plaster over a stone ground floor.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, flatter, level, on, plane } from './chapels.js';
import { text } from './lettering.js';
import { random, sash, stock, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e6e4de'), PLASTER = lin('#dedcd5'), GREEN = lin('#22343a'), IRON = lin('#1a1b1d'), WARM = lin('#a8906a'), DARK = [.05, .06, .065, .85];
const STONE = 193319734, PLAIN = 193319758, A = [3.5, 331.3], M = [5.2, 332.6], N = [5.6, 332.9], Z = [7.4, 333.8], BACK = [6.5, 324.9], CUT = 2.6, REACH = 6.4; // length of the balcony along Rúa do Franco
export function planFork(W) {
  const y = level(W, [A, Z]); for (const b of W.buildings) {
    if (b.id === STONE) { b.h = y + 6.9 - b.y; b.fit = b.done = 1; b.look = { m: 'x', up: 'ww', f: 'w' }; flatter(b, .7); b.skip = on([A, M]); }
    if (b.id === PLAIN) { b.h = y + 8.3 - b.y; b.fit = b.done = 1; b.look = { m: 'p#dedcd5', up: 'ww', f: 'k' }; flatter(b, .9); const e = [[M, N], [N, Z], [M, Z]].map(on); b.skip = s => e.some(q => q(s)); }
  }
}
export function fork(B, K, W, c) {
  const y = level(W, [A, Z]), f = Frame.wall(B, ...A, ...Z, y).shift(0, 0, .1), L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), R = random(STONE); K.c = c;
  const show = H(1.6, .45, 1.1, 1.5), low = H(1.6, 3, .8, .85), tall = H(1.65, 4.5, .85, 1.75), pane = H(3.5, 1.1, 1, 1.1), dark = [H(3.55, 3.75, .72, 1.25), H(3.55, 5.9, .72, 1.3)];
  wall(f, 'ashlar', 0, CUT, -1.5, 2.6, [show], WARM, { depth: .3 }); wall(f, 'ashlar', 0, CUT, 2.6, 6.8, [low, tall], WARM, { depth: .3 }); wall(f, 'rubble', CUT, L, -1.5, 3.4, [pane], c, { depth: .3 }); wall(f, 'plaster', CUT, L, 3.4, 8.3, dark, PLASTER, { depth: .2 });
  { const P = [[0, 6.8], [CUT, 6.8], [CUT, 7.75], [0, 6.95]]; B.poly('ashlar', P.map(p => f.p(...p, 0)), P, WARM, f.n); plane(B, 'trim', [f.p(-.2, 6.9, .22), f.p(CUT, 7.76, .22), f.p(CUT, 7.76, -.6), f.p(-.2, 6.9, -.6)], [0, 1, 0], c); plane(B, 'trim', [f.p(-.2, 6.82, .22), f.p(CUT, 7.68, .22), f.p(CUT, 7.76, .22), f.p(-.2, 6.9, .22)], f.n, c); plane(B, 'trim', [f.p(-.2, 6.82, .22), f.p(CUT, 7.68, .22), f.p(CUT, 7.68, 0), f.p(-.2, 6.82, 0)], [0, -1, 0], c); }
  f.box('paint', CUT - .05, 8.22, -.1, L + .3, 8.36, .4, GREEN, ''); f.box('plaster', CUT - .02, 7.6, -.8, CUT + .02, 8.3, .02, PLASTER, '');
  for (const h of [low, tall]) { sash(f, h, WHITE, R, { rows: h === low ? 3 : 5, solid: h === tall ? .45 : 0 }); surround(f, h, c, .16, .03, h === low); } for (const h of dark) { sash(f, h, GREEN, R, { rows: 3 }); f.box('paint', h.u - .06, h.v - .06, 0, h.u + h.w + .06, h.v, .05, GREEN, ''); }
  f.box('iron', tall.u - .2, tall.v + tall.h + .04, 0, tall.u + tall.w + .2, tall.v + tall.h + .12, .06, lin('#7a4a34'), '');
  for (const h of [show, pane]) { f.rect(h === show ? 'display' : 'glass', h.u, h.v, h.u + h.w, h.v + h.h, -.2, h === show ? stock('goods', 1) : DARK); for (const v of [0, .33, .66, .96]) f.box('paint', h.u, h.v + h.h * v, -.18, h.u + h.w, h.v + h.h * v + .06, -.1, WHITE, ''); for (const k of [0, 1]) f.box('paint', h.u + (h.w - .06) * k, h.v, -.2, h.u + (h.w - .06) * k + .06, h.v + h.h, -.06, WHITE, ''); }
  f.box('paint', .95, 2.08, 0, 2.3, 2.92, .07, lin('#17181a'), ''); text(K, f, 'RECUERDOS', 1.35, 2.7, .1, { c: WHITE, w: .085, r: .007 }); text(K, f, 'PADOSIN V', 1.1, 2.43, .145, { c: WHITE, w: .085, r: .011 }); text(K, f, 'SOUVENIRS', 1.05, 2.17, .08, { c: WHITE, w: .085, r: .006 }); f.box('paint', .3, 2.3, 0, .8, 2.7, .04, lin('#4f8f82'), '');
  // Balcony round the corner, on a base that narrows downwards
  const w = Frame.wall(B, ...BACK, ...A, y), l = Math.hypot(A[0] - BACK[0], A[1] - BACK[1]), at = (g, u, d) => { const p = g.p(u, 0, d); return [p[0], p[2]]; }, path = d => [at(w, l - REACH, 0), at(w, l - REACH, d), at(w, l - .1, d), at(w, l + d * .45, d * .8), at(f, -d * .45, d * .8), at(f, .15, d), at(f, 2.45, d), at(f, 2.45, 0)], bar = (a, b, r) => K.rod(O, a, b, r, 'iron', 4), O = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]);
  const slab = (d, v0, v1) => { const P = path(d), cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], n = [b[1] - a[1], 0, a[0] - b[0]], q = n[0] * ((a[0] + b[0]) / 2 - cx) + n[2] * ((a[1] + b[1]) / 2 - cz) < 0 ? -1 : 1, k = Math.hypot(n[0], n[2]) || 1; plane(B, 'trim', [[a[0], y + v0, a[1]], [b[0], y + v0, b[1]], [b[0], y + v1, b[1]], [a[0], y + v1, a[1]]], n.map(x => x * q / k), c); }
    const fan = [at(w, l - REACH, 0), A, at(f, 2.45, 0)], edge = P.slice(1, -1); for (const [v, up] of [[v0, -1], [v1, 1]]) for (let i = 0; i < edge.length; i++) { const a = edge[i], b = edge[i + 1] || fan[2], s = i < 2 ? fan[0] : i > 3 ? fan[2] : A; for (const t of [[s, a, b], ...(i === 2 ? [[fan[0], a, A]] : i === 3 ? [[A, b, fan[2]]] : [])]) plane(B, 'trim', t.map(p => [p[0], y + v, p[1]]), [0, up, 0], c); } };
  slab(.8, 4.28, 4.44); slab(.6, 4.12, 4.28); slab(.38, 3.94, 4.12);
  const P = path(.74); K.c = IRON; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]), p = (t, v) => [a[0] + (b[0] - a[0]) * t, y + 4.44 + v, a[1] + (b[1] - a[1]) * t], k = Math.max(1, Math.round(n / .24)); for (const v of [.08, 1]) bar(p(0, v), p(1, v), .018); for (let j = 0; j <= k; j++) bar(p(j / k, 0), p(j / k, 1), .011); if (K.fine) for (let j = 0; j < k; j++) for (const [v, r] of [[.34, .1], [.72, .1]]) for (let q = 0; q < 8; q++) { const g = t => p((j + .5 + Math.cos(t) * .42) / k, v + Math.sin(t) * r * 1.5); bar(g(q * Math.PI / 4), g((q + 1) * Math.PI / 4), .008); } } K.c = c;
}
