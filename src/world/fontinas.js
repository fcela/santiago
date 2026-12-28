// Ruela das Fontiñas, the lane behind Rúa de San Pedro, from two photographs on Wikimedia Commons: the small front of the bar Pampín at its upper end,
// and the granite gate with metal doors in the wall further down.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dddcd7'), FRAME = lin('#ecebe7'), RED = lin('#b3262b'), STEEL = lin('#9a9c9c'), DARK = lin('#55585a'), SHADE = lin('#74777a'), BLACK = lin('#1c1d1e'), LEAF = ['#4f6137', '#5d6d3f', '#6a6a44'].map(h => lin(h));
const BAR = 97404826, BACK = [[605.4, -50.5], [609.5, -50.3]], GATE = [[597.4, -20.5], [598.45, -24.5]];
export function planFontinas(W) { for (const b of W.buildings) if (b.id === BAR) { const s = b.skip, t = on(BACK); b.skip = (...a) => t(...a) || !!s?.(...a); }
  // The wall on the lane starts above the gate
  for (const b of W.barriers) if (Math.hypot(b.p[0] - GATE[0][0], b.p[1] - GATE[0][1]) < .15 && b.h < 2.35) { const p = [...GATE[1]]; for (let i = 0; i < b.p.length; i += 2) if (b.p[i + 1] < GATE[1][1] - .1) p.push(b.p[i], b.p[i + 1]); b.p = p; }
  for (let t = 0; t <= 1; t += .08) W.disc(GATE[0][0] + (GATE[1][0] - GATE[0][0]) * t, GATE[0][1] + (GATE[1][1] - GATE[0][1]) * t, .3);
}
export function fontinas(B, K, W, c) {
  K.c = c; { const b = W.buildings.find(b => b.id === BAR), y = Math.max(...BACK.map(p => W.ground(...p))), f = Frame.wall(B, ...BACK[0], ...BACK[1], y), L = f.length, T = b.y + b.h - y, R = random(BAR), g = f.shift(0, 0, .55), top = 6.3;
    wall(f, 'plaster', 0, L, 5, T, [], WHITE); const door = H(1.05, .5, 1.45, 2.75), big = H(.95, 3.95, 1.35, 1.5), small = H(2.95, 3.95, 1, 1.4);
    wall(g, 'plaster', 0, L, -1.5, 3.55, [door], WHITE, { depth: .2 }); wall(g, 'plaster', 0, L, 3.55, top, [big, small], WHITE, { depth: .2 }); for (const u of [0, L]) B.quad('plaster', f.p(u, -1.5, 0), f.p(u, -1.5, .55), f.p(u, top, .55), f.p(u, top, 0), 0, 0, .55, 7.8, WHITE, u ? f.t : f.t.map(v => -v));
    for (const h of [big, small]) { surround(g, h, c, .2, .04); sash(g, h, FRAME, R, { rows: 1, solid: 0 }); } f.box('trim', -.05, top, 0, L + .05, top + .14, .95, c, ''); B.quad('roof', f.p(-.1, top + .12, 1.05), f.p(L + .1, top + .12, 1.05), f.p(L + .1, top + .62, 0), f.p(-.1, top + .62, 0), 0, 0, L, 1.1, lin('#e0a283'), [f.n[0] * .4, .92, f.n[2] * .4]);
    // Rolled shutter in a granite frame, sign, steps, red panels and wire netting with a creeper
    surround(g, door, c, .16, .05, false); for (let v = door.v; v < door.v + door.h - .01; v += .11) g.box('paint', door.u, v, -.14, door.u + door.w, v + .085, -.1, STEEL, ''); g.rect('paint', door.u, door.v, door.u + door.w, door.v + door.h, -.15, SHADE); g.box('paint', .9, 3.3, 0, 2.65, 3.72, .16, FRAME, ''); for (const [u, w, col] of [[1.02, .42, BLACK], [1.62, .9, RED]]) for (let i = 0, n = Math.round(w / .15); i < n; i++) g.box('paint', u + i * .15, 3.42, .16, u + i * .15 + .1, 3.6, .17, col, '');
    for (const [a, b] of [[.05, .82], [2.7, L - .05]]) g.box('paint', a, .52, 0, b, .85, .05, RED, ''); g.box('paint', 2.85, 1.35, 0, 3.6, 2.55, .06, RED, ''); g.box('paint', 3.3, 3.05, 0, 3.65, 3.32, .06, RED, ''); for (const [a, b] of [[.05, .85], [2.7, L - .05]]) { for (let u = a; u < b; u += .14) g.box('iron', u, .85, .02, u + .008, 3.2, .03, STEEL, ''); for (let v = .9; v < 3.2; v += .14) g.box('iron', a, v, .02, b, v + .008, .03, STEEL, ''); }
    for (let i = 0; i < (K.fine ? 220 : 50); i++) { const u = i % 2 ? 2.7 + R() * .35 : .1 + R() * .7, v = 1 + R() * 2.4; const k = .03 + R() * .045, w = .05 + R() * .05; B.poly('plaster', [g.p(u - k, v, w), g.p(u - k * .2, v - k * 1.5, w + .02), g.p(u + k, v - k * .3, w), g.p(u + k * .3, v + k, w - .01)], [[0, .5], [.5, 0], [1, .5], [.5, 1]], LEAF[R() * 3 | 0], g.n); } for (const [d, h] of [[1, .16], [.65, .33], [.32, .5]]) g.box('trim', .85, -1.2, 0, 2.75, h, d, c, ''); g.box('trim', .45, 5.7, 0, .7, top, .5, c, ''); }
  { // Gate: two posts and a lintel of granite blocks, two doors of folded sheet metal
    const y = Math.min(...GATE.map(p => W.ground(...p))), f = Frame.wall(B, ...GATE[1], ...GATE[0], y).shift(0, 0, .3), L = f.length; for (const u of [0, L - .45]) { f.box('ashlar', u, -.8, -.7, u + .45, 2.75, .06, c, ''); f.box('trim', u - .05, -.8, -.7, u + .5, .35, .1, c, ''); } f.box('trim', -.12, 2.75, -.72, L + .12, 3.2, .12, c, ''); f.box('slabs', -.18, 3.2, -.76, L + .18, 3.3, .16, c, '');
    const g = f.shift(0, 0, -.32); g.rect('paint', .45, -.6, L - .45, 2.75, 0, DARK); const m = L / 2; for (let u = .55; u < L - .5; u += .24) g.box('paint', u, .05, 0, u + .12, 2.7, .025, SHADE, ''); g.box('paint', m - .02, -.3, 0, m + .02, 2.72, .05, BLACK, ''); for (const v of [.12, 1.35, 2.55]) g.box('paint', .45, v, 0, L - .45, v + .07, .04, SHADE, ''); g.box('iron', m + .08, 1.1, .04, m + .16, 1.35, .09, BLACK, ''); }
}
