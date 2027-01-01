// Garden of the former hospital of San Lázaro and the steel-clad office beside it, from a walk of October 2026 on Mapillary: ivy wall, railing with a garden gate between round-topped granite posts,
// two palms, a spreading juniper, the drive with its iron gates, and the office with bands of windows, flags, a stone spiral and a row of trees. The walk was recorded up to 12 m too far east, which is corrected here.
// The north side of the office is assumed to be like the west side.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { flatter } from './chapels.js';
import { evergreen } from './dressing.js';
import { random } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const OFFICE = 17195421, STEEL = ['#7d4230', '#86482f', '#733b2c', '#8b4e36'].map(h => lin(h)), IRON = lin('#2c2826'), RUST = lin('#4b382e'), STONE = lin('#8d887b'), GREY = lin('#9aa0a3');
const RAIL = [[2153.3, -683.6], [2162.9, -682.4], [2165, -682.1], [2181, -680.1]], DRIVE = [[2181, -680.1], [2186.6, -679.4]], LONG = [[2186.6, -679.4], [2200, -677.7], [2250, -671.5], [2262, -670]];
const PALMS = [[2161, -694, 7.6], [2170, -691.6, 8.6]], JUNIPER = [2175.5, -688.5], TREES = [[2189, -682, 9], [2194, -681.3, 10], [2204.5, -680, 10], [2208.5, -679.3, 9.5], [2227.5, -676.6, 10], [2241, -678, 9.5], [2244.6, -674, 10], [2255, -672.6, 9]];
const ROUND = [[2156.2, -696.8, .8, 1.2, '#8f8a2c'], [2167.5, -685.2, .9, 1.1, '#3c5a2a'], [2178.8, -682.6, .7, 1.2, '#4c6a2c'], [2158.5, -684.8, .7, .9, '#4a6230'], [2207, -687.5, 1.6, 1.1, '#5b7063'], [2211.5, -688, .9, 1.3, '#6f8a2c'], [2215, -687.3, 1, 1.5, '#4f6b62'], [2230.5, -685.6, 1.1, 1, '#6c8530'], [2239.5, -676.4, .6, 1.5, '#3c5630'], [2247, -681, 1.2, 1.2, '#3f5a2c']];
const FLAGS = [[2209.5, -684.6, [['#e6e8ea', 0, .36], ['#5f9fc4', .36, .64], ['#e6e8ea', .64, 1]]], [2211.5, -684.3, [['#a8242c', 0, .25], ['#dca52c', .25, .75], ['#a8242c', .75, 1]]], [2213.5, -684, [['#24409a', 0, 1]]]], SPIRAL = [2233.5, -683.3];
export function gardenSurface(line, fill) {
  fill([[2153.3, -683.6, 2181, -680.1, 2200, -677.7, 2250, -671.5, 2262, -670, 2262, -666, 2224, -670.5, 2190, -675, 2153, -680]], 'flag');
  line([2164, -680, 2164.2, -684, 2165.6, -690, 2166.2, -699.6], 1.9, 'slab'); line([2152.5, -698.6, 2159, -698.4, 2174, -696.5, 2181, -695], 1.5, 'slab');
  line([2187.5, -684.2, 2200, -682.2, 2235, -677.9, 2251, -676], 1.6, 'concrete'); line([2236.5, -677.8, 2237, -687], 2.2, 'concrete');
}
export function planGarden(W) {
  const wide = (x, z) => x > 2151 && x < 2250 && z > -701 && z < -671; W.trees = W.trees.filter(t => !wide(t[0], t[1])); W.trees.push(...TREES.map(([x, z, h]) => [x, z, h, 0]), [2236.5, -681.5, 9, 2]);
  W.points.statue = W.points.statue.filter(([x, z]) => Math.hypot(x - SPIRAL[0], z - SPIRAL[1]) > 1);
  W.city.lamp = W.city.lamp.filter(([x, z]) => !(x > 2153 && x < 2188.5 && z < -681 && z > -701));
  W.barriers = W.barriers.filter(b => !(Math.hypot(b.p[0] - 2153.3, b.p[1] + 683.6) < .3 && b.p.length === 4) && !(b.k === 'wall' && Math.hypot(b.p[0] - 2152.4, b.p[1] + 690.8) < .3));
  for (const [p, tall] of [[[2153.3, -683.7, 2153, -687.4], 2.3], [[2153, -687.4, 2152.7, -691], 3.1], [[2152.7, -691, 2151.4, -699.9], 4.4]]) W.barriers.push({ k: 'hedge', tall, d: .42, c: '#33511f', p });
  const b = W.buildings.find(b => b.id === OFFICE); flatter(b, .05); b.fit = b.done = 1; b.skip = () => true; b.flush = () => 1; b.h = 301.55 - b.y;
  for (const P of [RAIL.slice(0, 2), RAIL.slice(2), LONG]) for (let i = 1; i < P.length; i++) { const [a, e] = [P[i - 1], P[i]], n = Math.ceil(Math.hypot(e[0] - a[0], e[1] - a[1]) / .4); for (let k = 0; k <= n; k++) W.disc(a[0] + (e[0] - a[0]) * k / n, a[1] + (e[1] - a[1]) * k / n, .3); }
  W.disc(...JUNIPER, 2.6); for (const [x, z] of [...PALMS, ...FLAGS, SPIRAL]) W.disc(x, z, .4);
}
// Fan palm of height h; k0 thickens the trunk
export function palm(B, K, W, x, z, h, k0 = 1) { const f = Frame.wall(B, x, z, x + 1, z, W.ground(x, z)), R = random(x * 7 | 0); f.lathe('wood', [[.17 * k0, -.2], [.13 * k0, .5], [.11 * k0, h * .6], [.17 * k0, h * .8], [.2 * k0, h - .25], [.05, h + .1]], 0, 0, 0, 9, lin('#4a4036')); const n = K.fine ? 46 : 20; for (let i = 0; i < n; i++) { const a = i * 2.4, e = 1.25 - 2.3 * (i / n), r = .75 + R() * .25, dry = i / n > .82, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], s = [-Math.sin(a), 0, Math.cos(a)], m = [d[0] * r, h + d[1] * r, d[2] * r]; K.rod(f, [0, h, 0], m, .014, 'leaf', 3, lin('#4a5a2a', .9));
      for (let k = -3; k <= 3; k++) { const g = k * .36, q = [0, 1, 2].map(j => d[j] * Math.cos(g) + s[j] * Math.sin(g)), t = m.map((v, j) => v + q[j] * .62 - (j === 1 ? .1 + Math.abs(k) * .03 : 0)), o = m.map((v, j) => v + q[j] * .3 + (j === 1 ? 0 : s[j] * .03)), u = m.map((v, j) => v + q[j] * .3 - (j === 1 ? 0 : s[j] * .03)), C = dry ? lin('#6b5a3a', .9) : lin(R() < .5 ? '#44592a' : '#53692f', .9); B.quad('leaf', f.p(...m), f.p(...o), f.p(...t), f.p(...u), 0, 0, .2, .6, C); B.quad('leaf', f.p(...u), f.p(...t), f.p(...o), f.p(...m), 0, 0, .2, .6, C); } } }
