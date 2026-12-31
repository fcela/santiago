// What hangs on the fronts of the old streets: a rainwater pipe at the end of each house and the bundle of cables that runs from house to house under the first floor.
import * as THREE from 'three/webgpu';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, PIPES = ['#3d3f3f', '#4a4038', '#8b8d8a', '#55585a', '#b9b8b2'].map(h => lin(h)), IRON = lin('#2b2d2d'), CABLE = lin('#1b1c1c'), GREY = lin('#8a8a84');
// Round pipe on brackets at u, from v0 to v1; its lowest two metres are cast iron
export function pipe(f, u, v0, v1, id, w = .085) {
  const c = PIPES[id % PIPES.length], m = Math.min(v0 + 2.1, v1 - .5); if (v1 - v0 < 2.6) return;
  f.lathe('iron', [[.056, v0 + .02], [.056, m - .08], [.066, m - .08], [.066, m]], u, 0, w, 7, IRON); f.lathe('paint', [[.043, m], [.043, v1]], u, 0, w, 7, c);
  for (let v = m + 1.4; v < v1 - .3; v += 1.9) f.box('iron', u - .055, v, 0, u + .055, v + .03, w + .05, IRON, '');
}
// Cables from (0, a) to (L, b), held by clips and hanging a little between them; a junction box on some houses
export function cables(f, L, a, b, id) {
  const n = Math.max(1, Math.round(L / 1.7)), h = k => { const x = Math.sin((id % 9973) * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const strand = (dv, w, r, sag, c, s) => { let p = null; for (let i = 0; i < n; i++) { const d = sag * (.4 + h(s + i)); for (let q = i ? 1 : 0; q <= 4; q++) { const t = q / 4, k = (i + t) / n, o = [k * L, a + (b - a) * k + dv - d * 4 * t * (1 - t), w]; if (p) for (const [e, y] of [[r, .5], [-r, -.8]]) { const P = [f.p(p[0], p[1] + e, w - r), f.p(o[0], o[1] + e, w - r), f.p(o[0], o[1], w + r), f.p(p[0], p[1], w + r)]; f.B.quad('iron', ...(e > 0 ? P.reverse() : P), 0, 0, 1, 1, c, [f.n[0] * .7, y, f.n[2] * .7]); } p = o; } } };
  strand(0, .05, .017, .035, CABLE, 1); strand(.055, .045, .011, .06, CABLE, 11); strand(-.05, .045, .009, .1, h(40) < .5 ? GREY : CABLE, 21);
  for (let i = 0; i <= n; i++) { const u = Math.min(L - .03, Math.max(.03, i / n * L)), v = a + (b - a) * u / L; f.box('iron', u - .012, v - .07, 0, u + .012, v + .08, .04, IRON, ''); }
  if (h(50) < .4 && L > 3) { const u = L * (.12 + .1 * h(51)), v = a + (b - a) * u / L; f.box('paint', u, v - .3, 0, u + .2, v - .03, .1, GREY, ''); }
}
