// Rúa da Acibechería nos. 2, 4 and 6, on both sides of the mouth of Rúa da Troia, the three houses on arches between no. 2 and the town hall of the eighteenth century, and the long block opposite, from a walk of February 2019 on Mapillary with a picture every seventy centimetres. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { balcony, railing, sides } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#e9e8e3', BLACK = '#1c1e20', TEAL = '#4f8080', WARM = '#a2947a', GREY = '#968c7a';
const T = {
  193131587: [213.2, -73.3, 0, WARM, { g: 3.3, m: 'ashlar', G: `R.24:1.75${WHITE} O.7:1.75${WHITE}`, U: ['w2:1', 'r2:1.1', 'w2:1'], at: [[.24, .7], [.24, .7], [.24, .7]], t: 's', f: WHITE, w: [[.09, .39, 2.62, '#e4e1d8', .55]] }],
  193131589: [207.2, -73.4, 0, GREY, { g: 3.1, m: 'ashlar', G: `B.34:1.7${BLACK} R.8:1.15${BLACK}`, U: ['w2:.85', 'r2:1.1', 'r2:1.05', 'r2:1.05'], at: [[.3, .7], [.27, .73], [.27, .73], [.27, .73]], t: 's', f: WHITE, w: [[.13, .55, 2.55, '#77817c', .5]] }],
  193126900: [198.5, -73.3, 0, WARM, { g: 3.2, m: 'ashlar', G: `S.3:1.5${WHITE} O.78:1.35${BLACK}`, U: ['w2:.9', 'r2:.95', 'r2:.95'], t: 's', f: '#38605c' }],
  // Three houses with one stone arch each and a covered passage behind
  193316498: [[222, -69.1, 0, WARM, { g: 4.3, m: 'ashlar', G: `D.3:1.3${BLACK} R.72:1.6${BLACK}`, P: { at: [[.5, 3.5]], d: 2.7, s: 1.9, c: '#8d8371', open: [1, 1] }, U: ['rrr:.95', 'rrr:.95'], t: 's', f: WHITE }], [216.8, -80.3, 0, WARM, { g: 4.3, m: 'ashlar', G: 'H.938:1.7', U: ['w5:.95', 'w5:.95'], t: 's', f: WHITE }]],
  193316523: [227.3, -68.3, 0, WARM, { g: 4.4, m: 'ashlar', G: `R.3:1.5${BLACK} D.7:1.1${BLACK}`, P: { at: [[.52, 3.3]], d: 2.7, s: 1.95, c: '#8d8371', open: [1, 1] }, U: ['w2:.95', 'r2:1', 'r2:1.05', '0'], at: [[.27, .7], [.27, .72]], y: [[.03, .97, 3, 3, WHITE, .5]], t: 's', f: WHITE }],
  193316518: [232.3, -67.5, 0, '#ab9a7c', { g: 5, m: 'ashlar', G: `S.27:1.3${BLACK} D.7:1.5${BLACK}`, P: { at: [[.54, 3.9]], d: 2.7, s: 2, c: '#8d8371', open: [1, 1] }, U: ['r1:1.25', 'r1:1.2', 'r1:1.2', 'w3:.9'], t: 's', f: WHITE }],
  // South side: five and two rows of tall white windows over the shops
  193133638: [227, -60.7, 0, GREY, { g: 3.4, m: 'ashlar', G: `D.08:1.2#22332b S.29:2${BLACK} D.5:1.1${BLACK} R.67:1.35${BLACK} S.86:1.3${BLACK}`, U: ['r5:1.15', 'r5:1.15', 'r5:1.15'], t: 's', f: WHITE, n: [[.61, .73, 2.6, 2.95, '#2b51a6'], [.8, .92, 2.75, 3.05, '#2b51a6']] }],
  193133648: [218.7, -65.2, 0, GREY, { g: 3.3, m: 'ashlar', G: `D.24:1.15${BLACK} S.68:1.7#7f8f88`, U: ['r2:1.1', 'r2:1.1', 'r2:1.1'], t: 's', f: WHITE }]
};
// Passages behind the arches: ends of each front from west to east
const DEEP = 2.7, PASS = [[193316498, [219.1, -69.6], [224.9, -68.7]], [193316523, [224.9, -68.7], [229.6, -67.9]], [193316518, [229.6, -67.9], [234.9, -67.1]]], PIER = { 193316498: [.5, 3.5], 193316523: [.52, 3.3], 193316518: [.54, 3.9] };
// Long balconies: [building, west and east end of the front, height of the ground floor, storeys, floors with a balcony, colour of the rail]
const LONG = [[193131587, [209.9, -73.4], [216.5, -73.1], 3.3, 3, [1], '#c9c8c2'], [193131589, [204.5, -73.4], [209.9, -73.4], 3.1, 4, [1, 3], '#2a2c2d'], [193126900, [196.4, -73.2], [200.5, -73.3], 3.2, 3, [1, 2], TEAL]];
export function planRowAcibecheria(W) {
  // The passage goes through the walls between the houses, and into the arcade of the town hall
  for (const [id, a, e] of [...PASS, [193316501, [234.9, -67.1], [260.1, -70.3]]]) { const b = W.buildings.find(q => q.id === id), same = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .3; b.sides ||= sides(b, W); b.cut ||= new Map(); const y = Math.max(W.ground(...a), W.ground(...e)) + (id === 193316501 ? 4.3 : 4.2), d = DEEP + .1;
    for (const n of b.sides) { if (id !== 193316498 && same(n.bx, n.bz, a) && !same(n.ax, n.az, e)) b.cut.set(n, [n.len - d, n.len, y]); if (id !== 193316501 && same(n.ax, n.az, e) && !same(n.bx, n.bz, a)) b.cut.set(n, [0, d, y]); } }
  planTerrace(W, T); const level = new Map(), key = (x, z) => Math.floor(x * 2) + ',' + Math.floor(z * 2), piers = [];
  for (const [id, a, b] of PASS) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-t[1], t[0]], at = (u, w) => [a[0] + t[0] * u + n[0] * w, a[1] + t[1] * u + n[1] * w], g = p => W.ground(p[0] + n[0] * .5, p[1] + n[1] * .5), ya = g(a) + .14, yb = g(b) + .14;
    for (let u = -.2; u <= L + .2; u += .2) for (let w = -DEEP + .3; w <= .2; w += .2) { const [x, z] = at(u, w), c = W.cell(x, z); if (c >= 0) W.solid[c] = 0; if (w < .05) level.set(key(x, z), ya + (yb - ya) * Math.max(0, Math.min(1, u / L))); }
    const [m, w] = PIER[id]; for (const [p, q] of [[0, m * L - w / 2], [m * L + w / 2, L]]) for (let u = p; u <= q; u += .2) for (const k of [-.1, -.35]) piers.push(at(u, k));
  }
  for (const [x, z] of piers) { const c = W.cell(x, z); if (c >= 0) W.solid[c] = 1; }
  W.floors.push((x, z) => level.get(key(x, z)) ?? null);
}
export function rowAcibecheria(B, K, W, c) {
  terrace(B, K, W, c, T); const F = {};
  for (const [id, a, b, g, n, floors, col] of LONG) {
    const y = Math.min(W.ground(...a), W.ground(...b)), f = F[id] = Frame.wall(B, ...a, ...b, y), L = f.length, house = W.buildings.find(q => q.id === id), low = Math.abs(W.ground(...a) - W.ground(...b)) + g, step = (house.y + house.h - y - low) / n;
    for (const i of floors) { const v = low + i * step + .02; f.mould('trim', [[.46, -.2], [.57, -.13], [.62, -.1], [.62, 0], [0, 0]], .12, L - .12, v, c); f.B.quad('trim', f.p(.12, v - .2, 0), f.p(L - .12, v - .2, 0), f.p(L - .12, v - .2, .46), f.p(.12, v - .2, .46), 0, 0, L, .46, c); railing(f, .17, L - .17, v, .02, .55, .98, lin(col)); }
  }
  // No. 2: white double door with raised panels, a round knocker, and two wooden signs on iron arms
  { const f = F[193131587], L = f.length, m = .7 * L, s = .22, white = lin(WHITE), shade = lin('#dad9d3'), wood = lin('#b8935a'), iron = lin(BLACK); for (const k of [-1, 1]) { const u0 = k < 0 ? m - .86 : m + .01, u1 = u0 + .85; f.box('paint', u0, s, -.2, u1, 2.75, -.12, white, ''); for (let i = 0; i < 5; i++) for (const [p, q] of [[.08, .4], [.46, .78]]) f.box('paint', u0 + p, s + .1 + i * .47, -.12, u0 + q, s + .48 + i * .47, -.095, shade, ''); }
    K.c = iron; for (let i = 0; i < 12; i++) { const p = i * Math.PI / 6, q = p + Math.PI / 6; K.rod(f, [m + .3 + Math.cos(p) * .07, s + 1.7 + Math.sin(p) * .07, -.07], [m + .3 + Math.cos(q) * .07, s + 1.7 + Math.sin(q) * .07, -.07], .014, 'iron', 5); } K.c = c;
    for (const [u, v] of [[.12, 3.15], [L - .5, 3.75]]) { f.box('iron', u, v + .62, 0, u + .025, v + .645, .95, iron, ''); f.box('wood', u - .005, v, .15, u + .03, v + .6, .9, wood, ''); }
    f.box('plaster', m - .1, 2.98, 0, m + .1, 3.22, .015, white, ''); }
  // No. 4: painted board over the window and the plate under it
  { const f = F[193131589], L = f.length; f.box('paint', .34 * L - .4, .42, 0, .34 * L + .25, .9, .02, lin('#dfe6e2'), ''); }
  // No. 6: carved wooden panel over the door, iron grille of the door, white frame of the shop window, stone guards at the corners
  { const f = F[193126900], L = f.length, m = .78 * L, wood = lin('#6e4630'), iron = lin(BLACK); K.c = wood; f.box('wood', m - .75, 2.72, 0, m + .72, 3.25, .06, wood, ''); K.relief(f, m - .7, 2.76, m + .67, 3.21, .07, 11); K.c = c;
    for (let u = m - .6; u < m + .62; u += .12) f.box('iron', u - .008, .9, -.16, u + .008, 2.6, -.13, iron, ''); for (const v of [.9, 1.75, 2.5]) f.box('iron', m - .66, v, -.165, m + .66, v + .03, -.12, iron, ''); for (const k of [-.32, .32]) f.lathe('metal', [[0, 0], [.05, .02], [.05, .08], [0, .1]], m + k, .5, -.1, 10, lin('#9a7b3a'));
    const l = .3 * L; for (const [a, b, p, q] of [[l - .86, l - .75, .75, 2.75], [l + .75, l + .86, .75, 2.75], [l - .86, l + .86, .72, .85], [l - .86, l + .86, 2.62, 2.75]]) f.box('paint', a, p, 0, b, q, .05, lin(WHITE), '');
    for (const u of [m - .92, L + .02]) f.lathe('trim', [[.17, -.2], [.17, .5], [.13, .62], [0, .68]], u, 0, .1, 10, c); }
  const face = (id, a, b) => { const y = Math.min(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...a, ...b, y), house = W.buildings.find(q => q.id === id); return [f, f.length, house.y + house.h - y, Math.abs(W.ground(...a) - W.ground(...b))]; };
  { const [f, L, H, d] = face(...PASS[0]); balcony(f, .08 * L, .62 * L, d + 4.42, c, .6); }
  { const [f, L, H, d] = face(...PASS[1]), S = (H - 4.4 - d) / 4; balcony(f, .1 * L, .92 * L, d + 4.4 + S + .1, c, .7); }
  // House with carved balconies: the lower one swells out over two scrolled brackets behind an iron rail, the upper one has stone balusters
  { const [f, L, H, d] = face(...PASS[2]), S = (H - 5 - d) / 4, m = L / 2, v = d + 5.12, P = [[-1.75, .02], [-1.75, .5], [-1.05, .55], [-.75, .95], [.75, .95], [1.05, .55], [1.75, .5], [1.75, .02]];
    for (const [k, lo, hi] of [[1, -.14, 0], [.93, -.26, -.14], [.82, -.4, -.26]]) for (let i = 0; i < P.length - 1; i++) { const [p, q] = [P[i], P[i + 1]], A = f.p(m + p[0] * k, v + lo, p[1] * k), D = f.p(m + q[0] * k, v + lo, q[1] * k), E = f.p(m + q[0] * k, v + hi, q[1] * k), G = f.p(m + p[0] * k, v + hi, p[1] * k); B.quad('trim', A, D, E, G, 0, 0, 1, .2, c); }
    for (const [h, k] of [[0, 1], [-.14, .93], [-.26, .82], [-.4, .82]]) { const pts = P.map(([a, b]) => [m + a * k, b * k]); B.poly('trim', (h ? [...pts] : [...pts].reverse()).map(([a, b]) => f.p(a, v + h, b)), (h ? pts : [...pts].reverse()), c, [0, h ? -1 : 1, 0]); }
    for (const s of [-.95, .95]) for (let i = 0; i < 6; i++) { const t = i / 5; f.box('carved', m + s - .15, v - .5 - t * .75, 0, m + s + .15, v - .38 - t * .62, .72 - t * t * .5, c, ''); }
    K.c = lin(BLACK); for (let i = 0; i < P.length - 1; i++) { const [p, q] = [P[i], P[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.round(l / .13)); for (const y of [.08, 1]) K.rod(f, [m + p[0] * .97, v + y, p[1] * .95], [m + q[0] * .97, v + y, q[1] * .95], .016, 'iron', 4); for (let k = 0; k < n; k++) { const a = m + (p[0] + (q[0] - p[0]) * k / n) * .97, b = (p[1] + (q[1] - p[1]) * k / n) * .95; K.rod(f, [a, v, b], [a, v + 1, b], .009, 'iron', 4); } } K.c = c;
    const w = v + S; f.mould('trim', [[.5, -.3], [.66, -.16], [.72, -.1], [.72, 0], [0, 0]], m - 1.35, m + 1.35, w, c); for (const s of [-1, 1]) f.box('carved', m + s - .13, w - .75, 0, m + s + .13, w - .2, .45, c, '');
    f.box('trim', m - 1.3, w + .86, .48, m + 1.3, w + .98, .7, c, ''); for (let i = 0; i < 11; i++) f.lathe('trim', [[.05, 0], [.05, .08], [.035, .14], [.075, .32], [.03, .62], [.055, .78], [.055, .86]], m - 1.2 + i * .24, w, .6, 8, c); for (const s of [-1, 1]) { f.box('trim', m + s * 1.24 - .08, w, .48, m + s * 1.24 + .08, w + .98, .7, c, ''); f.box('trim', m + s * 1.24 - .05, w + .86, 0, m + s * 1.24 + .05, w + .98, .5, c, ''); for (const k of [.15, .33]) f.box('trim', m + s * 1.24 - .04, w, k - .04, m + s * 1.24 + .04, w + .86, k + .04, c, ''); }
    // Pediment over the third window, cornice under the attic
    const h = d + 5 + 2 * S + Math.min(2.15, S * .8) + .32; B.poly('trim', [f.p(m - 1, h, .16), f.p(m + 1, h, .16), f.p(m, h + .5, .16)], [[0, 0], [2, 0], [1, .5]], c, f.n); f.box('trim', m - 1.08, h - .1, 0, m + 1.08, h, .24, c, ''); for (const s of [-1, 1]) K.rod(f, [m + s * 1.05, h + .02, .14], [m, h + .55, .14], .07, 'trim', 5);
    f.mould('trim', [[.05, -.25], [.18, -.12], [.26, -.06], [.26, 0], [0, 0]], 0, L, d + 5 + 3 * S, c); f.box('iron', L - .1, 0, .02, L - .02, H, .1, lin('#4a3a36'), ''); }
  // Attic of the long block, set back behind a terrace with a pale blue rail
  { const [f, L, H] = face(193133638, [236.8, -55.3], [225.1, -61.8].map((v, i) => [221.1, -64.1][i])), wall = lin('#c4ab84'), top = H + 2.75; f.mould('trim', [[.15, -.3], [.3, -.14], [.42, -.08], [.42, 0], [0, 0]], 0, L, H + .02, c); f.box('slabs', 0, H - .1, -1.4, L, H + .04, .3, c, ''); f.box('plaster', .1, H, -5.2, L - .1, top, -1.35, wall, ''); for (let i = 0; i < 5; i++) { const u = (i + .5) * L / 5; f.box('paint', u - .55, H + .06, -1.35, u + .55, H + 2.2, -1.3, lin(WHITE), ''); for (const k of [-1, 1]) f.box('glass', u + k * .26 - .19, H + .65, -1.3, u + k * .26 + .19, H + 2.1, -1.285, [.5, .55, .6, .5], ''); }
    f.box('roof', -.1, top, -5.4, L + .1, top + .14, -.95, lin('#a8583c'), ''); railing(f, .1, L - .1, H + .04, -1.3, .26, .98, lin('#8b9db0')); }
}
