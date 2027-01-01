// Rúa das Cancelas and the foot of Rúa do Ceo, from street pictures of September 2024 and March 2026 on Mapillary: the block with a rounded corner and dark red window bands, the houses on both sides and the white terraced
// houses behind; and, along the avenue at San Caetano, the metal-clad hall, the long bus canopy, two apartment blocks with maroon glazing and two grey pavilions, from pictures of 2019 to 2026. Rows as in terrace.js.
// Sides that no picture shows repeat the seen ones in a plainer form.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#b7b0a4', RED = '#6f1f2a', PLUM = '#4a2540', WHITE = '#dcdbd6', SASH = '#eceae5', BEIGE = '#a89b88', SLATE = '#5d6163', CANOPY = 192472722;
// Rounded corner: nine short walls; the red band runs over the western ones
const CURVE = [[1279.2, -1040.3, 0], [1276.8, -1039.2, 1], [1274.3, -1038.7, 0], [1271.8, -1039, 1], [1269.6, -1040.2, 2], [1267.9, -1041.9, 2], [1266.9, -1044.1, 2], [1266.6, -1046.6, 1], [1267.1, -1049, 0], [1268.3, -1051.1, 1]].map(([x, z, k]) => [x, z, 12.6, STONE, { m: 'fine', g: 3.3, f: k === 0 ? '#5a4a44' : RED, G: k === 0 ? '' : 'F.5:1.7' + RED, U: k === 2 ? ['w1:2.1', 'w1:2.1', 'w1:2.1'] : k ? ['w1:1.7', 'w1:1.7', 'w1:1.7'] : ['0', '0', '0'], ...(k === 2 ? { e: [[0, 1, 1, 2, RED, 0, .3, 'paint'], [0, .06, 1, 2, RED, .3, .9, 'paint'], [.94, 1, 1, 2, RED, .3, .9, 'paint']] } : {}) }]);
const house = (x, z, end, k = 0) => { const o = { g: 2.7, f: SASH, G: k ? 'D.25:.95#5a3c2a L.68:1.5' : 'd.28:.95#d9d8d2 W.7:1.3', U: ['w2:1.05'], p: [.5, '#a8a49a'] }; return end ? [[x, z, 5.7, WHITE, o], [...end, 0, WHITE, { g: 2.7, U: ['0'] }]] : [x, z, 5.7, WHITE, o]; };
const block = l => l.map(([x, z], i) => [x, z, 16.5, '#c8b79e', { g: 2.9, m: 'fine', f: '#5e2b30', G: i % 2 ? 'W.15:1.4 D.5:1.6#5e2b30 W.85:1.4' : 'W.12:1.4 W.37:1.4 W.63:1.4 W.88:1.4', U: ['w2:1.3', 'w2:1.3', 'w2:1.3', 'w2:1.3', 'w2:1.3'], at: Array(5).fill([.06, .94]), y: [[.13, .87, 0, 4, '#5e2b30', .05]] }]);
const metal = l => l.map(([x, z]) => [x, z, 0, '#d3d5d4', { g: 2.7, gm: 'rubble', gc: '#9a8c78', G: '', U: ['0', '0', '0', '0'], e: [[0, 1, 0, 1, '#c9cccb', 0, .96, 'slats'], [0, 1, 2, 2, '#54443a', .04, .96, 'slats'], [0, 1, 3, 3, '#d9dbda', 0, .94, 'slats']] }]);
const T = {
  // North side
  1115328521: [[1290.5, -1046, 12.6, STONE, { m: 'fine', g: 3.3, j: .8, f: '#5a4a44', G: `F.06:1.9${RED} O.2:1.5 W.3:.9 W.42:.9 O.53:1.3 W.62:.9 R.74:1.9${RED} G.92:2.9${PLUM}`, U: ['wwwwwwwww:1.1', 'wwwwwwwww:1.1', 'wwwwwwwww:1.1'], e: [.17, .5, .83].flatMap(u => [[u - .028, u + .028, 0, 2, RED, 0, .3, 'paint']]) }], ...CURVE, [1277.9, -1061, 12.6, STONE, { m: 'fine', g: 3.3, f: RED, G: 'W.08:1.1 W.2:1.1 D.33:1.2#4a2a2c W.46:1.1 W.6:1.1 G.75:2.6#7d7a74 W.92:1.1', U: ['w7:1.3', 'w7:1.3', 'w7:1.3'] }]],
  1115328526: [1304.8, -1053.1, 0, '#a8754c', { g: 3.3, gm: 'fine', gc: STONE, f: '#2b2b2d', t: '#9a6a45', G: 'D.1:1#1f2224 G.38:2.5#452a1e D.66:1#1f2224 W.87:1.1', U: ['w3:1.35', 'w3:1.35'] }],
  1115328527: [1313.6, -1057.4, 0, '#d9d5cb', { g: 3.2, gm: 'plaster', gc: '#b9a793', f: SASH, G: 'D.1:1#8fa0b4 G.34:2.3#9fb0bf D.56:1#c8cbd0 V.82:2#a9583d', U: ['w3:1.5', 'rwr:1.3'], a: [[.34, .66, 3.2, 9, '#a5543f'], [0, .03, 3.2, 9, '#a5543f'], [.97, 1, 3.2, 9, '#a5543f']] }],
  1115328528: [1322.5, -1060.9, 0, '#cfc4a0', { g: 3.2, f: SASH, G: `G.25:2.5#8a8f92 D.52:1#5a3c2a S.8:1.8#33373a`, U: ['bwb:1.2', 'bwb:1.2'], e: [[.38, .62, 0, 1, '#7b3a55', 0, .28]] }],
  // South side
  1115328576: [[1280.4, -1021.2, 9.6, BEIGE, { m: 'fine', g: 3.5, f: '#2c2a2b', G: 'F.1:.6#22292c O.34:1.2 F.72:2#22292c', U: ['w2:1', 'w3:1.5'], at: [[.35, .72], [.26, .52, .78]], e: [[.12, .9, 1, 1, '#3f2d2a', .02, .3, 'paint', .5], [.12, .9, 1, 1, '#3f2d2a', .86, 1, 'paint', .5], [.12, .15, 1, 1, '#3f2d2a', .3, .86, 'paint', .5], [.87, .9, 1, 1, '#3f2d2a', .3, .86, 'paint', .5]] }], [1282.4, -1011.9, 9.6, BEIGE, { m: 'fine', g: 3.5, f: '#4a4a4c', G: 'F.2:2.1#3a4446 F.42:2.1#3a4446', U: ['w2:.9', 'w2:1.4'], at: [[.15, .8], [.3, .7]], a: [[0, 1, 6.6, 12, '#8d8f90']] }], [1291, -1009.6, 9.6, '#d8cdb6', { g: 3.5, f: '#4b3a34', G: 'W.5:1.4', U: ['w2:1.2', 'w2:1.2'] }]],
  1115328577: [1287.6, -1025.7, 9.4, '#b5a08e', { m: 'fine', g: 3.5, f: '#22282b', G: 'D.1:1#2a2f33 S.42:2.6#22262c S.8:1.9#22262c', n: [[.22, .96, 2.75, 3.25, '#22386f']], U: ['w3:1.15', 'w4:1.75'] }],
  1115328578: [1296.3, -1030.7, 9.9, '#d9d8d3', { g: 3.3, gm: 'fine', gc: BEIGE, f: SASH, G: 'D.08:1#4a3a30 W.24:1.1 W.45:1.1 D.62:1.1#4a3a30 W.85:1.4', U: ['0', '0'], j: 1, y: [[.02, .98, 0, 1, WHITE, .05]] }],
  1189755823: [1308.9, -1037.4, 9.5, '#cfd0cf', { g: 3.3, gm: 'fine', gc: BEIGE, f: '#2e3133', G: 'S.07:1.6#2b2f33 D.2:1#3a2c24 W.34:1.4 W.5:1.4 D.64:1.3#2b2f33 W.8:1.2 W.93:1.2', U: ['w6:1.75', 'w6:1.75'], j: 1, e: [0, 1, 2].map(i => [(i * 2 + .87) / 6, (i * 2 + 1.13) / 6, 0, 1, '#3a3b3d', .33, .85, 'slats']) }],
  1189755822: [1322.1, -1038.9, 9.8, WHITE, { g: 3.3, gm: 'fine', gc: BEIGE, f: SASH, G: 'D.15:1#5a3c2a S.5:1.9#8a9095 W.85:1.1', U: ['0', '0'], j: .9, y: [[.04, .96, 0, 1, WHITE, .05]] }],
  // White terraced houses
  1279518655: house(1230.5, -1045.3, [1235.9, -1047.4]), 1279518656: house(1226.6, -1048.6, null, 1), 1279518657: house(1222.9, -1051.9), 1115328514: house(1219.1, -1055.2, null, 1), 1115328513: house(1215.7, -1064.8, [1220.9, -1067.1]), 1115328511: house(1208.2, -1071.3, null, 1),
  1279518638: house(1253.5, -1072.9, [1260.4, -1076.8]), 1279518639: house(1249.5, -1076.3, null, 1),
  // Rúa do Ceo
  1115328540: [1318, -1097, 0, '#cbc6bb', { g: 3, f: '#8a8378', G: 'D.2:1#4a3a30 G.65:2.5#8d9294', U: ['w2:1.1', 'w2:1.1'], t: '#a39c8f' }],
  1115328543: [[1312.2, -1115.1, 0, '#e0dfda', { g: 4.2, f: SASH, G: '', U: ['w2:2.4'], a: [[0, 1, 4.2, 9, '#474b52']] }], [1304.3, -1115.4, 0, '#e0dfda', { g: 4.2, f: SASH, G: 'G.2:2.5#dadad6', U: ['w3:2'], a: [[0, 1, 4.2, 9, '#474b52']] }]],
  // Avenue at San Caetano
  1446520378: metal([[1041.2, -764.7], [1001.7, -761.4], [1027, -776.7], [1045.8, -799.2], [1012.6, -795.1], [1034.8, -811.3], [996.4, -818.4], [966.7, -794.3], [995.1, -782.7]]),
  1124318733: block([[1280.7, -756.1], [1262.8, -760], [1259, -778], [1277, -774.1]]), 249176694: block([[1297.9, -791.5], [1311.2, -787.2], [1307.1, -773.8], [1293.7, -778.1]]),
  131137173: [[951.5, -879.1], [967.5, -875.6], [968.8, -862.4], [955.2, -860.7]].map(([x, z], i) => [x, z, 6, SLATE, { m: 'fine', g: 3.2, f: '#2c3134', G: i === 1 ? 'F.72:3#2c3134 F.9:2#2c3134' : '', U: ['0'] }]),
  131137187: [[978.5, -905.1], [991.2, -912.9], [996.3, -891.3], [974.2, -890.7]].map(([x, z], i) => [x, z, 7, '#85898a', { m: 'fine', g: 3.4, f: '#d5d7d6', gm: 'plaster', gc: '#b4b7b6', G: i % 2 ? 'W.2:1.8 D.5:1.6#3a4042 W.8:1.8' : 'W.14:1.8 W.38:1.8 W.62:1.8 W.86:1.8', U: [i % 2 ? 'w3:2.6' : 'w4:2.7'] }]),
  189605694: [[955.6, -582.6, 0, '#dad8d2', { g: 3.5, gc: '#c9c6bf', f: SASH, G: 'S.24:2.6#a8352c D.5:1#7b7f82 R.77:2.4#cfd0cd', n: [[.06, .42, 2.75, 3.25, '#a8352c']], U: Array(6).fill('www:1.2'), e: [[.27, .4, 0, 5, '#a3312b', .1, .78], [.6, .73, 0, 5, '#a3312b', .1, .78]] }], [941.2, -586.9, 0, '#dad8d2', { g: 3.5, f: SASH, G: 'G.5:2.6#8d9294', U: Array(6).fill('w3:1.1') }]],
};
const LANES = [[[945.9, -741], [949.9, -804.5], 3.4], [[944.3, -714], [946.4, -742], 9]];
export function planRuaCancelas(W) {
  planTerrace(W, T); const b = W.buildings.find(b => b.id === CANOPY); if (!b) return;
  b.skip = () => true; b.roof = null; b.h = -3; b.fit = b.done = 1; b.flush = () => true; W.fill([b.r[0]], 0);
}
export function ruaCancelas(B, K, W, c) {
  terrace(B, K, W, c, T); const IRON = lin('#3b2f2b');
  // Bus canopy: thin sloping roofs on pairs of slender posts tied by lattice beams
  for (const [p, q, w] of LANES) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L], y = Math.max(W.ground(...p), W.ground(...q)), f = new Frame(B, [p[0], y, p[1]], t, [-t[2], 0, t[0]]), n = Math.round(L / 5.3), h = w / 2;
    f.box('metal', 0, 4.25, -h - .5, L, 4.33, h + .5, lin('#6d5f58'), ''); for (const s of [-h - .5, h + .44]) f.box('paint', 0, 4.1, s, L, 4.4, s + .06, IRON, ''); for (const s of [-h + .2, h - .2]) for (const v of [3.7, 4.2]) f.box('paint', 0, v, s - .03, L, v + .05, s + .03, IRON, '');
    for (let i = 0; i <= n; i++) { const u = Math.min(L - .1, .1 + i * (L - .2) / n); for (const s of [-h + .2, h - .2]) { K.rod(f, [u, -.3, s], [u, 4.2, s], .055, 'paint', 7, IRON); const [x, , z] = f.p(u, 0, s); W.disc(x, z, .3); } for (const v of [3.75, 4.2]) K.rod(f, [u, v, -h + .2], [u, v, h - .2], .025, 'paint', 4, IRON); if (i < n) for (const s of [-h + .2, h - .2]) for (let k = 0; k < 6; k++) { const d = (L - .2) / n / 6, a = u + k * d; K.rod(f, [a, k % 2 ? 4.2 : 3.72, s], [a + d, k % 2 ? 3.72 : 4.2, s], .012, 'paint', 4, IRON); } } }
}
