// Stairs before the west front of the cathedral (Ginés Martínez, 1606): a court with the door of the crypt, closed to the square by a carved parapet and a tall iron screen, and two pairs of flights
// on each side that cross in the shape of a diamond. Measured on a frontal photograph, on panoramas of October 2026 (Mapillary) and on the national aerial photograph.
// Coordinates: u along the front from north to south, w away from it; heights above the square. Both halves are equal, so most tables give the half with positive u.
// Estimated: the inner treads hidden behind the screen, and the depth of each flight to about 30 cm.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { door, random } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, IRON = lin('#262f2b'), lerp = (x, x0, x1, a, b) => a + (b - a) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
export const FLOOR = 8.05;                                   // terrace at the doors
const COURT = .2, SIDE = 3.2, BACK = 5, TOP = 6.95, OUT = 11, LINE = 19, DEEP = 8;
// Tops of the walls: parapet to the square by distance from the middle, end walls by distance from the front
const parapet = a => lerp(a, 4.4, 8.5, 1.55, 3.4), flank = w => 3.4 + 2.2 * (.5 + .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (w - 10.2) / 3.8)))), screen = a => lerp(a, 4, 8.5, 5.75, 3.5);
// Hand rails [distance from the middle, height]
const LOW = [[2.05, 2.3], [6.2, 4.3], [7.5, 4.3]], MID = [[.9, 7.6], [7.4, 4.35]], HIGH = [[.9, 8.05], [4, 8.05], [8.1, 6.1], [8.5, 6.1]], CROSS = [[11.5, 6.1], [14.6, 4.3]];
// Height of stairs, landings and terrace above the square, or null
export function stairs(u, w) {
  const a = Math.abs(u); if (w <= 0 || a > 14.8) return null;
  if (w <= DEEP) return a < 4 && w > 5.9 ? lerp(w, 5.9, DEEP, FLOOR, TOP) : FLOOR;
  if (a > OUT || w > LINE + .3) return null;
  if (w <= 11.5) return a < 4 ? TOP : lerp(a, 4, 8.1, TOP, BACK);
  if (a > 8.5) return lerp(w, 11.5, 14.6, BACK, SIDE);
  if (w <= 13.5) return a < .9 ? TOP : lerp(a, .9, 7.4, 6.6, SIDE);
  return w <= 15.45 ? lerp(a, 1.6, 6.2, COURT, SIDE) : lerp(a, 3.2, 7.6, COURT, SIDE);
}
// Surveyed walls that these replace, and the cells nobody can walk through
export function planStairs(W, at) {
  const mine = (x, z) => { const [u, w] = at.to(x, z); return Math.abs(u) < 12.5 && w > 7 && w < 20; }; W.barriers = W.barriers.filter(b => !b.p.every((v, i) => i % 2 || mine(v, b.p[i + 1])));
  W.fill([[-11.4, 7.8], [11.4, 7.8], [11.4, 19.5], [-11.4, 19.5]].flatMap(p => at.from(...p)), 0);
  const line = (u0, w0, u1, w1) => { const n = Math.ceil(Math.hypot(u1 - u0, w1 - w0) / .2); for (let i = 0; i <= n; i++) { const [x, z] = at.from(u0 + (u1 - u0) * i / n, w0 + (w1 - w0) * i / n); W.solid[W.cell(x, z)] = 1; } };
  for (const s of [-1, 1]) for (const l of [[1.8, LINE, OUT, LINE], [OUT, DEEP, OUT, LINE], [2.05, 15.45, 7.5, 15.45], [0, 13.5, 7.4, 13.5], [1, 11.5, 8.5, 11.5], [8.5, 11.5, 8.5, 14.6], [4.1, DEEP, 14.8, DEEP], [1.8, 17.5, 1.8, LINE]]) line(s * l[0], l[1], s * l[2], l[3]);
}
export function westStairs(K, F, S, fine) {
  const B = F.B, R = random(1606), G = new Frame(B, F.p(0, 0, 0), F.n, F.t.map(x => -x)), iron = (p, q, r, f = F) => K.rod(f, p, q, r, 'iron', 4, IRON);
  // Band between an upper and a lower line [u, v], given from left to right, with thickness
  const band = (f, up, low, w0, w1, mat, c = S) => {
    const n = up.length - 1, back = f.n.map(x => -x); let l = 0;
    for (let i = 0; i < n; i++) {
      const [a, b] = [up[i], up[i + 1]], [d, e] = [low[i], low[i + 1]], P = (p, w) => f.p(p[0], p[1], w), uv = [d, e, b, a]; l += b[0] - a[0];
      B.poly(mat, [P(d, w1), P(e, w1), P(b, w1), P(a, w1)], uv, c, f.n); B.poly(mat, [P(e, w0), P(d, w0), P(a, w0), P(b, w0)], [e, d, a, b], c, back);
      const t = [[0, 0], [b[0] - a[0], 0], [b[0] - a[0], w1 - w0], [0, w1 - w0]]; B.poly(mat, [P(a, w1), P(b, w1), P(b, w0), P(a, w0)], t, c); B.poly(mat, [P(e, w1), P(d, w1), P(d, w0), P(e, w0)], t, c);
    }
    const q = (p, r, sgn) => { const A = f.p(p[0], p[1], w0), Z = f.p(p[0], p[1], w1), C = f.p(r[0], r[1], w1), D = f.p(r[0], r[1], w0), t = [[0, p[1]], [w1 - w0, p[1]], [w1 - w0, r[1]], [0, r[1]]]; B.poly(mat, sgn < 0 ? [A, Z, C, D] : [Z, A, D, C], t, c); }; q(low[0], up[0], -1); q(low[n], up[n], 1);
  };
  const half = (s, l) => s > 0 ? l : l.map(([a, v]) => [-a, v]).reverse(), off = (l, d) => l.map(([a, v]) => [a, v + d]), cut = (fn, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
  const urn = (f, u, v, w, k = 1) => f.lathe('carved', [[.13, 0], [.13, .06], [.06, .12], [.05, .2], [.16, .36], [.17, .5], [.1, .6], [.12, .66], [.05, .76], [.06, .84], [0, .95]].map(p => [p[0] * k, p[1] * k]), u, v, w, fine ? 10 : 5, S);
  // Stone balustrade under a hand rail; `deep` = height of the solid string below the balusters
  const rail = (f, l, w, deep) => {
    band(f, l, off(l, -.15), w - .17, w + .17, 'trim'); band(f, off(l, -.8), off(l, -.8 - deep), w - .15, w + .15, 'fine');
    for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], n = Math.max(1, Math.round((b[0] - a[0]) / (fine ? .31 : .6))); for (let k = 0; k < n; k++) { const t = (k + .5) / n; f.lathe('fine', [[.06, 0], [.07, .07], [.04, .12], [.085, .3], [.05, .46], [.045, .52], [.065, .6], [.06, .7]], a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - .84, w, fine ? 7 : 4, S); } }
  };
  const newel = (f, u, v, w, deep = 1.5, top = 1) => { f.box('fine', u - .2, v - deep, w - .2, u + .2, v, w + .2, S, ''); f.box('trim', u - .25, v, w - .25, u + .25, v + .1, w + .25, S, ''); if (top) urn(f, u, v + .1, w, top); };
  const flight = (s, a0, h0, a1, h1, w0, w1) => { const n = Math.round(Math.abs(h1 - h0) / .165); for (let i = 0; i < n; i++) { const p = s * (a0 + (a1 - a0) * i / n), q = s * (a0 + (a1 - a0) * (i + 1) / n), h = Math.max(h0 + (h1 - h0) * i / n, h0 + (h1 - h0) * (i + 1) / n); F.box('fine', Math.min(p, q), -.4, w0, Math.max(p, q), h, w1, S, ''); } };
  const climb = (u0, u1, w0, h0, w1, h1) => { const n = Math.round(Math.abs(h1 - h0) / .165); for (let i = 0; i < n; i++) F.box('fine', u0, -.4, w0 + (w1 - w0) * i / n, u1, h0 + (h1 - h0) * i / n, w0 + (w1 - w0) * (i + 1) / n, S, ''); };
  // ---- terrace, landing above the crypt and steps between both
  F.box('fine', -14.8, -.4, 0, 14.8, FLOOR, 5.9, S, 'bd'); climb(-4, 4, 5.9, FLOOR, DEEP, TOP); F.box('fine', -4, -.4, DEEP, 4, TOP, 11.5, S, ''); F.box('fine', -.9, -.4, 11.5, .9, TOP, 13.5, S, ''); F.box('slabs', -3.9, -.3, 13.5, 3.9, COURT, LINE + .25, S, ''); F.box('trim', -3.9, -.3, LINE, 3.9, .04, LINE + .75, S, '');
  for (const s of [-1, 1]) {
    const box = (m, a0, v0, w0, a1, v1, w1, skip = '') => F.box(m, Math.min(s * a0, s * a1), v0, w0, Math.max(s * a0, s * a1), v1, w1, S, skip);
    box('ashlar', 4, -.4, 5.9, 14.85, 8.3, DEEP); box('fine', 4, 8.3, DEEP - .4, 14.85, 8.9, DEEP); box('trim', 3.95, 8.9, DEEP - .5, 14.85, 9.05, DEEP + .12); box('trim', 4, 8.2, DEEP, 11.2, 8.34, DEEP + .1); box('ashlar', 11.2, -.4, DEEP, 14.85, 8.9, DEEP + .22);
    for (let i = 0; i < 4; i++) { const u = s * (4.85 + 1.8 * i), n = fine ? 18 : 8, ring = (r, k, w) => { for (let j = 0; j < n; j++) { const a = Math.PI * 2 * j / n, b = Math.PI * 2 * (j + 1) / n; K.rod(F, [u + Math.cos(a) * r, 8.62 + Math.sin(a) * r, w], [u + Math.cos(b) * r, 8.62 + Math.sin(b) * r, w], k, 'trim', 5); } }; ring(.24, .035, DEEP + .02); ring(.18, .018, DEEP + .01); if (i < 3) { const m = u + s * .9; for (const v of [8.42, 8.82]) F.box('trim', m - .5, v - .018, DEEP, m + .5, v + .018, DEEP + .035, S); for (const q of [-.5, .5]) F.box('trim', m + q - .018, 8.42, DEEP, m + q + .018, 8.82, DEEP + .035, S); } }
    // Saint beside the doors
    F.box('trim', s * 3.95 - .38, FLOOR, 0, s * 3.95 + .38, 9.2, .95, S); K.statue(F, s * 3.95, 9.2, .5, 1.9, { seed: 40 + s });
    // ---- flights and landings
    flight(s, 8.1, BACK, 4, TOP, DEEP, 11.5); box('fine', 8.1, -.4, DEEP, OUT, BACK, 11.5); climb(...(s > 0 ? [8.5, OUT] : [-OUT, -8.5]), 11.5, BACK, 14.6, SIDE); box('fine', 8.5, -.4, 14.6, OUT, SIDE, LINE - .1);
    flight(s, 7.4, SIDE, .9, 6.6, 11.5, 13.5); box('fine', 7.4, -.4, 11.5, 8.5, SIDE, 15.45); flight(s, 1.6, COURT, 6.2, SIDE, 13.5, 15.45); box('fine', 6.2, -.4, 13.5, 7.4, SIDE, 15.45); flight(s, 3.2, COURT, 7.6, SIDE, 15.45, LINE - .1); box('fine', 7.6, -.4, 15.45, 8.5, SIDE, LINE - .1);
    rail(F, half(s, LOW), 15.3, 1.9); rail(F, half(s, MID), 13.4, .5); rail(F, half(s, HIGH), 11.45, .6); rail(G.shift(0, 0, -s * 8.5), CROSS, 0, .8);
    newel(F, s * .95, 8.05, 11.45); newel(F, s * 4, 8.05, 11.45); newel(F, s * 8.45, 6.15, 11.45, 1.4, 1.1); newel(F, s * 7.5, 4.35, 15.3); newel(F, s * 7.5, 4.4, 13.4, 1.4, 1.1); newel(F, s * 8.5, 4.35, 14.6); newel(F, s * 4, 9.05, DEEP - .2, 1, .8);
    // Soldier on a tall pedestal at the foot of the lower flight
    newel(F, s * 1.72, 2.4, 14.1, 2.4, 0); soldier(K, F.shift(s * 1.72, 2.5, 14.1), s, S, fine); newel(F, s * 2.02, 2.3, 15.3, 2.3, 0);
    // ---- parapet to the square and end wall, with cap and carved frames
    const P = half(s, [[4, 1.55], [4.4, 1.55], [8.5, 3.4], [OUT + .2, 3.4]]), low = P.map(p => [p[0], -.4]); band(F, P, low, LINE - .2, LINE + .16, 'ashlar'); band(F, off(P, .04), off(P, -.14), LINE - .28, LINE + .28, 'trim'); { const Q = half(s, [[4.5, .32], [8.5, 2.18], [OUT + .2, 2.18]]); band(F, off(Q, .05), off(Q, -.05), LINE, LINE + .23, 'trim'); }
    for (const [a0, a1] of [[4, 4.42], [8.45, 8.85], [OUT - .2, OUT + .2]]) { const m = (a0 + a1) / 2, t = parapet(m); box('fine', a0, -.4, LINE, a1, t - .1, LINE + .25); box('trim', a0 - .05, t - .1, LINE - .3, a1 + .05, t + .06, LINE + .33); box('trim', a0 - .05, -.4, LINE, a1 + .05, .3, LINE + .33); }
    const line = pts => { for (let i = 1; i < pts.length; i++) { const at = ([a, d]) => [s * a, parapet(a) - d, LINE + .18]; K.rod(F, at(pts[i - 1]), at(pts[i]), .034, 'trim', 5); } }, frame = (a, r) => line([[a - r, .66 - r], [a + r, .66 - r], [a + r, .66 + r], [a - r, .66 + r], [a - r, .66 - r]]), ringAt = (a, r) => line(Array.from({ length: fine ? 15 : 7 }, (_, i, n = fine ? 14 : 6) => [a + Math.cos(i / n * Math.PI * 2) * r, .66 + Math.sin(i / n * Math.PI * 2) * r]));
    for (const a of [5.35, 7.55, 9.15, 10.45]) { frame(a, .26); frame(a, .12); } ringAt(6.45, .2); ringAt(6.45, .09); ringAt(4.72, .16); ringAt(8.16, .16);
    for (const [a, b] of [[4.9, 5.09], [5.61, 6.25], [6.65, 7.29], [7.81, 8]]) for (const d of [.52, .8]) line([[a, d], [b, d]]); for (const d of [.5, .82]) for (const [a, b] of [[5.8, 6.1], [6.8, 7.1]]) line([[a, d], [b, d - .1 * Math.sign(.66 - d)]]);
    K.arms(F, s * 9.8, 2.35, LINE + .16, .85);
    const E = G.shift(0, 0, -s * OUT), T = [[DEEP, 5.6], ...cut(flank, 10.2, 14, fine ? 12 : 5), [LINE + .16, 3.4]]; band(E, T, T.map(p => [p[0], -.4]), -.18, .18, 'ashlar'); band(E, off(T, .05), off(T, -.14), -.27, .27, 'trim'); { const Q = T.map(([a, v]) => [a, v - 1.25]); band(E, off(Q, .05), off(Q, -.05), -.23, .23, 'trim'); }
    for (const x of [DEEP + .2, 14.2]) E.box('fine', x - .22, -.4, -.25, x + .22, flank(x), .25, S, '');
    // ---- iron: bars, posts, scrolls and lilies along the whole line
    const step = fine ? .135 : .4; for (let a = 1.85; a < 3.95; a += step) iron([s * a, 1.45, LINE], [s * a, 5.7, LINE], .014); for (let a = 4.5; a < 8.35; a += step) iron([s * a, parapet(a) + .1, LINE], [s * a, screen(a), LINE], .014);
    if (fine) for (let a = 1.85; a < 7.4; a += step) for (const v of [3.2, 3.62]) if (Math.abs(a - 4.15) > .3 && v < screen(a)) K.ball(F, s * a, v, LINE, .028, 5, 1.5, IRON);
    box('fine', 1.8, COURT - .2, LINE - .2, 4, .62, LINE + .2); for (const v of [.66, 1.42]) iron([s * 1.75, v, LINE], [s * 4, v, LINE], .025); for (const d of [0, .12]) { iron([s * 1.7, 5.75 - d, LINE], [s * 4, 5.75 - d, LINE], .03); iron([s * 4.3, screen(4.3) - d, LINE], [s * 8.5, screen(8.5), LINE], .03); } iron([s * 4.42, 1.66, LINE], [s * 8.5, 3.5, LINE], .025);
    const on = (a, v) => [s * a, v, LINE], side = (w, v) => [s * OUT, v, w]; cresting(K, a => on(a, 5.78), 1.78, 3.98, fine); cresting(K, a => on(a, screen(a) + .03), 4.4, 8.35, fine); cresting(K, a => on(a, 3.48), 8.7, OUT - .1, fine); cresting(K, w => side(w, flank(w) + .08), 14.1, LINE - .2, fine); cresting(K, w => side(w, flank(w) + .08), DEEP + .3, 14, fine);
    iron([s * 8.5, 3.49, LINE], [s * OUT, 3.49, LINE], .022); { const q = cut(flank, DEEP + .2, LINE, fine ? 24 : 8); for (let i = 1; i < q.length; i++) iron(side(q[i - 1][0], q[i - 1][1] + .1), side(q[i][0], q[i][1] + .1), .022); }
    for (const [a, r, t] of [[2.25, .33, -1.6], [2.85, .3, -1.6], [3.45, .33, -1.6]]) for (const g of [-1, 1]) spiral(K, (x, v) => on(a + x, 1.04 + v), g * .14, 0, r * .75, g, fine);
    // Lattice post with a round medallion and poppies; cartouche with a shell at the turn of the parapet; corner post
    for (const a of [4.02, 4.34]) iron([s * a, 1.5, LINE], [s * a, 6.25, LINE], .026); iron([s * 3.98, 6.25, LINE], [s * 4.38, 6.25, LINE], .03); for (let i = 0; i < 12; i++) { const v = 1.75 + i * .36, g = i % 2 ? 1 : -1; iron([s * (4.18 - g * .12), v, LINE], [s * (4.18 + g * .12), v + .36, LINE], .016); if (fine) spiral(K, (x, y) => on(4.18 + x, v + .2 + y), -g * .04, 0, .1, g, false); }
    const disc = (a, v, r) => { const n = fine ? 16 : 8, l = k => [s * a + Math.cos(Math.PI * 2 * k / n) * r, v + Math.sin(Math.PI * 2 * k / n) * r]; B.poly('iron', Array.from({ length: n }, (_, k) => F.p(...l(k), LINE + .03)), Array.from({ length: n }, (_, k) => l(k)), IRON, F.n); B.poly('iron', Array.from({ length: n }, (_, k) => F.p(...l(n - k), LINE - .03)), Array.from({ length: n }, (_, k) => l(k)), IRON, F.n.map(x => -x)); for (let k = 0; k < n; k++) iron([...l(k), LINE], [...l(k + 1), LINE], .035); K.ball(F, s * a, v + r * .15, LINE + .05, r * .42, 8, 1.3, IRON); K.ball(F, s * a, v - r * .5, LINE + .04, r * .5, 8, .6, IRON); };
    for (const g of [-1, 1]) { iron(on(4.18 + g * .2, 6.5), on(4.18 + g * .06, 6.85), .024); iron(on(4.18 + g * .1, 6.25), on(4.18 + g * .2, 6.5), .024); } disc(4.18, 7.05, .2); for (const [x, v] of [[0, .62], [-.3, .42], [.3, .42], [-.16, .52], [.17, .55]]) { iron(on(4.18, 7.24), on(4.18 + x, 7.24 + v), .012); K.ball(F, s * (4.18 + x), 7.27 + v, LINE, .05, 6, 1, IRON); }
    iron(on(8.5, 3.45), on(8.5, 4.2), .05); { const h = [[-.07, 4.05], [.07, 4.05], [.2, 4.3], [.24, 4.62], [.2, 4.82], [0, 4.9], [-.2, 4.82], [-.24, 4.62], [-.2, 4.3]].map(([x, v]) => [s * 8.5 + x, v]); B.poly('iron', h.map(p => F.p(...p, LINE + .03)), h, IRON, F.n); B.poly('iron', h.map(p => F.p(...p, LINE - .03)).reverse(), h, IRON, F.n.map(x => -x)); } for (let i = -2; i < 3; i++) iron([s * 8.5, 4.38, LINE + .04], [s * 8.5 + i * .05, 4.62, LINE + .05], .02); disc(8.5, 5.08, .17); K.ball(F, s * 8.5, 5.36, LINE, .09, 8, 1, IRON); iron(on(8.5, 5.4), on(8.5, 5.66), .018);
    iron([s * OUT, 3.45, LINE], [s * OUT, 4.7, LINE], .035); for (const [v, r] of [[4.1, .07], [4.45, .06], [4.75, .11]]) K.ball(F, s * OUT, v, LINE, r, 7, 1, IRON);
    // Gate leaf, standing open towards the court
    const L = G.shift(0, 0, -s * 1.72); for (let x = 17.42; x < 18.95; x += step) L.box('iron', x - .013, .3, -.013, x + .013, 5.6, .013, IRON, ''); for (const v of [.3, 1.4, 3.4, 5.55]) L.box('iron', 17.35, v, -.02, 18.98, v + .05, .02, IRON, ''); L.box('iron', 17.38, .3, -.008, 18.95, 1.4, .008, IRON, ''); for (const x of [17.37, 18.96]) L.box('iron', x - .03, .25, -.03, x + .03, 5.62, .03, IRON, ''); F.box('iron', s > 0 ? 1.68 : -1.78, 0, LINE - .05, s > 0 ? 1.78 : -1.68, 6.5, LINE + .05, IRON, '');
    // Crown over the gate
    for (const [a, v, r, g] of [[.3, 6.9, .3, 1], [.88, 6.78, .26, 1], [1.36, 6.66, .18, 1], [.34, 7.5, .24, -1], [.8, 7.22, .17, -1]]) spiral(K, (x, y) => on(a + x, v + y), 0, 0, r, g, fine); for (const [a, r] of [[.38, .2], [.85, .22], [1.34, .2]]) spiral(K, (x, y) => on(a + x, 6.09 + y), 0, 0, r, a < 1 ? 1 : -1, fine); for (const a of [.6, 1.12, 1.66]) lily(K, (x, v) => on(a + x, 6.42 + v), 0, lerp(a, 0, 1.7, 1.3, .55)); for (let i = 0; i < 8; i++) { const c = t => on(1.7 * (1 - t), 6.5 + 1.45 * Math.sin(Math.PI / 2 * t)); iron(c(i / 8), c((i + 1) / 8), .02); }
    iron([0, 7.95, LINE], [s * .55, 8.35, LINE], .012); iron([0, 7.95, LINE], [s * .4, 8.1, LINE], .012);
  }
  for (const v of [5.72, 5.84, 6.42]) iron([-1.75, v, LINE], [1.75, v, LINE], .035); K.ball(F, 0, 7.98, LINE, .1, 8, 1.2, IRON); iron([0, 6.4, LINE], [0, 9.1, LINE], .025); iron([-.36, 8.72, LINE], [.36, 8.72, LINE], .022); for (const p of [[0, 9.12], [-.38, 8.72], [.38, 8.72]]) K.ball(F, ...p, LINE, .045, 6, 1, IRON);
  // ---- door of the crypt: fluted frame, frieze, broken rounded pediment with the archbishop's oval shield, panel of arms in the balustrade
  const f = F.shift(0, 0, 13.5), d = { u: -.95, v: COURT, w: 1.9, h: 3.55 }; f.rect('glass', -.95, COURT, .95, 3.75, .01, [.02, .02, .02, .9]); door(f.shift(0, 0, .22), d, lin('#23282b'), R); for (const s of [-1, 1]) { f.box('trim', Math.min(s * .95, s * 1.28), COURT, 0, Math.max(s * .95, s * 1.28), 3.75, .24, S); f.box('trim', s * 1.12 - .06, COURT + .3, .2, s * 1.12 + .06, 3.6, .28, S); }
  f.box('trim', -1.3, 3.75, 0, 1.3, 4.22, .22, S); for (let i = -4; i <= 4; i++) f.box('trim', i * .28 - .05, 3.82, .2, i * .28 + .05, 4.15, .27, S); f.mould('trim', scale(CORNICE, .32), -1.5, 1.5, 4.2, S, true, .1);
  for (const s of [-1, 1]) { const q = a => [s * a, 4.42 + .72 * Math.sqrt(Math.max(0, 1 - (a / 1.8) ** 2))], l = half(s, cut(a => q(a)[1], .5, 1.78, fine ? 9 : 4)); band(f, l, off(l, -.17), 0, .42, 'trim'); band(f, off(l, -.15), l.map(p => [p[0], 4.4]), 0, .12, 'fine'); }
  f.lathe('carved', [[0, 0], [.4, 0], [.4, .01], [0, .01]], 0, 4.5, .1, 6, S); K.arms(f, 0, 4.55, .18, 1.15); { const n = fine ? 20 : 10, e = k => [Math.cos(Math.PI * 2 * k / n) * .42, 5.05 + Math.sin(Math.PI * 2 * k / n) * .56, .22]; for (let k = 0; k < n; k++) K.rod(f, e(k), e(k + 1), .05, 'trim', 6); }
  f.box('fine', -.9, 6.1, -.3, .9, 7.5, .16, S, ''); f.box('trim', -1, 7.5, -.36, 1, 7.64, .24, S, ''); f.box('trim', -1, 6, -.1, 1, 6.14, .24, S, ''); K.relief(f, -.72, 6.25, .72, 7.38, .17, 77); for (const s of [-1, 1]) { f.box('trim', s * .84 - .08, 6.14, .16, s * .84 + .08, 7.5, .22, S, ''); urn(f, s * .85, 7.64, -.06, 1.15); }
}
// Roman soldier, 1.85 m: one hand to his brow, the other on a long shield that stands at his foot
function soldier(K, f, s, c, fine) {
  const n = fine ? 12 : 6, L = (p, u, w) => f.lathe('carved', p, u, 0, w, n, c), r = (a, b, k) => K.rod(f, a, b, k, 'carved', n - 4, c);
  f.box('carved', -.3, -.02, -.24, .3, .06, .26, c, ''); for (const g of [-1, 1]) { L([[.07, .06], [.055, .14], [.085, .36], [.06, .5], [.1, .82]], g * .12, g * s * .04); f.box('carved', g * .12 - .06, .06, -.06, g * .12 + .06, .13, .2, c, ''); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; r([Math.cos(a) * .2, .98, Math.sin(a) * .15], [Math.cos(a) * .25, .7, Math.sin(a) * .2], .045); } L([[.19, .92], [.16, 1.05], [.2, 1.3], [.22, 1.42], [.12, 1.5], [.065, 1.54], [.06, 1.6]], 0, 0); f.box('carved', -.19, .96, -.16, .19, 1.02, .17, c, '');
  K.ball(f, 0, 1.69, .02, .11, 10, 1.15); f.lathe('carved', [[.135, 1.72], [.13, 1.78], [.08, 1.85], [0, 1.87]], 0, 0, 0, n, c); K.ball(f, 0, 1.67, .12, .025, 5); for (const g of [-1, 1]) K.ball(f, g * .22, 1.4, 0, .085, 7);
  r([-s * .22, 1.4, 0], [-s * .42, 1.5, .1], .06); r([-s * .42, 1.5, .1], [-s * .1, 1.76, .14], .045); r([s * .22, 1.4, 0], [s * .36, 1.12, .04], .06); r([s * .36, 1.12, .04], [s * .24, .98, .2], .045);
  const h = [[0, .06], [.13, .3], [.17, .7], [.14, .92], [0, .97], [-.14, .92], [-.17, .7], [-.13, .3]].map(([x, v]) => [s * .24 + x, v]), P = w => h.map(p => f.p(...p, w)); f.B.poly('carved', P(.3), h, c, f.n); for (let i = 0; i < h.length; i++) r([...h[i], .28], [...h[(i + 1) % h.length], .28], .025); K.ball(f, s * .24, .6, .3, .06, 7, 1.4);
}
// Spiral of a wrought scroll around (x, y) in the plane given by `at`
function spiral(K, at, x, y, r, g, fine) { const n = fine ? 15 : 7, p = k => { const a = -Math.PI / 2 + g * k / n * Math.PI * 3.3, q = r * (1 - .8 * k / n); return at(x + Math.cos(a) * q, y + Math.sin(a) * q); }; for (let k = 0; k < n; k++) K.rod(K.front, p(k), p(k + 1), .021 - .008 * k / n, 'iron', 4, IRON); }
// Stem with a three-petalled lily
function lily(K, at, x, h) { const r = (a, b, k) => K.rod(K.front, at(x + a[0], a[1]), at(x + b[0], b[1]), k, 'iron', 4, IRON), q = h * .3, v = h - q; r([0, 0], [0, v], .016); for (const g of [-1, 1]) { r([0, v], [g * .05, v + q * .45], .014); r([g * .05, v + q * .45], [0, h], .012); r([0, v], [g * .13, v + q * .3], .014); r([g * .13, v + q * .3], [g * .17, v + q * .1], .01); r([0, v * .45], [g * .14, v * .78], .01); } }
// Row of paired spirals and lilies between two places of a line
function cresting(K, at, a, b, fine) { const n = Math.max(1, Math.round((b - a) / .92)), m = (b - a) / n; for (let i = 0; i < n; i++) { const c = a + m * (i + .5), P = (x, y) => { const p = at(Math.min(b, Math.max(a, x))); return [p[0], p[1] + y, p[2]]; }; for (const g of [-1, 1]) { spiral(K, P, c + g * m * .255, .27, m * .225, -g, fine); if (fine) { K.rod(K.front, P(c + g * m * .3, .48), P(c + g * m * .44, .66), .011, 'iron', 4, IRON); K.rod(K.front, P(c + g * m * .44, .66), P(c + g * m * .42, .78), .009, 'iron', 4, IRON); K.rod(K.front, P(c + g * m * .1, .1), P(c + g * m * .02, .03), .014, 'iron', 4, IRON); } } lily(K, P, c, .8); if (i) lily(K, P, a + m * i, .98); } }
