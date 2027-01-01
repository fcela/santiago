// West side of Praza da Inmaculada and the passage to the Obradoiro, from panoramas of October 2026 (Mapillary): the front of the Pazo Arcebispal with three arches and three pedimented windows,
// the pale wall along the north side of the passage with its granite pier and urn, the railings of the forecourt; and the old Instituto Padre Sarmiento in Rúa do Franco.
import * as THREE from 'three/webgpu';
import { evergreen } from './dressing.js';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { balcony, door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, A = [78.7, -34], Z = [73, -47.3], PALACE = [537852585, 794409643], CORNER = 539736790, SOUTH = [[61.8, -49.6], [70.8, -52.9]], EAST = [[70.8, -52.9], [69.5, -61.1]], PALE = lin('#cfccbd'), GREEN = lin('#24312c'), WHITE = lin('#e4e2dc'), DARK = lin('#1c1d1e');
const HOUSE = 543787951, FRONT = [[33.4, 100.8], [30.8, 88.7]], BLUE = lin('#e6e6e1'), LOW = [[78.73, -55.75], [72.97, -47.34]];
const add = (b, t) => { const s = b.skip; b.skip = (...a) => t(...a) || !!s?.(...a); };
export function planInmaculada(W) {
  for (const b of W.buildings) {
    if (b.id === PALACE[0]) { add(b, on([A, Z])); b.fit = b.done = 1; } if (b.id === PALACE[1]) { b.skip = () => true; b.h = -3; b.roof = null; b.done = 1; } // a second outline of the same wing
    if (b.id === CORNER) { b.h = -3; b.skip = () => true; b.roof = null; b.fit = b.done = 1; }
    if (b.id === HOUSE) { b.h = W.ground(35, 94) + 9.2 - b.y; add(b, on(FRONT)); b.fit = b.done = 1; }
  }
  // The mapped wall north of the passage is low and carries a railing as far as the pier, and is tall and plastered behind it
  const a = W.barriers.find(b => b.k === 'wall' && Math.hypot(b.p[0] - LOW[0][0], b.p[1] - LOW[0][1]) < .2), b = W.barriers.find(b => b.k === 'wall' && Math.hypot(b.p[0] - LOW[1][0], b.p[1] - LOW[1][1]) < .2);
  if (b) b.h = .75; if (a) { a.h = .75; a.p = a.p.slice(0, 4); }
}
const ring = (f, m, s, r, k, w, c, N = 12) => { for (let i = 0; i < N; i++) { const q = (j, d) => [m - Math.cos(Math.PI * j / N) * d, s + Math.sin(Math.PI * j / N) * d], P = [q(i + 1, r), q(i, r), q(i, r + k), q(i + 1, r + k)].reverse(), n = P.reduce((t, p, j) => { const o = P[(j + 1) % 4]; return t + p[0] * o[1] - o[0] * p[1]; }, 0) > 0 ? P : P.reverse(); f.B.poly('trim', n.map(p => f.p(...p, w)), n, c, f.n); f.B.poly('trim', [q(i, r + k), q(i + 1, r + k)].flatMap((p, j) => j ? [f.p(...p, 0), f.p(...p, w)] : [f.p(...p, w), f.p(...p, 0)]).reverse(), [[0, 0], [.1, 0], [.1, .2], [0, .2]], c, [0, 1, 0]); } };
export function inmaculada(B, K, W, c) { K.c = c; palace(B, K, W, c); corner(B, K, W, c); rails(B, K, W, c); }
function palace(B, K, W, c) {
  const b = W.buildings.find(b => b.id === PALACE[0]), y = Math.min(W.ground(79.8, -34.4), W.ground(74, -47.8)), f = Frame.wall(B, ...A, ...Z, y), L = f.length, T = b.y + b.h - y, M = 5.25, R = random(537), at = [L / 2 - 4.25, L / 2, L / 2 + 4.25];
  const low = [{ ...H(at[0], 1.45, 1.5, 3), arch: .75 }, { ...H(at[1], .3, 1.75, 4.2), arch: .87 }, { ...H(at[2], 1.45, 1.5, 3), arch: .75 }], up = at.map(u => H(u, M + .35, 1.25, 3.05));
  wall(f, 'ashlar', 0, L, -1.2, M, low, c, { depth: .4 }); wall(f, 'ashlar', 0, L, M, T, up, c, { depth: .3 });
  // Channelled joints of the ground floor
  for (let v = .95; v < M - .3; v += .46) { let u = 0; for (const h of [...low.map(h => { const s = h.v + h.h - h.arch, d = v > s ? Math.sqrt(Math.max(0, (h.arch + .42) ** 2 - (v - s) ** 2)) : v > h.v - .2 ? h.w / 2 + .2 : 0, m = h.u + h.w / 2; return [m - d, m + d]; }), [L, L]]) { if (h[0] > u) f.box('trim', u, v, 0, h[0], v + .035, .006, [.16, .15, .13, 0], ''); u = Math.max(u, h[1]); } }
  f.box('trim', 0, -1.2, 0, L, .85, .1, c, 'b'); for (const u of [0, L - .75]) f.box('ashlar', u, M, 0, u + .75, T - .45, .07, c, '');
  low.forEach((h, i) => {
    const m = h.u + h.w / 2, r = h.w / 2, s = h.v + h.h - h.arch; ring(f, m, s, r, .2, .07, c); ring(f, m, s, r + .24, .14, .14, c); for (const k of [-1, 1]) f.box('trim', m + k * (r + .1) - .1, h.v - (i === 1 ? .1 : 0), 0, m + k * (r + .1) + .1, s, .07, c, ''); f.box('trim', m - r - .42, s - .1, 0, m - r, s + .06, .12, c, ''); f.box('trim', m + r, s - .1, 0, m + r + .42, s + .06, .12, c, ''); f.box('trim', h.u, s - .08, -.3, h.u + h.w, s + .1, -.02, c, '');
    f.rect('glass', h.u, s, h.u + h.w, h.v + h.h, -.28, [1, 1, 1, R()]); for (let k = 1; k < 8; k++) { const t = Math.PI * k / 8; K.rod(f, [m, s + .1, -.12], [m - Math.cos(t) * r, s + Math.sin(t) * r, -.12], .014, 'iron', 4); }
    if (i === 1) { door(f, { ...h, h: s - .08 - h.v, arch: 0 }, GREEN, R); f.box('trim', m - 1.5, -.5, 0, m + 1.5, .15, .75, c, ''); f.box('trim', m - 1.2, -.5, 0, m + 1.2, .3, .38, c, ''); }
    else { sash(f, { ...h, h: s - .08 - h.v }, GREEN, R, { rows: 3, back: .25 }); railing(f, h.u + .02, h.u + h.w - .02, h.v + .02, -.1, -.05, s - h.v - .12, [.12, .13, .13, 0], .12); f.box('trim', h.u - .2, h.v - .16, 0, h.u + h.w + .2, h.v, .12, c, ''); }
  });
  f.mould('trim', [[.06, -.3], [.12, -.2], [.26, -.08], [.26, 0], [0, 0]], 0, L, M, c, true, 0);
  up.forEach((h, i) => {
    sash(f, h, GREEN, R, { rows: 4, back: .2 }); surround(f, h, c, .2, .06, false); const v = h.v + h.h + .26, a = h.u - .5, e = h.u + h.w + .5, m = (a + e) / 2; f.box('trim', a, v, 0, e, v + .12, .26, c, ''); B.poly('trim', [f.p(a, v + .12, .1), f.p(e, v + .12, .1), f.p(m, v + .7, .1)], [[a, 0], [e, 0], [m, .6]], c, f.n);
    for (const s of [-1, 1]) { K.rod(f, [m + s * (e - a) / 2, v + .14, .16], [m, v + .74, .16], .075, 'trim', 4); K.volute(f, m + s * (h.w / 2 + .33), v - .17, .02, .15, s, .2); }
    if (i !== 1) { f.box('trim', h.u - .35, M + .1, 0, h.u + h.w + .35, h.v, .32, c, ''); railing(f, h.u - .25, h.u + h.w + .25, h.v, .02, .26, 1, undefined, .11); }
  });
  balcony(f, at[1] - 2.1, at[1] + 2.1, up[1].v, c, 1); for (const s of [-1.5, -.5, .5, 1.5]) f.box('trim', at[1] + s - .14, up[1].v - .55, 0, at[1] + s + .14, up[1].v - .18, .6, c, '');
  f.box('trim', 0, T - .95, 0, L, T - .85, .1, c, ''); f.mould('trim', [[.05, -.42], [.14, -.3], [.34, -.12], [.4, 0], [0, 0]], 0, L, T, c, true, 0);
}
function corner(B, K, W, c) {
  for (const [a, b, h] of [[...SOUTH, 5.35], [[47.89, -44.53], SOUTH[0], 6.6]]) {
    const y = Math.min(W.ground(a[0] + .4, a[1] + 1), W.ground(b[0] + .4, b[1] + 1)), f = Frame.wall(B, ...a, ...b, y), L = f.length; f.box('plaster', 0, -1, -.4, L, h, 0, PALE, ''); f.box('trim', 0, h, -.5, L, h + .1, .1, c, ''); f.box('plaster', L * .3, -.5, 0, L, 1.6, .03, PALE, '');
    for (let u = 0; u <= L; u += .4) W.disc(a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L, .3);
  }
  const y = Math.min(W.ground(72, -53.4), W.ground(71, -61)), f = Frame.wall(B, ...EAST[0], ...EAST[1], y), L = f.length, T = 5.3; K.c = c;
  f.box('ashlar', 0, -1, -.6, L, T, 0, c, 'b'); f.box('ashlar', -.12, -1, -.8, .95, T + .1, .14, c, 'b'); f.box('trim', 0, -1, 0, L, .75, .08, c, ''); f.mould('trim', [[.04, -.3], [.12, -.2], [.26, -.06], [.26, 0], [0, 0]], -.12, L, T, c, true, .02); f.box('trim', -.35, T + .1, -1, 1.2, T + .24, .38, c, ''); f.box('trim', 1, T, -.65, L, T + .1, .28, c, '');
  f.lathe('trim', [[.2, T + .24], [.2, T + .42], [.1, T + .5], [.2, T + .62], [.36, T + .9], [.34, T + 1.1], [.2, T + 1.25], [.22, T + 1.3], [.08, T + 1.42], [0, T + 1.48]], .42, -.3, 0, 14, c);
  f.box('plaster', 1.35, 2.15, 0, L - .3, 4.35, .05, WHITE, ''); f.box('fine', 2, 2.75, .05, 2.75, 3.2, .08, lin('#a08d78'), ''); f.box('paint', .25, 2.2, .14, .8, 2.6, .16, lin('#6f8f80'), '');
}
function rails(B, K, W, c) { // lattice railings between round-topped granite posts on the low walls
  for (const [p, q] of [[[78.73, -55.75], [70.78, -52.85]], [[72.97, -47.34], [80.59, -50.16]]]) {
    const n = 3, at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n];
    for (let i = 0; i < n + (q[0] > 75 ? 1 : 0); i++) { const o = at(i), f = Frame.wall(B, ...o, ...at(i + (i === n ? -1 : 1)), W.ground(...o)); f.lathe('trim', [[.24, 0], [.24, .12], [.2, .2], [.2, 1.25], [.26, 1.3], [.26, 1.42]], 0, 0, 0, 12, c); K.c = c; K.ball(f, 0, 1.45, 0, .23); }
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), y0 = W.ground(...a) + .82, y1 = W.ground(...b) + .82, f = Frame.wall(B, ...a, ...b, y0), l = f.length, m = Math.round(l / .24), v = u => (y1 - y0) * u / l; for (const h of [.02, .56]) K.rod(f, [.2, h + v(.2), 0], [l - .2, h + v(l - .2), 0], .018, 'iron', 4); for (let k = 1; k < m - 1; k++) { const u = k * l / m, e = (k + 1) * l / m; K.rod(f, [u, .02 + v(u), 0], [e, .56 + v(e), 0], .009, 'iron', 4); K.rod(f, [u, .56 + v(u), 0], [e, .02 + v(e), 0], .009, 'iron', 4); } }
  }
}
// Three bays between pilasters: windows of two sashes over barred openings, a balcony over the carved plaque in the middle
export function sarmiento(B, K, W, c) {
  const b = W.buildings.find(b => b.id === HOUSE), y = Math.min(W.ground(34.6, 100.6), W.ground(32, 88.4)), f = Frame.wall(B, ...FRONT[0], ...FRONT[1], y), L = f.length, T = b.y + b.h - y, R = random(HOUSE), g = [L * .17, L * .5, L * .83], low = [H(g[0], .12, 1.65, 2.55), H(g[2], .12, 1.65, 2.55)], win = [H(g[0], 5.15, 1, 2.55), H(g[2], 5.15, 1, 2.55)], mid = H(g[1], 5.05, 1, 2.5); K.c = c;
  wall(f, 'ashlar', 0, L, -1, 4.2, low, c, { depth: .45 }); wall(f, 'ashlar', 0, L, 4.2, T, [...win, mid], c, { depth: .25 });
  for (const h of low) { surround(f, h, c, .22, .05, false); f.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.4, DARK); railing(f, h.u + .02, h.u + h.w - .02, h.v, -.14, -.09, h.h - .04, [.12, .13, .13, 0], .13); }
  for (const h of win) for (const v of [5.15, 6.5]) sash(f, { ...h, v, h: 1.2 }, BLUE, R, { rows: 3 }); for (const u of [g[0], g[2]]) { f.box('trim', u - .75, 6.35, -.24, u + .75, 6.5, .2, c, ''); f.box('trim', u - .72, 5.0, 0, u + .72, 5.15, .1, c, ''); for (const s of [-1, 1]) f.box('trim', u + s * .61 - .11, 5.15, 0, u + s * .61 + .11, 7.8, .05, c, ''); f.box('trim', u - .72, 7.7, 0, u + .72, 7.9, .05, c, ''); }
  sash(f, mid, BLUE, R, { rows: 4 }); surround(f, mid, c, .18, .06, false); K.relief(f, mid.u + .05, 7.75, mid.u + mid.w - .05, 8.35, .06, 7); balcony(f, g[1] - 1.55, g[1] + 1.55, 5.05, c, .9); for (const s of [-1.1, 0, 1.1]) f.box('trim', g[1] + s - .16, 4.45, 0, g[1] + s + .16, 4.87, .6, c, '');
  // Cable along the front, white electricity box, and the climbing plant at the end by the porch
  { let a = [0, 3.35, .2]; for (let i = 1; i <= 12; i++) { const b = [L * i / 12, 3.4 + i * .035 + (i % 2) * .04, .2]; K.rod(f, a, b, .018, 'iron', 4, lin('#1d1f20')); a = b; } f.box('paint', L - 1.25, 3.25, .1, L - .85, 3.95, .3, lin('#d9d8d2'), ''); for (let i = 0; i < 16; i++) { const u = L - .08 - R() * .22, v = i < 11 ? 3.2 + i * .17 : 1.8 + (i - 11) * .16; evergreen(B, ...f.p(u, v, .2), .1 + R() * .09, .2, lin(i % 5 === 2 ? '#c98f86' : '#5b7a34')); } }
  // Carved plaque and the round stone beside it
  f.box('trim', g[1] - .1, 1.45, 0, g[1] + .95, 2.8, .05, c, ''); f.box('paint', g[1], 1.55, .05, g[1] + .85, 2.7, .07, DARK, ''); K.relief(f, g[1] + .08, 1.65, g[1] + .77, 2.6, .07, 11);
  for (const [u, w] of [[.12, .55], [L / 3 - .25, .5], [L * 2 / 3 - .25, .5], [L - 1.25, .5], [L - .6, .5]]) { f.box('ashlar', u, .5, 0, u + w, T - .45, .11, c, ''); f.box('trim', u - .07, -1, 0, u + w + .07, .5, .17, c, ''); f.box('trim', u - .07, T - .62, 0, u + w + .07, T - .45, .18, c, ''); }
  f.box('trim', 0, -1, 0, L, .3, .08, c, ''); f.mould('trim', [[.1, -.45], [.18, -.3], [.42, -.12], [.48, 0], [0, 0]], 0, L, T, c, true, 0);
}
