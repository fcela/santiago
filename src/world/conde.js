// Two neighbouring stone houses of about 1910 on Rúa da Carreira do Conde with white glazed bays, from photographs of 2010 and later on Wikimedia
// Commons. Sizes are measured on the front view, whose scale comes from the width of the front on the map (14.6 m).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, level, on } from './chapels.js';
import { balcony, door, gallery, railing, random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dedbd2'), WINE = lin('#4a2320'), DARK = [.06, .06, .06, .7];
const TOP = 13.4, BIG = 961330395, NEXT = 961330394, SIDE = { [BIG]: [[-160.3, 477], [-173.7, 482.7]], [NEXT]: [[-148.8, 472.1], [-160.3, 477]] };
export function planConde(W) { for (const b of W.buildings) { const s = SIDE[b.id]; if (!s) continue; b.h = level(W, s) + TOP - b.y; b.k = 'old'; b.roof = null; b.look = { m: 's', up: 'ww', f: 'w', plain: 1 }; b.fit = b.done = 1; b.skip = on(s); } }
export function conde(B, K, W, c) {
  K.c = c;
  for (const id of [BIG, NEXT]) {
    const s = SIDE[id], y = level(W, s), f = Frame.wall(B, ...s[0], ...s[1], y), L = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]), R = random(id), big = id === BIG;
    const at = big ? [5.27, 7.6, 9.9] : [L * .39, L * .59], bays = big ? [[.75, 3.45, 2.22, 'd'], [11.65, 14.35, 12.85, 'd']] : [[.4, 2.6, 1.5, 'd'], [L - 2.9, L - .5, L - 1.7, 'w']];
    const low = at.map(u => H(u, 1.55, 1.15, 3.05)), vents = at.map(u => H(u, .02, 1.25, .62)), doors = bays.filter(b => b[3] === 'd').map(b => H(b[2], .05, 1.85, 3)), lights = bays.filter(b => b[3] === 'd').map(b => H(b[2], 3.45, 1.7, .85, .22)), wide = bays.filter(b => b[3] === 'w').map(b => H(b[2], 1.55, 1.7, 3.05)), one = at.map(u => H(u, 5.5, 1.15, 2.8)), two = at.map(u => H(u, 9.55, 1.15, 2.6));
    const col = [...low, ...doors, ...wide].map(h => h.u + h.w / 2).sort((p, q) => p - q), all = [...low, ...vents, ...doors, ...lights, ...wide]; col.forEach((u, i) => { const p = i ? (col[i - 1] + u) / 2 : 0, q = i < col.length - 1 ? (u + col[i + 1]) / 2 : L; wall(f, 'ashlar', p, q, -1.5, 5.05, all.filter(h => h.u > p && h.u < q), c, { depth: .35 }); }); wall(f, 'ashlar', 0, L, 5.05, 9.2, one, c, { depth: .3 }); wall(f, 'ashlar', 0, L, 9.2, TOP, two, c, { depth: .3 });
    f.box('trim', 0, 5.02, 0, L, 5.28, .16, c); let u = 0; for (const d of [...doors, { u: L, w: 0 }]) { if (d.u - .1 > u) { f.box('ashlar', u, -1.5, 0, d.u - .1, .95, .1, c); f.box('trim', u, .95, 0, d.u - .1, 1.1, .16, c); } u = d.u + d.w + .1; }
    for (const h of vents) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, .105, DARK); railing(f, h.u, h.u + h.w, h.v, .08, .13, h.h); }
    for (const h of [...low, ...wide]) { sash(f, h, WHITE, R, { rows: 4 }); railing(f, h.u + .03, h.u + h.w - .03, h.v, -.08, -.02, .52); f.box('trim', h.u - .1, h.v - .16, 0, h.u + h.w + .1, h.v, .14, c); }
    for (const h of doors) door(f, h, WINE, R); for (const h of lights) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.25, DARK); railing(f, h.u, h.u + h.w, h.v, -.12, -.06, h.h - .1); }
    for (const h of [...low, ...one, ...two]) { f.box('trim', h.u - .16, h.v + h.h, 0, h.u + h.w + .16, h.v + h.h + .16, .07, c); f.box('trim', h.u + .2, h.v + h.h + .16, 0, h.u + h.w - .2, h.v + h.h + .28, .1, c); }
    for (const h of [...one, ...two]) sash(f, h, WHITE, R, { rows: 4 }); balcony(f, at[0] - 1.35, at.at(-1) + 1.35, 5.42, c, .75); if (big) for (const u of at) balcony(f, u - 1, u + 1, 9.48, c, .7); else balcony(f, at[0] - 1.1, at[1] + 1.1, 9.48, c, .7);
    for (const [a, b] of bays) { f.box('ashlar', a - .05, 5.05, 0, b + .05, 5.38, .95, c, ''); gallery(f, a, b, 5.5, 9.05, WHITE, R, .85); gallery(f, a, b, 9.3, TOP - .1, WHITE, R, .85); f.box('trim', a - .2, TOP - .1, 0, b + .2, TOP + .12, 1.15, c, ''); for (const v of [5.5, 9.3]) for (let i = 0; i <= 3; i++) { const w = a + (b - a) * i / 3; f.box('paint', w - .07, v + .8, .8, w + .07, v + 3.5, .95, WHITE); f.box('paint', w - .11, v + 3.05, .8, w + .11, v + 3.45, 1.02, WHITE); } }
    if (!big) { f.mould('trim', [[.05, -.5], [.12, -.34], [.3, -.16], [.4, 0], [0, 0]], 0, L, TOP + .1, c, true); continue; }
    for (const u of at) { f.box('ashlar', u - 1, TOP - 1, 0, u + 1, TOP + .1, .16, c, ''); f.box('trim', u - .92, TOP + .1, -.3, u + .92, TOP + .42, .3, c, ''); for (const s of [-1, 1]) f.box('carved', u + s * 1.16 - .28, 11.55, 0, u + s * 1.16 + .28, 11.95, .06, c, ''); }
    for (const [a, b] of bays) { f.box('ashlar', a + .5, TOP, -.4, b - .5, TOP + .95, .12, c, ''); f.box('trim', a + .7, TOP + .95, -.4, b - .7, TOP + 1.12, .16, c, ''); for (const u of [a + .35, b - .35]) { f.box('ashlar', u - .32, TOP, -.45, u + .32, TOP + 1.45, .3, c, ''); f.box('trim', u - .24, TOP + 1.45, -.35, u + .24, TOP + 1.6, .2, c, ''); f.lathe('carved', [[.05, 0], [.09, .06], [.2, .16], [.3, .28], [.27, .32], [0, .34]], u, TOP + 1.6, -.08, 10, c); } }
  }
}