export function garden(B, K, W, c) {
  const at = (x, z, a = 0) => Frame.wall(B, x, z, x + Math.cos(a), z - Math.sin(a), W.ground(x, z));
  // Railing on a stone kerb: pointed bars, two rails, a post with a slanting stay every 2.5 m
  const rail = (p, q, col) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / 2.5)), P = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]; for (let k = 0; k < n; k++) { const a = P(k), e = P(k + 1), ya = W.ground(...a), ye = W.ground(...e), y = (ya + ye) / 2, f = Frame.wall(B, ...a, ...e, y), l = f.length; f.box('rubble', 0, -.8, -.17, l, .24, .17, STONE, '');
    for (const v of [.42, 1.42]) f.box('iron', 0, v, -.02, l, v + .045, .02, col, ''); for (let u = .06; u < l; u += .125) { f.box('iron', u - .009, .24, -.009, u + .009, 1.56, .009, col, ''); if (K.fine) f.box('iron', u - .004, 1.56, -.004, u + .004, 1.66, .004, col, ''); } f.box('iron', -.03, .1, -.03, .03, 1.64, .03, col, ''); K.rod(f, [0, 1.3, -.02], [0, 0, -.55], .02, 'iron', 4, col); } };
  rail(RAIL[0], RAIL[1], IRON); rail(RAIL[2], RAIL[3], IRON); for (let i = 1; i < LONG.length; i++) rail(LONG[i - 1], LONG[i], RUST);
  for (const p of [RAIL[1], RAIL[2]]) { const f = at(...p); f.box('trim', -.24, -.5, -.24, .24, 1.55, .24, c, ''); f.box('trim', -.28, 1.55, -.28, .28, 1.66, .28, c, ''); f.lathe('trim', [[.27, 1.66], [.27, 1.78], [.22, 1.92], [.12, 2.02], [0, 2.05]], 0, 0, 0, 12, c); }
  // Open leaves of the garden gate and of the gate of the drive
  for (const [p, a, w, col] of [[RAIL[1], 1.45, 1, IRON], [DRIVE[0], 1.2, 2.6, RUST], [DRIVE[1], 1.9, 2.6, RUST]]) { const f = at(...p, a); for (const v of [.15, .75, 1.55]) f.box('iron', .1, v, -.02, w, v + .05, .02, col, ''); for (let u = .14; u < w; u += .12) f.box('iron', u - .009, .15, -.009, u + .009, 1.72, .009, col, ''); }
  for (const p of DRIVE) at(...p).box('iron', -.1, 0, -.1, .1, 1.95, .1, RUST, '');
  // Fan palms: a slender trunk in its old fibres, a round head of stiff leaves, dry ones hanging below
  for (const p of PALMS) palm(B, K, W, ...p);
  // Juniper: low overlapping masses; rounded shrubs
  for (const [dx, dz, r, h] of [[0, 0, 2.2, 2.5], [-2, .5, 1.7, 1.7], [2, -.3, 1.8, 1.9], [.8, 1.6, 1.6, 1.3], [-1, -1.4, 1.7, 1.9], [3.4, .6, 1.2, 1.1], [-3.2, -.2, 1.1, 1]]) { const x = JUNIPER[0] + dx, z = JUNIPER[1] + dz; evergreen(B, x, W.ground(x, z) - .25, z, r, h, lin('#3d5226', .3)); }
  for (const [x, z, r, h, col] of ROUND) evergreen(B, x, W.ground(x, z) - .1, z, r, h, lin(col, .3));
  { const f = at(2168.6, -697.6, .1); f.box('paint', -.3, 0, -.06, .3, 2.1, .06, lin('#1c1d1f'), ''); for (const v of [1.7, 1.55, 1.45]) f.box('paint', -.2, v, .06, .12, v + .04, .063, lin('#c9c9c5'), ''); }
  for (const [x, z, S] of FLAGS) { const f = at(x, z, .12), H = 7.6; f.lathe('metal', [[.06, 0], [.035, H], [0, H + .05]], 0, 0, 0, 8, GREY); for (const [col, s, e] of S) { const P = (d, q) => f.p(.05 + d * .3 + q * .28, H - .25 - q * .95 - d * 1.5, .05 + Math.sin(q * 5 + d * 2) * .09), C = lin(col); for (const back of [0, 1]) for (const k of [0, 1]) { const X = [P(1, s + (e - s) * k / 2), P(1, s + (e - s) * (k + 1) / 2), P(0, s + (e - s) * (k + 1) / 2), P(0, s + (e - s) * k / 2)]; B.quad('paint', ...(back ? [X[1], X[0], X[3], X[2]] : X), 0, 0, 1, 1, C); } } }
  { // Stone spiral on a pillar over a bed of yellow flowers
    const f = at(...SPIRAL), G = lin('#85857f'); f.lathe('fine', [[.3, 0], [.22, .15], [.2, 1], [.28, 1.1]], 0, 0, 0, 12, G); for (let i = 0; i < 26; i++) { const p = t => { const a = t * .36, r = .78 - t * .022; return [Math.cos(a) * r, 1.85 + Math.sin(a) * r, 0]; }; K.rod(f, p(i), p(i + 1), .2 - i * .005, 'fine', 7, G); } for (let i = 0; i < 30; i++) { const a = i * 2.4, r = .9 + (i % 3) * .14; K.ball(f, Math.cos(a) * r, .14, Math.sin(a) * r, .13, 5, 1, lin(i % 4 ? '#c9a71e' : '#5d7a2c')); } }
  { // Containers at the kerb: clothes, glass and refuse; grey lamp post
    const box = (x, z, w, h, col, top) => { const f = at(x, z, .12); f.box('paint', -w / 2, .05, -.55, w / 2, h, .55, lin(col), ''); f.box('paint', -w / 2 - .04, h, -.6, w / 2 + .04, h + .16, .6, lin(top), ''); }; box(2166.2, -678.9, 1.1, 1.5, '#c4502a', '#d0602f'); box(2167.9, -678.7, 1.3, 1.7, '#d3d3cc', '#dedfd9'); const g = at(2170, -678.4); g.lathe('paint', [[.72, 0], [.8, .15], [.82, .8], [.72, 1.25], [.45, 1.6], [0, 1.72]], 0, 0, 0, 18, lin('#2f7a3c')); for (const x of [2172.2, 2174.4]) { const f = at(x, -678.1 + (x - 2172) * .12, .12); f.box('paint', -.95, .18, -.5, .95, 1.15, .5, lin('#4c5154'), ''); f.box('paint', -.98, 1.15, -.42, .98, 1.32, .42, lin('#565b5e'), ''); f.box('paint', -.96, 1.32, -.25, .96, 1.4, .25, lin('#5b6063'), ''); }
    at(2176.6, -678).lathe('metal', [[.1, 0], [.09, .8], [.05, 8]], 0, 0, 0, 10, GREY); }
  office(B, K, W);
}
// Three storeys of window bands between sheets of weathering steel; glazed entrance with a canopy towards the east end, which is blind
function office(B, K, W) {
  const b = W.buildings.find(b => b.id === OFFICE), R = random(OFFICE), top = 11.25, y = b.y + b.h - top, E = [[2198.8, -693.2], [2249.2, -686.4], [2253.1, -715], [2202.6, -721.8]], BANDS = [[.6, 2.7], [4.3, 6.1], [7.9, 9.7]], FRAME = lin('#2d2623');
  for (let s = 0; s < 4; s++) {
    const p = E[(s + 1) % 4], q = E[s], f0 = Frame.wall(B, ...p, ...q, y), f = (() => { const out = f0.n[0] * ((p[0] + q[0]) / 2 - 2226) + f0.n[2] * ((p[1] + q[1]) / 2 + 704); return out > 0 ? f0 : Frame.wall(B, ...q, ...p, y); })(), L = f.length, south = s === 0, blind = south ? 42.6 : s === 1 ? 0 : L, step = 2.6;
    const sheet = (u0, u1, v0, v1) => { for (let u = u0; u < u1 - .01; u += step) { const e = Math.min(u1, u + step); f.rect('plaster', u, v0, e, v1, 0, STEEL[R() * 4 | 0]); f.box('iron', u - .01, v0, 0, u + .01, v1, .012, FRAME, ''); } };
    for (const [v0, v1] of [[-1.5, .6], [2.7, 4.3], [6.1, 7.9], [9.7, top]]) sheet(0, blind, v0, v1); if (blind < L) for (let v = -1.5; v < top; v += 1.6) sheet(blind, L, v, Math.min(top, v + 1.6));
    for (const [v0, v1] of BANDS) { const gap = south && v0 < 1 ? [36.2, 40] : null; f.rect('pane', 0, v0, blind, v1, -.28, lin('#4a5a60')); for (const [v, n, d] of [[v0, [0, 1, 0], 0], [v1, [0, -1, 0], 1]]) { const P = [f.p(0, v, 0), f.p(blind, v, 0), f.p(blind, v, -.28), f.p(0, v, -.28)]; B.quad('plaster', ...(d ? P.reverse() : P), 0, 0, blind, .28, STEEL[2], n); }
      for (let u = 0; u < blind + .1; u += step) f.box('iron', Math.min(blind, u) - .05, v0, -.3, Math.min(blind, u) + .05, v1, -.16, FRAME, ''); f.box('iron', 0, v1 - .09, -.3, blind, v1, -.16, FRAME, ''); if (K.fine) for (let u = .2; u < blind - step; u += step) if (R() < .2) f.box('paint', u, v1 - .4 - R() * .9, -.277, u + step - .4, v1 - .09, -.27, lin('#7d827f'), '');
      if (gap) { f.box('plaster', gap[0] - .5, .0, 0, gap[0], 4.3, 1.4, STEEL[1], ''); f.rect('pane', gap[0], .3, gap[1], 4.2, .03, lin('#6b7c82')); for (const u of [36.2, 37.4, 38.7, 39.95]) f.box('metal', u, .3, .03, u + .06, 4.2, .1, GREY, ''); f.box('metal', gap[0], 4.1, 0, gap[1] + .6, 4.24, 2, lin('#c8cdcd'), ''); f.box('fine', gap[0], -1, 0, gap[1], .3, 1.8, lin('#8f8b82'), ''); } }
    if (s === 1) { for (const v of [1.6, 5.1, 8.7]) for (const [a, b] of [[7.5, 9.6], [10.1, 12.2], [20, 22.1], [22.6, 24.7]]) { const k = a > 15 ? .75 : 0; f.box('pane', a, v + k, 0, b, v + k + .55, .012, lin('#2d3437'), ''); f.box('iron', a, v + k, 0, b, v + k + .05, .05, FRAME, ''); } f.box('pane', 5.5, -.6, 0, 9, 1.1, .012, lin('#15181a'), ''); }
    f.box('iron', 0, top, -.3, L, top + .06, .04, FRAME, '');
  }
  B.poly('plaster', E.map(p => [p[0], y + top - .25, p[1]]), E.map(p => [p[0], p[1]]), lin('#8b8a85'), [0, 1, 0]);
}
