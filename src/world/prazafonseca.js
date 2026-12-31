// Praza de Fonseca, from panoramas of October 2026 (Mapillary): six fenced flower beds with clipped round trees, stone benches, the fountain with its domed bowl, and the houses round it.
// Beds, trees and benches stand where OpenStreetMap and the city's map have them.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { planTerrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e6e5e0', STONE = '#a2967f', BLACK = '#1c1d1f', DARK = '#33302b', GREEN = '#23483a';
const plaster = { m: 'plaster', gm: 'plaster', gc: WHITE, t: 's', s: 1, f: WHITE }, cut = [[0, .035, 0, 14, STONE, 'ashlar'], [.965, 1, 0, 14, STONE, 'ashlar']], F = groundFloors([], STONE, WHITE);
Object.assign(F.T, {
  // North side, from west to east
  1234133321: [48.3, 111.25, 0, WHITE, { ...plaster, g: 3.6, G: `S.28:1.4${GREEN} S.72:1.4${GREEN}`, U: ['r2:1.05', 'w2:1'], a: [...cut, [0, 1, 3.45, 3.65, STONE, 'ashlar'], [0, 1, 0, .6, STONE, 'ashlar']] }],
  1234133320: [54, 111.65, 0, WHITE, { ...plaster, g: 3.4, s: 0, G: `D.32:1#26332d W.74:.9${WHITE}`, U: [] }],
  193117479: [58.7, 112, 0, WHITE, { ...plaster, g: 3.7, s: 0, G: `W.35:1.15${WHITE} D.845:1.2${GREEN}`, U: ['r2:1.05', 'r2:1'], at: [[.35, .845], [.35, .845]], a: [[0, .07, 0, 14, STONE, 'ashlar'], [0, 1, 0, .85, STONE, 'ashlar'], [0, 1, 3.6, 3.8, STONE, 'ashlar'], [0, 1, 6.95, 7.12, STONE, 'ashlar']] }],
  193117482: [67.4, 112.55, 0, WHITE, { ...plaster, g: 3.7, G: `W.195:1.25${WHITE} O.49:1.15 W.78:1.4${WHITE}`, U: ['r3:1.1', 'r3:1.05'], at: [[.195, .49, .78], [.195, .49, .78]], a: [[.955, 1, 0, 14, STONE, 'ashlar'], [0, 1, 0, .85, STONE, 'ashlar'], [0, 1, 3.6, 3.8, STONE, 'ashlar'], [0, 1, 6.95, 7.12, STONE, 'ashlar']], n: [[.6, .67, 1.1, 2.1, BLACK]] }],
  // Rúa da Raíña, east side from north to south
  193319742: [77.4, 109.8, 0, WHITE, { ...plaster, g: 3.3, G: `W.18:1.1${BLACK} D.5:1.1${GREEN} D.85:1.1#dcdcd8`, U: ['rrb:1', 'rrr:.95'], p: [.95, '#5d646b'], n: [[.95, .99, 2, 2.35, '#b3202b']] }],
  193319771: [76.8, 120.3, 0, '#a99a80', { m: 'ashlar', t: 's', s: 1, f: WHITE, g: 4.9, G: `Y.13:1.6${WHITE} L.38:1.2${WHITE} L.62:1.2${WHITE} L.86:1.2${WHITE}`, U: ['b4:1.15', 'b4:1.1', 'b4:1.05'], at: [[.13, .38, .62, .86], [.13, .38, .62, .86], [.13, .38, .62, .86]], n: [[.71, .77, 1.7, 2.3, '#2b86ad']] }],
  537825435: [75.1, 129.9, 0, WHITE, { ...plaster, g: 4.4, s: 0, G: 'D.55:1.7#33261e', U: [], a: cut }],
  // South side, from east to west, and the short side on Rúa do Franco
  193319753: [68.1, 131.8, 0, '#958a78', { m: 'ashlar', t: 's', s: 1, f: WHITE, g: 3.2, G: 'D.2:1.05#7a2c26 W.72:1.3#2a2a2a', U: ['w2:1.05', 'w2:1.05'], n: [[.32, .6, 1.5, 2.1, '#2c2f33'], [.6, .85, 2.35, 2.65, '#2f6b45']] }],
  193319745: [60.1, 131.6, 0, WHITE, { ...plaster, g: 2.95, gm: 'ashlar', gc: '#a1968a', s: 0, G: `D.07:1.1#d9dad8 W.43:1.5${BLACK} W.71:1.5${BLACK}`, U: ['d3:1.05', 'd3:1.05', 'w3:1.05'], at: [[.1, .43, .71], [.1, .43, .71], [.1, .43, .71]], a: [[.96, 1, 2.95, 14, STONE, 'ashlar']] }],
  193319756: [54.8, 139.8, 0, WHITE, { ...plaster, g: 2.9, G: `S.3:1.6${DARK} D.75:1.3${DARK}`, U: ['r2:1.05', 'r2:1.05', '0'], y: [[.03, .97, 2, 2, WHITE]], n: [[.88, .96, 3.1, 4.3, BLACK]] }]
});
const HEIGHT = { 1234133320: 3.75, 193319771: 15.4, 193319745: 11.1 };
const TREES = [[47.1, 125.4, 1.75], [46.9, 119.3, 1.5], [51.8, 121.6, 1.7], [52.1, 128.1, 1.8], [56.3, 127.9, 1.6], [50.6, 114.8, 1.6], [56.8, 115.1, 1.25], [63.9, 116.1, 1.5], [70.3, 119.4, 1.9], [70.4, 125.5, 1.5], [66.4, 122.6, 1.5], [63.7, 128, 1.35]], FONT = [59, 121.5];
const inside = (x, z) => x > 43 && x < 74 && z > 112 && z < 131; let beds = [], seats = [];
// Leaves and flowers by bed: lime green, silver grey and dark green, with the colour of the flowers and their share
const KIND = { '45.9': ['#c4387f', .06], '65': ['#b82f86', .2], '72.5': ['#c49ad0', .3], '55': ['#a8307c', .08], '58.6': ['#cf86b4', .4], '63.8': ['#e58198', .55] };
export function planPrazaFonseca(W) {
  planTerrace(W, F.T); for (const b of W.buildings) if (HEIGHT[b.id]) { const o = F.T[b.id]; b.h = W.ground(o[0], o[1]) + HEIGHT[b.id] - b.y; }
  beds = W.areas.filter(a => a.k === 'grass' && inside(a.r[0][0], a.r[0][1])).map(a => a.r[0]); seats = W.city.bench.filter(b => inside(b[0], b[1])); W.city.bench = W.city.bench.filter(b => !inside(b[0], b[1])); W.trees = W.trees.filter(t => !inside(t[0], t[1]));
  W.barriers = W.barriers.filter(b => !(Math.hypot(b.p[0] - 58.1, b.p[1] - 121) < .2)); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; W.disc(FONT[0] + Math.cos(a) * 1.4, FONT[1] + Math.sin(a) * 1.1, .4); } W.disc(...FONT, 1.1);
  for (const P of beds) { const b = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i < P.length; i += 2) { b[0] = Math.min(b[0], P[i]); b[1] = Math.min(b[1], P[i + 1]); b[2] = Math.max(b[2], P[i]); b[3] = Math.max(b[3], P[i + 1]); } for (let x = b[0]; x < b[2]; x += .4) for (let z = b[1]; z < b[3]; z += .4) if (within(P, x, z)) W.disc(x, z, .25); }
  for (const [x, z] of seats) W.disc(x, z, .5);
}
const within = (P, x, z) => { let k = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > z) !== (P[j + 1] > z) && x < (P[j] - P[i]) * (z - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) k = !k; return k; };
const pentagon = (B, R, o, d, l, w, C) => { const s = [d[2] + (R() - .5) * .8, (R() - .5) * .9, -d[0] + (R() - .5) * .8], m = Math.hypot(...s) || 1, at = (a, b) => [0, 1, 2].map(i => o[i] + d[i] * l * a + s[i] / m * w * b); B.poly('paint', [at(0, -.35), at(0, .35), at(.55, .6), at(1, 0), at(.55, -.6)], [[0, 0], [1, 0], [1, .5], [.5, 1], [0, .5]], C); };
const DARK_LEAF = ['#24401b', '#1b3315', '#2f5023', '#3b6029', '#163012'];
// Clipped round tree on a single stem: r is the radius of its crown, clear the height under it
export function roundTree(B, K, R, x, y, z, r, clear = 1.95, leaves = DARK_LEAF) {
  const LEAF = leaves.map(h => lin(h)), near = K.fine !== false, f = new Frame(B, [x, y, z], [1, 0, 0], [0, 0, 1]), top = clear + r * .72, lean = (R() - .5) * .3, bark = lin('#6d6656'), t = .04 + r * .027; K.rod(f, [0, 0, 0], [lean, clear + .15, lean * .5], t, 'wood', 8, bark); for (let k = 0; k < 5; k++) { const a = k * 1.26 + R(); K.rod(f, [lean, clear - .2, lean * .5], [lean + Math.cos(a) * r * .6, top + .1, Math.sin(a) * r * .6], t * .5, 'wood', 5, bark); }
  const q = 9; f.lathe('paint', [...Array(q + 1)].map((_, i) => { const a = -Math.PI / 2 + Math.PI * i / q; return [Math.max(0, Math.cos(a)) * r * .8, top + Math.sin(a) * r * .58]; }), lean, 0, 0, near ? 14 : 8, LEAF[4]);
  const big = Math.max(1, r / 1.9); for (let i = Math.round((near ? 2600 : 620) * r / big); i--;) { const a = R() * 6.283, b = Math.acos(2 * R() - 1), d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], k = r * (.76 + R() * .17 + .05 * Math.sin(a * 3 + b * 5) + .04 * Math.sin(a * 7 - b * 4)); pentagon(B, R, [x + lean + d[0] * k, y + top + d[1] * k * .74, z + d[2] * k], [d[0] * .45 + (R() - .5) * 1.3, d[1] * .4 + (R() - .45) * 1.1, d[2] * .45 + (R() - .5) * 1.3], (near ? .1 + R() * .06 : .2 + R() * .1) * big, (near ? .085 : .17) * big, LEAF[R() * 5 | 0]); }
}
export function prazaFonseca(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c; const R = random(1522), near = K.fine !== false, g = (x, z) => W.ground(x, z), IRON = lin('#232628', .2), SOIL = lin('#4a3626');
  const LIME = ['#7fa32c', '#93b636', '#6a8f28', '#55782a'].map(h => lin(h)), GREY = ['#8b958a', '#6f7b70', '#5c6a5b'].map(h => lin(h)), DEEP = ['#2f4a22', '#3c5a2a', '#27401f'].map(h => lin(h));
  const slope = (p, q, yp, yq) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (yq - yp) / l, (q[1] - p[1]) / l]; return [new Frame(B, [p[0], yp, p[1]], t, [-t[2], 0, t[0]]), l]; };
  for (const P of beds) {
    const V = []; for (let i = 0; i < P.length; i += 2) V.push(new THREE.Vector2(P[i], P[i + 1])); const [hue, share] = KIND[Object.keys(KIND).find(k => Math.abs(+k - P[0]) < .06)] || ['#c4387f', .1], bloom = [lin(hue), lin(hue).map((v, i) => i < 3 ? Math.min(1, v * 1.35 + .03) : v)];
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) { const q = t.map(i => [V[i].x, g(V[i].x, V[i].y) + .13, V[i].y]), n = (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]) - (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]); if (n < 0) q.reverse(); B.poly('plaster', q, q.map(p => [p[0], p[2]]), SOIL, [0, 1, 0]); }
    // Granite kerb and low railing with hooped tops
    for (let i = 0; i < V.length; i++) { const p = V[i], q = V[(i + 1) % V.length]; if (p.distanceTo(q) < .15) continue; const [f, l] = slope([p.x, p.y], [q.x, q.y], g(p.x, p.y), g(q.x, q.y)); f.box('trim', -.05, -.3, -.09, l + .05, .15, .09, c, ''); const n = Math.max(1, Math.round(l / .13)); f.box('iron', 0, .24, -.008, l, .262, .008, IRON, ''); f.box('iron', 0, .5, -.008, l, .522, .008, IRON, ''); if (near) for (let k = 0; k <= n; k++) { const u = l * k / n; f.box('iron', u - .008, .15, -.008, u + .008, k % 2 ? .6 : .66, .008, IRON, 'b'); if (k < n && k % 2 === 0) K.rod(f, [u, .66, 0], [u + l / n, .6, 0], .007, 'iron', 3, IRON); } }
    const b = V.reduce((a, v) => [Math.min(a[0], v.x), Math.min(a[1], v.y), Math.max(a[2], v.x), Math.max(a[3], v.y)], [1e9, 1e9, -1e9, -1e9]), N = Math.round((b[2] - b[0]) * (b[3] - b[1]) * (near ? 5 : 2.4));
    for (let i = 0; i < N; i++) { const x = b[0] + R() * (b[2] - b[0]), z = b[1] + R() * (b[3] - b[1]); if (!within([...P], x, z) || !within([...P], x + .2, z) || !within([...P], x - .2, z)) continue; const patch = Math.sin(x * .9 + P[0]) + Math.sin(z * 1.1 + P[1]) + (R() - .5) * .8, C = patch > .9 ? GREY : patch > -.5 ? LIME : DEEP, y = g(x, z) + .12, r = .2 + R() * .16, h = C === LIME ? .2 : .32, pink = R() < share * 1.5;
      for (let k = near ? 15 : 7; k--;) { const a = R() * 6.283, s = R(); pentagon(B, R, [x + Math.cos(a) * r * s, y + h * (1 - s * s * .7) * R(), z + Math.sin(a) * r * s], [Math.cos(a) * .7, .55, Math.sin(a) * .7], .1 + R() * .1, .11, C[R() * C.length | 0]); } if (pink) for (let k = near ? 9 : 4; k--;) { const a = R() * 6.283, s = R() * r * 1.1, e = .035 + R() * .025, X = x + Math.cos(a) * s, Z = z + Math.sin(a) * s, Y = y + h * .75 + R() * .12; B.poly('paint', [[X - e, Y, Z], [X, Y + .01, Z + e], [X + e, Y, Z], [X, Y + .01, Z - e]], [[0, 0], [1, 0], [1, 1], [0, 1]], bloom[R() * 2 | 0], [0, 1, 0]); } }
  }
  for (const [x, z, r] of TREES) roundTree(B, K, R, x, g(x, z), z, r);
  // Granite benches
  for (const [x, z, a, L] of seats) { const C = Math.cos(a), s = Math.sin(a), f = new Frame(B, [x, g(x, z), z], [C, 0, -s], [s, 0, C]), h = L / 2; f.box('trim', -h, .38, -.24, h, .52, .24, c, ''); for (const u of [-h + .28, h - .28]) f.box('trim', u - .1, -.1, -.18, u + .1, .38, .18, c, 'b'); }
  // Fountain: a lobed basin, a round shaft, a domed bowl with four spouts and a cone with a ball
  { const [x, z] = FONT, f = new Frame(B, [x, g(x, z) - .05, z], [1, 0, 0], [0, 0, 1]), old = lin('#8d8371', .5), N = 40, ring = k => [...Array(N)].map((_, i) => { const a = i * 2 * Math.PI / N, e = 1 + .06 * Math.cos(4 * a); return [Math.cos(a) * 1.75 * e * k, Math.sin(a) * 1.4 * e * k]; });
    const PROFILE = [[1.12, 0], [1.12, .16], [1, .18], [.97, .4], [1, .62], [1.04, .7], [1.04, .82], [.88, .82], [.86, .3]]; for (let j = 1; j < PROFILE.length; j++) { const [ka, va] = PROFILE[j - 1], [kb, vb] = PROFILE[j], A = ring(ka), Q = ring(kb); for (let i = 0; i < N; i++) { const e = (i + 1) % N, m = [(A[i][0] + A[e][0]) / 2, (A[i][1] + A[e][1]) / 2], l = Math.hypot(...m), inner = j === PROFILE.length - 1, flat = Math.abs(va - vb) < .03, n = flat ? [0, 1, 0] : [m[0] / l * (inner ? -1 : 1), 0, m[1] / l * (inner ? -1 : 1)], P = [f.p(A[e][0], va, A[e][1]), f.p(A[i][0], va, A[i][1]), f.p(Q[i][0], vb, Q[i][1]), f.p(Q[e][0], vb, Q[e][1])], u = [0, 1, 2].map(k => P[1][k] - P[0][k]), w = [0, 1, 2].map(k => P[2][k] - P[0][k]), t = (u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2]; if (t < 0) P.reverse(); B.poly('trim', P, [[i * .25, va], [i * .25 + .25, va], [i * .25 + .25, vb + (flat ? .15 : 0)], [i * .25, vb + (flat ? .15 : 0)]], old, n); } }
    const S = ring(.87); B.poly('glass', S.slice().reverse().map(([a, b]) => f.p(a, .66, b)), S.map(p => p), [.05, .07, .07, .9], [0, 1, 0]);
    f.lathe('trim', [[.3, .2], [.3, .5], [.22, .6], [.2, 1.35], [.27, 1.42], [.34, 1.5], [.7, 1.6], [.86, 1.7], [.86, 1.77], [.8, 1.8], [.74, 1.95], [.56, 2.12], [.28, 2.24], [.2, 2.26], [.22, 2.36], [.17, 2.4], [.15, 2.46], [.07, 2.95], [.1, 2.98], [.05, 3.02]], 0, 0, 0, 22, old); K.c = old; K.ball(f, 0, 3.12, 0, .12, 12);
    for (let i = 0; i < 4; i++) { const t = f.turn(Math.PI / 4 + i * Math.PI / 2); K.ball(t, 0, 1.68, .86, .1, 9); K.rod(t, [0, 1.65, .92], [0, 1.6, 1.04], .015, 'metal', 5); K.rod(t, [0, 1.6, 1.04], [0, 1.35, 1.1], .009, 'glass', 4); K.rod(t, [0, 1.35, 1.1], [0, .68, 1.13], .011, 'glass', 4); } K.c = c; }
  // Long white balcony on the top floor of the house on the south side
  { const e = W.buildings.find(b => b.id === 193319745), f = Frame.wall(B, 65, 131.7, 55.3, 131.5, g(60, 131)), L = f.length, h = (e.b === undefined ? e.y + e.h : 0) - f.o[1], v = 2.95 + (h - 2.95) * 2 / 3, w = lin(WHITE); f.box('trim', .1, v - .16, 0, .83 * L, v, .85, c, ''); f.box('paint', .12, v + .9, .78, .82 * L, v + .97, .84, w, ''); for (let u = .14; u < .82 * L; u += .11) f.box('paint', u, v, .8, u + .025, v + .9, .82, w, ''); for (const u of [.12, .82 * L - .04]) f.box('paint', u, v, 0, u + .04, v + .95, .82, w, ''); }
}
