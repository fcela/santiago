// Stone house at the lower end of Rúa do Franco, facing the fork with the short street to the Toural: three storeys on a front with two bends, from panoramas of October 2026 on Mapillary.
// Openings were placed from their bearings in one panorama; the eave follows the surface survey.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { on } from './chapels.js';
import { railing, random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 193321798;
// Corners of the front from the white house to the bar next door, and its openings: [side, centre from the left end, width, kind on the ground floor, kind on the first floor]
const LINE = [[9.6, 336.5], [5.6, 337.8], [1.4, 340.1], [-1.2, 343.6]], BAYS = [[0, 1.5, 1.4, 'door', 'small'], [0, 3.35, 1.25, 2, 'tall'], [1, 1.43, 1.95, 3, 'open'], [1, 3.63, 1.75, 3, 'open'], [2, 1.05, .95, 2, 'tall'], [2, 3.27, 1.15, 3, 'small']];
const STONE = lin('#aea28c', .25), FRAME = lin('#b5aa96', .2), WHITE = lin('#e9e9e4'), IRON = lin('#2a2c2d'), PALE = lin('#b9bcb8'), PANE = [1, 1, 1, .55];
export function planFrancoFinal(W) { const b = W.buildings.find(b => b.id === ID), t = LINE.slice(1).map((q, i) => on([LINE[i], q])), s = b.skip; b.skip = (...a) => t.some(k => k(...a)) || !!s?.(...a); b.fit = b.done = 1; }
export function francoFinal(B, K, W, c) {
  const b = W.buildings.find(b => b.id === ID), y = W.ground(...LINE[1]), T = b.y + b.h - y, R = random(ID); K.c = c;
  LINE.slice(1).forEach((q, side) => {
    const f = Frame.wall(B, ...LINE[side], ...q, y), L = f.length, g = u => { const p = f.p(u, 0, .6); return W.ground(p[0], p[2]) - y; }, H = (u, v, w, h) => ({ u: u - w / 2, v, w, h }), mine = BAYS.filter(s => s[0] === side);
    const low = mine.map(([, u, w, k]) => H(u, g(u) + .02, w, 2.4 - g(u))), mid = mine.map(([, u, , , k]) => k === 'tall' ? H(u, 3.05, 1.1, 2.1) : H(u, 3.9, k === 'open' ? 1.15 : .9, 1.3)), top = mine.map(([, u]) => H(u, 6.05, 1.08, 2.15));
    wall(f, 'ashlar', 0, L, -1, 2.95, low, STONE, { depth: .3 }); wall(f, 'ashlar', 0, L, 2.95, 5.75, mid, STONE, { depth: .3 }); wall(f, 'ashlar', 0, L, 5.75, T, top, STONE, { depth: .3 });
    f.box('trim', 0, 2.86, 0, L, 3.02, .1, FRAME, ''); f.box('trim', 0, 5.68, 0, L, 5.82, .09, FRAME, ''); f.box('trim', 0, T - .3, 0, L, T - .1, .2, FRAME, '');
    // Stepped granite frames
    for (const [list, sill] of [[low, 0], [mid, 1], [top, 0]]) for (const h of list) for (const [d, w] of [[.2, .025], [.1, .05]]) { const a = h.u - d, z = h.u + h.w + d, e = h.v + h.h; f.box('trim', a, h.v, 0, h.u, e + d, w, FRAME, ''); f.box('trim', h.u + h.w, h.v, 0, z, e + d, w, FRAME, ''); f.box('trim', h.u, e, 0, h.u + h.w, e + d, w, FRAME, ''); if (sill && h.h < 2) f.box('trim', a, h.v - d, 0, z, h.v, w, FRAME, ''); }
    mine.forEach(([, u, w, k, m], i) => {
      const h = low[i], e = h.v + h.h;
      if (k === 'door') { const D = lin('#4a2a1c'); f.box('wood', h.u, h.v, -.24, h.u + h.w, e, -.18, D, ''); for (const s of [0, 1]) for (const [p, q] of [[.06, .3], [.36, .66], [.72, .95]]) f.box('wood', h.u + h.w * (s + .14) / 2, h.v + h.h * p, -.18, h.u + h.w * (s + .86) / 2, h.v + h.h * q, -.15, D, ''); f.box('wood', h.u + h.w / 2 - .01, h.v, -.18, h.u + h.w / 2 + .01, e, -.14, lin('#22130c'), ''); }
      else { // Folding glazed leaves in wide white frames under a white head; a brown counter shows through the lower panes
        f.rect('glass', h.u, h.v, h.u + h.w, e, -.2, [.35, .35, .36, .5]); f.box('paint', h.u, e - .36, -.2, h.u + h.w, e, -.12, WHITE, ''); f.box('paint', h.u, h.v, -.2, h.u + h.w, h.v + .2, -.12, WHITE, ''); const l = h.w / k; for (let s = 0; s < k; s++) { for (const p of [h.u + s * l, h.u + (s + 1) * l - .09]) f.box('paint', p, h.v + .2, -.2, p + .09, e - .36, -.12, WHITE, ''); f.box('wood', h.u + s * l + .09, h.v + .2, -.199, h.u + (s + 1) * l - .09, h.v + .95, -.193, lin('#4a2b20'), ''); } }
      const n = mid[i]; if (m === 'open') { f.rect('glass', n.u, n.v, n.u + n.w, n.v + n.h, -.28, [.12, .12, .13, .5]); sash(f, { u: n.u + n.w * .58, v: n.v, w: n.w * .42, h: n.h }, WHITE, R, { rows: 5, back: .1 }); } // one leaf closed, the other open on a dark room
      else sash(f, n, WHITE, R, { rows: m === 'tall' ? 6 : 5, back: .12 });
      if (m === 'tall') { railing(f, n.u - .02, n.u + n.w + .02, 3.04, .02, .12, .95, IRON); for (let s = 0; s < 4; s++) for (const v of [3.3, 3.62]) { const x = n.u + n.w * (s + .5) / 4; for (let j = 0; j < 8; j++) K.rod(f, [x + Math.cos(j * .785) * .11, v + Math.sin(j * .785) * .13, .12], [x + Math.cos(j * .785 + .785) * .11, v + Math.sin(j * .785 + .785) * .13, .12], .009, 'iron', 4, IRON); } }
      const t = top[i]; sash(f, t, WHITE, R, { rows: 3, back: .12 }); const half = (i + side) % 2; f.box('paint', t.u + (half ? .05 : t.w / 2), t.v + .05, -.11, t.u + (half ? t.w / 2 : t.w - .05), t.v + t.h - .05, -.08, WHITE, ''); railing(f, t.u - .02, t.u + t.w + .02, t.v, .02, .1, .9, PALE);
    });
  });
  const f = Frame.wall(B, ...LINE[1], ...LINE[2], y); f.lathe('iron', [[.05, 0], [.05, 2.6]], 2.5, 0, .1, 8, IRON); f.lathe('paint', [[.045, 2.6], [.045, T - .2]], 2.5, 0, .1, 8, lin('#4b4a46'));
}
