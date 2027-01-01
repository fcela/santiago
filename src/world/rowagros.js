// Houses round Praza de San Miguel dos Agros and the start of Rúa da Troia, from street pictures of September 2015 and November 2017 on Mapillary: the shop with arched openings and cast balconies,
// the white corner house with granite strips, the white café house beside it, the granite house with three green doors that closes the view, and the white house of the Atlántico bar. Heights are metres above each front's own base.
import * as THREE from 'three/webgpu';
import { front, planFronts, row } from './alleruulloa.js';
import { text } from './lettering.js';
import { lantern } from './palaces.js';
import { random } from './houses.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#eceae5', DARK = '#26292b', GREEN = '#1c4434', WOOD = '#6b4526', LIME = lin('#dfded9', .3), GRAN = lin('#a5977f', .6), FOOT = lin('#a8a296', .7), TAN = lin('#a8937a', .8), IRON = lin('#1d2022');
// s: granite strips [from, to, bottom, top] as shares of the front; m: string courses; arch: openings with a low arch on top
const B = (a, b, v0, v1) => [a, b, v0, v1], W3 = [.14, .4, .64, .87];
const F = {
  shop: { id: 193327467, y: 274.1, e: [[175.1, -175.1], [185.5, -176.3]], top: 8.7, v: [[-2, 8.7, 'plaster', LIME]], b: [], arch: 1,
    h: [[.24, .15, 1.35, 2.75, 'D', '#e4e2dc'], [.56, .5, 1.3, 2.4, 'S', DARK], [.84, .5, 1.3, 2.4, 'S', DARK], ...row([.24, .56, .84], 3.55, 1, 2.2, 'f', WHITE)], g: [[.02, .98, 6.2, 8.5, WHITE]], s: [B(0, .045, -1, 6), B(.955, 1, -1, 6)], cast: [[.13, .35], [.48, .64], [.76, .92]] },
  shopWest: { id: 193327467, y: 273.9, e: [[174.4, -184.5], [175.1, -175.1]], top: 8.9, v: [[-2, 8.9, 'plaster', LIME]], b: [], arch: 1,
    h: [[.2, .3, 1.35, 2.8, 'S', DARK], [.53, .3, 1.35, 2.8, 'S', DARK], [.83, .5, 1, 2.6, 'S', DARK], ...row([.2, .53, .83], 3.75, 1, 2.2, 'f', WHITE)], g: [[.02, .98, 6.4, 8.7, WHITE]], s: [B(0, .04, -1, 6.2), B(.95, 1, -1, 6.2)], cast: [[.07, .33], [.4, .66], [.74, .92]], aw: [[.08, .32, 3.15, '#1f2226'], [.41, .65, 3.15, '#1f2226'], [.74, .92, 3.15, '#1f2226']], foot: [0, .95] },
  corner: { id: 193131583, y: 273.1, e: [[184.8, -165.6], [176.9, -164.9]], top: 13.5, v: [[-2, 13.5, 'plaster', LIME]], b: [], g: [[0, 1, 10.9, 13.3, WHITE]],
    h: [[.2, 1.1, 1.3, 2.05, 'N', DARK], [.63, .25, 1.3, 2.85, 'N', DARK], ...row([.2, .63], 4, 1.05, 2.6, 'f', WHITE), ...row([.2, .63], 7.6, 1.05, 1.9, 'w', WHITE)], s: [B(.09, .31, 3.1, 10.6), B(.52, .74, 3.1, 10.6), B(.9, 1, -1, 10.6)], m: [3.5, 7, 10.5], foot: [0, .9] },
  cornerCut: { id: 193131583, y: 273, e: [[176.9, -164.9], [176.4, -164.3]], top: 13.6, v: [[-2, 11, 'ashlar', GRAN], [11, 13.6, 'plaster', LIME]], b: [], h: [], m: [3.6, 7.1, 10.6] },
  cornerWest: { id: 193131583, y: 272.9, e: [[176.4, -164.3], [177.4, -152.3]], top: 13.7, v: [[-2, 13.7, 'plaster', LIME]], b: [], g: [[0, 1, 11.1, 13.5, WHITE]],
    h: [[.14, .1, 1.2, 2.8, 'D', '#2a2d2f'], [.4, .1, 1.3, 2.8, 'N', DARK], [.64, .1, 1.3, 2.8, 'D', WOOD], [.87, .1, 1.1, 2.8, 'N', WOOD], ...row(W3, 4.2, 1.05, 2.5, 'f', WHITE), ...row(W3, 7.8, 1.05, 1.9, 'w', WHITE)], s: [B(0, .05, -1, 10.8), ...W3.map(u => B(u - .068, u + .068, 3.3, 10.8)), B(.97, 1, -1, 10.8)], m: [3.7, 7.2, 10.7], foot: [0, 1] },
  cafe: { id: 193131591, y: 272.8, e: [[177.4, -152.3], [178.9, -144.7]], top: 13.8, v: [[-2, 13.8, 'plaster', LIME]], b: [[.55, .95, 6.5], [.55, .95, 9.7]],
    h: [[.15, .1, 1.05, 2.5, 'D', WOOD], [.42, .1, 1, 2.5, 'D', '#3a2c22'], [.7, .1, 1, 2.5, 'D', '#3a2c22'], [.25, 3.9, 1.05, 1.6, 'w', WHITE], [.74, 3.9, 1.05, 1.6, 'w', WHITE], [.25, 7, 1.05, 1.6, 'w', WHITE], [.74, 6.6, 1.05, 2.3, 'f', WHITE], [.25, 10.2, 1.05, 1.6, 'w', WHITE], [.74, 9.8, 1.05, 2.3, 'f', WHITE]], foot: [0, 1] },
  green: { id: 193131590, y: 272.5, e: [[179.9, -138.9], [173.3, -137.5]], top: 11.6, v: [[-2, 12, 'ashlar', TAN]], b: [], g: [[.03, .97, 9, 11.4, WHITE]],
    h: [...row([.2, .5, .8], .1, 1.3, 2.6, 'D', GREEN), ...row([.2, .5, .8], 3.75, .95, 1.5, 'w', WHITE), ...row([.2, .5, .8], 6.3, .95, 2.2, 'f', WHITE)], m: [3.05, 5.85], rail: 1 },
  bar: { id: 193124509, y: 271.4, e: [[164.6, -142.2], [164, -154]], top: 11.6, v: [[-2, 11.6, 'plaster', LIME]], b: [],
    h: [[.12, .9, 1, 1.9, 'N', DARK], [.37, 0, 1.1, 2.8, 'D', '#2a2d2f'], [.63, .9, 1, 1.9, 'N', DARK], [.88, 0, 1.1, 2.8, 'D', '#2a2d2f'], ...row([.12, .37, .63, .88], 3.9, 1, 2.3, 'f', WHITE), ...row([.12, .37, .63, .88], 7, 1, 2.3, 'f', WHITE), ...row([.25, .75], 9.9, .9, 1.1, 'w', WHITE)], foot: [0, 1], pipe: .97 },
};
// Strip of stone laid on the plaster of a front, cut round the openings it holds: (from, to, bottom, top, material, thickness, colour)
export function strips(g, holes) {
  const L = g.length, doors = holes.map(([u, v, w, h]) => [u * L - w / 2 - .16, u * L + w / 2 + .16, v - .16, v + h + .16]);
  return (a, b, v0, v1, mat, out, col) => { const at = doors.filter(d => d[1] > a + .02 && d[0] < b - .02 && d[3] > v0 && d[2] < v1), us = [a, b, ...at.flatMap(d => [d[0], d[1]])].filter(u => u >= a && u <= b).sort((p, q) => p - q);
      for (let j = 1; j < us.length; j++) { const [p, q] = [us[j - 1], us[j]]; if (q - p < .03) continue; let v = v0; for (const d of at.filter(d => d[0] < (p + q) / 2 && d[1] > (p + q) / 2).sort((x, y) => x[2] - y[2])) { if (d[2] > v + .02) g.box(mat, p, v, 0, q, d[2], out, col, ''); v = Math.max(v, d[3]); } if (v < v1 - .02) g.box(mat, p, v, 0, q, v1, out, col, ''); } };
}
export function planRowAgros(W) { planFronts(W, F); }
export function rowAgros(B, K, W, c) {
  K.c = c; const f = {};
  Object.entries(F).forEach(([n, { foot, cast, arch, m, s, rail, ...k }], i) => {
    const g = f[n] = front(B, K, W, c, k, 5400 + i), L = g.length;
    const strip = strips(g, k.h);
    for (const [a, b, v0, v1] of s || []) strip(a * L, b * L, v0, v1, 'ashlar', .02, GRAN);
    for (const v of m || []) strip(0, L, v, v + .2, 'trim', .06, GRAN);
    if (foot) strip(foot[0] * L, foot[1] * L, -1.5, .85, 'ashlar', .015, FOOT);
    // Low arch: two stone corners that close the upper edge of a straight opening
    if (arch) for (const [u, v, w, h] of k.h.slice(0, 3)) { const x = u * L, top = v + h, r = .26; for (const q of [-1, 1]) { const P = [[x + q * w / 2, top], [x + q * w / 2, top - r]]; for (let j = 0; j <= 6; j++) { const t = 1 - j / 6; P.push([x + q * w / 2 * t, top - r * t * t]); } if (q > 0) P.reverse(); B.poly('trim', P.map(p => g.p(...p, -.06)), P, GRAN, g.n); } }
    // Cast balconies: a shallow moulded slab and a dense pattern of loops between two rails
    for (const [a, b] of cast || []) { const v = k.h[3][1] - .1, u0 = a * L, u1 = b * L, D = .62, T = v + 1.02;
      for (const [o, y0, y1] of [[D + .06, -.1, 0], [D - .04, -.2, -.1], [D - .2, -.32, -.2]]) g.box('trim', u0 - .05, v + y0, 0, u1 + .05, v + y1, o, GRAN, '');
      const bar = (p, q, r = .012) => K.rod(g, p, q, r, 'iron', 4, IRON), run = (P, Q) => { const len = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = Math.max(2, Math.round(len / .2)), at = (t, y) => [P[0] + (Q[0] - P[0]) * t, y, P[1] + (Q[1] - P[1]) * t]; for (const y of [.05, .2, 1]) bar(at(0, v + y), at(1, v + y), y === 1 ? .022 : .014); for (let j = 0; j <= n; j++) bar(at(j / n, v), at(j / n, T)); for (let j = 0; j < n; j++) { const o = (x, y) => at((j + .5 + x) / n, v + y); let was = o(0, .24); for (let e = 1; e <= 12; e++) { const t = e / 12 * Math.PI * 2, now = o(.42 * Math.sin(t) * (1 - .35 * Math.cos(t)), .58 - .34 * Math.cos(t)); bar(was, now, .01); was = now; } bar(o(-.45, .06), o(.45, .19), .008); bar(o(.45, .06), o(-.45, .19), .008); } };
      run([u0, .05], [u0, D]); run([u0, D], [u1, D]); run([u1, D], [u1, .05]); }
    if (rail) for (const u of [.2, .5, .8]) for (let j = 0; j <= 8; j++) { const x = u * L - .5 + j / 8; K.rod(g, [x, 6.3, .05], [x, 7.15, .05], .01, 'iron', 4, IRON); if (!j) for (const y of [6.35, 7.15]) K.rod(g, [x, y, .05], [x + 1, y, .05], .014, 'iron', 4, IRON); }
  });
  // Green panel under the gallery of the granite house, and the blue arrow at its corner
  { const g = f.green, L = g.length; g.box('paint', .03 * L, 9, .6, .97 * L, 9.85, .72, lin('#1b5a49'), ''); const q = (r, w, col) => { const P = Array.from({ length: 24 }, (_, i) => [L - .45 + Math.cos(i * Math.PI / 12) * r, 2.95 + Math.sin(i * Math.PI / 12) * r]); B.poly('paint', P.map(p => g.p(...p, w)), P, col, g.n); }; q(.3, .1, lin('#e8e8e6')); q(.28, .105, lin('#1c5fa8')); const u = L - .45; g.box('paint', u - .17, 2.92, .1, u + .06, 2.98, .115, lin('#eeeeec'), ''); const P = [[u + .04, 2.83], [u + .19, 2.95], [u + .04, 3.07]]; B.poly('paint', P.map(p => g.p(...p, .115)), P, lin('#eeeeec'), g.n); }
  // Street plates: red letters on pale stone
  const plate = (g, u, v, lines) => { const h = .13; g.box('trim', u, v, 0, u + 1.15, v + .2 + lines.length * .2, .035, lin('#c9bba5', .2), ''); lines.forEach((t, i) => text(K, g, t, u + .1, v + .1 + (lines.length - 1 - i) * .2, h, { w: .04, r: .008, c: lin('#9a3526') })); };
  plate(f.shop, .55, 3.45, ['PRAZA DE', 'SAN MIGUEL', 'DOS AGROS']);
  // Hanging signs: the café's pale one, and the dark upright one of the bar
  const hang = (g, u, v, w, h, col, t, ink, up) => { const s = g.shift(u, v, .12).turn(Math.PI / 2); s.box('paint', -w / 2 - .5, 0, -.05, w / 2 - .5, h, .05, lin(col), ''); for (const side of [s.shift(-.5, 0, .05), s.shift(-.5, 0, -.05).turn(Math.PI)]) { const e = up ? Object.assign(Object.create(side), { p: (x, y, z) => side.p(.13 - y, .12 + x, z) }) : side; t.forEach((l, i) => text(K, e, l, up ? 0 : -w / 2 + .08, up ? 0 : h - .28 - i * .26, up ? .2 : .17, { w: .01, r: .012, c: lin(ink) })); } };
  hang(f.cafe, 7, 3.5, 1, .62, '#e7e3da', ['CAFE-BAR'], '#a3271f'); hang(f.bar, 11, 4.3, .5, 1.75, '#1b2a26', ['ATLANTICO'], '#d8b84a', 1);
  lantern(f.shopWest, K, f.shopWest.length - .25, 3.9);
}
