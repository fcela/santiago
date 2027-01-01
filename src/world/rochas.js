// San Lázaro, what was left between the shopping centre of As Cancelas and O Muíño, from street panoramas of August 2026 (Mapillary) and the aerial picture of the IGN:
// the retaining wall of large boulders between the two levels of the street, with its railing, shrubs, stair and bus shelter; the sides of the houses on the south pavement,
// the shed beside the chapel, the café tent, the houses behind the small square, the maroon porch of the blue shops and the bed of grasses opposite. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { evergreen } from './dressing.js';
import { random } from './houses.js';
import { text } from './lettering.js';
import { shelter } from './small.js';
import { planTerrace, terrace } from './terrace.js';
import { tuft } from './muinastrip.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, mix = (a, b, t) => a + (b - a) * t, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const WHITE = '#e3e2dc', CEMENT = '#a09a8f', GREEN = '#2f4a3c', blank = (x, z, c, o = {}) => [x, z, 0, c, { g: 2.9, G: '', U: [], ...o }];
// Three stretches: the small square with the chapel, the wall, and A Lavacolla road
const T = {
  // Shed beside the chapel: sheet metal door with a translucent upper part
  420895815: [[2121.7, -664.5, 4, '#a59c88', { g: 3.9, G: 'G.42:3.9#6b6f67', U: [] }], blank(2117.2, -655, '#968d7c', { g: 3.9 })],
  // Small square: back of the orange house, houses behind it, low house beside the rubble barn
  1270424712: [2064.9, -707, 5, '#d9d7cf', { g: 2.6, t: '#a7a195', G: 'D.3:.95#3b3e3c W.72:.85', U: ['w2:.85'], at: [[.28, .74]] }],
  1177231359: [2078.7, -703.9, 3.3, '#8d8370', { m: 'rubble', g: 3.2, t: 's', f: GREEN, G: `W.3:.9 D.72:1${GREEN}`, U: [] }],
  1177231363: [2043.9, -711.5, 3, '#857a69', { m: 'rubble', g: 2.9, t: 's', G: 'D.5:1.1#4b2f26', U: [] }],
  // Glazed end of the block behind the houses with shops
  420895856: [[2034.4, -655.2, 10, '#d5d5cf', { g: 3.4, gc: '#8c8f8f', G: 'W.25:1.6 D.7:1.2#40474a', U: ['0', '0'], y: [[.02, .98, 0, 1, '#dfe6e8', .3]] }], [2022.9, -646.4, 0, '#d5d5cf', { g: 3.4, G: 'W.15:1.4 W.4:1.4 W.65:1.4 W.9:1.4', U: ['w6:1.3', 'w6:1.3'] }]],
  420895803: [[1957.6, -690, 3.4, '#857d71', { g: 3.3, G: '', U: [] }], blank(1967.8, -687.5, '#857d71', { g: 3.3 }), blank(1971.6, -682.7, '#8a8277', { g: 3.3 })],
  // House behind the tent: three storeys and an attic
  420895802: [[2223.4, -644.4, 0, '#c6c6c2', { g: 2.9, f: '#ecebe6', G: 'V.18:1.1#e3e2dd V.5:1.1#e3e2dd V.82:1.1#e3e2dd', U: ['w3:1.05', 'w3:1.05', 'w1:1.3'], a: [[0, 1, 8.65, 8.85, '#9b9791']] }], [2226.3, -635.4, 0, '#c6c6c2', { g: 2.9, f: '#ecebe6', G: 'W.15:1.1 D.4:1.1#6a6e70 W.65:1.1 W.88:1.1', U: ['w4:1.05', 'w4:1.05', '0'] }]],
  420895909: [2196.2, -641, 3.2, '#e0ded7', { g: 3.1, G: 'W.7:.9', U: [] }], 1177326864: [2190.1, -642.7, 2.8, '#e0ded7', { g: 2.7, G: '', U: [] }]
}, ABOVE = {
  // Tower block at the corner of the side street, four glazed bays one over the other above the garage
  130069159: [[1937.3, -757.2, 14.6, '#a79f92', { g: 2.9, gc: '#8d867b', f: WHITE, G: 'G.34:3#77736b', U: ['w1:.8', 'w1:.8', 'w1:.8', 'w1:.8'], at: [[.84], [.84], [.84], [.84]], y: [[.1, .6, 0, 3, WHITE, .5]] }], [1941.5, -764.7, 0, '#b5aea1', { g: 2.9, f: WHITE, G: 'W.2:1 W.6:1', U: ['w3:1', 'w3:1', 'w3:1', 'w3:1'] }]],
  // House above the boulder wall: gable clad in corrugated sheets, ochre front
  762668664: [[1790.4, -790.5, 0, '#b9ae98', { g: 2.9, G: '', U: [] }], [1795.6, -788.8, 0, '#cbb072', { g: 2.9, f: '#4b443b', G: '', U: ['w2:.9'], at: [[.3, .72]] }]]
}, EAST = {
  // Behind the trees of A Lavacolla road: brick-coloured house, orange house, white house
  878857329: [2968.5, -631, 6.3, '#b39373', { g: 3, f: WHITE, t: '#c9b296', G: 'd.1:1.3#e3ddd2 G.26:2.2#dfcfc4 W.45:.9 W.68:1.1 W.88:1.1', U: ['w3:1.4'], at: [[.25, .68, .88]] }],
  1120876234: [2961.6, -626.5, 6, '#c08a50', { g: 3, f: WHITE, G: 'D.3:1#6a4a32 W.75:.9', U: ['w1:1'] }],
  1120876235: [[2957.3, -625.4, 3.3, WHITE, { g: 3.2, G: '', U: [] }], blank(2956.1, -619.7, WHITE, { g: 3.2 })],
  // Workshop at the end of its yard
  1112792387: [[2895.6, -687.3, 4, '#d3d4d0', { g: 3.9, G: 'F.3:2.1#a7bdb8', U: [], n: [[.32, .8, 2.75, 3.55, '#54575d']] }], blank(2889.8, -696.7, '#d3d4d0', { g: 3.9 })]
};
// Sides of houses whose street fronts are in other tables
const SIDES = {
  420895795: blank(1938.5, -701.8, '#a79d90', { g: 2.9 }), 1177326857: blank(1931.4, -710.7, '#a19a8d'),
  1177326822: [blank(1965.8, -702, CEMENT, { a: [[.1, 1, .5, 2.5, '#a3a29d']] }), blank(1964, -693.2, CEMENT)],
  1177326820: [1999.5, -692.4, 0, '#e3e2de', { g: 2.9, f: '#4f2c24', G: 'W.72:.5', U: ['w1:.5'], at: [[.45]], p: [1.9, '#a9a78f'] }],
  420895813: blank(2017.5, -687.1, '#a8a49b', { a: [[.35, .8, .3, 1.9, '#c4c0b6']] }), 1177326863: blank(2223.3, -653, '#b6bbb2', { a: [[0, 1, 0, 2.3, '#7ba58c']] })
};
// Boulder wall: foot [x, z], level below it, level above it
const LINE = [[1680, -799.6, 289.25, 289.6], [1700, -795.2, 288.75, 289.75], [1714, -792, 288.3, 289.9], [1728, -788.6, 287.95, 290], [1743, -785, 287.85, 290.25], [1760, -781, 287.55, 290.4], [1772, -778.1, 287.35, 290.4], [1789, -774, 287, 290.35], [1800, -771.2, 286.95, 290.3], [1806.6, -768.6, 286.95, 290]];
const place = (x, z) => { let m = null; for (let i = 1; i < LINE.length; i++) { const p = LINE[i - 1], q = LINE[i], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), t = ((x - p[0]) * dx + (z - p[1]) * dz) / l / l, k = Math.max(0, Math.min(1, t)), e = Math.hypot(x - p[0] - dx * k, z - p[1] - dz * k), off = Math.max(0, (t < 0 && i === 1 ? -t : t > 1 && i === LINE.length - 1 ? t - 1 : 0) * l); if (!m || e < m.e) m = { e, off, d: ((z - p[1]) * dx - (x - p[0]) * dz) / l, low: mix(p[2], q[2], k), up: mix(p[3], q[3], k) }; } return m; };
// Shrubs rooted in the wall: x, z, half width, height, metres above the pavement
const SHRUBS = [[1737.6, -785.5, 1.5, 3.1, .5], [1741.2, -785.6, .8, 1.5, 1.7], [1752, -782.1, 1.9, 3.3, .2], [1763, -780.2, 1.2, 1.9, 1.6], [1767.5, -779, .9, 1.2, 1.9], [1774.6, -776.7, 1.3, 2.4, .8], [1779.4, -775.6, .7, 1.1, 0], [1783.2, -774.7, 1.9, 3.4, .1], [1788.4, -774.2, 1.2, 1.7, 1.7], [1793, -773.3, .6, .9, 2.5], [1719, -790.3, .8, 1.1, .2]];
const TREES = [[1776.5, -793.5, 8.5, 0, 4.8], [1748.6, -798, 5, 0, 2.4], [1758, -795.8, 3.6, 0, 1.9], [1768.5, -798, 4.6, 0, 2.2], [1729.8, -814, 5, 0, 2], [1746.8, -818, 5, 0, 2], [1738.6, -822, 4.5, 0, 1.6], [1750, -812, 4, 0, 1.4], [1757.8, -808.5, 4, 0, 1.5], [1765.4, -811.5, 4.6, 0, 1.8]];
const STAIR = [[1798.2, -769.7], [1806.4, -767]], STOP = { id: 2, r: [[1784.6, -773.1, 1788.4, -772.2, 1788.05, -770.7, 1784.25, -771.6]] }, HEDGE = [[1932.3, -714.3], [1940, -712.2]], GONE = 1275281567;
const TENT = [[2223.9, -656.9], [2229.6, -656.1], [2228.8, -648], [2222.9, -649.2]];
const offset = (a, b) => { const P = LINE.map((p, i) => { const q = LINE[Math.max(0, i - 1)], r = LINE[Math.min(LINE.length - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [p, [-(r[1] - q[1]) / l, (r[0] - q[0]) / l]]; }), at = d => P.map(([p, n]) => [p[0] + n[0] * d, p[1] + n[1] * d]); return [...at(a), ...at(b).reverse()].flat(); };
export function rochasSurface(fill) {
  fill([offset(.2, 1.1)], 'grass'); fill([offset(.9, 3.5)], 'concrete'); fill([offset(-.5, -2.6)], 'concrete');
  fill([[1958, -711.2, 1965, -710.6, 1974, -709.6, 1979, -703.6, 1978, -698, 1976.4, -694, 1972.5, -680, 1963.8, -688, 1965, -697.6]], 'flag'); fill([[1924, -720.6, 1950, -713.6, 1950, -710, 1941, -711.6, 1930.5, -714.6, 1924, -716.6]], 'flag');
}
export function planRochas(W) {
  W.cuts.push({ fine: 10, b: [1676, -816, 1808, -752], f: (x, z, h) => { const s = place(x, z); if (s.e > 16 || s.off > 6) return h; const y = s.d > -.85 ? mix(s.low, h, ease((s.d - 3.5) / 6)) : mix(s.up, h, ease((-s.d - 8.5) / 5)); return mix(y, h, ease(s.off / 6)); } });
  W.buildings = W.buildings.filter(b => b.id !== GONE); for (const t of [T, ABOVE, EAST, SIDES]) planTerrace(W, t); for (const b of W.buildings) if (b.id === 1235199731 || b.id === 1274948609) b.done = 1;
  { const b = W.buildings.find(b => b.id === 762668664), up = 1.5 / .44, a = [1790.4, -790.55], c = [1795.65, -793.85]; b.roof = { v: [1788, -794.1, 0, 1792.8, -787, 0, 1798.4, -790.5, 0, 1792.9, -797.2, 0, ...a, up, ...c, up], p: [[1, 2, 5, 4], [3, 0, 4, 5]] }; }
  W.barriers = W.barriers.filter(b => !(b.k === 'retaining_wall' && Math.hypot(b.p[0] - 1680.15, b.p[1] + 800.15) < .1)); const rail = offset(-1.2, 0).slice(0, LINE.length * 2); W.barriers.push({ k: 'fence', h: 1, p: rail }, { k: 'hedge', tall: 2.6, d: .75, c: '#4a6428', p: HEDGE.flat() });
  for (let i = 1; i < LINE.length; i++) { const p = LINE[i - 1], q = LINE[i], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .4); for (let k = 0; k <= n; k++) W.disc(mix(p[0], q[0], k / n), mix(p[1], q[1], k / n), .4); }
  for (let k = 0; k <= 20; k++) W.disc(mix(STAIR[0][0], STAIR[1][0], k / 20), mix(STAIR[0][1], STAIR[1][1], k / 20), .6); for (let k = 0; k <= 10; k++) W.disc(mix(1784.6, 1788.4, k / 10), mix(-772.6, -771.7, k / 10), .5);
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 2181, t[1] + 652) > 9 && !TREES.some(q => Math.hypot(q[0] - t[0], q[1] - t[1]) < 3)); W.trees.push(...TREES);
  for (let k = 0; k <= 10; k++) for (let j = 0; j < 2; j++) { const [p, q] = j ? [TENT[1], TENT[2]] : [TENT[0], TENT[1]]; W.disc(mix(p[0], q[0], k / 10), mix(p[1], q[1], k / 10), .35); }
}
const TONES = ['#8a6a46', '#775538', '#95774c', '#6b5f4c', '#a68b5c', '#836b4e', '#6f4a30', '#8c7a5c', '#7a5b3c'];
// Dry wall of boulders along [a, b]: stones with cut corners that bulge out of a dark joint; low and high give the two edges at the share t of the length.
function boulders(B, R, a, b, low, high, out = 0, back = 1.15) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, 0, (b[1] - a[1]) / L], n = [-t[2], 0, t[0]], P = (u, y, w) => [a[0] + t[0] * u + n[0] * (w + out), y, a[1] + t[2] * u + n[2] * (w + out)], rows = Math.max(1, Math.round(Math.max(high(0) - low(0), high(1) - low(1)) / .62)), wave = Array.from({ length: rows + 1 }, () => [R() * 6, .5 + R() * .6]);
  const line = (r, u) => mix(low(u / L), high(u / L), r / rows) + (r && r < rows ? Math.sin(u * wave[r][1] + wave[r][0]) * .12 : 0), JOINT = lin('#3b3024');
  for (let u = 0; u < L; u += 2) { const e = Math.min(L, u + 2); B.poly('fine', [P(u, low(u / L) - .5, 0), P(e, low(e / L) - .5, 0), P(e, high(e / L), 0), P(u, high(u / L), 0)], [[u, 0], [e, 0], [e, 3], [u, 3]], JOINT, n); B.poly('fine', [P(u, high(u / L), .12), P(e, high(e / L), .12), P(e, high(e / L), -back), P(u, high(u / L), -back)], [[u, 0], [e, 0], [e, .6], [u, .6]], lin('#7d7466'), [0, 1, 0]); }
  for (let r = 0; r < rows; r++) for (let u = -R() * .6; u < L - .1;) {
    const w = .55 + R() ** 1.4 * 1.15, u0 = Math.max(0, u) + .012, u1 = Math.min(L, u + w) - .012; u += w; if (u1 - u0 < .2 || Math.min(high(u0 / L) - low(u0 / L), high(u1 / L) - low(u1 / L)) < .22 * rows) continue; const y0 = q => line(r, q) + (r ? .012 : -.3), y1 = q => line(r + 1, q) - .012, deep = .08 + R() * .13, C = lin(TONES[R() * TONES.length | 0]).map((v, i) => i < 3 ? v * (.75 + R() * .45) : R()), h = y1((u0 + u1) / 2) - y0((u0 + u1) / 2), j = () => (R() - .5) * .07, k4 = Array.from({ length: 8 }, () => .03 + R() ** 2 * .2);
    const ring = [[u0 + k4[0], 0], [u1 - k4[1], 0], [u1, k4[2] / h], [u1, 1 - k4[3] / h], [u1 - k4[4], 1], [u0 + k4[5], 1], [u0, 1 - k4[6] / h], [u0, k4[7] / h]].map(([q, s]) => [q + j(), mix(y0(q), y1(q), s) + j() * .6]), mu = (u0 + u1) / 2, my = mix(y0(mu), y1(mu), .5), inner = ring.map(([q, y]) => [mix(mu, q, .84), mix(my, y, .82), deep * (.8 + R() * .4)]);
    for (let i = 0; i < 8; i++) { const k = (i + 1) % 8, p = ring[i], q = ring[k], s = inner[i], e = inner[k]; B.poly('fine', [P(...p, .01), P(...q, .01), P(...e), P(...s)], [p, q, e, s].map(v => [v[0], v[1]]), C); }
    const top = [mu + j(), my + j(), deep * 1.12]; for (let i = 0; i < 8; i++) { const k = (i + 1) % 8; B.poly('fine', [P(...inner[i]), P(...inner[k]), P(...top)], [inner[i], inner[k], top].map(v => [v[0], v[1]]), C); }
  }
}
// Stiff fabric hood over a door or window: a quarter of a dome in gores with white piping and a scalloped edge
function hood(K, f, m, w, v, h, d, word) {
  const B = f.B, N = 12, M = 6, C = lin('#1b1c1e', .6), P = (i, j) => { const a = Math.PI * i / N, e = Math.PI / 2 * j / M, r = Math.cos(e); return f.p(m - Math.cos(a) * r * w / 2, v + Math.sin(e) * h, .03 + Math.sin(a) * r * d); };
  for (let i = 0; i < N; i++) { for (let j = 0; j < M; j++) B.poly('paint', [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [[0, 0], [1, 0], [1, 1], [0, 1]], C); const a = P(i, 0), b = P(i + 1, 0), q = [(a[0] + b[0]) / 2, a[1] - .17, (a[2] + b[2]) / 2], e = [a[0], a[1] - .1, a[2]], g = [b[0], b[1] - .1, b[2]]; B.poly('paint', [e, q, g, b, a], [[0, 0], [.5, 0], [1, 0], [1, 1], [0, 1]], C); }
  for (let i = 2; i < N; i += 2) for (let j = 0; j < M; j++) { const a = P(i, j), b = P(i, j + 1), o = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]), q = p => p.map((x, k) => x + [f.n[0], .3, f.n[2]][k] * .012); K.rod(o, q(a), q(b), .012, 'paint', 4, lin('#e8e6df')); }
  text(K, f, word, m - word.length * .036, v + .07, .092, { w: d * .97 + .05, r: .01, c: lin('#eceae4') });
}
export function rochas(B, K, W, c) {
  terrace(B, K, W, c, ABOVE); const R = random(1764), g = (x, z) => W.ground(x, z);
  for (let i = 1; i < LINE.length; i++) { const p = LINE[i - 1], q = LINE[i]; boulders(B, R, p, q, t => mix(p[2], q[2], t), t => mix(p[3], q[3], t) + .15); }
  for (const [x, z, r, h, up] of SHRUBS) { const s = place(x, z); evergreen(B, x, s.low + up, z, r, h, lin(['#5d7030', '#4f6a2c', '#6a7838'][R() * 3 | 0])); }
  { // Stair against the wall, rising towards the concrete wall, with a railing
    const [p, q] = STAIR, f = Frame.wall(B, ...p, ...q, 286.95), l = f.length, n = 19, H = 290 - 286.95; boulders(B, R, p, q, () => 286.95, t => 286.95 + Math.max(.1, t * H - .1), .55, .3);
    for (let i = 0; i < n; i++) { const u = l * i / n, v = H * (i + 1) / n; f.box('trim', u, v - .5, -.8, u + l / n + .03, v, .62, lin('#8d867a'), ''); } for (let i = 0; i <= 42; i++) { const u = l * i / 42, v = H * i / 42; f.box('iron', u - .009, v, .5, u + .009, v + 1, .518, lin('#3a3f41'), ''); } for (const e of [.12, 1]) K.rod(f, [0, e, .51], [l, H + e, .51], .02, 'iron', 6, lin('#3a3f41')); }
  shelter(B, STOP, W);
  { // Gable of the house above the wall, clad in sheets of three colours
    const b = W.buildings.find(b => b.id === 762668664), y = b.y + b.h; for (const [p, q, i] of [[[1788, -794.1], [1792.8, -787], 1], [[1798.4, -790.5], [1792.9, -797.2], 0]]) { const f = Frame.wall(B, ...p, ...q, y), l = f.length; B.poly('plaster', [f.p(0, 0, 0), f.p(l, 0, 0), f.p(l / 2, 1.5, 0)], [[0, 0], [l, 0], [l / 2, 1.5]], lin('#b9ae98'), f.n); if (i) { for (let u = 0; u < l; u += .3) { const r = u > l * .4 && u < l * .62, s = .9 + R() * .15, C = lin(r ? '#7d2f2a' : u > l * .62 ? '#c2a05a' : '#bdb39f').map((v, k) => k < 3 ? v * s : .5), up = 1.5 * (1 - Math.abs(u + .15 - l / 2) / (l / 2)); f.box('metal', u, r ? -2.6 : -5.2, 0, u + .24, Math.max(-.1, up - .08), .04, C, 'd'); } } } }
}
// Around the chapel of San Lázaro
export function rochasChapel(B, K, W, c) {
  terrace(B, K, W, c, T); terrace(B, K, W, c, SIDES);
  const R = random(2120), g = (x, z) => W.ground(x, z);
  { // Rust-brown corrugated sheets over the side of the tall house
    const f = Frame.wall(B, 1940.1, -712.6, 1936.9, -691, g(1940.1, -712.6)), l = f.length, H = W.buildings.find(b => b.id === 420895795); const top = H.y + H.h - f.o[1]; for (let u = 1.2; u < l; u += .19) { const s = .75 + R() * .4, C = lin('#5d4a3f').map((v, i) => i < 3 ? v * s : .4); f.box('metal', u, .4, 0, u + .11, top, .06, C, 'd'); f.box('metal', u + .11, .4, 0, u + .19, top, .03, C.map((v, i) => i < 3 ? v * .7 : v), 'd'); } for (const v of [2.6, 5]) f.box('wood', 1.2, v, .03, l, v + .05, .066, lin('#3f332c'), ''); }
  { const f = Frame.wall(B, 2223.8, -656.9, 2215.6, -658, g(2219.7, -657.8)), l = f.length; for (const [m, word] of [[.24, 'ALVARELLOS'], [.54, 'PELUQUERIA'], [.8, 'ESTETICA']]) hood(K, f, m * l, 1.75, 2.42, .78, .8, word); }
  { // Café tent: fabric roof on posts, planters with a raised edge along the pavement, tables
    const y = Math.max(...TENT.map(p => g(...p))), P = (p, h) => [p[0], y + h, p[1]], m = TENT.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]), CLOTH = lin('#b3ab9c', .4), EDGE = lin('#7c4b3d', .4);
    for (let i = 0; i < 4; i++) { const a = TENT[i], b = TENT[(i + 1) % 4], q = [P(a, 2.75), P(m, 3.75), P(b, 2.75)]; B.poly('paint', q, [[0, 0], [.5, 1], [1, 0]], CLOTH); B.poly('paint', [...q].reverse(), [[0, 0], [.5, 1], [1, 0]], CLOTH.map(v => v * .7)); const f = Frame.wall(B, ...b, ...a, y), l = f.length, n = Math.round(l / .3); for (let k = 0; k < n; k++) { const u = l * k / n, e = l * (k + 1) / n; f.box('paint', u, 2.5 - (k % 2) * .05, 0, e, 2.78, .03, EDGE, ''); } f.box('metal', 0, -.2, -.06, .07, 2.75, .01, lin('#3d3a37'), ''); }
    const f = Frame.wall(B, ...TENT[1], ...TENT[0], y), l = f.length; for (const [a, b] of [[.15, 2.5], [3.3, l - .15]]) { f.box('paint', a, -.2, -.5, b, .55, -.05, lin('#dcdbd6'), ''); f.box('paint', a - .04, .5, -.54, b + .04, .58, -.01, lin('#e6e5e0'), ''); for (let u = a + .35; u < b - .2; u += .5) { const o = f.p(u, .5, -.27); evergreen(B, o[0], o[1], o[2], .24, .42, lin(R() < .5 ? '#64804a' : '#4d6c3a')); } }
    for (const [u, w] of [[1.3, -2.2], [3.8, -2], [1.5, -5], [4, -4.8]]) { const o = f.shift(u, 0, w); o.lathe('metal', [[.24, 0], [.22, .03], [.03, .06], [.03, .72], [.38, .73], [.38, .76], [0, .76]], 0, 0, 0, 14, lin('#8c7a63')); for (const s of [-1, 1]) { o.box('wood', s * .75 - .2, .42, -.2, s * .75 + .2, .46, .2, lin('#5a4636'), ''); o.box('wood', s * .95 - .02, .46, -.2, s * .95 + .02, .88, .2, lin('#5a4636'), ''); for (const [a, b] of [[-.17, -.17], [.17, -.17], [.17, .17], [-.17, .17]]) o.box('wood', s * .75 + a - .015, 0, b - .015, s * .75 + a + .015, .42, b + .015, lin('#3f332a'), ''); } } }
  car(B, 2119.4, -667.4, -.05, R, W, 'van', '#1f3a33');
}
// Blue shops and the bed opposite
export function rochasShops(B, K, W) {
  const R = random(2560), g = (x, z) => W.ground(x, z);
  { // Porch of the blue shops: flat grey roof with a maroon edge on maroon posts
    const MAROON = lin('#6a2733', .5), pts = [[2647.1, -618.4], [2646.6, -625], [2600.9, -623.2], [2599.4, -616.7]], y = 283.6, a = pts.map(p => [p[0], y + .55, p[1]]), b = pts.map(p => [p[0], y, p[1]]); B.poly('fine', [a[3], a[0], a[1], a[2]], pts.map(p => [p[0], p[1]]), lin('#8d8c86'), [0, 1, 0]); B.poly('paint', [b[2], b[1], b[0], b[3]], [[0, 0], [1, 0], [1, 1], [0, 1]], MAROON, [0, -1, 0]);
    for (const [p, q] of [[pts[3], pts[0]], [pts[0], pts[1]], [pts[2], pts[3]]]) { const f = Frame.wall(B, ...p, ...q, y); f.box('paint', 0, 0, -.05, f.length, .58, .02, MAROON, ''); } for (const x of [2602, 2608, 2614, 2633, 2639.5, 2646.4]) for (const z of x > 2646 ? [-618.9, -623.9] : [-618]) { const v = g(x, z); new Frame(B, [x, v, z], [1, 0, 0], [0, 0, 1]).box('paint', -.14, -.3, -.14, .14, y - v, .14, MAROON, ''); } }
  // Tall grasses and low shrubs in the bed
  for (const [x, z, h] of [[2502, -651.6, 1], [2504.6, -652, 1.2], [2507.4, -651.5, .9], [2510.5, -651.9, 1.2], [2513.4, -651.6, 1], [2516.2, -652, 1.3], [2519, -651.5, 1.1], [2524.2, -652, 1.5], [2525.8, -651.5, 1.4], [2527.5, -652.2, 1.5], [2529, -651.6, 1.3], [2530.6, -652, 1]]) tuft(B, K, W, R, x, z, h, ['#b59f6c', '#a08a58', '#8d9a52', '#c7b689']);
}
export const rochasEast = (B, K, W, c) => terrace(B, K, W, c, EAST);
