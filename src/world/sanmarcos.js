// Start of the official route: the chapel and houses of San Marcos, from pictures taken from a car in March 2025 (Mapillary) and photographs of the chapel on Wikimedia Commons, and the houses at the
// foot of Rúa do Gozo, from pictures of 2015 and 2026. The papal monument that stood on the hill until 2021 is not drawn. Format of the tables in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H } from './chapels.js';
import { door, random, surround, wall } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, CHAPEL = 360209414, WHITE = lin('#dedcd3'), RUBBLE = '#8f8475';
const T = {
  // North side of Rúa de San Marcos, from the crossing: nos. 9 to 21
  1119630773: [4267.5, -1057.2, 4.6, '#dcdad2', { g: 2.7, G: 'W.25 D.6#5a4636 W.85:.8', U: ['w2:.8'] }],
  1119630774: [4274.6, -1058.5, 5.9, '#d3b08c', { g: 2.8, G: 'W.25 D.75#4a3a30', U: ['w2:1.2'], f: '#4a4038', t: 's' }],
  1119630775: [4281.3, -1061.4, 5.9, '#aaa69d', { g: 2.8, G: 'G.3:2.9#4a4d50 W.8:1.1', U: ['w2:1.25'], a: [[0, 1, 2.72, 2.84, '#8f8b82']] }],
  1119630776: [[4288.1, -1064.3, 5.9, '#c6c8a4', { g: 2.8, G: 'G.3:2.4#dcdcd6 W.8:1', U: ['wq:1.5'], at: [[.27, .73]], t: 's' }], [4289.9, -1069.1, 5.9, '#c6c8a4', { g: 5.9, G: '' }], [4287.7, -1075, 5.9, '#c6c8a4', { g: 5.9, G: '' }]],
  1119630780: [4311.1, -1074, 3.4, '#b8605e', { g: 3.4, G: 'W.26:1.2 W.74:1.2', t: '#e4e2dc', p: [.4, '#a55452'], a: [[0, .025, 0, 3.4, '#e4e2dc'], [.975, 1, 0, 3.4, '#e4e2dc'], [0, 1, 3.2, 3.4, '#e4e2dc']] }],
  1119630785: [4338.7, -1087.6, 5.9, '#b3c99a', { g: 2.9, G: 'W.3:.9 D.68:1#dcdcd8', U: ['wb:1.4'], at: [[.2, .66]], f: '#d9d8d0', p: [.6, '#7d3a3a'] }],
  1119630786: [4350.4, -1095.1, 3.9, '#cfc187', { g: 3.9, G: 'D.15#6e7274 W.45:1.4 W.8:1.3', t: 's', p: [.9, '#8f7f73', 'rubble'] }],
  1275415514: [4367.4, -1101, 3.2, RUBBLE, { g: 3.2, m: 'rubble', G: 'W.25:1 D.55#5b5148 G.85:2.2#77807c', t: 's' }],
  1119630788: [4379.2, -1111.8, 3.4, RUBBLE, { g: 3.4, m: 'rubble', G: 'G.14:2.4#77807c D.45#4a4038 W.68:1 W.9:1', t: 's' }],
  // South side: shed of concrete blocks, stone house, the red bar, the long white house, the ochre one and the stone sheds
  1119630816: [[4308.9, -1050.2, 2.9, '#aaa292', { g: 2.9, G: 'W.45:.5', m: 'slabs' }], [4310.9, -1056.2, 2.9, '#8c8578', { g: 2.9, m: 'rubble' }]],
  1275415521: [[4325, -1065.7, 3.7, RUBBLE, { g: 3.7, m: 'rubble', G: 'D.62:1.05#4b3a30', t: 's' }], [4325, -1060.6, 3.7, RUBBLE, { g: 3.7, m: 'rubble', G: '' }]],
  1275415522: [4331.1, -1069.4, 5.5, RUBBLE, { g: 2.8, m: 'rubble', G: 'W.12:.9 W.36:.9 W.58:1 D.88:1.05#4b3a30', U: ['w3:.95'], at: [[.14, .4, .76]], t: 's', f: '#5a4a40' }],
  1119630790: [4338.4, -1073.9, 5.9, '#9d3a34', { g: 2.9, G: 'D.2#3a2c26 S.55:1.6#4a3028 W.86:.9', U: ['w3:1'], f: '#5a3a2c', t: '#8b322e', a: [[0, 1, 2.72, 2.9, '#7d2b28']] }],
  1119630791: [4347.8, -1079.8, 5.9, '#d9d3c8', { g: 2.9, G: 'G.12:2.5#26302c D.34:1.05#2b3431 O.62:1 G.86:2.8#6f665a', U: ['rrww:1.05'], at: [[.1, .33, .62, .86]], t: 's', p: [.4, '#c9c0ae'] }],
  1119630792: [4357.7, -1085.5, 5.6, '#bd8350', { g: 2.8, G: 'W.18 D.5#6f8fa6 W.82', U: ['w3:1'], t: '#a06a48', p: [.45, '#a06a48'] }],
  1119630793: [4368.4, -1090.5, 2.8, '#7f776b', { g: 2.8, m: 'rubble', G: 'D.75:1.1#8a8378', t: 's', a: [[0, .5, 0, 2.8, '#cdb98f']] }],
  // Rúa de Senandes: yellow house with a white gable
  1119630779: [[4317.4, -1041.6, 4, '#c9a750', { g: 4, G: 'W.3:1.1 W.6:1.1 D.88#3f5f8f', t: '#e0ded6' }], [4324.2, -1039.6, 4, '#cfcfc9', { g: 4, G: 'W.4:1.1' }]],
};
// Painted corner blocks of the white house, by turns long and short, on a front l metres wide
const QUOINS = l => Array.from({ length: 33 }, (_, i) => { const w = (i % 2 ? .3 : .52) / l, v = .9 + i * .224; return [[0, w, v, v + .224, '#4a7bab'], [1 - w, 1, v, v + .224, '#4a7bab']]; }).flat();
const G = {
  // Foot of Rúa do Gozo: white brick house with blue corners, tall grey-pink house, no. 10 with its garage, and the terrace beside it
  975591859: [[3440.7, -762.6, 8.3, '#d5d8dc', { g: 3, G: 'W.25:.9 W.75:.9', U: ['w2:1', 'w2:1'], t: '#4a7bab', p: [.9, '#4a7bab'], a: QUOINS(11.9) }], [3435, -757.4, 8.3, '#d5d8dc', { g: 3, G: 'W.7:.9', U: ['w1:1', 'w1:1'], at: [[.62], [.62]], t: '#4a7bab', p: [.9, '#4a7bab'], a: QUOINS(9.15) }]],
  1112792357: [3425.2, -753.7, 11.8, '#a5969a', { g: 3, G: 'B.12:1.1 G.5:2.6#7d93a5 B.86:1.4', gc: '#cbbda8', U: ['w4:1.1', 'w4:1.1', 'w4:1.1'], f: '#5f5f60' }],
  1112792356: [3411.4, -750.4, 5.8, '#d6c9a4', { g: 3, G: 'D.05:1.1#7d93a5 D.14#5a4030 B.37:.9 G.52:2.7#7d93a5 D.72:1.2#7f8384 B.9:1.1', U: ['w5:1.15'], at: [[.13, .43, .59, .74, .9]], t: '#a59a83', p: [.35, '#5b3a34'] }],
};
// Dark brown concrete tiles
const TILES = { 1119630774: '#7d5347', 1119630775: '#7d5347', 1119630776: '#764d42', 1119630780: '#6b4d42', 1119630773: '#a06a50', 1275415521: '#6d5344', 1275415522: '#7a5443' };
// Dark stone garden wall between no. 11C and no. 15, and the front gardens of nos. 11A to 11C: low wall, railing, granite posts
const WALLS = [['wall', 1.9, [4291.6, -1067, 4304.4, -1074.4], '#3d3930'], ['wall', .7, [4274.6, -1052, 4279, -1053.6]], ['fence', 1.5, [4274.6, -1052, 4279, -1053.6]], ['wall', .7, [4281.6, -1054.6, 4288.6, -1057.6]], ['fence', 1.5, [4281.6, -1054.6, 4288.6, -1057.6]], ['wall', .7, [4290.4, -1058.4, 4294.2, -1060]], ['fence', 1.5, [4290.4, -1058.4, 4294.2, -1060]], ['wall', .7, [4304.6, -1068.6, 4316.6, -1072.4]], ['fence', 1.4, [4304.6, -1068.6, 4316.6, -1072.4]]];
export function planSanMarcos(W) { for (const [k, h, p, c] of WALLS) W.barriers.push({ k, h, p, c: c && lin(c, .9) }); for (const b of W.buildings) if (b.id in TILES) b.tiles = lin(TILES[b.id]); planTerrace(W, T); planTerrace(W, G); const b = W.buildings.find(b => b.id === CHAPEL); if (b) { b.h = -3; b.roof = null; b.fit = b.done = 1; b.skip = () => true; } }
export function rowSanMarcos(B, K, W, c) { terrace(B, K, W, c, T); chapel(B, K, W, c); }
export const rowGozo = (B, K, W, c) => terrace(B, K, W, c, G);
// Chapel of San Marcos: one white room under a two-sided tiled roof. The east gable has a green door in a granite frame, the west gable a granite arch closed with masonry.
function chapel(B, K, W, c) {
  const E1 = [4181.4, -995], E2 = [4184.1, -988.7], W1 = [4174.3, -984.5], W2 = [4171.6, -990.8], P = [E1, E2, W1, W2], y = Math.max(...P.map(p => W.ground(...p))) - .05, H0 = 2.75, R = random(41); K.c = c;
  for (const [i, a, b] of [[0, E2, E1], [1, E1, W2], [2, W2, W1], [3, W1, E2]]) {
    const f = Frame.wall(B, ...a, ...b, y), L = f.length, m = L / 2, top = H0 + 1.75, gate = { u: m - .1, v: .05, w: 1.05, h: 2.05 };
    wall(f, 'plaster', 0, L, -1.2, H0, i ? [] : [gate], WHITE, { depth: .3, reveal: 'trim', rc: c }); f.box('ashlar', -.02, -1.2, 0, L + .02, .18, .05, c, '');
    if (i % 2) { f.mould('trim', [[.02, -.14], [.12, -.08], [.12, 0], [0, 0]], 0, L, H0, c, true, 0); continue; }
    B.poly('plaster', [f.p(0, H0, 0), f.p(L, H0, 0), f.p(m, top, 0)], [[0, H0], [L, H0], [m, top]], WHITE, f.n);
    for (const s of [-1, 1]) { K.rod(f, [m + s * (m + .15), H0 - .02, .1], [m, top + .06, .1], .09, 'roof', 6); f.box('ashlar', m + s * (m - .12) - .14, -1, 0, m + s * (m - .12) + .14, H0 - .1, .04, c, ''); f.box('trim', m + s * m - .16, H0 - .05, -.1, m + s * m + .16, H0 + .35, .16, c, ''); }
    if (!i) { door(f, gate, lin('#1f3f33'), R); surround(f, gate, c, .22, .05, false); f.lathe('paint', [[0, 2.62], [.09, 2.62], [.09, 2.66]], m - .3, 0, .03, 10, lin('#3d6da8')); f.box('trim', L - 1.1, 2.15, 0, L - .5, 2.45, .03, c, ''); }
    else {
      // Granite arch on the plaster, filled with squared stone
      const r = 1.25, v0 = 1.3, k = .26, w = .06, pt = (t, q) => [m - Math.cos(t) * q, v0 + Math.sin(t) * q], fill = [[m - r, -.1], [m + r, -.1]];
      for (let n = 0; n <= 14; n++) fill.push(pt(Math.PI * (1 - n / 14), r));
      B.poly('ashlar', fill.map(p => f.p(...p, .015)), fill, c, f.n);
      for (const s of [-1, 1]) f.box('trim', Math.min(m + s * r, m + s * (r + k)), -.2, 0, Math.max(m + s * r, m + s * (r + k)), v0, w, c, '');
      for (let n = 0; n < 11; n++) { const t = Math.PI * n / 11, u = Math.PI * (n + 1) / 11, q = [pt(u, r), pt(u, r + k), pt(t, r + k), pt(t, r)].reverse(); B.poly('trim', q.map(p => f.p(...p, w)), q, c, f.n); }
    }
  }
  // Roof
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = mid(E1, E2), w = mid(W1, W2), D = [e[0] - w[0], e[1] - w[1]], n = Math.hypot(...D), d = [D[0] / n, D[1] / n], o = .22, up = y + H0 + 1.75 + .08, low = y + H0 - .02, at = (p, k, h, s, side) => [p[0] + d[0] * k + side[0] * s, h, p[1] + d[1] * k + side[1] * s];
  for (const [a, b] of [[E1, W2], [E2, W1]]) {
    const s0 = [a[0] - e[0], a[1] - e[1]], l = Math.hypot(...s0), side = [s0[0] / l, s0[1] / l], q = [at(w, -o, low - .12, l + .28, side), at(e, o, low - .12, l + .28, side), at(e, o, up, 0, side), at(w, -o, up, 0, side)], u = new THREE.Vector3(...q[1]).sub(new THREE.Vector3(...q[0])), v = new THREE.Vector3(...q[3]).sub(new THREE.Vector3(...q[0])), N = u.clone().cross(v).normalize(); let k = q, t = [[0, 0], [n + 2 * o, 0], [n + 2 * o, l + .5], [0, l + .5]]; if (N.y < 0) { N.negate(); k = [...q].reverse(); t = [...t].reverse(); }
    B.poly('roof', k, t, lin('#e0a283', .2), N.toArray()); B.poly('wood', [...k].reverse().map(p => [p[0], p[1] - .06, p[2]]), [...t].reverse(), lin('#5a4636'), N.clone().negate().toArray());
  }
  const r = Frame.wall(B, ...[w, e].flat(), up); K.c = lin('#c78a6c', .2); K.rod(r, [-o, 0, 0], [r.length + o, 0, 0], .11, 'roof', 8); K.c = c;
}
