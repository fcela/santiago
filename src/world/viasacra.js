// Vía Sacra, west side: the granite house with the wrought lantern and the walled gate with green planks that closes the yard beside number 1. From two street pictures of February 2019 on Mapillary.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { front, planFronts, row } from './alleruulloa.js';
import { lantern } from './palaces.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e4e2dc', DARK = '#22211f', STONE = lin('#9c8d76', .4), GREEN = '#1f3b36';
const U = [.24, .5, .79], F = { house: { id: 541432351, e: [[177.6, -36.9], [178.1, -46.9]], top: 10, v: [[-2, 10, 'ashlar', STONE]], h: [...row(U, 3.2, 1, 1.9, 'w', WHITE), ...row(U, 6.75, 1, 1.9, 'w', WHITE), [.38, .85, .6, .75, 'B', DARK], [.62, 1.3, .6, .75, 'B', DARK]], b: [] } };
// The gate wall runs from the corner of that house to the corner of number 1
const gate = B => { const a = [178.12, -46.85], b = [178.3, -50.4]; return Frame.wall(B, ...a, ...b, 0); };
export function planViaSacra(W) { planFronts(W, F); const f = gate(null); for (let u = .1; u < f.length; u += .3) { const p = f.p(u, 0, -.25); W.disc(p[0], p[2], .35); } }
export function viaSacra(B, K, W, c) {
  K.c = c; const f = front(B, K, W, c, F.house, 5414), L = f.length;
  // Moulded hoods on the windows, string course, lantern
  for (const v of [5.25, 8.8]) for (const u of U) { f.box('trim', u * L - .68, v, 0, u * L + .68, v + .14, .2, c, ''); f.box('trim', u * L - .6, v - .12, 0, u * L + .6, v, .1, c, ''); } f.box('trim', 0, 6, 0, L, 6.18, .12, c, ''); lantern(f, K, L * .33, 3.1);
  const g = gate(B), M = g.length, ground = u => { const p = g.p(u, 0, .4); return W.ground(p[0], p[2]); }, y0 = Math.min(ground(0), ground(M)), q = g.shift(0, y0, 0), d = ground(1.3) - y0, top = d + 3.05, old = lin('#cfcdc6', 1), a = .62, b = 1.95, h = d + 2.4;
  for (const [u0, u1, v0, v1] of [[0, a, -1, top], [b, M, -1, top], [a, b, h, top]]) q.box('plaster', u0, v0, -.45, u1, v1, 0, old, '');
  for (const [u0, u1, v0, v1] of [[a - .26, a, -.3, h], [b, b + .24, -.3, h], [a - .3, b + .3, h, h + .32]]) q.box('ashlar', u0, v0, -.3, u1, v1, .03, c, '');
  // Two leaves of old planks with a pierced iron rose in each, step, rounded coping with moss
  for (let i = 0, n = 8, w = (b - a) / n; i < n; i++) q.box('paint', a + i * w + .006, d + .02, -.28, a + (i + 1) * w - .006, h, -.22 + (i % 2) * .012, lin(GREEN), ''); q.rect('paint', a, d, b, h, -.285, lin('#0f1413'));
  for (const u of [a + .36, b - .34]) for (let i = 0; i < 8; i++) { const r = i * Math.PI / 4; K.rod(q, [u, d + 1.42, -.195], [u + Math.cos(r) * .1, d + 1.42 + Math.sin(r) * .1, -.195], .014, 'paint', 4, lin('#171818')); } q.box('trim', a - .2, d - .25, -.3, b + .2, d + .03, .12, c, '');
  const N = 7, R = .34; for (let i = 0; i < N; i++) { const s = Math.PI * i / N, t = Math.PI * (i + 1) / N, P = (u, r) => q.p(u, top + Math.sin(r) * R * .95, -.22 + Math.cos(r) * R), n = [0, 1, 2].map(k => g.n[k] * Math.cos((s + t) / 2) + (k === 1 ? Math.sin((s + t) / 2) : 0)); B.quad('rubble', P(0, s), P(M, s), P(M, t), P(0, t), 0, 0, M, .2, lin(i > 1 && i < 5 ? '#55603d' : '#6c6a5c', .8), n); }
  q.box('trim', 0, top - .06, -.56, M, top + .01, .12, c, '');
}
