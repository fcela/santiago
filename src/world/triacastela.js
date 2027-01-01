// Rúa de Triacastela above Avenida de Lugo: the white curved block with the motorcycle shop, the north side of the block beside the stairs, and the slope between the street and the avenue with its ivy,
// clipped shrubs, two flights of stairs, picnic table and waste containers, from pictures of 2019 to 2023 on Mapillary and the aerial picture of the IGN. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { evergreen } from './dressing.js';
import { random } from './houses.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, mix = (a, b, t) => a + (b - a) * t, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, times = (n, v) => Array(n).fill(v);
const PALE = '#dfdfdb', STONE = '#8f908e', FRAME = '#8f9294';
const T = {
  99016211: [[966.8, -233.2, 18, PALE, { g: 3.9, gc: STONE, gm: 'slabs', G: 'F.27:2.4#202426 F.72:2.6#202426', U: times(5, 'w2:1.6'), t: PALE, f: FRAME, n: [[.06, .95, 2.9, 3.75, '#1d1f20']] }],
    [963.5, -227.3, 0, PALE, { g: 3.9, gc: STONE, gm: 'slabs', G: 'D.3:1.2#3a3f42 W.72:1.3', U: times(5, 'w2:1.6'), t: PALE, f: FRAME }], [961.2, -221.4, 0, PALE, { g: 3.9, gc: STONE, gm: 'slabs', G: 'W.25:1.2 B.7:1.3', U: times(5, 'w2:1.5'), t: PALE, f: FRAME }]],
  99013097: [975.2, -211.1, 0, '#d3bfab', { g: 4.6, j: .7, gc: '#aeaaa2', G: 'F.12:3#2b2e30 W.34:1.4 W.5:1.4 W.66:1.4', U: times(4, 'w5:1.35'), f: '#e9e9e6', n: [[.01, .24, 2.9, 3.3, '#d8d5cf']] }]
};
// Upper and lower edge of the slope [z, x]; flights of stairs [foot, head, width]
const UP = [[-240, 980], [-233, 974.6], [-226, 970.6], [-219, 969], [-212, 968.5]], LOW = [[-240, 983.4], [-236, 981.6], [-231, 980], [-224, 979.2], [-212, 979.4]], STAIRS = [[[980.2, -220.3], [970.2, -218], 2.3], [[979.8, -213.6], [969.6, -213], 1.5]], BINS = [[988.3, -226.4, '#1f5a42'], [988.3, -228.7, '#d3b21f']], BELL = [988.3, -231.2];
const at = (l, z) => { for (let i = 1; i < l.length; i++) if (z <= l[i][0]) return mix(l[i - 1][1], l[i][1], Math.max(0, (z - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))); return l.at(-1)[1]; };
export function triacastelaSurface(fill) {
  const bed = (a, b) => { const z = Array.from({ length: 9 }, (_, i) => mix(a, b, i / 8)); fill([[...z.flatMap(v => [at(UP, v), v]), ...z.reverse().flatMap(v => [at(LOW, v), v])]], 'grass'); };
  fill([[982, -247, 989.4, -247, 989.7, -222, 990.6, -204, 984.6, -204, 984.4, -213, 982, -230]], 'slab');
  fill([[968, -212, 984.5, -212.5, 986.5, -222, 986.5, -238, 983, -240, 975, -233, 969, -220]], 'slab'); bed(-238.5, -221.8); fill([[970, -216.9, 980.8, -217.2, 980.8, -215, 970.6, -214.3]], 'grass');
}
export function planTriacastela(W) {
  planTerrace(W, T); W.city.bin = W.city.bin.filter(([x, z]) => Math.hypot(x - 978.9, z + 222.8) > 1);
  W.cuts.push({ fine: 8, b: [960, -243, 988, -211], f: (x, z, h) => { const u = at(UP, z), l = at(LOW, z), e = ease((z + 243) / 4); if (x < u) return h; const top = W.survey(u, z), low = Math.min(top, W.survey(984.5, z) + .15); return mix(h, x < l ? mix(top, low, ease((x - u) / (l - u))) : mix(low, h, ease((x - l - 2) / 5)), e); } });
  for (const [x, z] of [...BINS, BELL]) for (const s of [-.6, .6]) W.disc(x, z + s, .6); W.disc(980.9, -226.8, .9);
}
export function triacastela(B, K, W, c) {
  terrace(B, K, W, c, T); const R = random(99016211), g = (x, z) => W.ground(x, z), DARK = lin('#6c6a63'), IVY = ['#5f8a42', '#6f9a4c', '#557d3c', '#7ba352'];
  // Ivy: low overlapping clumps over the whole slope
  for (let z = -238; z < -222; z += .85) { const u = at(UP, z) + .5, l = at(LOW, z) - .4; for (let x = u + R() * .4; x < l; x += .95) { const X = x + (R() - .5) * .5, Z = z + (R() - .5) * .5; evergreen(B, X, g(X, Z) - .22, Z, .62 + R() * .25, .5 + R() * .25, lin(IVY[R() * 4 | 0])); } }
  for (const [x, z, r, h] of [[978.9, -216, 1.35, 1.9], [972.2, -215.6, 1.5, 2.1], [975.4, -216, .8, .9]]) evergreen(B, x, g(x, z) - .15, z, r, h, lin('#527a3c'));
  // Low stone kerb at the foot of the bed
  for (let z = -237; z < -222.2; z += 1.5) { const a = [at(LOW, z), z], b = [at(LOW, z + 1.5), z + 1.5], y = Math.min(g(...a), g(...b)), f = Frame.wall(B, ...b, ...a, y); f.box('rubble', 0, -.3, -.3, f.length + .02, .42, 0, lin('#8b877d', .4), ''); }
  for (const [p, q, w] of STAIRS) { const lo = g(p[0] + .4, p[1]), hi = g(q[0] - .5, q[1]), f = Frame.wall(B, ...p, ...q, lo), n = Math.max(5, Math.round((hi - lo) / .165)), run = Math.min(f.length * .8, n * .42); for (let i = 0; i < n; i++) f.box('trim', run * i / n, (hi - lo) * i / n - .5, -w / 2, i === n - 1 ? f.length + .4 : run * (i + 1) / n + .03, (hi - lo) * (i + 1) / n + .01, w / 2, lin('#85837c'), 'b');
    for (const s of [-1, 1]) for (let i = 0; i < n; i += 1) f.box('fine', run * i / n, (hi - lo) * i / n - .5, s * w / 2 - .1, run * (i + 1) / n, (hi - lo) * (i + 1) / n + .22, s * w / 2 + .1, DARK, ''); }
  { // Picnic table with its benches
    const f = Frame.wall(B, 980.5, -227.7, 981.1, -225.9, g(980.9, -226.8)), O = lin('#6b6150'); f.box('wood', 0, .7, -.36, 1.9, .76, .36, O, ''); for (const w of [-.72, .72]) f.box('wood', 0, .4, w - .14, 1.9, .45, w + .14, O, ''); for (const u of [.3, 1.55]) { f.box('wood', u, .3, -.8, u + .07, .38, .8, O, ''); for (const s of [-1, 1]) K.rod(f, [u + .035, 0, s * .6], [u + .035, .7, s * .22], .045, 'wood', 4, O); } }
  for (const [x, z, k] of BINS) { const f = Frame.wall(B, x, z + .95, x, z - .95, g(x, z)), C = lin(k), P = [[-.6, .16], [-.66, 1.15], [-.5, 1.42], [0, 1.55], [.5, 1.42], [.66, 1.15], [.6, .16]]; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]]; B.quad('paint', f.p(0, b[1], b[0]), f.p(1.9, b[1], b[0]), f.p(1.9, a[1], a[0]), f.p(0, a[1], a[0]), 0, 0, 1, 1, C); B.quad('paint', f.p(0, a[1], a[0]), f.p(1.9, a[1], a[0]), f.p(1.9, b[1], b[0]), f.p(0, b[1], b[0]), 0, 0, 1, 1, C); }
    for (const [u, d] of [[0, 0], [1.9, 1]]) { const Q = P.map(([w, v]) => f.p(u, v, w)); B.poly('paint', d ? Q.reverse() : Q, P, C, d ? f.t : f.t.map(v => -v)); } for (const u of [.15, 1.6]) { f.box('paint', u, 0, -.45, u + .15, .18, .45, lin('#1f2224'), ''); f.box('paint', u - .02, .62, .635, u + .17, .95, .655, lin('#d9d6d0'), ''); } f.box('paint', .4, 1.16, .5, 1.5, 1.3, .67, lin('#16191a'), ''); }
  { // Green glass bank: two rounded halves with a hole each
    const [x, z] = BELL, f = Frame.wall(B, x, z + .85, x, z - .85, g(x, z)), C = lin('#2f8a57'); for (const u of [.42, 1.26]) { const q = f.shift(u, 0, 0); q.lathe('paint', [[.5, .05], [.47, .5], [.44, 1.1], [.38, 1.45], [.22, 1.62], [0, 1.66]], 0, 0, 0, 14, C); q.box('paint', -.14, 1.1, .3, .14, 1.38, .455, lin('#123322'), ''); } f.box('paint', -.1, 0, -.5, 1.8, .14, .5, lin('#246b44'), ''); }
  if (K.ring) { const sign = (a, b, s, v, h, k, off) => { const f0 = Frame.wall(B, ...a, ...b, Math.min(g(...a), g(...b))), f = f0.n[0] > 0 ? f0 : Frame.wall(B, ...b, ...a, f0.o[1]); text(K, f, s, off, v, h, { w: .1, r: .02, c: lin(k) }); };
    sign([981.1, -249], [976, -244.5], 'LIBRERIA', 3.05, .36, '#e8e8e4', 3.4); sign([976, -244.5], [971.8, -240.3], 'PALACIOS', 3.02, .42, '#e8e8e4', 2.95); }
}
