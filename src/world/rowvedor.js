// Costa do Vedor, the steep street from Rúa de Pablo Leis up to Rúa da Cruz de San Pedro, from street pictures of September 2024 on Mapillary taken every five metres.
// The house of each opening comes from the angles at which it is seen in successive pictures. Format of the table in terrace.js; viewers on the street see the uphill end of the north side on the left.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { railing, sides } from './houses.js';
import { lantern } from './palaces.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .3) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const GAL = '#e8e8e3', WHITE = '#d6d6d1', CREAM = '#c9c7b8', STAIN = '#b9b0a3', DARK = '#26292b', RUBBLE = '#6d675c', GREEN = '#2f4a40', STONE = '#8d877b', BLUE = '#6d9bb3';
const T = {
  // North side, from the bottom
  99013095: [963.5, -27.6, 0, '#bdbab0', { g: 3.2, G: 'B.14:1.1#ebebe6 B.42:1.3#ebebe6 d.85:1.7#e4e4de', U: ['w3:1.25', 'w3:1.25'], t: '#8b8376', f: GAL, a: [[0, 1, 4.7, 4.95, '#8b8376']] }],
  99013224: [958, -35, 0, '#b1ab9d', { g: 3, G: `D.3:1${GREEN} B.74:1.2#94683a`, U: ['w2:1.1', 'w2:1.1', 'w2:1.1'], t: '#8b8376', f: GAL }],
  // Two roofless plots behind one tall old wall
  99013112: [952.6, -42.1, 4.2, RUBBLE, { g: 4.2, m: 'rubble', G: 'M.4:1.7#5d666b', U: [] }],
  99013066: [942.6, -50.4, 4.4, RUBBLE, { g: 4.4, m: 'rubble', G: '', U: [], a: [[.3, .42, .3, 3, '#665f54']] }],
  // Cream house on two plots, with its terrace
  99012999: [936.7, -53.9, 7.3, CREAM, { l: 2.07, g: 2.75, G: `D.27:1.1${GREEN} B.58:.95#ebebe6`, U: ['w1:1'], at: [[.55]], t: 's', f: DARK, a: [[.56, 1, -.5, 2.05, '#8f8e86']] }],
  99013105: [932.5, -57, 6.55, CREAM, { l: 1.27, g: 2.75, G: 'W.4:.95#33302b D.88:.95#33302b', U: ['w1:1'], at: [[.6]], t: 's', f: DARK }],
  99013076: [928, -60, 6.9, WHITE, { l: 1.93, g: 2.75, G: 'D.3:.95#2f3a38 W.64:.6#33302b', U: ['w1:1'], at: [[.32]], f: DARK }],
  99013091: [923.6, -63.1, 6, WHITE, { l: .97, g: 2.7, G: `W.5:1${BLUE} D.86:.95${BLUE}`, U: ['w1:1'], at: [[.52]], f: BLUE }],
  99013222: [919.2, -66, 6.5, WHITE, { l: 1.67, g: 2.75, G: 'D.16:.95#33302b W.62:1#33302b', U: ['w2:1'], at: [[.18, .64]], t: 's', f: DARK }],
  // Low house with pink frames and base, then the one with yellow frames
  99013191: [914.8, -68.9, 3.5, WHITE, { l: .72, g: 3.1, G: 'D.17:1#9a9c9a B.66:1.1#77716a', U: [], t: '#a98078', p: [.55, '#a98078', 'plaster'] }],
  99013044: [910.5, -72, 3.6, WHITE, { g: 3.1, G: 'D.22:1#26352f W.62:.8#4a3a2c', U: [], t: '#bd9f5c', a: [[.36, .52, 1.12, 1.26, '#bd9f5c']] }],
  99013088: [906.3, -75.5, 5.8, '#aaa8a2', { g: 2.85, G: 'D.16:.95#3a3630 W.68:1.05#ebebe6', U: ['w2:1.05'], at: [[.16, .68]], t: '#77777a', f: GAL, p: [.9, '#a39a8f', 'plaster'], a: [[0, 1, 3.3, 3.5, '#77777a'], [0, .05, 0, 5.8, '#77777a']] }],
  // Long block with stained render, whitewashed at the bottom
  1265142384: [897.7, -84.5, 0, STAIN, { g: 3, G: 'D.11:1.3#6d6156 D.36:1#5b5148 R.46:1.6#8d8a84 B.56:.6#ebebe6 B.67:1#ebebe6', U: ['w4:1.2', 'w4:1.1', 'w4:1.1'], at: [[.1, .28, .5, .73], [.1, .28, .5, .73], [.1, .28, .5, .73]], t: 's', f: GAL, a: [[.15, .33, .5, 3.9, WHITE], [.71, 1, .5, 2.1, WHITE]] }],
  1265142383: [[887.4, -91.9, 10.85, STAIN, { g: 3, G: 'M.88:1.2#93a3b8', U: ['w2:1.1', 'w2:1.1', 'w2:1.1'], t: 's', f: GAL, a: [[0, .76, .5, 2.9, WHITE]] }],
    // Front on the lane by the crossroads; left is north
    [884.3, -115.8, 0, '#d2cec4', { g: 3.7, G: 'D.078:2.3#1f2224 S.2:3.6#dcdcd8 M.3:1.3#1f2224 M.41:3#d8d8d4 M.53:3.4#d8d8d4 D.62:1.2#3a3c3d M.72:3.6#d8d8d4 M.85:3.4#d8d8d4', U: Array(2).fill('bwbwbwwbbwwbw:1.15,1,1.15,1,1.15,1,1,1.15,1.15,1,1,1.15,1'), at: Array(2).fill([.075, .145, .218, .268, .32, .385, .46, .54, .61, .69, .77, .877, .945]), t: 's', f: '#e4e3dd', p: [.45, '#8f7f6c', 'ashlar'], a: [[.118, .128, 0, 1, '#94846f', 'ashlar'], [.268, .28, 0, 1, '#94846f', 'ashlar'], [.318, .33, 0, 1, '#94846f', 'ashlar']] }]],
  // South side, from the bottom
  99013111: [927.6, -49.6, 0, '#dededb', { g: 3.4, G: '', U: ['w3:.9', 'w3:.9'], t: 's', f: DARK }],
  99013096: [918.7, -59.3, 12.4, '#c4bfb7', { g: 2.4, G: 'M.1:2.9#8d8a86 O.32:1.2#5a5a58 B.44:1.2#8d8a86 D.6:1.1#33302b O.85:3.8#4d4a47', U: ['w5:1.15', 'w6:1.1', 'w6:1.1'], t: '#c4bfb7', f: GAL }],
  99013154: [907.5, -66.9, 6.8, WHITE, { g: 2.8, G: `L.24:1.1${GREEN} D.58:1${GREEN}`, U: ['r2:1.05'], at: [[.28, .72]], t: '#a9a79f', f: '#2f3a38', p: [.75, '#6f6a60', 'rubble'], a: [[0, 1, 4.25, 4.4, '#a9a79f']] }],
  99013077: [900.3, -73.9, 6.6, WHITE, { g: 2.8, G: 'L.13:.95#5b4a3a D.34:.95#6b4a34 W.5:.6#5b4a3a', U: ['r2:1.1'], at: [[.14, .46]], t: '#a9a79f', f: GAL, p: [.7, '#a9a8a1', 'plaster'], a: [[0, .64, 4, 4.15, '#a9a79f'], [.66, 1, -.5, 7.1, '#7d7666', 'rubble']] }],
  // Ruined houses of rubble with remains of ochre render
  99013065: [893.7, -79.2, 6.3, '#7d7666', { g: 3, m: 'rubble', G: 'D.62:1#4a4038', U: ['0'], a: [[0, .4, 1.4, 5.6, '#9d8f74']] }],
  98642012: [887.6, -82.8, 4.2, '#77695e', { g: 4.2, m: 'rubble', G: 'D.2:1#3a3630 W.5:.7#2b2723', U: [], a: [[0, .72, 2.6, 4.1, '#9d8f74']] }]
};
// Terraces of rubble in front of the houses whose doors stand above the street: [uphill end, downhill end, level, shares of the front, length of the railing from the downhill end]
const DECKS = [[[930.5, -58.3], [938.9, -52.5], 267.35, .06, .8, 1], [[921.5, -64.5], [930.5, -58.3], 268.75, .06, .73, .88], [[912.6, -70.3], [921.5, -64.5], 270.3, .03, .86, .58]], DEEP = 1.05;
// Walls: the tall one of the roofless plots, the garden wall opposite with a green railing, the retaining wall along the lower street
const GARDEN = [[926.3, -53.3], [937.4, -45.6]], LOWER = [951.2, -31.5, 957.2, -17.6, 966.6, 4.2];
export function planRowVedor(W) {
  planTerrace(W, T); for (const b of W.buildings) if (b.id === 99013066 || b.id === 99013112) b.roof = null;
  // The mapped railings of the terraces give their place and are drawn with them
  const wall = { k: 'wall', m: 'rubble', tall: 1 }, mapped = q => q.k === 'fence' && [[922.8, -62.3], [916, -66.8]].some(([x, z]) => Math.hypot(q.p[0] - x, q.p[1] - z) < .5); W.barriers = W.barriers.filter(q => !mapped(q)).map(q => Math.hypot(q.p[0] - 946.3, q.p[1] + 48.3) < .5 && q.p.length === 4 ? { ...q, ...wall, h: 4.3 } : q); W.barriers.push({ ...wall, h: 2.7, p: GARDEN.flat() }, { ...wall, h: 2.6, p: LOWER });
  // The eaves of a house look at the free ground before it, so its sides are measured before the terrace takes that ground
  for (const b of W.buildings) if (T[b.id]?.[4]?.l) b.sides ||= sides(b, W);
  for (const [a, b, , p, q] of DECKS) { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); for (let u = p * L + .4; u < q * L; u += .5) W.disc(a[0] + dx * u / L - dz / L * .55, a[1] + dz * u / L + dx / L * .55, .55); }
}
export function rowVedor(B, K, W, c) {
  terrace(B, K, W, c, T); const stone = lin(RUBBLE), iron = lin('#3f4a48');
  for (const [a, b, y, p, q, r] of DECKS) { const f = Frame.wall(B, ...a, ...b, y), L = f.length, u0 = p * L, u1 = q * L, e = u1 - (u1 - u0) * r; f.box('rubble', u0, -3.2, -.05, u1, -.07, DEEP, stone, ''); f.box('fine', u0, -.07, -.05, u1 + .03, 0, DEEP + .04, lin(STONE), '');
    railing(f, e, u1 - .03, 0, DEEP - .1, DEEP - .05, 1, iron, .13); const s = f.p(u1 - .05, 0, DEEP), t = f.p(u1 - .05, 0, 0); railing(Frame.wall(B, s[0], s[2], t[0], t[2], y), 0, DEEP - .05, 0, -.02, .03, 1, iron, .13); }
  const g = Frame.wall(B, ...GARDEN[1], ...GARDEN[0], W.ground(...GARDEN[0]) + 2.75); railing(g, g.length - 6, g.length, 0, -.1, -.04, 1.1, lin('#3d7a66'), .13);
  const l = Frame.wall(B, 934.4, -55.3, 938.9, -52.5, W.ground(938.9, -52.5)); lantern(l, K, l.length - .3, 5.1); const o = Frame.wall(B, 925.6, -54, 911.7, -64.7, W.ground(925.6, -54)); lantern(o, K, .4, 5.2);
  // Cast-iron bollards at the top of the street
  const n = Frame.wall(B, 890, -90, 905.4, -78.9, 0); for (let u = 1; u < 9; u += 1.7) { const p = n.p(u, 0, 1.45), h = W.ground(p[0], p[2]); n.lathe('iron', [[.11, 0], [.11, .1], [.075, .16], [.075, .62], [.11, .66], [.11, .72], [.07, .76], [.09, .86], [.05, .95], [0, .97]], u, h, 1.45, 10, lin('#2a2b2b')); }
}
