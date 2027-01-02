// North side of Praza da Quintana. Casa da Parra: a low front with a long balcony and a terrace on top, and behind it a loggia of seven arches.
// Its neighbour, no. 2: four doors, a long balcony and a glazed top floor between stone piers. Positions from the elevations of the 1997 plan
// and from photographs; both balconies carry grapevines.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { door, railing, random, sash, sides, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#d9dbd6'), GREEN = lin('#1c4a3a'), BLUE = lin('#26333c'), IRON = lin('#201f1e'), STEM = lin('#4a3b2c');
const FRONT = 541432352, BACK = 541432351, NEXT = 193133623, W0 = [155.8, -28.6], E0 = [166.4, -29.2], E1 = [168.6, -31.5], E2 = [168.5, -36.9], N0 = [156.1, -36.2], X0 = [142.8, -28.1];
const near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .15, on = (s, a, b) => near(s.ax, s.az, a) && near(s.bx, s.bz, b), any = (...e) => s => e.some(([a, b]) => on(s, a, b) || on(s, b, a));
const level = W => Math.max(W.ground(...W0), W.ground(...E0), W.ground(...X0)) + .02, TERRACE = 7.95, EAVES = 11.1, ROOF2 = 10.7;
const H = (u, v0, v1, w, arch) => ({ u: u - w / 2, v: v0, w, h: v1 - v0, arch });
export function planParra(W) {
  const y = level(W); for (const b of W.buildings) {
    if (b.id === FRONT) { b.h = y + TERRACE - b.y; b.roof = null; b.fit = b.done = 1; b.skip = any([W0, E0], [E0, E1], [E1, E2]); }
    if (b.id === BACK) { b.h = y + EAVES - b.y; b.look = { m: 's', up: 'ww', f: 'w', plain: 1 }; b.fit = b.done = 1; b.skip = any([N0, E2]); }
    if (b.id === NEXT) { b.h = y + ROOF2 - b.y; b.fit = b.done = 1; b.skip = any([X0, W0]); }
  }
}
// Frame on one side of a building, at the level of the square
const side = (B, W, id, a, b) => { const s = sides(W.buildings.find(q => q.id === id), W).find(any([a, b])); return s ? Frame.wall(B, s.ax, s.az, s.bx, s.bz, level(W)) : null; };
// Leaves of a vine trained along a band: clumps of different thickness, light and dark green
export function vine(f, u0, u1, v0, v1, w0, w1, n, R) {
  const C = ['#3f5a1c', '#2f4817', '#4f6b24', '#263c14', '#5f7430'].map(h => lin(h)), k = R() * 9, thick = u => .55 + .45 * Math.sin(u * 1.7 + k) * Math.sin(u * .63 + k * 2);
  for (let i = 0; i < n; i++) {
    const u = u0 + R() * (u1 - u0), t = thick(u); if (R() > t + .12) continue;
    const m = (v0 + v1) / 2 + Math.sin(u * 2.3 + k) * .14, v = m + (R() + R() - 1) * (v1 - v0) * .62 * (.5 + t), w = w0 + R() * (w1 - w0), r = .05 + R() * .06, a = R() * 6.28, tilt = (R() - .5) * 1.3, dip = (R() - .7) * 1.2, c = C[R() * 5 | 0], q = (x, y) => { const g = Math.cos(a) * x - Math.sin(a) * y, h = Math.sin(a) * x + Math.cos(a) * y; return f.p(u + g, v + h, w + g * tilt + h * dip); };
    f.B.poly('paint', [q(0, -r), q(r * .95, -r * .1), q(r * .55, r * .8), q(0, r * 1.1), q(-r * .55, r * .8), q(-r * .95, -r * .1)], [[0, 0], [1, 0], [1, 1], [.5, 1], [0, 1], [0, 0]], c);
  }
}
// Thick mass of vine: a dark lumpy body with leaves all over it, longer shoots at the edges
export function thicket(f, u0, u1, v0, v1, w0, w1, n, R) {
  const k = R() * 9, body = lin('#1c2b0f'), C = ['#4a6a1f', '#38561a', '#5d7d2a', '#2b4314', '#6f8c35'].map(h => lin(h)), lump = (u, t) => .5 + .22 * Math.sin(u * 2.1 + t * 3 + k) + .18 * Math.sin(u * 4.7 - t * 5 + k * 2) + .1 * Math.sin(u * 9.1 + t * 11), low = u => v0 + (v1 - v0) * (.1 + .1 * Math.sin(u * 1.9 + k) + .07 * Math.sin(u * 5.3 + k)), high = u => v1 - (v1 - v0) * (.08 + .09 * Math.sin(u * 1.4 + k * 3) + .06 * Math.sin(u * 4.1));
  const at = (u, t) => [u, low(u) + (high(u) - low(u)) * t, w0 + (w1 - w0) * Math.sqrt(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, t))))) * (.45 + .55 * lump(u, t)) * Math.sqrt(Math.min(1, Math.max(.02, Math.min(u - u0, u1 - u) / .35)))], N = Math.ceil((u1 - u0) / .3), M = 7;
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = u0 + (u1 - u0) * i / N, b = u0 + (u1 - u0) * (i + 1) / N, q = (u, t) => { const [x, y, w] = at(u, t); return f.p(x, y, Math.max(w0, w - .1)); }; f.B.quad('paint', q(a, j / M), q(b, j / M), q(b, (j + 1) / M), q(a, (j + 1) / M), 0, 0, 1, 1, body); }
  for (let i = 0; i < n; i++) { const t = R() * 1.16 - .08, [u, v, w] = at(u0 + R() * (u1 - u0), t), y = t < 0 || t > 1 ? v + (t < 0 ? -R() * .3 : R() * .2) : v, o = w + (R() - .55) * .13, r = .065 + R() * .065, a = R() * 6.28, tilt = (R() - .5) * 1.2, dip = (R() - .75) * 1.1, c = C[R() * 5 | 0], q = (x, z) => { const g = Math.cos(a) * x - Math.sin(a) * z, h = Math.sin(a) * x + Math.cos(a) * z; return f.p(u + g, y + h, Math.max(.01, o + g * tilt + h * dip)); };
    f.B.poly('paint', [q(0, -r), q(r * .95, -r * .1), q(r * .55, r * .8), q(0, r * 1.1), q(-r * .55, r * .8), q(-r * .95, -r * .1)], [[0, 0], [1, 0], [1, 1], [.5, 1], [0, 1], [0, 0]], c); }
}
const stem = (K, f, P, r) => { for (let i = 1; i < P.length; i++) K.rod(f, P[i - 1], P[i], r * (1 - i / P.length * .5), 'paint', 5, STEM); };
const bars = (K, f, h) => { const n = Math.round(h.w / .14); for (let i = 1; i < n; i++) K.rod(f, [h.u + h.w * i / n, h.v, -.04], [h.u + h.w * i / n, h.v + h.h, -.04], .015, 'iron', 4); for (const t of [.12, .5, .88]) f.box('iron', h.u, h.v + h.h * t, -.06, h.u + h.w, h.v + h.h * t + .03, -.02, IRON); };
// Scroll with a bunch of fruit hanging from it
const fruit = (K, f, u, v0, v1, e, R) => { K.volute(f, u, v1, .04, .22, e, .2); K.volute(f, u - e * .05, v1 - .36, .04, .15, -e, .18); for (let v = v1 - .55, i = 0; v > v0; v -= .13, i++) { const q = 1 - .6 * (v1 - v) / (v1 - v0); for (const x of [-.13, 0, .13]) K.ball(f, u + x * q + (R() - .5) * .05, v + R() * .06, .1, .085 + R() * .035, 6); } };
export function parra(B, K, W, c) {
  const f = side(B, W, FRONT, W0, E0); if (!f) return; const L = f.length, R = random(FRONT), D = 8;
  const low = [H(1.6, 1.75, 3.35, 1.05), H(4.6, 1.75, 3.35, 1.05)], gate = H(D, .45, 3.35, 1.95), high = [1.7, 4.6, D].map(u => H(u, 4.25, 6.85, 1.15)), vents = [1.6, 4.6].map(u => H(u, .3, .62, .6));
  wall(f, 'ashlar', 0, L, -1.5, 1, [...vents, { ...gate, h: 1 - gate.v }], c, { depth: .4 }); wall(f, 'ashlar', 0, L, 1, 3.9, [...low, { ...gate, v: 1, h: 2.35 }], c, { depth: .4 }); wall(f, 'ashlar', 0, L, 3.9, TERRACE, high, c, { depth: .35 });
  for (const h of low) { sash(f, h, WHITE, R, { rows: 3, back: .25 }); surround(f, h, c, .2, .07); f.box('trim', h.u - .35, h.v + h.h + .2, 0, h.u + h.w + .35, h.v + h.h + .32, .16, c); bars(K, f, h); } for (const h of vents) f.rect('iron', h.u, h.v, h.u + h.w, h.v + h.h, -.06, IRON);
  for (const h of high) { sash(f, h, WHITE, R, { rows: 4, solid: .6, back: .2 }); surround(f, h, c, .2, .07, false); f.box('trim', h.u - .3, h.v + h.h + .2, 0, h.u + h.w + .3, h.v + h.h + .33, .17, c); }
  door(f, gate, BLUE, R); surround(f, gate, c, .3, .12, false); for (const e of [-1, 1]) { f.box('trim', D + e * 1.16 - .2, .1, 0, D + e * 1.16 + .2, 1.1, .2, c); fruit(K, f, D + e * 1.62, 1.75, 3.3, e, R); fruit(K, f, D + e * 1.02, 5, 6.75, e, R); }
  for (let i = 0; i < 3; i++) f.box('trim', D - 1.5 - (2 - i) * .3, -1, 0, D + 1.5 + (2 - i) * .3, .15 * (i + 1), .35 + (2 - i) * .33, c, '');
  // Balcony on corbels carved as masks, with scrollwork between them
  f.box('trim', .3, 4.02, 0, 10.1, 4.2, 1, c, ''); f.mould('trim', scale(CORNICE, .35), .3, 10.1, 3.75, c, true, .6); railing(f, .35, 10.05, 4.2, 0, .93, 1.02, IRON, .12);
  const corbels = [.85, 1.55, 2.3, 3.25, 4.2, 5.2, 6.2, 7.1, 8.9, 9.7]; corbels.forEach((u, i) => { f.box('trim', u - .15, 3.72, 0, u + .15, 4.02, .75, c, ''); K.ball(f, u, 3.62, .42, .17, 8); for (const e of [-1, 1]) { K.ball(f, u + e * .07, 3.66, .56, .035, 5); K.volute(f, u + e * .13, 3.85, .4, .08, e, .16); } K.ball(f, u, 3.58, .6, .045, 5); f.box('trim', u - .1, 3.36, 0, u + .1, 3.6, .36, c, ''); if (i && u - corbels[i - 1] < 1.2) K.relief(f, corbels[i - 1] + .2, 3.62, u - .2, 3.98, .04, 40 + i); });
  f.box('trim', D - .4, 3.45, 0, D + .4, 4, .16, c); K.relief(f, D - .34, 3.5, D + .34, 3.98, .16, 77);
  [['#e8ecef', '#5b9bd0'], ['#a8231f', '#e2b43a'], ['#1f3f8f', '#1f3f8f']].forEach(([a, b], i) => { const u = 3.4 + i * 1.25, q = (x, v) => f.p(u + x, v, .95 + x * .5); K.rod(f, [u, 4.2, .95], [u, 7.9, .95], .025, 'paint', 6, WHITE); for (const [v0, v1, h] of [[6.4, 6.85, a], [6.85, 7.3, b], [7.3, 7.75, a]]) B.poly('paint', [q(0, v0), q(.16, v0 - .1), q(.16, v1 - .1), q(0, v1)], [[0, 0], [1, 0], [1, 1], [0, 1]], lin(h)); });
  // Cut corner and the side towards San Paio
  for (const [a, b, g] of [[E0, E1, [H(1.6, 1.75, 3.35, .95), H(1.6, 4.7, 6.7, .95)]], [E1, E2, [H(2.6, .7, 3.1, 1.3), H(2.6, 4.7, 6.7, 1.05)]]]) { const s = side(B, W, FRONT, a, b); if (!s) continue; const l = s.length; wall(s, 'ashlar', 0, l, -1.5, TERRACE, g, c, { depth: .35 }); g.forEach((h, i) => { sash(s, h, WHITE, R, { rows: 4 }); surround(s, h, c, .18, .07); s.box('trim', h.u - .28, h.v + h.h + .18, 0, h.u + h.w + .28, h.v + h.h + .3, .16, c); if (!i) bars(K, s, h); }); parapet(K, s, l, c, [0, l]); }
  parapet(K, f, L, c, [.35, 1.6, 2.95, 4.3, 5.6, 7.15, 8.45]); K.rod(f, [L, 7.7, 0], [L + .45, 7.6, .9], .11, 'trim', 6);
  // Loggia at the back of the terrace
  const g = side(B, W, BACK, N0, E2); if (g) {
    const l = g.length, s = l / 7, arcs = Array.from({ length: 7 }, (_, i) => H(s * (i + .5), TERRACE, 10.35, s - .34, (s - .34) / 2)), y = TERRACE + 1.55; wall(g, 'ashlar', 0, l, TERRACE - .3, EAVES, arcs, c, { depth: .4 }); g.box('trim', 0, EAVES - .3, 0, l, EAVES, .2, c);
    for (let i = 0; i <= 7; i++) { const u = Math.max(.18, Math.min(l - .18, s * i)); g.box('trim', u - .24, y - .02, -.4, u + .24, y + .12, .06, c, ''); g.box('trim', u - .22, TERRACE, 0, u + .22, TERRACE + .25, .05, c); }
    const q = g.shift(0, 0, -1.9), D3 = [1, 3, 5].map(i => H(s * (i + .5), TERRACE, 10.1, 1.1)); wall(q, 'plaster', 0, l, TERRACE - .2, EAVES, D3, WHITE, { depth: .2 }); for (const h of D3) sash(q, h, GREEN, R, { rows: 4, solid: .6 }); B.quad('wood', g.p(0, EAVES - .35, -1.9), g.p(l, EAVES - .35, -1.9), g.p(l, EAVES - .35, -.35), g.p(0, EAVES - .35, -.35), 0, 0, l, 1.5, lin('#5a4632'));
    // Great chimney: shaft, ring of small corbels, broad head
    const h = g.shift(l + .7, 0, -1.6), ring = (r, a, b, m = 'ashlar') => h.box(m, -r, a, -r, r, b, r, c, ''); ring(.75, 8, 14.2); ring(.88, 14.2, 14.35, 'trim'); ring(1.12, 14.75, 14.92, 'trim'); ring(.95, 14.92, 15.75); ring(1.02, 15.75, 15.9, 'trim'); ring(.8, 14.35, 14.75); for (const [x, z] of [[1, 0], [0, 1]]) for (const e of [-1, 1]) for (let i = 0; i < 6; i++) { const t = -.8 + i * .32; h.box('trim', x ? e * .95 - .12 : t - .09, 14.4, z ? e * .95 - .12 : t - .09, x ? e * .95 + .12 : t + .09, 14.75, z ? e * .95 + .12 : t + .09, c, ''); }
  }
  vine(f, .1, 9.6, 4.75, 5.55, .75, 1.15, 2600, R);
}
// Cornice, balustrade and pedestals with balls at the edge of the terrace
function parapet(K, f, L, c, at) {
  f.mould('trim', scale(CORNICE, .7), 0, L, TERRACE - .45, c, true, .2); K.balustrade(f, 0, L, TERRACE, -.05, 1); for (const u of at) { f.box('trim', u - .2, TERRACE, -.26, u + .2, TERRACE + 1.12, .18, c, ''); f.lathe('trim', [[.17, 0], [.17, .07], [.07, .16], [.07, .28], [.12, .33]], u, TERRACE + 1.12, -.04, 8, c); K.ball(f, u, TERRACE + 1.62, -.04, .19, 10, 1.15); K.ball(f, u, TERRACE + 1.86, -.04, .05, 6); }
}
export function parra2(B, K, W, c) {
  const f = side(B, W, NEXT, X0, W0); if (!f) return; const L = f.length, R = random(NEXT);
  const foot = u => { const p = f.p(u, 0, .4); return Math.min(0, W.ground(p[0], p[2]) - level(W)) + .12; }, doors = [H(2, foot(2), 2.15, 1.2), H(4.25, foot(4.25), 2.15, 1.15), H(7.65, foot(7.65), 2.55, 1.7), H(11, foot(11), 2.2, 1.25)], high = [2, 4.25, 7.6, 11].map(u => H(u, 4.2, 6.75, 1.1)), top = [2.5, 5.2, 7.85, 10.5].map(u => H(u, 7.95, 10.2, 2.2));
  wall(f, 'ashlar', 0, L, -1.5, 3.9, doors, c, { depth: .4 }); wall(f, 'ashlar', 0, L, 3.9, 7.6, high, c, { depth: .35 }); wall(f, 'ashlar', 0, L, 7.6, ROOF2, top, c, { depth: .3 });
  for (const h of doors) { door(f, h, BLUE, R); f.box('trim', h.u - .15, h.v - .5, 0, h.u + h.w + .15, h.v, .3, c, ''); } surround(f, doors[2], c, .3, .08, false); f.box('trim', 6.3, 2.95, 0, 9, 3.1, .24, c); f.box('trim', 6.45, 2.84, 0, 8.85, 2.95, .14, c); for (const h of [doors[0], doors[1], doors[3]]) surround(f, h, c, .16, .03, false);
  for (const h of high) { sash(f, h, GREEN, R, { rows: 5, solid: .7, back: .2 }); surround(f, h, c, .15, .03, false); }
  // Glazed floor: a wide leaf with small panes between two narrow ones
  const PAINT = lin('#2f6a53'); for (const h of top) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.1, [1, 1, 1, .25 + R() * .5]); const bar = (a, p, q, r, w = -.03) => f.box('paint', h.u + a, h.v + p, -.11, h.u + q, h.v + r, w, PAINT, ''); for (const a of [0, .42, 1.72, 2.13]) bar(a, 0, a + .07, h.h); for (const v of [0, h.h - .07]) bar(0, v, h.w, v + .07); bar(0, .5, h.w, .56, -.05); for (let i = 1; i < 4; i++) bar(.49 + i * .3075 - .011, .5, .49 + i * .3075 + .011, h.h, -.08); for (let i = 1; i < 5; i++) { const v = .56 + i * (h.h - .63) / 5; bar(0, v - .011, h.w, v + .011, -.08); } } for (const u of [.7, 3.85, 6.52, 9.18, 12.2]) { const w = u < 1 || u > 12 ? .55 : .24; f.box('trim', u - w, 8.75, 0, Math.min(L, u + w), 8.87, .07, c); }
  f.box('trim', 0, 7.65, 0, L, 7.9, .26, c); f.box('trim', 0, ROOF2 - .35, 0, L, ROOF2 - .1, .12, c); f.mould('trim', scale(CORNICE, .4), 0, L, 3.05 + .75, c, true);
  f.box('trim', .1, 4, 0, 12.4, 4.18, .95, c, ''); railing(f, .15, 12.35, 4.18, 0, .88, 1, IRON, .12); for (let i = 0; i < 9; i++) { const u = 1 + i * 1.33; for (const [a, b, w] of [[-.24, 0, .8], [-.44, -.24, .5]]) f.box('trim', u - .15, 4 + a, 0, u + .15, 4 + b, w, c, ''); }
  const dense = K.fine !== false ? 1 : .35; thicket(f, -.35, L - .2, 2.75, 5.35, .1, 1.35, 9000 * dense, R); thicket(f, -.35, L, 6.2, 8.75, .1, 1.1, 8000 * dense, R); { const g = Frame.wall(B, 144.6, -41.4, ...X0, level(W)), l = g.length; thicket(g, l - 1.3, l + .2, 2.9, 5.2, .02, .6, 700 * dense, R); thicket(g, l - 1.5, l + .2, 6.3, 8.7, .02, .7, 900 * dense, R); } stem(K, f, [[.35, -1, .15], [.35, 0, .2], [.28, 1.4, .25], [.42, 2.8, .3], [.25, 4, .5], [.3, 5.4, .55], [.2, 7, .5]], .06); stem(K, f, [[12.6, -1, .12], [12.6, 0, .15], [12.5, 1.6, .2], [12.7, 3.2, .2], [12.55, 5, .3], [12.6, 7.2, .4]], .05); for (const u of [1.1, 3.2, 5.9, 9.3]) { K.rod(f, [u, 5.2, .95], [u, 7.6, .95], .015, 'iron', 4); vine(f, u - .2, u + .2, 5.3, 6.9, .8, 1, 90, R); } for (const v of [4.95, 7.2, 7.6]) stem(K, f, [[.2, v, .7], [3.5, v + .12, .85], [7, v - .05, .75], [10.5, v + .1, .85], [12.4, v, .7]], .03);
  // Chimney shaped as a small lantern at the corner next to Casa da Parra
  const h = f.shift(12, 0, -1.6), ring = (r, a, b, m = 'trim') => h.box(m, -r, a, -r, r, b, r, c, ''); ring(.48, 10, 11.9, 'ashlar'); ring(.68, 11.9, 12.1); ring(.42, 12.1, 12.5, 'ashlar'); ring(.6, 12.5, 12.62); ring(.36, 12.62, 12.95); ring(.46, 12.95, 13.05); K.pinnacle(h, 0, 13.05, 0, 1.1, .2);
}
