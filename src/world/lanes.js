// Two long side walls off Rúa da Caldeirería, from photographs on Wikimedia Commons: the house on the north side of Rúa de Tras Salomé, with barred
// windows over a grooved granite base, and the white south side of the Casa de López Ferreiro on the lane towards the church of the Compañía.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { level, on, H } from './chapels.js';
import { CORNICE, scale } from './baroque.js';
import { railing, random, sash, wall } from './houses.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; }, WHITE = lin('#dedcd5'), PANEL = lin('#c9c3b2'), FRAME = lin('#e4e2dc'), WOOD = lin('#6a4128'), GROOVE = lin('#2b2721'), IRON = lin('#1a1b1d'), DARK = [.1, .12, .13, .7];
const BANK = 193316495, FERREIRO = 539829988, SALOME = [[192.84, 231.15], [212.95, 238.41]], LANE = [[227, 216.5], [242.1, 222.7]];
export function planLanes(W) { for (const b of W.buildings) { if (b.id === BANK) { b.h = b.eave || b.h; b.fit = 1; b.skip = on(SALOME); } if (b.id === FERREIRO) b.skip = on(LANE); } }
const eave = (W, id) => { const b = W.buildings.find(b => b.id === id); return b.y + b.h; }, high = (W, [, b]) => W.ground(...b);
const bars = (K, f, h, w = .05, gap = .14) => { const n = Math.round(h.w / gap); for (let i = 1; i < n; i++) K.rod(f, [h.u + h.w * i / n, h.v, w], [h.u + h.w * i / n, h.v + h.h, w], .013, 'iron', 4); for (let v = h.v + .25; v < h.v + h.h; v += .6) f.box('iron', h.u, v, w - .012, h.u + h.w, v + .03, w + .012, IRON, ''); };
export function lane(B, K, W, c) {
  const y = level(W, SALOME), f = Frame.wall(B, ...SALOME[0], ...SALOME[1], y).shift(0, 0, .04), L = f.length, T = eave(W, BANK) - y, R = random(BANK), n = 6, s = L / n, X = Array.from({ length: n }, (_, i) => s * (i + .5)), top = high(W, SALOME) - y, G = top + 1.15, one = G + 3.15, two = one + (T - one) / 2, tall = Math.min(2.45, two - one - .75);
  // Base with long horizontal grooves; its openings get lower as the street climbs
  const low = X.map(u => { const g = W.ground(...[0, 2].map(i => f.p(u, 0, 1.2)[i])) - y; return H(u, g + .35, .95, Math.max(.4, Math.min(1.9, G - g - .85))); });
  wall(f, 'ashlar', 0, L, -1.5, G, low, c, { depth: .3 }); for (const h of low) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.25, DARK); bars(K, f, h, -.06); }
  for (let v = .5; v < G - .5; v += .46) for (let i = 0; i <= n; i++) { const a = i ? X[i - 1] + .62 : 0, b = i < n ? X[i] - .62 : L; f.box('paint', a, v, 0, b, v + .035, .006, GROOVE, ''); } f.box('trim', 0, G - .16, 0, L, G, .1, c);
  const rows = [X.map(u => H(u, G + .1, 1.25, 2.65)), X.map(u => H(u, one + .12, 1.15, tall)), X.map(u => H(u, two + .12, 1.15, tall))]; [G, one, two].forEach((v, i) => wall(f, 'ashlar', 0, L, v, [one, two, T][i], rows[i], c, { depth: .3 }));
  rows.forEach((row, i) => row.forEach((h, k) => {
    sash(f, h, FRAME, R, { rows: 3 }); if (!i) bars(K, f, h); f.box('trim', h.u - .22, h.v, 0, h.u, h.v + h.h + .2, .05, c); f.box('trim', h.u + h.w, h.v, 0, h.u + h.w + .22, h.v + h.h + .2, .05, c); f.box('trim', h.u - .3, h.v + h.h + .2, 0, h.u + h.w + .3, h.v + h.h + .34, .16, c);
    if (k < n - 1) f.box('plaster', X[k] + 1.15, h.v + .15, 0, X[k + 1] - 1.15, h.v + h.h - .05, .025, PANEL, ''); // light panels between the windows
    if (i) { const a = h.u - .35, b = h.u + h.w + .35; f.box('trim', a, h.v - .22, 0, b, h.v - .04, .72, c, ''); f.box('trim', a + .06, h.v - .32, 0, b - .06, h.v - .22, .6, c, ''); for (const u of [a + .2, b - .2]) { f.box('trim', u - .09, h.v - .55, 0, u + .09, h.v - .32, .5, c, ''); K.c = c; K.ball(f, u, h.v - .5, .3, .13, 7); } railing(f, a + .03, b - .03, h.v - .04, 0, .67, .95); }
  })); for (const v of [one, two]) f.box('trim', 0, v - .2, 0, L, v - .06, .07, c); f.mould('trim', scale(CORNICE, .5), 0, L, T - .4, c, true);
}
export function ferreiro(B, K, W, c) {
  const y = level(W, LANE), f = Frame.wall(B, ...LANE[0], ...LANE[1], y).shift(0, 0, .04), L = f.length, T = eave(W, FERREIRO) - y, R = random(FERREIRO), n = 4, s = L / n, X = Array.from({ length: n }, (_, i) => s * (i + .5) - .1), base = high(W, LANE) - y + .75, k = (T - base) / 3, rows = [.42, .3, .3].map((d, i) => X.map(u => H(u, base + k * i + k * d * .5 + .12, 1.05, Math.min(1.75, k * .62))));
  wall(f, 'ashlar', 0, L, -1.5, base, [], c); rows.forEach((row, i) => wall(f, 'plaster', 0, L, base + k * i, i === 2 ? T : base + k * (i + 1), row, WHITE, { depth: .28 }));
  rows.forEach((row, i) => row.forEach(h => { sash(f, h, WOOD, R, { rows: 3 }); if (!i) bars(K, f, h); const o = .17, w = .025; for (const [a, b, d, e] of [[h.u - o, h.v - o, h.u, h.v + h.h + o], [h.u + h.w, h.v - o, h.u + h.w + o, h.v + h.h + o], [h.u, h.v - o, h.u + h.w, h.v], [h.u, h.v + h.h, h.u + h.w, h.v + h.h + o]]) f.box('trim', a, b, 0, d, e, w, c); }));
  f.box('ashlar', L - .55, base, 0, L, T, .03, c); f.box('ashlar', 0, base, 0, .55, T, .03, c); f.box('trim', 0, T - .22, 0, L, T, .22, c); f.box('iron', 0, base + k - .06, 0, L, base + k - .03, .03, IRON, '');
}
