// Rúa de Belvís from the fork with Rúa dos Lagartos to the convent church: the terrace of two-storey houses on the east side, the row of five houses with white galleries on a raised path behind a hedge,
// the low cottages, the stone house and the long garden wall on the west side. From a drive of 19 September 2024 (Mapillary); hedge, path and garden wall stand where the national aerial photograph has them.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { hedge } from './dressing.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { lantern } from './palaces.js';
import { rail } from './sanfrancisco.js';
import { planTerrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#93836f', GREY = '#858d98', PALE = '#98a1ab', WHITE = '#dfded9', DULL = '#c9c7c0', CREAM = '#e0d8c3', DARK = '#2b2524', BLACK = '#26292b', W = '#e9e8e3', p = 'p', E6 = 6.05, LOW = 3.45;
const belt = c => [0, 1, 3.12, 3.34, c, 'plaster'], foot = (v, c = GREY) => [v, c];
// Houses with a gallery: windows in granite frames over a rubble foot, the door under a tall window beside the gallery
const gallery = (id, x, z) => [id, x, z, 8.8, 3.3, `W.2:1.1${W} W.55:1.1${W} d.91:.95${W}`, { m: p, p: WHITE, l: WHITE, h: 6.5, c: STONE, base: [.95, '#8a7d6c', 'rubble'], U: ['w1:.95'], at: [[.92]], y: [[.01, .83, 0, 0, W, .75]] }];
const F = groundFloors([
  // East side, from north to south
  [97262917, 679.6, 88.9, 5.8, 3.3, `B.25:1.1${BLACK} B.75:1.1${BLACK}`, { m: p, p: DULL, l: DULL, t: GREY, h: 6.3, f: DARK, U: ['r2:1.05'], a: [[0, .05, 0, 6.2, GREY, 'plaster'], [.95, 1, 0, 6.2, GREY, 'plaster'], [0, 1, 5.95, 6.2, GREY, 'plaster']] }],
  [97262917, 676.4, 94.1, 10.4, 3.3, `B.15:1${BLACK} D.5:1.1${DARK} B.83:1${BLACK}`, { m: p, p: DULL, l: DULL, t: GREY, f: DARK, h: 6.3, U: ['w4:.9'], a: [belt(GREY)], base: foot(.9) }],
  [97262967, 676, 104.2, 9.8, 3.3, `D.14:1.1${DARK} B.5:1.25${DARK} B.84:1${DARK}`, { m: p, p: WHITE, l: WHITE, t: GREY, f: DARK, h: E6, U: ['w3:1'], at: [[.16, .5, .84]], a: [belt(GREY)], base: foot(.95) }],
  [97262899, 675.5, 115.9, 13.8, 3.3, `D.13:1${W} L.42:1.15${W} L.64:1.15${W} L.91:.9${W}`, { m: p, p: '#d9d8d5', l: '#d9d8d5', t: PALE, f: W, h: E6, U: ['w4:1'], at: [[.15, .42, .65, .91]], a: [belt(PALE), [.8, .809, 0, 6, '#8e969e', 'plaster']], base: foot(.85, PALE) }],
  [97262930, 675, 125.1, 4.6, 3.3, `D.25:1${W} B.74:1${BLACK}`, { m: p, p: WHITE, l: WHITE, f: W, h: E6, U: ['w2:.9'], at: [[.27, .74]], apron: 1, base: foot(.3, STONE) }],
  [97262915, 674.7, 131.1, 7.4, 3.3, `D.17:1.05${DARK} B.6:1.05${BLACK}`, { m: p, p: WHITE, l: WHITE, f: DARK, h: E6, U: ['w2:.95'], at: [[.19, .6]], apron: 1, base: foot(.35, STONE) }],
  [97262926, 674.3, 138.6, 7.6, 3.3, `W.47:.9${DARK} D.85:1.05${DARK}`, { m: p, p: WHITE, l: WHITE, f: DARK, h: E6, U: ['w2:.95'], at: [[.47, .85]], apron: 1, base: [.55, '#7d705f', 'rubble'] }],
  [97262957, 674, 146.3, 7.7, 3.3, `L.47:1.05${W} D.84:1.05#b9b5a8`, { m: p, p: WHITE, l: WHITE, f: W, h: E6, U: ['w2:.95'], at: [[.47, .84]], apron: 1, base: foot(.55, '#a9b4bf') }],
  [97262938, 673.7, 155.6, 10.9, 3.3, `W.36:1.05#2b3a38 D.66:1.05${DARK} W.89:.95#2b3a38`, { m: p, p: '#b9b7b0', l: '#b9b7b0', f: '#33443f', h: E6, U: ['wwww:.7,1,1,1'], at: [[.09, .36, .66, .89]], base: foot(.4, '#9b978d') }],
  [97262954, 673.4, 165.5, 8.8, 3.3, `D.13:1.1#1f2d2c B.52:1.15${W} R.83:1.7#2c302e`, { m: p, p: WHITE, l: WHITE, f: W, h: E6, U: ['w3:1'], at: [[.14, .52, .83]] }],
  [97262918, 673.2, 174, 8.2, 3.3, `D.13:1${DARK} W.52:1.1${W} W.85:.85${W}`, { m: p, p: '#cdcaba', l: '#cdcaba', f: W, h: E6, U: ['w3:.95'], at: [[.14, .52, .85]], base: foot(.45, '#a7a290') }],
  gallery(97262872, 673, 182.5), gallery(97262901, 672.7, 191.3), gallery(1230666664, 672.4, 200.1), gallery(1230666665, 672.2, 208.9), gallery(1230666663, 672, 217.7),
  [97262900, 671.8, 226.7, 9.1, 3.3, `d.1:1${W} W.36:1${W} W.62:1${W} W.87:1${W}`, { m: p, p: WHITE, l: WHITE, h: 6.3, U: ['w4:1'], at: [[.1, .36, .62, .87]] }],
  [97262923, 671.5, 234.7, 7, 3.3, `W.2:1${W} W.5:1${W} W.8:1${W}`, { m: p, p: WHITE, l: WHITE, h: 6.3, U: ['w3:1'], at: [[.2, .5, .8]] }],
  // West side; the left end of each front is the south one
  [97262878, 669.9, 103.2, 7.5, LOW, `W.24:1${W} D.63:1.15${BLACK} W.89:.9${W}`, { m: p, p: WHITE, l: WHITE, t: '#6c7581', U: [], h: LOW, base: foot(1.05, '#6c7581') }],
  [97262894, 669.8, 110, 6.1, LOW, `W.17:.85${W} D.52:.95#2e3c4e W.84:.85${W}`, { m: p, p: WHITE, l: WHITE, t: '#5f6b7c', U: [], h: LOW, base: foot(1.05, '#6c7581') }],
  [97262907, 669.8, 116.4, 6.8, 3.3, `B.2:.95${BLACK} d.72:1.6${BLACK}`, { m: p, p: WHITE, l: WHITE, t: GREY, f: '#bfc4c8', h: 6.3, U: ['r2:1.05'], at: [[.2, .72]], a: [belt(GREY)], base: foot(.55) }],
  [97262932, 669.9, 122.1, 4.7, 3.5, `B.3:.8${BLACK} D.7:.95#20302a`, { m: 's', k: 'rubble', c: '#8f7a58', U: [], h: 3.5 }],
  [97262912, 669.4, 127.1, 5.4, LOW, `D.28:.95#3b4046 W.76:1.1${BLACK}`, { m: p, p: WHITE, l: WHITE, t: '#a4a7ab', U: [], h: LOW, base: foot(.75, '#8c9197') }],
  [97262928, 669.8, 132.5, 6.2, LOW, `B.17:.95${BLACK} D.49:.95#3a3733 B.81:1.05${BLACK}`, { m: p, p: WHITE, l: WHITE, t: '#9d9687', U: [], h: LOW, base: foot(1, '#9d9687') }],
  [97262935, 669.4, 138.7, 6.3, LOW, `W.17:.8${BLACK} D.5:1#2b2c2d W.83:.95${BLACK}`, { m: p, p: '#dddac6', l: '#dddac6', t: '#8f949a', U: [], h: LOW, base: foot(1, '#8f949a') }],
  [97262889, 669, 144.5, 5.3, LOW, `W.3:.9${BLACK} D.72:1${BLACK}`, { m: p, p: WHITE, l: WHITE, U: [], h: LOW, base: foot(.75, '#82878d') }],
  [97262882, 668.6, 151.1, 7.8, 3.3, `B.32:1.1#1d1f20 D.78:1${DARK}`, { m: p, p: CREAM, l: CREAM, f: '#7a4526', h: 6.5, U: ['w2:1'], at: [[.32, .78]], apron: 1, base: [.75, STONE, 'ashlar'], a: [[.15, .165, 0, 6.3, STONE, 'ashlar'], [.955, 1, 0, 6.3, STONE, 'ashlar']] }],
  [97262966, 665, 184.8, 8.2, 2.9, `D.28:1#4a1f1c B.78:1${BLACK}`, { m: p, p: DULL, l: DULL, U: [], h: 2.9, a: [[.94, 1, 0, 2.8, '#7d705f', 'rubble']] }],
  [97262933, 664.1, 192.5, 7.3, 2.7, `O.12:.85 W.36:.8#4a4038 D.6:.9#5b4a3a D.86:.9#6a5c4e`, { m: p, p: '#b3a892', l: '#b3a892', U: [], h: 2.7 }],
  [97262951, 663.4, 199.8, 7.2, 2.8, `D.2:.9#4a3a2e O.5:.9 W.8:.85#4a4038`, { m: p, p: '#a99a80', l: '#a99a80', U: [], h: 2.8 }],
  [97262891, 661.7, 208.4, 10.5, 2.9, `D.14:1#2d5a68 W.52:.9${W} W.84:1.1#8a8070`, { m: p, p: CREAM, l: CREAM, h: 5.7, U: ['w3:1'], at: [[.16, .5, .84]], apron: 1 }]
], STONE);
const SHED = 1543301633, GARDEN = [[660.35, 213.6], [659, 218.2], [656.6, 222.2], [653.6, 229.2], [651.2, 233.2]], STEP = 670.5, K0 = t => Math.max(0, Math.min(1, t));
export function planRuaBelvis(W) {
  // The street lies lower than the path along the gallery houses: the surface survey smooths the step between them, which stands inside the kerb wall
  W.cuts.push({ fine: 8, b: [661, 170, 676, 222], f(x, z, h) { if (x > STEP + .4 || x < 663) return h; const k = K0((z - 173) / 9) * K0((216 - z) / 8); if (!k) return h; const low = W.survey(663, z) + (x - 663) * .035; return h + (Math.min(h, low) - h) * k; } });
  planTerrace(W, F.T);
  const s = W.buildings.find(b => b.id === SHED); if (s) { s.skip = () => true; s.h = 1.5; s.roof = null; s.fit = s.done = 1; s.flush = () => true; }
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 670, t[1] - 242) > 1.5);
  for (let z = 177; z < 215; z += .5) W.disc(670.9, z, .45); for (let i = 1; i < GARDEN.length; i++) { const [a, b] = [GARDEN[i - 1], GARDEN[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2); for (let k = 0; k <= n; k++) W.disc(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, .4); }
}
export function ruaBelvis(B, K, W, c) {
  K.c = c; drawGroundFloors(B, K, W, c, F);
  const piece = (x0, z0, x1, z1) => Frame.wall(B, x0, z0, x1, z1, 0), ROCK = lin('#857866', .8);
  // Kerb wall of the raised path, with a railing on its northern part and a hedge on the rest
  for (let z = 176; z < 215; z += 3) { const f = piece(STEP - .15, z, STEP - .15, z + 3), lo = Math.min(W.ground(669.6, z), W.ground(669.6, z + 3)), hi = Math.max(W.ground(671.6, z), W.ground(671.6, z + 3)); f.box('rubble', 0, lo - .5, -.95, f.length, hi + .12, 0, ROCK, ''); if (z >= 191) hedge(f.shift(0, 0, .05), f.length, hi + .1, hi + 1.25, 1.05, undefined, [z === 191, z === 212]); }
  rail(B, K, W, lin('#3a3f42'), [[671.1, 176.5], [671.1, 191]]);
  // Garden wall of rough stone with plants on top
  for (let i = 1; i < GARDEN.length; i++) { const [a, b] = [GARDEN[i], GARDEN[i - 1]], f = piece(a[0], a[1], b[0], b[1]), y = Math.min(W.ground(...a), W.ground(...b)), T = Math.max(W.ground(...a), W.ground(...b)) + 2.7 - i * .12; f.box('rubble', 0, y - .6, -.5, f.length, T, 0, lin('#7e6a52', .9), ''); hedge(f.shift(0, 0, -.05), f.length, T - .05, T + .28, .45); }
  for (const [x, z, side] of [[673.9, 142.6, 1], [669.1, 113, -1], [668.8, 147.2, -1], [673, 169.8, 1], [664, 196, -1], [672.3, 196, 1]]) { const f = new Frame(B, [x, W.ground(x, z), z], [0, 0, side], [-side, 0, 0]); lantern(f, K, 0, 4.1); }
}
