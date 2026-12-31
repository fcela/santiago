// Sports hall and car park of San Clemente (Josef Paul Kleihues, 1994), from photographs of 2013 on archiweb.cz and street pictures of 2015 and 2017 on Mapillary: a level yard over a car park, held on the
// Travesa de Fonseca by a granite front with a row of shops under a porch, a leaning round tower beside the entrance for cars, and on the yard a low hall with two blind granite walls and two glass ones.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { railing, random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 48475248;
const STONE = lin('#b7afa2', .35), DARK = lin('#8d867b', .5), WHITE = lin('#e4e4df'), RAIL = lin('#9aa19f'), GREY = lin('#8b8d8c'), TAR = lin('#8f8d88'), COPPER = lin('#5d574c'), SHADE = lin('#2b2d2b');
// East end and west corner of the street front, and the south end of the wall with the entrance for cars. The line of the front is that of the city's wall lamps.
const EAST = [-57, 176], WEST = [-107.1, 173.6], BACK = [-114.89, 188.75], YARD = 247.95, FOOT = 239.35;
const N = { l: Math.hypot(WEST[0] - EAST[0], WEST[1] - EAST[1]) }, S = { l: Math.hypot(BACK[0] - WEST[0], BACK[1] - WEST[1]) };
N.d = [(WEST[0] - EAST[0]) / N.l, (WEST[1] - EAST[1]) / N.l]; S.d = [(BACK[0] - WEST[0]) / S.l, (BACK[1] - WEST[1]) / S.l];
// Distance along each wall and depth behind its face
const north = (x, z) => { const X = x - EAST[0], Z = z - EAST[1]; return [X * N.d[0] + Z * N.d[1], X * N.d[1] - Z * N.d[0]]; }, west = (x, z) => { const X = x - WEST[0], Z = z - WEST[1]; return [X * S.d[0] + Z * S.d[1], X * S.d[1] - Z * S.d[0]]; };
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
// Level of the Travesa de Fonseca, which climbs to the east as a ramp beside the lower square
const STREET = [[-108, FOOT], [-83, 241.5], [-60, 244.7], [-50, 245.4]], street = x => { if (x <= STREET[0][0]) return FOOT; for (let i = 1; i < STREET.length; i++) if (x < STREET[i][0]) { const [a, b] = [STREET[i - 1], STREET[i]]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return 245.4; };
const yard = x => mix(YARD, 246, smooth((x + 63) / 7)), PORCH = [26.3, 49.95], DEEP = 2.2, UNDER = 3.2, INNER = 7, SLAB = 4.5;
// Parapet of the ramp, on the line of the map
const EDGE = [[-101.4, 167.94], [-41, 170.12]], ramp = x => mix(EDGE[0][1], EDGE[1][1], (x - EDGE[0][0]) / (EDGE[1][0] - EDGE[0][0]));
// Front of the institute beside the entrance for cars
const INST = [[-131.5, 181.7], [-115.6, 188.9]], institute = (x, z) => { const d = [INST[1][0] - INST[0][0], INST[1][1] - INST[0][1]], l = Math.hypot(...d); return ((x - INST[0][0]) * d[1] - (z - INST[0][1]) * d[0]) / l; };
const inside = (x, z) => { const [, a] = north(x, z), [s, b] = west(x, z); return a > 0 && (s > S.l ? (x - BACK[0]) * .9147 + (z - BACK[1]) * .4042 > 0 : b > 0); };
const covered = (x, z) => { const [u, a] = north(x, z), [s, b] = west(x, z); return a > 0 && b > 0 && (u > SLAB && u < N.l + 1 && a < UNDER + 2 || s < S.l && b < INNER + 2); };
export function cutPavillon(W) {
  W.barriers = W.barriers.flatMap(b => {
    if (b.k !== 'retaining_wall') return [b]; const p = b.p, has = (x, z) => p.some((v, i) => i % 2 === 0 && Math.hypot(v - x, p[i + 1] - z) < .3);
    if (has(...EDGE[0]) && has(-56.92, 169.54)) return [{ ...b, p: p.slice(0, 4) }]; if (has(...BACK) && has(-111.57, 181.35)) return [{ ...b, p: p.slice(0, -2) }]; return [b];
  });
  W.cuts.push({ fine: 8, b: [-134, 154, -41.5, 262], f(x, z, h) {
    if (inside(x, z)) {
      const [u, a] = north(x, z), [s, b] = west(x, z), out = smooth((x + 57) / 6); if (x > -48.5) return h;
      if (u > SLAB && a < UNDER && b > 0 || s < S.l && b < INNER) return s > 6 ? FOOT : street(x) - .1;
      if (a < .7) return mix(street(x), h, out); const far = smooth((a - 26) / 10), west2 = s > S.l ? 1 - smooth((b - 22) / 8) : 0;
      return mix(Math.max(h, yard(x)), h, Math.max(out, z > 250 ? smooth((z - 250) / 8) : 0, u < 14 ? far : Math.min(far, 1 - west2)));
    }
    if (x < WEST[0]) { const d = institute(x, z); if (d < -2.5) return h; const to = FOOT + .28 * Math.max(0, 4 - d), k = smooth((z - 160) / 6) * smooth((x + 134) / 9); return mix(h, Math.min(h, to), k); }
    const out = smooth((x + 47) / 5); if (z > ramp(x) - .15 || x < EDGE[0][0]) { const k = x < EDGE[0][0] ? smooth((z - 160) / 6) : 1; return mix(mix(h, street(x), k), h, out); }
    return mix(mix(h, Math.min(h, W.survey(x, 157) - .4), smooth((z - 155) / 5)), h, out);
  } });
  W.floors.push((x, z) => x < -124 || x > -57 || z < 172 || z > 200 ? null : covered(x, z) ? YARD + .02 : null);
  const run = (a, b, r = .3) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= l; s += .35) W.disc(a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l, r); }; run(EAST, WEST); run(WEST, BACK); run(...EDGE); W.disc(-109.3, 177, 2.5);
}
export function planPavillon(W) {
  const b = W.buildings.find(b => b.id === ID); if (b) { b.skip = () => true; b.fit = b.done = 1; b.roof = null; b.flush = () => true; b.h = -3; }
  W.city.wall = W.city.wall.filter(([x, z]) => !(x > -102 && x < -62 && z > 173 && z < 181));
}
// Asphalt of the yard and of the way into the car park, granite pavement along the front. The mapped lawns stay.
export function pavillonSurface(W, line, fill) {
  fill([[...WEST, ...EAST, -73, 192, -78, 215, -73, 256, -122, 263, -139.5, 245, ...BACK]], 'asphalt'); fill([[...WEST, ...BACK, -116.5, 188.3, -129, 182, -119, 173.5]], 'asphalt');
  fill([[-122, 262, -72, 255, -71.5, 261.7, -84.8, 263.5, -83.6, 272.5, -116.7, 277, -117.9, 268, -129.8, 269.6, -139.5, 245]], 'asphalt');
  for (const a of W.areas) if (a.k === 'grass' && a.r[0][0] > -116 && a.r[0][0] < -57 && a.r[0][1] > 185 && a.r[0][1] < 213) fill([a.r[0]], 'grass');
  fill([[...EAST, ...WEST, -110.5, 173.2, -113, 171, -109.5, 170.6, -106.8, 171.3, -57, 173.7]], 'slab');
}
export function pavillon(B, K, W, c) {
  K.c = STONE; const R = random(ID), V0 = 239, top = YARD + .22 - V0, f = Frame.wall(B, ...EAST, ...WEST, V0), g = Frame.wall(B, ...WEST, ...BACK, V0), at = u => street(EAST[0] + N.d[0] * u) - V0, [P0, P1] = PORCH, SOFFIT = 4.65, HEAD = 4.95, n = 9, bay = (P1 - P0) / n;
  // Street front: plain wall with a door and slit windows to the east, shops under a porch to the west with a row of windows above
  const out = 3.5, door = { u: 4.4, w: 1.5, v: at(5.1) + .08, h: 2.25 }, small = [{ u: 20, w: 1, v: 6.1, h: 1.45 }, { u: 11.5, w: .36, v: 6.6, h: 1.2 }, { u: 14.6, w: .36, v: 6.5, h: 1.3 }], upper = Array.from({ length: 8 }, (_, i) => ({ u: P0 + bay * (i + .5) - .9, w: 1.8, v: 6.15, h: 1.6 }));
  B.poly('ashlar', [f.p(0, 4, 0), f.p(out, 4, 0), f.p(out, top, 0), f.p(0, 7.35, 0)], [[0, 4], [out, 4], [out, top], [0, 7.35]], STONE, f.n); wall(f, 'ashlar', out, P0, 1, top, [door, ...small], STONE, { depth: .2 }); wall(f, 'ashlar', P0, N.l, HEAD, top, upper, STONE, { depth: .2 });
  for (const h of [door, ...small, ...upper]) sash(f, h, WHITE, R, { rows: h === door ? 1 : 2, leaves: h.w < .5 ? 1 : 2, back: .12, bar: .08 });
  f.box('paint', P0, SOFFIT, -.3, N.l + .1, HEAD, .1, WHITE, 'b'); B.quad('plaster', f.p(P0, SOFFIT + .02, -DEEP), f.p(N.l, SOFFIT + .02, -DEEP), f.p(N.l, SOFFIT + .02, 0), f.p(P0, SOFFIT + .02, 0), P0, 0, N.l, DEEP, lin('#8b7f6c'), [0, -1, 0]);
  for (let i = 0; i < n; i++) {
    const a = P0 + bay * i, b = i === n - 1 ? N.l - .02 : a + bay, v = Math.max(at(a + bay * .5) + .12, i === n - 1 ? .75 : 0), h = { u: a + .28, w: bay - .56, v: v + .02, h: SOFFIT - .25 - v }, back = f.shift(0, 0, -DEEP);
    f.box('rubble', a, -1.5, -DEEP, b, v - .1, 0, DARK, 'bd'); f.box('slabs', a, v - .1, -DEEP, b, v, .03, STONE, 'b'); wall(back, 'ashlar', a, b, v - .1, SOFFIT, [h], STONE, { depth: .12 }); sash(back, h, WHITE, R, { rows: 3, leaves: 2, back: .08, bar: .1 });
    if (i) f.lathe('trim', [[.15, 0], [.15, SOFFIT - v]], a, v, -.22, 10, GREY); K.c = STONE;
  }
  f.lathe('trim', [[.17, 0], [.17, SOFFIT - .75]], N.l - .25, .75, -.25, 10, GREY); for (let i = 0; i < 3; i++) g.box('slabs', -.03 - i * 0, -.6, 0, DEEP + .1, .75 - (i + 1) * .19, .32 * (i + 1), STONE, 'bd');
  { const e = new Frame(B, f.p(P0, 0, 0), f.n.map(v => -v), f.t); e.rect('ashlar', 0, 1, DEEP, SOFFIT, 0, STONE); }
  // Wall with the entrance for cars, behind the tower
  const gate = { u: 7.2, w: 6.2, v: .28, h: 4.05 }; wall(g, 'ashlar', 0, DEEP + .1, HEAD, top, [], STONE); g.box('paint', -.1, SOFFIT, -.3, DEEP + .1, HEAD, .1, WHITE, 'b'); wall(g, 'ashlar', DEEP + .1, S.l, -1.5, top, [gate], DARK, { depth: .5 });
  { const u0 = gate.u, u1 = gate.u + gate.w, v0 = .32, v1 = gate.v + gate.h, w = -INNER + 1.1; g.rect('plaster', u0, v0, u1, v1, w, SHADE); const p = (u, v, w) => g.p(u, v, w); B.quad('plaster', p(u0, v0, -.4), p(u0, v0, w), p(u0, v1, w), p(u0, v1, -.4), 0, 0, 6, 4, lin('#3f5a49'), g.t); B.quad('plaster', p(u1, v0, w), p(u1, v0, -.4), p(u1, v1, -.4), p(u1, v1, w), 0, 0, 6, 4, lin('#3f5a49'), g.t.map(v => -v)); B.quad('plaster', p(u0, v1, w), p(u1, v1, w), p(u1, v1, -.4), p(u0, v1, -.4), 0, 0, 6, 6, SHADE, [0, -1, 0]); for (const u of [u0 + 1.6, u0 + 4.4]) g.box('paint', u - .05, v1 - .12, w + 1, u + .05, v1 - .05, -1, lin('#d8f0d8'), ''); }
  B.poly('rubble', [[...INST[1]], [...BACK]].flatMap(([x, z], i) => (i ? [0, 9.2] : [9.2, 0]).map(v => [x, V0 + v, z])).map((p, i, q) => [q[1], q[2], q[3], q[0]][i]), [[0, 0], [.8, 0], [.8, 9], [0, 9]], DARK, g.n);
  // The joints of the stone above the entrance are open, so that the wall reads as a lattice
  if (K.fine) for (let v = 4.8; v < top - .6; v += .4) for (let u = 6.9; u < S.l - .8; u += .4) g.box('ashlar', u, v, 0, u + .26, v + .26, .07, DARK);
  // Tower of rough grey stone that narrows upwards
  { const q = g.shift(4.1, 0, .35), H = 10.9, r = v => 2.45 - .95 * Math.pow(v / H, .8), ring = []; for (let i = 0; i <= 10; i++) ring.push([r(H * i / 10), H * i / 10]); q.lathe('ashlar', [[r(0), -1.5], ...ring, [1.35, H + .12], [0, H + .12]], 0, 0, 0, K.fine ? 28 : 14, DARK); if (K.fine) for (let v = .5; v < H; v += .5) q.lathe('ashlar', [[r(v), 0], [r(v) + .025, .02], [r(v) + .025, .06], [r(v), .08]], 0, v, 0, 28, lin('#6d685f', .5)); q.box('paint', -.62, 0, 1.6, .62, 2.35, 2.5, WHITE, 'bd'); q.rect('metal', -.52, .05, .52, 2.25, 2.51, lin('#5c5f62')); for (let v = .15; v < 2.2; v += .12) q.box('metal', -.52, v, 2.5, .52, v + .03, 2.525, lin('#77797b')); }
  // Yard over the shops and over the entrance, with a coping and a railing
  { const y = YARD + .02 - V0, up = [0, 1, 0], a = f.p(SLAB, y, 0), b = f.p(N.l, y, 0), e = f.p(SLAB, y, -UNDER - 2), i = g.p(5.71, y, 0), k = 10.11, j = [i[0] - N.d[0] * k, i[1], i[2] - N.d[1] * k], m = g.p(S.l, y, 0), o = g.p(S.l, y, -INNER - 2); const uv = q => q.map(p => [p[0] / 3, p[2] / 3]), Q = [a, b, i, e].map(p => p), T = [i, m, o, j]; B.poly('plaster', Q, uv(Q), TAR, up); B.poly('plaster', T, uv(T), TAR, up); }
  f.box('trim', out, top - .06, -.4, N.l, top + .06, .03, STONE, 'd'); g.box('trim', 0, top - .06, -.4, S.l, top + .06, .03, STONE, 'd'); for (let u = out; u < N.l - .1; u += 5.8) railing(f, u, Math.min(N.l - .1, u + 5.8), top + .05, -.2, -.18, 1.05, RAIL, .13); railing(g, .1, 2.6, top + .05, -.2, -.18, 1.05, RAIL, .13); for (let u = 6; u < S.l - .1; u += 5.5) railing(g, u, Math.min(S.l, u + 5.5), top + .05, -.2, -.18, 1.05, RAIL, .13);
  for (const u of [10.5, 21.2, 34.6, 43.8]) { K.rod(f, [u, top - 1, 0], [u, top - .9, .6], .025, 'iron', 6); f.lathe('iron', [[.2, 0], [.17, .1], [.07, .25], [0, .27]], u, top - 1.1, .68, 10, lin('#5d6462')); }
  // Parapet of the ramp: masonry towards the square, kerb and railing towards the street
  { const e = Frame.wall(B, EDGE[1][0], EDGE[1][1] - .8, EDGE[0][0], EDGE[0][1] - .8, V0), L = e.length, m = 16; for (let i = 0; i < m; i++) { const a = L * i / m, b = L * (i + 1) / m, X = u => mix(EDGE[1][0], EDGE[0][0], u / L), h = u => street(X(u)) - V0 + .1, foot = Math.min(h(b) - .4, W.ground(X(b), ramp(X(b)) - 1.6) - V0) - .6; B.poly('rubble', [e.p(a, foot, 0), e.p(b, foot, 0), e.p(b, h(b), 0), e.p(a, h(a), 0)], [[a, foot], [b, foot], [b, h(b)], [a, h(a)]], DARK, e.n); B.quad('slabs', e.p(a, h(a), 0), e.p(b, h(b), 0), e.p(b, h(b), -1.5), e.p(a, h(a), -1.5), a, 0, b, 1.5, STONE, [0, 1, 0]); const k = 24; for (let j = 0; j <= k; j++) { const u = a + (b - a) * j / k, r = j % 8 ? .009 : .02; e.box('iron', u - r, h(u), -.42, u + r, h(u) + .95, -.42 + r * 2, lin('#43413d'), 'td'); } for (const v of [.12, .95]) K.rod(e, [a, h(a) + v, -.41], [b, h(b) + v, -.41], .02, 'iron', 4); } }
  hall(B, K, R, W);
}
// Hall on the yard. Corners of its outline: north-east, south-east, south-west, north-west.
const HALL = [[-89.3, 215.9], [-84.5, 251.7], [-120.3, 256.5], [-125.1, 220.7]];
function hall(B, K, R, W) {
  const [NE, SE, SW, NW] = HALL, TOP = 6.6, EAVE = 4.45, RIDGE = 6.05, T = .45, near = K.fine;
  for (const [a, b] of [[NE, NW], [SW, SE]]) { const f = Frame.wall(B, ...a, ...b, YARD), L = f.length; f.box('ashlar', 0, -.8, -T, L, TOP, 0, STONE, 'd'); if (near) for (let i = 0; i < 130; i++) { const s = R(), u = (a === SW ? s * s : 1 - s * s * .9) * (L - 1.3), v = Math.floor(R() * 15) * .42; f.box('ashlar', u, v, 0, u + .7 + R() * .5, v + .4, .006, i % 3 ? DARK : lin('#9c9184', .4), 'btdlr'); } }
  for (const [a, b] of [[NW, SW], [SE, NE]]) {
    const f = Frame.wall(B, ...a, ...b, YARD).shift(0, 0, -.25), L = f.length, u0 = T, u1 = L - T, n = 16, s = (u1 - u0) / n, m = 8; f.box('paint', u0, -.8, -.3, u1, .5, .06, GREY, 'bd'); f.box('metal', u0, EAVE - .22, -.3, u1, EAVE, .3, lin('#3a3b3a'), 'b');
    for (let i = 0; i < n; i++) { const x = u0 + s * i, d = i === m; for (const [p, q] of [[.5, 2.5], [2.5, EAVE - .22]]) B.quad('pane', f.p(x, p, 0), f.p(x + s, p, 0), f.p(x + s, q, 0), f.p(x, q, 0), 0, 0, s, q - p, [1, 1, 1, R()], f.n); if (d) { f.box('paint', x, -.05, 0, x + s, 2.45, .09, lin('#6d7a86'), 'b'); f.box('paint', x + s / 2 - .015, 0, .09, x + s / 2 + .015, 2.4, .1, SHADE, 'b'); } }
    for (let i = 0; i <= n; i++) f.box('paint', u0 + s * i - .05, .5, -.02, u0 + s * i + .05, EAVE - .22, .1, WHITE, 'btd'); f.box('paint', u0, 2.45, -.02, u1, 2.54, .08, WHITE, 'b');
    // Roof falling from the ridge to the glass, with a strip of glass along the ridge
    const D = 18.05 - .25, e = .55, P = (u, w) => f.p(u, EAVE + (RIDGE - EAVE) * (e - w) / (D + e), w), k = -D + .9; B.quad('metal', P(u0, e), P(u1, e), P(u1, k), P(u0, k), 0, 0, L, D, COPPER); B.quad('glass', P(u0, k), P(u1, k), P(u1, -D), P(u0, -D), 0, 0, L, .9, [1, 1, 1, .5]); if (near) for (let u = u0 + .6; u < u1; u += .6) { const q = [P(u - .015, e), P(u + .015, e), P(u + .015, k), P(u - .015, k)].map(p => [p[0], p[1] + .03, p[2]]); B.quad('metal', ...q, 0, 0, .03, D, lin('#575a4f')); }
    // Parking bays marked on the asphalt beside the glass
    for (let u = 2; u < L - 1; u += 2.5) { const p = f.p(u, 0, 5), y = W.ground(p[0], p[2]) - YARD; f.box('paint', u - .05, y - .02, 1.6, u + .05, y + .012, 6, lin('#c9c8c2'), 'bflrd'); }
  }
  { const f = Frame.wall(B, ...NE, ...NW, YARD); for (const u of [8.5, 26]) { f.box('ashlar', u - 1.5, -.2, .5, u + 1.5, .22, 2.5, GREY, 'd'); f.box('paint', u - 1.1, .22, .8, u + 1.1, 1.75, 2.2, lin('#d6d6d1'), 'd'); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) f.box('metal', u - .98 + i * .5, .42 + j * .25, 2.2, u - .54 + i * .5, .55 + j * .25, 2.215, lin('#5a5c5c'), 'b'); }
    const BLUE = lin('#4f7fae'), u = 17.5; for (const s of [-.8, .8]) { K.rod(f, [u + s, 0, 1.4], [u + s, 3.4, 1.7], .05, 'metal', 6); K.rod(f, [u + s, 0, 3], [u + s, 3.2, 1.9], .04, 'metal', 6); } f.box('paint', u - .9, 2.9, 2.2, u + .9, 3.95, 2.25, BLUE, ''); f.box('iron', u - .22, 3.02, 2.25, u + .22, 3.05, 2.7, lin('#a5482f'), ''); }
  // Glass dome over the stairs of the car park, in front of the college
  { const o = [-100.6, YARD, 271], y = W.ground(o[0], o[2]), f = new Frame(B, [o[0], y, o[2]], [.991, 0, -.136], [.136, 0, .991]), n = 32, pt = (i, k, v) => { const a = -i / n * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); return f.p(x * 5 * k, v + .28 * x * x, z * 1.9 * k); }; for (let i = 0; i < n; i++) { B.quad('plaster', pt(i + 1, 1, -.4), pt(i, 1, -.4), pt(i, 1, .85), pt(i + 1, 1, .85), 0, 0, 1, 1.2, GREY); let l = [1.04, .87]; for (const [k, v] of [[1.04, .97], [.8, 1.3], [.5, 1.52], [.02, 1.62]]) { B.quad(l[1] < .9 ? 'paint' : 'pane', pt(i + 1, l[0], l[1]), pt(i, l[0], l[1]), pt(i, k, v), pt(i + 1, k, v), 0, 0, .5, .5, l[1] < .9 ? WHITE : [1, 1, 1, .4]); l = [k, v]; } } for (let x = -4; x <= 4; x++) W.disc(o[0] + x, o[2] - x * .136, 1.4); }
}
