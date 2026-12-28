// Unfinished bell tower of Santo Agostiño at the south-west corner of its church, beside the market. Widths and heights are measured on a photograph taken along Rúa das Ameas
// (Wikimedia Commons, 2025) from a known position 122 m away, and the top agrees with the height survey (289.6 m above the sea).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, arc } from './chapels.js';
import { wall } from './houses.js';
const ID = 43280828, CORNER = [348.71, 7.9], SIDE = [358, 11.48], WIDE = 5.4, UP = [283.2, 278.7, 288, 289.6], EAVE = 277.2, RIDGE = 281.2;
export function planAgostino(W) { for (const b of W.buildings) if (b.id === ID) { b.h = EAVE - b.y; b.fit = 1; const v = b.roof.v; let m = 0; for (let i = 2; i < v.length; i += 3) m = Math.max(m, v[i]); for (let i = 2; i < v.length; i += 3) v[i] *= (RIDGE - EAVE) / .44 / m; } }
export function agostino(B, K, W, c) {
  K.c = c; const l = Math.hypot(SIDE[0] - CORNER[0], SIDE[1] - CORNER[1]), t = [(SIDE[0] - CORNER[0]) / l, (SIDE[1] - CORNER[1]) / l], y = Math.min(W.ground(CORNER[0] - 1, CORNER[1] + 1), W.ground(CORNER[0] + 4, CORNER[1] + 3)), f = Frame.wall(B, CORNER[0] - t[0] * .06 - t[1] * .06, CORNER[1] - t[1] * .06 + t[0] * .06, SIDE[0], SIDE[1], y), D = WIDE, fine = K.fine, [stage, band, neck, top] = UP.map(v => v - y);
  const at = (a, b) => { const p = f.p(a[0], 0, a[1]), q = f.p(b[0], 0, b[1]); return Frame.wall(B, p[0], p[2], q[0], q[2], y); }, box = k => [[k, -k], [D - k, -k], [D - k, k - D], [k, k - D]], faces = k => { const C = box(k); return C.map((p, i) => at(p, C[(i + 1) % 4])); };
  for (const g of faces(0)) { g.rect('ashlar', 0, -1.5, D, stage, 0, c); }
  f.box('ashlar', 0, stage - .02, -D, D, stage, 0, c, ''); f.box('trim', -.08, -1.5, -D - .08, D + .08, 1.1, .08, c, '');
  const ring = (v, k, h, o = 0) => K.ring(f, o, D - o, -o, v, scale(CORNICE, k, h), o - D); ring(band - .12, .24, .28); ring(stage - .3, .36, .4);
  // Upper stage: a blind arch over two smaller ones on every face, between pilasters
  const k = .22, d = D - 2 * k; for (const g of faces(k)) { const big = H(d / 2, stage + .15, 3.3, 3.75, 1.65); wall(g, 'ashlar', 0, d, stage, neck, [big], c, { depth: .16 }); const s = g.shift(0, 0, -.16), two = [-1, 1].map(q => H(d / 2 + q * .84, stage + .15, 1.38, 2.6, .69)); wall(s, 'ashlar', d / 2 - 1.75, d / 2 + 1.75, stage, neck - .4, two, c, { depth: .12 }); s.shift(0, 0, -.12).rect('ashlar', d / 2 - 1.75, stage, d / 2 + 1.75, stage + 3, 0, c);
    arc(K, g, d / 2, stage + 2.25, 1.72, .02, .07, fine ? 24 : 12); for (const q of [-1, 1]) { arc(K, s, d / 2 + q * .84, stage + 2.06, .72, .02, .05, fine ? 16 : 8); g.box('trim', d / 2 + q * 1.72 - .07, stage + .1, 0, d / 2 + q * 1.72 + .07, stage + 2.25, .07, c, ''); g.box('ashlar', d / 2 + q * 2.18 - .28, stage, 0, d / 2 + q * 2.18 + .28, neck, .12, c, ''); g.box('trim', d / 2 + q * 2.18 - .33, neck - .95, 0, d / 2 + q * 2.18 + .33, neck - .82, .19, c, ''); if (fine) for (let i = 0; i < 4; i++) g.box('trim', d / 2 + q * (.5 + i * .38) - .1, neck - .2, 0, d / 2 + q * (.5 + i * .38) + .1, neck + .02, .2, c, ''); } }
  f.box('ashlar', k, neck - .05, k - D, D - k, neck + .55, -k, c, ''); ring(neck - .05, .85, .8, k);
  const r = neck + .62; f.box('slabs', -.1, r - .12, -D - .1, D + .1, r, .1, c, ''); for (const [i, g] of faces(.1).entries()) { const n = D - .2; K.balustrade(g, .45, n - .45, r, -.2, top - r); g.box('trim', 0, r, -.45, .5, top + .05, .02, c, ''); if (i === 0) for (const u of [n / 3, n * 2 / 3]) g.box('trim', u - .16, r, -.36, u + .16, top, -.02, c, ''); }
}
