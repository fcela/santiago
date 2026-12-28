// Two buildings on the way in, from photographs on Wikimedia Commons: the regional forestry office on Rúa de San Lázaro, with its
// twin gables, and the low gabled house at no. 1 where Rúa de San Pedro widens. Heights come from the surface survey and the photographs.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { Carver } from './baroque.js';
import { H, arc, coping, flatter, oval, plane, on } from './chapels.js';
import { door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e4e2dc'), GREEN = lin('#1d4a3c'), FRAME = lin('#26332f'), BASE = lin('#8d9ba8'), POT = lin('#a5532f'), LEAF = lin('#4d7a35');
const FOREST = 17195420, ONE = 97262909, EAVE = 8.8, RIDGE = 11.7, LOWER = 5.35, GABLE = 7;
const WEST = [[2150.34, -701.09], [2158.87, -700.16]], MIDDLE = [[2158.96, -701.13], [2173.09, -699.34]], EAST = [[2172.92, -698.3], [2180.98, -697.27]], END = [[632.33, -73.58], [632.54, -69.12]], SIDE = [[640.21, -75.28], [632.33, -73.58]];
export function planArrival(W) {
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 631, t[1] + 73) > 1); // no tree stands before the gabled corner house in its photograph
  for (const b of W.buildings) {
    if (b.id === FOREST) { b.h = EAVE; b.fit = 1; flatter(b, 2.7); b.look = { m: 'p#e4e2dc', up: 'w', f: 'w', plain: 1, even: 1 }; const e = [WEST, MIDDLE, EAST].map(on); b.skip = s => e.some(q => q(s)); b.flush = i => [2, 4, 6].includes(i); }
    if (b.id === ONE) { b.h = LOWER; b.fit = 1; b.look = { m: 'p#e4e2dc', up: 'w', f: 'w', home: 1, plain: 1, even: 1 }; const e = [END, SIDE].map(on); b.skip = s => e.some(q => q(s)); b.flush = i => i === 2 || i === 0; const v = b.roof.v; [632.43, -71.35, GABLE - LOWER, 640.77, -71.37, GABLE - LOWER].forEach((q, i) => { v[12 + i] = q; }); b.roof.p = [[0, 5, 4, 3], [2, 4, 5, 1]]; }
  }
}
// Window with a granite frame, a keystone and a panel under the sill
function light(K, f, h, c, R, round) {
  sash(f, h, FRAME, R, { rows: round ? 3 : 4 }); surround(f, { ...h, h: h.h - (h.arch || 0) }, c, .3, .07, !round); const m = h.u + h.w / 2, r = h.w / 2 + .15, t = h.v + h.h;
  if (round) arc(K, f, m, t - h.w / 2, r, .06, .16, 16); else { const P = [[h.u - .32, t - h.arch - .02], [m, t + .12], [h.u + h.w + .32, t - h.arch - .02]]; coping(f, P, 0, .09, .3, c); f.box('trim', h.u - .3, h.v - 1, 0, h.u + h.w + .3, h.v, .05, c); f.box('trim', h.u - .05, h.v - .8, .05, h.u + h.w + .05, h.v - .25, .09, c); }
  f.box('trim', m - .16, t - .02, 0, m + .16, t + .5, .16, c); K.ball(f, m, t + .5, .06, .16, 8);
}
export function forest(B, K, W, c) {
  const b = W.buildings.find(q => q.id === FOREST), y = b.y, R = random(FOREST); for (const [k, e] of [WEST, MIDDLE, EAST].entries()) {
    const f = Frame.wall(B, ...e[0], ...e[1], y).shift(0, 0, .05), L = f.length, wing = k !== 1, X = wing ? [L / 2] : [2.55, L / 2, L - 2.55], low = X.map(u => wing || u === L / 2 ? H(u, .15, 1.4, 3.1, .7) : H(u, .95, 1.2, 2.3, .6)), up = X.map(u => H(u, 5.6, 1.3, 2.05, .22));
    wall(f, 'plaster', 0, L, -1.5, EAVE, [...low, ...up], WHITE, { depth: .3 }); for (const h of low) light(K, f, h, c, R, true); for (const h of up) light(K, f, h, c, R, false);
    f.box('trim', 0, -1.5, 0, L, .4, .1, c); f.box('trim', 0, 4.35, 0, L, 4.68, .07, c); const Q = wing ? [.4, L - .4] : [L / 2 - 2.35, L / 2 + 2.35]; for (const u of Q) f.box('trim', u - .4, .4, 0, u + .4, EAVE - .1, .12, c, 'btd');
    if (wing) { const s = L / 2, N = [[-.25, EAVE - .15], [s, RIDGE]], Z = [[s, RIDGE], [L + .25, EAVE - .15]]; f.B.poly('plaster', [f.p(0, EAVE, 0), f.p(L, EAVE, 0), f.p(s, RIDGE - .1, 0)], [[0, EAVE], [L, EAVE], [s, RIDGE]], WHITE, f.n); for (const P of [N, Z]) { coping(f, P, 0, .12, .5, c); coping(f, P, -.3, .35, .14, [.25, .27, .29, .3]); } oval(K, f, s, 9.55, .42, .42, .05, 0); arc(K, f, s, 9.55, .62, .05, .17, 20); for (let i = 0; i < 20; i++) { const p = a => [s + Math.cos(Math.PI * a / 20) * .62, 9.55 - Math.sin(Math.PI * a / 20) * .62, .05]; K.rod(f, p(i), p(i + 1), .17, 'trim', 5); }
      for (const [u0, v0, u1, v1] of [[-.3, EAVE - .1, s, RIDGE + .1], [s, RIDGE + .1, L + .3, EAVE - .1]]) plane(B, 'roof', [f.p(u0, v0, .2), f.p(u1, v1, .2), f.p(u1, v1, -5.5), f.p(u0, v0, -5.5)], [0, 1, 0], [1, .95, .88, .3]); }
    else { f.box('trim', 0, EAVE - .55, 0, L, EAVE - .1, .16, c); const a = L / 2 - 2.7, d = L / 2 + 2.7; f.box('ashlar', a, EAVE - .1, -.5, d, EAVE + 1.2, .14, c, ''); f.box('trim', a, EAVE + 1.2, -.55, d, EAVE + 1.36, .22, c, ''); for (const u of [a + .3, d - .3]) { f.box('trim', u - .34, EAVE - .1, -.55, u + .34, EAVE + 1.6, .24, c, ''); K.ball(f, u, EAVE + 1.6, -.15, .34, 10); } }
  }
}
export function first(B, K, W, c) {
  const Z = new Carver(B, LEAF, K.fine), b = W.buildings.find(q => q.id === ONE), y = b.y, R = random(ONE); { const f = Frame.wall(B, ...END[0], ...END[1], y).shift(0, 0, .05), L = f.length, m = L * .47, gate = H(m, .15, 1.2, 2.35), win = H(m, 3.25, .95, 2);
    wall(f, 'plaster', 0, L, -1.5, LOWER, [gate, win], WHITE, { depth: .28 }); f.B.poly('plaster', [f.p(0, LOWER, 0), f.p(L, LOWER, 0), f.p(L / 2, GABLE, 0)], [[0, LOWER], [L, LOWER], [L / 2, GABLE]], WHITE, f.n); f.box('plaster', 0, -1.5, 0, gate.u - .28, .75, .02, BASE); f.box('plaster', gate.u + gate.w + .28, -1.5, 0, L, .75, .02, BASE); door(f, gate, GREEN, R); surround(f, gate, c, .28, .05, false); sash(f, win, GREEN, R, { rows: 4 }); surround(f, win, c, .15, .04, false);
    for (const P of [[[-.3, LOWER - .1], [L / 2, GABLE + .06]], [[L / 2, GABLE + .06], [L + .3, LOWER - .1]]]) coping(f, P, -.2, .28, .13, [.62, .27, .16, .3]); f.box('trim', m - 1.2, 3.02, 0, m + 1.2, 3.2, .75, c, ''); f.box('trim', m - 1.05, 2.86, 0, m + 1.05, 3.02, .5, c, ''); railing(f, m - 1.15, m + 1.15, 3.2, 0, .7, .95);
    for (const [i, u] of [-1, -.7, -.35, .3, .65, 1].entries()) { f.lathe('paint', [[.09, 0], [.13, .22], [.11, .22], [0, .2]], m + u, 3.2, .55, 8, POT); if (K.fine) for (let k = 0; k < 7; k++) { const a = k * 2.4 + i; Z.rod(f, [m + u, 3.4, .55], [m + u + Math.cos(a) * .2, 3.6 + (k % 3) * .12, .55 + Math.sin(a) * .14], .03, 'paint', 4); } } f.box('fine', L * .78, 2.35, 0, L * .78 + .24, 2.55, .02, WHITE); }
  const f = Frame.wall(B, ...SIDE[0], ...SIDE[1], y).shift(0, 0, .05), L = f.length, up = [1.6, 4, 6.4].map(u => H(u, 3.35, .75, 1.1)), low = [H(6.3, 1.2, .8, 1.3)], doors = [H(1.5, .12, 1, 2.1), H(3.7, .12, 1, 2.1)]; wall(f, 'plaster', 0, L, -1.5, LOWER, [...up, ...low, ...doors], WHITE, { depth: .25 }); for (const h of [...up, ...low]) { sash(f, h, h === low[0] ? GREEN : WHITE, R, { rows: 3 }); surround(f, h, c, .12, .03); } for (const h of doors) { door(f, h, GREEN, R); surround(f, h, c, .18, .04, false); } f.box('plaster', 4.4, -1.5, 0, L, .75, .02, BASE);
}
