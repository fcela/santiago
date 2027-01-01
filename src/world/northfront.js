// North front of the cathedral, on Praza da Inmaculada (Ferro Caaveiro and Fernández Sarela, 1757-1769), measured on street panoramas of October 2026.
// Two storeys of columns: a pair of doors under arched lights between two narrower bays, arched windows with plain modern glass above,
// Faith on a pedestal between them, a pediment over each outer bay, and a gabled top with Saint James between two kneeling kings.
import * as THREE from 'three/webgpu';
import { CORNICE, scale } from './baroque.js';
import { arc } from './chapels.js';
import { wall } from './houses.js';
import { pediment } from './palaces.js';

const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const SIDE = 6.95, COL = [9.2, 4.85], DOOR = 2, MID = 9.4, TOP = 16.9, OUT = .4;
const PANE = [.5, .6, .7, .35], STEEL = lin('#23282c'), GREEN = lin('#26332d'), IRON = [.05, .055, .055, .9];

// Dark glass in an arched opening, behind a steel frame: a bar where the arch springs and two uprights near the sides.
function light(f, h) {
  const a = h.u, b = h.u + h.w, s = h.v + h.h - h.arch, w = -.42; f.rect('pane', a - .05, h.v, b + .05, h.v + h.h, w, PANE);
  for (const [x, y, e, t] of [[a, h.v, a + .07, s], [b - .07, h.v, b, s], [a, h.v, b, h.v + .09], [a, s - .05, b, s + .05], [a + .2, h.v, a + .26, s], [b - .26, h.v, b - .2, s]]) f.box('metal', x, y, w, e, t, w + .09, STEEL);
}
// Moulded stone frame round an arched opening
function frame(K, f, h, d = .22, out = .14) {
  const s = h.v + h.h - h.arch, c = K.c; for (const x of [h.u - d, h.u + h.w]) f.box('trim', x, h.v, 0, x + d, s, out, c); arc(K, f, h.u + h.w / 2, s, h.w / 2 + d * .3, out * .5, .09); arc(K, f, h.u + h.w / 2, s, h.w / 2 + d * .85, out * .6, .07);
}
// Upright iron bars over dark glass
function bars(f, h, n) { f.rect('pane', h.u - .05, h.v, h.u + h.w + .05, h.v + h.h, -.45, PANE); for (let i = 0; i < n; i++) { const x = h.u + h.w * (i + .5) / n; f.box('iron', x - .014, h.v, -.2, x + .014, h.v + h.h, -.17, IRON, 'btd'); } f.box('iron', h.u, h.v + h.h - (h.arch || .5), -.21, h.u + h.w, h.v + h.h - (h.arch || .5) + .05, -.16, IRON); }
function medallion(K, f, u, v, r) { // round frame with a monogram, ribbons and a garland
  const N = 20; for (const [q, k] of [[r, .1], [r * .74, .05]]) for (let i = 0; i < N; i++) { const p = j => [u + Math.cos(j / N * 2 * Math.PI) * q, v + Math.sin(j / N * 2 * Math.PI) * q * 1.08, .08]; K.rod(f, p(i), p(i + 1), k, 'carved', 5); }
  K.ball(f, u, v, .02, r * .5, 10, 1.15); for (const s of [-1, 1]) { K.volute(f, u + s * r * 1.05, v + r * .5, 0, r * .3, s, .14); K.volute(f, u + s * r * .95, v - r * 1.1, 0, r * .32, -s, .14); K.rod(f, [u + s * r * 1.35, v - r * .5, .05], [u + s * r * .35, v - r * 1.45, .08], .08, 'carved', 5); } for (let i = -2; i <= 2; i++) K.ball(f, u + i * r * .2, v - r * (1.6 - Math.abs(i) * .1), .05, r * .15, 6);
}
function urn(K, f, u, v, w, h = 2.4) { const c = K.c; f.box('trim', u - .42, v, w - .42, u + .42, v + h * .34, w + .42, c, ''); f.box('trim', u - .5, v + h * .34, w - .5, u + .5, v + h * .4, w + .5, c, ''); f.lathe('carved', [[.2, 0], [.1, .12], [.14, .2], [.36, .5], [.4, .68], [.3, .74], [.34, .82], [.16, .98], [.12, 1.1], [0, 1.25]].map(([r, y]) => [r, y * h * .48]), u, v + h * .4, w, K.fine ? 14 : 7, c); }
function obelisk(K, f, u, v, w, h = 3.2) { const B = f.B, c = K.c, r = .27; f.box('trim', u - .36, v, w - .36, u + .36, v + .7, w + .36, c, ''); const P = [[-r, r], [r, r], [r, -r], [-r, -r]]; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], m = [(a[0] + b[0]) / 2 / r, (a[1] + b[1]) / 2 / r]; B.poly('trim', [f.p(u + a[0], v + .7, w + a[1]), f.p(u + b[0], v + .7, w + b[1]), f.p(u, v + h, w)], [[0, 0], [2 * r, 0], [r, h]], c, f.t.map((x, k) => x * m[0] + f.n[k] * m[1])); } }

