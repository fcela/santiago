// Rúa da Acibechería from Rúa da Troia down to Praza da Inmaculada: the ground floors, opening by opening, from a walk of February 2019 on Mapillary in both directions.
// The floors above keep the reading in fronts.js, turned into the format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { FRONTS } from './fronts.js';
import { railing } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e9e8e3', BLACK = '#1d2022', OLIVE = '#3b3a30', GREEN = '#1f3f37', PALE = '#8fb3a6', RED = '#4a2023', BROWN = '#4b2f22', RUST = '#8c5a4c', STONE = '#9d927d', DARK = '#847a6b', PLASTER = '#e2dfd6', FRAME = { w: WHITE, g: '#28472f', k: '#2b3336' };
// id: [x, z of the front, its length, height of the ground floor, openings from left to right, other settings]
const LOW = {
  // North side, from east to west
  193126868: [192.2, -73.3, 8.3, 3.2, `R.13:1.15${GREEN} R.47:2.1${PALE} R.84:1.3${GREEN}`],
  541432347: [186, -73.3, 4.1, 3.2, `d.5:2.1${WHITE}`],
  193126895: [180.6, -73.2, 6.7, 3.2, `D.14:.95${WHITE} D.6:1.45${WHITE}`, { a: [[.32, .38, 1.55, 2, '#7d6049', 'plaster']] }],
  1273133302: [174.1, -73, 6.3, 3.3, `S.42:2.3${WHITE} d.84:1.35${WHITE}`],
  193126869: [167.4, -72.7, 7, 3.6, `D.4:1.15${BLACK} D.8:1.7${BROWN}`, { c: DARK, w: [[.25, .95, 3, '#5a4a40', .9]] }],
  193126894: [161.4, -72.7, 5.2, 3.2, `W.3:1.75${WHITE} S.78:1.35${RED}`, { c: DARK }],
  1273133293: [156.3, -72.6, 5, 3.1, `D.62:1.45${RED}`, { c: DARK }],
  193126882: [151.6, -72.6, 4.4, 3.1, `S.45:1.7${WHITE}`, { c: DARK }],
  // South side, from east to west
  193133656: [213.8, -67.3, 5.2, 3.2, `B.34:1.9${BLACK} D.79:1.1${BLACK}`],
  1256351395: [210, -68.2, 2.7, 3.2, 'R.5:1.5#2f6b4c'],
  193133672: [199.7, -69, 4.5, 3.3, `S.3:1.5${BLACK} S.72:1.5${BLACK}`, { m: 'p' }],
  193133649: [194, -69.2, 7.1, 3.3, `D.08:1${BLACK} S.36:2.2${WHITE} S.79:1.9${WHITE}`, { m: 's' }],
  193133639: [175.9, -68.3, 6.1, 3.2, `d.24:1.3${OLIVE} S.66:1.9${OLIVE}`],
  193133641: [171.2, -68.3, 3.1, 3.1, `D.27:.95${OLIVE} D.73:.95${OLIVE}`],
  193133643: [167.6, -68.2, 4.1, 3.2, `D.26:1.05${BROWN} D.72:1.1#3e4648`],
  193133629: [163.6, -68.1, 3.7, 3.2, `D.24:1#17251f L.67:1.5#17251f`],
  193133631: [159.3, -68, 5, 3.2, `D.26:1.4${RED} R.73:1.6${BROWN}`],
  193133621: [151.8, -68, 10, 3.4, `D.09:1.2${BROWN} R.31:1.1#8d9192 S.5:1.35${RUST} S.68:1.35${RUST} S.87:1.7${RUST}`, { b: 1 }],
  193133636: [144.6, -67.9, 4.4, 3.2, `D.24:1.05${WHITE} D.68:1.05#c9cac4`],
  193133627: [138.8, -67.6, 7.1, 3.2, `D.12:1${WHITE} R.35:1.4${WHITE} R.72:1.7${GREEN}`],
  193133694: [129.7, -65.9, 11.4, 3.5, `D.1:1.2${BLACK} S.36:2#5b6468 S.62:2#5b6468 S.87:2#5b6468`]
};
const SIDE = [178.6, -59.3, 0, PLASTER, { g: 3, gm: 'plaster', gc: '#c9bfa9', G: `W.8:1.5${BLACK}`, U: ['www:.95', 'www:.95', 'www:.95'], at: [[.2, .5, .8], [.2, .5, .8], [.2, .5, .8]], t: 's', f: WHITE }];
const T = {}, LONG = [];
for (const [id, [x, z, L, g, G, o = {}]] of Object.entries(LOW)) {
  const [m0, up, e = 'w'] = FRONTS[id].split(' '), m = o.m || m0[0], n = Math.max(1, Math.round((L - .3) / 1.95)), y = [], U = [...up.split('/')[0]].map((k, i) => { if (k === 'B') LONG.push([+id, i, up.split('/')[0].length, g]); if (k === 'g') { y.push([.02, .98, i, i, WHITE, .6]); return '0'; } return k === 'm' ? (n > 2 ? 'wbw:1' : 'bw:1') : ({ w: 'w', b: 'b' }[k] || 'r') + n + ':1'; });
  const row = [x, z, 0, m === 's' ? o.c || STONE : m0.slice(1) || PLASTER, { g, gm: 'ashlar', gc: o.c || STONE, m: m === 's' ? 'ashlar' : 'plaster', G, U, y, t: 's', f: FRAME[e[0]] || WHITE, ...(o.a ? { a: o.a } : {}), ...(o.w ? { w: o.w } : {}) }]; T[id] = +id === 193133639 ? [row, SIDE] : row;
}
export const planRowAcibecheriaBaixa = W => planTerrace(W, T);
export function rowAcibecheriaBaixa(B, K, W, c) {
  terrace(B, K, W, c, T); const iron = lin('#26292b', .2);
  const at = id => { const b = W.buildings.find(b => b.id === id), [p, q] = b.terrace[0].e, y = Math.min(W.ground(...p), W.ground(...q)), f = Frame.wall(B, ...p, ...q, y); return [f, f.length, b.y + b.h - y, Math.abs(W.ground(...p) - W.ground(...q))]; };
  for (const [id, i, n, g] of LONG) { const [f, L, H, d] = at(id), v = d + g + i * (H - d - g) / n + .1; f.mould('trim', [[.44, -.2], [.55, -.13], [.6, -.1], [.6, 0], [0, 0]], .15, L - .15, v, c); f.B.quad('trim', f.p(.15, v - .2, 0), f.p(L - .15, v - .2, 0), f.p(L - .15, v - .2, .44), f.p(.15, v - .2, .44), 0, 0, L, .44, c); railing(f, .2, L - .2, v, .02, .53, .98, iron); }
  // Round-headed doorways: moulded arch and fanlight over the door [house, positions, half width, foot of the arch]
  for (const [id, P, h, v] of [[193126869, [.4], .62, 2.3], [193126869, [.8], .9, 2.35], [193133643, [.26, .72], .58, 2.3], [193133621, [.09], .64, 2.3]]) { const [f, L] = at(id); K.c = c; for (const p of P) { const m = p * L, q = f.p(m, 0, .5), y = Math.max(0, W.ground(q[0], q[2]) - f.o[1]) + v, N = 10, R = h; const pts = Array.from({ length: N + 1 }, (_, i) => [m - Math.cos(Math.PI * i / N) * R, y + Math.sin(Math.PI * i / N) * R * .75]); B.poly('paint', pts.map(([a, b]) => f.p(a, b, .035)), pts, lin('#2a2d2e'), f.n); for (let i = 0; i < N; i++) { K.rod(f, [...pts[i], .04], [...pts[i + 1], .04], .07, 'trim', 5); if (i) K.rod(f, [m, y, .045], [...pts[i], .045], .012, 'iron', 4); } f.box('trim', m - R - .05, y - .05, 0, m + R + .05, y + .02, .06, c, ''); } }
  // White shop front of no. 1 with pilasters and a cornice, and the frame of the window beside it
  { const [f, L] = at(193133649), w = lin(WHITE), gold = lin('#c0a869'); f.box('paint', .02, 2.95, 0, .57 * L, 3.3, .1, w, ''); f.mould('paint', [[.05, -.1], [.16, 0], [.24, .1], [.3, .16], [.3, .22], [0, .22]], .02, .57 * L, 3.3, w); for (const u of [.02, .17 * L, .53 * L]) { f.box('paint', u, 0, 0, u + .22, 2.95, .09, w, ''); f.box('paint', u + .07, .9, .09, u + .15, 2.6, .1, gold, ''); } f.box('paint', .2 * L, .1, 0, .53 * L, .42, .05, w, '');
    const a = .79 * L; for (const [p, q, r, s] of [[a - 1.12, a - .97, .4, 2.8], [a + .97, a + 1.12, .4, 2.8], [a - 1.12, a + 1.12, .35, .48], [a - 1.16, a + 1.16, 2.62, 2.85]]) f.box('paint', p, r, 0, q, s, .07, w, '');
    for (const [m, h] of [[.36 * L, 1.02], [a, .92]]) for (let u = m - h; u < m + h; u += .13) f.box('iron', u - .009, .5, -.06, u + .009, 2.55, -.045, iron, ''); }
  // Closed shutters over a low wall with cellar vents
  { const [f, L] = at(193133621), rust = lin('#a58578'), low = lin('#2a2a29'); for (const [p, w] of [[.5, 1.35], [.68, 1.35], [.87, 1.7]]) { const a = p * L - w / 2, q = f.p(p * L, 0, .5), y = W.ground(q[0], q[2]) - f.o[1]; f.box('paint', a, y + .45, -.1, a + w, y + .95, .01, lin('#8b8375'), ''); f.box('paint', a + .1, y + .12, .0, a + w - .1, y + .34, .015, low, ''); for (let v = .95; v < 2.38; v += .09) f.box('paint', a, y + v, -.1, a + w, y + v + .075, -.03, rust, ''); } }
  // Blackboard of the bar at the corner
  { const b = W.buildings.find(b => b.id === 193133639), [p, q] = b.terrace[1].e, f = Frame.wall(B, ...p, ...q, W.ground(...q)), L = f.length; f.box('wood', L - 2, .95, 0, L - .85, 2.1, .04, lin('#3a3029'), ''); f.rect('paint', L - 1.92, 1.02, L - .93, 2.03, .045, lin('#23282a')); }
}
