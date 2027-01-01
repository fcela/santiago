// Rúa dos Loureiros from the Porta da Pena uphill to its first corner, and the small square at Praciña das Penas: twelve fronts measured in street pictures of February 2019 and October 2026 (Mapillary).
// Fronts as in alleruulloa.js, the left end as seen from the street first
import * as THREE from 'three/webgpu';
import { front, planFronts, row } from './alleruulloa.js';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { evergreen } from './dressing.js';
import { gallery, random } from './houses.js';
import { text } from './lettering.js';
import { sign } from './ruaraina.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const W = '#ecebe6', DARK = '#23282a', LIME = lin('#dfddd6', .2), GREY = lin('#b9b7b1', .9), GRAN = lin('#a39781', .5), RUB = lin('#8c826f', .6), SAND = lin('#cfc2ab', .3), PINK = lin('#c9b3aa', .4), CONC = lin('#a8a59e', .8), STAIN = lin('#c9c6be', .9), B = (u0, u1, v0, v1, c = GRAN, m = 'ashlar') => [u0, u1, v0, v1, c, m];
// s2: granite let into the plaster [from, to, lower and upper edge, colour]
const F = {
  // North-west side, going uphill
  vine: { id: 1189761894, e: [[222.3, -356.7], [227.7, -366.1]], top: 5.2, v: [[-2, 5.2, 'plaster', GREY]], h: [[.16, 0, 1, 2.2, 'D', '#3b3a36']], b: [] },
  vineEnd: { id: 1189761894, e: [[217.4, -358.6], [222.3, -356.7]], top: 5.2, v: [[-2, 5.2, 'plaster', GREY]], h: [], b: [] },
  five: { id: 1189761893, e: [[227.7, -366.1], [232.9, -374.2]], top: 6.6, v: [[-2, 6.6, 'plaster', STAIN]], h: [[.22, 0, 1, 2.15, 'D', '#2e5a5e'], [.63, 1.3, .55, .85, 'w', W], [.85, 0, .95, 2.15, 'D', W], [.64, 3.9, .75, 1.2, 'w', W], [.22, 3.9, .9, 1.3, 'w', W]], b: [], s2: [B(.16, .28, 2.2, 3.1), B(.3, 1, -.6, 1.15, PINK, 'plaster')] },
  seven: { id: 401315351, e: [[232.9, -374.2], [237.8, -379]], top: 6.9, v: [[-2, 6.9, 'plaster', LIME]], h: [[.16, 0, .9, .95, 'B', DARK], [.5, .1, .85, .75, 'B', DARK], ...row([.16, .5], 1.9, .85, 1.1, 'w', W), [.14, 3.55, 1, 2.2, 'f', W], [.5, 3.55, .85, 2.2, 'f', W], [.84, 4.5, .55, .7, 'w', W]], b: [[.01, .3, 3.5]], s2: [B(.08, .24, .95, 1.9), B(.43, .57, .85, 1.9), B(0, 1, -.6, 1.15, PINK, 'plaster')], plate: [.84, 2.1] },
  nine: { id: 1189761895, e: [[238.2, -378.8], [244.7, -386.1]], top: 9.6, v: [[-2, 3.45, 'plaster', CONC], [3.45, 9.6, 'plaster', STAIN]], h: [[.12, 0, 1.15, 2.95, 'D', W], [.45, 1.1, 2.4, 1.95, 'B', DARK], [.81, 0, 1.25, 2.95, 'D', W], ...row([.13, .48, .8], 4.35, 1.05, 1.35, 'w', W), ...row([.13, .48, .8], 7.1, 1.05, 1.35, 'w', W)], b: [] },
  stone: { id: 1189761896, e: [[244.7, -386.1], [248.9, -390.9]], top: 12.6, v: [[-2, 9.1, 'rubble', RUB], [9.1, 12.6, 'plaster', LIME]], s2: [B(0, 1, -.6, .95, CONC, 'plaster')], h: [[.2, .9, .95, 1.55, 'B', DARK], [.55, 0, .95, 2.25, 'D', '#1f4038'], [.87, .9, .8, 1.5, 'B', DARK], ...row([.2, .55, .87], 3.4, .85, 2.15, 'f', W), ...row([.2, .55, .87], 6.2, .9, 2.2, 'f', W)], b: [[.02, .98, 6.15]], r: row([.2, .55, .87], 3.4, .85, .95), g: [[.02, .98, 9.1, 11.9, W]] },
  // South-east side, going uphill from right to left
  corner: { id: 401315411, e: [[240.8, -369.7], [236.6, -362.8]], top: 9.3, v: [[-2, 9.3, 'plaster', LIME]], s2: [B(0, 1, -1, .9, lin('#cfc9ba', .5), 'plaster')], h: [[.2, 0, 1, 2.3, 'D', '#3c3a36'], ...row([.5, .8], .9, 1, 1.5, 'B', DARK), ...row([.2, .5, .8], 3.5, .95, 2.1, 'f', DARK), ...row([.2, .5, .8], 6.4, .95, 1.5, 'w', DARK)], b: [] },
  penas: { id: 401315411, e: [[258.5, -360.3], [240.8, -369.7]], top: 9.3, v: [[-2, 9.3, 'plaster', LIME]], s2: [B(0, 1, -1, .9, lin('#cfc9ba', .5), 'plaster')], h: [[.08, .9, 1, 1.4, 'B', DARK], [.24, 0, 1, 2.3, 'D', '#4a2f2a'], [.44, 0, .95, 2.3, 'D', '#3c3a36'], [.62, .8, 1, 1.5, 'B', DARK], [.78, 0, .95, 2.3, 'D', '#3c3a36'], [.92, .8, .95, 1.5, 'B', DARK], ...row([.08, .25, .44, .61, .78, .92], 3.6, .95, 1.6, 'w', DARK), ...row([.08, .25, .44, .61, .78, .92], 6.4, .95, 1.5, 'w', DARK)], b: [] },
  mirador: { id: 401315320, e: [[269.1, -354.2], [259.7, -359.7]], top: 9.6, v: [[-2, 3.3, 'ashlar', GRAN], [3.3, 9.6, 'plaster', GREY]], h: [[.15, 1, .95, 1.5, 'w', W], [.45, 1, .6, 1.1, 'w', DARK], [.75, 0, 1, 2.2, 'D', '#4a2f2a'], [.75, 4, .95, 1.5, 'w', W], [.75, 6.9, .95, 1.5, 'w', W]], b: [], g: [[.02, .42, 3.45, 9.4, W]] },
  two: { id: 401315320, e: [[266.1, -345.6], [269.1, -354.2]], top: 9.6, v: [[-2, 9.6, 'plaster', STAIN]], h: [[.08, 1.5, .6, 1, 'w', W], [.24, 1.1, .85, 1.5, 'w', W], [.48, 0, 1.25, 2.15, 'D', '#33302c'], [.82, 1.15, .95, 1.6, 'w', W], [.08, 4.3, .6, 1, 'w', W], [.24, 3.6, .85, 2, 'f', W], [.55, 4.2, .8, 1.35, 'w', W], [.14, 6.9, 1.5, 1.6, 'w', W], [.55, 7.1, .8, 1.2, 'w', W]], b: [], g: [[.68, .99, 3.45, 9.4, W]], s2: [B(.17, .31, 2.7, 3.6), B(0, 1, -1, 1.3, lin('#a9a69d', .9), 'plaster'), B(.72, 1, 1.3, 3.3, GRAN)], pale: [.54, .71, 1.3, 2.4] },
  // South side of the small square: galleries over a granite ground floor
  galleries: { id: 401315345, e: [[285, -340.2], [266.1, -345.6]], top: 9.2, v: [[-2, 3.5, 'ashlar', GRAN], [3.5, 9.2, 'plaster', LIME]], h: [[.05, .8, 1, 1.6, 'w', DARK], [.27, 0, 1.3, 2.4, 'R', '#4a3a35'], ...row([.47, .68, .89], .8, 1, 1.6, 'B', DARK), ...row([.06, .22, .95], 4.2, .9, 1.5, 'w', W), ...row([.06, .22, .95], 7, .9, 1.4, 'w', W)], b: [], g: [[.34, .9, 3.75, 9, W]], p: [[.36, 2.3, .05, .05, '#4b2a5e']] },
  // Roofless house on the north side, with its balcony still in place
  ruin: { id: 1189760262, e: [[274.6, -358.2], [282.6, -355]], top: 7.1, v: [[-2, 7.1, 'plaster', lin('#a8957a', 1)]], h: row([.2, .5, .8], 3.6, 1, 2.2, 'O', DARK), b: [[.02, .98, 3.5]] },
  ruinEast: { id: 1189760262, e: [[282.6, -355], [285.8, -362.4]], top: 7.1, v: [[-2, 1.4, 'plaster', lin('#a9a2a0', .8)], [1.4, 7.1, 'plaster', lin('#bdb3a0', 1)]], h: [], b: [] },
  rubble: { id: 401315426, e: [[229, -350.3], [223.5, -341.7]], top: 9.6, v: [[-2, 9.6, 'rubble', RUB]], h: [[.14, 0, 1.1, 2.2, 'D', '#5a3128'], [.34, 1.2, .5, .9, 'w', DARK], [.56, 0, 1.1, 2.2, 'D', '#5a3128'], [.84, .9, .95, 1.4, 'B', DARK], ...row([.14, .42, .72], 3.5, .95, 2.15, 'f', W), ...row([.14, .42, .72], 6.3, .95, 2.15, 'f', W)], b: [[.28, .9, 3.45], [.06, .5, 6.25]] },
  cypress: { id: 401315402, e: [[223.5, -341.7], [219.4, -335.2]], top: 12.1, v: [[-2, 3.2, 'ashlar', GRAN], [3.2, 9.3, 'plaster', SAND], [9.3, 12.1, 'plaster', LIME]], h: [[.17, 0, 1, 2.3, 'D', DARK], [.5, .8, 1, 1.55, 'w', DARK], [.83, 0, 1, 2.3, 'D', DARK], ...row([.17, .5], 3.35, .95, 2.15, 'f', W), [.83, 4.1, .9, 1.4, 'w', W], ...row([.17, .5, .83], 6.7, .95, 1.6, 'w', W)], b: [[.03, .66, 3.3]], g: [[.02, .98, 9.3, 11.9, W]] },
  hotel: { id: 401315393, e: [[219.7, -335], [215.5, -328.1]], top: 11.2, v: [[-2, 6.1, 'ashlar', GRAN], [6.1, 11.2, 'plaster', LIME]], h: [...row([.2, .5], .45, 1.05, 2.05, 'w', W), [.82, 0, 1.15, 2.6, 'D', '#1f2624'], ...row([.18, .5, .82], 3.45, 1.05, 2.2, 'f', W)], b: [[.04, .32, 3.4], [.36, .64, 3.4], [.68, .96, 3.4]], g: [[.01, .99, 6.1, 8.55, W], [.01, .99, 8.65, 11, W]] },
  strips: { id: 401315315, e: [[215.5, -328.1], [209, -317.5]], top: 9.4, v: [[-2, .6, 'ashlar', GRAN], [.6, 9.4, 'plaster', LIME]], h: [[.14, .5, 1.7, 2, 'N', '#26372f'], [.38, 0, 1.1, 2.4, 'D', '#26302c'], [.62, .5, 1.7, 2, 'N', '#26372f'], [.86, 0, 1.1, 2.4, 'D', '#26302c'], ...row([.14, .38, .62, .86], 3.45, 1, 2.15, 'f', DARK), ...row([.14, .38, .62, .86], 6.45, 1, 1.7, 'w', DARK)], b: [[.07, .21, 3.4], [.31, .45, 3.4], [.55, .69, 3.4], [.79, .93, 3.4]], s2: [.045, .235, .285, .475, .525, .715, .765, .955].map(u => B(u - .009, u + .009, .6, 9.2)).concat([B(0, 1, 2.95, 3.3), B(0, 1, 5.95, 6.25)]) },
  // White house with a glazed attic at the foot of the lower lane
  attic: { id: 539717010, e: [[196, -316.1], [200.7, -328.2]], top: 6.5, v: [[-2, 6.5, 'plaster', LIME]], h: [[.13, .9, .85, 1.35, 'w', W], [.34, .1, .95, 2.2, 'D', DARK], [.57, .9, .85, 1.35, 'w', W], [.82, .8, .95, 1.5, 'w', W], [.13, 3.75, .9, 1.5, 'w', W], ...row([.34, .57, .82], 3.75, .9, 1.6, 'w', W)], b: [], s2: [.13, .34, .57, .82].map(u => B(u - .05, u + .05, 2.3, 3.75)).concat([B(0, 1, 2.95, 3.15), B(0, .03, 0, 6.5), B(.97, 1, 0, 6.5)]) },
  atticSouth: { id: 539717010, e: [[187.5, -314.5], [196, -316.1]], top: 6.5, v: [[-2, 6.5, 'plaster', LIME]], h: [[.2, .9, .9, 1.35, 'w', W], [.5, .1, 1, 2.2, 'D', DARK], [.8, .9, .9, 1.35, 'w', W], ...row([.2, .5, .8], 3.75, .9, 1.6, 'w', W)], b: [], s2: [.2, .5, .8].map(u => B(u - .07, u + .07, 2.3, 3.75)).concat([B(0, 1, 2.95, 3.15), B(.965, 1, 0, 6.5)]) }
};
// Setts over the whole small square, where cars stand on both sides
export function penasSurface(fill) { fill([[259.9, -360.2, 269.1, -354.2, 266.1, -345.4, 285, -340, 295.5, -337, 299.5, -349, 282.6, -354.9, 274.6, -358.1, 271, -359.6, 262, -364.8]], 'sett'); }
const GATE = [267.2, -361.9], HIGH = 4.2, CARS = [[269.3, '#b9bcbf'], [272, '#1f2b45'], [274.7, '#a9adb0'], [277.4, '#22262c'], [283.2, '#3a7fc0'], [286, '#2a2d30']];
export function planRuaLoureiros(W) {
  planFronts(W, F); W.buildings.find(b => b.id === 1189760262).roof = null;
  for (const q of W.barriers) if (Math.hypot(q.p[0] - 274.6, q.p[1] + 358.2) < .3) { q.h = HIGH; q.far = 1; q.m = 'rubble'; }
  W.trees = W.trees.filter(t => !(t[0] > 266 && t[0] < 298 && t[1] > -358 && t[1] < -339));
  CARS.forEach(([x], i) => { const z = -344.4 - (285 - x) * .286; for (const d of [-1, .6]) W.disc(x, z + d, 1); });
}
export function ruaLoureiros(B, K, W, c) {
  Object.values(F).forEach((k, i) => {
    front(B, K, W, c, k, 5200 + i); const f = Frame.wall(B, ...k.e[0], ...k.e[1], k.y).shift(0, 0, .02), L = f.length, cut = k.h.map(([u, v, w, h]) => [u * L - w / 2 - .02, u * L + w / 2 + .02, v, v + h]);
    for (const [u0, u1, v0, v1, col, m] of k.s2 || []) { // strips stop at the openings they meet
      let parts = [[u0 * L, u1 * L]]; for (const [a, b, lo, hi] of cut) if (u1 - u0 > .25 && hi > v0 && lo < v1) parts = parts.flatMap(([p, q]) => b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([m, n]) => n - m > .05));
      for (const [p, q] of parts) f.box(m, p, v0, 0, q, v1, m === 'ashlar' ? .024 : .014, col, ''); }
    if (k.pale) f.rect('plaster', k.pale[0] * L, k.pale[2], k.pale[1] * L, k.pale[3], .006, lin('#e6e5e0'));
    if (k.plate) { const u = k.plate[0] * L; f.box('fine', u - .32, k.plate[1], 0, u + .32, k.plate[1] + .42, .03, lin('#b9a88c'), ''); text(K, f, 'RUA DOS', u, k.plate[1] + .25, .09, { w: .034, r: .006, c: lin('#8c3d35') }); text(K, f, 'LOUREIROS', u, k.plate[1] + .09, .09, { w: .034, r: .006, c: lin('#8c3d35') }); }
  });
  const at = k => Frame.wall(B, ...k.e[0], ...k.e[1], k.y);
  { const f = at(F.cypress), L = f.length; for (const s of [.08, .6]) { const p = f.p(s * L, 3.45, .4); f.box('plaster', s * L - .14, 3.38, .26, s * L + .14, 3.65, .54, lin('#8f8a80'), ''); evergreen(B, p[0], p[1] + .15, p[2], .2, 1.35, lin('#2c4a26')); } }
  sign(K, at(F.hotel), at(F.hotel).length * .04, 2.75, .62, .9, '#2f9a3a', [['HO', .5, .68, .2], ['TEL', .5, .24, .2]], '#f0f0ea');
  // Glazed attic over the south corner of the white house
  { const f = at(F.attic), g = at(F.atticSouth), G = g.length; gallery(f.shift(0, 0, -.3), .1, f.length * .46, 6.75, 9, lin(W), random(5230)); gallery(g.shift(0, 0, -.3), G * .62, G - .1, 6.75, 9, lin(W), random(5230)); const t = f.length * .46; f.box('plaster', .1, 6.3, -3.4, t, 9, -.3, LIME, ''); f.box('roof', -.15, 9, -3.7, t + .25, 9.16, .3, lin('#a5654b'), ''); }
  CARS.forEach(([x, col], i) => { const z = -344.4 - (285 - x) * .286; car(B, x, z, i % 3 ? 2.86 : 2.86 + Math.PI, random(5240 + i), W, undefined, col); });
  // Ferns and brambles growing out of the wall
  { const R = random(5260); for (let i = 0; i < 34; i++) { const u = .22 + R() * .6, x = 271 - 27.4 * u, z = -359.7 - 15.7 * u, y = W.ground(x, z); evergreen(B, x - .03, y + (R() < .6 ? -.1 : .6 + R() * 2.2), z + .05, .24 + R() * .18, .3 + R() * .22, lin(R() < .5 ? '#4d6a2c' : '#5f6f35')); } }
  // Gate in the high garden wall: granite frame round plank leaves
  { const t = [-.868, 0, -.497], n = [-t[2], 0, t[0]].map(v => -v), f = new Frame(B, [GATE[0], W.ground(...GATE), GATE[1]], t, n); f.box('ashlar', -1.75, -.4, .1, -1.2, 3.1, .42, GRAN, ''); f.box('ashlar', 1.2, -.4, .1, 1.75, 3.1, .42, GRAN, ''); f.box('ashlar', -1.75, 2.6, .1, 1.75, 3.1, .43, GRAN, ''); f.box('paint', -1.2, 0, .1, 1.2, 2.6, .3, lin('#1f4a40', .3), ''); for (let u = -1.1; u < 1.15; u += .22) f.box('paint', u, .05, .3, u + .2, 2.55, .32, lin('#234f44', .3), ''); }
  // Climbing plant over the door of number 5
  { const f = at(F.vine), L = f.length, h = at(F.five), q = h.length; for (const [g, u, v, r, k] of [[f, L - .5, 3.3, .6, 1.5], [f, L - 1.5, 3.8, .5, 1.2], [f, L - 2.6, 4.1, .45, .9], [h, q * .42, 2.6, .35, .9], [h, q * .56, 2.75, .3, .7], [h, q * .7, 2.75, .28, .6]]) { const p = g.p(u, v, .12); evergreen(B, p[0], p[1], p[2], r, k, lin('#3d5526')); } }
}
