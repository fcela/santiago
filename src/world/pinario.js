// South front of San Martiño Pinario on Praza da Inmaculada: the portal with its columns and the horseman, ten bays between pilasters, two corner towers with
// balconies, and the plain west wing with the entrance of the seminary. Bays, openings and heights measured in panoramas of October 2026 on Mapillary, whose tilt was corrected.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, BLUE = lin('#bfc8cc'), IRON = lin('#201f1e'), DARK = lin('#23292b'), TEAL = lin('#34504f'), WHITE = lin('#e8e7e2'), PALE = lin('#c9b596', .2);
const EDGE = [[81.91, -94.36], [132.36, -102.29]], WING = [[53.92, -79.91], [83.69, -84.71]];
const TOWERS = [[[133.39, -92.82], [141.86, -94.22], [140.59, -102.58], [132.12, -101.18]], [[75.3, -83.36], [83.69, -84.71], [82.3, -93.3], [73.9, -91.9]]];
const near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .1;
export const westWing = s => near(s.ax, s.az, WING[0]) && near(s.bx, s.bz, WING[1]) || near(s.bx, s.bz, WING[0]) && near(s.ax, s.az, WING[1]);
const along = (a, b, p, q) => near(...a, p) && near(...b, q) || near(...b, p) && near(...a, q), FACE = [TOWERS[0][0], TOWERS[0][1]];
export const towerFront = s => along([s.ax, s.az], [s.bx, s.bz], ...FACE);
// Sides of the outline where the towers or the wing have cornices of their own, so that the general roof gets no overhang there
export const noEaves = (a, b) => along(a, b, ...WING) || along(a, b, ...FACE) || along(a, b, TOWERS[0][0], TOWERS[0][3]) || along(a, b, EDGE[0], WING[1]);
const base = (W, a, b) => { let m = 1e9; for (let i = 0; i <= 8; i++) { const x = a[0] + (b[0] - a[0]) * i / 8, z = a[1] + (b[1] - a[1]) * i / 8, l = Math.hypot(b[0] - a[0], b[1] - a[1]); m = Math.min(m, W.ground(x - (b[1] - a[1]) / l * 1.5, z + (b[0] - a[0]) / l * 1.5)); } return m; };
const H = (m, v0, v1, w) => ({ u: m - w / 2, v: v0, w, h: v1 - v0 });
// Barred opening: dark glass behind a grid of iron
const grille = (f, K, h, n, r) => { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.3, [.03, .035, .04, .9]); for (let i = 0; i <= n; i++) f.box('iron', h.u + h.w * i / n - .014, h.v, -.1, h.u + h.w * i / n + .014, h.v + h.h, -.07, IRON, ''); for (let i = 1; i < r; i++) f.box('iron', h.u, h.v + h.h * i / r - .014, -.11, h.u + h.w, h.v + h.h * i / r + .014, -.06, IRON, ''); };
export function pinario(B, K, W, c) {
  const e = EDGE, y0 = base(W, ...e), f = Frame.wall(B, ...e[0], ...e[1], y0), L = f.length, R = random(35), m = 25.6, TOP = 17; K.c = c;
  const pane = (g, h, o = {}) => { sash(g, h, o.c || BLUE, R, { back: o.back ?? .28, leaves: 2, rows: o.rows ?? 4 }); surround(g, h, c, .2, .06); };
  // Two flights of five bays: barred openings under blind arches, then three rows of windows, with pilasters and string courses between. Some windows are walled up.
  for (const [a, b, s] of [[0, 19.2, 1], [32, L, -1]]) {
    const n = 5, d = (b - a) / n, mid = i => a + d * (i + .5), no = s > 0 ? ['2:3', '1:3', '1:4'] : ['1:1', '2:0'], rows = [[5.5, 7.05, 1.1, 3], [8.75, 10.75, 1.2, 4], [12.75, 14.9, 1.2, 4]], cut = [4.55, 7.95, 11.75, TOP];
    const low = Array.from({ length: n }, (_, i) => i % 5 === (s > 0 ? 1 : 3) ? H(mid(i), .2, 2.95, 1.35) : i % 5 === (s > 0 ? 3 : 1) ? H(mid(i), 1.25, 2.2, .9) : H(mid(i), .75, 2.95, 1.35));
    wall(f, 'ashlar', a, b, -2, 4.55, low, c, { depth: .5 }); low.forEach((h, i) => {
      if (h.v < .5) { door(f, h, TEAL, R); } else grille(f, K, h, h.w > 1 ? 6 : 4, h.w > 1 ? 7 : 4); surround(f, h, c, .16, .04, h.v > .5);
      const u = mid(i), r = 1.35, N = 12; for (let k = 0; k < N; k++) { const q = j => [u - Math.cos(Math.PI * j / N) * r, 2.75 + Math.sin(Math.PI * j / N) * r, .04]; K.rod(f, q(k), q(k + 1), .1, 'trim', 6); } for (const t of [-1, 1]) { f.box('trim', u + t * r - .2, 2.45, 0, u + t * r + .2, 2.72, .2, c, ''); f.box('trim', u + t * r - .13, -1, 0, u + t * r + .13, 2.45, .1, c, ''); }
    });
    rows.forEach(([v0, v1, w, k], r) => {
      const hs = Array.from({ length: n }, (_, i) => H(mid(i), v0, v1, w)), open = hs.filter((_, i) => !no.includes(`${r}:${i}`)).filter((_, i) => r || i < 9); wall(f, 'ashlar', a, b, cut[r], cut[r + 1], open, c, { depth: .4 }); for (const h of open) pane(f, h, { rows: k });
      for (const h of hs) { f.box('trim', h.u - .28, h.v + h.h + .24, 0, h.u + h.w + .28, h.v + h.h + .36, .2, c, ''); if (!open.includes(h)) { f.box('fine', h.u, h.v, 0, h.u + h.w, h.v + h.h, .02, c, 'b'); surround(f, h, c, .2, .07); } if (!r) for (const t of [-1, 1]) f.box('trim', h.u + h.w / 2 + t * .5 - .1, h.v - .4, 0, h.u + h.w / 2 + t * .5 + .1, h.v - .13, .13, c, ''); }
      if (r < 2) for (let i = 0; i < n; i++) { const u0 = a + d * i + .5, u1 = a + d * (i + 1) - .5; f.box('trim', u0, cut[r + 1] - .2, 0, u1, cut[r + 1] + .05, .12, c, ''); }
    });
    f.mould('trim', scale(CORNICE, .4), a, b, 4.5, c, false); f.mould('trim', scale(CORNICE, 1.1), a, b, 16.1, c);
    for (let i = 0; i <= n; i++) { const u = a + d * i + (i ? i === n ? -.45 : 0 : .45); f.box('ashlar', u - .42, 4.55, 0, u + .42, 16.1, .1, c, ''); f.box('trim', u - .24, 4.9, .1, u + .24, 15.2, .17, c, ''); for (const v of [7.7, 11.5, 15.3]) f.box('trim', u - .5, v, 0, u + .5, v + .32, .2, c, ''); f.box('trim', u - .5, 4.55, 0, u + .5, 4.9, .18, c, ''); K.pinnacle(f, u, 17, .3, 2.5, .28); }
  }
  const g = f.shift(m, 0, 1.8), gate = { u: -1.6, v: 1.4, w: 3.2, h: 5.6 }, win = { u: -.8, v: 11.6, w: 1.6, h: 2.4 }; wall(g, 'fine', -6.4, 6.4, -2, 8, [gate], c, { depth: .8 }); wall(g, 'fine', -6.4, 6.4, 8, TOP, [win], c, { depth: .5 }); for (const s of [-1, 1]) B.quad('ashlar', ...(s < 0 ? [[-6.4, -2, -1.8], [-6.4, -2, 0], [-6.4, TOP, 0], [-6.4, TOP, -1.8]] : [[6.4, -2, 0], [6.4, -2, -1.8], [6.4, TOP, -1.8], [6.4, TOP, 0]]).map(p => g.p(...p)), 0, 0, 1.8, 19, c);
  door(g, gate, lin('#2a3f4c'), R); surround(g, gate, c, .4, .14, false); g.mould('trim', scale(CORNICE, .55), -2.3, 2.3, 7.5, c); K.relief(g, -1.6, 8.1, 1.6, 8.6, .05, 41); g.box('trim', -1, 8.2, 0, 1, 8.45, .6, c); K.statue(g, 0, 8.45, .3, 2.3); pane(g, win); g.box('trim', -2.4, 11.35, 0, 2.4, 11.55, .8, c, ''); railing(g, -2.35, 2.35, 11.55, 0, .75, 1, IRON, .13);
  for (const s of [-1, 1]) for (const u of [5.4, 3.3]) { g.box('trim', s * u - .85, -1, 0, s * u + .85, 2.6, 1.5, c); K.column(g, s * u, 2.6, 14.6, .75, .56); }
  g.box('trim', -6.4, 14.6, 0, 6.4, 15.9, 1.4, c); g.mould('trim', scale(CORNICE, 1.1), -6.4, 6.4, 15.9, c, true, 1.4); g.box('fine', -6.4, 16.8, -1.8, 6.4, 17.2, 1.4, c, '');
  // Attic with the coat of arms, scrolls, obelisks and the horseman
  g.box('fine', -3, 17.2, -1.2, 3, 24, .4, c, ''); for (const s of [-1, 1]) { K.pilaster(g, s * 2.45, 17.2, 23.4, .4, .42, .3); K.sweep(g, s * 5.3, 17.2, s * 3, 21, -.3, .5); for (const [u, h] of [[5.7, 5.4], [4.5, 4.2]]) K.pinnacle(g, s * u, 17.2, .5, h, .42); K.pinnacle(g, s * 2.5, 24.7, 0, 3, .32); } K.relief(g, -1.8, 18, 1.8, 22.6, .42, 43); K.ring(g, -3, 3, .4, 23.7, scale(CORNICE, .9)); g.box('fine', -1.3, 24.4, -.8, 1.3, 25.4, .4, c, ''); K.statue(g, .1, 26.3, -.1, 1.9);
  g.box('carved', -.95, 26, -.35, .75, 26.8, .25, c, ''); for (const [u, h] of [[-.8, .75], [-.45, .75], [.4, .75], [.65, .75]]) g.box('carved', u - .09, 25.4, -.15, u + .09, 26.1, .1, c, ''); K.rod(g, [.7, 26.6, -.05], [1.15, 27.4, -.05], .2, 'carved', 6); K.ball(g, 1.3, 27.45, -.05, .24, 7, .8);
  for (let i = 0; i < 8; i++) g.box('fine', -4.6 + i * .1, -1, 1.4, 4.6 - i * .1, .175 * (i + 1), 5.6 - i * .36, c); { for (let u = -4.4; u <= 4.4; u += .8) for (let w = 1.2; w < 5.6; w += .8) { const p = g.p(u, 0, w); W.disc(p[0], p[2], .6); } } for (const s of [-1, 1]) { g.box('trim', s * 4.9 - .35, -1, 1.4, s * 4.9 + .35, 1.7, 5.8, c); for (const w of [1.9, 5.4]) K.pinnacle(g, s * 4.9, 1.7, w, 1.9, .3); }
  // Corner towers
  TOWERS.forEach((P, n) => {
    const y = base(W, P[0], P[1]), up = f.o[1] - y;
    for (let i = 0; i < 4; i++) {
      const t = Frame.wall(B, ...P[i], ...P[(i + 1) % 4], f.o[1]), l = t.length, k = l / 2, out = n ? i < 2 : i === 0 || i === 3, g0 = n && !i;
      const arc = [-1.95, 0, 1.95].map(o => ({ u: k + o - .68, v: 17.7, w: 1.36, h: 2.65, arch: .68 }));
      if (out) {
        const win = H(k, 5.7, 7.5, 1.35), doors = [8.15, 12.5].map(v => H(k, v, v + 2.95, 1.25)), bars = [H(k - .35, .55, 1.55, 1.55), H(k - .35, 2.15, 3.3, 1.55)];
        wall(t, 'ashlar', 0, l, -up - 2, 17, [...(g0 ? bars : []), win, ...doors], c, { depth: .4 }); for (const h of g0 ? bars : []) { grille(t, K, h, 7, 6); surround(t, h, c, .14, .03, false); } for (const h of [win, ...doors]) pane(t, h, { c: DARK, rows: 5 });
        t.mould('trim', scale(CORNICE, .5), 0, l, 4.45, c, true, .06); for (const v of [8.15, 12.5]) { t.box('trim', 1.15, v - .2, 0, l - 1.15, v, 1, c, ''); t.box('trim', 1.2, v - .3, 0, l - 1.2, v - .2, .9, c, ''); railing(t, 1.2, l - 1.2, v, 0, .94, 1.02, IRON, .13); for (const q of [-2.55, -.95, .95, 2.55]) { const u = k + q; t.box('trim', u - .15, v - .52, 0, u + .15, v - .3, .82, c, ''); t.box('trim', u - .13, v - .8, 0, u + .13, v - .52, .5, c, ''); K.ball(t, u, v - .95, .2, .17, 7); } }
        // Corner piers start on corbels above the string course
        for (const s of [0, 1]) { const u0 = s ? l - 1.05 : 0, u1 = u0 + 1.05; t.box('ashlar', u0, 5.1, 0, u1, 20.6, .16, c, ''); t.box('trim', u0 - .06, 4.5, 0, u1 + .06, 4.8, .34, c, ''); t.box('trim', u0 - .02, 4.8, 0, u1 + .02, 5.1, .24, c, ''); }
      }
      wall(t, 'ashlar', 0, l, 17, 21.6, arc, c, { depth: .4 }); for (const h of arc) { sash(t, h, BLUE, R, { back: .3, rows: 4 }); const r = .86, u = h.u + .68, v = h.v + h.h - .68; for (let j = 0; j < 10; j++) { const q = a => [u - Math.cos(Math.PI * a / 10) * r, v + Math.sin(Math.PI * a / 10) * r, .04]; K.rod(t, q(j), q(j + 1), .1, 'trim', 6); } } for (const o of [-2.93, -.975, .975, 2.93]) { t.box('trim', k + o - .2, 19.5, 0, k + o + .2, 19.75, .18, c, ''); t.box('trim', k + o - .14, 17.5, 0, k + o + .14, 19.5, .08, c, ''); }
      t.box('trim', 1.05, 17.35, 0, l - 1.05, 17.6, .14, c, ''); t.box('trim', 1.05, 15.95, 0, l - 1.05, 16.15, .1, c, ''); t.mould('trim', scale(CORNICE, .7), 0, l, 20.3, c); t.mould('trim', scale(CORNICE, 1.15), 0, l, 21.35, c);
      // Pedestal with a covered urn over each corner
      t.box('trim', -.15, 22, -1.05, .95, 23.15, .15, c, ''); t.box('trim', -.28, 23.15, -1.18, 1.08, 23.35, .28, c, ''); t.lathe('carved', [[.4, 23.35], [.3, 23.5], [.46, 23.75], [.48, 23.95], [.26, 24.15], [.2, 24.25], [.27, 24.4], [.12, 24.6], [.16, 24.75], [0, 24.9]], .4, 0, -.45, 12, c);
    }
    const x = P.reduce((s, p) => s + p[0], 0) / 4, z = P.reduce((s, p) => s + p[1], 0) / 4; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; B.poly('roof', [[a[0], f.o[1] + 22.1, a[1]], [b[0], f.o[1] + 22.1, b[1]], [x, f.o[1] + 23.6, z]], [[0, 0], [8.5, 0], [4.2, 4.5]], [.95, .9, .86, .2]); }
  });
  wing(B, K, W, c, y0, R);
}
// West wing: six columns of plain windows over a string course, the glazed entrance with a raised moulding, a pale low wall in front, downpipes and the banner on the tower
function wing(B, K, W, c, y0, R) {
  const q = TOWERS[1][0], f = Frame.wall(B, ...WING[0], ...WING[1], W.ground(77, -82)), L = Math.hypot(q[0] - WING[0][0], q[1] - WING[0][1]), D = f.o[1], T = y0 + 17 - D, col = Array.from({ length: 6 }, (_, i) => L - 1.95 - 3.5 * i), k = T / 18.6, V = v => v * k;
  const small = [1, 2, 3, 4, 5].map(i => H(col[i], V(4.1), V(5.15), .8)), way = H(L - 2.45, .1, V(3.95), 1.85), rows = [[7, 9.15, 3], [10.75, 12.85, 4], [15, 17, 4]], cut = [V(5.6), V(10), V(14), T];
  wall(f, 'ashlar', 0, L, -3.5, V(5.6), [...small, way], c, { depth: .45 }); for (const h of small) { grille(f, K, h, 4, 5); surround(f, h, c, .14, .03); }
  f.rect('glass', way.u, way.v, way.u + way.w, way.v + way.h, -.38, [.03, .035, .04, .9]); for (const u of [way.u + .03, way.u + way.w / 2, way.u + way.w - .03]) f.box('iron', u - .03, way.v, -.36, u + .03, way.v + way.h, -.3, IRON, ''); f.box('iron', way.u, way.v + 2.3, -.36, way.u + way.w, way.v + 2.36, -.3, IRON, ''); surround(f, way, c, .24, .06, false);
  rows.forEach(([a, b, n], r) => { const hs = col.map(u => H(u, V(a), V(b), 1.05)); wall(f, 'ashlar', 0, L, cut[r], cut[r + 1], hs, c, { depth: .28 }); for (const h of hs) { sash(f, h, BLUE, R, { back: .2, leaves: 2, rows: n }); surround(f, h, c, .15, .035); } });
  f.mould('trim', scale(CORNICE, .32), 0, L - 4.1, V(5.5), c, false); f.mould('trim', scale(CORNICE, .4), L - 4.1, L, V(5.5) - .55, c, true); for (const u of [L - 4.1]) f.box('trim', u - .1, V(5.5) - .6, 0, u + .1, V(5.5) + .1, .16, c, '');
  f.mould('trim', scale(CORNICE, .8), 0, L, T - .75, c, true); for (const u of [col[1] - 1.75, col[3] - 1.75]) { K.rod(f, [u, -.5, .09], [u, T - .7, .09], .055, 'metal', 8, lin('#6b5a44')); for (let v = 1.5; v < T - 1; v += 2.6) f.box('metal', u - .09, v, 0, u + .09, v + .07, .15, lin('#5d4e3b'), ''); }
  f.box('roof', 0, T - .02, -.6, L, T + .09, .5, [.9, .84, .8, .2], '');
  // Alarm siren and cable, pale granite parapet of the access ramp
  f.box('paint', L - 5.2, V(4.35), 0, L - 4.9, V(4.35) + .3, .3, lin('#8d8a80'), ''); K.rod(f, [0, 2.6, .05], [6, V(5.4), .05], .012, 'iron', 4, IRON); f.box('fine', L - 7.4, -2, 2, L + 3.6, 1.05, 2.3, PALE, ''); for (let u = -7.4; u < 3.6; u += .35) { const p = f.p(L + u, 0, 2.15); W.disc(p[0], p[2], .35); }
  const t = Frame.wall(B, ...TOWERS[1][0], ...TOWERS[1][1], y0); t.box('paint', .1, 1.1, .36, 1.5, 4.35, .38, WHITE, ''); for (const [u, v, a, b] of [[.65, 3.75, .1, .28], [.84, 3.75, .1, .28], [.5, 3.5, .6, .05], [1, 1.5, .18, .55]]) t.box('paint', u, v, .38, u + a, v + b, .385, lin('#5a5a58'), '');
}
