// Casa da Conga between Praza da Quintana and Praza das Praterías, from panoramas of October 2026 (Mapillary): twelve arches on Quintana, and the narrow end over Praterías
// with three columns of red-framed windows, two red shops and the open end of the arcade. Heights were worked out from the panoramas.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { railing, random, sash, surround, wall } from './houses.js';
import { planTerrace, walkway } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 39237178, STONE = '#9a8c74', FRAME = '#6b332a', N = 12, EAVE = 269.3, STREET = 255.9, D = 3.6;
const NE = [168, 51], NW = [124.8, 44], SW = [122.4, 58], PIERS = [...Array(N)].map((_, i) => [(i + .5) / N, 2.75]), F = groundFloors([], STONE, STONE), base = { m: 'ashlar', t: 's', f: FRAME };
F.T[ID] = [
  [146.4, 47.5, 0, STONE, { ...base, g: 5.15, G: PIERS.map(([p], i) => i % 3 === 1 ? `D${String(p.toFixed(3)).slice(1)}:1.5#3a2a22` : `S${String(p.toFixed(3)).slice(1)}:1.7#4a2a22`).join(' '), P: { at: PIERS, d: D, s: 3.15, c: '#93866f', open: [0, 2] }, U: ['ddbddbddbdbd:1.05'] }],
  [144, 62.1, 0, STONE, { ...base, g: 4.2, s: 1, G: 'R.1:1.6#3a2f28 W.24:1 D.4:1.2#4a2e24 W.56:1 R.7:1.8#3a2f28 W.88:1', U: ['w12:1', 'w12:.95', 'w12:.95'] }],
  [166.8, 58.6, 0, STONE, { ...base, g: 4.4, G: 'S.25:1.6#4a2a22 D.6:1.3#3a2a22', U: ['w4:1', 'd4:1'] }]
];
export function planCasaConga(W) {
  planTerrace(W, F.T); walkway(W, [[NE, NW, PIERS]], D); const add = (b, t) => { const s = b.skip; b.skip = (...a) => t(...a) || !!s?.(...a); }, at = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .3;
  for (const b of W.buildings) if (b.id === ID) { b.h = EAVE - b.y; b.look.arcade = false; add(b, s => (at(s.ax, s.az, NW) && at(s.bx, s.bz, SW)) || (at(s.ax, s.az, SW) && at(s.bx, s.bz, NW))); b.fit = b.done = 1; }
}
export function casaConga(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c; const f = Frame.wall(B, ...NW, ...SW, STREET), L = f.length, R = random(ID), T = EAVE - STREET, red = lin(FRAME), RED = lin('#7c1a22'), CLOTH = lin('#8a1c34'), IRON = lin('#26282a', .2), X = [.385 * L, .7 * L], x0 = .155 * L;
  const arch = { u: x0 - 1.25, v: 3.4, w: 2.5, h: 4.5, arch: 1.25 }, shop = { u: .33 * L - .95, v: .2, w: 1.9, h: 2.5 }, door = { u: .61 * L - 1.05, v: .02, w: 2.1, h: 2.75 };
  const mid = X.map(u => ({ u: u - .72, v: 4.75, w: 1.44, h: 1.35 })), small = [...X].map(u => ({ u: u - .66, v: 7.15, w: 1.32, h: 1.3 })), top = [x0, ...X].map(u => ({ u: u - .6, v: 9.1, w: 1.2, h: 2.55 }));
  wall(f, 'ashlar', 0, L, -1, 3.4, [shop, door], c, { depth: .5 }); const cut = .27 * L; wall(f, 'ashlar', 0, cut, 3.4, 8.8, [arch], c, { depth: .5 }); wall(f, 'ashlar', cut, L, 3.4, 6.6, mid, c, { depth: .3 }); wall(f, 'ashlar', cut, L, 6.6, 8.8, small, c, { depth: .3 }); wall(f, 'ashlar', 0, L, 8.8, T, top, c, { depth: .25 });
  // String course over the shops, sill band under the balconies, corner strips and cornice
  f.mould('trim', [[.05, -.32], [.1, -.2], [.26, -.08], [.26, 0], [0, .06]], 0, L, 3.75, c, true, 0); f.box('trim', 0, 8.78, 0, L, 8.9, .08, c, ''); for (const [a, b] of [[L - 1.1, L - .75], [L - .5, L]]) f.box('ashlar', a, 3.75, 0, b, T - .5, .1, c, ''); f.mould('trim', [[.06, -.5], [.14, -.36], [.4, -.14], [.46, 0], [0, 0]], 0, L, T, c, true, 0);
  for (const h of [...mid, ...small]) { sash(f, h, red, R, { rows: 2, back: .16 }); surround(f, h, c, .17, .05); } for (const h of top) { sash(f, h, red, R, { rows: 4, back: .16 }); surround(f, h, c, .16, .04, false); }
  // Iron balconies with red hangings
  top.forEach((h, i) => { const a = h.u - .38, b = h.u + h.w + .38; f.box('trim', a, 8.95, 0, b, 9.08, .55, c, ''); railing(f, a + .03, b - .03, 9.08, .02, .52, .95, IRON, .12); f.box('paint', a + .15, 9.25, .535, b - (i ? .15 : .5), 9.98, .55, CLOTH, ''); });
  // Shops: a red window beside a closed leaf, and a wide open door with red shutters folded back
  surround(f, shop, c, .18, .05, false); f.rect('display', shop.u, shop.v + .8, shop.u + 1.25, shop.v + shop.h, -.16, [1, 1, 1, R()]); f.box('paint', shop.u, shop.v, -.2, shop.u + 1.3, shop.v + .8, -.1, RED, ''); f.box('paint', shop.u + 1.25, shop.v, -.2, shop.u + shop.w, shop.v + shop.h, -.1, RED, ''); for (const [a, b] of [[shop.u, shop.u + .07], [shop.u + 1.2, shop.u + 1.3]]) f.box('paint', a, shop.v, -.2, b, shop.v + shop.h, -.06, RED, ''); f.box('paint', shop.u, shop.v + shop.h - .12, -.2, shop.u + 1.3, shop.v + shop.h, -.06, RED, '');
  surround(f, door, c, .2, .06, false); f.rect('display', door.u, door.v, door.u + door.w, door.v + door.h, -.5, [1, 1, 1, .37]); for (const [a, b] of [[door.u, door.u + .16], [door.u + door.w - .16, door.u + door.w]]) f.box('paint', a, door.v, -.45, b, door.v + door.h, .02, RED, ''); f.box('paint', door.u, door.v + door.h - .1, -.4, door.u + door.w, door.v + door.h, -.05, RED, '');
  // Terrace between the head of the steps and the house: parapet, and the iron gate under it
  { const p = [119.57, 43.65], q = [124.05, 43.18], g = Frame.wall(B, ...p, ...q, 258.6), l = g.length; g.box('ashlar', 0, 0, -.35, l, .8, 0, c, ''); g.box('trim', 0, .8, -.42, l, .95, .07, c, ''); g.box('trim', 0, -.25, 0, l, 0, .14, c, ''); const a = l * .45; g.box('paint', a - .95, -2.75, 0, a + .95, -.55, .03, lin('#17181a'), ''); for (let u = a - .9; u < a + .95; u += .15) g.box('iron', u - .01, -2.75, .03, u + .01, -.55, .06, IRON, ''); for (let u = 0; u < l; u += .3) { const o = g.p(u, 0, -.2); W.disc(o[0], o[2], .2); } }
  // Tiled plan of the city on the wall, on two legs, and the drainpipe
  const m = .84 * L; f.box('plaster', m - .75, .75, .08, m + .75, 2.1, .14, lin('#b8ad93'), ''); for (const u of [m - .7, m + .66]) f.box('iron', u, 0, .06, u + .04, 2.15, .13, IRON, ''); for (const u of [m - .37, m, m + .37]) f.box('paint', u - .006, .75, .14, u + .006, 2.1, .143, lin('#6f6858'), ''); for (const v of [1.2, 1.65]) f.box('paint', m - .75, v, .14, m + .75, v + .012, .143, lin('#6f6858'), ''); K.rod(f, [L - .12, 0, .14], [L - .12, T - .4, .14], .05, 'metal', 8);
  for (const [u, v] of [[.455 * L, 1.7], [.745 * L, 1.5]]) f.box('paint', u - .16, v - .6, .02, u + .16, v + .55, .05, lin('#1b1b1d'), '');
}
