// Upper half of Rúa dos Loureiros, numbers 15 to 33 and the houses opposite, from a run of street pictures of September 2024 on Mapillary: low white houses whose openings stand in strips of granite, a house with white lattice
// galleries, one with a moulded plaster front, and the ruin under a dry creeper on the other side. Heights are metres above each front's own base; positions are shares of the front.
import * as THREE from 'three/webgpu';
import { front, planFronts, row } from './alleruulloa.js';
import { hedge } from './dressing.js';
import { gallery, railing, random } from './houses.js';
import { text } from './lettering.js';
import { lantern } from './palaces.js';
import { strips } from './rowagros.js';
import { Frame } from '../engine/geometry.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#eceae5', DARK = '#26292b', OCHRE = '#6b5427', BROWN = '#3b2621', CHESTNUT = '#4f301e', GREEN = '#24433a', LIME = lin('#dfded9', .35), CREAM = lin('#d9d3c6', .5), GRAN = lin('#a08f76', .7), PALE = lin('#c3c9c2', .25), BLUE = lin('#bcc8da', .3), FOOT = lin('#a8a69e', .7), SLATE = lin('#8d969e', .5), ROSE = lin('#c9b3a3', .6), IRON = lin('#1d2022'), CREEPER = lin('#86694a', .9);
// s: granite strips [centre, half width, bottom, top]; foot: [height, colour]; n: house number [position, level, digits]; arch: openings with a low arch
const F = {
  n33: { id: 1189761906, e: [[294, -440], [299.3, -445.6]], v: [[-2, 9.2, 'plaster', LIME]], b: [], arch: 3, n: [.5, 2.82, '33'],
    h: [[.19, .95, 1, 1.6, 'w', CHESTNUT], [.48, .95, 1.05, 1.65, 'w', CHESTNUT], [.8, 0, 1.75, 2.6, 'D', CHESTNUT], [.43, 3.3, 1.1, 2.4, 'f', WHITE]], s: [[.025, .22, -1, 9], [.975, .22, -1, 9], [.43, .95, 3.3, 6]], m: [3] },
  n31: { id: 1189761905, e: [[289.7, -435.4], [294, -440]], v: [[-2, 9, 'plaster', LIME]], b: [], n: [.5, 2.62, '31'], foot: [.75, FOOT],
    h: [[.2, 1, .85, 1.35, 'B', DARK], [.5, 0, .95, 2.4, 'D', OCHRE], [.8, .7, .95, 1.75, 'B', DARK], [.2, 4, .85, 1.4, 'w', OCHRE], [.5, 3.1, .95, 2.45, 'f', OCHRE], [.8, 4, .9, 1.45, 'w', OCHRE]], s: [[.2, .6, .2, 5.6], [.5, .64, .2, 5.7], [.8, .64, .2, 5.6]], pipe: .985 },
  n29: { id: 1189761904, e: [[284.4, -429.6], [289.7, -435.4]], v: [[-2, 11, 'ashlar', GRAN]], b: [], g: [[0, 1, 6.5, 9.6, WHITE]], n: [.76, 2.78, '29'],
    h: [[.16, 1, .9, 1.65, 'B', DARK], [.43, 1, 1.05, 1.65, 'B', DARK], [.76, 0, 1.05, 2.55, 'D', DARK], [.17, 3.95, .95, 1.5, 'w', WHITE], [.44, 3.25, 1, 2.3, 'f', WHITE], [.76, 3.95, 1, 1.5, 'w', WHITE]], m: [2.98], pipe: .99 },
  n27: { id: 1189761903, e: [[280.3, -425.2], [284.4, -429.6]], v: [[-2, 9, 'plaster', LIME]], b: [], n: [.61, 2.9, '27'],
    h: [[.14, 0, .95, 2.15, 'D', BROWN], [.43, .9, .9, 1.5, 'w', WHITE], [.8, .85, 1.3, 1.6, 'w', WHITE], [.14, 3.75, .8, 1.4, 'w', WHITE], [.43, 3, .9, 2.35, 'f', WHITE], [.8, 3.85, 1.25, 1.55, 'w', WHITE]], s: [[.14, .62, -1, 5.3], [.43, .58, -1, 5.5], [.8, .8, -1, 5.6]] },
  n25: { id: 1189761902, e: [[275.1, -419.8], [280.3, -425.2]], v: [[-2, 11, 'plaster', PALE]], b: [], plain: 1, n: [.3, 2.5, '25'], foot: [.6, SLATE], moulded: 1,
    h: [[.14, 0, 1.3, 3, 'D', WHITE], [.47, 1.3, 1.05, 1.95, 'w', WHITE], [.8, 1.3, 1.05, 1.95, 'w', WHITE], ...row([.14, .47, .8], 5.15, 1.05, 2.3, 'w', WHITE)] },
  n23: { id: 1189761901, e: [[270, -414], [275.1, -419.8]], v: [[-2, 11.5, 'plaster', CREAM]], b: [], g: [[.02, .98, 6.9, 9.5, WHITE]], n: [.82, 2.8, '23'], foot: [.75, SLATE], open: [3, 4],
    h: [[.14, 0, .95, 2.5, 'D', BROWN], [.48, 1.1, .95, 1.35, 'w', GREEN], [.82, 0, 1.05, 2.5, 'D', '#1f2623'], [.14, 3.95, .95, 1.6, 'w', WHITE], [.48, 3.95, 1, 1.6, 'w', WHITE], [.82, 4, 1, 1.5, 'w', WHITE]], s: [[.14, .62, .2, 5.7], [.48, .62, 1, 5.7], [.82, .66, .2, 5.7]], pipe: .985 },
  n21: { id: 1189761900, e: [[263.8, -407.6], [270, -414]], v: [[-2, 9, 'plaster', CREAM]], b: [], n: [.24, 2.5, '21'], sill: [2, 3],
    h: [[.11, 0, .85, 2.15, 'D', '#2d2a28'], [.36, 0, 1.05, 2.3, 'D', BROWN], [.63, .8, 1.05, 1.6, 'N', BROWN], [.88, .8, 1.1, 1.6, 'N', BROWN], [.11, 3.5, .85, 1.5, 'w', BROWN], [.36, 2.85, 1, 2.3, 'f', BROWN], [.63, 2.85, 1.05, 2.3, 'f', BROWN], [.88, 3.45, 1, 1.6, 'w', BROWN]], s: [[.11, .58, -1, 5.3], [.36, .68, -1, 5.4], [.63, .7, -1, 5.4], [.88, .72, -1, 5.3]], pipe: .985, pc: '#a9adad' },
  n19: { id: 1189761899, e: [[259.1, -402.3], [263.8, -407.6]], v: [[-2, 9, 'plaster', LIME]], b: [], foot: [1.25, ROSE], h: [[.25, .1, .9, .75, 'M', DARK], [.25, 1.9, .9, 1.55, 'w', WHITE], [.77, 0, 1.05, 2.4, 'D', BROWN], [.25, 4.5, .9, 1.35, 'w', WHITE], [.77, 4.5, .9, 1.35, 'w', WHITE]], s: [[.77, .7, .2, 2.7]], pipe: .985, pc: '#3f4446' },
  n17: { id: 1189761898, e: [[254.6, -397.2], [259.1, -402.3]], v: [[-2, 9, 'plaster', BLUE]], b: [], foot: [1.2, lin('#b0a894', .6)], h: [[.17, .35, .5, .5, 'M', DARK], [.17, 1.95, .7, 1.45, 'w', WHITE], [.47, .1, .95, 2.35, 'D', DARK], [.83, 1.95, .95, 1.5, 'w', WHITE], [.2, 4.4, .8, 1.45, 'w', WHITE], [.6, 3.9, .95, 2, 'f', WHITE]], s: [[.47, .64, 0, 2.75], [.83, .62, 1.2, 1.95]], pipe: .985 },
  n15: { id: 1189761897, e: [[248.9, -390.9], [254.6, -397.2]], v: [[-2, 11, 'ashlar', GRAN]], b: [[.03, .97, 3.45]], g: [[.02, .98, 6.6, 9.5, WHITE]], h: [[.13, 0, 1, 2.45, 'D', BROWN], [.4, 1.2, .9, 1.3, 'w', WHITE], [.4, .2, .6, .45, 'M', DARK], [.63, 1.2, .9, 1.3, 'w', WHITE], [.87, 0, 1, 2.45, 'D', DARK], ...row([.18, .5, .82], 3.55, 1, 2.35, 'f', WHITE)], m: [2.85] },
  // Other side, which faces north-west
  flag: { id: 1189760246, e: [[288.4, -422.1], [283, -417]], v: [[-2, 12, 'plaster', LIME]], b: [[.3, .72, 6.45]], foot: [.8, FOOT], open: [3, 4, 5], h: [[.18, 0, 1, 2.45, 'D', DARK], [.52, .95, .9, 1.55, 'w', GREEN], [.83, .95, .9, 1.55, 'w', GREEN], ...row([.18, .52, .83], 3.8, .9, 1.55, 'w', GREEN), [.18, 7.1, .85, 1.3, 'w', GREEN], [.52, 6.5, .95, 2, 'f', GREEN], [.83, 7.1, .85, 1.3, 'w', GREEN]], s: [[.52, .6, .2, 8.6], [.83, .6, .2, 8.5]] },
  prow: { id: 1255050540, e: [[283, -417], [277, -410.3]], v: [[-2, 12, 'plaster', LIME]], b: [], g: [[0, 1, 7, 10, WHITE]], low: [3, 4, 5], h: [[.18, 0, 1.3, 2.45, 'D', '#5e6468'], [.5, .5, 1.5, 1.9, 'N', DARK], [.82, 0, 1.3, 2.45, 'D', '#5e6468'], ...row([.18, .5, .82], 3.55, 1.05, 2.6, 'f', BROWN)], s: [[.18, .7, 3.2, 6.8], [.5, .7, 3.2, 6.8], [.82, .7, 3.2, 6.8]], m: [2.95] },
  ruin: { id: 1273376543, e: [[277, -410.3], [271.6, -403.8]], low_: 1, v: [[-2, 6.6, 'plaster', lin('#8b857c', .95)]], b: [], h: [[.3, 0, 1, 2.1, 'P', '#c9c9c4'], [.55, .2, .9, 1.9, 'P', '#c4c4c0']] },
};
// Roadway of setts between a stone pavement of 1.6 m along the low houses and a narrower one opposite
const RIGHT = [[299.3, -445.6], [294, -440], [284.4, -429.6], [275.1, -419.8], [263.8, -407.6], [254.6, -397.2], [245, -386.6]], LEFT = [[246.5, -378.3], [271.6, -403.8], [277, -410.3], [288.4, -422.1], [303.2, -435.9]], shifted = (P, d) => P.flatMap(([x, z]) => [x + .735 * d, z + .68 * d]);
export function loureirosSurface(line, fill) { fill([[...shifted(RIGHT, -.3), ...shifted(LEFT, .3)]], 'slab'); fill([[...shifted(RIGHT, 1.6), ...shifted(LEFT, -1)]], 'sett'); }
const RUIN = 6.6, WALL = [[271.62, -403.84], [243.6, -375.4]];
export function planLoureirosAlta(W) {
  for (const [n, k] of Object.entries(F)) { const b = W.buildings.find(b => b.id === k.id); k.y = Math.min(...k.e.map(p => W.ground(...p))); k.top = n === 'ruin' ? RUIN : b.y + b.h - k.y; }
  planFronts(W, F); W.buildings.find(b => b.id === F.ruin.id).roof = null;
}
export function loureirosAlta(B, K, W, c) {
  K.c = c; const f = {};
  Object.entries(F).forEach(([n, { foot, arch, m, s, n: num, moulded, open, sill, low, g: gal, ...k }], i) => {
    const g = f[n] = front(B, K, W, c, { ...k, v: k.v.map((w, j) => j ? w : [w[0], k.top, w[2], w[3]]), g: gal?.map(([a, b, v0, , col]) => [a, b, v0, k.top - .22, col]) }, 5600 + i), L = g.length, strip = strips(g, k.h), box = (mat, u, v, w, h, o0, o1, col) => g.box(mat, u - w / 2, v, o0, u + w / 2, v + h, o1, col, '');
    for (const [u, r, v0, v1] of s || []) strip(Math.max(0, u * L - r), Math.min(L, u * L + r), v0, Math.min(v1, k.top - .2), 'ashlar', .02, GRAN);
    for (const v of m || []) strip(0, L, v, v + .18, 'trim', .07, GRAN);
    if (foot) strip(0, L, -1.5, foot[0], 'plaster', .016, foot[1]);
    if (num) { box('fine', num[0] * L + .02, num[1] - .07, .34, .28, 0, .035, lin('#d5d3cc')); text(K, g, num[2], num[0] * L - .09, num[1], .14, { w: .04, r: .01, c: IRON }); }
    for (const [u, v, w, h] of k.h.slice(0, arch || 0)) { const x = u * L, top = v + h, r = w * .17; for (const q of [-1, 1]) { const P = [[x + q * w / 2, top], [x + q * w / 2, top - r]]; for (let j = 0; j <= 6; j++) { const t = 1 - j / 6; P.push([x + q * w / 2 * t, top - r * t * t]); } if (q > 0) P.reverse(); B.poly('trim', P.map(p => g.p(...p, -.05)), P, GRAN, g.n); } box('trim', x, top + .16, w + .7, .12, 0, .1, GRAN); }
    // Window leaves that stand open against the wall
    for (const j of open || []) { const [u, v, w, h, , col] = k.h[j]; for (const q of [-1, 1]) { const x = u * L + q * (w / 2 + .02); g.box('paint', x - .025, v + .03, .03, x + .025, v + h - .03, w / 2, lin(col), ''); } }
    for (const j of sill || []) { const [u, v, w] = k.h[j]; railing(g, u * L - w / 2, u * L + w / 2, v, .02, .06, .55, IRON); }
    for (const j of low || []) { const [u, v, w] = k.h[j]; railing(g, u * L - w / 2, u * L + w / 2, v + .02, .02, .1, .9, IRON); }
    if (moulded) { // Plaster mouldings: tall frames that join the windows of a bay, panels with leaf scrolls under and over each window
      const scroll = (u, v, w, h) => { const q = h * .32, col = lin('#dad9d2', .1); box('fine', u, v, w, h, .0, .03, col); for (const t of [[0, .04], [h - .05, h]]) box('fine', u, v + t[0], w, t[1] - t[0], .03, .07, col); K.c = col; const N = Math.max(2, Math.round(w / h * 1.3)); for (let a = 0; a < N; a++) { const x = u - w / 2 + w * (a + .5) / N; for (const d of [-1, 1]) { let p = null; for (let e = 0; e <= 9; e++) { const t = e / 9 * 4.6, r = q * (1 - e / 13), y = [x + d * (q * .55 + Math.cos(t) * r * .55), v + h / 2 + Math.sin(t) * r * d, .05]; if (p) K.rod(g, p, y, .022, 'fine', 4, col); p = y; } } K.ball(g, x, v + h / 2, .05, .035, 6, 1); } K.c = c; };
      for (const [j, u0] of [.14, .47, .8].entries()) { const u = u0 * L, w = 1.05; for (const q of [-1, 1]) box('fine', u + q * (w / 2 + .2), j ? .75 : 0, .14, k.top - 1 - (j ? .75 : 0), 0, .09, lin('#cfd4cd', .1)); if (j) scroll(u, .78, w, .45); scroll(u, 3.45, w, .55); scroll(u, 4.4, w, .6); scroll(u, k.top - 1.5, w, .5); for (const v of [k.h[j][1] + k.h[j][3] + .06, 7.5]) box('fine', u, v, w + .3, .1, 0, .13, lin('#dad9d2', .1)); }
      for (let u = .15; u < L - .2; u += .55) for (const [v, d] of [[k.top - .55, .22], [k.top - .75, .13]]) box('fine', u + .1, v, .16, .22, 0, d, lin('#dad9d2', .1)); }
  });
  { // Number 33: two glazed bays with pierced panels, a balcony between them and a gallery over the whole width
    const g = f.n33, L = g.length, T = F.n33.top, R = random(5633), W0 = lin(WHITE, 0), net = (u0, u1, v0, v1, w) => { const H = v1 - v0, n = Math.max(1, Math.round((u1 - u0) / (H * .8))), s = (u1 - u0) / n; for (let i = 0; i < n; i++) for (const o of [0, .5]) { if (i + o > n - .45) continue; let p = null; for (let e = 0; e <= 14; e++) { const t = e / 14 * Math.PI * 2, q = [u0 + s * (i + .5 + o) + Math.cos(t) * s * .5, v0 + H / 2 + Math.sin(t) * H * .48, w]; if (p) K.rod(g, p, q, .014, 'paint', 4, W0); p = q; } } }, chain = (u, v0, v1, w) => { const n = Math.round((v1 - v0) / .3), s = (v1 - v0) / n; for (const d of [-.09, .09]) K.rod(g, [u + d, v0, w], [u + d, v1, w], .016, 'paint', 4, W0); for (let i = 0; i < n; i++) { let p = null; for (let e = 0; e <= 10; e++) { const t = e / 10 * Math.PI * 2, q = [u + Math.cos(t) * .08, v0 + s * (i + .5) + Math.sin(t) * s * .52, w]; if (p) K.rod(g, p, q, .013, 'paint', 4, W0); p = q; } } };
    gallery(g, .35, L - .35, 6, T - .25, W0, R, .8); gallery(g, .35, .35 + 1.55, 3.25, 5.7, W0, R, .72); gallery(g, L - 2.95, L - .35, 3.25, 5.7, W0, R, .72);
    for (const [a, b] of [[.35, 1.9], [L - 2.95, L - .35]]) { g.box('paint', a + .03, 3.3, .7, b - .03, 4, .735, W0, ''); net(a + .1, b - .1, 3.62, 4.02, .755); for (let u = a + .35; u < b - .2; u += .6) for (const r of [.1, .055]) { let p = null; for (let e = 0; e <= 12; e++) { const t = e / 12 * Math.PI * 2, q = [u + Math.cos(t) * r, 3.44 + Math.sin(t) * r, .745]; if (p) K.rod(g, p, q, .012, 'paint', 4, W0); p = q; } } for (const u of [a + .12, b - .12]) { chain(u, 4.1, 5.6, .77); K.c = W0; K.volute(g, u, 3, .05, .16, 1, .6); K.c = c; } }
    for (const u of [.5, L / 2 - 1.1, L / 2 + 1.1, L - .5]) chain(u, 6.9, T - .4, .85); net(.45, L - .45, 6.25, 6.72, .835);
    g.box('trim', 1.9, 3.1, 0, L - 2.95, 3.25, .8, GRAN, ''); railing(g, 1.95, L - 3, 3.27, .05, .72, 1, IRON, .13); for (let u = 2.1; u < L - 3; u += .26) K.ball(g, u, 3.75, .72, .03, 6, 1.6, IRON); }
  lantern(f.n31, K, f.n31.length - .35, 4.5); lantern(f.n25, K, f.n25.length - .2, 4.2);
  // Dry creeper over the ruin and along the garden wall below it
  { const g = f.ruin; hedge(g.shift(0, 0, .32), g.length, 2.5, RUIN + .25, .34, CREEPER, [true, true]); const w = Frame.wall(B, ...WALL[0], ...WALL[1], 0), n = 8, l = w.length / n; for (let i = 0; i < n; i++) { const q = w.shift(i * l, 0, 0), a = q.p(l / 2, 0, .4), y = W.ground(a[0], a[2]); hedge(Object.assign(q.shift(0, y, .5), { length: l }), l, 1.3 + (i % 3) * .35, 4.35, .34, i > 5 ? lin('#6d7f3c', .8) : CREEPER, [i === 0, i === n - 1]); } }
}
