// South end of Rúa do Vilar, from photographs on Wikimedia Commons: the Pazo de Vaamonde with one wide arch, the two low white houses with their upper
// floor on timber beams, and the corner house on the west side whose arcade ends in an arch towards the Toural.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, arc, flatter, level, on } from './chapels.js';
import { railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e6e4de'), PLASTER = lin('#e0deda'), GREEN = lin('#26352f'), both = [-1, 1];
const PALACE = 193334536, OFFICE = 1254383408, LOW = 193322138, CORNER = 1254370115, SUSO = 193322139, BENDANA = 1234150315, FRONT = [[58.3, 277.1], [55.7, 284.4]], SIDE = [[61.4, 278.1], [58.3, 277.1]], END = [[26.2, 292.1], [44.2, 299.6]], RISE = 4.1, EAVE = 11.1;
export function planVilar(W) {
  for (const b of W.buildings) {
    if (b.id === PALACE) { b.h = level(W, FRONT) + EAVE - b.y; b.fit = b.done = 1; b.look = { m: 's', up: 'rB', side: 'ww', f: 'k', arcade: true, bays: 2, arches: 1, pier: 2.05, trim: .01 }; flatter(b, 2.4); b.skip = on(SIDE); b.through = 0; b.pass = 1; }
    if (b.id === OFFICE) { b.fit = b.done = 1; b.look = { m: 'p#e4e2dc', up: 'w', f: 'r', arcade: true, bays: 3, arches: 2, beam: 1, home: 1, trim: .01 }; }
    if (b.id === LOW) { b.fit = b.done = 1; b.look = { m: 'p#dcd9d0', up: 'w', f: 'w', arcade: true, bays: 4, arches: 3, beam: 2, home: 1, trim: .01 }; b.pass = 0; }
    if (b.id === SUSO) b.pass = 1; if (b.id === BENDANA) b.pass = 0;
    if (b.id === CORNER) { b.done = 1; b.skip = on(END); b.through = 0; }
  }
}
// A side wall with the arch where the arcade comes out; the passage lies between u0 and u1
function end(K, f, L, m, w, top, c, back) {
  const h = H(m, 0, w, 2.1 + w / 2, w / 2); wall(f, 'ashlar', 0, L, -1.5, RISE, [h], c, { depth: .5 }); arc(K, f, m, 2.1, w / 2 + .12, .02, .07, 16); for (const s of both) f.box('trim', m + s * (w / 2 + .16) - .2, 1.94, 0, m + s * (w / 2 + .16) + .2, 2.12, .08, c); f.box('trim', 0, RISE - .08, 0, L, RISE + .06, .08, c); if (back) back(top);
}
export function vilar(B, K, W, c) {
  const R = random(PALACE); K.c = c;
  { const y = Math.max(W.ground(...FRONT[0]), W.ground(...FRONT[1])), f = Frame.wall(B, ...SIDE[0], ...SIDE[1], y).shift(0, 0, .02), L = Math.hypot(SIDE[1][0] - SIDE[0][0], SIDE[1][1] - SIDE[0][1]), t = (EAVE - RISE) / 2;
    end(K, f, L, L - 1.6, 1.9, EAVE, c); const one = H(L / 2 - .1, RISE + .45, 1, 2.2), two = H(L / 2 - .1, RISE + t + .75, 1, 1.75); wall(f, 'plaster', 0, L, RISE, EAVE, [one, two], PLASTER, { depth: .28 }); f.box('trim', L - .5, RISE, 0, L, EAVE - .2, .04, c, 'btd'); f.box('trim', 0, RISE + t - .06, 0, L, RISE + t + .08, .08, c);
    for (const h of [one, two]) { sash(f, h, GREEN, R, { rows: 5 }); surround(f, h, c, .24, .05, true); f.box('trim', h.u - .42, h.v + h.h - .1, 0, h.u + h.w + .42, h.v + h.h + .26, .05, c); railing(f, h.u - .05, h.u + h.w + .05, h.v, .03, .14, .85, lin('#dcdcd6')); }
    f.box('paint', L - 1.15, 3.45, 0, L - .55, 3.8, .03, WHITE, '');
    // Arms between the two doors of the first floor
    const g = Frame.wall(B, ...FRONT[0], ...FRONT[1], y), m = Math.hypot(FRONT[1][0] - FRONT[0][0], FRONT[1][1] - FRONT[0][1]) / 2, v = RISE + 1.75, E = Array.from({ length: 20 }, (_, i) => [m + Math.cos(Math.PI * i / 10) * .44, v + Math.sin(Math.PI * i / 10) * .7]); B.poly('carved', E.map(p => g.p(...p, .1)), E, c, g.n); E.forEach((p, i) => K.rod(g, [...p, .08], [...E[(i + 1) % 20], .08], .06, 'carved', 6)); const q = [[-.27, .34], [-.27, -.2], [0, -.46], [.27, -.2], [.27, .34]].map(([a, b]) => [m + a, v + b]); B.poly('carved', q.map(p => g.p(...p, .19)), q, c, g.n); q.forEach((p, i) => K.rod(g, [...p, .15], [...q[(i + 1) % 5], .15], .04, 'carved', 5)); g.box('carved', m - .015, v - .36, .19, m + .015, v + .32, .22, c); g.box('carved', m - .25, v - .01, .19, m + .25, v + .02, .22, c); for (let i = -1; i < 2; i++) K.ball(g, m + i * .16, v + .62, .15, .08, 7); if (K.fine) for (let i = 0; i < 14; i++) K.ball(g, m + Math.cos(i * Math.PI / 7) * .37, v + Math.sin(i * Math.PI / 7) * .58, .12, .07, 6); }
  { const y = Math.max(W.ground(46.8, 293.5), W.ground(...END[1])), b = W.buildings.find(b => b.id === CORNER), f = Frame.wall(B, ...END[0], ...END[1], y).shift(0, 0, .02), L = Math.hypot(END[1][0] - END[0][0], END[1][1] - END[0][1]), top = b.y + b.h - y, n = b.look.up.length, t = (top - RISE) / n, m = L - 1.6, O = Array.from({ length: n }, (_, i) => H(m - .25, RISE + t * i + .7, .95, Math.min(1.6, t - 1.1)));
    end(K, f, L, m, 1.95, top, c); wall(f, 'plaster', 0, L, RISE, top, O, PLASTER, { depth: .26 }); for (const h of O) { sash(f, h, WHITE, R, { rows: 4 }); surround(f, h, c, .2, .045); } f.box('trim', L - .45, RISE, 0, L, top, .04, c, 'btd'); }
}
