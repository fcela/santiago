// Small free-standing structures that the map lists among the buildings: glass bus shelters and hórreos, the raised granaries of Galicia.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
const lin = (h, a = .5) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STEEL = lin('#4a4f52'), ROOF = lin('#8f9496'), SLAT = lin('#8a6238'), CLEAR = lin('#b9cfd0', .2), OAK = lin('#6d5a43'), STONE = lin('#968d79'), TILE = lin('#a3583a'), DARK = lin('#1d1a16');
// Rectangle along the longest edge of the outline, centred on it: frame with u along the length, half length and half depth.
function frame(B, b, W) {
  const r = b.r[0], n = r.length / 2; let L = 0, t = [1, 0], x = 0, z = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = r[j * 2] - r[i * 2], dz = r[j * 2 + 1] - r[i * 2 + 1], l = Math.hypot(dx, dz); if (l > L) { L = l; t = [dx / l, dz / l]; } }
  let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < n; i++) { const u = r[i * 2] * t[0] + r[i * 2 + 1] * t[1], w = -r[i * 2] * t[1] + r[i * 2 + 1] * t[0]; a = Math.min(a, u); c = Math.max(c, u); d = Math.min(d, w); e = Math.max(e, w); }
  const u = (a + c) / 2, w = (d + e) / 2; x = u * t[0] - w * t[1]; z = u * t[1] + w * t[0]; return { x, z, t, U: (c - a) / 2, V: (e - d) / 2, y: W.ground(x, z), at: t => new Frame(B, [x, W.ground(x, z), z], [t[0], 0, t[1]], [-t[1], 0, t[0]]) };
}
// Steel frame, glass at the back and at one end, a poster at the other end, a flat roof and a slatted bench; open towards the roadway.
export function shelter(B, b, W) {
  const q = frame(B, b, W), side = s => W.lane(q.x - q.t[1] * 2 * s, q.z + q.t[0] * 2 * s, true)?.d ?? 99, t = side(1) <= side(-1) ? q.t : [-q.t[0], -q.t[1]], f = q.at(t), U = Math.max(1.3, q.U), V = Math.min(.95, Math.max(.65, q.V)), H = 2.42;
  for (const [u, w] of [[-U, -V], [U, -V], [-U, V - .25], [U, V - .25]]) f.box('iron', u - .04, -.3, w - .04, u + .04, H, w + .04, STEEL, 'td');
  f.box('iron', -U - .12, H, -V - .1, U + .12, H + .13, V + .12, ROOF, ''); for (const v of [.22, 2.2]) f.box('iron', -U, v, -V - .02, U, v + .05, -V + .02, STEEL, 'lr');
  const n = Math.max(2, Math.round(2 * U / 1.25)); for (let i = 1; i < n; i++) f.box('iron', -U + 2 * U * i / n - .02, .22, -V - .02, -U + 2 * U * i / n + .02, 2.2, -V + .02, STEEL, 'td');
  f.box('clear', -U + .04, .27, -V - .005, U - .04, 2.2, -V + .005, CLEAR, 'lrtd'); f.box('clear', U - .005, .27, -V + .04, U + .005, 2.2, V - .29, CLEAR, 'fbtd');
  f.box('iron', -U - .07, .3, -V + .06, -U + .07, 2.1, V - .31, STEEL, ''); for (const s of [-1, 1]) f.box('paint', -U + s * .074 - .002, .42, -V + .14, -U + s * .074 + .002, 1.98, V - .39, lin(['#b9b4a4', '#7f97a3', '#b08a5a'][b.id % 3]), 'fbtd');
  for (const w of [0, .11, .22]) f.box('wood', -U + .35, .44, -V + .2 + w, U - .3, .48, -V + .29 + w, SLAT, ''); for (const u of [-U + .6, U - .55]) f.box('iron', u - .025, 0, -V + .22, u + .025, .44, -V + .5, STEEL, 'td');
}
// Granite posts with overhanging slabs that keep mice out, a chamber of wooden slats between granite corners, a gabled tile roof with a cross.
export function horreo(B, b, W, near = true) {
  const q = frame(B, b, W), f = q.at(q.t), U = Math.max(1.2, q.U), V = Math.min(1.1, Math.max(.6, q.V)), n = Math.max(2, Math.round(2 * U / 2.1) + 1), F = .95, T = F + 1.55, G = V * .62;
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const u = -U + .22 + (2 * U - .44) * i / (n - 1), w = s * (V - .2); f.box('ashlar', u - .14, -.4, w - .14, u + .14, F - .3, w + .14, STONE, 'td'); f.box('trim', u - .29, F - .3, w - .29, u + .29, F - .19, w + .29, STONE, ''); }
  f.box('trim', -U - .06, F - .19, -V - .06, U + .06, F, V + .06, STONE, ''); const m = Math.max(1, n - 1);
  for (let i = 0; i <= m; i++) { const u = -U + 2 * U * i / m, w = i % m ? .09 : .16, a = Math.max(-U, u - w), c = Math.min(U, u + w); for (const s of [-1, 1]) f.box('ashlar', a, F, s > 0 ? V - .2 : -V, c, T, s > 0 ? V : -V + .2, STONE, 'td'); }
  f.box('trim', -U, T - .14, -V - .02, U, T, V + .02, STONE, 'lr'); f.box('wood', -U + .1, F, -V + .09, U - .1, T - .1, V - .09, DARK, 'lrtd');
  if (near) for (let i = 0; i < m; i++) { const a = -U + 2 * U * i / m + .16, c = -U + 2 * U * (i + 1) / m - .16, k = Math.floor((c - a) / .115); for (let j = 0; j < k; j++) for (const s of [-1, 1]) { const u = a + (c - a) * (j + .5) / k, w = s * (V - .05); f.box('wood', u - .043, F + .02, w - .025, u + .043, T - .14, w + .025, OAK, s > 0 ? 'btd' : 'ftd'); } }
  for (const s of [-1, 1]) { const u = s * U, P = [f.p(u, F, V), f.p(u, F, -V), f.p(u, T, -V), f.p(u, T + G, 0), f.p(u, T, V)], uv = [[0, 0], [2 * V, 0], [2 * V, T - F], [V, T - F + G], [0, T - F]]; if (s < 0) { P.reverse(); uv.reverse(); } B.poly('ashlar', P, uv, STONE); }
  f.box('wood', U, F + .12, -.33, U + .03, F + 1.3, .33, OAK, 'l'); const o = .26, k = G / V, e = T - o * k + .05, w = V + o, A = U + .22, R = T + G + .05, S = Math.hypot(w, R - e);
  for (const s of [-1, 1]) { const g = u => u * s, at = (u, v, h) => f.p(g(u), v, h * s); B.quad('roof', at(-A, e, w), at(A, e, w), at(A, R, 0), at(-A, R, 0), 0, 0, 2 * A, S, TILE); B.quad('wood', at(A, e - .05, w), at(-A, e - .05, w), at(-A, R - .05, 0), at(A, R - .05, 0), 0, 0, 2 * A, S, OAK); B.quad('roof', at(-A, e - .06, w), at(A, e - .06, w), at(A, e, w), at(-A, e, w), 0, 0, 2 * A, .06, TILE); }
  for (const s of [-1, 1]) for (const h of [-1, 1]) { const u = s * A, P = [f.p(u, e - .06, h * w), f.p(u, e, h * w), f.p(u, R, 0), f.p(u, R - .06, 0)]; if (s * h < 0) P.reverse(); B.poly('roof', P, [[0, 0], [0, .06], [S, .06], [S, 0]], TILE); }
  const y = R - .03; f.box('trim', U - .1, y, -.1, U + .1, y + .16, .1, STONE, 'd'); f.box('trim', U - .035, y + .16, -.035, U + .035, y + .62, .035, STONE, 'd'); f.box('trim', U - .035, y + .38, -.15, U + .035, y + .45, .15, STONE, ''); f.box('trim', -U - .1, y, -.1, -U + .1, y + .16, .1, STONE, 'd'); f.lathe('trim', [[.07, y + .16], [.09, y + .26], [.03, y + .42], [0, y + .5]], -U, 0, 0, 8, STONE);
}
