// Pazo de Fonseca, the university college of 1532, on Praza de Fonseca: the front with its portal, the tower on the corner of
// Rúa do Franco, and the cloister with six arches on each side, which the traveller can walk into. From photographs, scaled by the
// mapped outline: the bays of the cloister are a sixth of its mapped side.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, Carver, scale } from './baroque.js';
import { on } from './chapels.js';
import { door, random, sash, sides, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GREEN = lin('#2c4038'), BLUE = lin('#24485c'), DOOR = lin('#1c2a26'), LIME = lin('#d9d2c0', .3), TILE = [.95, .9, .86, .2], WOOD = lin('#6b4a30'), BRONZE = lin('#23282a');
const ID = 2716460, TOWER = 543787958, FLOOR = 249.86, EAVE = 14, CREST = 8.45, DEEP = 3.6, RANGE = 9, AXIS = 21.7;
const EAST = [[41.63, 152.95], [38.1, 106.47]], YARD = [[7.56, 123.89], [8.96, 143.26], [28, 141.94], [26.69, 122.54]], MID = [17.8, 132.9], PLACE = [[32.12, 106.29], [31.63, 100.95], [37.19, 100.45], [37.69, 106.02]];
const LE = Math.hypot(EAST[1][0] - EAST[0][0], EAST[1][1] - EAST[0][1]), T = [(EAST[1][0] - EAST[0][0]) / LE, (EAST[1][1] - EAST[0][1]) / LE], N = [-T[1], T[0]], at = (u, w) => [EAST[0][0] + T[0] * u + N[0] * w, EAST[0][1] + T[1] * u + N[1] * w];
const OUT = YARD.map((c, i) => { const o = [...c]; for (const q of [YARD[(i + 1) % 4], YARD[(i + 3) % 4]]) { const l = Math.hypot(c[0] - q[0], c[1] - q[1]); o[0] += (c[0] - q[0]) / l * DEEP; o[1] += (c[1] - q[1]) / l * DEEP; } return o; });
const inside = (r, x, z) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) k = !k; return k; };
const HALL = [at(AXIS - 2.2, -.6), at(AXIS + 2.2, -.6), at(AXIS + 2.2, -9.4), at(AXIS - 2.2, -9.4)], GATE = [at(AXIS - 1.2, .6), at(AXIS + 1.2, .6), at(AXIS + 1.2, -.7), at(AXIS - 1.2, -.7)], BACK = [at(AXIS - 1.2, -8.8), at(AXIS + 1.2, -8.8), at(AXIS + 1.2, -9.8), at(AXIS - 1.2, -9.8)];
const SOUTH = [[-1.46, 167.94], [39.86, 169.65]];
const PATH = [[25, 132.4], [10.5, 133.3]], BEDS = [[13.2, 127.8], [22.2, 127.3], [13.7, 138.3], [22.8, 137.6]];
// Levels the courtyard and plants it. Runs before the ground is painted.
export function garden(W) {
  const t = W.terrain, B = W.bounds; for (let j = 0; j < t.nz; j++) for (let i = 0; i < t.nx; i++) { const x = B.x0 + i * t.step, z = B.z0 + j * t.step; if (x >= 0 && x < 37 && z > 114 && z < 151) W.heights[j * t.nx + i] = FLOOR - .1; }
  W.areas.push({ k: 'grass', s: '', n: '', r: [YARD.flat()], a: 370 }); W.roads.push({ id: 0, k: 'path', w: 1.7, s: 'gravel', n: '', p: PATH.flat() }); for (const [x, z] of BEDS) for (const [a, b] of [[0, 0], [1.3, .6], [-1.1, .9], [.2, -1.3]]) W.trees.push([x + a, z + b, 2.6, 0]);
}
export function planFonseca(W) {
  for (const b of W.buildings) {
    if (b.id === ID) { b.sides = sides(b, W); b.h = FLOOR + 8.7 - b.y; b.look = { m: 's', up: 'ww', f: 'w', plain: 1 }; b.fit = 1; b.done = 1; b.flush = i => i === 2; b.skip = s => s.ring === 1 || on([SOUTH[0], SOUTH[1]])(s) || [[s.ax, s.az], [s.bx, s.bz]].every(p => p[0] > 38 && p[1] > 106 && p[1] < 153.2); }
    if (b.id === TOWER) { b.skip = () => true; b.done = 1; b.fit = 1; b.roof = null; }
  }
  const free = (r, v) => { const xs = r.map(p => p[0]), zs = r.map(p => p[1]); for (let x = Math.min(...xs); x <= Math.max(...xs); x += .2) for (let z = Math.min(...zs); z <= Math.max(...zs); z += .2) if (inside(r, x, z)) { const c = W.cell(x, z); if (c >= 0) W.solid[c] = v; } };
  free(OUT, 0); free(HALL, 0); free(GATE, 0); free(BACK, 0); for (const [P, Q] of YARD.map((p, i) => [p, YARD[(i + 1) % 4]])) for (let i = 0; i < 6; i++) W.disc(P[0] + (Q[0] - P[0]) * i / 6, P[1] + (Q[1] - P[1]) * i / 6, .25);
  W.disc(17.8, 132.9, .8);
  W.floors.push((x, z) => x < 3 || x > 42.5 || z < 118 || z > 148 ? null : (inside(OUT, x, z) && !inside(YARD, x, z)) || inside(HALL, x, z) || inside(GATE, x, z) || inside(BACK, x, z) ? FLOOR : null);
}
// A flat or sloping face of any outline, turned towards `up`.
function face(B, m, P, uv, c, up = [0, 1, 0]) { const [a, b, d] = P, e = b.map((v, i) => v - a[i]), g = d.map((v, i) => v - a[i]), n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; if (n[0] * up[0] + n[1] * up[1] + n[2] * up[2] < 0) { P = [...P].reverse(); uv = [...uv].reverse(); } B.poly(m, P, uv, c); }
const level = (B, m, R, y, c, up) => face(B, m, R.map(p => [p[0], y, p[1]]), R.map(p => [p[0], p[1]]), c, [0, up, 0]);
const facing = (B, P, Q, C, y) => { const f = Frame.wall(B, ...P, ...Q, y), m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; const g = f.n[0] * (C[0] - m[0]) + f.n[2] * (C[1] - m[1]) > 0 ? f : Frame.wall(B, ...Q, ...P, y); return g; };
// South side, on the Travesa de Fonseca, from panoramas of October 2026: white plaster with a granite pier at the corner of Rúa do Franco, two rows of windows with granite aprons,
// small barred windows below, an arched door. The first seven columns of windows are placed from the pictures; the four nearest the west end are spaced evenly.
function south(B, K, W, c) {
  const y = 249.1, f = Frame.wall(B, ...SOUTH[0], ...SOUTH[1], y), L = f.length, H = FLOOR + 8.7 - y, R = random(77), LIMEWASH = lin('#e8e6df'), JOIN = lin('#3c5a48'), IRONS = lin('#22302b'), stone = lin('#a3937a'), cols = [3.4, 6.7, 10, 12.9, 15.4, 18.4, 22, 26.2, 30.2, 34.2, 38.2].map(d => L - d);
  const gate = { u: cols[6] - .85, v: W.ground(18, 171) - y, w: 1.7, h: 3.1, arch: .85 }, low = cols.filter((_, i) => i !== 6).map(u => ({ u: u - .47, v: 1.25, w: .94, h: .95 })), mid = cols.map(u => ({ u: u - .52, v: 4.15, w: 1.04, h: 1.45 })), top = cols.map(u => ({ u: u - .52, v: 7.05, w: 1.04, h: 1.4 }));
  wall(f, 'plaster', 0, L, -3, 3, [...low, gate], LIMEWASH, { depth: .4 }); wall(f, 'plaster', 0, L, 3, 6.2, mid, LIMEWASH, { depth: .3 }); wall(f, 'plaster', 0, L, 6.2, H, top, LIMEWASH, { depth: .3 });
  door(f, gate, DOOR, R); surround(f, gate, stone, .26, .05, false);
  for (const h of low) { sash(f, h, JOIN, R, { back: .3, leaves: 2, rows: 2 }); surround(f, h, stone, .24, .03); for (let i = 0; i < 5; i++) f.box('iron', h.u + h.w * (i + .5) / 5 - .012, h.v, -.06, h.u + h.w * (i + .5) / 5 + .012, h.v + h.h, -.035, IRONS, ''); for (let i = 0; i < 5; i++) f.box('iron', h.u, h.v + h.h * (i + .5) / 5 - .012, -.07, h.u + h.w, h.v + h.h * (i + .5) / 5 + .012, -.045, IRONS, ''); }
  for (const [hs, foot] of [[mid, 3.4], [top, 6.4]]) for (const h of hs) { sash(f, h, JOIN, R, { back: .2, leaves: 2, rows: 4 }); surround(f, h, stone, .2, .03, false); f.box('ashlar', h.u - .2, foot, 0, h.u + h.w + .2, h.v, .03, stone, ''); f.box('trim', h.u - .28, h.v + h.h + .2, 0, h.u + h.w + .28, h.v + h.h + .27, .14, stone, ''); }
  f.box('ashlar', L - 1.75, -.6, 0, L, H, .05, stone, ''); f.box('ashlar', 0, -3, 0, 1.9, H, .05, stone, ''); f.box('ashlar', L - 9.5, -.8, 0, L - 1.75, .55, .3, stone, ''); for (const [a, e] of [[0, gate.u - .28], [gate.u + gate.w + .28, L - 9.5]]) f.box('ashlar', a, -3, 0, e, .12, .08, stone, ''); f.mould('trim', scale(CORNICE, .35), 0, L, H - .28, stone, false);
}
export function fonseca(B, K, W, c) { south(B, K, W, c);
  const R = random(ID), f = Frame.wall(B, ...EAST[0], ...EAST[1], FLOOR), m = AXIS, L = LE;
  front(B, K, f, c, R, m, L); portal(f.shift(m, 0, 0), K, c); tower(B, K, W, c, R); cloister(B, K, c, R);
  // Entrance hall between the door and the cloister
  level(B, 'slabs', HALL, FLOOR, c, 1); level(B, 'slabs', GATE, FLOOR, c, 1); level(B, 'slabs', BACK, FLOOR, c, 1); level(B, 'wood', HALL, FLOOR + 5.3, WOOD, -1);
  for (const [P, Q] of [[HALL[0], HALL[3]], [HALL[1], HALL[2]]]) { const w = facing(B, P, Q, at(m, -5), FLOOR), l = Math.hypot(P[0] - Q[0], P[1] - Q[1]), h = { u: l / 2 - .6, v: 0, w: 1.2, h: 2.4 }; wall(w, 'plaster', 0, l, 0, 5.3, [h], LIME); door(w, h, WOOD, R); surround(w, h, c, .18, .04, false); w.box('trim', 0, 0, 0, l, .3, .04, c); }
  const back = facing(B, HALL[0], HALL[1], at(m, -5), FLOOR); wall(back, 'ashlar', 0, 4.4, 0, 5.3, [{ u: .95, v: 0, w: 2.5, h: 4.7, arch: 1.25 }], c, { depth: .05 }); const far = facing(B, HALL[2], HALL[3], at(m, -5), FLOOR); wall(far, 'ashlar', 0, 4.4, 0, 5.3, [{ u: .95, v: 0, w: 2.5, h: 4.1, arch: 1.25 }], c, { depth: .3 });
}
function front(B, K, f, c, R, m, L) {
  const gate = { u: m - 1.25, v: 0, w: 2.5, h: 4.75, arch: 1.25 }, bays = [30.1, 36.6, 43], low = bays.map(u => ({ u: u - .85, v: 2.9, w: 1.7, h: 3.4, arch: .85 })), high = bays.map(u => ({ u: u - .8, v: 8.7, w: 1.6, h: 3.3, arch: .8 })), little = [4, 9.4, 14.6].map(u => ({ u: u - .6, v: 3.1, w: 1.2, h: 2.5, arch: .6 })), square = [2.6, 7, 11.4, 15.6].map(u => ({ u: u - .6, v: 9.2, w: 1.2, h: 2.3 }));
  wall(f, 'ashlar', 0, L, -1.5, 7.4, [...little, gate, ...low], c, { depth: .5 }); wall(f, 'ashlar', 0, L, 7.4, EAVE, [...square, ...high], c, { depth: .5 });
  // Round-headed windows splay inwards in two steps
  for (const h of [...low, ...high, ...little]) { const g = f.shift(0, 0, -.45), k = h.w * .24, s = { u: h.u + k, v: h.v + .35, w: h.w - 2 * k, h: h.h - .35 - k, arch: h.w / 2 - k }; wall(g, 'ashlar', h.u - .02, h.u + h.w + .02, h.v - .02, h.v + h.h + .02, [s], c, { depth: .3 }); sash(g, s, lin('#3f6a58'), R, { bar: .05, back: .2, leaves: 1, rows: 3 }); g.rect('pane', s.u, s.v, s.u + s.w, s.v + s.h, -.185, [.62, .95, .8, .5]); { const q = k * .5, x0 = h.u + q, x1 = h.u + h.w - q, r2 = h.w / 2 - q, v2 = h.v + h.h - h.w / 2, P = i => [h.u + h.w / 2 - Math.cos(Math.PI * i / 14) * r2, v2 + Math.sin(Math.PI * i / 14) * r2, -.3]; for (let i = 0; i < 14; i++) K.rod(f, P(i), P(i + 1), .07, 'trim', 6); for (const x of [x0, x1]) { K.rod(f, [x, h.v + .3, -.3], [x, v2, -.3], .065, 'trim', 7); f.lathe('trim', [[.13, 0], [.13, .1], [.09, .14], [.12, .2], [.08, .26], [.1, .31], [.065, .36]], x, h.v + .02, -.3, 9, c); } } // slender shaft with a turned base in each jamb
    const r = h.w / 2, y = h.v + h.h - r, p = i => [h.u + r - Math.cos(Math.PI * i / 14) * (r + .09), y + Math.sin(Math.PI * i / 14) * (r + .09), .03]; for (let i = 0; i < 14; i++) K.rod(f, p(i), p(i + 1), .075, 'trim', 6); for (const u of [h.u - .09, h.u + h.w + .09]) K.rod(f, [u, h.v, .03], [u, y, .03], .075, 'trim', 6); f.box('trim', h.u - .2, h.v - .16, 0, h.u + h.w + .2, h.v, .12, c); }
  for (const h of square) { sash(f, h, lin('#dedcd4'), R, { rows: 4 }); surround(f, h, c, .2, .05); }
  // Plinth with a round moulding, broken by the portal
  for (const [a, b] of [[0, m - 4.55], [m + 4.55, L]]) { f.box('ashlar', a, -1.5, 0, b, 1.05, .2, c); K.rod(f, [a, 1.12, .12], [b, 1.12, .12], .13, 'trim', 8); K.rod(f, [a, .55, .2], [b, .55, .2], .07, 'trim', 6); }
  // Pairs of thin strips between the chapel's bays, joined at the top
  for (const u of [27, 33.4, 39.8, 46.1]) { for (const d of [-.42, .12]) f.box('trim', u + d, 1.2, 0, u + d + .3, 13, .14, c); f.box('trim', u - .42, 12.7, 0, u + .42, 13, .14, c); }
  f.mould('trim', scale(CORNICE, .7), 0, L, EAVE - .55, c, true); for (const u of [1.2, 5, 9.2, 13.4, 17]) { f.box('trim', u - .13, EAVE - .5, 0, u + .13, EAVE - .2, 1.15, c, ''); K.ball(f, u, EAVE - .3, 1.15, .17, 6); }
  // The front range: end walls, inner wall above the lower roofs, and its own tiled roof
  const y = EAVE + .05, p = (u, v, w) => f.p(u, v, w), rise = 2.5, half = RANGE / 2; for (const u of [0, L]) { const s = u ? -1 : 1, up = f.t.map(v => -v * s); face(B, 'ashlar', [p(u, 0, 0), p(u, y, 0), p(u, y + rise, -half), p(u, y, -RANGE), p(u, 0, -RANGE)], [[0, 0], [0, y], [half, y + rise], [RANGE, y], [RANGE, 0]], c, up); }
  face(B, 'ashlar', [p(0, 7, -RANGE), p(L, 7, -RANGE), p(L, y, -RANGE), p(0, y, -RANGE)], [[0, 7], [L, 7], [L, y], [0, y]], c, f.n.map(v => -v)); const S = Math.hypot(half + .7, rise * (1 + .7 / half));
  for (const s of [0, 1]) { const e = s ? -RANGE - .7 : .7, v = y - rise * .7 / half, P = [p(-.3, v, e), p(L + .3, v, e), p(L + .3, y + rise, -half), p(-.3, y + rise, -half)]; face(B, 'roof', P, [[0, 0], [L, 0], [L, S], [0, S]], TILE); face(B, 'wood', P.map(q => [q[0], q[1] - .06, q[2]]), [[0, 0], [L, 0], [L, S], [0, S]], WOOD, [0, -1, 0]); }
}
function portal(f, K, c) {
  const both = [-1, 1], B = f.B, box = (u0, v0, u1, v1, w, m = 'trim') => f.box(m, Math.min(u0, u1), v0, 0, Math.max(u0, u1), v1, w, c, '');
  // Two orders of four fluted columns; every column carries its own piece of entablature
  for (const s of both) {
    for (const d of [2.35, 4.05]) {
      const u = s * d; box(u - .46, -1.5, u + .46, .75, .98); box(u - .5, .75, u + .5, .9, 1.04); K.column(f, u, .9, 6.35, .56, .33); fluted(f, K, u, 1.5, 5.75, .56, .325, c);
      box(u - .4, 6.35, u + .4, 7.3, .95); f.mould('trim', scale(CORNICE, .62), u - .42, u + .42, 7.25, c, true, .92); for (const e of [-.27, 0, .27]) box(u + e - .07, 7.1, u + e + .07, 7.28, 1.1);
      box(u - .4, 7.7, u + .4, 9, .8); box(u - .45, 9, u + .45, 9.15, .88); K.column(f, u, 9.15, 12.85, .45, .27); fluted(f, K, u, 9.6, 12.4, .45, .265, c); box(u - .34, 12.85, u + .34, 13.6, .78); f.mould('trim', scale(CORNICE, .55), u - .36, u + .36, 13.55, c, true, .75); K.pinnacle(f, u, 14, .45, 1.7, .24);
    }
    // Between the columns: a saint on a bracket under a canopy, a smaller pair above, a half figure in a shell
    const u = s * 3.2; K.ball(f, u, 1.55, .3, .25, 8); box(u - .33, 1.8, u + .33, 1.98, .62); K.statue(f, u, 1.98, .32, 2.15); f.lathe('carved', [[.12, -.3], [.36, 0], [.4, .16], [.3, .2], [.3, .78], [.38, .84], [.1, 1]], u, 4.55, .32, 10, c); K.ball(f, u, 8.1, .05, .33, 8, .5); K.statue(f, u, 7.72, .2, .95); K.statue(f, u, 9.15, .3, 1.55); f.lathe('carved', [[.1, -.25], [.3, 0], [.33, .12], [.25, .16], [.25, .6], [.31, .66], [.08, .8]], u, 11.2, .3, 10, c);
    // Either side of the door: jamb, medallion with a head, and over it two small busts and a statue by the window
    box(s * 1.25, -1.5, s * 1.85, .7, .24); box(s * 1.28, .7, s * 1.8, 3.35, .14); box(s * 1.25, 3.35, s * 1.88, 3.55, .26); const o = 1.62, C = i => [s * 1.62 + Math.cos(i / 6 * Math.PI) * .36, 5.42 + Math.sin(i / 6 * Math.PI) * .36, .1]; for (let i = 0; i < 12; i++) K.rod(f, C(i), C(i + 1), .05, 'trim', 5); K.ball(f, s * o, 5.42, .1, .2, 8); K.ball(f, s * o, 5.22, .08, .24, 8, .6);
    for (const d of [.98, 1.6]) { box(s * d - .27, 7.75, s * d + .27, 9, .06); K.ball(f, s * d, 8.62, .06, .26, 8, .5); K.statue(f, s * d, 7.8, .16, .95); box(s * (d + .29) - .04, 7.75, s * (d + .29) + .04, 9, .16); } K.ball(f, s * 1.42, 11, .04, .32, 8, .5); K.statue(f, s * 1.42, 9.35, .22, 1.6); box(s * 1.42 - .4, 11.45, s * 1.42 + .4, 11.6, .3); K.relief(f, Math.min(s * .75, s * 1.85), 11.7, Math.max(s * .75, s * 1.85), 12.7, .12, 40 + s);
  }
  // Arch of three mouldings, frieze, cornice, shield with the five stars of the Fonsecas
  const arc = (r, w, k, S = 3.5) => { for (let i = 0; i < 20; i++) { const p = j => [-Math.cos(Math.PI * j / 20) * r, S + Math.sin(Math.PI * j / 20) * r, w]; K.rod(f, p(i), p(i + 1), k, 'trim', 6); } }; arc(1.34, .08, .09); arc(1.54, .12, .1); arc(1.76, .16, .11); K.volute(f, 0, 5.32, .22, .17, 1, .25);
  box(-1.95, 6.35, 1.95, 6.8, .2); box(-1.95, 6.8, 1.95, 7.25, .26); f.mould('trim', scale(CORNICE, .62), -2, 2, 7.25, c, true, .24); for (let u = -1.8; u < 1.85; u += .24) box(u - .06, 7.1, u + .06, 7.27, .38);
  box(-1.95, 7.7, 1.95, 7.82, .16); box(-1.95, 9, 1.95, 9.2, .3); K.relief(f, -.66, 7.85, .66, 8.95, .05, 7); box(-.42, 8.15, .42, 8.85, .15, 'fine'); K.ball(f, 0, 8.17, .02, .42, 10, .35); for (const [u, v] of [[-.2, 8.66], [.2, 8.66], [0, 8.46], [-.2, 8.26], [.2, 8.26]]) K.ball(f, u, v, .17, .075, 5, .8);
  // Window with a broken pediment
  const h = { u: -.68, v: 9.25, w: 1.36, h: 2 }; f.rect('trim', h.u - .1, h.v, h.u + h.w + .1, h.v + h.h + .1, .02, c); sash(f.shift(0, 0, .2), h, BLUE, random(5), { rows: 4, leaves: 2 }); surround(f, h, c, .3, .22); box(-1.08, 11.55, 1.08, 11.75, .34); for (const s of both) { const n = s > 0 ? [[1.1, 11.75], [0, 12.45]] : [[-1.1, 11.75], [0, 12.45]]; K.rod(f, [...n[0], .2], [...n[1], .2], .1, 'trim', 6); }
  box(-1.95, 12.85, 1.95, 13.5, .22); f.mould('trim', scale(CORNICE, .55), -2.05, 2.05, 13.55, c, true, .2);
  // Open wreath over the axis with a half figure in it
  const O = (r, i, w) => [Math.cos(i / 24 * 2 * Math.PI) * r, 15 + Math.sin(i / 24 * 2 * Math.PI) * r, w]; for (let i = 0; i < 24; i++) { K.rod(f, O(.84, i, .3), O(.84, i + 1, .3), .15, 'carved', 6); K.rod(f, O(1.06, i, .3), O(1.06, i + 1, .3), .09, 'trim', 6); K.ball(f, ...O(.66, i, .3), .06, 5); if (i % 3 === 0) K.ball(f, ...O(1.2, i, .3), .12, 5); } K.ball(f, 0, 14.95, .3, .27, 8); K.ball(f, 0, 14.6, .3, .3, 8, .8); K.ball(f, 0, 16.3, .3, .2, 7); for (const s of both) K.volute(f, s * 1.35, 14.3, .3, .32, s, .35);
  // Door leaves stand open; the panel with scrolls stays above them
  const w = -.42, D = f.shift(0, 0, w); f.box('paint', -1.25, 3.38, w - .06, 1.25, 3.55, w + .12, DOOR, ''); const fan = Array.from({ length: 15 }, (_, i) => [Math.cos(Math.PI * i / 14) * 1.25, 3.5 + Math.sin(Math.PI * i / 14) * 1.25]); for (const [g, n] of [[0, f.n], [-.05, f.n.map(v => -v)]]) face(B, 'paint', fan.map(([u, v]) => D.p(u, v, g)), fan, DOOR, n); D.box('glass', -.5, 3.68, 0, .5, 4.45, .03, [1, 1, 1, .9], ''); for (const s of both) { K.volute(D, s * .82, 3.92, .06, .24, s, .08); }
  for (const s of both) { const u = s * 1.22; f.box('paint', Math.min(u, u - s * .08), .02, w - 1.25, Math.max(u, u - s * .08), 3.38, w, DOOR, ''); }
}
// Fluting: thin dark-edged ribs on the visible half of a column.
function fluted(f, K, u, v0, v1, w, r, c) { for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; K.rod(f, [u - Math.cos(a) * r, v0, w + Math.sin(a) * r], [u - Math.cos(a) * r * .9, v1, w + Math.sin(a) * r * .9], .036, 'trim', 4); } }
function tower(B, K, W, c, R) {
  const mid = [34.66, 103.2], y = W.ground(...mid), H = 24.4; PLACE.forEach((P, i) => {
    const Q = PLACE[(i + 1) % 4], l = Math.hypot(P[0] - Q[0], P[1] - Q[1]), away = [P[0] + Q[0] - mid[0], P[1] + Q[1] - mid[1]], out = facing(B, P, Q, away, y);
    const bell = { u: l / 2 - .6, v: 19.6, w: 1.2, h: 2.4, arch: .6 }, slit = [6, 11, 15.5].map(v => ({ u: l / 2 - .22, v, w: .44, h: 1.3 })); wall(out, 'ashlar', 0, l, -1.5, 17.6, slit, c, { depth: .4 }); wall(out, 'ashlar', 0, l, 17.6, H, [bell], c, { depth: .45 }); for (const s of slit) out.shift(0, 0, -.38).rect('glass', s.u, s.v, s.u + s.w, s.v + s.h, 0, [1, 1, 1, .1]); sash(out, bell, lin('#20242a'), R, { back: .4, rows: 5, leaves: 2 }); surround(out, bell, c, .16, .05);
    for (const [v, k] of [[9.2, .35], [17.4, .5], [H - .55, .75]]) out.mould('trim', scale(CORNICE, k), 0, l, v, c, true); for (const u of [0, l - .55]) out.box('trim', u, 17.9, 0, u + .55, H - .5, .08, c); K.balustrade(out, .3, l - .3, H + .1, -.1, 1.05); K.pinnacle(out, .1, H + .1, -.1, 1.9, .24);
  }); level(B, 'fine', PLACE, y + H + .1, c, 1);
  const f = new Frame(B, [mid[0], y + H, mid[1]], [1, 0, 0], [0, 0, 1]); [['#1b3f8b', -1.6, -1.5], ['#f0f0ea', 1.5, -1.4], ['#b3202a', 1.5, 1.4]].forEach(([k, u, w]) => { K.rod(f, [u, 0, w], [u, 5, w], .035, 'metal', 6); for (const s of [0, 1]) { const P = [f.p(u, 4.9, w), f.p(u + .5, 4.7, w + .12), f.p(u + .85, 4.25, w - .02), f.p(u + .7, 3.6, w + .05), f.p(u, 3.9, w)]; B.poly('paint', s ? P.reverse() : P, P.map((_, j) => [j, 0]), lin(k)); } });
}
function cloister(B, K, c, R) {
  const V = { spring: 3, crown: 4.25, ceil: 4.65 };
  YARD.forEach((P, i) => {
    const Q = YARD[(i + 1) % 4], f = facing(B, P, Q, MID, FLOOR), L = Math.hypot(P[0] - Q[0], P[1] - Q[1]), s = L / 6, k = s - .34, arch = Array.from({ length: 6 }, (_, j) => ({ u: s * j + .17, v: V.spring, w: k, h: V.crown - V.spring, arch: V.crown - V.spring })), lights = arch.map(h => ({ u: h.u + .08, v: 5.95, w: k - .16, h: 1.6, arch: 1.05 }));
    wall(f, 'ashlar', 0, L, V.spring, 5, arch, c, { depth: .5 }); wall(f, 'ashlar', 0, L, 5, CREST, lights, c, { depth: .35 }); for (const h of lights) sash(f, h, GREEN, R, { rows: 3, leaves: 6, bar: .05, back: .28 }); const rev = Frame.wall(B, ...[f.p(L, 0, -.5), f.p(0, 0, -.5)].flatMap(p => [p[0], p[2]]), FLOOR); wall(rev, 'ashlar', 0, L, V.spring, V.ceil, arch, c, { depth: .01 });
    for (let j = 0; j <= 6; j++) { const u = s * j; f.lathe('trim', [[.33, 0], [.33, .28], [.24, .34], [.27, .42], [.17, .5], [.15, 2.55], [.2, 2.6], [.16, 2.66], [.3, 2.9], [.32, 3.02]], u, 0, -.25, 12, c); f.box('trim', u - .13, 5.05, 0, u + .13, CREST - .4, .1, c); f.box('trim', u - .17, 5.85, 0, u + .17, 5.97, .15, c); K.ball(f, u, 4.18, 0, .17, 8, 1.1); for (let a = 0; a < 8; a++) { const p = b => [u + Math.cos(b * Math.PI / 4) * .27, 4.18 + Math.sin(b * Math.PI / 4) * .27, .05]; if (j % 6) K.rod(f, p(a), p(a + 1), .04, 'trim', 5); } K.ball(f, u, 4.95, .3, .17, 7); if (j % 6 || i % 2) K.pinnacle(f, u, CREST + .1, -.1, 1.35, .13); }
    // Arch mouldings, cornice, blind balustrade under the windows, upper cornice, and the pierced stone parapet
    for (const h of arch) for (let a = 0; a < 12; a++) { const p = b => [h.u + h.w / 2 - Math.cos(Math.PI * b / 12) * (h.w / 2 + .1), V.spring + Math.sin(Math.PI * b / 12) * (h.arch + .1), .02]; K.rod(f, p(a), p(a + 1), .06, 'trim', 5); } f.mould('trim', scale(CORNICE, .5), 0, L, 4.65, c, false); f.box('trim', 0, 5.08, 0, L, 5.2, .1, c); f.box('trim', 0, 5.78, 0, L, 5.92, .13, c); for (let u = .3; u < L - .15; u += .21) if (Math.abs(u / s - Math.round(u / s)) > .07) f.lathe('trim', [[.05, 0], [.075, .14], [.035, .36], [.06, .46], [.05, .58]], u, 5.2, .05, 6, c);
    f.mould('trim', scale(CORNICE, .5), 0, L, CREST - .35, c, false); f.box('trim', 0, CREST + .02, -.2, L, CREST + .16, 0, c, ''); f.box('trim', 0, CREST + .74, -.18, L, CREST + .84, -.02, c, ''); for (let u = .1; u < L - .3; u += .42) { K.rod(f, [u, CREST + .16, -.1], [u + .4, CREST + .76, -.1], .055, 'trim', 4); K.rod(f, [u + .4, CREST + .16, -.1], [u, CREST + .76, -.1], .055, 'trim', 4); K.ball(f, u + .2, CREST + .46, -.1, .11, 5); K.ball(f, u + .4, CREST + .9, -.1, .09, 5); }
    // Behind the arches: floor, ceiling with beams, lime-washed wall with framed doors and windows
    const O = OUT[i], U = OUT[(i + 1) % 4], ring = [P, Q, U, O]; level(B, 'slabs', ring, FLOOR, c, 1); level(B, 'wood', ring, FLOOR + V.ceil, WOOD, -1); for (let u = .4; u < L; u += .8) f.box('wood', u, V.ceil - .18, -DEEP, u + .13, V.ceil, -.5, WOOD, '');
    const g = facing(B, O, U, MID, FLOOR), l = Math.hypot(O[0] - U[0], O[1] - U[1]), hs = [1, 2, 3, 4].map(j => { const u = DEEP + s * (j + .5); return j % 2 ? { u: u - .7, v: 0, w: 1.4, h: 2.75, door: 1 } : { u: u - .55, v: 1.1, w: 1.1, h: 1.7 }; }), e = P[0] > 25 && Q[0] > 25; if (e) { hs.splice(1, 2); const w = at(AXIS, -9), u = (w[0] - g.p(0, 0, 0)[0]) * g.t[0] + (w[1] - g.p(0, 0, 0)[2]) * g.t[2]; hs.push({ u: u - 1.25, v: 0, w: 2.5, h: 4.1, arch: 1.25, open: 1 }); }
    wall(g, 'plaster', 0, l, 0, V.ceil, hs, LIME, { depth: .3 }); for (const h of hs) { if (h.door) door(g, h, WOOD, R); else if (!h.open) sash(g, h, GREEN, R, { rows: 4 }); if (!h.open) surround(g, h, c, .24, .05, !h.door); } g.box('trim', 0, 0, 0, hs[0].u - .3, .25, .05, c);
  });
  // The founder, archbishop Fonseca, seated in bronze on a granite block
  const f = new Frame(B, [MID[0], FLOOR - .1, MID[1]], [0, 0, -1], [1, 0, 0]), Z = new Carver(B, BRONZE, true), rod = (a, b, q) => Z.rod(f, a, b, q, 'iron', 9); f.box('fine', -.75, 0, -.65, .75, 1.3, .65, c, '');
  for (const e of [-1, 1]) { f.box('iron', e * .42 - .05, 1.3, -.42, e * .42 + .05, 2.15, .12, BRONZE, ''); rod([e * .14, 1.95, -.08], [e * .2, 1.92, .36], .15); f.lathe('iron', [[.2, 0], [.16, .3], [.15, .64], [0, .72]], e * .2, 1.3, .36, 9, BRONZE); } f.box('iron', -.42, 1.75, -.42, .42, 1.88, .1, BRONZE, ''); f.box('iron', -.42, 1.88, -.46, .42, 2.45, -.38, BRONZE, '');
  f.lathe('iron', [[.3, 0], [.29, .2], [.3, .5], [.24, .68], [.09, .76], [.08, .84]], 0, 1.85, -.12, 12, BRONZE); f.lathe('iron', [[0, 0], [.09, .03], [.12, .12], [.11, .21], [0, .28]], 0, 2.64, -.04, 10, BRONZE); f.lathe('iron', [[.13, 0], [.15, .03], [.14, .1], [0, .13]], 0, 2.84, -.05, 8, BRONZE);
  rod([.27, 2.42, -.1], [.36, 2.08, .12], .08); rod([.36, 2.08, .12], [.1, 2.56, .12], .065); rod([-.27, 2.42, -.1], [-.36, 2.1, .1], .08); rod([-.36, 2.1, .1], [-.2, 2.08, .4], .065);
}
