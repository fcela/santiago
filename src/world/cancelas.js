// Avenida do Camiño Francés, from street panoramas of August 2026 (Mapillary): the south wall of the As Cancelas shopping centre, clad in salmon-coloured boards,
// its corner of dark glass, the trees on the slope below it, and the blocks on the south side of the avenue. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e4e3de', STONE = '#c6b8a4', DARK = '#26282a', thrice = a => [a, a, a], F = groundFloors([], STONE, STONE), base = { m: 'ashlar', g: 3.1, gc: '#bbad99', f: WHITE };
const E = [.05, .12, .19, .3, .375, .47, .53, .68, .735, .82, .94], A = [.1, .2, .28, .4, .525, .58, .72, .77, .89], C = [.05, .15, .28, .51, .655, .78, .9], N = [.03, .105, .235, .3, .395, .45, .535, .585, .66, .705, .755, .79, .87, .93];
// White top storey of the lower block: strips between the windows
const top4 = (L, at, w, white = '#d9d7d0') => { const e = at.map((u, i) => [u - (w[i] / 2 + .04) / L, u + (w[i] / 2 + .04) / L]); return [...[0, ...e.map(v => v[1])].map((a, i) => [a, e[i]?.[0] ?? 1, 11.35, 14.3, white])]; }, four = a => [a, a, a, a], NW = [1.5, 1.5, 1.5, 1.5, 1.3, 1.3, 1.3, 1.3, 1.4, 1.4, 1.3, 1.3, 1.4, 1.4];
// Brick block: dark windows over grey panels in each bay, on a cream ground floor under a projecting slab
const BRICK = '#70503f', MAROON = '#6b2328', hotel = (L, n, G, w = [], s = []) => { const g = 4.4, h = 11.1 / 4, k = .75 / L; return { m: 'plaster', g, gm: 'plaster', gc: '#cbbf9f', f: '#2c2723', G, U: four(`w${n}:1.45`), a: [[0, 1, g - .2, g + .06, '#d2c8ab'], ...[0, 1, 2, 3].flatMap(f => Array.from({ length: n }, (_, i) => [(i + .5) / n - k, (i + .5) / n + k, g + f * h + (f ? 0 : .08), g + f * h + .72, '#8d8c88']))], w, n: s }; };
const panel = { m: 'ashlar', g: 4.2, gc: '#c9bb98', f: WHITE };
Object.assign(F.T, {
  130069165: [[1553.7, -793.9, 12.2, STONE, { ...base, G: `F.13:9${DARK} M.33:1.5 R.49:2.4#6f6f6c M.61:1.5#2c2a28 W.69:2.2 W.8:2.2 M.9:1.2`, U: thrice('w11:1.5,1.5,1.5,1.9,1.9,1.5,1.5,1.4,1.4,3.2,1.6'), at: thrice(E), w: [[.01, .26, 2.6, '#1f2122', 1.8]], a: [[.38, .56, 0, 3, '#97563f'], [.568, .575, 0, 12.2, '#6d6255']] }], [1574.3, -775.9, 0, STONE, { ...base, G: 'W.08:3 W.2:1.5 W.35:1.5 W.5:1.5 D.6:1.2 W.7:1.5 W.85:1.5', U: thrice('w9:1.5') }]],
  130069172: [[1605.8, -788.9, 12.4, STONE, { ...base, G: A.map((u, i) => `W${String(u).replace(/^0/, '')}:${i === 3 ? 1.5 : 1.7}`).join(' '), U: thrice('w9:1.5,1.9,1.9,1.5,1.5,1.5,1.5,1.5,1.5'), at: thrice(A), a: [[.41, .418, 0, 12.4, '#7a3b33']] }], [1638.3, -783.9, 0, STONE, { ...base, G: `F.13:5.4${DARK} M.31:1.4 F.52:4 F.7:1.7 d.79:1.2 F.89:2.6`, U: thrice('w7:1.6,1.6,1.4,1.9,1.9,1.4,1.6'), at: thrice(C), w: [[.02, .25, 2.6, '#1f2122', 1.5]], n: [[.42, .62, 2.6, 3.1, '#28306e']] }], [1648.7, -775.3, 0, STONE, { ...base, G: '', U: thrice('w1:1.4'), at: thrice([.88]), y: [[.08, .42, 0, 2, WHITE], [.46, .76, 0, 2, WHITE]] }]],
  130069149: [[1705.2, -761.3, 0, '#a59c90', { m: 'plaster', g: 1, gm: 'plaster', gc: '#948b80', f: WHITE, G: '', U: four('wwbbwwwwbbwwbb:1.5,1.5,1.5,1.5,1.3,1.3,1.3,1.3,1.4,1.4,1.3,1.3,1.4,1.4'), at: four(N), a: top4(42.7, N, NW) }], [1726.6, -756.8, 0, '#a59c90', { m: 'plaster', g: 1, G: '', U: four('w2:1.3'), at: four([.3, .7]), a: top4(10, [.3, .7], [1.3, 1.3]) }]],
  1230114019: [1677.4, -760.6, 0, '#cfccc3', { m: 'plaster', g: 1, gc: '#a59c90', f: WHITE, G: '', U: four('w3:.8,.8,1.3'), at: four([.08, .16, .9]), y: [[.25, .5, 0, 3, DARK], [.54, .78, 0, 3, DARK]] }],
  1230114020: [1666.7, -760.4, 0, '#a59c90', { m: 'ashlar', g: 1, f: WHITE, G: '', U: four('w2:1.3') }],
  // Rúa do Valiño, west of the lane: the brick hotel, two blocks of granite panels and a plain cream one
  130069134: [[1597.3, -723.9, 15.5, BRICK, hotel(23.3, 7, 'W.06:1.6 F.17:1.7#3a2a24 D.3:1.1#8a7440 W.4:2.2#a08a58 M.53:2.7#7a5230 W.66:1.4 W.73:1.4 M.86:2.6#7f7c74', [[.12, .23, 2.75, MAROON, .9]], [[.9, .99, 3.3, 4, '#e6e2d6']])], [1584.8, -720.3, 0, BRICK, hotel(4.7, 2, 'F.5:3.2#3a2a24', [[.06, .94, 2.7, MAROON, 1.2]])], [1583.3, -733.4, 0, BRICK, hotel(23.6, 7, 'W.1:1.6 W.24:1.6 D.4:1.1#3a2a24 W.55:1.6 W.7:1.6 W.88:1.6')]],
  1230114021: [1615.8, -732.3, 14, '#bdb4a2', { ...panel, G: 'F.14:3.4 d.3:1.2 F.46:3.4 F.68:3.2 D.88:1.3#4a4d4e', U: thrice('w6:1.2,1.2,1.5,1.5,1.2,1.2'), at: thrice([.08, .24, .41, .58, .75, .91]), w: [[.03, .8, 2.9, '#2f6f9a', .9]] }],
  1230114022: [1631.4, -739.4, 14, '#c2b9a6', { ...panel, G: 'F.13:3.2 D.3:1.1#3a3d3e F.44:2.4 R.62:2.4#a99a78 R.8:2.6#a99a78 D.94:1#4a4d4e', U: thrice('w3:1.2,1.2,1.2'), at: thrice([.04, .49, .96]), y: [[.14, .4, 0, 2, WHITE], [.58, .86, 0, 2, WHITE]], n: [[.03, .26, 3, 3.6, '#e2e1da']] }],
  1230114023: [1647.1, -746, 12, '#cbc2ad', { ...panel, g: 3.9, gm: 'plaster', gc: '#d6c48f', G: 'M.09:2.5#77797a D.24:1.1#6d6f70 M.38:2.5#77797a M.55:2.5#77797a D.7:1.1#6d6f70 M.86:2.5#77797a', U: thrice('w7:1.15') }],
  // Narrow house behind the corner shop of Rúa de Cruz Gallastegui
  1227463068: [[1924.8, -748.35, 0, '#dcdcd7', { g: 2.9, f: WHITE, G: 'D.25:.95#dfe0dd W.7:1.1', U: ['w1:1.1', 'w1:1.1'], at: [[.6], [.6]] }], [1924.65, -750.95, 0, '#d3d2cc', { g: 2.9, G: '', U: [] }]]
});
const MALL = 731769903, SALMON = '#d89a80', GREY = lin('#8d9290');
// South wall from west to east: x, z, level of its top
const SOUTH = [[1523, -920, 313.5], [1559, -897, 316.6], [1583, -884, 317.7], [1596, -879, 317.8], [1615, -871, 317.2], [1628, -866, 316.6], [1646, -861, 315.6], [1669, -855, 313.6]], ROOF = 312.5;
const TREES = [[1578.5, -828, 10], [1585, -830, 11], [1591, -834, 8], [1598, -834, 9], [1605, -831, 10], [1612, -834, 8], [1622, -827, 7], [1629, -827, 8], [1633, -820, 9], [1639, -822, 7], [1648, -818, 10], [1669, -814, 10], [1681, -816, 9]];
// Rúa do Valiño is one sheet of concrete from the roadway to the pavement of the houses, with cars parked across it
export function valinoSurface(line, fill) { fill([[1588.5, -716.5, 1609, -725.9, 1625, -733, 1640, -740, 1656, -746.2, 1664, -747.6, 1690, -748, 1690, -742, 1664, -741, 1642, -734, 1612, -721, 1592, -712]], 'concrete'); }
export function planCancelas(W) {
  planTerrace(W, F.T); const b = W.buildings.find(b => b.id === MALL); b.h = ROOF - b.y; b.done = b.fit = 1; b.skip = () => true; b.roof = null; b.tint = { c: SALMON, m: 'plaster' };
  W.trees = W.trees.filter(t => !TREES.some(q => Math.hypot(q[0] - t[0], q[1] - t[1]) < 4)); W.trees.push(...TREES.map(([x, z, h]) => [x, z, h, 0]));
  for (const w of W.barriers) if (w.k === 'retaining_wall' && Math.hypot(w.p[0] - 1680.15, w.p[1] + 800.15) < .1) { w.h = 2.3; w.m = 'rubble'; }
}
export function cancelas(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c; const b = W.buildings.find(b => b.id === MALL), r = b.r[0], n = r.length / 2, top = (x, z) => SOUTH.find(p => Math.hypot(p[0] - x, p[1] - z) < 2)?.[2] ?? ROOF + .6; let area = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; area += r[2 * i] * r[2 * j + 1] - r[2 * j] * r[2 * i + 1]; }
  const SKIN = lin(SALMON), LINE = SKIN.map((v, i) => i < 3 ? v * .72 : v), near = K.fine !== false;
  for (let i = 0; i < n; i++) { let p = [r[2 * i], r[2 * i + 1]], q = [r[2 * ((i + 1) % n)], r[2 * ((i + 1) % n) + 1]]; if (area > 0) [p, q] = [q, p]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .3) continue; const y = Math.min(W.ground(...p), W.ground(...q)) - 1.5, f = Frame.wall(B, ...p, ...q, y), t0 = top(...p) - y, t1 = top(...q) - y, glassy = Math.min(p[0], q[0]) > 1668 && Math.max(p[1], q[1]) > -893 && Math.min(p[1], q[1]) > -900, foot = Math.max(W.ground(...p), W.ground(...q)) - y + 1.6;
    if (glassy && L > 20) { corner(B, K, W, p, q); continue; }
    f.box('plaster', 0, 0, -.2, L, foot, 0, GREY, ''); B.poly('paint', [f.p(0, foot, .05), f.p(L, foot, .05), f.p(L, t1, .05), f.p(0, t0, .05)], [[0, foot], [L, foot], [L, t1], [0, t0]], SKIN, f.n); B.poly('metal', [f.p(0, t0, .05), f.p(L, t1, .05), f.p(L, t1, -.6), f.p(0, t0, -.6)], [[0, 0], [L, 0], [L, .6], [0, .6]], GREY, [0, 1, 0]);
    for (let v = foot + .9; v < Math.min(t0, t1); v += near ? .9 : 1.8) f.box('paint', 0, v, .05, L, v + .06, .075, LINE, ''); }
  // Points of the south wall by distance from its west end
  const S = [0]; for (let i = 1; i < SOUTH.length; i++) S.push(S[i - 1] + Math.hypot(SOUTH[i][0] - SOUTH[i - 1][0], SOUTH[i][1] - SOUTH[i - 1][1])); const span = (a, z, draw) => { for (let i = 1; i < SOUTH.length; i++) { const u = Math.max(a, S[i - 1]), v = Math.min(z, S[i]); if (v - u > .05) draw(Frame.wall(B, SOUTH[i - 1][0], SOUTH[i - 1][1], SOUTH[i][0], SOUTH[i][1], 0), u - S[i - 1], v - S[i - 1]); } };
  const blue = lin('#3f6f8f', .8), frame = lin('#5b6468'); for (const [a, z, y0, y1] of [[31, 60, 305.4, 310.4], [60, 84, 305.4, 307.9]]) span(a, z, (f, u, v) => { f.box('paint', u, y0 - .25, .05, v, y1 + .25, .22, frame, ''); f.box('glass', u, y0, .22, v, y1, .26, blue, ''); for (let x = Math.ceil(u / 1.5) * 1.5; x < v; x += 1.5) f.box('paint', x - .04, y0, .26, x + .04, y1, .33, frame, ''); if (y1 - y0 > 3) f.box('paint', u, (y0 + y1) / 2 - .04, .26, v, (y0 + y1) / 2 + .04, .33, frame, ''); });
  // Name of the centre in raised letters, with its yellow and white emblem
  { const G = { A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .4, .8, .4]], S: [[.95, .85, .5, 1], [.5, 1, .08, .8], [.08, .8, .9, .3], [.9, .3, .5, 0], [.5, 0, .05, .15]], C: [[.95, .85, .5, 1], [.5, 1, .05, .6], [.05, .6, .1, .2], [.1, .2, .5, 0], [.5, 0, .95, .15]], N: [[.05, 0, .05, 1], [.05, 1, .92, 0], [.92, 0, .92, 1]], E: [[.08, 0, .08, 1], [.08, 1, .9, 1], [.08, .5, .75, .5], [.08, 0, .9, 0]], L: [[.08, 1, .08, 0], [.08, 0, .85, 0]] }, f = Frame.wall(B, 1646, -861, 1669, -855, 0), ink = lin('#3f5578');
    [['AS', 1.4, 310.3], ['CANCELAS', 1.4, 308]].forEach(([word, u0, y]) => [...word].forEach((l, i) => { for (const [a, b, d, e] of G[l]) K.rod(f, [u0 + (i + a * .8) * 1.35, y + b * 1.7, .3], [u0 + (i + d * .8) * 1.35, y + e * 1.7, .3], .14, 'paint', 6, ink); }));
    const spot = (u, v, a, b, C) => { const P = [...Array(18)].map((_, i) => { const t = i * Math.PI / 9; return f.p(u + Math.cos(t) * a, v + Math.sin(t) * b, .32); }); B.poly('paint', P, P.map(() => [0, 0]), C, f.n); }, gold = lin('#e2b43a'), cream = lin('#ece3c8'); for (const [u, v] of [[10.6, 313], [11.8, 312.6], [13, 312], [14.2, 311.2], [15.4, 310.4], [16.6, 309.6], [17.7, 308.9], [11, 311.6], [12.4, 310.9]]) spot(u, v, .85, .6, gold); for (const [u, v] of [[13, 309.4], [14.6, 308.7], [16.2, 307.8], [13.6, 307.6], [15, 306.9], [12.2, 308.4]]) spot(u, v, .95, .5, cream); }
}
// Corner of dark glass: a curved wall that leans outwards, with a grid of thin bars
function corner(B, K, W, p, q) {
  const dark = lin('#1c2326', .85), bar = lin('#6f7779'), N = 12, M = 7, L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L], y0 = Math.min(W.ground(...p), W.ground(...q)) - 1, y1 = ROOF + 1;
  const at = (i, j) => { const t = i / N, v = j / M, w = Math.sin(Math.PI * t) * (3.2 + 2.6 * v); return [p[0] + (q[0] - p[0]) * t + n[0] * w, y0 + (y1 - y0) * v, p[1] + (q[1] - p[1]) * t + n[1] * w]; }, f = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]);
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) B.quad('glass', at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), 0, 0, 1, 1, dark, [n[0], 0, n[1]]);
  for (let i = 0; i <= N; i++) K.rod(f, at(i, 0), at(i, M), .05, 'paint', 4, bar); for (let j = 1; j <= M; j++) for (let i = 0; i < N; i++) K.rod(f, at(i, j), at(i + 1, j), j === M ? .16 : .04, 'paint', 4, bar); const T = [...Array(N + 1)].map((_, i) => at(i, M)); B.poly('metal', T, T.map(v => [v[0], v[2]]), bar, [0, 1, 0]);
}
