// Retaining wall between Rúa da Virxe da Cerca and the terrace of the market with Rúa de Tras San Fiz de Solovio, from street pictures of 2019 to 2026 on Mapillary and the aerial picture of IGN:
// rough granite blocks over a smooth plinth, plants growing from the joints, a cornice with a cast-iron railing between stone piers along the market, the corbelled stone stair
// at the crossing and the glass roofs over the terrace. The height, about 7.5 m beside the market, is scaled from people standing at its foot.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { twig } from './dressing.js';
import { random, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RUBBLE = lin('#a9a8a2', .6), PLINTH = lin('#77756f', .9), PIER = lin('#8c8981', .25), IRON = lin('#23282a'), STEEL = lin('#a9b2b0'), PANEL = lin('#d5d6cc'), ICE = [.62, .8, .78, .5], DARK = lin('#1f2020');
const GREENS = ['#a8a05e', '#c9a862', '#d6a468', '#8f9456', '#cf9560', '#b8a866', '#dcb47c'].map(h => lin(h)), GOLD = ['#a8993f', '#8f9a42', '#b08a3c', '#768c3e'].map(h => lin(h));
// Line of the wall from south to north; u is positive on the upper side
const LINE = [[353, 207], [365, 156], [372.4, 126.4], [383.7, 82.5], [387.3, 68.6], [389.4, 60], [397.1, 30.3]], SEG = []; let LEN = 0;
for (let i = 1; i < LINE.length; i++) { const [a, b] = [LINE[i - 1], LINE[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); SEG.push({ a, b, d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], l, s: LEN }); LEN += l; }
const at = (s, u) => { const g = SEG.findLast(g => s >= g.s) || SEG[0], t = s - g.s; return [g.a[0] + g.d[0] * t + g.d[1] * u, g.a[1] + g.d[1] * t - g.d[0] * u]; };
const along = (x, z) => { let m = 1e9, r = null; for (const g of SEG) { const X = x - g.a[0], Z = z - g.a[1], t = Math.max(0, Math.min(g.l, X * g.d[0] + Z * g.d[1])), px = X - g.d[0] * t, pz = Z - g.d[1] * t, q = Math.hypot(px, pz); if (q < m) { m = q; r = [g.s + t, Math.sign(X * g.d[1] - Z * g.d[0]) * q]; } } return r; };
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, share = s => Math.min(smooth(s / 42), smooth((LEN - s) / 4));
const JUMP = .95, BACK = 2.7, TERRACE = 266.06, MARKET = 117, LEVELS = [[207, 260.9], [190, 261.4], [170, 262.6], [145, 264.8], [112, TERRACE], [20, TERRACE]];
// Level of the street across its width, and of the terrace and upper street along the wall
const low = (W, s) => W.survey(...at(s, -10.5)), high = s => { const z = at(s, 0)[1], i = Math.max(1, LEVELS.findIndex(l => z >= l[0])), [a, b] = [LEVELS[i - 1], LEVELS[i] || LEVELS.at(-1)]; return a[1] + (b[1] - a[1]) * Math.min(1, (a[0] - z) / (a[0] - b[0])); };
export function cutEnsinanza(W) {
  W.barriers = W.barriers.filter(b => !(b.k === 'retaining_wall' && Math.hypot(b.p[0] - LINE[0][0], b.p[1] - LINE[0][1]) < 2));
  W.city.steps = W.city.steps.filter(q => !(q[0][0] > 379 && q[0][0] < 390 && q[0][1] > 70 && q[0][1] < 81));
  W.cuts.push({ fine: 8, b: [336, 22, 412, 216], f(x, z, h) { const [s, u] = along(x, z); if (u < -11 || u > 40) return h; const k = share(s); if (k <= 0) return h; if (u < JUMP) { const w = u < -9 ? (u + 11) / 2 : 1; return h + (low(W, s) + (u + 10.5) * .015 - h) * k * w; }
    const H = high(s), to = u < 6 ? H : Math.max(h, H - Math.max(0, u - 7) * (z < MARKET ? 0 : .22)); return h + (to - h) * k; } });
  W.floors.push((x, z) => { if (x < 336 || x > 412 || z < 22 || z > 216) return null; const [s, u] = along(x, z); return u > .1 && u < BACK && s > 1 && s < LEN - 1 ? W.survey(x, z) + (high(s) - W.survey(x, z)) * share(s) : null; });
  for (let s = 0; s < LEN; s += .35) W.disc(...at(s, .05), .3);
  // Lamps stand on tall poles against the wall; the lines of the roadway are those of the map, drawn whole
  W.city.lamp = W.city.lamp.filter(([x, z]) => !(x > 352 && x < 390 && z > 50 && z < 212 && Math.abs(along(x, z)[1]) < 3.5));
  for (const l of W.city.paint) if (l[0] > 350 && l[0] < 448 && l[1] > -72 && l[1] < 212 && along(l[0], l[1])[1] < 0) { l.all = 1; if (l.length === 8 && l[0] === l[6] && l[1] === l[7]) l.line = 1; }
  for (const o of [-3.3, 3.3]) { const e = []; for (const [x, z] of [[360.1, 200.4], [364.76, 182.8], [369.2, 165.5], [371.3, 157.1], [377, 134.3], [382.5, 112.3], [386.9, 94.6], [390.6, 81.5]]) e.push(x + .97 * o, z + .25 * o); e.all = 1; W.city.paint.push(e); }
}
export function ensinanza(B, K, W, c) {
  K.c = c; const fine = K.fine, foot = s => W.ground(...at(s, -.3)), top = s => { const y = W.survey(...at(s, BACK)); return y + (high(s) - y) * share(s); }, q = (s, u, h) => { const [x, z] = at(s, u); return [x, h, z]; }, R = random(1207), UP = [0, 1, 0];
  const market = s => at(s, 0)[1] < MARKET;
  for (const g of SEG) { const n = Math.ceil(g.l / 2), out = [-g.d[1], 0, g.d[0]], back = [g.d[1], 0, -g.d[0]]; for (let i = 0; i < n; i++) { const s = g.s + g.l * i / n + .001, e = g.s + g.l * (i + 1) / n - .001, f0 = foot(s) - .4, f1 = foot(e) - .4, t0 = top(s), t1 = top(e), M = market((s + e) / 2), P = M ? 0 : .95, p0 = t0 + P, p1 = t1 + P, k = .62, b0 = Math.min(p0 - .1, f0 + 1.5), b1 = Math.min(p1 - .1, f1 + 1.5);
    // The foot of the wall stands 25 cm further out than its head
    B.quad('rubble', q(s, -.45, f0), q(e, -.45, f1), q(e, -.2, p1), q(s, -.2, p0), s * k, 0, e * k, (p0 - f0) * k, RUBBLE, out);
    B.quad('ashlar', q(s, -.56, f0), q(e, -.56, f1), q(e, -.56, b1), q(s, -.56, b0), s, 0, e, 1.5, PLINTH, out); B.quad('ashlar', q(s, -.56, b0), q(e, -.56, b1), q(e, -.3, b1 + .08), q(s, -.3, b0 + .08), s, 0, e, .3, PLINTH, UP);
    // Coping: two mouldings on the side of the street
    for (const [a, v0, v1] of [[.34, -.2, .04], [.26, -.42, -.2]]) { B.quad('trim', q(s, -.2 - a, p0 + v0), q(e, -.2 - a, p1 + v0), q(e, -.2 - a, p1 + v1), q(s, -.2 - a, p0 + v1), s, 0, e, v1 - v0, c, out); B.quad('trim', q(e, -.2 - a, p1 + v0), q(s, -.2 - a, p0 + v0), q(s, -.2, p0 + v0), q(e, -.2, p1 + v0), s, 0, e, a, c, [0, -1, 0]); }
    B.quad('slabs', q(s, -.54, p0 + .04), q(e, -.54, p1 + .04), q(e, .3, p1 + .04), q(s, .3, p0 + .04), s, 0, e, .84, c, UP); if (!M) B.quad('ashlar', q(e, .28, t1 - .1), q(s, .28, t0 - .1), q(s, .28, p0 + .04), q(e, .28, p1 + .04), s, 0, e, 1, c, back);
    B.quad('slabs', q(s, .2, t0 + .02), q(e, .2, t1 + .02), q(e, BACK + .3, t1 + .03), q(s, BACK + .3, t0 + .03), s, 0, e, 2.8, c, UP);
    // Plants: clumps in the joints, denser and browner towards the top and in the southern half
    const H = p0 - f0 - 1.9; if (H > .6) { const clumps = Math.round((e - s) * H * (M ? 1.5 : 2.6) * (fine ? 1 : .5)); for (let j = 0; j < clumps; j++) { const r = Math.pow(R(), M ? 1.25 : 1.9), a = s + R() * (e - s), v = p0 - .5 - r * H; if (M && inStair(a, v - p0)) continue; if (Math.sin(a * .41) * Math.cos(a * .17 + v * .5) + R() * 1.5 < .3) continue; clump(a, v, p0, f0, .1 + R() * R() * (M ? .34 : .5), GREENS, t => t[0]); } } } }
  function inStair(s, v) { const u = s - SEG[3].s; return u > -.4 && u < 14.4 && v > -4; }
  function clump(s, v, p0, f0, r, C) { const n = Math.ceil((fine ? 70 : 20) * r + 2), g = SEG.findLast(g => s >= g.s) || SEG[0], out = [-g.d[1], .25, g.d[0]], t = [g.d[0], 0, g.d[1]]; for (let i = 0; i < n; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * r, y = v + Math.sin(a) * d * 1.2 - d * .5, u = -.24 - .25 * (p0 - y) / (p0 - f0) - R() * r * .5; twig(B, q(s + Math.cos(a) * d, u, y), t, UP, out, C[R() * C.length | 0], R, (fine ? .07 : .12) + R() * .09); } }
  // North end of the wall: its return towards the market
  { const s = LEN - 4, f = Frame.wall(B, ...at(LEN - .2, -.3), ...at(LEN - .2, 5.4), TERRACE); f.rect('ashlar', 0, -7, f.length, .04, 0, c); for (let u = 0; u < f.length; u += .14) f.box('iron', u - .01, .1, -.2, u + .01, 1.05, -.18, IRON, ''); for (const v of [.1, 1.05]) f.box('iron', 0, v, -.21, f.length, v + .035, -.17, IRON, ''); }
  const line = i => { const g = SEG[i], f = Frame.wall(B, ...g.a, ...g.b, TERRACE); f.len = g.l; return f; }, south = line(2), stairs = line(3), mid = line(4), north = line(5);
  const from = south.len - 32.6;
  // Cast-iron railing between piers with urns
  const pier = (f, u) => { f.box('trim', u - .28, -.05, -.3, u + .28, 1.22, .3, c, ''); f.box('trim', u - .36, 1.22, -.38, u + .36, 1.36, .38, c, ''); f.box('trim', u - .34, -.05, -.36, u + .34, .16, .36, c, ''); if (fine) f.box('trim', u - .17, .3, .3, u + .17, 1.05, .32, c, ''); f.lathe('iron', [[.16, 1.36], [.16, 1.42], [.05, 1.48], [.05, 1.56], [.18, 1.68], [.2, 1.84], [.15, 1.92], [.24, 2], [.22, 2.02], [0, 1.98]], u, 0, 0, fine ? 12 : 7, IRON); };
  const rail = (f, a, b) => { for (const v of [.06, .98]) f.box('iron', a, v, -.03, b, v + .045, .03, IRON, ''); const n = Math.max(1, Math.round((b - a) / 2)), D = (b - a) / n; for (let i = 1; i < n; i++) { f.box('iron', a + D * i - .035, 0, -.035, a + D * i + .035, 1.12, .035, IRON, ''); K.rod(f, [a + D * i, 1.12, 0], [a + D * i, 1.2, 0], .045, 'iron', 6, IRON); }
    const m = Math.max(1, Math.round((b - a) / .44)), d = (b - a) / m, ring = (u, v, r, N) => { for (let k = 0; k < N; k++) { const p = k / N * 6.283, t = (k + 1) / N * 6.283; K.rod(f, [u + Math.cos(p) * r, v + Math.sin(p) * r, 0], [u + Math.cos(t) * r, v + Math.sin(t) * r, 0], .011, 'iron', 3, IRON); } };
    for (let i = 0; i < m; i++) { const u = a + d * (i + .5); if (fine) { ring(u, .31, .2, 9); ring(u, .74, .2, 9); ring(u, .31, .09, 6); ring(u, .74, .09, 6); } else for (const k of [-.11, 0, .11]) f.box('iron', u + k - .012, .1, -.012, u + k + .012, .98, .012, IRON, ''); f.box('iron', a + d * i - .01, .1, -.012, a + d * i + .01, .98, .012, IRON, ''); } };
  const fence = (f, a, b, step = 6.2) => { const n = Math.max(1, Math.round((b - a) / step)), D = (b - a) / n; for (let i = 0; i <= n; i++) pier(f, a + D * i); for (let i = 0; i < n; i++) rail(f, a + D * i + .28, a + D * (i + 1) - .28); };
  fence(south, from, south.len - .3); fence(mid, .3, mid.len); fence(north, 6.2, north.len - .5); rail(north, 0, 5.9);
  // Frieze of openings with curved brackets beside the stair
  const bracket = (f, u0, u1, v, d, h, w0 = 0, m = 'trim') => { const N = fine ? 8 : 4, P = []; for (let k = 0; k <= N; k++) { const a = k / N * Math.PI / 2; P.push([w0 + d * (.52 + .48 * Math.cos(a)), v - h * .5 * Math.sin(a)]); } for (let k = 0; k <= N; k++) { const a = k / N * Math.PI / 2; P.push([w0 + d * .52 * Math.cos(a), v - h * (.5 + .5 * Math.sin(a))]); }
    for (let k = 1; k < P.length; k++) { const [a, b] = [P[k - 1], P[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; B.quad(m, f.p(u0, b[1], b[0]), f.p(u1, b[1], b[0]), f.p(u1, a[1], a[0]), f.p(u0, a[1], a[0]), u0, k * .1, u1, k * .1 + .1, c, f.n.map((x, i) => x * (a[1] - b[1]) / l + (i === 1 ? -(a[0] - b[0]) / l : 0))); }
    const S = [[w0, v], ...P]; for (const [u, s] of [[u0, -1], [u1, 1]]) { const Q = S.map(([w, y]) => [f.p(u, y, w), [w, y]]); if (s > 0) Q.reverse(); B.poly(m, Q.map(k => k[0]), Q.map(k => k[1]), c, f.t.map(x => x * s)); } };
  const frieze = (f, a, n) => { const D = 1.26, hs = Array.from({ length: n }, (_, i) => ({ u: a + D * i + .36, v: -1.2, w: .62, h: .78 })); wall(f, 'ashlar', a, a + D * n, -1.45, -.3, hs, c, { depth: .42 }); for (const h of hs) { f.box('trim', h.u, h.v, -.4, h.u + .3, h.v + h.h, -.2, c, ''); bracket(f, h.u + .02, h.u + .28, h.v + h.h, .2, .62, -.2); } f.box('trim', a, -1.56, -.1, a + D * n, -1.45, .06, c, ''); f.box('ashlar', a - .02, -1.5, -.4, a, -.3, 0, c, ''); f.box('ashlar', a + D * n, -1.5, -.4, a + D * n + .02, -.3, 0, c, ''); };
  frieze(south.shift(0, 0, .5), south.len - 9.4, 7); frieze(mid.shift(0, 0, .5), .5, 5);
  // Stone piers that divide the wall
  for (const [f, u, w] of [[south, south.len - 11.3, .5], [south, south.len - 20.5, 1], [mid, 7.1, .5], [north, 9, .6]]) { const p = f.p(u, 0, .6), y = W.ground(p[0], p[2]) - TERRACE; f.box('ashlar', u - w / 2, y, .2, u + w / 2, -.4, .52, PIER, ''); }
  // Banners hung on the wall
  for (const [f, u] of [[south, south.len - 20.5], [south, south.len - 31], [north, 4]]) { f.box('paint', u - .38, -5.2, .56, u + .38, -1.7, .58, lin('#dddcd8'), ''); f.box('paint', u - .24, -2.6, .58, u + .24, -2.42, .583, lin('#a3467c'), ''); f.box('paint', u - .2, -4.1, .58, u + .2, -3.2, .583, lin('#8f4a3a'), ''); f.box('paint', u - .3, -4.9, .58, u + .3, -4.78, .583, lin('#a3467c'), ''); K.rod(f, [u - .42, -1.68, .57], [u + .42, -1.68, .57], .02, 'metal', 5, STEEL); }
  stair(stairs); roofs(); for (const s of [SEG[3].s - .6, SEG[1].s + 9, SEG[0].s + 27]) pole(s);
  // Two flights that come down from a platform to landings at both ends, all carried on brackets
  function stair(f) {
    const D = 1.75, Z0 = .2, T = .42, L = [[.5, 3.1, -1.75, -1.75], [3.1, 5.9, -1.75, 0], [5.9, 8.3, 0, 0], [8.3, 11.1, 0, -1.75], [11.1, 13.7, -1.75, -1.75]];
    const slab = (F, u0, u1, a, b, v0, v1, w0, w1, m = 'trim') => { const P = (u, v, w) => F.p(u, (u === u0 ? a : b) + v, w), tilt = Math.hypot(u1 - u0, b - a), N = F.t.map((x, i) => -x * (b - a) / tilt + (i === 1 ? (u1 - u0) / tilt : 0));
      B.quad(m, P(u0, v0, w1), P(u1, v0, w1), P(u1, v1, w1), P(u0, v1, w1), u0, v0, u1, v1, c, F.n); B.quad(m, P(u1, v0, w0), P(u0, v0, w0), P(u0, v1, w0), P(u1, v1, w0), u0, v0, u1, v1, c, F.n.map(x => -x)); B.quad(m, P(u0, v1, w1), P(u1, v1, w1), P(u1, v1, w0), P(u0, v1, w0), u0, 0, u1, w1 - w0, c, N); B.quad(m, P(u0, v0, w0), P(u1, v0, w0), P(u1, v0, w1), P(u0, v0, w1), u0, 0, u1, w1 - w0, c, N.map(x => -x));
      B.quad(m, P(u0, v0, w0), P(u0, v0, w1), P(u0, v1, w1), P(u0, v1, w0), w0, v0, w1, v1, c, F.t.map(x => -x)); B.quad(m, P(u1, v0, w1), P(u1, v0, w0), P(u1, v1, w0), P(u1, v1, w1), w0, v0, w1, v1, c, F.t); };
    const SHAPE = [[.075, 0], [.075, .08], [.045, .12], [.095, .28], [.1, .36], [.04, .44], [.095, .54], [.085, .64], [.045, .74], [.075, .78], [.075, .84]];
    const parapet = (F, u0, u1, a, b, w) => { slab(F, u0, u1, a, b, -.02, .1, w - .13, w + .13); slab(F, u0, u1, a, b, .92, 1.06, w - .16, w + .16); const n = Math.max(1, Math.round((u1 - u0) / .27)); for (let i = 0; i < n; i++) { const t = (i + .5) / n; F.lathe('trim', SHAPE.map(([r, v]) => [r, v + .09 + a + (b - a) * t]), u0 + (u1 - u0) * t, 0, w, fine ? 9 : 5, c); } };
    for (const [u0, u1, a, b] of L) { slab(f, u0, u1, a, b, -T, 0, Z0, D); parapet(f, u0, u1, a, b, D - .15); if (a !== b) { const n = 10, d = (u1 - u0) / n, h = (b - a) / n; for (let i = 0; i < n; i++) { const v = a + h * (b > a ? i + 1 : i); f.box('trim', u0 + d * i, v - .3, Z0, u0 + d * (i + 1), v, D - .3, c, 'b'); } } }
    for (const [u, s] of [[.5, 1], [13.7, -1]]) { const F = new Frame(B, f.p(u, 0, 0), f.n, f.t.map(x => -x * s)); parapet(F, Z0, D - .28, -1.75, -1.75, -.13); }
    for (const u of [5.9, 8.3]) { f.box('trim', u - .2, -.05, D - .36, u + .2, 1.3, D + .05, c, ''); f.box('trim', u - .25, 1.3, D - .41, u + .25, 1.4, D + .1, c, ''); }
    for (const [u, v] of [[.75, -1.75], [1.75, -1.75], [2.75, -1.75], [6.15, 0], [6.85, 0], [7.55, 0], [8.25, 0], [11.45, -1.75], [13.1, -1.75]]) bracket(f, u - .26, u + .26, v - T, D - .3, 1.5, Z0);
    // Dressed stone below the landings, and a shrub that grows over the wall under the southern flight
    for (const [a, b] of [[.4, 3.3], [11, 13.4]]) { const p = f.p(a, 0, .8), y = W.ground(p[0], p[2]) - TERRACE; f.box('ashlar', a, y, .1, b, -2.2, .5, PIER, 'b'); }
    for (let i = 0; i < (fine ? 900 : 260); i++) { const t = R(), w = .35 + .8 * Math.sin(Math.PI * Math.min(1, t * 1.15 + .1)), u = 4.9 + (R() * 2 - 1) * w, v = -1.7 - t * 3.6; twig(B, f.p(u, v, .45 + R() * .5 * w), f.t, UP, [f.n[0], .3, f.n[2]], GOLD[R() * 4 | 0], R, (fine ? .1 : .17) + R() * .09); }
  }
  // Glass roofs on steel posts between the market and the railing: level over the terrace and sloping down over the railing
  function roofs() {
    const glass = (f, a, b) => { const n = Math.max(1, Math.round((b - a) / 3.3)), D = (b - a) / n, X = [[-5.1, 3.95], [-1.5, 4.05], [.45, 3.3]]; for (let k = 1; k < 3; k++) { const [p, r] = [X[k - 1], X[k]], l = Math.hypot(r[0] - p[0], r[1] - p[1]), N = f.n.map((x, i) => x * (p[1] - r[1]) / l + (i === 1 ? (r[0] - p[0]) / l : 0)); for (const s of [1, -1]) { const Q = [f.p(a, r[1] + s * .01, r[0]), f.p(b, r[1] + s * .01, r[0]), f.p(b, p[1] + s * .01, p[0]), f.p(a, p[1] + s * .01, p[0])]; if (s < 0) Q.reverse(); B.poly('clear', Q, [[0, 0], [b - a, 0], [b - a, l], [0, l]], ICE, N.map(x => x * s)); } for (let u = a; u <= b + .01; u += (b - a) / Math.round((b - a) / 1.1)) K.rod(f, [u, p[1] + .04, p[0]], [u, r[1] + .04, r[0]], .028, 'metal', 4, STEEL); }
      for (const [w, v] of X) f.box('metal', a, v - .1, w - .04, b, v - .02, w + .04, STEEL, ''); for (let i = 0; i <= n; i++) { const u = a + D * i; for (const w of [-1.5]) f.box('metal', u - .05, 0, w - .05, u + .05, 3.95, w + .05, STEEL, ''); if (i < n) f.box('paint', u + .12, .05, -1.95, u + D - .12, 2.75, -1.88, PANEL, ''); } };
    glass(south, from + .5, south.len - .5); glass(mid, 1.4, mid.len); glass(north, 0, north.len - 3.4);
  }
  // Lamp on a tall pole against the wall, with a flat head on a curved arm
  function pole(s) { const g = SEG.findLast(g => s >= g.s), f = Frame.wall(B, ...g.a, ...g.b, foot(s)), u = s - g.s, h = 9.6, G = lin('#7f8784'); K.rod(f, [u, 0, .75], [u, h - 1, .75], .065, 'metal', 8, G); let p = [u, h - 1, .75]; for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2, r = [u, h - 1 + Math.sin(a), .75 + (1 - Math.cos(a)) * 1.5]; K.rod(f, p, r, .05, 'metal', 6, G); p = r; } f.box('metal', u - .16, h - .07, 2.1, u + .16, h + .07, 2.95, G, ''); f.box('display', u - .1, h - .08, 2.3, u + .1, h - .07, 2.9, [.9, .88, .8, 0], ''); }
}
