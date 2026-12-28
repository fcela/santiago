// Rúa dos Pitelos at its junction with Patio de Madres, from a photograph on Wikimedia Commons: the tall granite garden wall with its corner pillar, wire
// mesh above it, and the first houses on the other side of the street. The height of the wall is estimated against the parked cars.
import { Frame } from '../engine/geometry.js';
const LINE = [[297.3, 417.07], [320.57, 436.57], [318.95, 441.76], [296.12, 442.67], [261.59, 452.02], [230.3, 476.12], [209.93, 490.93]], TALL = [4.2, 5.2, 5.1, 4.2, 3.8, 3.6, 3.4], EAVES = { 1124313894: 5.4, 1267582822: 9, 1124313896: 8.7 };
export function planPitelos(W) {
  W.trees = W.trees.filter(t => !(t[0] > 290 && t[0] < 321 && t[1] > 441.5 && t[1] < 447)); // the pavement has no trees in the photograph
  const y = W.ground(312, 446.5); for (const b of W.buildings) if (EAVES[b.id]) { b.h = y + EAVES[b.id] - b.y; b.fit = b.done = 1; }
  for (let i = 1; i < LINE.length; i++) { const [p, q] = [LINE[i - 1], LINE[i]], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .5); for (let k = 0; k <= n; k++) W.disc(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, .35); }
}
export function pitelos(B, K, W, c) {
  K.c = c; let side = 0; for (let i = 0; i < LINE.length; i++) { const [p, q] = [LINE[i], LINE[(i + 1) % LINE.length]]; side += p[0] * q[1] - q[0] * p[1]; }
  for (let i = 1; i < LINE.length; i++) { // seen from the street the wall runs from the later point to the earlier one, or the other way round
    let [p, q, a, b] = [LINE[i - 1], LINE[i], TALL[i - 1], TALL[i]]; if (side > 0) [p, q, a, b] = [q, p, b, a]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / 4)), f = Frame.wall(B, ...p, ...q, 0), low = u => { const o = f.p(u, 0, .7); return W.ground(o[0], o[2]); }, top = u => low(u) + a + (b - a) * u / L;
    for (let k = 0; k < n; k++) { const s = L * k / n, e = L * (k + 1) / n, ls = low(s), le = low(e), ts = top(s), te = top(e), w = .25, d = -.35, face = (pts, nn) => B.poly('ashlar', pts.map(o => f.p(...o)), pts.map(o => [o[0], o[1]]), c, nn);
      face([[s, ls - 1, w], [e, le - 1, w], [e, te, w], [s, ts, w]], f.n); face([[e, le - 3, d], [s, ls - 3, d], [s, ts, d], [e, te, d]], f.n.map(x => -x)); B.poly('slabs', [[s, ts, w + .06], [e, te, w + .06], [e, te + .08, d - .06], [s, ts + .08, d - .06]].map(o => f.p(...o)), [[s, 0], [e, 0], [e, .7], [s, .7]], c, [0, 1, 0]);
      if (K.fine) { const v = t => ts + (te - ts) * t; K.rod(f, [s, ts, 0], [s, ts + 1.3, 0], .025, 'metal', 5); for (let j = 0; j <= 4; j++) K.rod(f, [s, ts + .1 + j * .28, 0], [e, te + .1 + j * .28, 0], .006, 'metal', 3); for (let m = 1; m < 12; m++) { const u = s + (e - s) * m / 12; K.rod(f, [u, v(m / 12) + .08, 0], [u, v(m / 12) + 1.22, 0], .006, 'metal', 3); } } } }
  for (const i of [1, 2]) { const [x, z] = LINE[i], y = W.ground(x, z), g = new Frame(B, [x, y, z], [.77, 0, .64], [-.64, 0, .77]); g.box('ashlar', -.5, -1.5, -.5, .5, TALL[i] + .3, .5, c, 'b'); g.box('trim', -.58, TALL[i] + .3, -.58, .58, TALL[i] + .5, .58, c, 'b'); }
}
