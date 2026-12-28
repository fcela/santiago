// Campanario de San Xoán, Rúa das Campás de San Xoán: a bell gable 2.9 m wide between two houses, with two arches under a small pitched top.
// Positions and heights from the 1997 street elevation (sheet 8.66, unit 2111-18).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { random, sash, surround, wall, door } from './houses.js';
import { bell } from './parishes.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WOOD = lin('#3d2f25'), FRAME = lin('#d6d3c8'), DARK = [.03, .035, .04, .9];
const ID = 193126876, A = [167.03, -115], Z = [165.08, -114.04], WIDE = 2.9, SILL = 8.2, SPRING = 10.2, EAVE = 10.85, PEAK = 11.75, DEEP = .85;
const H = (u, v0, v1, w, arch) => ({ u: u - w / 2, v: v0, w, h: v1 - v0, arch }), level = W => Math.min(W.ground(166.8, -115.4), W.ground(165, -114.5));
export function planCampanario(W) { for (const b of W.buildings) if (b.id === ID) { b.h = level(W) + SILL - .5 - b.y; b.look = { m: 's#8d8574', up: 'ww', f: 'w', plain: 1 }; b.fit = b.done = 1; b.skip = s => s.az < -113.9 && s.bz < -113.9; } }
export function campanario(B, K, W, c) {
  const y = level(W), g = Frame.wall(B, ...A, ...Z, y), f = g.shift((g.length - WIDE) / 2, 0, .12), R = random(ID), L = WIDE;
  const entry = H(.68, .1, 2, .72), w1 = H(2.2, 1, 1.9, .55), w2 = H(2.05, 2.75, 4.5, 1.05), slits = [H(.65, 4.55, 5.1, .4), H(2.05, 5.45, 6.3, .55), H(.7, 6.65, 7.35, .4)], bells = [H(.86, SILL, SPRING + .5, 1, .5), H(2.04, SILL, SPRING + .5, 1, .5)];
  wall(f, 'ashlar', 0, L, -1, SILL - .3, [entry, w1, w2, ...slits], c, { depth: .35 }); wall(f, 'ashlar', 0, L, SILL - .3, EAVE, bells, c, { depth: DEEP }); const back = f.shift(L, 0, -DEEP).turn(Math.PI); wall(back, 'ashlar', 0, L, SILL - 2, EAVE, bells.map(h => ({ ...h, u: L - h.u - h.w })), c, { depth: .01 });
  const T = [[0, EAVE], [L, EAVE], [L / 2, PEAK]]; f.B.poly('ashlar', T.map(p => f.p(...p, 0)), T, c, f.n); back.B.poly('ashlar', T.map(p => back.p(...p, 0)), T, c, back.n);
  for (const u of [0, L]) f.box('ashlar', Math.min(u, u ? L - .01 : 0), SILL - 2, -DEEP, Math.max(u, .01), EAVE, 0, c, 'fbtd');
  // Sloping stone coping with a ball at the peak, impost band, sill
  for (const s of [0, 1]) { const a = s ? [L + .18, EAVE - .1] : [-.18, EAVE - .1], p = [L / 2, PEAK], q = s ? [p, a] : [a, p], up = ([x, v], d) => [x, v + d]; for (const [e, w0, w1, h] of [[0, -DEEP - .12, .12, .16]]) { const P = [up(q[0], e), up(q[1], e), up(q[1], e + h), up(q[0], e + h)]; f.B.poly('trim', P.map(p => f.p(...p, w1)), P, c, f.n); f.B.poly('trim', P.slice().reverse().map(p => f.p(...p, w0)), P.slice().reverse(), c, f.n.map(x => -x)); for (const [i, j] of [[3, 2], [1, 0]]) f.B.poly('trim', [f.p(...P[i], w1), f.p(...P[j], w1), f.p(...P[j], w0), f.p(...P[i], w0)], [[0, 0], [1.8, 0], [1.8, 1], [0, 1]], c); } }
  f.box('trim', L / 2 - .16, PEAK + .05, -DEEP / 2 - .16, L / 2 + .16, PEAK + .3, -DEEP / 2 + .16, c, ''); K.ball(f, L / 2, PEAK + .46, -DEEP / 2, .18, 12); for (const [a, b] of [[-.06, .36], [1.36, 1.54], [2.54, L + .06]]) { f.box('trim', a, SPRING - .16, -DEEP - .06, b, SPRING, .08, c, ''); } f.box('trim', -.08, SILL - .14, -DEEP - .06, L + .08, SILL, .1, c, '');
  for (const h of bells) bell(K, f, h.u + .5, SILL + .75, -DEEP / 2, .33);
  door(f, entry, WOOD, R); surround(f, entry, c, .14, .03, false); for (const h of [w1, w2]) { sash(f, h, FRAME, R, { rows: h.h > 1 ? 3 : 2 }); surround(f, h, c, .16, .04); } for (const h of slits) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.3, DARK); surround(f, h, c, .1, .02); }
}
