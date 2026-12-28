// Rúa da Carreira do Conde and the filling station at its west end, from street pictures of February 2019 on Mapillary.
// The avenue beside the street is higher: a wall with a railing holds it, and benches of green slats and pollarded planes stand along the edge.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', WHITE = '#dcdbd6', DARK = '#26292b', STONE = '#968c7a', GREY = '#a9a69d';
const T = {
  544327800: [-106.4, 454, 0, '#978b7a', { g: 3.1, m: 'fine', G: 'O.42:2.7#17181a D.84:1.2#2b2622', U: ['wwwb:.85', 'wwww:.85', 'wwww:.85'], at: Array(3).fill([.22, .38, .54, .84]), t: '#8a7f6f', f: '#3a302a' }],
  544327799: [-113.3, 456.8, 0, '#a59f93', { g: 3, m: 'fine', G: 'D.2:1.1#1f3a30 S.52:1.2#26292b D.83:1.1#1f3a30', U: ['b2:1.1', '0', '0', '0'], t: 's', f: GAL, y: [[.03, .97, 1, 3, GAL, .35]] }],
  544327796: [-121.3, 460.5, 0, '#a2a59c', { g: 3, m: 'rubble', G: 'D.14:1#4a3a2c D.38:1.1#1f4a35 D.62:1.2#d6d6d0 S.86:1.3#ebebe6', U: ['w4:.95', '0', '0'], t: 's', f: GAL, y: [[.02, .98, 1, 2, GAL, .35]] }],
  544327795: [-129.3, 464, 0, WHITE, { g: 3, G: 'B.3:1.2#26292b D.74:1.1#2f3a36', U: ['r2:1', '0', '0'], t: 's', f: GAL, y: [[.02, .98, 1, 2, GAL, .35]], p: [.7, STONE, 'ashlar'] }],
  1185000660: [-134.6, 466.6, 10, WHITE, { g: 3, G: 'D.25:1.2#1f4a35 B.74:1.1#3a3f42', U: ['r2:1', '0'], t: 's', f: GAL, y: [[.02, .98, 1, 1, GAL, .35]], p: [.7, STONE, 'ashlar'] }],
  961330393: [-143.2, 470, 0, '#bdb9b0', { g: 3.8, gc: '#9ba19f', G: 'S.13:1.8#ebebe6 S.32:1.8#ebebe6 D.57:1.4#4a4640 R.8:3#8a8d8f', U: Array(4).fill('q2:1.3'), at: Array(4).fill([.4, .61]), t: '#aaa69c', f: GAL, y: [[.02, .24, 0, 3, GAL, .35], [.76, .98, 0, 3, GAL, .35]] }],
  961330396: [-179.6, 485.7, 0, '#a09688', { g: 4.4, m: 'fine', G: 'D.16:1.2#3a2622 A.42:1.6#c9c6be A.55:1.6#b5443c A.68:1#c9c6be D.86:1.7#8a5a30', U: ['wwwww:1', 'bwwww:1', 'bwwww:1', 'bwbww:1'], at: Array(4).fill([.15, .34, .52, .7, .88]), t: '#8d8374', f: '#5a4636' }],
  961330397: [-190, 490.9, 0, STONE, { g: 5, m: 'ashlar', G: 'A.2:1.6#e4e4de A.5:1.6#e4e4de A.8:1.6#e4e4de', U: ['b1:1.2', 'b1:1.2'], at: [[.5], [.5]], t: 's', f: GAL, y: [[.07, .35, 0, 1, GAL, .5], [.65, .93, 0, 1, GAL, .5]] }],
  961330398: [-197.3, 495.3, 0, WHITE, { g: 3.6, G: 'B.24:1.1#ebebe6 D.76:1.2#dcdcd6', U: ['w2:1', '0', '0'], t: 's', f: GAL, y: [[.02, .98, 1, 2, GAL, .35]] }],
  961330399: [-202.1, 499, 0, GREY, { g: 3.4, G: 'D.26:1.1#2b332f D.74:1.1#4a4640', U: ['b2:1', '0', 'w2:1.1'], t: '#98958b', f: GAL, y: [[.03, .97, 1, 1, GAL, .35]] }],
  961330400: [-206.7, 502.5, 0, '#c6c3ba', { g: 3.4, G: 'D.2:1.1#5a3426 S.5:1.4#26292b D.8:1.1#6a3a26', U: ['b2:1', '0', '0'], t: '#b2afa5', f: GAL, y: [[.02, .98, 1, 2, GAL, .35]] }],
  961330402: [-231.7, 521.8, 0, '#bab7af', { g: 4, gc: '#8f8d87', G: 'S.3:3.4#26292b D.62:1.3#3a3f42 R.84:2#a3a5a3', U: Array(6).fill('b1:1.8'), at: Array(6).fill([.8]), t: '#a7a49c', f: GAL, y: [[.03, .58, 1, 5, GAL, .35]] }],
  // Filling station: granite piers, white panels and two open bays with shelves
  485425647: [
    [-231.7, 503.7, 0, '#d9d8d2', { g: 3.6, G: 'S.5:4.6#8a8d8f', U: [], p: [.6, STONE, 'fine'] }],
    [-236, 506.1, 0, '#e2e1dc', { g: 3.6, G: 'B.5:1.7#24503c', U: [], t: 's', p: [.8, STONE, 'fine'] }],
    [-240.3, 508, 0, '#d9d8d2', { g: 3.6, G: 'S.28:2.4#8a8d8f S.7:2.8#8a8d8f', U: [], p: [.4, STONE, 'fine'] }]],
};
// The housefronts from west to east; u counts from them towards the avenue
const LINE = [[-204.2, 500.5], [-185.4, 488.6], [-160.3, 477], [-131.6, 465.4], [-98.9, 451]], SEG = []; let LEN = 0;
for (let i = 1; i < LINE.length; i++) { const [a, b] = [LINE[i - 1], LINE[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); SEG.push({ a, d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], l, s: LEN }); LEN += l; }
const at = (s, u) => { const g = SEG.findLast(g => s >= g.s) || SEG[0], t = s - g.s; return [g.a[0] + g.d[0] * t + g.d[1] * u, g.a[1] + g.d[1] * t - g.d[0] * u]; };
const along = (x, z) => { let m = 1e9, r = null; for (const g of SEG) { const X = x - g.a[0], Z = z - g.a[1], t = Math.max(0, Math.min(g.l, X * g.d[0] + Z * g.d[1])), px = X - g.d[0] * t, pz = Z - g.d[1] * t, q = Math.hypot(px, pz); if (q < m) { m = q; r = [g.s + t, Math.sign(X * g.d[1] - Z * g.d[0]) * q]; } } return r; };
const WALL = 6.5, JUMP = 1.7, BACK = 3.1, TOP = 12.5, BOX = [-216, 430, -88, 512], STEPS = along(-182, 482)[0], smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const share = s => Math.min(smooth(s / 9), smooth((LEN - s) / 9), smooth((Math.abs(s - STEPS) - 3.5) / 4)), stands = s => share(s) > .3;
const low = (W, s) => W.survey(...at(s, .3)), high = (W, s) => W.survey(...at(s, TOP)), upper = (W, s, x, z) => { const y = W.survey(x, z); return y + (high(W, s) - y) * share(s); };
export const pavement = [...LINE, ...[LEN - .1, 101, 74, 48, 22, 0].map(s => at(s, 18))].flat();
export function cutConde(W) {
  const near = (x, z) => x > BOX[0] && x < BOX[2] && z > BOX[1] && z < BOX[3];
  W.cuts.push({ b: BOX, f(x, z, h) { const [s, u] = along(x, z); if (u <= 0 || u >= TOP) return h; return h + ((u < WALL + JUMP ? low(W, s) + u * .01 : high(W, s)) - h) * share(s); } });
  W.floors.push((x, z) => { if (!near(x, z)) return null; const [s, u] = along(x, z); return u > WALL + .1 && u < WALL + BACK && stands(s) ? upper(W, s, x, z) : null; });
  for (let s = 0; s < LEN; s += .35) if (stands(s)) W.disc(...at(s, WALL), .3);
}
export function planRowConde(W) {
  planTerrace(W, T);
  for (let s = 8; s < LEN; s += 12.5) { const [x, z] = at(s, WALL + 5.2); if (Math.abs(s - STEPS) > 5 && !W.trees.some(t => Math.hypot(t[0] - x, t[1] - z) < 5)) W.trees.push([x, z, 6.5, 1]); }
}
const lin = (h, a = .4) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, FACE = lin('#a39d90'), PAVE = lin('#a29b8c'), IRON = lin('#2b3230', .2), SLAT = lin('#2f5a48', .2);
export function rowConde(B, K, W, c) {
  terrace(B, K, W, c, T);
  const q = (s, u, y) => { const [x, z] = at(s, u); return [x, y, z]; }, head = s => upper(W, s, ...at(s, WALL + BACK)), foot = s => W.ground(...at(s, WALL - .4)), piece = (s, e, u, y) => { const f = Frame.wall(B, ...at(s, u), ...at(e, u), y); f.length = e - s; return f; };
  for (const g of SEG) { const n = Math.ceil(g.l / 2), out = [-g.d[1], 0, g.d[0]]; for (let i = 0; i < n; i++) {
    const s = g.s + g.l * i / n + .001, e = g.s + g.l * (i + 1) / n - .001; if (!stands(s) || !stands(e)) continue; const f0 = foot(s) - .3, f1 = foot(e) - .3, t0 = head(s), t1 = head(e);
    B.quad('ashlar', q(s, WALL - .15, f0), q(e, WALL - .15, f1), q(e, WALL - .15, t1 + .12), q(s, WALL - .15, t0 + .12), s, 0, e, t0 - f0 + .12, FACE, out);
    B.quad('slabs', q(s, WALL - .15, t0 + .12), q(e, WALL - .15, t1 + .12), q(e, WALL + .25, t1 + .12), q(s, WALL + .25, t0 + .12), s, 0, e, .4, FACE, [0, 1, 0]);
    B.quad('ashlar', q(e, WALL + .25, t1 - .1), q(s, WALL + .25, t0 - .1), q(s, WALL + .25, t0 + .12), q(e, WALL + .25, t1 + .12), 0, 0, e - s, .22, FACE, out.map(v => -v));
    B.quad('slabs', q(s, WALL + .2, t0 + .01), q(e, WALL + .2, t1 + .01), q(e, WALL + BACK + .3, t1 + .02), q(s, WALL + BACK + .3, t0 + .02), s, 0, e, 3.2, PAVE, [0, 1, 0]);
    const f = piece(s, e, WALL + .05, (t0 + t1) / 2 + .12), L = e - s; f.box('iron', 0, 0, -.025, .05, 1, .025, IRON, ''); for (const v of [.35, .65, .97]) f.box('iron', 0, v, -.018, L, v + .035, .018, IRON, ''); } }
  // Benches of green slats, looking over the avenue
  for (let s = 14; s < LEN - 8; s += 19) { if (!stands(s) || !stands(s + 2.4)) continue; const f = piece(s, s + 2.4, WALL + 2.2, head(s + 1.2) + .02); for (const u of [.3, 2.05]) { f.box('iron', u, 0, -.55, u + .05, .42, -.05, IRON, ''); f.box('iron', u, .42, -.05, u + .05, .85, 0, IRON, ''); } for (let i = 0; i < 4; i++) f.box('wood', 0, .42, -.56 + i * .13, 2.4, .46, -.46 + i * .13, SLAT, ''); for (let i = 0; i < 3; i++) f.box('wood', 0, .54 + i * .12, -.06, 2.4, .63 + i * .12, -.03, SLAT, ''); }
  // Filling station: deep eaves over the kerb, two pumps, yellow kerb and the price column
  const E = [[-234.6, 505.4, -228.8, 502], [-243.3, 509.2, -237.4, 506.7]].map(([a, b, x, z]) => { const y = W.ground((a + x) / 2, (b + z) / 2), f = Frame.wall(B, x, z, a, b, y); f.length = Math.hypot(x - a, z - b); return f; });
  for (const f of E) { const L = f.length; f.box('wood', -.2, 3.25, 0, L + .2, 3.42, 1.9, lin('#3a4038', .2), ''); f.box('slabs', -.2, -.3, 0, L + .2, .1, 2.2, lin('#a9a69d', .2), ''); f.box('paint', -.2, -.3, 2.2, L + .2, .13, 2.36, lin('#d9b92e', .2), ''); f.box('metal', L * .5 - .45, .1, 1.35, L * .5 + .45, 1.75, 1.85, lin('#3a3d42', .2), ''); f.box('paint', L * .5 - .4, .35, 1.85, L * .5 + .4, 1.1, 1.87, lin('#b5567a', .2), ''); f.box('display', L * .5 - .3, 1.3, 1.85, L * .5 + .3, 1.6, 1.87, lin('#cfd6da', .2), ''); }
  { const x = -248.5, z = 502, f = Frame.wall(B, x + 1.1, z - .5, x, z, W.ground(x, z)); f.box('metal', .3, 0, -.1, .85, 1.7, .1, lin('#33383c', .2), ''); f.box('metal', 0, 1.7, -.14, 1.15, 5.2, .14, lin('#33383c', .2), ''); f.box('paint', .2, 4.1, .14, .95, 4.85, .16, lin('#d9622e', .2), ''); for (const v of [2.6, 3.2]) f.box('paint', .2, v, .14, .95, v + .38, .16, lin('#e8ecee', .2), ''); }
}
