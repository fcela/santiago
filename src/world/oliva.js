// The small raised square on Rúa da Oliveira with its old olive tree, from street pictures of February 2019 on Mapillary. The paving is level with the lane at the north-west and the street falls away below it:
// curved steps and a granite wall with a hand rail make up the difference. Levels: the terrace meets the lane, and five steps of 15.5 cm lead down where the map marks the stairs.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { twig } from './dressing.js';
import { random } from './houses.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, clamp = v => Math.max(0, Math.min(1, v));
const TOP = 265.15, MID = [419.9, -105.8], R0 = 6, TREAD = .3, RISE = .155, TREE = [418.3, -104.9], IRON = lin('#3c3f40'), PALE = lin('#aba08c', .4), WALL = lin('#a3967f', .6), SOIL = lin('#4d4234', .1);
// South edge of the terrace, from the steps to the corner of the white house
const EDGE = [[418.69, -98.72], [419.69, -98.51], [420.73, -98.01], [421.97, -97.68], [424.05, -97.2]], REST = [[420.26, -99.78], ...EDGE, [424.7, -105], [424.7, -111], [412.9, -112.6], [413.9, -107]];
const inside = (P, x, z) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; };
const off = (x, z) => { let m = 9; for (let i = 1; i < EDGE.length; i++) { const [a, b] = [EDGE[i - 1], EDGE[i]], d = [b[0] - a[0], b[1] - a[1]], t = clamp(((x - a[0]) * d[0] + (z - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)); m = Math.min(m, Math.hypot(x - a[0] - d[0] * t, z - a[1] - d[1] * t)); } return m; };
const street = x => 265.6 - clamp((x - 408) / 29) * 2.85, upper = (x, z) => Math.hypot(x - MID[0], z - MID[1]) < R0 || inside(REST, x, z);
export function planOliva(W) {
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 419, t[1] + 105.4) > .5); W.barriers = W.barriers.filter(q => Math.hypot(q.p[0] - 419.69, q.p[1] + 98.51) > .1 && Math.hypot(q.p[0] - 424.1, q.p[1] + 98.45) > .1);
  W.cuts.push({ fine: 10, b: [407, -114, 439, -89], f(x, z, h) {
    if (z > -97 + (x - 406.2) * .2229 + .6) return h; const r = Math.hypot(x - MID[0], z - MID[1]), k = clamp((x - 407.5) / 4) * clamp((438.5 - x) / 6) * clamp((z + 113) / 4), low = h + (street(x) - h) * k;
    if (!upper(x, z)) return Math.min(low, r < 7.4 ? TOP - .04 : 999); return off(x, z) < .85 || r > R0 - .8 && r < R0 && !inside(REST, x, z) ? Math.min(low, TOP - .1) : Math.max(low, TOP) ; } });
  W.floors.push((x, z) => { const r = Math.hypot(x - MID[0], z - MID[1]); if (upper(x, z)) return TOP; if (r < R0 + TREAD * 4 && z > -109 && x < 420) { const y = TOP - RISE * Math.ceil((r - R0) / TREAD); return y > street(x) ? y : null; } return null; });
  W.disc(...TREE, .75); for (let i = 1; i < EDGE.length; i++) for (let t = 0; t <= 1; t += .2) W.disc(EDGE[i - 1][0] + (EDGE[i][0] - EDGE[i - 1][0]) * t, EDGE[i - 1][1] + (EDGE[i][1] - EDGE[i - 1][1]) * t, .25);
}
export function oliva(B, K, W, c) {
  const R = random(1904), fine = K.fine !== false, up = [0, 1, 0], ring = (a, r, y) => [MID[0] + Math.cos(a) * r, y, MID[1] + Math.sin(a) * r];
  // Curved rim and treads; a tread is drawn only where it stands above the street
  const A1 = 3.55, N = fine ? 40 : 16; for (let i = 0; i < 5; i++) { const a0 = 1.5 + .27 * i / 4, r1 = R0 + TREAD * i, r0 = i ? r1 - TREAD : R0 - .5, y = TOP + .012 - RISE * i; for (let k = 0; k < N; k++) { const a = a0 + (A1 - a0) * k / N, b = a0 + (A1 - a0) * (k + 1) / N, m = (a + b) / 2, e = ring(m, r1, 0); if (i && y < street(e[0]) - .02) continue; const l = (b - a) * r1; if (!i) B.quad('slabs', ring(a, R0 - .95, y - .004), ring(b, R0 - .95, y - .004), ring(b, r0, y - .004), ring(a, r0, y - .004), 0, 0, l, .45, PALE, up);
    B.quad('trim', ring(a, r0, y), ring(b, r0, y), ring(b, r1, y), ring(a, r1, y), 0, 0, l, r1 - r0, PALE, up); B.quad('trim', ring(b, r1, y - .5), ring(a, r1, y - .5), ring(a, r1, y), ring(b, r1, y), 0, 0, l, .5, PALE, [Math.cos(m), 0, Math.sin(m)]); } }
  // Wall beside the steps and along the street, with a broad coping
  const side = [[420.26, -99.78], EDGE[0]]; for (const [p, q, d] of [[...side, .9], ...EDGE.slice(1).map((q, i) => [EDGE[i], q, 1.05])]) { const f = Frame.wall(B, ...p, ...q, TOP), L = f.length; f.rect('ashlar', 0, -2.2, L, -.2, .0, WALL); f.box('trim', 0, -.22, -d, L, .02, .04, PALE, ''); }
  { const f = Frame.wall(B, ...EDGE[3], ...EDGE[4], TOP), L = f.length; f.box('paint', L - 1.15, -1.1, 0, L - .15, -.28, .03, lin('#23282a'), ''); }
  // Hand rail: down the side of the steps, then along the wall, set back from its edge
  { const P = [[418.62, -98.98, street(418.6)], [420.1, -99.5, TOP], [421.5, -98.75, TOP], [423.75, -98.25, TOP]]; P.forEach(([x, z, y], i) => { const a = [x, y, z], b = [x, y + .95, z]; rod(a, b); if (i) rod([P[i - 1][0], P[i - 1][2] + .95, P[i - 1][1]], b); }); }
  function rod(a, b) { const f = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]); K.rod(f, a, b, .022, 'iron', 6, IRON); }
  // Earth pit and olive tree: a wide, furrowed trunk that divides at head height, and a round grey-green crown
  const [x, z] = TREE, y = TOP, pit = [[-1.25, -1.25], [-1.25, 1.25], [1.25, 1.25], [1.25, -1.25]].map(([u, v]) => [x + u * .97 - v * .24, y + .02, z + u * .24 + v * .97]); B.quad('paint', ...pit, 0, 0, 2.5, 2.5, SOIL, up);
  const BARK = lin('#6f6350', .9), n = fine ? 40 : 12, loft = (C0, r0, twist) => {
    const m = fine ? 5 : 1, C = [], rs = []; C0.forEach((p, i) => { const q = C0[i + 1]; for (let k = 0; k < (q ? m : 1); k++) { const t = k / m; C.push(q ? p.map((v, j) => v + (q[j] - v) * t) : p); rs.push(q ? r0[i] + (r0[i + 1] - r0[i]) * t : r0[i]); } }); twist /= m;
    const P = [], T = []; C.forEach((p, i) => { const r = rs[i]; P.push(Array.from({ length: n + 1 }, (_, k) => { const a = -k / n * Math.PI * 2, h = i / m, w = r * (1 + .17 * Math.sin(a * 3 + i * twist) + .1 * Math.sin(a * 5 - i * twist * 1.7) + .07 * Math.sin(a * 3 - h * 2.1) * Math.sin(h * 3.3 + 1) - .09 * Math.abs(Math.sin(a * 6.5 + i * twist * 1.4 + .6 * Math.sin(h * 2.3))) + .035 * Math.sin(a * 17 + h * 5) * Math.sin(h * 7 + a * 2)); return [p[0] + Math.cos(a) * w, p[1], p[2] + Math.sin(a) * w]; })); T.push(Array.from({ length: n + 1 }, (_, k) => [k / n * r * 6, p[1]])); }); B.grid('plaster', P, T, BARK, true); };
  const at = (u, v, w) => [x + u, y + v, z + w]; loft([at(0, -.1, 0), at(0, .12, 0), at(-.06, .5, .02), at(-.08, .95, .05), at(.04, 1.35, .05), at(.14, 1.7, .05), at(.14, 1.95, .05)], [1.05, .78, .58, .5, .6, .62, .25], .35);
  const limbs = [[1.5, 3.9, .5], [-1.4, 3.8, .6], [.3, 4.3, -1.4], [-.3, 4, 1.5], [.1, 4.9, .1]]; for (const [u, v, w] of limbs) { const a = at(.14 + u * .12, 1.45, .05 + w * .12), m = at(u * .55, 2.5, w * .55), e = at(u, v, w); loft([a, m.map((q, i) => (q + a[i]) / 2), m, e.map((q, i) => (q + m[i]) / 2), e], [.3, .25, .19, .13, .07], .5); for (let k = 0; k < 4; k++) { const d = at(u * 1.5 + (R() - .5) * 1.8, v + .2 + R() * 1.1, w * 1.5 + (R() - .5) * 1.8); K.rod(new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]), e, d, .035, 'plaster', 5, BARK); } }
  // The leaf picture is green; these factors turn it into the grey-green of olive leaves
  const LEAF = [.75, .95, 1.15, .6, 1.35].map(k => [1.75 * k, 1.05 * k, 2.9 * k, 0]), blobs = [[0, 4.9, 0, 1.9], ...Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, k = i % 3; return [Math.cos(a) * (2.55 - k * .35), 3.35 + k * .95 + R() * .3, Math.sin(a) * (2.55 - k * .35), 1.25 + R() * .3]; })];
  for (const [u, v, w, r] of blobs) for (let i = Math.round((fine ? 760 : 130) * r * r / 1.6); i--;) { const a = R() * 6.283, s = 2 * R() - 1, q = Math.sqrt(1 - s * s), d = [q * Math.cos(a), s, q * Math.sin(a)], k = r * (.55 + R() * .5), p = at(u + d[0] * k, v + d[1] * k * .85, w + d[2] * k), t = [-d[2], 0, d[0]], l = Math.hypot(...t) || 1; twig(B, p, t.map(g => g / l), up, d, LEAF[R() * 5 | 0], R, (fine ? .1 : .26) + R() * .07); }
}
