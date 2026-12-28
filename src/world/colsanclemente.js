// Colexio de San Clemente (1602), front on the Alameda, from street pictures of 2015 and 2016 on Mapillary: long wall of squared granite with barred windows below and tall white ones above,
// and in the middle a portal of two storeys with paired fluted columns, a pediment and finials with balls.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { level, on } from './chapels.js';
import { random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 1436074, E = [[-120.9, 337.1], [-62.2, 329.3]], EAVE = 9.2, WALL = lin('#a5967b'), WHITE = lin('#ecebe6'), IRON = lin('#1f2122'), WOOD = lin('#4a3628');
export function planColClemente(W) { const b = W.buildings.find(b => b.id === ID); if (!b) return; const s = b.skip, t = on(E); b.h = level(W, E) + EAVE - b.y; b.skip = (...a) => t(...a) || !!s?.(...a); b.fit = b.done = 1; }
export function colClemente(B, K, W, c) {
  const y = level(W, E), f = Frame.wall(B, ...E[0], ...E[1], y), L = f.length, m = L / 2, R = random(ID); K.c = c;
  // Six bays on each side of the portal
  const at = [...[0, 1, 2, 3, 4, 5].map(i => 2.6 + i * 4.35), ...[0, 1, 2, 3, 4, 5].map(i => L - 2.6 - i * 4.35)], low = at.map(u => ({ u: u - .55, w: 1.1, v: 1.75, h: 1.75 })), high = at.map(u => ({ u: u - .62, w: 1.24, v: 5.15, h: 2.9 }));
  const gate = { u: m - 1.05, w: 2.1, v: .15, h: 3.95, arch: 1.05 }, over = { u: m - .65, w: 1.3, v: 5.7, h: 2.3 };
  wall(f, 'ashlar', 0, L, -1.5, 4.7, [...low, gate], WALL, { depth: .35 }); wall(f, 'ashlar', 0, L, 4.7, EAVE, [...high, over], WALL, { depth: .3 });
  f.box('ashlar', 0, -1.5, 0, m - 3.2, .75, .07, lin('#8d8371'), ''); f.box('ashlar', m + 3.2, -1.5, 0, L, .75, .07, lin('#8d8371'), '');
  for (const h of low) { sash(f, h, WHITE, R, { rows: 2, back: .3 }); for (let u = h.u + .1; u < h.u + h.w; u += .16) f.box('iron', u - .012, h.v, -.1, u + .012, h.v + h.h, -.075, IRON, ''); for (const k of [.1, .5, .9]) f.box('iron', h.u, h.v + h.h * k, -.11, h.u + h.w, h.v + h.h * k + .03, -.07, IRON, ''); }
  for (const h of high) sash(f, h, WHITE, R, { rows: 4, solid: .55, back: .12 }); sash(f, over, WHITE, R, { rows: 3, back: .2 }); surround(f, over, c, .2, .1, true);
  // Eave with waterspouts and finials
  f.mould('trim', [[.03, -.35], [.12, -.25], [.2, -.12], [.34, -.04], [.34, .06], [0, .06]], 0, L, EAVE, c, true, 0);
  for (const u of [1, 6.5, 12.2, 17.8, 23.4, L - 23.4, L - 17.8, L - 12.2, L - 6.5, L - 1]) { K.rod(f, [u, EAVE - .1, .2], [u, EAVE - .02, 1.05], .1, 'trim', 8); f.box('trim', u - .18, EAVE + .05, -.1, u + .18, EAVE + .4, .26, c, ''); K.ball(f, u, EAVE + .62, .08, .2, 10); }
  // Door
  f.rect('paint', gate.u, gate.v, gate.u + gate.w, gate.v + gate.h, -.32, WOOD); for (const s of [0, 1]) for (const [a, b] of [[.12, .42], [.47, .72]]) f.box('paint', gate.u + s * 1.05 + .16, gate.v + gate.h * a, -.32, gate.u + s * 1.05 + .89, gate.v + gate.h * b, -.27, lin('#5a4331'), ''); f.box('iron', m - .015, gate.v, -.32, m + .015, gate.v + gate.h, -.29, IRON, '');
  for (const [r, k] of [[1.13, .1], [1.32, .07]]) for (let i = 0; i < 14; i++) { const p = [i, i + 1].map(j => { const a = Math.PI * j / 14, v = gate.v + gate.h - gate.arch; return [m - Math.cos(a) * r, v + Math.sin(a) * r, .05]; }); K.rod(f, p[0], p[1], k, 'trim', 8); } for (const s of [-1, 1]) f.box('trim', m + s * 1.22 - .17, 0, 0, m + s * 1.22 + .17, 3.2, .1, c, '');
  // Two storeys of columns: pedestals, shafts, entablature broken forward over each pair
  const cols = [-2.75, -1.85, 1.85, 2.75], tier = (v0, ped, top, r, w) => {
    for (const s of [-1, 1]) { const u = m + s * 2.3; f.box('trim', u - .95, v0, 0, u + .95, v0 + ped, w + r * 1.6, c, ''); f.mould('trim', [[0, 0], [.08, .05], [.1, .14], [0, .16]], u - .95, u + .95, v0 + ped - .16, c, true, w + r * 1.6); f.mould('trim', [[0, 0], [.1, 0], [.1, .16], [0, .24]], u - .95, u + .95, v0, c, true, w + r * 1.6);
      f.box('trim', u - .92, top, 0, u + .92, top + .62, w + r * 1.25, c, ''); f.mould('trim', [[0, 0], [.07, .06], [.2, .13], [.22, .24], [0, .26]], u - .92, u + .92, top + .5, c, true, w + r * 1.25); }
    for (const u of cols) K.column(f, m + u, v0 + ped, top, w, r); f.box('trim', m - 1.4, top, 0, m + 1.4, top + .62, .26, c, ''); f.mould('trim', [[0, 0], [.07, .06], [.2, .13], [.22, .24], [0, .26]], m - 1.4, m + 1.4, top + .5, c, true, .26); };
  tier(-.3, 1.25, 4.45, .23, .42); tier(5.2, .55, 8.75, .17, .34);
  // Carved frame of the window between the upper columns
  for (const s of [-1, 1]) K.volute(f, m + s * 1.05, 5.75, .02, .22, s, .16, 1.4); K.relief(f, m - .7, 8.05, m + .7, 8.7, .06, 3);
  // Pediment and finials
  const v = 9.5, P = [[m - 2.2, v], [m + 2.2, v], [m, v + 1.35]].map(([u, h]) => [u, h]); B.poly('trim', P.map(p => f.p(p[0], p[1], .3)), P, c, f.n); f.box('trim', m - 3.2, EAVE - .2, -.8, m + 3.2, v, .3, c, '');
  for (const s of [-1, 1]) { K.rod(f, [m + s * 2.35, v + .02, .32], [m, v + 1.45, .32], .11, 'trim', 6); K.rod(f, [m + s * 2.35, v + .02, -.5], [m, v + 1.45, -.5], .11, 'trim', 6); } K.relief(f, m - .5, v + .2, m + .5, v + .85, .32, 5);
  { const n = f.n, q = (a, b) => { const p = [f.p(a[0], a[1], .3), f.p(b[0], b[1], .3), f.p(b[0], b[1], -.8), f.p(a[0], a[1], -.8)], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), N = [0, 1, 2].map(i => -d[1] / l * f.t[i] + (i === 1 ? d[0] / l : 0)); B.poly('trim', p, [[0, 0], [l, 0], [l, 1.1], [0, 1.1]], c, N); }; q([m - 2.2, v], [m, v + 1.35]); q([m, v + 1.35], [m + 2.2, v]); }
  for (const [u, h, w] of [[-2.75, v, .35], [2.75, v, .35], [-.75, v + .95, -.1], [.75, v + .95, -.1], [0, v + 1.35, -.1]]) { f.box('trim', m + u - .17, h, w - .17, m + u + .17, h + .75, w + .17, c, ''); f.box('trim', m + u - .23, h + .75, w - .23, m + u + .23, h + .85, w + .23, c, ''); K.ball(f, m + u, h + 1.1, w, .23, 12); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const p = f.p(m + s * (1.6 + i * .5), 0, .5); W.disc(p[0], p[2], .4); }
}
