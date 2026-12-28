// Three town houses of the old canons' quarter. Casa do Deán, Rúa do Vilar 1: positions along the front from the elevation of the
// 1997 plan, the portal from photographs. Casa das Pomas, Rúa Nova: the strings of carved fruit on its corners, from photographs.
// Casa da Balconada, Rúa Nova 6: giant corner pilasters, three tall doors and windows and one balcony, from the elevation and photographs.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { door, railing, random, sash, sides, surround, wall } from './houses.js';
import { stretch } from './chapels.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#d9dbd6'), GREEN = lin('#1f3a34'), IRON = lin('#201f1e');
const DEAN = 193334508, POMAS = 193334566, BALCONADA = 193334551, B0 = [178.02, 127.04], B1 = [180.54, 115.38], A = [118.87, 87], Z = [113.22, 117.28], TOP = 15.1, EAVES = 10.6, SLIM = .78,  both = [-1, 1], near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .1;
const level = W => Math.max(W.ground(...A), W.ground(...Z));
const high = W => Math.max(W.ground(...B0), W.ground(...B1));
export function planManors(W) { for (const b of W.buildings) { if (b.id === DEAN) { b.h = level(W) + EAVES - b.y; b.look = { m: 's', up: 'www', f: 'w' }; b.fit = 1; b.done = 1; b.skip = s => near(s.ax, s.az, A) && near(s.bx, s.bz, Z) || near(s.bx, s.bz, A) && near(s.ax, s.az, Z); } if (b.id === BALCONADA) { b.h = high(W) + 8.5 - b.y; b.look = { m: 's', up: 'ww', f: 'w', plain: 1 }; b.fit = b.done = 1; b.skip = s => near(s.ax, s.az, B0) && near(s.bx, s.bz, B1) || near(s.bx, s.bz, B0) && near(s.ax, s.az, B1); } } }
export function dean(B, K, W, c) {
  const f = stretch(Frame.wall(B, ...A, ...Z, level(W)), [[0, 0], [TOP, EAVES]]), L = f.length, R = random(DEAN), M = 12.6, H = (u, v0, v1, w) => ({ u: u - w / 2, v: v0, w, h: v1 - v0 });
  const low = [H(3.2, 1.7, 4.4, 1.3), H(8.4, 2, 4.3, 1.25), H(16.8, 2, 4.3, 1.25)], doors = [H(22, 0, 3.6, 1.7), H(26.3, 0, 3.6, 1.6)], gate = H(M, 0, 5, 2.3 * SLIM), mid = [H(3.2, 5.8, 8.6, 1.25), H(8.4, 7.2, 8.7, 1.25), H(16.8, 7.2, 8.7, 1.25), H(26.3, 6.4, 8.7, 1.25)], tall = H(22, 5.6, 8.8, 1.3), high = [3.2, 8.4, 12.6, 16.8, 22].map(u => H(u, 9.85, 13.6, 1.35)), last = H(26.3, 10.6, 13.4, 1.3);
  wall(f, 'ashlar', 0, L, -2, 5.3, [...low, gate, ...doors], c, { depth: .4 }); wall(f, 'ashlar', 0, L, 5.3, 9.4, [...mid, tall], c, { depth: .35 }); wall(f, 'ashlar', 0, L, 9.4, TOP, [...high, last], c, { depth: .35 });
  for (const h of low) { sash(f, h, GREEN, R, { rows: 3 }); surround(f, h, c, .24, .07); for (let i = 1; i < 8; i++) K.rod(f, [h.u + h.w * i / 8, h.v, -.06], [h.u + h.w * i / 8, h.v + h.h, -.06], .014, 'iron', 4); for (let v = h.v + .3; v < h.v + h.h; v += .42) f.box('iron', h.u, v, -.08, h.u + h.w, v + .025, -.04, IRON); }
  for (const h of doors) { door(f, h, GREEN, R); surround(f, h, c, .24, .07, false); } for (const h of mid) { sash(f, h, GREEN, R, { rows: 2 }); surround(f, h, c, .2, .06); } for (const h of [...high, last, tall]) { sash(f, h, WHITE, R, { rows: 5, solid: h === last ? 0 : .6 }); surround(f, h, c, .2, .06, h === last); }
  // Plinth, string course, eaves on scrolled brackets
  for (const [a, b] of [[0, M - 1.95 * SLIM], [M + 1.95 * SLIM, L]]) { f.box('trim', a, 5.1, 0, b, 5.35, .16, c); } for (const [a, b] of [[0, M - 1.95 * SLIM], [M + 1.95 * SLIM, 21.1], [22.9, 25.4], [27.2, L]]) f.box('ashlar', a, -2, 0, b, .75, .12, c); f.mould('trim', CORNICE, -.1, L, TOP - .8, c, true); for (let u = .8; u < L; u += 2) { f.box('trim', u - .16, TOP - 1.15, 0, u + .16, TOP - .8, .42, c, ''); f.box('trim', u - .12, TOP - 1.4, 0, u + .12, TOP - 1.15, .2, c, ''); }
  // One long balcony over the portal, single ones to the sides, all on stepped stone brackets
  for (const [a, b, v, n] of [[6.9, 18.3, 9.8, 9], [2.1, 4.3, 9.8, 2], [20.9, 23.1, 9.8, 2], [20.9, 23.1, 5.55, 2]]) { f.box('trim', a, v - .22, 0, b, v, 1.02, c, ''); f.mould('trim', scale(CORNICE, .35), a, b, v - .5, c, true, .6); railing(f, a + .04, b - .04, v, 0, .96, 1.05, IRON, .13); for (let i = 0; i < n; i++) { const u = a + .3 + (b - a - .6) * i / (n - 1); if (v > 9 && n > 2 && Math.abs(u - M) < .6) continue; for (const [v0, v1, w] of [[-.5, -.22, .85], [-.8, -.5, .6], [-1.05, -.8, .35]]) f.box('trim', u - .2 - w * .06, v + v0, 0, u + .2 + w * .06, v + v1, w, c, ''); } }
  const g = stretch(Frame.wall(B, ...A, ...Z, level(W)).shift(M, 0, 0), [[0, 0], [TOP, EAVES]]), at = g.p; g.p = (u, v, w = 0) => at(u * SLIM, v, w * .85); portal(g, K, c); door(f, gate, GREEN, R);
}
function portal(f, K, c) {
  const box = (u0, v0, u1, v1, w, m = 'trim') => f.box(m, Math.min(u0, u1), v0, 0, Math.max(u0, u1), v1, w, c, '');
  // Broad concave frame of the door, whose lintel breaks upwards around the shell
  for (const s of both) {
    box(s * 1.15, 0, s * 1.32, 5.1, .3); box(s * 1.32, 0, s * 1.55, 5.3, .2); box(s * 1.55, 0, s * 1.95, 5.6, .36); box(s * 1.5, -2, s * 2.05, .6, .46); K.volute(f, s * 2.2, 5, .02, .3, s, .24); K.volute(f, s * 2.1, 1, .02, .24, -s, .2);
    box(s * .5, 5.1, s * 1.6, 5.32, .34); box(s * .5, 5.32, s * 1.6, 5.5, .44); box(s * .46, 5.32, s * .66, 6.35, .44); box(s * .3, 6.3, s * .9, 6.5, .52); box(s * .95, 5.5, s * 1.25, 5.62, .2); K.ball(f, s * 1.1, 5.76, .16, .15, 8); K.volute(f, s * 1.08, 6.3, .06, .4, s, .34);
    // Side piers with a block, two volutes, a shell-shaped basin and a ball on a stem
    box(s * 1.5, 5.6, s * 2, 6, .4); box(s * 1.4, 6, s * 2.12, 6.2, .54); box(s * 1.55, 6.2, s * 1.98, 6.55, .36); for (const e of both) K.volute(f, s * 1.76 + e * .3, 6.36, .04, .17, e, .28); box(s * 1.48, 6.55, s * 2.04, 6.7, .46);
    const g = f.shift(s * 1.76, 6.7, .24), q = g.p.bind(g); g.p = (u, v, w = 0) => q(u * SLIM, v * EAVES / TOP, w * SLIM); g.lathe('carved', [[.2, 0], [.26, .12], [.46, .4], [.44, .47], [.2, .5]], 0, 0, 0, 14, c); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; K.rod(g, [Math.cos(a) * .24, .1, Math.sin(a) * .24], [Math.cos(a) * .47, .45, Math.sin(a) * .47], .045, 'carved', 5); } g.lathe('trim', [[.22, .5], [.12, .62], [.09, 1], [.16, 1.05]], 0, 0, 0, 10, c); K.ball(g, 0, 1.27, 0, .23, 10);
  }
  // Pilgrim's shell, the pier above it, and the leafy capital that carries the balcony
  box(-.34, 5.55, .34, 6.35, .56); for (let i = 0; i < 9; i++) { const a = Math.PI * (.12 + .76 * i / 8); K.rod(f, [0, 5.62, .58], [Math.cos(a) * .3, 5.72 + Math.sin(a) * .48, .62], .045, 'carved', 6); } K.ball(f, 0, 5.6, .55, .11, 7); box(-.22, 5.22, .22, 5.55, .5); K.ball(f, 0, 5.1, .4, .14, 8); box(-.62, 6.5, .62, 6.66, .56);
  box(-.3, 6.66, .3, 8, .42); K.rod(f, [0, 7.3, .4], [0, 7.3, .52], .2, 'trim', 14); for (const s of both) { K.volute(f, s * .5, 6.95, .06, .24, s, .24); K.volute(f, s * .5, 8.05, .06, .26, -s, .28); } f.lathe('carved', [[.28, 0], [.34, .1], [.42, .5], [.5, .62], [.52, .7]], 0, 7.9, .3, 12, c); for (const s of both) K.ball(f, s * .3, 8.35, .62, .13, 7); box(-.62, 8.6, .62, 8.85, .8); box(-.75, 8.85, .75, 9.58, .92);
}
// Fruit and leaves hanging in two strips from eaves to pavement, masks on the arches, shells between the top windows.
export function pomas(B, K, W, c) {
  const b = W.buildings.find(b => b.id === POMAS), s = sides(b, W).find(s => near(s.ax, s.az, [176.53, 144.92]) && near(s.bx, s.bz, [178.57, 133.91]) || near(s.bx, s.bz, [176.53, 144.92]) && near(s.ax, s.az, [178.57, 133.91])); if (!s) return; const y = Math.max(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)), f = Frame.wall(B, s.ax, s.az, s.bx, s.bz, y), L = f.length, T = b.y + b.h - y, R = random(POMAS);
  for (const u of [.38, L - .38]) { f.box('trim', u - .38, 0, 0, u + .38, T - .3, .09, c); f.box('trim', u - .46, T - .75, 0, u + .46, T - .3, .4, c, ''); for (let v = 1.7; v < T - 1; v += .19) { const k = (v * 1.1) % 1.7 < .18; if (k) { f.box('carved', u - .24, v, .08, u + .24, v + .1, .2, c); continue; } for (let i = 0; i < 3; i++) K.ball(f, u + (R() - .5) * .44, v + R() * .14, .11 + R() * .05, .075 + R() * .06, 6, .9); } K.ball(f, u, T + .12, .5, .2, 7); K.rod(f, [u, T + .02, .1], [u, T + .1, .75], .14, 'carved', 7); }
  for (let i = 0; i < 3; i++) { const u = L * (i + .5) / 3; K.ball(f, u, 3.72, .08, .2, 8, .9); for (const e of both) K.volute(f, u + e * .16, 3.86, .04, .13, e, .2); } for (const u of [L / 3, L * 2 / 3]) { const v = T - 1.55; K.ball(f, u, v, .02, .34, 10, .9); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; K.ball(f, u + Math.cos(a) * .32, v + Math.sin(a) * .32, .06, .11, 6); } for (let i = 0; i < 5; i++) { const a = Math.PI * (.2 + .15 * i); K.rod(f, [u, v - .2, .2], [u + Math.cos(a) * .2, v + Math.sin(a) * .22, .32], .03, 'carved', 5); } }
}
export function balconada(B, K, W, c) {
  const f = Frame.wall(B, ...B0, ...B1, high(W)), L = f.length, R = random(BALCONADA), at = [2.7, L / 2, L - 2.75], doors = at.map(u => ({ u: u - 1.02, v: 0, w: 2.04, h: 3 })), tall = at.map(u => ({ u: u - .62, v: 3.95, w: 1.24, h: 3.35 })), T = 8.5;
  wall(f, 'ashlar', 0, L, -1.5, 3.6, doors, c, { depth: .5 }); wall(f, 'ashlar', 0, L, 3.6, T, tall, c, { depth: .3 }); for (const h of doors) { door(f, h, lin('#2a211c'), R); surround(f, h, c, .3, .1, false); } for (const h of tall) { sash(f, h, WHITE, R, { rows: 5, solid: .7, back: .16 }); surround(f, h, c, .2, .05, false); f.box('trim', h.u - .22, h.v + h.h + .2, 0, h.u + h.w + .22, h.v + h.h + .3, .1, c); }
  for (const u of [.42, L - .42]) { f.box('trim', u - .42, -1, 0, u + .42, .5, .22, c); f.box('trim', u - .3, .5, 0, u + .3, 7.5, .15, c, 'btd'); f.box('trim', u - .38, 7.42, 0, u + .38, 7.62, .24, c, ''); } f.box('trim', 0, 3.62, 0, L, 3.8, .1, c); f.box('trim', 0, 7.62, 0, L, 7.85, .16, c); f.mould('trim', CORNICE, 0, L, T - .62, c, true);
  const m = L / 2; f.box('trim', m - 1.45, 3.78, 0, m + 1.45, 3.95, 1, c, ''); railing(f, m - 1.4, m + 1.4, 3.95, 0, .93, 1.02, IRON, .1); for (const e of both) for (const [a, b, w] of [[-.3, 0, .85], [-.58, -.3, .5]]) f.box('trim', m + e * 1.05 - .16, 3.78 + a, 0, m + e * 1.05 + .16, 3.78 + b, w, c, '');
}
