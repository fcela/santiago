// Rúa do Pombal as rebuilt in 2025, from a photograph on Wikimedia Commons: smooth roadway with a 30 zone, broad granite pavement on the side of the houses,
// and on the side of the Alameda a stone wall with a hedge that holds back the bank.
import * as THREE from 'three/webgpu';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = lin('#8f8a78', .5), HEDGE = lin('#3c5427', .3), PAINT = lin('#d9d8d2'), CREAM = lin('#c9c1ab'), WOOD = lin('#c2ab84'), DARK = lin('#26282a');
// The street is measured along its middle line on the map: s from the upper end, u to the side of the Alameda
const X = -211, Z = 245, LEN = 184, D = [-.531, -.847], N = [-.847, .531], WALL = 4.7, HOUSES = -6, EDGE = 6.7;
const at = (s, u) => [X + D[0] * s + N[0] * u, Z + D[1] * s + N[1] * u], along = (x, z) => [(x - X) * D[0] + (z - Z) * D[1], (x - X) * N[0] + (z - Z) * N[1]];
const share = s => Math.max(0, Math.min(1, s / 36, (LEN - s) / 30));
// Ground of the street: level from the houses to the wall, with a fall of 2 in 100; the survey behind the terrain has points 5 m apart and turns the wall into a slope
export function cutPombal(W) {
  const a = at(0, 0), b = at(LEN, 0); W.cuts.push({ b: [Math.min(a[0], b[0]) - 8, Math.min(a[1], b[1]) - 8, Math.max(a[0], b[0]) + 8, Math.max(a[1], b[1]) + 8], f(x, z, h) { const [s, u] = along(x, z), k = share(s); if (k <= 0 || u < HOUSES || u > EDGE) return h; const low = W.survey(...at(s, HOUSES)) + (u - HOUSES) * .02; return h + (low - h) * k; } });
  for (let s = 6; s < LEN - 8; s += .35) for (const u of [WALL + .2, WALL + .7, WALL + 1.2, WALL + 1.8, WALL + 2.4, WALL + 3]) W.disc(...at(s, u), .3);
}
// Surfaces, painted before the ground is built: pavement up to the houses, roadway moved towards the wall
export function pavePombal(r, line) { const p = r.p.slice(); for (let i = 0; i < p.length; i += 2) { const j = Math.min(i, p.length - 4), dx = p[j + 2] - p[j], dz = p[j + 3] - p[j + 1], l = Math.hypot(dx, dz) || 1; p[i] += dz / l * .8; p[i + 1] -= dx / l * .8; } line(r.p, 12.4, 'slab'); line(p, 6.2, 'asphalt'); }
export function pombal(B, K, W, c) {
  const y = (s, u) => W.ground(...at(s, u)), P = (s, u, v = 0) => { const [x, z] = at(s, u); return [x, y(s, u) + v, z]; }, face = [-N[0], 0, -N[1]], up = [0, 1, 0];
  const crest = s => { const low = y(s, WALL - .1), high = W.survey(...at(s, 6.3)); return [low, Math.max(low + .5, Math.min(low + 2.4, high - .7)), Math.max(low + 1.2, high + .55)]; };
  // Wall in lengths of 2 m, hedge above it; a sum of sines gives the uneven outline of the clipped plants
  const rough = s => Math.sin(s * 1.7) * .09 + Math.sin(s * .63 + 1) * .1 + Math.sin(s * 4.1) * .04;
  const unit = n => { const l = Math.hypot(...n); return n.map(v => v / l); }, wob = (t, i) => { const v = Math.sin(Math.round(t * 10) * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (let s = 6; s < LEN - 8; s += 2) { const e = Math.min(LEN - 8, s + 2), [a0, a1, a2] = crest(s), [b0, b1, b2] = crest(e), q = (s, u, h) => { const [x, z] = at(s, u); return [x, h, z]; };
    B.quad('rubble', q(s, WALL, a0 - .4), q(e, WALL, b0 - .4), q(e, WALL + .12, b1), q(s, WALL + .12, a1), s, 0, e, a1 - a0 + .4, STONE, face); B.quad('rubble', q(s, WALL + .12, a1), q(e, WALL + .12, b1), q(e, WALL + 1, b1), q(s, WALL + 1, a1), s, 0, e, .9, STONE, up);
    // Leaves: four rows of small facets, each corner moved a little and each facet of its own green
    for (let t = s; t < e - .01; t += .4) { const m = (p, r, t) => p + (r - p) * (t - s) / 2, V = (t, i) => { const lo = m(a1, b1, t) - .1 - Math.abs(rough(t * 2.1)) * 2.6, hi = m(a2, b2, t) + rough(t); return i < 5 ? q(t, WALL + .02 + wob(t, i) * .2 + i * .03, lo + (hi - lo) * i / 4) : q(t, WALL + [.95, 2.1, 3.7][i - 5], hi - .02 + wob(t, i) * .16 - (i > 6 ? .1 : 0)); };
      for (let i = 0; i < 7; i++) { const g = .75 + wob(t * 3.1, i + 9) * .55, col = [HEDGE[0] * g, HEDGE[1] * g, HEDGE[2] * g, .3], n = wob(t, i + 20) - .5; B.quad('plaster', V(t, i), V(t + .4, i), V(t + .4, i + 1), V(t, i + 1), t, i, t + .4, i + 1, col, unit(i < 4 ? [face[0] + D[0] * n * .9, .25 + n * .5, face[2] + D[1] * n * .9] : [D[0] * n * .6, 1, D[1] * n * .6])); } const [x, z] = at(t, 8.4), [X1, Z1] = at(t + .4, 8.4); B.quad('plaster', V(t + .4, 7), V(t, 7), [x, W.survey(x, z) - .8, z], [X1, W.survey(X1, Z1) - .8, Z1], t, 0, t + .4, 1, HEDGE, unit([N[0], .3, N[1]])); } }
  // Lines on the roadway
  const strip = (s0, s1, u, w, col) => { for (let s = s0; s < s1 - .01; s += 1.25) { const e = Math.min(s1, s + 1.25); B.quad('paint', P(s, u - w / 2, .025), P(e, u - w / 2, .025), P(e, u + w / 2, .025), P(s, u + w / 2, .025), 0, 0, 1, 1, col, up); } };
  strip(10, LEN - 10, .8, .13, PAINT); strip(10, LEN - 10, 3.7, .11, PAINT); strip(10, LEN - 10, -2.22, .32, CREAM);
  // "30" in a ring, read when walking down the street
  for (const s0 of [30, 110]) { const ring = (r0, r1) => { for (let i = 0; i < 28; i++) { const g = (i, r) => { const t = i / 28 * 2 * Math.PI; return P(s0 + Math.sin(t) * r * 1.5, -.7 + Math.cos(t) * r, .025); }; B.quad('paint', g(i, r0), g(i + 1, r0), g(i + 1, r1), g(i, r1), 0, 0, 1, 1, CREAM, up); } }; ring(.95, 1.12);
    // Each stroke: [across, along, across, along] in a box 1 wide and 2 high; to the right is towards the houses
    const digit = (o, S) => { for (const [a, b, d, e] of S) { const q = (x, z) => P(s0 - .95 + z * .95, -.7 - (o + x * .52), .025); B.quad('paint', q(a, b), q(d, b), q(d, e), q(a, e), 0, 0, 1, 1, CREAM, up); } }; digit(-.6, [[0, 0, 1, .3], [0, .85, 1, 1.15], [0, 1.7, 1, 2], [.7, 0, 1, 2]]); digit(.08, [[0, 0, 1, .3], [0, 1.7, 1, 2], [0, 0, .3, 2], [.7, 0, 1, 2]]); }
  // Slatted benches and slender lamp posts along the kerb
  const post = (s, u) => ({ B, p: (a, v, w) => { const [x, z] = at(s + a, u + w); return [x, y(s, u) + v, z]; }, n: [0, 1, 0] });
  for (let s = 24; s < LEN - 20; s += 28) { const f = post(s, -2.75); K.rod(f, [0, 0, 0], [0, 6.2, 0], .065, 'paint', 8, DARK); K.rod(f, [0, 6.1, 0], [0, 6.15, 1.5], .04, 'paint', 6, DARK); K.rod(f, [0, 6.08, .9], [0, 6.12, 1.6], .09, 'paint', 6, DARK); W.disc(...at(s, -2.75), .2);
    const g = post(s + 9, -2.9); for (let i = 0; i < 5; i++) K.rod(g, [-.9, .45, -.2 + i * .1], [.9, .45, -.2 + i * .1], .038, 'paint', 4, WOOD); for (let i = 0; i < 3; i++) K.rod(g, [-.9, .62 + i * .13, .27 + i * .02], [.9, .62 + i * .13, .27 + i * .02], .038, 'paint', 4, WOOD); for (const a of [-.65, .65]) { K.rod(g, [a, 0, -.15], [a, .42, -.15], .03, 'paint', 5, DARK); K.rod(g, [a, 0, .22], [a, .9, .32], .03, 'paint', 5, DARK); } W.disc(...at(s + 8.4, -2.9), .35); W.disc(...at(s + 9.6, -2.9), .35); }
}
