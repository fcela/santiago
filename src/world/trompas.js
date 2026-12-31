// Rúa das Trompas, from photographs on Wikimedia Commons: the tall rubble wall of the Compañía de María with its corner pillar and ivy, the long white
// house with flower pots over a rubble base, the narrow house beside it, and the speed bumps on the slope.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { door, gallery, random, sash, surround, wall } from './houses.js';
import { vine } from './parra.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e6e4dd'), FRAME = lin('#eceae3'), BLUE = lin('#3f7f92'), RUBBLE = lin('#7d776b'), OLD = lin('#7c786f'), YELLOW = lin('#c79a2a'), BLACK = lin('#232323');
const CORNER = 485422545, LONG = 4854225451, A = [395.11, 169.62], Z = [427.26, 179.26], N = [398, 159.5], EAVE = 263.8, NARROW = 4.2, WALL = [[385.55, 173.23], [434.45, 187.25], [514.05, 211.31]];
// Hipped roof over an outline of four corners whose first side is a long one.
const hip = r => { const p = [0, 1, 2, 3].map(i => [r[2 * i], r[2 * i + 1]]), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], w = mid(p[1], p[2]), e = mid(p[3], p[0]), l = Math.hypot(e[0] - w[0], e[1] - w[1]), k = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) / 2, at = t => [w[0] + (e[0] - w[0]) * t, w[1] + (e[1] - w[1]) * t]; return { v: [...p.flatMap(q => [...q, 0]), ...at(k / l), k, ...at(1 - k / l), k], p: [[1, 4, 5, 0], [2, 4, 1], [3, 5, 4, 2], [0, 5, 3]] }; };
export function planTrompas(W) {
  const b = W.buildings.find(b => b.id === CORNER); if (!b) return; const long = { ...b, id: LONG, r: [[...Z, ...A, ...N, 429.58, 168.63]], sides: null }; // one outline of the map holds the corner house and the lower one down the slope
  b.r = [[...A, 375.2, 163.34, 377.94, 152.37, ...N]]; b.sides = null; b.roof = hip(b.r[0]); long.roof = hip(long.r[0]); long.h = EAVE - b.y; long.look = { m: 'p', up: 'www', f: 'w', plain: 1 }; long.fit = long.done = 1; long.skip = on([A, Z]); W.buildings.push(long);
  for (const w of W.barriers) if (w.k === 'wall' && Math.hypot(w.p[0] - WALL[0][0], w.p[1] - WALL[0][1]) < .1) w.h = .5;
}
export function trompas(B, K, W, c) {
  K.c = c; const R = random(LONG);
  { const L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), y = W.ground(...A), f = Frame.wall(B, ...A, ...Z, y), T = EAVE - y, g = u => { const p = f.p(u, 0, .6); return W.ground(p[0], p[2]) - y; }, low = g(L) - 1;
    const way = H(1.2, g(1.2) + .05, 1.5, 2.5), one = [1.15, 3.05].map(u => H(u, 3.9, .85, 1.35)); wall(f, 'plaster', 0, NARROW, low, 3.3, [way], WHITE, { depth: .25 }); wall(f, 'plaster', 0, NARROW, 3.3, T, one, WHITE, { depth: .25 }); f.box('paint', way.u, way.v, -.2, way.u + way.w, way.v + way.h, -.14, BLUE); for (const h of one) { sash(f, h, FRAME, R, { rows: 3 }); surround(f, h, c, .15, .03); } gallery(f, .2, NARROW - .15, 6.4, T - .1, FRAME, R, .6);
    // The boundary between rubble and plaster follows the slope
    const n = 9, s = (L - NARROW) / n; for (let i = 0; i < n; i++) { const a = NARROW + s * i, m = a + s / 2, base = g(m) + 3.9, rows = [base + .75, base + 3.65].filter(v => v + 1.35 < T - .3).map(v => H(m, v, .9, 1.3)); const P = [[a, low], [a + s, low], [a + s, g(a + s) + 3.9], [a, g(a) + 3.9]]; B.poly('rubble', P.map(([u, v]) => f.p(u, v, .05)), P, RUBBLE, f.n); wall(f, 'plaster', a, a + s, Math.min(P[2][1], P[3][1]) - .1, T, rows, WHITE, { depth: .22 }); if (rows.at(-1) && T - rows.at(-1).v > 4.2) { const h = H(m, rows.at(-1).v + 2.9, .9, 1.2); if (h.v + h.h < T - .2) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, .015, [1, 1, 1, .3]); surround(f, h, c, .1, .04); } }
      for (const h of rows) { sash(f, h, FRAME, R, { rows: 3 }); f.box('trim', h.u - .1, h.v - .08, 0, h.u + h.w + .1, h.v, .12, c, ''); const u = h.u - .5; f.lathe('carved', [[.07, 0], [.15, .22], [0, .22]], u, h.v + .1, .2, 8, lin('#8d4a30')); vine(f, u - .27, u + .27, h.v - .05, h.v + .55, .08, .42, K.fine ? 60 : 14, R); } }
    const gate = H(L - 5.2, g(L - 5.2) + .05, 1.1, 2.2); f.box('trim', gate.u - .2, gate.v, .03, gate.u + gate.w + .2, gate.v + gate.h + .25, .07, c); door(f.shift(0, 0, .27), gate, lin('#2e4038'), R); }
  // Wall of the convent: its top follows the slope
  const top = 4.6; for (let i = 1; i < WALL.length; i++) { const p = WALL[i], q = WALL[i - 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 5), f = Frame.wall(B, ...p, ...q, 0), at = (u, w) => { const o = f.p(u, 0, w); return W.ground(o[0], o[2]); };
    for (let k = 0; k < n; k++) { const a = L * k / n, b = L * (k + 1) / n, ga = at(a, .5), gb = at(b, .5), w = .3, d = -.35, face = (pts, nn) => B.poly('rubble', pts.map(o => f.p(...o)), pts.map(o => [o[0], o[1]]), OLD, nn); face([[a, ga - 1, w], [b, gb - 1, w], [b, gb + top, w], [a, ga + top, w]], f.n); face([[b, gb - 2.5, d], [a, ga - 2.5, d], [a, ga + top, d], [b, gb + top, d]], f.n.map(x => -x)); B.poly('rubble', [[a, ga + top, w + .06], [b, gb + top, w + .06], [b, gb + top + .12, d - .06], [a, ga + top + .12, d - .06]].map(o => f.p(...o)), [[a, 0], [b, 0], [b, .8], [a, .8]], OLD, [0, 1, 0]);
      vine(f, a, b, Math.min(ga, gb) + top - .9, Math.max(ga, gb) + top + .25, .2, .45, K.fine ? 150 : 30, R); vine(f, a, b, Math.min(ga, gb) - .1, Math.max(ga, gb) + .35, .28, .5, K.fine ? 60 : 12, R); } }
  { const [p, q] = [WALL[1], WALL[0]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), f = Frame.wall(B, ...p, ...q, W.ground(...q)); f.box('ashlar', L - 1.6, -1.2, -.7, L + .2, 4.9, .42, c, ''); f.box('trim', L - 1.75, 4.9, -.85, L + .35, 5.2, .56, c, ''); f.box('trim', L - 1.5, 5.2, -.6, L + .1, 5.5, .32, c, ''); }
  for (const t of [.12, .2, .4, .48, .72, .8]) { const x = 379 + 55 * t, z = 167.5 + 16.5 * t, f = new Frame(B, [x, W.ground(x, z), z], [-.287, 0, .958], [-.958, 0, -.287]); for (let i = -5; i < 5; i++) { const u = i * .3, p = f.p(u, 0, 0), y = W.ground(p[0], p[2]) - W.ground(x, z); f.box('paint', u, y - .05, -.18, u + .3, y + .05, .18, i % 2 ? YELLOW : BLACK, ''); } }
}
