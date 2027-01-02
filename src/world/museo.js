// Front of the Museo Pedagóxico de Galicia, from street pictures of August and October 2026 on Mapillary and the aerial picture of 2023:
// a tall slanting wall of dark slabs with one large window, and before it a low volume with the porch and a screen wall. Its side walls follow the map; the rear was not visible.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { on } from './chapels.js';
import { wall } from './houses.js';
import { centred, text } from './lettering.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 354872461, TALL = [[2597.7, -686.19], [2614.56, -683.04]];
// Outline of the low volume, from the west end of the tall wall round the porch to its east end
const LOW = [[2597.7, -686.19], [2597.92, -681.68], [2605.16, -681.82], [2605.3, -677.68], [2609.97, -677.78], [2609.79, -682.72], [2614.56, -683.04]];
export function planMuseo(W) { const b = W.buildings.find(b => b.id === ID), r = Array.from(b.r[0]), out = []; for (let i = 0; i < r.length; i += 2) if (!LOW.slice(1, -1).some(q => Math.hypot(q[0] - r[i], q[1] - r[i + 1]) < .1) && Math.abs(r[i] - 2607.43) > .01) out.push(r[i], r[i + 1]); b.r[0] = out; b.sides = null; b.roof = null; W.trees = W.trees.filter(([x, z]) => !(x > 2597 && x < 2627 && z > -683 && z < -665)); const t = on(TALL), k = b.skip; b.skip = (...a) => t(...a) || !!k?.(...a); }
export function museo(B, K, W) {
  const b = W.buildings.find(b => b.id === ID), y = Math.min(...LOW.map(p => W.ground(...p))), DARK = lin('#43464a', .15), CAP = lin('#d6d5cf'), ALU = lin('#9ea3a5'), INK = lin('#dfe2e2'), SKY = lin('#3c95d2'), PALE = lin('#a9cfe6'), WHITE = lin('#e2e1db'), PANE = [1, 1, 1, .7], V = 4;
  { // Low volume: walls, white coping, gravel roof
    for (let i = 1; i < LOW.length; i++) { const f = Frame.wall(B, ...LOW[i - 1], ...LOW[i], y), L = f.length, porch = i === 4, holes = porch ? [{ u: .35, v: .05, w: 3.95, h: 3.15 }] : []; wall(f, 'slabs', 0, L, -1, V, holes, DARK, { depth: .6 }); f.box('trim', -.06, V - .02, -.3, L + .06, V + .17, .1, CAP, ''); }
    for (const k of [[0, 1, 2, 5, 6], [2, 3, 4, 5]]) { const Q = k.map(i => LOW[i]), P = Q.map(p => [p[0], y + V + .02, p[1]]); B.poly('plaster', P, Q, lin('#8e8a82', .3), [0, 1, 0]); }
    const f = Frame.wall(B, ...LOW[3], ...LOW[4], y), a = .5, z = 4.15, H = 3; f.box('paint', .35, .05, -.6, .5, 3.2, .01, WHITE, ''); f.box('paint', 4.15, .05, -.6, 4.3, 3.2, .01, WHITE, ''); f.box('paint', .35, H, -.6, 4.3, 3.2, .01, WHITE, '');
    f.box('pane', a, .05, -.5, z, H, -.48, PANE, ''); for (let i = 0; i <= 4; i++) { const u = a + (z - a) * i / 4; f.box('paint', u - .05, .05, -.48, u + .05, H, -.4, ALU, ''); } for (const v of [.05, 1.05, 2.2, 2.92]) f.box('paint', a, v, -.48, z, v + .09, -.4, ALU, ''); centred(K, f.shift(0, 0, .01), 'MUSEO PEDAGOXICO DE GALICIA', 2.35, 3.48, .17, { w: .02, r: .011, c: lin('#b9bcbc') });
    const s = Frame.wall(B, ...LOW[1], ...LOW[2], y); for (const [u0, u1, col] of [[.9, 2, SKY], [2.5, 3.9, PALE], [4.5, 5.6, lin('#8fc0e0')]]) { s.box('paint', u0, .55, .03, u1, 3.55, .07, col, ''); s.box('paint', u0 + .15, 2.9, .07, u0 + .4, 3.3, .075, INK, ''); } s.box('paint', 6.5, 1.35, .01, 6.9, 1.65, .12, INK, '');
  }
  { // Tall wall: window in three rows, the top one frosted, white line drawings of a school on the others; pipe and banner
    const f = Frame.wall(B, ...TALL[0], ...TALL[1], y), L = f.length, T = b.y + b.h - y, a = 1.9, z = 10.9, w = z - a, v0 = 4.35, v1 = 9.15, r1 = 5.95, r2 = 7.55; wall(f, 'slabs', 0, L, -1, T, [], DARK, {}); f.box('trim', -.05, T - .05, -.35, L + .05, T + .15, .07, CAP, '');
    f.rect('pane', a, v0, z, v1, .03, PANE); f.box('paint', a, r2, .03, z, v1, .045, lin('#aebcbc'), ''); for (const u of [0, .17, .25, .34, .53, .64, .75, 1]) f.box('paint', a + w * u - .04, v0, .03, a + w * u + .04, v1, .1, ALU, ''); for (const v of [v0, r1, r2, v1]) f.box('paint', a - .04, v - .04, .03, z + .04, v + .04, .1, ALU, '');
    f.box('paint', a + w * .345, r1 + .05, .05, a + w * .525, r2 - .05, .11, SKY, ''); for (const [u, v, l] of [[.42, 6.95, .8], [.42, 6.75, .9], [.42, 6.55, .75]]) f.box('paint', a + w * u, v, .11, a + w * u + l, v + .09, .115, INK, ''); f.box('paint', a + w * .365, 6.5, .11, a + w * .4, 7.05, .115, INK, '');
    const draw = P => { for (let i = 1; i < P.length; i++) K.rod(f, [a + P[i - 1][0] * w, v0 + P[i - 1][1], .09], [a + P[i][0] * w, v0 + P[i][1], .09], .014, 'paint', 4, INK); }, ring = (u, v, r, n = 12) => draw(Array.from({ length: n + 1 }, (_, i) => [u + Math.cos(i * Math.PI * 2 / n) * r / w, v + Math.sin(i * Math.PI * 2 / n) * r]));
    ring(.08, 1.75, .62, 18); ring(.08, 1.75, .5, 18); ring(.08, 1.75, .14, 8); draw([[.01, 2.75], [.19, 2.75], [.19, 2.9], [.01, 2.9]]); draw([[.01, 1], [.24, 1], [.24, .15]]); draw([[.01, .88], [.22, .88]]); draw([[.03, .88], [.03, .15]]); // spinning wheel and bench
    draw([[.26, .1], [.27, 1.2], [.25, 2.2], [.28, 2.75], [.31, 2.2], [.3, 1.2], [.31, .1]]); ring(.28, 3.02, .26); draw([[.255, 2.2], [.23, 1.5]]); draw([[.305, 2.2], [.33, 1.5]]); ring(.4, .5, .42, 14); ring(.4, .5, .28, 10); // standing figure, globe
    ring(.85, 2.85, .33, 14); draw([[.84, 2.5], [.78, 2.1], [.7, 2.35], [.66, 2.3]]); draw([[.87, 2.5], [.94, 2.2], [.97, 1.4], [.9, 1.15], [.8, 1.2], [.79, .1]]); draw([[.55, 2.05], [.76, 1.6], [.78, 1.72], [.57, 2.2], [.55, 2.05]]); draw([[.67, 1.8], [.67, .1]]); draw([[.72, 1.68], [.72, .1]]); draw([[.86, 1.05], [.99, 1.05], [.99, .1]]); draw([[.86, 1.05], [.86, .1]]); draw([[.66, 2.4], [.7, 2.62], [.74, 2.45], [.7, 2.3], [.66, 2.4]]); // pupil reading at a desk
    K.rod(f, [12.3, V + .15, .1], [12.3, T - 1, .1], .07, 'paint', 8, CAP);
    f.box('paint', 14, V + .6, .05, 15.1, T - .35, .09, lin('#cfe0ea'), ''); f.box('paint', 14, V + .6, .09, 15.1, V + 2.4, .092, lin('#9cc7e2'), ''); const up = f.shift(0, 0, 0); up.p = (u, v, d) => f.p(14.85 - v, V + 1.5 + u, d); text(K, up, 'MUSEO', 0, 0, .6, { w: .1, r: .045, c: lin('#8fb9d3') });
  }
}
