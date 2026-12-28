// Hotel Compostela on Praza de Galicia, from street pictures of 2017 to 2026 on Mapillary: granite block with a crenellated tower over a corner porch, a loggia of
// stone posts under a timber eave, a white attic behind it, and a second, lower crenellated bay at the south end. Heights are scaled from the length of the west front (40 m).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, arc, level, on } from './chapels.js';
import { railing, random, sash, surround, wall } from './houses.js';
const ID = 1127575011, WEST = [[125.3, 414.5], [132.9, 453.8]], NORTH = [[143.8, 405], [125.3, 414.5]], JOINT = [[125.3, 414.5], [126.5, 420.3]], REST = [[126.5, 420.3], [132.9, 453.8]];
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = lin('#8f887b'), WHITE = lin('#dcdad3'), PAINT = lin('#e6e5e0'), IRON = lin('#1f2122'), DARK = lin('#1b1c1d'), TIMBER = lin('#3a2a22'), RED = lin('#b3262a'), METAL = lin('#3a3733');
const F1 = 6.5, F2 = 10.5, F3 = 14.2, EAVE = 18, TOP = 20.3, TOWER = 25.6, TURRET = 21.8, TW = 8.6, TU = 33.8;
export function planHotelCompostela(W) { const b = W.buildings.find(b => b.id === ID); if (!b) return; const s = b.skip, t = [JOINT, REST, NORTH].map(on); b.skip = (...a) => t.some(k => k(...a)) || !!s?.(...a); b.h = level(W, WEST) + TOP - b.y; b.fit = b.done = 1; }
export function hotelCompostela(B, K, W, c) {
  K.c = c; const R = random(ID), y = level(W, WEST);
  const pane = (f, h, rows, rail) => { sash(f, h, PAINT, R, { rows, back: .2 }); surround(f, h, c, .2, .03, !rail); };
  const merlons = (f, u0, u1, v) => { const n = Math.round((u1 - u0) / 1.05), s = (u1 - u0) / n; for (let i = 0; i < n; i++) { const m = u0 + s * (i + .5); f.box('ashlar', m - .3, v, -.4, m + .3, v + .75, .06, STONE); f.box('trim', m - .2, v + .75, -.33, m + .2, v + .95, -.02, c); } };
  const arches = (f, list, low) => { for (const h of list) { arc(K, f, h.u + h.w / 2, h.v + h.h - h.arch, h.arch + .16, .03, .09, 14); if (h.porch) continue; f.rect('display', h.u, h.v, h.u + h.w, h.v + h.h, -.3, [1, 1, 1, R()]); f.box('paint', h.u, h.v + h.h - h.arch - .28, -.3, h.u + h.w, h.v + h.h - h.arch + .22, -.2, RED, ''); f.box('paint', h.u + h.w / 2 - .03, h.v, -.3, h.u + h.w / 2 + .03, h.v + h.h, -.22, DARK, ''); if (low) { const g = [h.u + .1, h.u + h.w - .1]; f.rect('paint', g[0], h.v - 1.75, g[1], h.v - .55, .012, DARK); for (let u = g[0]; u <= g[1]; u += .16) f.box('iron', u - .01, h.v - 1.75, .01, u + .01, h.v - .55, .035, IRON, ''); } } };
  const slab = (f, u0, u1, v) => { f.box('trim', u0, v - .2, 0, u1, v, .95, c); for (let u = u0 + .5; u < u1; u += 1.6) f.box('trim', u - .13, v - .6, 0, u + .13, v - .2, .7, c, ''); railing(f, u0 + .05, u1 - .05, v, .02, .9, .98, IRON, .13); };
  const porch = (f, h, u0, u1) => { f.rect('ashlar', u0, h.v - .1, u1, h.v + h.h + .3, -3, lin('#6f6a60')); f.box('slabs', u0, h.v - .3, -3, u1, h.v, 0, c, ''); f.rect('plaster', u0, h.v + h.h + .28, u1, h.v + h.h + .3, -2.9, DARK); };
  // West front
  { const f = Frame.wall(B, ...WEST[0], ...WEST[1], y), L = f.length, g = u => { const p = f.p(Math.min(L, Math.max(0, u)), 0, .6); return W.ground(p[0], p[2]) - y; }, bays = Array.from({ length: 7 }, (_, i) => TW + 1.9 + i * (TU - TW - 3.4) / 6), A = (u, w, v, top, o) => ({ ...H(u, v, w, top - v, w / 2), ...o });
    const gate = A(3.7, 2.7, g(3.7) + .15, g(3.7) + 5, { porch: 1 }), low = [gate, ...[bays[0], bays[2], bays[3], bays[4], bays[6]].map(u => A(u, 2, g(u) + 2.1, Math.min(F1 - .75, g(u) + 5)))];
    wall(f, 'ashlar', 0, L, -1.5, F1, low, STONE, { depth: .45 }); arches(f, low, true); porch(f, gate, 1.2, TW);
    const main = [...bays, L - 3.1], tower = [TW / 2 + .4], up = [...main, ...tower].flatMap(u => [{ ...H(u, F1 + .1, 1.25, 2.55), tall: 1 }, H(u, F2 + .95, 1.2, 1.55)]), end = [H(L - 3.1, F3 + .95, 1.2, 1.55), H(tower[0], F3 + .95, 1.2, 1.55)];
    wall(f, 'ashlar', 0, L, F1, F3, up, STONE, { depth: .3 }); for (const h of up) pane(f, h, h.tall ? 3 : 2, h.tall);
    // Loggia between the tower and the south bay
    const q = f.shift(0, 0, -1.7), log = bays.map(u => H(u, F3 + .1, 1.25, 2.4)); wall(q, 'plaster', TW, TU, F3, EAVE, log, WHITE, { depth: .2 }); for (const h of log) { sash(q, h, PAINT, R, { rows: 3, back: .12 }); surround(q, h, c, .28, .03, false); }
    f.box('slabs', TW, F3 - .12, -1.7, TU, F3 + .02, 0, c); railing(f, TW, TU, F3 + .02, -.12, -.12, .95, IRON, .13);
    for (let i = 0; i <= 7; i++) { const u = i === 0 ? TW + .25 : i === 7 ? TU - .25 : (bays[i - 1] + bays[i]) / 2; f.box('trim', u - .2, F3, -.42, u + .2, F3 + .25, -.02, c); f.lathe('trim', [[.17, F3 + .25], [.15, EAVE - .75], [.2, EAVE - .7], [.22, EAVE - .6]], u, 0, -.22, 10, c); f.box('wood', u - .55, EAVE - .6, -.36, u + .55, EAVE - .42, -.08, TIMBER, ''); }
    f.box('wood', TW, EAVE - .42, -.4, TU, EAVE - .12, -.04, TIMBER, ''); f.box('wood', TW, EAVE - .12, -1.7, TU, EAVE + .02, 1.05, TIMBER, ''); for (let u = TW + .3; u < TU; u += .7) f.box('wood', u - .05, EAVE - .26, -.4, u + .05, EAVE - .12, .95, TIMBER, '');
    const P = [f.p(TW, EAVE + .02, 1.1), f.p(TU, EAVE + .02, 1.1), f.p(TU, EAVE + .75, -1), f.p(TW, EAVE + .75, -1)]; B.quad('roof', ...P, 0, 0, TU - TW, 2.2, lin('#e0a283'), [f.n[0] * .35, .93, f.n[2] * .35]);
    const attic = Array.from({ length: 9 }, (_, i) => H(TW + (i + .5) * (TU - TW) / 9, EAVE + 1.05, .95, .8)), back = f.shift(0, 0, -1); wall(back, 'plaster', TW, TU, EAVE + .7, TOP, attic, WHITE, { depth: .12 }); for (const h of attic) sash(back, h, PAINT, R, { rows: 1, back: .1 });
    wall(f, 'ashlar', 0, TW, F3, TOP, [end[1]], STONE, { depth: .3 }); wall(f, 'ashlar', TU, L, F3, TOP, [end[0]], STONE, { depth: .3 }); for (const h of end) pane(f, h, 2);
    for (const [u, s] of [[TW, 1], [TU, -1]]) { const a = f.p(u, F3, 0), b = f.p(u, F3, -1.7), d = f.p(u, EAVE, -1.7), e = f.p(u, EAVE, 0), n = [f.t[0] * s, 0, f.t[2] * s]; B.poly('ashlar', s > 0 ? [a, b, d, e] : [e, d, b, a], s > 0 ? [[0, 0], [1.7, 0], [1.7, 3.8], [0, 3.8]] : [[0, 3.8], [1.7, 3.8], [1.7, 0], [0, 0]], STONE, n); }
    slab(f, TW + .6, TU - .3, F1); slab(f, 0, TW - .5, F1); slab(f, TU + 1.2, L - 1.2, F1); f.box('trim', TU + .2, 0, 0, L, .7, .06, c, '');
    f.box('ashlar', TU, TOP, -5.5, L, TURRET - .75, .02, STONE); f.mould('trim', [[.02, -.2], [.16, -.06], [.16, .04], [0, .04]], TU, L, TOP + .1, c, true, 0); merlons(f, TU, L, TURRET - .75);
    f.box('trim', -.62, TOP - .3, 0, TW + .05, TOP + .3, .62, c, ''); f.box('trim', TU - .05, TOP - .3, 0, L + .05, TOP + .3, .62, c, '');
    // Tower
    const T = 7.2, three = [-1.05, 0, 1.05].map(d => ({ ...H(tower[0] + d, TOWER - 3.6, .72, 1.75, .36) })); wall(f, 'ashlar', 0, TW, TOP, TOWER, three, STONE, { depth: .3 }); for (const h of three) { sash(f, h, PAINT, R, { rows: 2, back: .2 }); arc(K, f, h.u + h.w / 2, h.v + h.h - .36, .44, .02, .05, 10); }
    f.box('ashlar', 0, TOP, -T, TW, TOWER, -.31, STONE); f.mould('trim', [[.02, -.25], [.2, -.08], [.2, .04], [0, .04]], 0, TW, TOWER, c, true, 0); merlons(f, 0, TW, TOWER);
    for (const [i, ch] of [...'HOTEL'].entries()) { const u = TW - .75, v = 17.2 - i * 1.75, k = (a, b, d, e) => f.box('metal', u + a - .42, v + b, .1, u + d - .42, v + e, .24, METAL, ''); if ('HEL'.includes(ch)) k(0, 0, .16, 1.15); if (ch === 'H') { k(.62, 0, .78, 1.15); k(.16, .5, .62, .65); } if (ch === 'O') { k(0, .12, .16, 1.03); k(.62, .12, .78, 1.03); k(.1, 0, .68, .15); k(.1, 1, .68, 1.15); } if (ch === 'T') { k(.31, 0, .47, 1.15); k(0, 1, .78, 1.15); } if (ch === 'E') for (const b of [0, .5, 1]) k(.16, b, .7, b + .15); if (ch === 'L') k(.16, 0, .7, .15); } }
  // North front; the tower is at its right-hand end
  { const f = Frame.wall(B, ...NORTH[0], ...NORTH[1], y), L = f.length, g = u => { const p = f.p(u, 0, .6); return W.ground(p[0], p[2]) - y; }, t0 = L - 7.2, A = (u, w, v, top, o) => ({ ...H(u, v, w, Math.max(w / 2 + .6, top - v), w / 2), ...o }), top = 17.6, bays = [2.3, 5.5, 8.7];
    const gate = A(L - 3.6, 2.9, g(L - 3.6) + .15, g(L - 3.6) + 5, { porch: 1 }), low = [...bays.map((u, i) => A(u, 2.1, g(u) + (i ? 1.3 : .12), Math.min(F1 - .8, g(u) + 4.6))), gate];
    wall(f, 'ashlar', 0, L, -1.5, F1, low, STONE, { depth: .45 }); arches(f, low, false); porch(f, gate, t0, L - 1.2);
    const cols = [...bays, t0 + 3.4], thin = [11.6], up = [...cols.flatMap(u => [{ ...H(u, F1 + .1, 1.25, 2.55), tall: 1 }, H(u, F2 + .95, 1.2, 1.55), H(u, F3 + .75, 1.2, 1.55)]), ...thin.flatMap(u => [H(u, F1 + .8, .8, 1.6), H(u, F2 + .95, .8, 1.5), H(u, F3 + .75, .8, 1.5)])];
    wall(f, 'ashlar', 0, L, F1, TOP, up, STONE, { depth: .3 }); for (const h of up) pane(f, h, h.tall ? 3 : 2, h.tall);
    f.mould('trim', [[.02, -.35], [.3, -.12], [.45, -.02], [.45, .06], [0, .06]], 0, t0, top + .1, c, true, 0); slab(f, .6, 10.2, F1); slab(f, t0 + .5, L, F1);
    wall(f, 'ashlar', t0, L, TOP, TOWER, [-1.05, 0, 1.05].map(d => H(t0 + 3.4 + d, TOWER - 3.6, .72, 1.75, .36)), STONE, { depth: .3 }); f.mould('trim', [[.02, -.25], [.2, -.08], [.2, .04], [0, .04]], t0, L, TOWER, c, true, 0); merlons(f, t0, L, TOWER);
    f.box('trim', t0 - .05, TOP - .3, 0, L + .62, TOP + .3, .62, c, '');
    // Corner pillar of the porch with its carved capital, and the arms above
    const v = g(L - .4); f.box('ashlar', L - 1.25, v, -.05, L + .06, v + 1.2, .1, STONE); f.box('carved', L - 1.3, v + 2.5, -.05, L + .12, v + 3.25, .16, c); f.box('trim', L - 1.4, v + 3.25, -.05, L + .16, v + 3.42, .22, c); K.relief(f, L - 1.9, F2 + .6, L - .2, F2 + 3.2, .03, 5); }
}
