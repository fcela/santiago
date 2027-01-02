// Surface and furniture of Rúa dos Concheiros as rebuilt around 2022, from the pictures of 2022 and 2024 on Mapillary: dark exposed aggregate from wall to wall, flush granite strips along both sides of the roadway and across it,
// brown surfacing beside the four planted beds, granite flags at the crossing of Rúa de Triacastela and in the square at the south end, concrete blocks to sit on, stone cubes along the balustrade, lamps on cables.
// The beds are placed by the trees of the city's survey.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { random } from './houses.js';
import { car } from './cars.js';
import { roadMark } from './concheirossul.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const C = [[868.9, -141.9], [870.7, -143.6], [872, -145.2], [874.1, -148], [907.4, -199.2], [910.9, -205.8], [912.9, -210.7], [914.3, -215.4], [916.6, -226.4], [920.6, -250.4], [929.2, -307.8], [936.4, -363], [940.5, -382.5], [944.1, -393.5], [952.4, -411.8]];
const normal = i => { const a = C[Math.max(0, i - 1)], b = C[Math.min(C.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
// Point u metres to the east of the middle of the street at the height z on the map, and the direction to the east there
const at = (z, u = 0) => { let i = 0; while (i < C.length - 2 && C[i + 1][1] > z) i++; const [a, b] = [C[i], C[i + 1]], t = Math.max(0, Math.min(1, (z - a[1]) / (b[1] - a[1]))), n = normal(i), m = normal(i + 1), nx = n[0] + (m[0] - n[0]) * t, nz = n[1] + (m[1] - n[1]) * t; return [a[0] + (b[0] - a[0]) * t + nx * u, a[1] + (b[1] - a[1]) * t + nz * u, nx, nz]; };
const along = (z0, z1, u) => { const p = []; for (let z = z0; z > z1; z -= 4) p.push(...at(z, u).slice(0, 2)); p.push(...at(z1, u).slice(0, 2)); return p; }, across = (z, a, b) => [...at(z, a).slice(0, 2), ...at(z, b).slice(0, 2)];
const band = (z0, z1, a, b) => { const p = along(z0, z1, a), q = along(z0, z1, b), r = []; for (let i = q.length - 2; i >= 0; i -= 2) r.push(q[i], q[i + 1]); return [...p, ...r]; };
// Beds: [south end, north end], with the trees inside them
const BEDS = [[-257.5, -281], [-299, -323], [-341.5, -365], [-381, -404]], BED = [3.4, 6.1], inStreet = ([x, z], z0 = -409, z1 = -150) => { if (z > z1 || z < z0) return false; const [a, b] = at(z); return Math.hypot(x - a, z - b) < 10.5; };
export function concheirosSurface(line, fill) {
  line(C.flat(), 21, 'aggregate'); line([845.2, -130.9, 858.6, -135.4, 864.1, -138.2, 868.9, -141.9, 872, -145.2, 875.5, -150], 21, 'slab');
  fill([band(-150, -206, 3.2, 9)], 'slab'); line(along(-213, -246, 0), 21, 'slab'); fill([band(-221, -236, -2.4, 9.8)], 'aggregate');
  for (const [a, b] of BEDS) { fill([band(a, b, -2.7, 3.2)], 'resin'); for (const z of [a, b]) line(across(z, -10, 10), .55, 'slab'); }
  line(along(-150, -409, -3.1), .95, 'slab'); line(along(-246, -409, 3.2), .45, 'slab'); for (const z of [-165, -181, -197]) line(across(z, -9, 3.2), .55, 'slab');
  for (const [a, b] of BEDS) fill([band(a - 1, b + 1, ...BED)], 'gravel');
}
const CUBES = [], BLOCKS = [-384, -350, -345, -334, -329, -314, -290, -285, -264, -259], POSTS = [[-203, 6.3], [-206, 5.8], [-209.5, 5.6], [-213, 5.6], [-217, 5.8], [-220.5, 6]];
// Cars standing at an angle between the beds: [height on the map, metres to the east, reversed in, kind, paint], as in the pictures of 9 September 2024; marks with the limit of 20: [height, metres, read going south]
const CARS = [[-246, 6.4, 0, 'hatch', '#e6e7e7'], [-284, 6.1, 0, 'hatch', '#4b5057'], [-287.3, 6.2, 0, 'saloon', '#5f666e'], [-290.6, 6.1, 0, 'hatch', '#c9cccd'], [-293.9, 6.2, 0, 'hatch', '#8d2024'], [-297.1, 6.1, 0, 'hatch', '#e3e4e2'], [-326, 6.1, 0, 'hatch', '#2f567f'], [-329.6, 6.5, 1, 'van', '#e5e6e6'], [-333.2, 6.3, 1, 'tall', '#e5e6e6'], [-337, 6.3, 0, 'tall', '#e9e9e7']], MARKS = [[-251, .9, 0], [-294, -.9, 1], [-328, .7, 0]];
const parked = ([z, u, back]) => { const [x, y, nx, nz] = at(z, u), s = back ? -1 : 1, q = .62; return [x, y, Math.atan2(s * (nx * Math.cos(q) - nz * Math.sin(q)), s * (nz * Math.cos(q) + nx * Math.sin(q)))]; };
export function planConcheirosGround(W) {
  const c = W.city, row = q => inStreet(q); CUBES.push(...c.bollard.filter(([x, z]) => z < -157 && z > -201 && inStreet([x, z])));
  c.bollard = c.bollard.filter(q => !row(q)); c.lamp = c.lamp.filter(q => !(row(q) && q[1] < -245)); c.lamp.push(at(-398, -3.4).slice(0, 2)); c.bin = c.bin.filter(q => !(row(q) && q[1] < -250)); c.pit = c.pit.filter(q => !row(q)); c.paint = c.paint.filter(l => !row(l));
  // Trees that no picture of the street shows: the surveyed ones on the west pavement, and heights measured by laser that belong to the houses
  W.trees = W.trees.filter(([x, z]) => { if (!inStreet([x, z], -409, -140)) return true; const [a, b, nx, nz] = at(z), u = (x - a) * nx + (z - b) * nz; return u > 1.5 || z < -205 && z > -240 && u > -7; });
  for (const [a, b] of BEDS) { const m = (a + b) / 2; for (let z = a - 1.4; z > b + 1; z -= .8) for (const u of [BED[0] + .5, BED[1] - .5]) { const [x, y] = at(z, u); if (!W.trees.some(t => Math.hypot(t[0] - x, t[1] - y) < 1.1)) W.disc(x, y, .5); } for (const z of [m + 4.5, m - 4.5]) { const [x, y, nx, nz] = at(z, 3.05); c.bench.push([x, y, Math.atan2(-nx, -nz), 3.6]); } }
  // The surveyed trees stand in the beds beside the roadway, with crowns of four to five metres
  for (const t of W.trees) if (inStreet(t, -406, -240) || [[959, -416.7], [965.8, -426.4], [973.2, -437.4]].some(q => Math.hypot(t[0] - q[0], t[1] - q[1]) < .5)) { t[2] = 8 + (Math.abs(t[1]) * 7 % 1.6); t[4] = 2.5; t[5] = 1; }
  for (const [z, u, south] of MARKS) { const [x, y, nx, nz] = at(z, u); roadMark(c, x, y, Math.atan2(nz, nx) * 180 / Math.PI + (south ? 180 : 0)); } for (const q of CARS) { const [x, z, a] = parked(q); for (const d of [-1.3, 0, 1.3]) W.disc(x + Math.sin(a) * d, z + Math.cos(a) * d, .8); }
  for (const [x, z] of CUBES) W.disc(x, z, .36); for (const z of BLOCKS) for (const d of [-.6, 0, .6]) W.disc(...at(z + d, -4.5).slice(0, 2), .4); for (const [z, u] of POSTS) W.disc(...at(z, u).slice(0, 2), .15);
}
const LEAF = ['#4c6a30', '#5d7a38', '#3a5526', '#6c8542', '#2c4420'].map(h => lin(h)), LAVENDER = ['#7d8a78', '#66755f', '#8f8a99', '#56664e'].map(h => lin(h)), STEEL = lin('#4b4d4f', .2), CONCRETE = lin('#a5a29a'), SOIL = lin('#4a3a2c'), IRON = lin('#2a2c2e', .2);
const leaf = (B, R, o, s, c) => { const a = R() * 6.283, e = (R() - .3) * 1.4, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], w = [-Math.sin(a), (R() - .5) * .8, Math.cos(a)], q = (i, j) => o.map((v, k) => v + d[k] * s * i + w[k] * s * j); B.poly('paint', [q(0, 0), q(.5, .32), q(1, 0), q(.5, -.32)], [[0, .5], [.5, 1], [1, .5], [.5, 0]], c); };
export function concheirosGround(B, K, W) {
  const near = K.fine !== false, R = random(2022), P = (z, u, v = 0) => { const [x, y] = at(z, u); return [x, W.ground(x, y) + v, y]; }, frame = (z, u) => { const [x, y, nx, nz] = at(z, u); return new Frame(B, [x, W.ground(x, y), y], [nz, 0, -nx], [nx, 0, nz]); }, rod = (a, b, r, c = STEEL) => { const f = { B, p: (x, y, z) => [x, y, z], n: [0, 1, 0] }; K.rod(f, a, b, r, 'iron', near ? 6 : 4, c); };
  for (const [a, b] of BEDS) { const z0 = a - 1, z1 = b + 1, L = z0 - z1;
    // Low steel rail round the bed
    const ring = []; for (let z = z0; z > z1; z -= 2.4) ring.push([z, BED[0]]); ring.push([z1, BED[0]]); for (let z = z1; z < z0; z += 2.4) ring.push([z, BED[1]]); ring.push([z0, BED[1]], [z0, BED[0]]);
    for (let i = 0; i + 1 < ring.length; i++) { rod(P(...ring[i], .32), P(...ring[i + 1], .32), .014); rod(P(...ring[i], -.05), P(...ring[i], .33), .012); }
    for (let z = z0; z > z1 + .1; z -= 2) { const e = Math.max(z1, z - 2); B.quad('plaster', P(z, BED[0], .05), P(z, BED[1], .05), P(e, BED[1], .05), P(e, BED[0], .05), 0, 0, 2, 2, SOIL, [0, 1, 0]); }
    // Shrubs at both ends, lavender in the middle
    for (let i = Math.round(L * 8); i--;) { const t = R(), z = z0 - .4 - t * (L - .8), tall = t < .27 || t > .73, u = BED[0] + .35 + R() * (BED[1] - BED[0] - .7), h = tall ? .75 + R() * .45 : .4 + R() * .15, r = tall ? .42 : .3, o = P(z, u), set = tall ? LEAF : LAVENDER;
      for (let k = near ? 110 : 16; k--;) { const g = R() * 6.283, s = Math.sqrt(R()) * r, y = Math.pow(R(), .7) * h * (1 - s / r * .35); leaf(B, R, [o[0] + Math.cos(g) * s, o[1] + y, o[2] + Math.sin(g) * s], (near ? .07 : .24) + R() * .04, set[R() * set.length | 0]); } } }
  for (const z of BLOCKS) { const f = frame(z, -4.5); f.box('plaster', -.95, -.2, -.27, .95, .48, .27, CONCRETE); }
  for (const [x, z] of CUBES) { const f = new Frame(B, [x, W.ground(x, z), z], [at(z)[3], 0, -at(z)[2]], [at(z)[2], 0, at(z)[3]]); f.box('ashlar', -.27, .06, -.27, .27, .55, .27, lin('#a49a86')); f.box('iron', -.16, -.1, -.16, .16, .07, .16, IRON, ''); }
  for (const [z, u] of POSTS) frame(z, u).box('iron', -.055, -.1, -.055, .055, .95, .055, IRON);
  for (const q of CARS) { const [x, z, a] = parked(q); car(B, x, z, a, R, W, q[3], q[4]); }
  { // Glass bank and blue paper container at the south end of the first bed
    const f = frame(-255.6, 6.6); f.lathe('paint', [[.78, .05], [.8, .5], [.76, 1], [.58, 1.4], [.3, 1.6], [0, 1.66]], 0, 0, 0, 18, lin('#26352d')); for (const s of [-1, 1]) f.box('paint', s * .55 - .14, 1.02, .2, s * .55 + .14, 1.28, .62, lin('#0e1412'), ''); const g = frame(-253.4, 6.6); g.box('paint', -.65, .12, -.55, .65, 1.25, .55, lin('#1e3f86'), ''); g.box('paint', -.7, 1.25, -.6, .7, 1.42, .6, lin('#1a3672'), ''); g.box('paint', -.45, 1, .55, .45, 1.14, .57, lin('#0c1526'), ''); }
  // Steel chutes for litter and hoops for bicycles between the beds
  for (const z of [-248.5, -250.5, -253, -368, -369.6, -371.2, -374, -375.6]) { const f = frame(z, 4.3); f.box('metal', -.42, -.1, -.35, .42, 1.02, .35, STEEL); f.box('metal', -.3, 1.02, -.3, .3, 1.12, .1, STEEL); W.disc(...at(z, 4.3).slice(0, 2), .45); }
  for (const z of [-377, -378, -379]) { rod(P(z, 3.7, 0), P(z, 3.7, .8), .025); rod(P(z, 4.5, 0), P(z, 4.5, .8), .025); rod(P(z, 3.7, .8), P(z, 4.5, .8), .025); }
  // Round lamps on cables from front to front
  const reach = (z, s) => { let u = 5; while (u < 14 && !W.blocked(...at(z, s * u).slice(0, 2))) u += .15; return s * u; };
  for (const z of [-172, -188, -206, -252, -270, -292, -311, -332, -353, -373, -390]) { const a = P(z, reach(z, -1)), b = P(z, reach(z, 1)), top = Math.max(a[1], b[1]) + 6.7, q = t => [a[0] + (b[0] - a[0]) * t, top - 1.1 * 4 * t * (1 - t) * .5, a[2] + (b[2] - a[2]) * t]; for (let i = 0; i < 10; i++) rod(q(i / 10), q((i + 1) / 10), .012, IRON); const m = q(.45), f = new Frame(B, [m[0], m[1] - .32, m[2]], [1, 0, 0], [0, 0, 1]); f.lathe('metal', [[0, 0], [.27, 0], [.3, .05], [.3, .14], [.1, .2], [.03, .32], [0, .32]], 0, 0, 0, near ? 18 : 10, STEEL); }
}
