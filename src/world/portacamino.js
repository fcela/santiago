// Porta do Camiño, from a photograph on Wikimedia Commons taken from the Costa de San Domingos: the white corner building with a bank on the ground floor,
// and the two granite houses on the north side of the slope, the lower one with a coat of arms and the taller one with single balconies.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, on } from './chapels.js';
import { door, railing, random, sash, surround, wall } from './houses.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; }, WHITE = lin('#e8e6df'), FRAME = lin('#efede7'), BLACK = lin('#1b1c1d'), ORANGE = lin('#d0622a'), SKY = lin('#3f7fb5'), GREENS = ['#4f6b34', '#5f7a3c', '#6d7f3a'].map(lin);
const CORNER = 539822344, ARMS = 192511335, TALL = 1273167344;
// Fronts from left to right as seen from the street
const EAST = [[431, -126], [430.4, -136.8]], NORTH = [[430.4, -136.8], [423.5, -136.6]], LOW = [[455.1, -166.3], [475.1, -188.2]], HIGH = [[478.3, -190.6], [495.5, -204.2]];
const both = e => { const s = e.map(p => on(p)); return (...a) => s.some(f => f(...a)); };
export function planPortaCamino(W) {
  for (const b of W.buildings) { const e = { [CORNER]: [EAST, NORTH], [ARMS]: [LOW], [TALL]: [HIGH] }[b.id]; if (!e) continue; b.skip = both(e); b.fit = b.done = 1; if (b.id === ARMS) b.h = Math.min(...LOW.map(p => W.ground(...p))) + 8.3 - b.y; if (b.id !== CORNER) b.look = { m: 's', up: b.id === ARMS ? 'w' : 'ww', f: 'w', home: true, bays: 0 }; }
}
export function portacamino(B, K, W, c) {
  K.c = c; const of = id => W.buildings.find(b => b.id === id), make = (id, e, y) => { const b = of(id), f = Frame.wall(B, ...e[0], ...e[1], y); return [f, f.length, b.y + b.h - y, random(id + e[0][0] * 10 | 0)]; };
  const slab = (f, a, z, v, d) => { f.box('trim', a, v - .2, 0, z, v, d, c, ''); f.box('trim', a + .1, v - .32, 0, z - .1, v - .2, d * .7, c, ''); railing(f, a + .04, z - .04, v, 0, d - .05, 1, BLACK); };
  const plants = (f, a, z, v, w, n, R) => { if (K.fine) for (let i = 0; i < n; i++) K.ball(f, a + R() * (z - a), v + R() * .16, w + R() * .2, .06 + R() * .07, 5, 1, GREENS[R() * 3 | 0]); };
  { // Bank corner: white plaster to the ground between granite strips; the east side has a middle column of balconies, the north side a long balcony on each floor
    const y = of(CORNER).y; for (const [e, s] of [[EAST, 0], [NORTH, 1]]) { const [f, L, T, R] = make(CORNER, e, y), k = (T - 3.7) / 3, us = s ? [L * .3, L * .7] : [L * .19, L * .5, L * .81], low = s ? [H(1.1, .85, 1.7, 2), H(L - 2.9, .1, 1.5, 2.8)] : [H(1.1, .85, 1.7, 2), H(L / 2 - .8, .1, 1.6, 2.8), H(L - 3, .85, 1.8, 2)];
      wall(f, s ? 'ashlar' : 'plaster', 0, L, -1.5, 3.7, low, s ? c : WHITE, { depth: .3 }); low.forEach((h, i) => { surround(f, h, c, .18, .05, h.v > .5); if (h.v < .5) { sash(f, h, BLACK, R, { rows: 2, solid: 0 }); } else { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.25, [.1, .12, .14, R()]); f.box('paint', h.u + .3, h.v + .35, -.22, h.u + h.w - .3, h.v + 1.55, -.2, ORANGE, ''); } f.box('paint', h.u, 3.05, 0, h.u + h.w, 3.4, .1, SKY, ''); }); f.box('trim', 0, -1.5, 0, L, .45, .09, c, '');
      for (let i = 0; i < 3; i++) { const v = 3.7 + k * i, row = us.map((u, j) => s || j === 1 ? H(u - .5, v + .22, 1, Math.min(2.35, k - .6)) : H(u - .5, v + 1, 1, 1.35)); wall(f, 'plaster', 0, L, v, v + k, row, WHITE, { depth: .28 }); for (const h of row) { surround(f, h, c, .19, .045, h.h < 2); sash(f, h, FRAME, R, { rows: 3, solid: h.h > 2 ? .4 : 0 }); } if (s) slab(f, .55, L - .55, v + .22, .7); else { slab(f, us[1] - .85, us[1] + .85, v + .22, .6); plants(f, us[1] - .7, us[1] + .7, v + .3, .3, 14, R); } }
      for (const u of s ? [0, L - .5] : [L - .55, 0]) f.box('ashlar', u, 3.7, 0, u + .5, T, .06, c, ''); f.mould('trim', scale(CORNICE, .5), 0, L, T - .3, c, true); } }
  { // Long house: small barred windows below, tall windows above, three of them with balconies, and a coat of arms
    const y = Math.min(...LOW.map(p => W.ground(...p))), [f, L, T, R] = make(ARMS, LOW, y), n = 7, s = L / n, rise = u => (W.ground(...[0, 2].map(i => f.p(u, 0, .4)[i])) - y), us = Array.from({ length: n }, (_, i) => s * (i + .5)), F = 4.6, low = us.map((u, i) => i === 1 ? H(u - .8, rise(u) + .08, 1.6, F - rise(u) - .75) : H(u - .45, Math.min(F - 1.75, rise(u) + 1), .9, 1.15)), up = us.map(u => H(u - .55, F + .2, 1.1, Math.min(2.6, T - F - 1)));
    wall(f, 'ashlar', 0, L, -1.5, F, low, c, { depth: .4 }); wall(f, 'ashlar', 0, L, F, T, up, c, { depth: .35 }); low.forEach((h, i) => { surround(f, h, c, .17, .05, i !== 1); if (i === 1) { door(f, h, lin('#3a2c20'), R); return; } f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.3, [.05, .06, .07, .9]); for (let u = h.u + .13; u < h.u + h.w; u += .15) f.box('iron', u - .01, h.v, -.1, u + .01, h.v + h.h, -.08, BLACK, ''); });
    up.forEach((h, i) => { surround(f, h, c, .2, .06, false); sash(f, h, FRAME, R, { rows: 4, solid: .3 }); if (i > 2 && i < 6) { slab(f, h.u - .45, h.u + h.w + .45, h.v, .75); plants(f, h.u - .4, h.u + h.w + .4, h.v + .85, .55, 20, R); } else f.box('trim', h.u - .25, h.v - .16, 0, h.u + h.w + .25, h.v, .12, c, ''); });
    { const u = (us[3] + us[4]) / 2, v = F + 1.25; f.box('carved', u - .42, v, 0, u + .42, v + 1.25, .14, c, ''); K.relief(f, u - .38, v + .1, u + .38, v + 1.15, .14, 9); for (const q of [-1, 1]) for (const a of [.2, 1]) K.volute(f, u + q * .54, v + a, .04, .18, q, .14, 1.3); f.box('carved', u - .3, v + 1.25, 0, u + .3, v + 1.55, .22, c, ''); }
    for (const u of [0, L - .7]) f.box('ashlar', u, -1.5, 0, u + .7, T, .08, c, ''); f.box('trim', 0, F - .12, 0, L, F + .04, .09, c, ''); f.mould('trim', scale(CORNICE, .6), 0, L, T - .4, c, true); plants(f, 0, L, T, .3, 40, R); }
  { // Taller house: two floors of tall windows, every other one with its own balcony; plants grow along the eave
    const y = Math.min(...HIGH.map(p => W.ground(...p))), [f, L, T, R] = make(TALL, HIGH, y), n = 6, s = L / n, us = Array.from({ length: n }, (_, i) => s * (i + .5)), F = Math.max(3.4, T * .33), k = (T - F) / 2, low = us.map((u, i) => i === 2 ? H(u - .7, .5, 1.4, F - 1.05) : H(u - .45, F - 1.85, .9, 1.2));
    wall(f, 'ashlar', 0, L, -1.5, F, low, c, { depth: .4 }); low.forEach((h, i) => { surround(f, h, c, .16, .05, i !== 2); if (i === 2) door(f, h, lin('#2e3b34'), R); else sash(f, h, FRAME, R, { rows: 2, solid: 0 }); });
    for (let i = 0; i < 2; i++) { const v = F + k * i, row = us.map(u => H(u - .55, v + .2, 1.1, Math.min(2.6, k - .75))); wall(f, 'ashlar', 0, L, v, v + k, row, c, { depth: .35 }); row.forEach((h, j) => { surround(f, h, c, .2, .06, false); sash(f, h, FRAME, R, { rows: 5, solid: .2 }); if (j % 2 === 0) { slab(f, h.u - .5, h.u + h.w + .5, h.v, .8); plants(f, h.u - .4, h.u + h.w + .4, h.v - .1, .7, 18, R); } else f.box('trim', h.u - .25, h.v - .16, 0, h.u + h.w + .25, h.v, .12, c, ''); }); }
    for (const u of [0, L - .7]) f.box('ashlar', u, -1.5, 0, u + .7, T, .08, c, ''); f.mould('trim', scale(CORNICE, .7), 0, L, T - .45, c, true); plants(f, 0, L, T + .02, .35, 70, R); }
}
