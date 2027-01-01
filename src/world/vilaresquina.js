// Corner porch of Rúa do Vilar opposite the arcade of no. 1: one arch on each street, scrolled keystones, a cluster of pilasters that climbs the corner to the eaves, and under it a green window,
// a door and a lit shop window. Further down, the house whose side has a shop under a half-round window; and the narrow house of Rúa da Raíña with brown windows. From panoramas of October 2026 (Mapillary).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { surround } from './houses.js';
import { lantern } from './palaces.js';
import { planTerrace, rowsOf } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#9c8c6c', GREEN = lin('#22362f'), DARK = lin('#17191a'), CORNER = 193334543, SIDE = 1254403289, NARROW = 193319751, LEVEL = 4.6, C = [109.8, 117];
const F = groundFloors([
  [CORNER, 109.3, 119.4, 4.9, LEVEL, 'H.48:2.05', { U: ['r2:1.05', 'w2:1'], at: [[.5, .83], [.5, .83]] }],
  [CORNER, 111.5, 117.3, 3.4, LEVEL, 'H.37:1.95', { f: '#22362f', U: ['d1:1.1', 'w1:1'], at: [[.38], [.38]] }],
  [SIDE, 102.8, 168.1, 3.1, 3, 'F.5:2.3#1c1a18', { c: '#77705f', U: ['0', '0'] }],
  [NARROW, 78.4, 103.8, 4.3, 3.1, 'S.33:1.5#23282a D.81:.95#1b1d1e', { f: '#5a4a3a', U: ['r2:1.15', 'r2:1.15'], at: [[.28, .73], [.28, .73]], arch: [[.81, .5, 2.35]] }],
  [193319730, 111.7, 90, 2.6, 4.2, 'S.5:1.9#1c1b19', { m: 's', U: ['w1:1', 'w1:.9'], n: [[.1, .9, 3.3, 3.75, '#d9d6cc']] }]
], STONE);
export function planVilarEsquina(W) { planTerrace(W, F.T); }
export function vilarEsquina(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c;
  const b = W.buildings.find(b => b.id === CORNER), [west, north] = rowsOf(b, F.T).map(({ e }) => Frame.wall(B, ...e[0], ...e[1], Math.min(W.ground(...e[0]), W.ground(...e[1])))), y = Math.min(west.o[1], north.o[1]), top = b.y + b.h;
  // Pilasters at the corner: three steps on each face and a diagonal one between them
  const strip = (f, u0, u1, w) => { const T = top - f.o[1]; f.box('ashlar', u0, -1, 0, u1, T, w, c, ''); f.box('trim', u0 - .03, -1, 0, u1 + .03, .55, w + .05, c, ''); f.box('trim', u0 - .03, LEVEL - .1, 0, u1 + .03, LEVEL + .12, w + .05, c, ''); };
  const N = north.length; [[0, .3, .24], [.34, .6, .17], [.64, .88, .1]].forEach(([a, e, w]) => { strip(west, a, e, w); strip(north, N - e, N - a, w); });
  west.shift(0, 0, 0).turn(Math.PI / 4).box('ashlar', -.2, -1, -.2, .2, top - west.o[1], .27, c, '');
  // Impost, scrolled keystone and broken cornice over each arch
  for (const [f, m, r] of [[west, .48 * west.length, 1.03], [north, .37 * N, .98]]) {
    const p = f.p(m, 0, .5), g = W.ground(p[0], p[2]) - f.o[1], s = g + 3.1 - r;
    for (let i = 0; i < 11; i++) { const a = Math.PI * i / 11 + .02, e = Math.PI * (i + 1) / 11 - .02, q = (t, R) => f.p(m - Math.cos(t) * R, s + Math.sin(t) * R, .03); B.poly('ashlar', [q(a, r), q(a, r + .42), q(e, r + .42), q(e, r)].reverse(), [[0, 0], [0, .42], [.3, .42], [.3, 0]], c, f.n); }
    for (const e of [-1, 1]) { const u = m + e * (r + .1); f.box('trim', u - .2, s - .2, -.3, u + .2, s - .02, .14, c, ''); f.box('trim', u - .15, s - .34, -.3, u + .15, s - .2, .08, c, ''); f.box('trim', m + e * (r + .32) - .2, s + r + .1, 0, m + e * (r + .32) + .2, s + r + .28, .16, c, ''); }
    f.box('trim', m - .2, s + r - .1, 0, m + .2, s + r + .52, .2, c, ''); K.volute?.(f, m, s + r + .32, .2, .15, 1, .12); f.box('trim', m - r - .1, s + r + .52, 0, m + r + .1, s + r + .66, .15, c, '');
  }
  // Inside the porch: P(u, v) runs u metres along Rúa do Vilar and v metres along the side street from the corner
  const t1 = [-.184, .983], t2 = [.98, .2], P = (u, v) => [C[0] + t1[0] * u + t2[0] * v, C[1] + t1[1] * u + t2[1] * v], D = 3.6, E = 2.75, warm = lin('#a8977a');
  const east = Frame.wall(B, ...P(.4, E), ...P(D, E), y), south = Frame.wall(B, ...P(D, E), ...P(D, .4), y);
  for (const f of [east, south]) f.rect('ashlar', 0, -.6, f.length, LEVEL - .2, 0, warm);
  { const w = [[...P(.4, .4)], [...P(D, .4)], [...P(D, E)], [...P(.4, E)]].map(([x, z]) => [x, y + LEVEL - .25, z]); B.quad('plaster', ...w, 0, 0, 3, 3, lin('#6b655a'), [0, -1, 0]); B.quad('plaster', ...w.reverse(), 0, 0, 3, 3, lin('#6b655a'), [0, 1, 0]); }
  { const g = W.ground(...P(1.6, .3)) - y + .05, h = { u: .45, v: g + .85, w: 1.15, h: 1.75 }, d = { u: 2, v: g, w: .95, h: 2.5 }; east.rect('pane', h.u, h.v, h.u + h.w, h.v + h.h, .02, DARK); for (const x of [0, .5, 1]) east.box('paint', h.u + (h.w - .09) * x, h.v, .02, h.u + (h.w - .09) * x + .09, h.v + h.h, .07, GREEN, ''); for (const z of [0, .33, .62, .95]) east.box('paint', h.u, h.v + h.h * z, .02, h.u + h.w, h.v + h.h * z + .08, .065, GREEN, ''); surround(east, h, c, .15, .04); east.box('paint', d.u, d.v, 0, d.u + d.w, d.v + d.h, .05, DARK, ''); surround(east, d, c, .15, .05, false);
    const q = { u: .55, v: g + .55, w: 1.3, h: 1.9 }; south.rect('display', q.u, q.v, q.u + q.w, q.v + q.h, .04, [1, 1, 1, 2]); for (const [a, e, v0, v1] of [[q.u - .07, q.u, q.v - .07, q.v + q.h + .07], [q.u + q.w, q.u + q.w + .07, q.v - .07, q.v + q.h + .07], [q.u, q.u + q.w, q.v + q.h, q.v + q.h + .07], [q.u, q.u + q.w, q.v - .07, q.v]]) south.box('paint', a, v0, 0, e, v1, .09, GREEN, ''); south.box('paint', .08, g + 1.2, 0, .42, g + 1.45, .03, lin('#b3202a'), ''); lantern(south, K, 1.2, 3); }
  // Half-round window above the shop on the side of the house by Rúa do Vilar 30
  { const s = W.buildings.find(b => b.id === SIDE), { e } = rowsOf(s, F.T)[0], f = Frame.wall(B, ...e[0], ...e[1], Math.min(W.ground(...e[0]), W.ground(...e[1]))), m = f.length / 2, v = 3.35, r = 1.02, w = lin('#e9e8e3'), A = Array.from({ length: 17 }, (_, i) => [m + Math.cos(Math.PI * i / 16) * r, v + Math.sin(Math.PI * i / 16) * r]);
    B.poly('glass', A.map(([a, b]) => f.p(a, b, .03)), A, [1, 1, 1, .4], f.n); for (let i = 1; i < A.length; i++) K.rod(f, [...A[i - 1], .05], [...A[i], .05], .045, 'paint', 5, w); f.box('paint', m - r - .04, v - .07, 0, m + r + .04, v + .03, .1, w, ''); f.box('paint', m - r * .9, v + .42, .02, m + r * .9, v + .48, .08, w, ''); for (const k of [-.36, .36]) f.box('paint', m + k - .03, v, .02, m + k + .03, v + .92, .08, w, '');
    f.box('trim', 0, 2.95, 0, f.length, 3.12, .08, c, ''); }
}
