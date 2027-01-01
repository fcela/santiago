// Rúa das Rodas above Porta do Camiño: both sides of the curving street with their white galleries, from drives of September 2024 on Mapillary. Rows as in terrace.js, each side from the low end up.
import { Frame } from '../engine/geometry.js';
import { balcony } from './houses.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const WHITE = '#d5d3cc', GAL = '#dcdcd7', BLACK = '#1d2022', STONE = '#8f8776', GREEN = '#1f4d38', TEAL = '#256a6c', BLUE = '#83898f', all = (i, k = i, d = .6) => [.01, .99, i, k, GAL, d];
const ROWS = {
  // South-west side
  192521891: [421.15, -179.5, 12.6, WHITE, { g: 3.5, G: 'D.16:1#d9dbd8 F.48:1.35#3a3330 D.83:1.15#e4e4e0', U: ['l3:1.1', 'b3:1.05', '0'], at: [[.17, .5, .83], [.17, .5, .83]], t: 's', y: [all(2)], p: [.35, STONE, 'ashlar'] }],
  1244224722: [415.7, -185.3, 10.2, WHITE, { g: 3.9, G: 'D.17:1.35#e4e4e0 D.5:1.35#e4e4e0 D.83:1.35#e4e4e0', U: ['b3:1.25', '0'], at: [[.17, .5, .83]], t: 's', y: [all(1)], p: [.9, STONE, 'ashlar'] }],
  192521870: [410.45, -190.9, 11.2, '#dddad2', { g: 4.3, G: `D.16:1.1${BLACK} G.5:2.5${BLACK} D.86:1.1${BLACK}`, U: ['brrb:.95', '0'], at: [[.13, .4, .62, .87]], t: '#d2cec4', y: [all(1)], p: [1, BLUE], n: [[.1, .2, 3.85, 4.1, '#d9cfb8']] }],
  192521846: [404.5, -197.2, 12, WHITE, { g: 3.1, G: `W.07:.6${BLACK} D.3:.95#5a3a2a D.55:1.1#dfe2e0 W.82:.9#5a3a2a`, U: ['r3:.95', 'l3:1', '0'], at: [[.3, .55, .8], [.3, .55, .8]], t: '#d8d5cc', y: [all(2, 2, .7)], p: [.7, '#8b949b'] }],
  // One concrete front over two outlines: two storeys of windows between pilasters stand out over brackets
  192521848: [399.25, -202.45, 12, '#d8d4cb', { g: 3.1, G: `D.2:1#3a2c24 W.7:1${BLACK}`, U: ['w2:1', 'w3:1.2', 'w3:1.2'], at: [[.25, .75], [.17, .5, .83], [.17, .5, .83]], p: [.9, '#a5a39c'], e: [[0, 1, 1, 1, '#cfcac0', -.05, .05, 'trim', .55], [0, 1, 1, 2, '#d3cfc6', .05, .25, 'plaster', .14], [0, .03, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.315, .355, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.645, .685, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.97, 1, 1, 2, '#cfcac0', 0, 1, 'plaster', .2]] }],
  192521845: [395.35, -206, 12, '#d8d4cb', { g: 3.1, G: `D.22:1.1#2c3a34 W.78:.9${BLACK}`, U: ['w2:1', 'w3:1.2', 'w3:1.2'], at: [[.25, .75], [.17, .5, .83], [.17, .5, .83]], p: [.9, '#a5a39c'], e: [[0, 1, 1, 1, '#cfcac0', -.05, .05, 'trim', .55], [0, 1, 1, 2, '#d3cfc6', .05, .25, 'plaster', .14], [0, .03, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.315, .355, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.645, .685, 1, 2, '#cfcac0', 0, 1, 'plaster', .2], [.97, 1, 1, 2, '#cfcac0', 0, 1, 'plaster', .2]] }],
  // Tapas bar with a roller shutter; the house no. 19 with grey joinery; house with a gallery; no. 23 with its flower balcony
  1244224720: [390.35, -210.5, 9.8, '#dcd3cc', { g: 3.3, G: `O.15:1.1${BLACK} R.5:1.35#8b8d8c O.84:1.1${BLACK}`, U: ['r3:1.1', 'r3:1.1'], at: [[.16, .5, .84], [.16, .5, .84]], t: '#aaa398', p: [.9, '#a89f92'], n: [[.39, .61, 2.72, 3, '#c99a3a'], [.27, .36, 2.7, 3.7, '#1b1a19']] }],
  192521851: [384.8, -215.4, 8.9, WHITE, { g: 2.9, G: 'D.22:.95#232a33 D.62:1.15#22303c W.92:.35#5a3a2a', U: ['w2:1.05', 'w2:1.05'], at: [[.22, .62], [.22, .62]], t: 's', f: '#545c63', p: [.7, '#aab6c2'] }],
  192521843: [379.55, -220.15, 8.9, WHITE, { g: 3, G: 'D.16:1.15#dddcd6 D.45:.8#b9a88c B.85:1', U: ['w3:1', '0'], at: [[.16, .48, .84]], t: 's', f: '#4a4d4c', y: [all(1, 1, .75)], p: [.8, '#a89f92'] }],
  1244224717: [374.65, -224.4, 11.3, '#d9d2c6', { g: 3.3, G: `D.3:1.35${GREEN} D.78:1.2${GREEN}`, U: ['l2:1', 'b2:.95', '0'], at: [[.28, .74], [.28, .74]], t: '#b9a58c', y: [all(2)], n: [[.74, .97, 3.75, 4.6, '#22315e']] }],
  192521872: [370.65, -227.55, 9.4, '#dfd8cf', { g: 3, G: `B.33:.85 D.8:.95${BLACK}`, U: ['w:.95', 'l:1'], at: [[.45], [.45]], t: 's', p: [.5, '#b4bcc2'] }],
  192521868: [366.3, -230.85, 9.8, WHITE, { g: 3.1, G: 'D.42:1.3#3a4424 D.9:.95#3a3027', U: ['w2:1.1', 'l2:1'], at: [[.38, .88], [.38, .88]], t: 's', p: [.6, STONE, 'ashlar'] }],
  192521858: [360.3, -235.95, 11.5, WHITE, { g: 3.1, G: `D.14:1${TEAL} F.46:1.15${GREEN} D.82:1.05${BLACK}`, U: ['r3:1.05', '0', '0'], at: [[.15, .47, .8]], t: '#a3a6a6', y: [all(1, 2, .7)], p: [.9, '#a3a6a6'] }],
  192521850: [353.85, -240.55, 9.8, WHITE, { g: 3, G: `D.14:1${BLACK} B.44:.95 D.88:1.1#3a3027`, U: ['w3:1.05', 'w3:1.05'], at: [[.14, .46, .86], [.14, .46, .86]], t: 's', p: [.8, '#a7aca8'] }],
  // North-east side: granite with a gallery, white house with two small balconies, gallery house with plants, corner house with its blind side
  192513224: [422.5, -201.25, 10.2, STONE, { m: 'ashlar', g: 3.3, G: 'D.16:1.1#22303a L.5:1.15 L.84:1.15', U: ['r3:1.1', '0'], at: [[.16, .5, .84]], t: 's', y: [all(1)] }],
  192513229: [416.4, -208.1, 9.9, '#d6dadd', { g: 3, G: 'D.14:.9#dfe3e4 W.5:.9 W.85:.9', U: ['brr:.95', 'brr:.95'], at: [[.2, .6, .86], [.2, .6, .86]], p: [.45, '#4f5a61'] }],
  192513219: [411.5, -213.6, 11.6, WHITE, { g: 3.1, G: `D.22:1${BLACK} B.72:.95`, U: ['l2:1', '0', '0'], at: [[.25, .72]], y: [all(1, 2, .5)], p: [.5, '#4f5a61'] }],
  192513221: [[405.55, -215.85, 8.9, WHITE, { g: 3.1, G: `D.28:1${BLACK} B.72:1.05`, U: ['r2:1', 'w2:.95'], at: [[.28, .72], [.28, .72]], t: 's', p: [.95, STONE, 'ashlar'] }], [408.35, -214.75, 0, WHITE, { g: 3.1, G: 'B.5:1.4', U: ['0', '0'], p: [.95, STONE, 'ashlar'] }]],
  // Low house; teal doors under a gallery; the tall one with the long iron balcony; then the row with one gallery after another
  192513232: [399.15, -221.4, 6, WHITE, { g: 3, G: 'D.07:.9#2d3b36 D.27:1#2d2620 W.5:.7 B.68:.9 B.91:.95', U: ['w5:1'], at: [[.07, .27, .48, .68, .91]], t: 's', f: '#2b3d38', p: [.8, '#b1a58f'] }],
  192513228: [393, -226.5, 8.8, WHITE, { g: 3, G: `D.27:.95${TEAL} D.74:1.1${TEAL}`, U: ['w2:1', '0'], at: [[.27, .74]], t: 's', f: TEAL, y: [all(1, 1, .85)], p: [.7, '#a89f92'] }],
  192513227: [388.05, -230.5, 11, WHITE, { g: 2.9, G: `D.2:1.05${GREEN} B.74:1.15`, U: ['l2:1.1', 'l3:1', '0'], at: [[.2, .74], [.2, .5, .8]], t: 's', y: [all(2, 2, .8)], p: [.8, STONE, 'ashlar'] }],
  192513231: [380.55, -236.5, 8.6, WHITE, { g: 2.9, G: `D.08:.9${BLACK} D.35:1#5a3a2a B.6:1 B.88:1`, U: ['w4:1', '0'], at: [[.1, .35, .62, .88]], t: 's', y: [all(1)], p: [.9, BLUE] }],
  192513223: [372, -243.45, 8.8, WHITE, { g: 3, G: 'D.07:.9#2d2620 B.3:1 D.56:1.15#dcdcd6 B.86:1.1', U: ['w4:1.05', '0'], at: [[.09, .31, .56, .86]], t: 's', y: [all(1, 1, .7)], p: [.85, '#8b8c90'] }],
  192513217: [364.9, -249.05, 8.8, WHITE, { g: 2.9, G: 'D.16:1#dcdcd6 B.5:1 B.84:1.05', U: ['r3:1', '0'], at: [[.16, .5, .84]], t: '#858c98', y: [all(1)], p: [.5, '#858c98'] }],
  192513226: [358.9, -253.25, 10.6, WHITE, { g: 2.9, G: 'D.27:1#1f5a34 G.68:2.2#1f5a34', U: ['l3:1', '0', '0'], at: [[.2, .48, .78]], t: '#cfcabf', y: [all(1, 2)], p: [.6, '#9aa0a0'] }],
  // Old house with fallen plaster, in two parts
  192513218: [[350.3, -257.45, 8.4, '#c9c6bd', { g: 2.9, G: 'B.13:1 D.42:1.15#4a3326 D.88:1#2f4a44', U: ['www0w:1', 'lb00w:1'], at: [[.13, .42, .62, .75, .88], [.13, .42, .62, .75, .88]], t: 's', f: '#d3d2cb', a: [[.5, .6, 0, 2.2, '#8d877b'], [.2, .32, 2.4, 4.4, '#a59f92'], [.92, 1, 1, 5, '#a8a296']], p: [.7, '#8f938f'] }], [341.05, -260.8, 0, '#c9c6bd', { g: 2.9, G: 'B.2:.9 B.7:1', U: ['w3:1', 'w0:1'], at: [[.18, .5, .82], [.16, .7]], t: 's', f: '#d3d2cb', y: [[.42, .98, 1, 1, '#d6d5ce', .6]], p: [.7, '#8f938f'] }]]
};
// Balconies over several windows: id, from, to, upper floor
const LONG = [[192521846, .2, .92, 1], [1244224717, .03, .97, 0], [192513227, .01, .99, 1], [192513219, .02, .7, 0], [192521868, .2, .58, 1], [192513218, .3, .54, 1]];
// Middle of the carriageway; fronts of both sides
const MID = [[423, -190], [411, -202.5], [401.5, -211], [387.5, -222.3], [372, -234], [358, -243.5], [348, -249], [340, -252.3]];
const SOUTH = [[413, -188.2], [407.9, -193.6], [397.4, -204.1], [387.4, -213.1], [376.9, -222.6], [363.7, -232.8], [350.8, -242.7], [342.7, -246.8]], NORTH = [[425.7, -197.6], [413.5, -211.3], [403.5, -217.8], [391.2, -228], [376.2, -240], [362, -251.2], [355.8, -255.3], [344.8, -259.6]];
const kerb = s => MID.map(([x, z], i) => { const a = MID[Math.max(0, i - 1)], b = MID[Math.min(MID.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [x - dz / l * 3.5 * s, z + dx / l * 3.5 * s]; });
// Granite slabs from the houses to the kerb
export function rodasSurface(fill) { for (const [P, s] of [[SOUTH, -1], [NORTH, 1]]) fill([[...P, ...kerb(s).reverse()].flat()], 'slab'); }
export function planRowRodas(W) {
  planTerrace(W, ROWS);
  // Low walls where the pavements rise above the carriageway
  W.barriers.push({ k: 'wall', h: .6, p: kerb(-1).slice(4, 7).flat(), m: 'rubble' }, { k: 'wall', h: .6, p: kerb(1).slice(5, 7).flat(), m: 'rubble' });
}
export function rowRodas(B, K, W, c) {
  terrace(B, K, W, c, ROWS);
  for (const [id, a, z, i] of LONG) { const b = W.buildings.find(b => b.id === id); if (!b) continue; const { o: [, , , , o], e } = rowsOf(b, ROWS)[0], y = Math.min(W.ground(...e[0]), W.ground(...e[1])), f = Frame.wall(B, ...e[0], ...e[1], y), L = f.length, up = u => { const p = f.p(u, 0, .5); return W.ground(p[0], p[2]) - y; }, g = Math.max(up(0), up(L)) + o.g; balcony(f, a * L, z * L, g + (b.y + b.h - y - g) / o.U.length * i + .12, c, .75); }
}
