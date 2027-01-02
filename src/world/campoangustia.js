// Rúa do Campo da Angustia: the raised square behind its wall of squared granite, the bare rubble gable opposite and the small plastered houses on both sides,
// from street pictures of June 2015 and September 2024 on Mapillary. Houses whose ground floor cannot be made out in them are not described here. Rows as in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#dedcd5', GREEN = '#25443a', DARK = '#2b2c2b', SASH = '#e9e8e3', plain = { gm: 'plaster', m: 'plaster', t: 's', f: SASH, s: 1 };
const T = {
  // Houses above the square, seen from it: west end on the left
  97230322: [792.8, -206.8, 0, '#c9a196', { ...plain, g: 2.9, gc: '#c9a196', G: `D.17:1${DARK} D.5:1${GREEN} D.83:1${DARK}`, U: ['r3:.95', 'r3:.95'], p: [.5, '#8f8a80', 'ashlar'] }],
  97230329: [797.6, -208.8, 0, '#cfcec6', { ...plain, g: 3, gc: '#cfcec6', G: 'D.28:1#e0ded6 W.72:.85', U: ['w2:.9', 'w2:.9'], p: [.9, '#c8bda3'] }],
  97230251: [801.2, -210.3, 0, WHITE, { ...plain, g: 3.1, gc: WHITE, G: 'W.3:.75 W.72:.85', U: ['w2:.8'], p: [.9, '#cdbf9f'] }],
  97248556: [805.2, -212, 0, WHITE, { ...plain, g: 3.3, gc: WHITE, G: 'W.2:.85 D.66:1.5#4a2c22', U: ['w2:1.2'], p: [.9, '#cdbf9f'] }],
  // Row below the road, seen from the road: east end on the left
  96960067: [[792.4, -188.2, 0, WHITE, { ...plain, g: 3.1, gc: WHITE, G: `W.2:.8 D.68:1.5#4a3524`, U: ['w2:.95'], a: [[.42, .94, 0, 2.9, '#8f7f63', 'ashlar']] }], [799, -182.4, 0, '#8b8474', { g: 3, gm: 'rubble', m: 'rubble', gc: '#8b8474', G: '', U: ['0'], f: SASH }]],
  96960010: [788, -185, 0, '#d3d2cc', { ...plain, g: 3.1, gc: '#d3d2cc', G: `B.17:.95 D.53:1.1#4a3524 W.84:.75`, U: ['w3:.9', 'w3:.9'] }],
  96960088: [783.4, -181.7, 0, WHITE, { ...plain, g: 3, gc: WHITE, G: `D.12:1#3b2f26 D.42:1#4a3524 W.78:.9`, U: ['w3:.85', 'w3:.85'] }],
  1235720244: [779.2, -178.6, 0, WHITE, { ...plain, g: 3, gc: WHITE, G: `D.28:1${DARK} W.72:.85`, U: ['w2:.85', 'w2:.85'] }],
  96960070: [774.8, -175.5, 6.9, WHITE, { ...plain, g: 3.5, gc: '#d2d0c8', G: 'D.17:1.7#262c38 W.55:1.25 D.87:1#262c38', U: ['w2:1.15'], at: [[.27, .74]] }],
  96960020: [770.6, -172.5, 0, WHITE, { ...plain, g: 2.5, gc: WHITE, G: 'W.62:.5', U: ['w1:.8'], at: [[.42]], f: '#6a4c38', e: [[.3, .55, 0, 0, '#a4957a', -.3, .12, 'ashlar', .02]] }]
};
// Wall [x, z, level of the square behind it], from the east end, where the square meets the road, to the west end
const WALL = [[819.2, -212.6, 286.95], [806, -204.35, 287.55], [797, -198.7, 287.9], [788.2, -193.2, 288.1], [781.4, -193, 288.2], [771.8, -183.7, 287.9], [765, -181.65, 287.3], [759.8, -180.1, 286.7]], GRANITE = '#7f7461';
const level = x => { for (let i = 1; i < WALL.length; i++) { const [a, , p] = WALL[i - 1], [b, , q] = WALL[i]; if (x >= b && x <= a) return p + (q - p) * (a - x) / (a - b); } return -1e3; };
const line = x => { for (let i = 1; i < WALL.length; i++) { const [a, c] = WALL[i - 1], [b, d] = WALL[i]; if (x >= b && x <= a) return c + (d - c) * (a - x) / (a - b); } return -1e3; };
// Stone paving over the whole square, from the wall to the houses; the trees stand in it
export const campoSurface = fill => fill([[819.2, -212.4, 806, -204, 788.2, -193, 781.4, -192.8, 771.8, -183.5, 766.3, -182, 764.5, -190, 766.2, -196, 774.2, -199.3, 785.7, -204.1, 802.8, -211.2, 812, -214.8]], 'slab');
export function planCampoAngustia(W) {
  W.cuts.push({ fine: 5, b: [759.8, -214, 819.2, -180], f: (x, z, h) => z < line(x) - .35 ? Math.max(h, level(x)) : h });
  W.barriers = W.barriers.filter(q => Math.hypot(q.p[0] - 819.2, q.p[1] + 212.6) > .5 || q.k !== 'wall');
  for (let i = 1; i < WALL.length; i++) { const [a, b] = WALL[i - 1], [c, d] = WALL[i], n = Math.ceil(Math.hypot(c - a, d - b) / .4); for (let k = 0; k <= n; k++) W.disc(a + (c - a) * k / n, b + (d - b) * k / n, .3); }
  planTerrace(W, T);
}
export function campoAngustia(B, K, W, c) {
  terrace(B, K, W, c, T); const C = lin(GRANITE, .9), top = ([x, z, y]) => Math.max(y + .45 + .35 * Math.min(1, (819.2 - x) / 15), W.ground(x + .25, z + .5) + .7);
  for (let i = 1; i < WALL.length; i++) { // the face towards the road, the inner face, and a coping that follows the slope
    const [q, p] = [WALL[i - 1], WALL[i]], f = Frame.wall(B, p[0], p[1], q[0], q[1], 0), L = f.length, a = top(p), b = top(q), low = Math.min(p[2], q[2]) - 3.2, N = f.n, back = N.map(v => -v);
    B.quad('ashlar', f.p(0, low, .22), f.p(L, low, .22), f.p(L, b, .22), f.p(0, a, .22), 0, low, L, b, C, N); B.quad('ashlar', f.p(L, low, -.4), f.p(0, low, -.4), f.p(0, a, -.4), f.p(L, b, -.4), 0, low, L, a, C, back);
    for (const [w0, w1, d0, d1, n] of [[.3, .3, 0, .16, N], [-.48, -.48, .16, 0, back], [.3, -.48, .16, .16, [0, 1, 0]], [-.48, .3, 0, 0, [0, -1, 0]]]) { const s = n === back; B.quad('trim', f.p(s ? L + .02 : -.02, (s ? b : a) + (s ? 0 : d0), w0), f.p(s ? -.02 : L + .02, (s ? a : b) + (s ? 0 : d0), w0), f.p(s ? -.02 : L + .02, (s ? a : b) + (s ? .16 : d1), w1), f.p(s ? L + .02 : -.02, (s ? b : a) + (s ? .16 : d1), w1), 0, 0, L, .4, C, n); }
  }
  const e = WALL[0], y = W.ground(e[0], e[1]); const f = new Frame(B, [e[0], y, e[1]], [.848, 0, -.53], [.53, 0, .848]); f.box('trim', -.5, -.3, -.42, .35, top(e) - y + .05, .34, C, 'd'); // low end stone
}
