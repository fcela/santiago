// North side of the French Way between Rúa de Cruz Gallástegui and the chapel of San Lázaro, from street panoramas of August 2026 (Mapillary):
// the block with shops behind the parking bays, the tiled house, the yellow warehouse, the white house with blue bands, the rubble barn, the orange house and the houses at the back of the small square. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { vine } from './parra.js';
import { roundTree } from './prazafonseca.js';
import { planTerrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e6e5e0', PANEL = '#c6c1b5', NAVY = '#2f3068', ORANGE = '#dfab6b', GRANITE = '#a3967f', GREEN = '#25382f', CREAM = '#cdbd95';
const at = [.035, .21, .285, .36, .44, .52, .575, .63, .69, .885, .955], tall = 'wwqwwwqwwww:1.3,1.3,1.2,1.3,1.3,1.3,1.2,1.3,1.3,1.3,1.3', F = groundFloors([], GRANITE, WHITE);
Object.assign(F.T, {
  // Shed with a gable at the back of the yard beside the blue and white house
  1117491677: [2020.3, -722.7, 4.3, '#dcdad3', { m: 'plaster', g: 4.2, G: 'G.5:4#e9e9e6', U: [] }],
  1753285: [[1963.6, -738.1, 9.2, PANEL, { m: 'ashlar', g: 3.5, f: WHITE, gm: 'plaster', gc: '#dcdad3', G: `F.06:3.6${GREEN} D.12:1.1#3a3530 F.165:1.4#d8d6d0 R.215:2.2#8f8478 F.3:4${GREEN} W.4:1.3 F.47:4#c9cf4a R.575:2.6#cfcfca D.65:1#2c2b29 D.69:1#2c2b29 O.86:9.6`, U: [tall, tall], at: [at, at], y: [[.08, .165, 0, 1, WHITE], [.725, .85, 0, 1, WHITE]], n: [[.015, .105, 2.75, 3.25, '#2f7a4d'], [.24, .36, 2.75, 3.3, '#b3262c'], [.415, .53, 2.8, 3.3, '#efeee9']], w: [[.745, .975, 2.65, '#2b2a2a', 1.6]] }], [1988.2, -748.5, 0, PANEL, { m: 'ashlar', g: 3.5, f: WHITE, gm: 'plaster', gc: '#dcdad3', G: 'O.5:5', U: ['w1:1.2', 'w1:1.2'], w: [[.12, .88, 2.65, '#2b2a2a', 1.4]] }], [1985.3, -745.2, 0, PANEL, { m: 'ashlar', g: 3.5, G: '', U: [] }]],
  1117491675: [[2002.4, -715.6, 6.1, '#a4a49e', { g: 2.9, gc: '#9fb3a6', t: '#dcdad2', f: '#dcdad4', G: 'M.14:1.05#dbd9d3 M.76:1.1#dbd9d3', U: ['w3:1.05'], at: [[.17, .5, .82]], n: [[.38, .55, .75, 2.15, '#b9704f']], p: [.3, '#c9c6bc'] }], [2001.5, -727.9, 0, '#c4beaf', { g: 2.9, G: '', U: [] }]],
  1117491676: [2010.2, -713.4, 4.3, '#c3b37c', { g: 4.2, G: 'G.7:3.1#b7b6b0', U: [], n: [[.12, .36, 1.35, 2.35, '#dfb23c']] }],
  1117491683: [[2023.1, -703.4, 5.6, WHITE, { g: 2.85, t: NAVY, f: WHITE, G: 'W.42:.85 d.82:1.05#e9e8e4', U: ['w2:.95'], at: [[.42, .84]], a: [[0, .045, 0, 5.6, NAVY], [.955, 1, 0, 5.6, NAVY], [0, 1, 2.75, 2.95, NAVY], [0, 1, 5.35, 5.6, '#2a2a30']], p: [.18, NAVY] }], [2020.6, -705.9, 0, WHITE, { g: 2.85, G: '', U: [] }], [2022.2, -710.3, 0, WHITE, { g: 2.85, G: '', U: [] }]],
  1177231362: [2030, -702.7, 4.3, '#b7a983', { g: 4.2, G: 'G.34:2.9#dba63a', U: [], n: [[.68, .95, 1, 1.9, '#dedcd5']] }],
  1117491681: [[2036.9, -699.8, 4.6, '#857a69', { m: 'rubble', g: 3, t: 's', f: '#3f6a56', G: `D.3:1.3${GREEN}`, U: ['w1:1.05'], at: [[.36]] }], [2041.8, -704.2, 0, '#857a69', { m: 'rubble', g: 4.5, t: 's', f: GREEN, G: `O.22:1.5 D.5:1.1${GREEN} W.8:.9`, U: [] }]],
  1117491684: [[2069.5, -694.9, 5.6, ORANGE, { g: 2.8, t: 's', f: WHITE, G: `W.12:1.45 D.27:1.05#dcdbd6 W.72:1.05${GREEN}`, U: ['r3:.95'], at: [[.14, .27, .72]], p: [.45, '#d58f66'], a: [[.675, .765, 2.2, 3.4, GRANITE, 'ashlar'], [.225, .315, 2.3, 3.4, GRANITE, 'ashlar']] }], [2077.2, -697, 0, ORANGE, { g: 2.8, t: 's', f: GREEN, G: `D.55:1.1${GREEN}`, U: ['w1:1'], at: [[.55]], p: [.45, '#d58f66'] }], [2063.3, -699.2, 0, ORANGE, { g: 2.8, t: 's', f: WHITE, G: '', U: ['w1:.9'], at: [[.4]], p: [.45, '#d58f66'] }]],
  1270424710: [2062.1, -709.3, 3.2, WHITE, { g: 3.1, t: 's', G: 'D.2:1#6b4226 W.68:1', U: [], p: [.3, GRANITE] }],
  1117491680: [2055.3, -710.5, 5.4, WHITE, { g: 3, f: WHITE, G: 'M.4:2.7#3f70ab M.86:1#dcdbd6', U: ['w2:1.15'], at: [[.34, .84]] }],
  1117491678: [2048.9, -712, 5.4, '#a29d91', { g: 3, G: 'G.52:3.4#8e9291', U: ['q1:2.6'], at: [[.55]] }],
  1177231352: [[2086.6, -691, 5.2, WHITE, { g: 2.7, t: '#aaa294', f: '#8b8375', G: 'D.2:1.1#4b3a30 W.67:1.1#5d3028', U: ['w2:1.05'], at: [[.3, .73]], p: [.5, '#8fa6b4'] }], [2085.4, -695.7, 0, WHITE, { g: 2.7, G: 'D.35:.85#4f7a5c', U: [], p: [.5, '#8fa6b4'] }]],
  1117491685: [[2083.8, -705.4, 9, WHITE, { g: 3, gc: '#cbb88f', f: GREEN, G: 'W.2:.9 W.52:.9 W.83:.9', U: ['r3:.75', 'r3:.75'] }], [2082, -709.4, 0, WHITE, { g: 3, gc: '#cbb88f', f: GREEN, G: '', U: ['r1:.75', 'r1:.75'] }]],
  1270424718: [2093.9, -689.4, 6.2, WHITE, { g: 2.9, t: CREAM, f: WHITE, G: 'd.24:1.6#eceae5 G.72:2.7#e3e2dd', U: ['w2:1.4'], at: [[.25, .8]], a: [[0, .035, 0, 6.2, CREAM]], p: [.8, CREAM] }]
});
// Round trees between the parking bays and the road, counted along the road from the traffic lights
const TREES = [1.6, 7, 14, 19, 24, 31].map(s => [1971 - .958 * s, -721.7 - .287 * s]);
const strip = (a, b, s0, s1) => [[s0, a], [s1, a], [s1, b], [s0, b]].flatMap(([s, d]) => [1969 - .958 * s + .287 * d, -715 - .287 * s - .958 * d]);
export const PAVED = { asphalt: [strip(9.5, 23, -10, 32)], gravel: [strip(5.5, 9.5, 0, 34)], slab: [strip(1, 5.5, -6, 34), [1997, -716.5, 2010, -713, 2012, -722, 2028, -722, 2036, -712, 2046, -712.5, 2066, -709, 2070, -695, 2086, -692, 2086, -688, 2064, -692.5, 2040, -698, 2020, -702.5, 1996, -709.5]] };
export function planBorobo(W) {
  { const b = W.buildings.find(b => b.id === 1117491677), up = 1.7 / .44; b.k = 'house'; b.roof = { v: [2018.6, -738.6, 0, 2025.7, -737.8, 0, 2024.1, -722.2, 0, 2016.5, -723.1, 0, 2022.15, -738.2, up, 2020.3, -722.65, up], p: [[2, 5, 4, 1], [0, 4, 5, 3]] }; b.flush = i => i % 2 === 0; }
  planTerrace(W, F.T); W.trees = W.trees.filter(t => Math.hypot(t[0] - 2059.6, t[1] + 705.2) > 2 && Math.hypot(t[0] - 2047, t[1] + 706) > 2); for (const [x, z] of [...TREES, [2059.4, -704.6]]) W.disc(x, z, .4); W.city.lamp = W.city.lamp.filter(l => !TREES.some(t => Math.hypot(t[0] - l[0], t[1] - l[1]) < 1.5));
  const b = W.buildings.find(b => b.id === 1117491681); b.roof = { v: [2033.45, -700.57, 0, 2035.99, -711.77, 0, 2043.28, -709.43, 0, 2040.34, -699.03, 0, 2036.9, -699.8, 2.3, 2039.63, -710.6, 2.3], p: [[1, 5, 4, 0], [3, 4, 5, 2]] }; b.flush = i => i % 2 === 1;
}
export function borobo(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); const R = random(1675), S = lin('#857a69', .5);
  { const b = W.buildings.find(b => b.id === 1117491677), y = b.y + b.h; for (const [p, q] of [[[2016.5, -723.1], [2024.1, -722.2]], [[2025.7, -737.8], [2018.6, -738.6]]]) { const f = Frame.wall(B, ...p, ...q, y), l = f.length; B.poly('plaster', [f.p(0, 0, 0), f.p(l, 0, 0), f.p(l / 2, 1.7, 0)], [[0, 0], [l, 0], [l / 2, 1.7]], new THREE.Color('#dcdad3').toArray().concat(0), f.n); } }
  { const b = W.buildings.find(b => b.id === 1117491681), y = b.y + b.h; for (const [p, q] of [[[2033.45, -700.57], [2040.34, -699.03]], [[2043.28, -709.43], [2035.99, -711.77]]]) { const f = Frame.wall(B, ...p, ...q, y), l = f.length; B.poly('rubble', [f.p(0, 0, 0), f.p(l, 0, 0), f.p(l / 2, 2.3, 0)], [[0, 0], [l, 0], [l / 2, 2.3]], S, f.n); }
    const f = Frame.wall(B, 2040.34, -699.03, 2043.28, -709.43, b.y), l = f.length; for (const u of [2, 5, 8]) K.rod(f, [u, 0, 2], [u, 2.5, 2], .03, 'iron', 5, lin('#5c5f5c')); vine(f, 1.5, 8.6, 2.45, 2.8, .1, 2.3, 1500, R); }
  for (const [x, z] of TREES) roundTree(B, K, R, x, W.ground(x, z), z, 2.7, 2.2, ['#4d7a2a', '#3c6420', '#5d8c33', '#6b9a3c', '#2f521b']);
  roundTree(B, K, R, 2059.4, W.ground(2059.4, -704.6), -704.6, 1.9, 1.9, ['#8f9a35', '#a3a83c', '#78882e', '#b0ad48', '#5f6f28']);
  // Broad chimney of the orange house
  { const b = W.buildings.find(b => b.id === 1117491684), f = Frame.wall(B, 2062.6, -696.4, 2076.4, -693.4, b.y + b.h), l = f.length; f.box('plaster', l - 2.4, -.3, -2.6, l - .7, 3.3, -1.2, lin(ORANGE), ''); f.box('trim', l - 2.5, 3.3, -2.7, l - .6, 3.5, -1.1, lin('#3b3936'), ''); }
}
