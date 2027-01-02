// Fronts of the old town, from photographs of 2026 on Wikimedia Commons: the house with a stepped parapet and blue joinery on
// Travesa da Universidade, no. 7 of Rúa da Trindade, the Casa da Troia museum, the side of no. 3 on Rúa do Franco, Casa Camilo on Rúa da Raíña, the café front at the mouth of Rúa de Entremuros, and the doorway of the Mestre Mateo art school on Rúa da Virxe da Cerca.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, arc, coping, flatter, level, on, plane } from './chapels.js';
import { door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STUCCO = lin('#a5a29a', 1), BLUE = lin('#32496a'), WHITE = lin('#e4e2dc'), TRIM = lin('#8f919c'), DOOR = lin('#1f4a2a'), GREEN = lin('#4f6f66'), GLASS = [.12, .15, .17, .7], IRON = lin('#1a1b1d'), BASE = lin('#858a97'), both = [-1, 1];
const HOUSE = 193310678, SEVEN = 586412562, SCHOOL = 98005707, CAFE = 192521867, CAMILO = 193319743, ARCHES = 193319765, KIOSK = 1189743549, BAZAR = 1234175488, MUSEUM = 193126887, EAVE = 10.5;
const SOUTH = [[283.5, 162], [289.9, 161.3]], WEST = [[282.9, 156.3], [283.5, 162]], NARROW = [[-80.4, 109.2], [-80.5, 105.8]], TROIA = [[184.3, -96], [179.2, -103.9]], SQUARE = [[50.5, 185.1], [49.4, 191.4]], SHOPS = [[218.9, 237.2], [215.4, 243.9]], FRANCO = [[46.1, 155.3], [45.4, 162.6]], MOUTH = [[411.1, -154.1], [421.5, -155.3]], FRONT = [[422, -37.4], [437.8, -89.2]];
export function planTown(W) {
  // Nothing stands in front of the school's steps in the photograph
  const clear = p => Math.hypot(p[0] - 432.4, p[1] + 62.7) > 4.6; W.trees = W.trees.filter(clear); W.city.bench = W.city.bench.filter(clear);
  for (const b of W.buildings) {
    if (b.id === HOUSE) { b.h = EAVE + .5; b.fit = b.done = 1; flatter(b, 1.3); const e = [SOUTH, WEST].map(on); b.skip = s => e.some(q => q(s)); b.flush = i => i === 0 || i === 3; }
    if (b.id === SEVEN) { b.h = level(W, NARROW) + 5.3 - b.y; b.fit = 1; b.skip = on(NARROW); b.flush = i => i === 2; }
    if (b.id === SCHOOL) b.look = { m: 'x#c6c7c6', up: 'www', f: 'g', plain: 1 };
    if (b.id === MUSEUM) { b.h = level(W, TROIA) + 10.7 - b.y; b.fit = 1; b.skip = on(TROIA); }
    if (b.id === CAMILO) { b.h = level(W, SQUARE) + 8.7 - b.y; b.fit = 1; b.skip = on(SQUARE); }
    if (b.id === ARCHES) b.skip = on(FRANCO);
    if (b.id === BAZAR) { b.h = level(W, SHOPS) + 6.75 - b.y; b.fit = b.done = 1; flatter(b, 1.6); b.skip = on(SHOPS); b.flush = i => i === 2; }
    if (b.id === KIOSK) { b.done = b.fit = 1; b.h = .1; b.skip = () => true; b.roof = null; b.flush = () => true; }
    if (b.id === CAFE) b.skip = on(MOUTH);
  }
}
export function corner(B, K, W, c) {
  const y = level(W, SOUTH), R = random(HOUSE); {
    const f = Frame.wall(B, ...SOUTH[0], ...SOUTH[1], y).shift(0, 0, .05), L = f.length, X = [2.05, 4.55], low = X.map(u => H(u, .12, 1.55, 3.3)), mid = X.map(u => H(u, 4.25, 1.5, 2.1, .18)), top = [2.05, 3.3, 4.55].map(u => H(u, 8, .85, 1.45, .12));
    wall(f, 'ashlar', 0, L, -1.5, 3.95, low, c, { depth: .3 }); wall(f, 'plaster', 0, L, 3.95, EAVE, [...mid, ...top], STUCCO, { depth: .28 });
    for (const h of low) { door(f, { ...h, h: 2.7 }, BLUE, R); f.box('paint', h.u, 2.72, -.2, h.u + h.w, 2.82, -.05, BLUE); f.rect('glass', h.u, 2.82, h.u + h.w, 3.42, -.18, GLASS); for (let i = 1; i < 9; i++) K.rod(f, [h.u + h.w * i / 9, 2.82, -.1], [h.u + h.w * i / 9, 3.42, -.1], .012, 'iron', 4); for (const s of both) K.ball(f, h.u + h.w / 2 + s * (h.w / 2 + .02), 3.05, .02, .13, 8); f.box('trim', h.u - .15, 3.42, 0, h.u + h.w + .15, 3.6, .07, c); }
    for (const h of mid) { sash(f, h, BLUE, R, { rows: 2, leaves: 4 }); railing(f, h.u - .02, h.u + h.w + .02, h.v, .02, .14, .85); f.box('trim', h.u - .05, 3.72, 0, h.u + h.w + .05, 4.22, .12, c); if (K.fine) for (let i = 0; i < 5; i++) K.ball(f, h.u + .25 + i * .25, 3.95, .12, .07, 7); }
    for (const h of top) sash(f, h, BLUE, R, { rows: 3 }); for (let i = 0; i < 3; i++) arc(K, f, [2.05, 3.3, 4.55][i], 9.62, .6, .03, .05, 10);
    // Stone balcony on three brackets, with pierced panels between four posts
    f.box('trim', 1.05, 6.75, 0, 5.55, 6.98, .85, c, ''); f.box('trim', 1.2, 6.98, .6, 5.4, 7.12, .8, c, ''); f.box('trim', 1.2, 7.78, .56, 5.4, 7.95, .84, c, ''); for (const u of [1.32, 2.66, 3.94, 5.28]) f.box('trim', u - .17, 6.98, .54, u + .17, 8.02, .86, c, ''); for (const u of [2, 3.3, 4.6]) { f.box('trim', u - .19, 6.1, 0, u + .19, 6.45, .35, c); f.box('trim', u - .19, 6.45, 0, u + .19, 6.75, .62, c, ''); for (const [a, b] of [[0, .17], [0, -.17], [.17, 0], [-.17, 0]]) K.ball(f, u + a, 7.45 + b, .7, .11, 7); f.box('trim', u - .5, 7.12, .66, u - .36, 7.78, .76, c, ''); f.box('trim', u + .36, 7.12, .66, u + .5, 7.78, .76, c, ''); } for (const s of both) f.box('trim', s < 0 ? 1.15 : 5.3, 6.98, 0, s < 0 ? 1.3 : 5.45, 7.95, .7, c, '');
    f.mould('trim', scale(CORNICE, .95), -.1, L, EAVE - .35, c, true);
    for (const [u0, u1, v] of [[0, L, 11.15], [.45, L - .3, 11.75], [1.45, L - 1.2, 12.2], [2.55, L - 2.35, 12.7]]) { f.box('plaster', u0, EAVE, -.4, u1, v, .02, STUCCO, ''); f.box('trim', u0 - .06, v, -.45, u1 + .06, v + .1, .09, [.35, .36, .38, .3], ''); }
    f.box('trim', 1.7, 10.85, .02, 2.95, 11.2, .06, c); f.box('trim', 3.65, 10.85, .02, 4.9, 11.2, .06, c); f.rect('glass', 3.12, 10.7, 3.48, 11.7, .05, GLASS); for (let i = 0; i < 4; i++) K.ball(f, 3.3, 10.85 + i * .23, .07, .1, 8);
  }
  const f = Frame.wall(B, ...WEST[0], ...WEST[1], y).shift(0, 0, .05), L = f.length, h = H(2.3, 4.3, 1.4, 2.05, .18), u0 = .45, u1 = 4.15, D = .75; wall(f, 'ashlar', 0, L, -1.5, 3.95, [], c); wall(f, 'plaster', 0, L, 3.95, EAVE, [h], STUCCO, { depth: .28 }); sash(f, h, BLUE, R, { rows: 2, leaves: 4 }); f.box('trim', h.u - .1, 6.45, 0, h.u + h.w + .1, 6.7, .12, c);
  f.box('trim', u0 - .1, 7.05, 0, u1 + .1, 7.3, D + .08, c, ''); f.box('trim', 2, 6.75, 0, 2.6, 7.05, .4, c, ''); f.box('paint', u0, 7.3, 0, u1, 8, D, BLUE, ''); f.box('glass', u0 + .04, 8, 0, u1 - .04, 10, D - .06, GLASS, ''); f.box('paint', u0 - .08, 10, 0, u1 + .08, 10.25, D + .1, BLUE, ''); for (let i = 0; i <= 5; i++) { const u = u0 + (u1 - u0) * i / 5, k = i % 5 ? .045 : .08; f.box('paint', u - k, 7.3, D - .1, u + k, 10, D + .03, BLUE, ''); if (i < 5) { f.box('paint', u + .37 - .012, 8, D - .07, u + .37 + .012, 10, D, BLUE, ''); f.rect('pane', u + .1, 7.38, u + .64, 7.94, D + .006, GLASS); if (K.fine !== false) for (const [x, y] of [[0, .13], [0, -.13], [.13, 0], [-.13, 0]]) for (let k = 0; k < 8; k++) { const q = t => [u + .37 + x + Math.cos(t * .785) * .11, 7.66 + y + Math.sin(t * .785) * .11, D + .012]; K.rod(f, q(k), q(k + 1), .009, 'paint', 4, lin('#8b98a3')); } } } for (const v of [8.65, 9.3]) f.box('paint', u0, v, D - .08, u1, v + .05, D + .01, BLUE, '');
  f.mould('trim', scale(CORNICE, .95), 0, L + .1, EAVE - .35, c, true); f.box('plaster', 0, EAVE, -.4, L, 11.15, .02, STUCCO, ''); f.box('trim', 0, 11.15, -.45, L + .06, 11.25, .09, [.35, .36, .38, .3], ''); f.box('ashlar', 1.8, 11.2, -.7, 2.8, 12.9, 0, c, ''); f.rect('glass', 2.08, 11.3, 2.52, 12.3, .02, GLASS); K.ball(f, 2.3, 12.95, -.35, .45, 10);
}
// Casa da Troia museum: three windows to a floor joined to their sills by granite panels, a balcony in the middle, and a set-back attic
export function troia(B, K, W, c) {
  const f = Frame.wall(B, ...TROIA[0], ...TROIA[1], level(W, TROIA)).shift(0, 0, .05), L = f.length, R = random(MUSEUM), X = [2.3, 5.05, 7.85], C = lin('#223a2e'), gate = H(2.05, .1, 1.15, 2.65), shut = H(5.05, 1.35, 1.25, 1.6), vent = H(5.05, .2, 1.25, .75), way = H(8.05, .02, 1.75, 2.85), one = X.map(u => H(u, 4.25, 1.05, 1.5)), two = X.map((u, i) => i === 1 ? H(u, 7.1, 1, 2) : H(u, 7.75, .95, 1.35));
  wall(f, 'plaster', 0, L, -1.5, 10.5, [gate, H(5.05, .2, 1.25, 2.75), way, ...one, ...two], WHITE, { depth: .28 }); f.box('trim', 0, -1.5, 0, 1.4, .3, .05, c); f.box('trim', 2.7, -1.5, 0, 4.3, .3, .05, c);
  for (const h of [gate, H(5.05, .2, 1.25, 2.75), way]) surround(f, h, c, .2, .04, false); f.box('trim', 4.42, .95, -.25, 5.68, 1.35, .04, c); door(f, gate, C, R); f.box('paint', shut.u, shut.v, -.2, shut.u + shut.w, shut.v + shut.h, -.12, C); f.box('paint', shut.u + shut.w / 2 - .02, shut.v, -.12, shut.u + shut.w / 2 + .02, shut.v + shut.h, -.1, lin('#14241c')); f.rect('glass', vent.u, vent.v, vent.u + vent.w, vent.v + vent.h, -.2, GLASS); for (let i = 1; i < 10; i++) K.rod(f, [vent.u + vent.w * i / 10, vent.v, -.05], [vent.u + vent.w * i / 10, vent.v + vent.h, -.05], .011, 'iron', 4);
  f.box('plaster', way.u, way.v, -.3, way.u + way.w, way.v + way.h, -.27, lin('#6d6a62')); f.box('paint', way.u + way.w - .16, way.v, -.27, way.u + way.w - .04, way.v + way.h, 0, C);
  for (const [i, h] of [...one.entries(), ...two.entries()]) { sash(f, h, C, R, { rows: 4 }); surround(f, h, c, .2, .04, false); if (h.v < 5 || i !== 1) { f.box('trim', h.u - .2, h.v - .75, 0, h.u + h.w + .2, h.v, .04, c); f.box('trim', h.u - .32, h.v - .85, 0, h.u + h.w + .32, h.v - .72, .12, c); } }
  f.box('trim', 3.75, 6.88, 0, 6.35, 7.06, .8, c, ''); for (const u of [4.2, 5.9]) f.box('trim', u - .13, 6.55, 0, u + .13, 6.88, .5, c, ''); railing(f, 3.8, 6.3, 7.06, .02, .74, .95); f.mould('trim', scale(CORNICE, .5), 0, L, 10.25, c, true);
  // Bronze plaque beside the door and the hanging sign
  f.box('metal', .62, 3.75, 0, 1.12, 4.75, .07, [.035, .06, .05, .3]); K.relief(f, .68, 3.85, 1.06, 4.6, .08, 5); K.rod(f, [3.55, 5.5, 0], [3.55, 5.5, .9], .015, 'iron', 4); f.box('iron', 3.54, 4.7, .3, 3.56, 5.45, .85, IRON, '');
  const a = f.shift(0, 0, -1.6), w = H(5.05, 11.35, 1, 1); wall(a, 'ashlar', 3.2, 6.9, 10.3, 12.7, [w], c); sash(a, w, C, R, { rows: 2 }); for (const u of [3.2, 6.86]) a.box('ashlar', u, 10.3, -3, u + .04, 12.7, 0, c, ''); a.box('trim', 2.95, 12.7, -3.2, 7.15, 12.85, .35, c, ''); a.box('roof', 2.95, 12.85, -3.2, 7.15, 12.95, .35, lin('#b0674a'), ''); railing(a, 3.4, 6.7, 11.2, .1, .5, .7);
}
// Low granite shop front on Rúa da Caldeirería, at the end of Rúa de Tras Salomé: three shops between leafy pilasters, pairs of small arched windows under one wide arch, and a balustrade in front of the roof
export function bazar(B, K, W, c) {
  const y = level(W, SHOPS), f = Frame.wall(B, ...SHOPS[0], ...SHOPS[1], y).shift(0, 0, .05), L = f.length, n = 3, s = L / n, WOOD = lin('#5a321c'), LEAF = lin('#6b3d22'), SLATE = lin('#33383c'), X = Array.from({ length: n }, (_, i) => s * (i + .5)), mid = 3.35, foot = 3.7, spring = 4.62, r = .41;
  wall(f, 'ashlar', 0, L, -1.5, mid, X.map(u => H(u, .08, 1.84, 3.12)), c, { depth: .4 });
  wall(f, 'ashlar', 0, L, mid, 6.75, X.flatMap(u => [-.5, .5].map(d => H(u + d, foot, r * 2, spring + r - foot, r))), c, { depth: .3 });
  X.forEach((u, i) => {
    // Shop: dark frame, glass, a painted beam above
    f.rect('glass', u - .92, .08, u + .92, 3.2, -.32, GLASS); f.box('paint', u - .92, .08, -.34, u + .92, .45, -.24, SLATE, ''); for (const k of [-.92, i === 1 ? -.45 : .1, .84]) f.box('paint', u + k, .08, -.34, u + k + .08, 3.2, -.24, SLATE, ''); f.box('paint', u - 1, 3.2, -.1, u + 1, 3.58, .06, SLATE, ''); f.box('paint', u - .92, 3.27, .06, u + .92, 3.51, .075, lin('#41474c'), '');
    for (const d of [-.5, .5]) { const a = u + d; f.rect('wood', a - r, foot, a + r, spring + r, -.26, WOOD); for (const q of [-1, 1]) for (const v of [foot + .07, foot + .5, foot + .93]) f.box('wood', a + q * .2 - .15, v, -.26, a + q * .2 + .15, v + .36, -.235, LEAF); f.box('wood', a - .02, foot, -.26, a + .02, spring + r, -.22, WOOD); arc(K, f, a, spring, r + .06, .04, .055, 12); }
    // Small tapered pier between the two windows, imposts, the wide arch with its rosette
    f.box('trim', u - .07, foot, 0, u + .07, spring - .32, .07, c); f.box('trim', u - .1, spring - .32, 0, u + .1, spring - .12, .1, c); f.box('trim', u - .15, spring - .12, 0, u + .15, spring, .13, c); for (const q of both) f.box('trim', u + q * .98 - .1, spring - .12, 0, u + q * .98 + .1, spring, .13, c);
    arc(K, f, u, spring, 1.02, .05, .07, 20); arc(K, f, u, spring, .93, .03, .045, 20); f.lathe('carved', [[0, 0], [.19, 0], [.19, .07], [.15, .1], [0, .1]], u, spring + .68, 0, 4, c); K.c = c; for (let k = 0; k < 10; k++) { const a = Math.PI * k / 5; K.ball(f, u + Math.cos(a) * .15, spring + .69 + Math.sin(a) * .15, .05, .045, 6); } K.ball(f, u, spring + .69, .09, .07, 7);
  });
  for (let i = 0; i <= n; i++) {
    const u = Math.min(L - .2, Math.max(.2, s * i)), h = 5.62; f.box('trim', u - .24, -.4, 0, u + .24, .5, .13, c); f.box('trim', u - .19, .5, 0, u + .19, 5.02, .09, c); f.box('trim', u - .25, 3.2, 0, u + .25, 3.33, .13, c); f.box('trim', u - .23, 5.02, 0, u + .23, 5.08, .13, c); f.box('trim', u - .3, h - .09, 0, u + .3, h, .22, c);
    f.box('trim', u - .17, 5.08, 0, u + .17, h - .09, .12, c); if (K.fine) { K.c = c; for (const q of both) { K.volute(f, u + q * .2, 5.31, .02, .11, q, .17); for (const [a, v] of [[.06, 5.1], [.14, 5.1], [.1, 5.24]]) f.box('trim', u + q * a - .032, v, .1, u + q * a + .032, v + .17, .17, c); } K.ball(f, u, 5.47, .15, .075, 7); }
  }
  f.box('trim', 0, 5.62, 0, L, 5.72, .1, c); f.box('trim', 0, 5.8, 0, L, 5.87, .14, c); f.mould('trim', scale(CORNICE, .62, .6), 0, L, 6.25, c, true); for (let u = .12; u < L; u += .2) f.box('trim', u, 6.16, 0, u + .1, 6.26, .1, c);
  for (let i = 0; i < n; i++) K.balustrade(f, s * i + (i ? .2 : .36), s * (i + 1) - (i < n - 1 ? .2 : .36), 6.75, .1, .85); for (let i = 0; i <= n; i++) { const u = Math.min(L - .18, Math.max(.18, s * i)); f.box('trim', u - .18, 6.75, -.1, u + .18, 7.62, .3, c, ''); f.box('trim', u - .22, 7.62, -.13, u + .22, 7.7, .33, c, ''); }
}
// News kiosk on Praza do Toural: black panelled walls on stone feet, a flat canopy on brackets, and a name board between turned posts
export function kiosk(B, K, W, c) {
  const P = [[100.2, 331], [97.8, 329.6], [96.4, 331.8], [98.8, 333.3]], y = Math.min(...P.map(p => W.ground(...p))), BLACK = lin('#16191a'), PANEL = lin('#22282a'), paper = ['#c9b36a', '#a8443a', '#4f7fa6', '#d9d5c8', '#5d8a56', '#b06a94'].map(h => lin(h)), R = random(KIOSK);
  P.forEach((a, i) => {
    const f = Frame.wall(B, ...a, ...P[(i + 1) % 4], y), L = f.length, open = i === 3, n = 4, s = (L - .24) / n; f.box('ashlar', .1, -.5, -.4, .5, .16, .08, c); f.box('ashlar', L - .5, -.5, -.4, L - .1, .16, .08, c); f.box('paint', 0, .14, -.1, L, .34, .06, BLACK, ''); f.box('paint', 0, .34, -.1, L, open ? 1.05 : 2.55, 0, PANEL, ''); f.box('paint', 0, 2.45, -.1, L, 2.7, .05, BLACK, ''); for (const u of [0, L - .12]) f.box('paint', u, .34, -.1, u + .12, 2.45, .05, BLACK, '');
    if (open) { f.box('paint', .1, .98, 0, L - .1, 1.06, .75, BLACK, ''); f.rect('paint', .12, 1.05, L - .12, 2.45, -.9, lin('#0c0e0e')); for (let k = 0; k < 14; k++) f.box('paint', .2 + (k % 7) * .33, 1.06, .1 + (k > 6 ? .33 : 0), .47 + (k % 7) * .33, 1.09, .38 + (k > 6 ? .33 : 0), paper[R() * 6 | 0], ''); f.B.quad('glass', f.p(-.1, 2.4, .95), f.p(L + .1, 2.4, .95), f.p(L + .1, 2.6, .05), f.p(-.1, 2.6, .05), 0, 0, 1, 1, [.3, .33, .34, .7]); }
    else for (let k = 0; k < n; k++) { const u = .12 + s * k; f.box('paint', u + .05, .5, 0, u + s - .05, .95, .025, BLACK, ''); f.box('paint', u - .025, .34, 0, u + .025, 2.45, .04, BLACK, ''); if (k === 0 || k === 3) for (let j = 0; j < 4; j++) f.box('paint', u + .1, 1.08 + j * .33, 0, u + s - .1, 1.36 + j * .33, .02, paper[R() * 6 | 0], ''); else f.rect('glass', u + .06, 1.08, u + s - .06, 2.36, .015, GLASS); }
    // canopy edge, brackets, name board and posts
    f.box('paint', -.55, 2.78, -.2, L + .55, 2.88, .55, BLACK, ''); for (let k = 0; k <= 6; k++) K.rod(f, [L * k / 6, 2.5, .05], [L * k / 6, 2.78, .4], .02, 'paint', 4); f.box('paint', .15, 3.05, -.06, L - .15, 3.32, -.01, BLACK, ''); f.box('paint', L / 2 - .7, 3.13, -.01, L / 2 + .7, 3.24, 0, [.62, .62, .58, .2], ''); for (const [k, h] of [[0, 4], [.25, 3.6], [.5, 3.75], [.75, 3.6]]) { f.box('paint', L * k - .025, 2.88, -.06, L * k + .025, h, -.01, BLACK, ''); f.box('paint', L * k - .07, h - .05, -.1, L * k + .07, h, .03, BLACK, ''); }
  });
  plane(B, 'paint', P.map(p => [p[0], y + 2.89, p[1]]), [0, 1, 0], BLACK);
}
// Rúa do Franco side of the house that reaches through to Rúa da Raíña: two tall arches with railings, tall windows, and a gallery on top
export function franco(B, K, W, c) {
  const b = W.buildings.find(q => q.id === ARCHES), y = level(W, FRANCO), f = Frame.wall(B, ...FRANCO[0], ...FRANCO[1], y).shift(0, 0, .04), L = f.length, T = b.y + b.h - y, R = random(ARCHES), up = 5, top = Math.max(7.9, T - 2.75);
  const arches = [{ ...H(2.05, .05, 2, 3.95), arch: 1 }, { ...H(5.2, .05, 2.5, 4.3), arch: 1.25 }], two = [up, ...(top > 10.6 ? [8.1] : [])].flatMap(v => [2.05, 5.2].map(u => H(u, v, 1.15, 2.1)));
  wall(f, 'plaster', 0, L, -1.5, T, [...arches, ...two], WHITE, { depth: .6 });
  for (const h of arches) { const m = h.u + h.w / 2, s = h.v + h.h - h.arch; arc(K, f, m, s, h.w / 2 + .17, .05, .17, 16); f.box('trim', h.u - .5, s - .2, -.3, h.u + .03, s, .1, c); f.box('trim', h.u + h.w - .03, s - .2, -.3, h.u + h.w + .5, s, .1, c); for (const u of [h.u - .42, h.u + h.w]) f.box('ashlar', u, -1.5, 0, u + .42, s - .2, .05, c); for (let i = 0; i <= 12; i++) K.rod(f, [h.u + h.w * i / 12, h.v, -.12], [h.u + h.w * i / 12, 1, -.12], .01, 'iron', 4); f.box('iron', h.u, 1, -.14, h.u + h.w, 1.04, -.1, IRON, ''); }
  { // Recess behind the arches: cream wall on a base of old masonry, with a window in a stone panel and a small one behind each arch
    const D = -2.6, CREAM = lin('#e2d9bd'), OLD = lin('#8d8b80', .9); f.box('rubble', 0, -1, D - .1, L, 1.95, D + .04, OLD, ''); f.box('plaster', 0, 1.9, D - .1, L, 4.7, D, CREAM, ''); for (const u of [.02, L - .12]) f.box('plaster', u, -1, D, u + .1, 4.7, -.6, CREAM, ''); f.box('wood', 0, 4.55, D, L, 4.7, -.58, lin('#4b3b2c', .3), ''); f.box('slabs', 0, -.3, D, L, -.05, -.55, c, '');
    for (const [u, col] of [[2.3, '#3a2620'], [5.95, '#1b3a2c']]) { f.box('ashlar', u - .75, 1.5, D, u + .75, 4.2, D + .06, c, ''); f.rect('glass', u - .5, 2.65, u + .5, 3.95, D + .07, [.5, .55, .6, .3]); for (const x of [-.5, 0, .5]) f.box('paint', u + x - .035, 2.65, D + .06, u + x + .035, 3.95, D + .11, lin(col), ''); for (const v of [2.65, 3.3, 3.95]) f.box('paint', u - .5, v - .035, D + .06, u + .5, v + .035, D + .11, lin(col), ''); }
    for (const u of [3.55, 4.75]) { f.box('plaster', u - .36, 2.85, D, u + .36, 3.9, D + .05, lin('#efe9d6'), ''); f.rect('pane', u - .21, 3, u + .21, 3.72, D + .06, [.1, .1, .11, .4]); } f.box('pane', 2, .2, D, 2.9, 1.2, D + .07, [.05, .05, .05, .6], ''); }
  for (const h of two) { sash(f, h, WHITE, R, { rows: 3, solid: .55 }); surround(f, h, c, .16, .04, false); }
  f.box('trim', 0, top - .2, 0, L, top, .55, c, ''); f.box('paint', .1, top, 0, L - .1, top + .75, .45, WHITE, ''); f.box('glass', .14, top + .75, 0, L - .14, T - .2, .4, GLASS, ''); f.box('paint', .05, T - .25, 0, L - .05, T, .5, WHITE, ''); for (let i = 0; i <= 14; i++) { const u = .1 + (L - .2) * i / 14, k = i % 2 ? .025 : .045; f.box('paint', u - k, top, .35, u + k, T - .2, .47, WHITE, ''); } for (const v of [.35, .7]) f.box('paint', .1, top + .75 + (T - top - .95) * v, .36, L - .1, top + .79 + (T - top - .95) * v, .455, WHITE, '');
}
// Casa Camilo: awning over the door and the menu case, two windows in stone panels, and a balcony across three openings that starts at the first door
export function camilo(B, K, W, c) {
  const f = Frame.wall(B, ...SQUARE[0], ...SQUARE[1], level(W, SQUARE)).shift(0, 0, .04), L = f.length, R = random(CAMILO), C = lin('#6a3a24'), gate = H(2.95, .08, 1.15, 2.55), one = [2.8, 4.6].map(u => H(u, 4.55, 1, 1.2)), two = [H(1.2, 7.1, .85, 1.1), H(2.8, 6.42, .95, 1.8), H(4.6, 6.42, .95, 1.8)];
  wall(f, 'plaster', 0, L, -1.5, 8.6, [gate, ...one, ...two], WHITE, { depth: .25 }); for (const h of [...one, ...two]) { sash(f, h, C, R, { rows: 3, solid: h.v === 6.42 ? .5 : 0 }); surround(f, h, c, .2, .04, false); } for (const h of one) f.box('trim', h.u - .2, h.v - .75, 0, h.u + h.w + .2, h.v, .04, c); f.box('trim', two[0].u - .2, 6.3, 0, two[0].u + 1.05, 7.1, .04, c);
  door(f, gate, C, R); surround(f, gate, c, .18, .04, false); f.box('paint', 4, 1, 0, 5.05, 2.65, .1, C); f.rect('glass', 4.1, 1.1, 4.95, 2.4, .105, GLASS); for (const [a, b] of [[0, gate.u - .18], [gate.u + gate.w + .18, L]]) f.box('plaster', a, -1.5, 0, b, .6, .03, lin('#4b5058'));
  f.box('trim', 1.4, 6.18, 0, L, 6.34, .75, c, ''); for (const u of [1.8, 5.75]) f.box('trim', u - .13, 5.88, 0, u + .13, 6.18, .5, c, ''); railing(f, 1.45, L - .05, 6.34, .02, .7, .98);
  const awn = lin('#d8d3c2'); f.B.quad('paint', f.p(.1, 3.05, .95), f.p(L - .1, 3.05, .95), f.p(L - .1, 3.4, .04), f.p(.1, 3.4, .04), 0, 0, 1, 1, awn); f.box('paint', .1, 2.8, .93, L - .1, 3.05, .96, awn, ''); f.box('paint', 3.45, 3.75, 0, 4, 5, .05, lin('#5d1f24'));
}
// Narrow front of the café beside the mouth of Rúa de Entremuros: one window to a floor above the bar
export function bicoca(B, K, W, c) {
  const b = W.buildings.find(q => q.id === CAFE), y = level(W, MOUTH), f = Frame.wall(B, ...MOUTH[0], ...MOUTH[1], y), L = f.length, T = b.y + b.h - y, R = random(CAFE), bar = H(1.75, 1.15, 1.7, 1.7), gate = H(3.85, .1, 1.1, 2.6), up = [4.4, 7.4, 10.2].filter(v => v + 1.6 < T).map(v => H(1.85, v, 1.1, 1.55));
  wall(f, 'plaster', 0, L, -1.5, T, [bar, gate, ...up], WHITE, { depth: .25 }); for (const h of up) { sash(f, h, WHITE, R, { rows: 3 }); surround(f, h, c, .13, .03); } sash(f, bar, lin('#4b3426'), R, { rows: 1, leaves: 1 }); door(f, gate, lin('#4b3426'), R); f.box('plaster', 0, -1.5, 0, gate.u - .1, .85, .03, BASE);
  f.box('trim', 0, 3.75, 0, L, 3.87, .06, c); f.box('paint', .4, 3.45, 0, 3.2, 3.6, .75, WHITE, ''); f.box('paint', .4, 3.2, .7, 3.2, 3.6, .76, WHITE, '');
}
export function seven(B, K, W, c) {
  const f = Frame.wall(B, ...NARROW[0], ...NARROW[1], level(W, NARROW)).shift(0, 0, .05), L = f.length, R = random(SEVEN), M = L / 2, gate = H(.97, .12, .88, 2.05), low = H(2.42, .7, .85, 1.45), up = H(M, 2.95, .85, 1.75);
  wall(f, 'plaster', 0, L, -1.5, 5.85, [gate, low, up], WHITE, { depth: .25 }); door(f, gate, DOOR, R); sash(f, low, WHITE, R, { rows: 3 }); sash(f, up, WHITE, R, { rows: 4 }); surround(f, gate, c, .2, .04, false); surround(f, up, c, .2, .04); surround(f, low, c, .2, .04, false); f.box('trim', low.u - .2, -.5, 0, low.u + low.w + .2, .7, .04, c); f.box('plaster', 0, -1.5, 0, gate.u - .2, .7, .02, TRIM);
  for (const h of [low, up]) { for (let i = 0; i <= 7; i++) K.rod(f, [h.u + h.w * i / 7, h.v, .06], [h.u + h.w * i / 7, h.v + h.h, .06], .009, 'iron', 4); for (const v of [.1, .5, 1, h.h - .1]) f.box('iron', h.u, h.v + v, .05, h.u + h.w, h.v + v + .025, .075, IRON, ''); }
  // Parapet: a painted band, dentils, and a round arch in the middle
  f.box('paint', 0, 5.12, 0, L, 5.28, .06, TRIM); for (const [a, b] of [[0, M - .62], [M + .62, L]]) { f.box('paint', a, 5.7, -.25, b, 5.9, .1, TRIM, ''); for (let u = a + .12; u < b - .1; u += .26) f.box('paint', u, 5.52, 0, u + .13, 5.7, .06, TRIM); }
  const P = Array.from({ length: 15 }, (_, i) => [M - Math.cos(Math.PI * i / 14) * .66, 5.72 + Math.sin(Math.PI * i / 14) * .5]); f.B.poly('plaster', P.map(p => f.p(...p, 0)).reverse(), P.slice().reverse(), WHITE, f.n); coping(f, P, -.25, .1, .15, TRIM); if (K.fine) for (let i = 1; i < 6; i++) { const a = Math.PI * i / 6; f.box('paint', M - Math.cos(a) * .5 - .06, 5.7 + Math.sin(a) * .34 - .07, 0, M - Math.cos(a) * .5 + .06, 5.7 + Math.sin(a) * .34 + .07, .05, TRIM); }
}
// Doorway at the head of five steps: pilasters carrying the two halves of a broken curved pediment, with a cardinal's arms between them
export function mateo(B, K, W, c) {
  const e = Frame.wall(B, ...FRONT[0], ...FRONT[1], 0), M = 7.4, p = e.p(M, 0, 2.2), r = .16, y = W.ground(p[0], p[2]) + r * 5, f = Frame.wall(B, ...FRONT[0], ...FRONT[1], y).shift(M, 0, .3), gate = H(0, 0, 2.3, 3.7), R = random(SCHOOL);
  wall(f, 'ashlar', -3.6, 3.6, -2, 5.35, [gate], c, { depth: .5 }); for (const s of both) f.box('ashlar', s < 0 ? -3.6 : 3.58, -2, -.35, s < 0 ? -3.58 : 3.6, 5.35, 0, c, ''); f.box('trim', -3.65, 5.35, -.35, 3.65, 5.45, .05, c, ''); for (const u of [gate.u, 0]) { f.box('paint', u + .01, 0, -.34, u + gate.w / 2 - .01, 3.7, -.27, GREEN, ''); for (const [a, b] of [[.15, .95], [1.1, 2.2], [2.35, 3.5]]) f.box('paint', u + .16, a, -.27, u + gate.w / 2 - .16, b, -.235, lin('#1f4f42'), ''); } surround(f, gate, c, .42, .1, false);
  for (const s of both) { K.pilaster(f, s * 2.05, 0, 4.15, 0, .3, .24); K.pilaster(f, s * 2.05, 4.2, 5.15, 0, .3, .2); f.box('trim', s * 2.05 - .7, 5.15, 0, s * 2.05 + .7, 5.4, .5, c, ''); const P = Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI / 2; return [s * (2.7 - 1.25 * (1 - Math.cos(a))), 5.4 + 1.2 * Math.sin(a)]; }); if (s > 0) P.reverse(); coping(f, P, 0, .45, .2, c); }
  K.relief(f, -.9, 4.2, .9, 5.7, .08, 13); K.rod(f, [0, 6.1, .5], [0, 4.6, .5], .012, 'iron', 4); f.lathe('glass', [[.12, 0], [.2, .4], [.2, .42]], 0, 4.1, .5, 6, [.7, .72, .66, .5]); f.lathe('iron', [[.24, 0], [.1, .16], [0, .2]], 0, 4.52, .5, 6, IRON);
  for (let i = 0; i < 5; i++) f.box('trim', -3.05, -2, 0, 3.05, -r * i, 1.1 + .34 * i, c, ''); for (const s of both) for (let i = 0; i < 5; i++) f.box('trim', s < 0 ? -3.35 : 3.05, -2, 0, s < 0 ? -3.05 : 3.35, .25 - r * i, 1.1 + .34 * i, c, '');
}
