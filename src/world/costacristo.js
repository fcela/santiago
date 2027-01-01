// Costa do Cristo: the lane that drops from Praza do Obradoiro to Rúa das Carretas between two high walls, with the level terraces above it: the square to the south, edged by a stone bench
// whose back carries urns on pedestals, and the strip before the Hostal dos Reis Católicos to the north, edged by stone posts and chains. Levels and walls from walks of January 2017 and
// October 2026 on Mapillary; lines from the map and the national aerial photograph. The height model has a point every 5 m and misses the lane, hence the profile below.
// Estimated: the levels of the lane to about 40 cm, and the exact places of the urns west of the second.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { lantern } from './palaces.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, IRON = lin('#1b1d1c'), DARK = lin('#8b8474', .8), GREEN = lin('#2b4a3b'), line = (p, x) => { for (let i = 1; i < p.length; i++) if (x >= p[i][0]) return p[i][1] + (p[i - 1][1] - p[i][1]) * (Math.min(x, p[i - 1][0]) - p[i][0]) / (p[i - 1][0] - p[i][0]); return p.at(-1)[1]; }, ease = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// South wall from its east end to the corner and back to the Pazo de Raxoi; north wall likewise
const S = [[-21.4, -29.9], [-64.3, -24.8], [-62.3, -16.4]], N = [[-22.3, -36.7], [-69.7, -31.8], [-72.7, -39]], at = ([a, b], k) => t => a[k] + (b[k] - a[k]) * t, zS = x => at(S, 1)((x - S[0][0]) / (S[1][0] - S[0][0])), zN = x => at(N, 1)((x - N[0][0]) / (N[1][0] - N[0][0]));
// Lane, above the door level of the cathedral square, by x
const LANE = [[-21, -.35], [-27, -2], [-37, -4.3], [-43, -5.2], [-49, -5.7], [-62, -5.9], [-90, -6]], NORTH = [...N, [-70, -40.2], [-61.7, -42.7], [-56, -44], [-22, -47]];
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const square = (x, z) => -.6 - .2 * ease(-x, 34, 48) - .6 * ease(z, -26, -15) * ease(-x, 34, 48), STRIP = -.35;
// Posts on the edge before the Hostal [x, tall]
export const POSTS = [13.7, 11.4, 8.3, 5.2, 2.1, -1.2, -4.5, -7.7, -10.8, -14.1, -17.2, -22.4, -25.5, -28.6, -31.7, -34.8, -37.9, -41, -44.1, -47.2, -50.3, -53.5].map((x, i) => [x, i === 0 || (i < 11 ? i % 2 === 0 : i % 2 === 1)]);
export function planCostaCristo(W) {
  const y = W.ground(20, 6); W.barriers = W.barriers.filter(b => ![[-21.4, -29.9], [-22.3, -36.7]].some(p => Math.hypot(b.p[0] - p[0], b.p[1] - p[1]) < .4));
  const near = p => p[0] > -73 && p[0] < -21 && p[1] > -37.5 && p[1] < -23.5; W.city.bollard = W.city.bollard.filter(p => !near(p)); W.city.bench = W.city.bench.filter(p => !near(p)); W.city.wall = W.city.wall.filter(p => !near(p));
  W.cuts.push({ fine: 10, b: [-76, -47, -21, -14], f(x, z, h) {
    const s = zS(x), n = zN(x); if (x < -69.7 ? inside(NORTH, x + .4, z) : z < n - .56 && inside(NORTH, x, z)) return y + STRIP + (h - y - STRIP) * ease(x, -30, -22);
    if (x > -64.3 + (z + 24.8) * .238 + .4 && z > s + .5) return y + square(x, z) + (h - y - square(x, z)) * ease(x, -32, -23);
    if (z > s && x > -64.3 && z > s + .55) return h; const w = ease(x, -72, -63) * (1 - ease(z, s + 1, s + 7)); return h + (y + line(LANE, x) - h) * w * ease(-x, 21, 21.6);
  } });
  const wall = p => { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .2); for (let k = 0; k <= n; k++) W.solid[W.cell(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)] = 1; } }; wall(S); wall(N); wall(S.map(([x, z], i) => [x + (i ? .4 : 0), z + (i < 2 ? .45 : 0)]));
}
// Stone post on a block: tall ones are turned and banded, short ones taper to a dome
export function post(f, u, v, w, tall, c) { const h = tall ? 2.35 : 1.2; f.box('trim', u - .28, v - .3, w - .28, u + .28, v + .2, w + .28, c, ''); f.lathe('trim', tall ? [[.25, .2], [.25, .34], [.19, .42], [.24, .55], [.19, .68], [.17, 1.3], [.2, 1.36], [.17, 1.42], [.15, h - .45], [.2, h - .38], [.15, h - .3], [.23, h - .14], [.23, h - .05], [.12, h], [0, h]] : [[.24, .2], [.22, .32], [.18, h - .3], [.21, h - .24], [.2, h - .12], [.1, h], [0, h + .01]], u, v, w, 12, c); return v + (tall ? 1.05 : h - .2); }
// Iron chain of links hanging between two points of a frame
export function chain(K, f, a, b, sag = .42) { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.round(L / .11), P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; for (let i = 0; i < n; i++) { const p = P(i / n), q = P((i + 1.25) / n); if (i % 2) for (const s of [-.028, .028]) K.rod(f, [p[0], p[1] + s, p[2]], [q[0], q[1] + s, q[2]], .013, 'iron', 4, IRON); else K.rod(f, p, q, .03, 'iron', 4, IRON); } }
export function costaCristo(B, K, W) {
  const y = W.ground(20, 6), c = K.c, BOT = -7.4;
  // ---- south wall: ashlar above, slate rubble with a door and a window below the corner
  { const f = Frame.wall(B, ...S[0], ...S[1], y), L = f.length, top = u => square(S[0][0] - u * .993, -27) + 1, E = 27.6, T = top(L), d = { u: 32, v: -5.85, w: 1.85, h: 3.55 }, w = { u: 32.1, v: -1.45, w: 1.5, h: 1.15 }; K.wall = f;
    for (let u = 0; u < E; u += 2.3) { const b = Math.min(E, u + 2.3); f.B.poly('ashlar', [f.p(u, BOT, 0), f.p(b, BOT, 0), f.p(b, top(b), 0), f.p(u, top(u), 0)], [[u, BOT], [b, BOT], [b, top(b)], [u, top(u)]], DARK, f.n); }
    const r = lin('#918d86', .5); for (const [a, b, lo, hi] of [[E, d.u, BOT, T], [d.u + d.w, L, BOT, T], [d.u, d.u + d.w, d.v + d.h, w.v], [d.u, w.u, w.v, w.v + w.h], [w.u + w.w, d.u + d.w, w.v, w.v + w.h], [d.u, d.u + d.w, w.v + w.h, T]]) f.rect('rubble', a, lo, b, hi, 0, r);
    for (const h of [d, w]) { for (const [a, b] of [[h.u - .32, h.u], [h.u + h.w, h.u + h.w + .32]]) f.box('trim', a, h.v, -.3, b, h.v + h.h, .07, c, ''); f.box('trim', h.u - .4, h.v + h.h, -.3, h.u + h.w + .4, h.v + h.h + .36, .08, c, ''); } f.box('paint', d.u, d.v - .4, -.06, d.u + d.w, d.v + d.h, -.01, GREEN, ''); for (let i = 1; i < 6; i++) f.box('paint', d.u + d.w * i / 6 - .012, d.v - .4, -.01, d.u + d.w * i / 6 + .012, d.v + d.h, -.002, lin('#1c3228'), ''); for (const q of [.32, .66]) f.box('paint', d.u, d.v + d.h * q, -.01, d.u + d.w, d.v + d.h * q + .07, 0, GREEN, ''); f.box('trim', w.u - .35, w.v - .2, -.3, w.u + w.w + .35, w.v, .1, c, ''); f.rect('pane', w.u, w.v, w.u + w.w, w.v + w.h, -.25, lin('#20262a')); for (let i = 1; i < 6; i++) f.box('iron', w.u + w.w * i / 6 - .012, w.v, -.1, w.u + w.w * i / 6 + .012, w.v + w.h, -.07, IRON, '');
    for (let v = BOT; v < T - .2; v += .42) for (const u of [E, L]) { const k = Math.round(v / .42) % 2 ? .42 : .7; f.box('ashlar', u === L ? L - k : E - .1, v, -.3, u === L ? L + .03 : E - .1 + k, Math.min(T, v + .41), .05, DARK, ''); }
    // Back of the bench with its coping, seat and pedestals
    const seat = lin('#8f8a7c', .6), at = u => top(u) - 1; for (let u = 0; u < L - .01; u += 2.15) { const b = Math.min(L, u + 2.15), m = (u + b) / 2, t = top(m), g = at(m); f.box('ashlar', u, g - .8, -.42, b, t, 0, seat, 'f'); f.box('trim', u + .01, t, -.47, b - .01, t + .13, .08, seat, ''); if (b < L - .6) { f.box('fine', u, g - .8, -.84, b, g + .36, -.42, seat, 'f'); f.box('trim', u + .01, g + .36, -.92, b - .01, g + .46, -.42, seat, ''); } }
    for (let u = .05; u < L; u += 5.13) urn(K, f, u + .28, at(u), -.3, seat); urn(K, f, L - .3, at(L), -.3, seat);
    // Glazed hand rail before the door
    for (let u = 29.4; u < 36; u += 1.6) { const p = f.p(u, 0, 1.5), v = W.ground(p[0], p[2]) - y; f.box('metal', u - .025, v, 1.48, u + .025, v + 1, 1.52, lin('#a8acad'), ''); } { const v = u => { const p = f.p(u, 0, 1.5); return W.ground(p[0], p[2]) - y; }; K.rod(f, [29.3, v(29.3) + 1, 1.5], [36, v(36) + 1, 1.5], .03, 'metal', 8, lin('#b4b8b9')); }
    lantern(f, K, 24.2, -2.4); }
  { const f = Frame.wall(B, ...S[1], ...S[2], y), L = f.length, r = lin('#918d86', .5), t = square(-63, -22) + 1; f.rect('rubble', 0, BOT, L, t, 0, r); f.box('ashlar', 0, t - 1.8, -.42, L, t, 0, DARK, 'f'); f.box('trim', 0, t, -.47, L, t + .13, .08, c, ''); }
  // ---- north wall, its garage door near the corner, and the coping that carries the posts
  for (const [i, j] of [[1, 0], [2, 1]]) {
    const f = Frame.wall(B, ...N[i], ...N[j], y), L = f.length, g = i === 1 ? { u: 4.9, v: -6.05, w: 4, h: 2.9 } : null, T = STRIP + .04; if (g) { f.rect('ashlar', 0, BOT, g.u, T, 0, DARK); f.rect('ashlar', g.u + g.w, BOT, L, T, 0, DARK); f.rect('ashlar', g.u, g.v + g.h, g.u + g.w, T, 0, DARK); f.box('trim', g.u - .2, g.v + g.h, -.3, g.u + g.w + .2, g.v + g.h + .45, .05, DARK, ''); f.box('paint', g.u, g.v - .3, -.06, g.u + g.w, g.v + g.h, -.01, GREEN, ''); for (let k = 1; k < 8; k++) f.box('paint', g.u + g.w * k / 8 - .02, g.v, -.01, g.u + g.w * k / 8 + .02, g.v + g.h, .01, lin('#203a2e'), ''); } else f.rect('ashlar', 0, BOT, L, T, 0, DARK);
    const low = i === 1 ? 14.5 : 0; f.box('trim', low, STRIP - .5, -1, L, T + .12, .1, c, ''); for (const [a, b] of i === 1 ? [[0, low]] : [[0, L]]) { f.box('ashlar', a, STRIP - .8, -.45, b, STRIP + 1, 0, DARK, ''); f.box('trim', a, STRIP + 1, -.52, b, STRIP + 1.14, .08, c, ''); } f.box('trim', 0, -3.3, 0, L, -3.16, .07, DARK, '');
    for (const u of i === 1 ? [.3, 5, 9.6, 14.2] : [.3, 4]) { f.box('trim', u - .3, STRIP + 1.1, -.5, u + .3, STRIP + 1.45, .06, c, ''); f.lathe('trim', [[.24, 0], [.26, .1], [.17, .2], [.2, .4], [.09, 1.5], [.14, 1.58], [0, 1.72]], u, STRIP + 1.45, -.22, 8, c); } if (i === 1) lantern(f, K, 15, -2.6);
  }
  // ---- posts and chains before the Hostal
  { const a = [POSTS[0][0], -40.25], b = [-53.5, -33.9], f = Frame.wall(B, ...[b, a].flat(), y), D = (a[0] - b[0]) / f.length; let last = null; for (const [x, tall] of POSTS) { const u = (x - b[0]) / D, p = f.p(u, 0, 0), v = x < -22 ? STRIP + .12 : W.ground(p[0], p[2]) - y, e = [u, post(f, u, v, 0, tall, lin('#9b9382', .5)), 0]; W.disc(p[0], p[2], .3); if (last && Math.abs(last[0] - u) < 4) chain(K, f, last, e); last = e; } }
  // Four flags on poles on the strip
  { const f = Frame.wall(B, -40, -36, -30, -37.1, y); [[1, [['#b3204c', 1]]], [2.3, [['#b3202a', .25], ['#e0b020', .5], ['#b3202a', .25]]], [3.6, [['#e8eaec', 1]]], [4.9, [['#1f4a8c', 1]]]].forEach(([u, bands], i) => { K.rod(f, [u, STRIP, 0], [u, 6.4, 0], .04, 'metal', 7, lin('#c9ccce')); K.ball(f, u, 6.45, 0, .07, 7, 1, lin('#c9ccce')); const P = (t, q) => f.p(u + .04 + t * .75 + q * t * .22, 6.25 - q * 1.15 - t * 1.05, Math.sin(t * 9 + q * 2 + i) * .13 * t + .02); for (let k = 0; k < 8; k++) { let q = 0; for (const [col, h] of bands) { for (const s of [1, -1]) { const o = [P(k / 8, q + h), P((k + 1) / 8, q + h), P((k + 1) / 8, q), P(k / 8, q)]; B.poly('plaster', s > 0 ? o : o.reverse(), [[0, 0], [1, 0], [1, 1], [0, 1]], lin(col), f.n.map(n => n * s)); } q += h; } } }); }
}
// Pedestal with a wide stone urn
function urn(K, f, u, v, w, c) { f.box('fine', u - .33, v - .5, w - .33, u + .33, v + 1.22, w + .36, c, ''); f.box('trim', u - .4, v + 1.22, w - .4, u + .4, v + 1.36, w + .43, c, ''); f.lathe('carved', [[.3, 0], [.3, .08], [.19, .16], [.2, .24], [.27, .34], [.31, .7], [.38, .84], [.42, .9], [.38, .98], [.25, 1.02], [.22, 1.1], [.1, 1.2], [0, 1.22]], u, v + 1.36, w, 14, c); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.rod(f, [u + Math.cos(a) * .26, v + 1.72, w + Math.sin(a) * .26], [u + Math.cos(a) * .32, v + 2.04, w + Math.sin(a) * .32], .035, 'carved', 5, c); } }
// Large slabs on Praza do Obradoiro, between fields of rough stones: one strip from the door of the Hostal to San Xerome, one from the gate of the cathedral stairs to the Pazo de Raxoi, and bands
// along the cathedral side and along the posts of the Hostal. Edges measured on panoramas of October 2026 that look down at the paving, and on the aerial photograph.
export function obradoiroSurface(fill) {
  for (const p of [[-23.3, -32, -19.2, -32, 0, 55.5, -4.1, 55.5], [13, 8.2, 13, 12.2, -40.5, 21.3, -41.5, 17.5], [8.5, -36, 10.5, -12, 12, 4, 13, 30, 13.7, 47.6, 15.5, 52, 20.5, 57.5, 34, 57, 31, 22, 30, 18, 18, 20.4, 15.6, -2.4, 27, -3, 24.6, -36], [-22.3, -37, 14, -40.8, 24.6, -40, 24.6, -35, 9, -35.5, -8.7, -32, -21.6, -30.2], [-70, -31.4, -22.3, -36.5, 14, -40.3, 14.4, -48.3, -56, -41, -72.4, -39]]) fill([p], 'slab');
}
