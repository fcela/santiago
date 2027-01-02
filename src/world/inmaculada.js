// West side of Praza da Inmaculada and the passage to the Obradoiro, from panoramas of October 2026 (Mapillary): the front of the Pazo Arcebispal with three arches and three pedimented windows,
// the pale wall along the north side of the passage with its granite pier and urn, the railings of the forecourt; and the old Instituto Padre Sarmiento in Rúa do Franco.
import * as THREE from 'three/webgpu';
import { evergreen } from './dressing.js';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { balcony, door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, A = [78.7, -34], Z = [73, -47.3], PALACE = [537852585, 794409643], BACK = 794409641, EAVES = 272.4, CORNER = 539736790, SOUTH = [[61.8, -49.6], [70.8, -52.9]], EAST = [[70.8, -52.9], [67.5, -76.5]], PALE = lin('#cfccbd'), GREEN = lin('#24312c'), WHITE = lin('#e4e2dc'), DARK = lin('#1c1d1e');
const POSTS = [[80.5, -52.1], [79.75, -54.2]], HOUSE = 543787951, FRONT = [[33.4, 100.8], [30.8, 88.7]], BLUE = lin('#e6e6e1'), LOW = [[78.73, -55.75], [72.97, -47.34]];
const add = (b, t) => { const s = b.skip; b.skip = (...a) => t(...a) || !!s?.(...a); };
export function planInmaculada(W) {
  for (const p of W.city.wall) if (Math.hypot(p[0] - 48.98, p[1] + 42.07) < .1) { p[0] = 48.5; p[1] = -38.85; p[2] = 3.6; } // the lantern hangs beside the left capital of the arch
  // Under the Arco do Pazo the floor is level from wall to wall, at the height of the middle of the passage
  W.cuts.push({ fine: 8, b: [37, -46, 49, -36], f: (x, z, h) => { const u = (x - 24.3) * .99 - (z + 38.2) * .1412, s = (x - 24.3) * .1412 + (z + 38.2) * .99, k = Math.min(1, Math.max(0, (u - 14) / .8)) * Math.min(1, Math.max(0, (24.6 - u) / .8)); return k && Math.abs(s) < 3.3 ? h + (W.survey(24.3 + u * .99, -38.2 - u * .1412) - h) * k : h; } });
  for (const p of POSTS) W.disc(...p, .25);
  for (const b of W.buildings) {
    if (b.id === PALACE[0]) { add(b, s => on([A, Z])(s) || on([Z, [56, -41]])(s)); b.h = EAVES - b.y; b.fit = b.done = 1; } if (b.id === BACK) { add(b, on([[41.4, -35.6], [56, -41]])); b.h = EAVES - b.y; b.fit = b.done = 1; } if (b.id === PALACE[1]) { b.skip = () => true; b.h = -3; b.roof = null; b.done = 1; } // a second outline of the same wing
    if (b.id === CORNER) { b.h = -3; b.skip = () => true; b.roof = null; b.fit = b.done = 1; }
    if (b.id === HOUSE) { b.h = W.ground(35, 94) + 9.2 - b.y; add(b, on(FRONT)); b.fit = b.done = 1; }
  }
  // The mapped wall north of the passage is low and carries a railing as far as the pier, and is tall and plastered behind it
  const a = W.barriers.find(b => b.k === 'wall' && Math.hypot(b.p[0] - LOW[0][0], b.p[1] - LOW[0][1]) < .2), b = W.barriers.find(b => b.k === 'wall' && Math.hypot(b.p[0] - LOW[1][0], b.p[1] - LOW[1][1]) < .2);
  const lane = W.barriers.find(b => b.k === 'wall' && Math.hypot(b.p[0] - 31.72, b.p[1] + 119.2) < .2); if (lane) lane.p = lane.p.slice(0, -2); for (let u = 0; u < 24; u += .4) W.disc(70.5 - 3.3 * u / 24, -52.9 - 23.6 * u / 24, .35);
  if (b) b.h = .75; if (a) { a.h = .75; a.p = a.p.slice(0, 4); }
}
const ring = (f, m, s, r, k, w, c, N = 12) => { for (let i = 0; i < N; i++) { const q = (j, d) => [m - Math.cos(Math.PI * j / N) * d, s + Math.sin(Math.PI * j / N) * d], P = [q(i + 1, r), q(i, r), q(i, r + k), q(i + 1, r + k)].reverse(), n = P.reduce((t, p, j) => { const o = P[(j + 1) % 4]; return t + p[0] * o[1] - o[0] * p[1]; }, 0) > 0 ? P : P.reverse(); f.B.poly('trim', n.map(p => f.p(...p, w)), n, c, f.n); f.B.poly('trim', [q(i, r + k), q(i + 1, r + k)].flatMap((p, j) => j ? [f.p(...p, 0), f.p(...p, w)] : [f.p(...p, w), f.p(...p, 0)]).reverse(), [[0, 0], [.1, 0], [.1, .2], [0, .2]], c, [0, 1, 0]); } };
export function inmaculada(B, K, W, c) { K.c = c; palace(B, K, W, c); flank(B, K, W, c); corner(B, K, W, c); rails(B, K, W, c); }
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
// North side along the passage: granite as far as the street lies, white plaster above it with framed blind windows, one real window near the arch and a row of small openings under the eaves
function flank(B, K, W, c) {
  const f = Frame.wall(B, ...Z, 48.35, -38.17, 0).shift(0, 0, .05), L = f.length, at = [4.5, 11, 16.9, 22.3], R = random(541), base = 262.75, low = at.map((u, i) => ({ u: u - (i < 1 ? .75 : .6), v: 264.35, w: i < 1 ? 1.5 : 1.2, h: 2.95 })), up = at.map(u => ({ u: u - .45, v: 269.8, w: .9, h: 1.35 })), P = lin('#e0ded6');
  wall(f, 'ashlar', 0, L, 255.5, base, [], lin('#cdc5b3', .1)); wall(f, 'plaster', .95, L, base, 268.6, low, P, { depth: .14 }); wall(f, 'plaster', .95, L, 268.6, EAVES, up, P, { depth: .2 }); f.box('ashlar', -.02, 255.5, -.3, .95, EAVES - .4, .06, c, ''); f.box('trim', -.1, 255.5, -.3, 1, 261.7, .13, c, '');
  low.forEach((h, i) => { if (i < 3) f.rect('plaster', h.u, h.v, h.u + h.w, h.v + h.h, -.13, P); else sash(f, h, WHITE, R, { rows: 4, back: .1 }); surround(f, h, c, .2, .05); }); for (const h of up) { sash(f, h, WHITE, R, { rows: 2, back: .14 }); surround(f, h, c, .14, .04); }
  f.box('wood', .5, EAVES - .12, 0, L, EAVES, .42, lin('#4a4238'), ''); K.rod(f, [1.08, 259.5, .1], [1.08, 264.1, .1], .055, 'paint', 8, DARK); f.box('paint', .94, 264.1, .02, 1.24, 264.45, .24, lin('#8b8c89'), '');
}
function corner(B, K, W, c) {
  // Plastered wall along the passage: its stone coping falls towards the arch, and the last stretch before the pier is higher
  { const a = [47.89, -44.53], b = SOUTH[1], g = Frame.wall(B, ...a, ...b, 0), L = g.length, E = L - 1.7, lo = 256, P = [[0, lo], [L, lo], [L, 266.4], [E, 266.4], [E, 265.7], [0, 264.25]], top = u => 264.25 + 1.45 * u / E, strip = (m, Q, n, col) => B.poly(m, Q.map(q => g.p(...q)), Q.map(q => [q[0], q[1] + q[2]]), col, n);
    B.poly('plaster', P.map(p => g.p(...p, 0)), P, PALE, g.n); B.poly('plaster', P.slice().reverse().map(p => g.p(...p, -.45)), P.slice().reverse(), PALE, g.n.map(v => -v)); strip('rubble', [[E, 265.5, -.45], [E, 265.5, 0], [E, 266.4, 0], [E, 266.4, -.45]], g.t.map(v => -v), c); g.box('trim', E - .08, 266.4, -.52, L, 266.5, .07, c, '');
    strip('trim', [[0, top(0) + .1, .12], [E, top(E) + .1, .12], [E, top(E) + .1, -.55], [0, top(0) + .1, -.55]], [0, 1, 0], c); strip('trim', [[0, top(0) - .02, .12], [E, top(E) - .02, .12], [E, top(E) + .1, .12], [0, top(0) + .1, .12]], g.n, c); strip('trim', [[0, top(0) - .02, -.1], [E, top(E) - .02, -.1], [E, top(E) - .02, .12], [0, top(0) - .02, .12]], [0, -1, 0], c);
    const y = u => W.ground(...[0, 2].map(k => g.p(u, 0, .5)[k])); for (let u = L * .35; u < L - .3; u += 2) { const e = Math.min(L - .1, u + 2); strip('plaster', [[u, y(u) - .5, .035], [e, y(e) - .5, .035], [e, y(e) + 1.5, .035], [u, y(u) + 1.5, .035]], g.n, PALE); strip('plaster', [[u, y(u) + 1.5, .035], [e, y(e) + 1.5, .035], [e, y(e) + 1.5, 0], [u, y(u) + 1.5, 0]], [0, 1, 0], PALE); }
    K.rod(g, [L - .2, 259, .09], [L - .2, 264.9, .09], .05, 'paint', 8, WHITE); g.box('paint', L - .34, 264.9, .02, L - .06, 265.2, .22, WHITE, ''); for (let u = 0; u <= L; u += .4) W.disc(a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L, .3); }
  // Wall towards the square: pier with an urn, two white panels framed in granite, and between them the green gate under a pediment
  const y = Math.min(W.ground(72, -53.4), W.ground(71, -61)), f = Frame.wall(B, ...EAST[0], ...EAST[1], y), L = f.length, T = 5.5, gate = { u: 9.85, v: W.ground(70, -64) - y - .05, w: 2.35, h: 3.5 }; K.c = c;
  wall(f, 'ashlar', .95, L, -1, T, [gate], c, { depth: .45 }); f.box('ashlar', .95, -1, -.6, L, T, -.5, c, ''); f.box('ashlar', -.12, -1, -.8, .95, T + .1, .14, c, 'b'); for (let v = .8; v < T - .4; v += .44) f.box('trim', -.12, v, .14, .95, v + .03, .146, [.16, .15, .13, 0], '');
  f.box('trim', 0, -1, 0, 8.6, 1.1, .08, c, ''); f.box('trim', 13.8, -1, 0, L, 1.6, .08, c, ''); f.mould('trim', [[.04, -.3], [.12, -.2], [.26, -.06], [.26, 0], [0, 0]], -.12, L, T, c, true, .02); f.box('trim', .95, T - .75, 0, L, T - .65, .07, c, ''); f.box('trim', -.35, T + .1, -1, 1.2, T + .24, .38, c, ''); f.box('trim', 1, T, -.65, L, T + .1, .28, c, '');
  f.lathe('trim', [[.2, T + .24], [.2, T + .42], [.1, T + .5], [.2, T + .62], [.36, T + .9], [.34, T + 1.1], [.2, T + 1.25], [.22, T + 1.3], [.08, T + 1.42], [0, T + 1.48]], .42, -.3, 0, 14, c);
  door(f, gate, lin('#2b4038'), random(53)); surround(f, gate, c, .2, .1, false); f.box('fine', gate.u - .1, gate.v + gate.h + .35, 0, gate.u + gate.w + .1, T - .85, .05, c, '');
  for (const [a, b] of [[8.6, 9.5], [12.5, 13.8], [L - 1.1, L]]) { f.box('ashlar', a, -1, 0, b, T - .3, .14, c, ''); for (let v = .7; v < T - .4; v += .44) f.box('trim', a, v, .14, b, v + .03, .146, [.16, .15, .13, 0], ''); }
  { const a = 8.45, b = 13.95, m = (a + b) / 2; B.poly('ashlar', [f.p(a, T + .08, .12), f.p(b, T + .08, .12), f.p(m, T + .95, .12)], [[0, 0], [5.5, 0], [2.75, .9]], c, f.n); B.poly('ashlar', [f.p(b, T + .08, -.6), f.p(a, T + .08, -.6), f.p(m, T + .95, -.6)], [[0, 0], [5.5, 0], [2.75, .9]], c, f.n.map(x => -x)); for (const s of [-1, 1]) for (const [w, r] of [[.2, .1], [-.2, .13], [-.55, .1]]) K.rod(f, [m + s * (b - a) / 2, T + .12, w], [m, T + 1.02, w], r, 'trim', 6); for (const s of [-1, 1]) { const P = [f.p(m + s * 2.85, T + .16, -.65), f.p(m + s * 2.85, T + .16, .3), f.p(m, T + 1.13, .3), f.p(m, T + 1.13, -.65)]; B.poly('trim', s < 0 ? P.reverse() : P, [[0, 0], [1, 0], [1, 3], [0, 3]], c); } }
  for (const [a, b] of [[1.3, 8.25], [14.1, L - 1.5]]) { const v0 = a < 5 ? 2.15 : 2.35; f.box('plaster', a, v0, 0, b, T - .95, .05, WHITE, ''); for (const [u, v, x, z] of [[a - .1, v0 - .1, b + .1, v0], [a - .1, T - .95, b + .1, T - .85], [a - .1, v0, a, T - .95], [b, v0, b + .1, T - .95]]) f.box('trim', u, v, 0, x, z, .08, c, ''); }
  f.box('fine', 2, 2.85, .05, 2.75, 3.3, .08, lin('#a08d78'), ''); f.box('paint', .25, 2.2, .14, .8, 2.6, .16, lin('#6f8f80'), ''); f.box('paint', .5, 1.15, .14, .85, 1.45, .2, DARK, '');
  for (const u of [9.05, 13.2]) { const v = 2.5, disc = (r, w, col) => { const P = Array.from({ length: 20 }, (_, i) => [u + Math.cos(Math.PI * i / 10) * r, v + Math.sin(Math.PI * i / 10) * r]); B.poly('paint', P.map(p => f.p(...p, w)), P, col, f.n); }; disc(.24, .16, lin('#b3302f')); disc(.18, .165, lin('#3c4f8c')); K.rod(f, [u - .13, v + .13, .168], [u + .13, v - .13, .168], .02, 'paint', 4, lin('#b3302f')); }
  // House behind the wall: white, with a single tiled slope that rises towards the passage
  { const P = [[61.6, -52.2], [69.4, -54.9], [68.2, -62.6], [58.6, -60.6]], h = [5.3, 5.3, 4.5, 4.5], q = (i, d = 0) => [P[i][0], y + h[i] + d, P[i][1]], r = lin('#e9dccb', .2); B.poly('roof', [0, 3, 2, 1].map(i => q(i, .12)), [[0, 0], [0, 8], [8, 8], [8, 0]], [.95, .9, .86, .2], [0, 1, 0]); void r; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; B.poly('plaster', [[P[j][0], y, P[j][1]], [P[i][0], y, P[i][1]], q(i), q(j)], [[0, 0], [8, 0], [8, 7], [0, 7]], PALE); B.poly('plaster', [[P[i][0], y, P[i][1]], [P[j][0], y, P[j][1]], q(j), q(i)], [[0, 0], [8, 0], [8, 7], [0, 7]], PALE); } }
}
const BLACK = lin('#191a1b');
function rails(B, K, W, c) {
  for (const p of POSTS) new Frame(B, [p[0], W.ground(...p), p[1]], [1, 0, 0], [0, 0, 1]).lathe('trim', [[.3, -.1], [.3, .2], [.23, .25], [.22, .95], [.25, .98], [.3, 1.02], [.3, 1.08], [.2, 1.17], [0, 1.22]], 0, 0, 0, 16, c); // two granite posts at the mouth of the passage
  // lattice railings between round-topped granite posts on the low walls
  for (const [p, q] of [[[78.73, -55.75], [70.78, -52.85]], [[72.97, -47.34], [80.59, -50.16]]]) {
    const n = 3, at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n];
    for (let i = 0; i < n + (q[0] > 75 ? 1 : 0); i++) { const o = at(i), f = Frame.wall(B, ...o, ...at(i + (i === n ? -1 : 1)), W.ground(...o)); f.lathe('trim', [[.24, 0], [.24, .12], [.2, .2], [.2, 1.25], [.26, 1.3], [.26, 1.42]], 0, 0, 0, 12, c); K.c = c; K.ball(f, 0, 1.45, 0, .23); }
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), y0 = W.ground(...a) + .82, y1 = W.ground(...b) + .82, f = Frame.wall(B, ...a, ...b, y0), l = f.length, m = Math.round(l / .24), v = u => (y1 - y0) * u / l; for (const h of [.02, .1, .56, .64]) K.rod(f, [.2, h + v(.2), 0], [l - .2, h + v(l - .2), 0], .016, 'iron', 4, BLACK); for (let k = 1; k < m; k++) { const u = k * l / m, N = 10, r = l / m * .62; for (let j = 0; j < N; j++) { const q = i => [u + Math.sin(i / N * Math.PI * 2) * r, .33 + v(u) + Math.cos(i / N * Math.PI * 2) * .23, k % 2 ? .008 : -.008]; K.rod(f, q(j), q(j + 1), .011, 'iron', 4, BLACK); } } }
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
