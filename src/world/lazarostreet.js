// Rúa de San Lázaro between the chapel square and the roundabout, from street pictures of February and March 2026 (Mapillary) and the aerial picture: asphalt up to the kerbs, pale strip between the lanes, parked cars, glass bank and containers, arrow sign,
// tall trees, and the gabled roofs of the two houses beside the café tent.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { random } from './houses.js';
import { facing, passRight } from './roadsigns.js';
import { container } from './valinostreet.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const NORTH = [[2143.9, -679.8], [2149, -679.2], [2166.7, -677.9], [2175.7, -676.3], [2188.6, -675], [2200.7, -673.5], [2216.2, -671.8], [2231.6, -670.2], [2236.5, -667.6], [2242.8, -666.8], [2260.3, -665.1], [2268, -664.3]];
const SOUTH = [[2145.7, -671.4], [2166.7, -669.2], [2176, -667.4], [2193.6, -664.9], [2208.8, -662.8], [2224.4, -660.7], [2230.7, -659.5], [2244.6, -655.4], [2258.5, -653.3], [2265, -652.6]];
const FENCE = [[2268, -669], [2262, -669.6], [2250, -671.1], [2200, -677.3], [2186.6, -679], [2166, -681.5], [2144, -682.5]], WALLS = [[2265, -650], [2244.6, -652.6], [2230, -655.6], [2192, -660.6], [2176, -665], [2146, -669.5]];
const STRIP = [[2182, -669.85], [2201.9, -667.75], [2222.6, -665.6], [2232.6, -664.6], [2232.6, -663.3], [2201.9, -667.1], [2182, -669.6]];
const DIR = [.992, .124], HOUSES = [[1177326863, [[2214.6, -650.3], [2222.8, -649.2], [2223.8, -656.9], [2215.6, -658]], 1.9, '#cfccc4', 0], [1177326862, [[2206.9, -651.3], [2214.6, -650.3], [2215.6, -658], [2208, -659]], 1.8, '#a3a085', 1]];
const CARS = [[2200.9, 'hatch', '#3d4650'], [2206.4, 'saloon', '#70767a'], [2212, 'hatch', '#d5d5d0'], [2217.6, 'tall', '#70767a']], BINS = [[2222.3, 1], [2224.9, 0], [2227, 0], [2229.1, 0]], ARROW = [2253.4, -661.7];
const SOUTHTREES = [[2182.5, -662.6, 8.6, 0, 5.4, 1], [2237, -656, 10.5, 0, 5.6, 1]], bay = x => { let i = 1; while (NORTH[i][0] < x) i++; const [a, b] = [NORTH[i - 1], NORTH[i]], t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
export function lazaroStreetSurface(fill) { fill([[...NORTH, ...FENCE].flat()], 'flag'); fill([[...SOUTH, ...WALLS].flat()], 'flag'); fill([[...NORTH, ...[...SOUTH].reverse()].flat()], 'asphalt'); fill([STRIP.flat()], 'concrete'); }
export function planLazaroStreet(W) {
  for (const [id, [a, b, c, d], rise] of HOUSES) { const q = W.buildings.find(q => q.id === id), up = rise / .44, m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, up]; q.roof = { v: [a, b, c, d].flatMap(p => [...p, 0]).concat(m(a, d), m(b, c)), p: [[0, 4, 5, 1], [2, 5, 4, 3]] }; q.flush = i => i % 2 === 1; }
  W.trees = W.trees.filter(t => t[2] >= 12 || ![[2182.5, -662.6], [2237, -656], [2256.2, -673.2], [2237.4, -674.4]].some(q => Math.hypot(q[0] - t[0], q[1] - t[1]) < 6.5)); W.trees.push(...SOUTHTREES);
  W.city.bollard = W.city.bollard.filter(([x, z]) => Math.hypot(x - 2252.8, z + 661.5) > 1);
  for (const [x] of CARS) for (const d of [-1.3, 0, 1.3]) { const p = bay(x + d); W.disc(p[0], p[1] + 1.15, .9); } for (const [x] of BINS) { const p = bay(x); W.disc(p[0], p[1] + .9, .9); } W.disc(...ARROW, .2);
  W.city.zebra = W.city.zebra.filter(p => !(Math.hypot(p[0] - 2230, p[1] + 657.5) < 7)); // no crossing at the mouth of the yard
}
export function lazaroStreet(B, K, W) {
  const R = random(2200), near = K.fine !== false;
  for (const [x, k, col] of CARS) { const p = bay(x); car(B, p[0], p[1] + 1.15, Math.atan2(-DIR[0], -DIR[1]), R, W, k, col); }
  for (const [x, glass] of BINS) { const p = bay(x); if (!glass) { container(B, K, W, p[0], p[1] + .85, ...DIR); continue; } const f = facing(B, W, [p[0], p[1] + .9], -DIR[1], DIR[0]), G = lin('#2c6b45'); f.lathe('paint', [[.72, .12], [.82, .2], [.82, 1.25], [.74, 1.52], [.5, 1.74], [.2, 1.82], [0, 1.83]], 0, 0, 0, near ? 22 : 10, G); for (const w of [-1, 1]) K.rod(f, [0, 1.42, w * .7], [0, 1.42, w * .8], .11, 'paint', 10, lin('#101412')); f.box('paint', -.16, .75, .8, .16, 1.05, .835, lin('#c9ccc2'), ''); }
  passRight(K, facing(B, W, ARROW, -DIR[0], -DIR[1]));
  for (const [id, [a, b, c, d], rise, col, west] of HOUSES) { const q = W.buildings.find(q => q.id === id), y = q.y + q.h; for (const [p, r] of west ? [[b, c], [d, a]] : [[b, c]]) { const f = Frame.wall(B, ...p, ...r, y), l = f.length; B.poly('plaster', [f.p(0, -.05, 0), f.p(l, -.05, 0), f.p(l / 2, rise, 0)], [[0, 0], [l, 0], [l / 2, rise]], lin(col, .5), f.n); if (!west) { f.box('trim', l / 2 - .62, -.2, 0, l / 2 + .32, .95, .03, lin('#8f8779'), ''); f.rect('pane', l / 2 - .5, -.1, l / 2 + .2, .85, .035, lin('#2c2f30')); f.box('paint', l / 2 - .18, -.1, .035, l / 2 - .12, .85, .05, lin('#dcdcd8'), ''); } } }
}