// g: frame with its origin at the middle of the wall, k: half its length
export function northFront(B, K, g, k, R) {
  const c = K.c, sides = [-1, 1], H = (u, v, w, h, arch = 0) => ({ u: u - w / 2, v, w, h, arch }), E = scale(CORNICE, .8);
  const doors = sides.map(s => H(s * DOOR, .05, 2.45, 6.15, 1.22)), mid = sides.map(s => H(s * DOOR, 9.7, 1.4, 3, .7));
  wall(g, 'fine', -4.3, 4.3, -2, MID, doors, c, { depth: .7 }); wall(g, 'fine', -4.3, 4.3, MID, TOP, mid, c, { depth: .5 });
  // Doors: dark green leaves, a lintel with a mixtilinear rise, and an iron fan under the arch
  doors.forEach((h, i) => {
    const m = h.u + h.w / 2, s = h.v + h.h - h.arch; g.rect('pane', h.u - .1, h.v, h.u + h.w + .1, h.v + h.h, -.68, [.25, .28, .3, .3]); g.box('trim', h.u, 4, -.62, h.u + h.w, 4.55, -.05, c, ''); g.box('trim', h.u - .1, 4.5, -.1, h.u + h.w + .1, 4.68, .2, c, '');
    for (const e of [0, 1]) { const x = h.u + e * h.w / 2; g.box('paint', x + .01, .05, -.5, x + h.w / 2 - .01, 4, -.42, GREEN); for (let r = 0; r < 4; r++) g.box('paint', x + .16, .25 + r * .94, -.42, x + h.w / 2 - .16, 1.02 + r * .94, -.37, GREEN); }
    K.ball(g, m, 4.72, -.3, .34, 12, 1.1); for (const e of [-1, 1]) K.volute(g, m + e * .62, 4.6, -.4, .2, e, .2); for (const q of [.55, .85, 1.12]) for (let j = 0; j < 12; j++) { const p = n => [m - Math.cos(Math.PI * n / 12) * q, s + .05 + Math.sin(Math.PI * n / 12) * q, -.45]; K.rod(g, p(j), p(j + 1), .022, 'iron', 4, IRON); } for (let j = 1; j < 12; j++) { const a = Math.PI * j / 12; K.rod(g, [m + Math.cos(a) * .55, s + .05 + Math.sin(a) * .55, -.45], [m + Math.cos(a) * 1.15, s + .05 + Math.sin(a) * 1.15, -.45], .018, 'iron', 4, IRON); }
    frame(K, g, h, .26, .2); for (const e of [-1, 1]) { const x = m + e * 1.72; g.box('trim', x - .14, .05, 0, x + .14, 6.1, .12, c); g.box('trim', x - .2, 4.5, 0, x + .2, 4.72, .26, c); K.volute(g, x, 5.9, 0, .2, e, .2); }
    K.relief(g, m - .95, 6.5, m + .95, 8.5, .06, 50 + i); medallion(K, g, m, 7.6, .48);
  });
  mid.forEach(h => { const m = h.u + h.w / 2; light(g, h); frame(K, g, h, .2, .12); g.box('trim', h.u - .3, h.v - .18, 0, h.u + h.w + .3, h.v, .22, c); medallion(K, g, m, 14.1, .62); for (const e of [-1, 1]) g.box('trim', m + e * 1.15 - .06, 9.6, 0, m + e * 1.15 + .06, 15.5, .07, c); });
  // Faith between the two windows
  g.box('trim', -.62, MID, 0, .62, 10.75, .75, c); g.box('trim', -.74, 10.75, 0, .74, 10.98, .9, c); K.statue(g, 0, 10.98, .48, 2.35); K.rod(g, [.42, 11.4, .55], [.5, 13.5, .5], .05, 'carved', 6); K.rod(g, [.2, 13.05, .5], [.78, 13.1, .5], .045, 'carved', 6); for (const [u, v] of [[-.4, 11.5], [.4, 11.6], [-.3, 12.6]]) K.ball(g, u, v, .25, .22, 7, 1.3);
  K.pilaster(g, 0, .05, 8.6, 0, .36, .34); for (const s of sides) for (const [a, b] of [[.05, 8.6], [9.6, 15.7]]) K.pilaster(g, s * 4.02, a, b, 0, .22, .3);

  // Outer bays, standing forward
  for (const s of sides) {
    const f = g.shift(0, 0, OUT), a = Math.min(s * 4.3, s * k), b = Math.max(s * 4.3, s * k), m = s * SIDE, low = H(m, 3.45, 1.42, 2.4, .6), hole = H(m, .95, .8, .78), up = H(m, 9.75, 1.55, 3.3, .77);
    wall(f, 'fine', a, b, -2, 2.6, [hole], c, { depth: .6 }); wall(f, 'fine', a, b, 2.6, MID, [low], c, { depth: .6 }); wall(f, 'fine', a, b, MID, TOP, [up], c, { depth: .5 });
    g.box('fine', s < 0 ? s * k : s * k - .02, -2, -1.5, s < 0 ? s * k + .02 : s * k, TOP, OUT, c, ''); const x = s * 4.3; g.box('fine', x - .01, -2, 0, x + .01, TOP, OUT, c, '');
    f.rect('pane', hole.u - .05, hole.v, hole.u + hole.w + .05, hole.v + hole.h, -.5, PANE); for (const [x0, y0, x1, y1] of [[hole.u - .16, .79, hole.u, 1.89], [hole.u + hole.w, .79, hole.u + hole.w + .16, 1.89], [hole.u - .26, 1.73, hole.u + hole.w + .26, 1.9], [hole.u - .16, .79, hole.u + hole.w + .16, .95]]) f.box('trim', x0, y0, 0, x1, y1, .1, c); K.relief(f, m - .36, 1.95, m + .36, 2.7, .03, 70);
    bars(f, low, 9); frame(K, f, low, .24, .14); f.box('trim', low.u - .42, low.v - .2, 0, low.u + low.w + .42, low.v, .26, c); for (const e of [-1, 1]) { f.box('trim', m + e * 1.2 - .1, 3.25, 0, m + e * 1.2 + .1, 6.3, .09, c); } f.box('trim', m - 1.3, 6.1, 0, m + 1.3, 6.3, .16, c); f.mould('trim', scale(CORNICE, .5), m - 1.3, m + 1.3, 6.3, c); K.relief(f, m - 1.15, 6.75, m + 1.15, 7.5, .05, 71); K.relief(f, m - 1.2, 7.6, m + 1.2, 8.55, .05, 72);
    light(f, up); frame(K, f, up, .24, .16); f.box('trim', up.u - .34, up.v - .2, 0, up.u + up.w + .34, up.v, .26, c); for (const e of [-1, 1]) { f.box('trim', m + e * 1.25 - .1, 9.75, 0, m + e * 1.25 + .1, 13.5, .12, c); K.volute(f, m + e * 1.3, 13.1, 0, .24, e, .22); }
    { const N = 12, p = (i, q) => { const t = i / N * 2 - 1; return [m + t * 1.65, 13.55 + q + .62 * Math.cos(t * Math.PI / 2), .24]; }; for (let i = 0; i < N; i++) { K.rod(f, p(i, 0), p(i + 1, 0), .13, 'trim', 6); K.rod(f, p(i, .2), p(i + 1, .2), .08, 'trim', 6); } f.box('trim', m - 1.6, 13.42, 0, m + 1.6, 13.6, .22, c); } K.relief(f, m - .6, 14.5, m + .6, 15.5, .05, 73);
    // Panel with a garland between the corner pilaster and the outer column
    for (const [v0, v1] of [[1.9, 8], [11.2, 15]]) { const q = s * 10.45; for (const e of [-.38, .38]) f.box('trim', q + e - .05, v0, 0, q + e + .05, v1, .07, c); for (const v of [v0, v1]) f.box('trim', q - .43, v - .05, 0, q + .43, v + .05, .07, c); if (v0 < 5) for (let i = 0; i < 9; i++) K.ball(f, q + (i % 2 ? .07 : -.07), v1 - .7 - i * .36, .02, .17 - Math.abs(i - 3) * .012, 6, 1.2); }
    for (const [v0, v1] of [[.05, 8.6], [9.6, 15.7]]) K.pilaster(f, s * (k - .42), v0, v1, 0, .36, .26);
    for (const u of COL) { f.box('trim', s * u - .68, -2, 0, s * u + .68, 1.25, 1.2, c); f.box('trim', s * u - .76, 1.25, 0, s * u + .76, 1.42, 1.28, c); K.column(f, s * u, 1.42, 8.6, .6, .43, { fluted: false }); f.box('trim', s * u - .62, MID, 0, s * u + .62, 10.85, 1.1, c); f.box('trim', s * u - .7, 10.85, 0, s * u + .7, 11.02, 1.18, c); K.column(f, s * u, 11.02, 15.7, .56, .38, { fluted: false }); for (const [v0, v1] of [[1.42, 8.6], [11.02, 15.7]]) K.pilaster(f, s * u, v0, v1, 0, .46, .1); }
    // Entablatures of the outer bays, breaking forward over each column
    for (const [v, q, h] of [[8.6, .7, .4], [15.7, .95, .55]]) { f.box('trim', a, v, 0, b, v + h, .22, c); f.mould('trim', scale(CORNICE, q), a, b, v + h, c, true, .22); for (const u of COL) { const A = s * u - .66, Z = s * u + .66; f.box('trim', A, v, 0, Z, v + h, 1.16, c, ''); K.ring(f, A, Z, 1.16, v + h, scale(CORNICE, q), .22); } }
    // Pediment between the columns, blocks and urns over them, obelisks at both ends, arms and banners in the middle
    f.box('fine', a, TOP - .1, -1, b, TOP + .75, .15, c, ''); pediment(B, f, m, 1.75, 16.45, 1.35, .5, c); K.relief(f, m - .8, 16.5, m + .8, 17.3, .5, 74); f.mould('trim', scale(CORNICE, .4), a, b, TOP + .7, c, true, .15);
    for (const u of COL) { f.box('trim', s * u - .6, TOP - .1, -.4, s * u + .6, TOP + .8, .95, c, ''); urn(K, f, s * u, TOP + .8, .35); } obelisk(K, f, s * (k - .5), TOP + .75, -.4); obelisk(K, f, s * 4.1, TOP + .75, -.4, 3.5);
    { const v = TOP + .8, w = 0; K.ball(f, m, v + .75, w, .55, 12, 1.25); K.relief(f, m - .7, v + .1, m + .7, v + 1.5, w + .2, 75); for (const [q, t] of [[.35, 2.3], [.75, 1.9], [1.1, 1.35]]) for (const e of [-1, 1]) { K.rod(f, [m + e * .1, v + .3, w], [m + e * q, v + t, w - .1], .08, 'carved', 6); K.ball(f, m + e * q, v + t, w - .1, .17, 7, 1.3); } K.ball(f, m, v + 1.95, w, .24, 8, 1.3); f.box('carved', m - .8, v - .05, -.4, m + .8, v + .2, .4, c, ''); }
  }
  for (const [v, q, h] of [[8.6, .7, .4], [15.7, .95, .55]]) { g.box('trim', -4.3, v, 0, 4.3, v + h, .3, c); g.mould('trim', scale(CORNICE, q), -4.3, 4.3, v + h, c, true, .3); }
  { g.box('trim', -.5, 8.6, 0, .5, 9, .5, c); K.ring(g, -.5, .5, .5, 9, scale(CORNICE, .7), .3); }

  // Gabled top: paired strips, sunk panels, the arms in the middle, a cornice that rises in a curve, concave shoulders
  const W = 3.6, S = 21.2, rise = x => 21.3 + 1.55 * Math.pow(Math.cos(Math.max(-1, Math.min(1, x / W)) * Math.PI / 2), .8), N = K.fine ? 20 : 8;
  g.box('fine', -W, TOP - .2, -1, W, S, .1, c, ''); for (let i = 0; i < N; i++) { const a = -W + 2 * W * i / N, b = a + 2 * W / N; B.poly('fine', [g.p(a, S - .05, .1), g.p(b, S - .05, .1), g.p(b, rise(b), .1), g.p(a, rise(a), .1)], [[a, 0], [b, 0], [b, 2], [a, 2]], c, g.n); B.poly('fine', [g.p(b, S - .05, -1), g.p(a, S - .05, -1), g.p(a, rise(a), -1), g.p(b, rise(b), -1)], [[b, 0], [a, 0], [a, 2], [b, 2]], c, g.n.map(v => -v)); B.quad('trim', g.p(a, rise(a), .1), g.p(b, rise(b), .1), g.p(b, rise(b), -1), g.p(a, rise(a), -1), 0, 0, .5, 1.1, c); for (const [q, r, w] of [[0, .17, .22], [-.24, .11, .16]]) K.rod(g, [a, rise(a) + q, w], [b, rise(b) + q, w], r, 'trim', 7); }
  for (const s of sides) { for (const u of [3.25, 1.2]) { g.box('trim', s * u - .28, 17, .1, s * u + .28, 17.9, .42, c); K.pilaster(g, s * u, 17.9, 21, .1, .22, .22); } const m = s * 2.22; for (const e of [-.55, .55]) g.box('trim', m + e - .05, 18.1, .1, m + e + .05, 20.6, .18, c); for (const v of [18.1, 20.6]) g.box('trim', m - .6, v - .05, .1, m + .6, v + .05, .18, c); K.sweep(g, s * 4.75, 17.5, s * W, 20.9, -.5, .55); g.box('trim', s * W - .35, S, -.5, s * W + .35, S + .55, .35, c, ''); urn(K, g, s * W, S + .55, -.05, 2); urn(K, g, s * 1.65, rise(1.65), -.2, 1.5); }
  K.relief(g, -.8, 18.2, .8, 20.4, .12, 76); g.box('trim', -3.6, 20.95, .1, 3.6, 21.15, .3, c); K.relief(g, -.75, 20.9, .75, 22.5, .25, 77); K.ball(g, 0, 21.8, .2, .42, 12, 1.25);
  g.box('trim', -.5, 22.6, -.7, .5, 23.3, .3, c, ''); K.statue(g, 0, 23.3, -.2, 1.95, { hat: 1 }); K.rod(g, [-.42, 23.3, -.1], [-.42, 25.5, -.1], .035, 'carved', 5); for (const s of sides) { g.box('trim', s * .85 - .3, 22.5, -.5, s * .85 + .3, 22.9, .2, c, ''); K.statue(g, s * .85, 22.85, -.15, 1.05); }
}
