// Fonte dos Cabalos on Praza das Praterías, from panoramas of 15 October 2026 on Mapillary: a round basin, four horses rearing out of a rock,
// a fluted bowl on a pillar, and a seated woman who holds up a star. The bodies are smooth skins drawn through cross-sections along a curve.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const AT = [105.9, 68.5], STONE = lin('#77705f', .45), DARK = lin('#5b574c', .4), IRON = lin('#1c1e1f');
// Skin through the sections [u, v, w, half width along u, half depth]; f is the frame, steps the rows between two sections
export function loft(B, f, P, c, { m = 'carved', steps = 5, seg = 16 } = {}) {
  const at = (i, k) => P[Math.max(0, Math.min(P.length - 1, i))][k], rows = [], uv = []; let run = 0, last = null;
  const point = (i, t, k) => { const [a, b, d, e] = [at(i - 1, k), at(i, k), at(i + 1, k), at(i + 2, k)]; return b + .5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a))); };
  const S = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < steps + (i === P.length - 2 ? 1 : 0); j++) S.push([0, 1, 2, 3, 4].map(k => point(i, j / steps, k)));
  S.forEach((s, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], T = [0, 1, 2].map(k => b[k] - a[k]), l = Math.hypot(...T) || 1; for (let k = 0; k < 3; k++) T[k] /= l; let X = [1 - T[0] * T[0], -T[0] * T[1], -T[0] * T[2]]; const lx = Math.hypot(...X) || 1; X = X.map(x => x / lx);
    const N = [T[1] * X[2] - T[2] * X[1], T[2] * X[0] - T[0] * X[2], T[0] * X[1] - T[1] * X[0]], A = Math.max(.002, s[3]), D = Math.max(.002, s[4]), row = [], r = []; if (last) run += Math.hypot(s[0] - last[0], s[1] - last[1], s[2] - last[2]); last = s;
    for (let q = 0; q <= seg; q++) { const h = 2 * Math.PI * q / seg, x = Math.cos(h) * A, y = Math.sin(h) * D; row.push(f.p(s[0] + X[0] * x + N[0] * y, s[1] + X[1] * x + N[1] * y, s[2] + X[2] * x + N[2] * y)); r.push([q / seg * 2 * Math.PI * A, run]); } rows.push(row); uv.push(r); });
  B.grid(m, rows, uv, c, true);
}
// Surface of revolution whose radius may change with the angle: R(angle, level) for the given levels
const turned = (B, f, V, R, seg, c, m = 'carved') => { const rows = [], uv = []; for (const v of V) { const row = [], r = []; for (let q = 0; q <= seg; q++) { const h = -2 * Math.PI * q / seg, k = R(h, v); row.push(f.p(Math.cos(h) * k, v, Math.sin(h) * k)); r.push([q / seg * 3, v]); } rows.push(row); uv.push(r); } B.grid(m, rows, uv, c, true); };
export function caballos(B, K, W) {
  const f = new Frame(B, [AT[0], W.ground(...AT) - .1, AT[1]], [1, 0, 0], [0, 0, 1]), old = K.c, c = DARK; W.disc(...AT, 2.7); K.c = c;
  f.lathe('trim', [[3.25, 0], [3.25, .17], [2.82, .18], [2.7, .3], [2.58, .36], [2.48, .5], [2.5, .9], [2.6, 1], [2.69, 1.07], [2.7, 1.2], [2.62, 1.25], [2.32, 1.25], [2.28, 1.15], [2.26, .5]], 0, 0, 0, 48, STONE); f.lathe('glass', [[2.3, .82], [0, .82]], 0, 0, 0, 36, [.045, .05, .04, .9]);
  // Shallow vessel, rock and pillar
  f.lathe('carved', [[.6, .4], [.55, .8], [.7, .95], [1.05, 1.1], [1.28, 1.3], [1.32, 1.42], [1.2, 1.44]], 0, 0, 0, 28, c);
  turned(B, f, [1.36, 1.46, 1.56, 1.66, 1.78, 1.9, 2.02, 2.14, 2.26], (h, v) => { const t = (v - 1.36) / .9, n = Math.sin(h * 5 + v * 9) * .07 + Math.sin(h * 9 - v * 14) * .05 + Math.sin(h * 17 + v * 31) * .025; return (1.2 - .72 * t ** .8) * (1 + n * (1.3 - t)); }, 72, lin('#5f5d57', .5));
  const flute = (V, R, n, d, seg = 96) => turned(B, f, V, (h, v) => R(v) * (1 - d * Math.abs(Math.sin(h * n / 2)) ** .6), seg, c);
  const mix = P => v => { let i = 0; while (i < P.length - 2 && v > P[i + 1][1]) i++; const [a, b] = [P[i], P[i + 1]], t = Math.max(0, Math.min(1, (v - a[1]) / (b[1] - a[1]))), s = t * t * (3 - 2 * t); return a[0] + (b[0] - a[0]) * s; };
  flute([2.1, 2.6, 3.1, 3.3], () => .4, 16, .08); f.lathe('carved', [[.42, 3.28], [.56, 3.36], [.6, 3.44], [.52, 3.5], [.52, 3.66], [.6, 3.72], [.58, 3.8], [.4, 3.84]], 0, 0, 0, 24, c); for (let i = 0; i < 12; i++) { const h = Math.PI * i / 6; K.ball(f, Math.cos(h) * .53, 3.58, Math.sin(h) * .53, .05, 6); }
  const cup = mix([[.44, 3.84], [.5, 4.3], [.66, 4.62], [.95, 4.84]]); flute([3.84, 4, 4.15, 4.3, 4.42, 4.54, 4.64, 4.74, 4.84], cup, 24, .09, 144); f.lathe('carved', [[.9, 4.82], [1.02, 4.88], [1.05, 4.98], [1, 5.05], [.82, 5.08], [.78, 5.18], [.72, 5.22], [0, 5.22]], 0, 0, 0, 32, c);
  // Horses, one to each side
  for (let i = 0; i < 4; i++) { const g = f.turn(-.06 + i * Math.PI / 2), part = (P, o) => loft(B, g, P, c, o);
    part([[0, 1.5, .25, .26, .24], [0, 1.78, .5, .36, .4], [0, 2.1, .8, .37, .42], [0, 2.38, .97, .32, .36], [0, 2.65, 1.03, .225, .29], [0, 2.9, 1.03, .155, .235], [0, 3.1, 1.06, .115, .175], [0, 3.22, 1.12, .05, .08], [0, 3.25, 1.14, .005, .01]], { seg: 20 });
    part([[0, 3.2, .98, .02, .02], [0, 3.19, 1.05, .1, .11], [0, 3.13, 1.17, .125, .165], [0, 3.05, 1.32, .11, .145], [0, 2.97, 1.48, .078, .1], [0, 2.9, 1.61, .066, .078], [0, 2.85, 1.7, .064, .07], [0, 2.82, 1.76, .045, .045], [0, 2.81, 1.78, .005, .005]], { seg: 18 }); part([[0, 2.96, 1.2, .07, .07], [0, 2.86, 1.37, .055, .045], [0, 2.77, 1.53, .042, .032], [0, 2.72, 1.63, .036, .028], [0, 2.71, 1.67, .004, .004]], { seg: 12 });
    for (const s of [-1, 1]) { K.ball(g, s * .108, 3.1, 1.24, .03, 7); K.rod(g, [s * .1, 3.155, 1.18], [s * .1, 3.14, 1.31], .02, 'carved', 6); K.ball(g, s * .05, 2.885, 1.71, .024, 6); K.ball(g, s * .1, 2.99, 1.19, .07, 8, 1.2); part([[s * .07, 3.2, 1.06, .045, .03], [s * .085, 3.3, 1.05, .035, .025], [s * .09, 3.39, 1.07, .004, .004]], { seg: 8, steps: 3 });
      const k = (i + (s > 0)) % 2; part(k ? [[s * .2, 2.02, .95, .1, .16], [s * .26, 2.05, 1.2, .13, .155], [s * .27, 2.06, 1.42, .09, .105], [s * .27, 2, 1.56, .078, .085], [s * .26, 1.85, 1.55, .055, .06], [s * .25, 1.68, 1.46, .047, .05], [s * .25, 1.58, 1.45, .06, .06], [s * .25, 1.5, 1.51, .072, .08], [s * .25, 1.47, 1.53, .01, .01]] : [[s * .2, 2, .95, .1, .16], [s * .26, 1.98, 1.18, .13, .15], [s * .27, 1.9, 1.36, .092, .105], [s * .27, 1.78, 1.45, .08, .085], [s * .26, 1.62, 1.4, .055, .058], [s * .25, 1.48, 1.32, .048, .05], [s * .25, 1.42, 1.34, .07, .075], [s * .25, 1.38, 1.36, .01, .01]], { seg: 12 });
      part([[s * .16, 2.3, 1.02, .02, .05], [s * .2, 2.15, 1.1, .1, .14], [s * .18, 1.98, 1.06, .02, .05]], { seg: 10 }); }
    // Locks of the mane on both sides of the neck
    for (let k = 0; k < 13; k++) { const t = k / 12, v = 3.24 - t * .86, w = .97 - Math.sin(t * 1.5) * .25, q = Math.sin(k * 2.7) * .03; for (const s of [-1, 1]) part([[0, v, w - .02, .03, .035], [s * .09, v - .03, w - .01 + q, .035, .04], [s * .165, v - .13, w + .03 + q, .028, .035], [s * (.2 + t * .05), v - .25, w + .01 - q, .004, .006]], { seg: 7, steps: 3 }); K.ball(g, 0, v, w - .03, .06, 7); }
    for (const s of [-1, 1]) part([[s * .03, 3.24, 1.08, .025, .025], [s * .05, 3.2, 1.19, .03, .02], [s * .03, 3.14, 1.27, .004, .004]], { seg: 6, steps: 3 });
    K.rod(g, [0, 2.79, 1.6], [0, 2.77, 1.84], .016, 'iron', 6, IRON);
  }
  // Carved block on the bowl: panels, garlands and heads of children at the corners
  const h = f.turn(Math.PI), body = (P, o) => loft(B, h, P, c, o); h.box('carved', -.44, 5.2, -.5, .44, 5.34, .4, c, ''); h.box('carved', -.38, 5.34, -.44, .38, 5.92, .32, c, ''); h.box('carved', -.46, 5.9, -.52, .46, 6.02, .4, c, '');
  for (let i = 0; i < 4; i++) { const g = h.turn(i * Math.PI / 2), w = i === 0 ? .33 : i === 2 ? .45 : .39; for (const s of [-1, 1]) { K.ball(g, s * .36, 5.5, w, .1, 9, 1.1); K.ball(g, s * .36, 5.33, w + .02, .12, 9); } for (let k = 0; k <= 8; k++) { const t = k / 8 - .5; K.ball(g, t * .6, 5.42 + t * t * .6, w + .03, .055, 6); } if (i) { g.box('carved', -.24, 5.62, w - .1, .24, 5.66, w + .02, c, ''); g.box('carved', -.24, 5.82, w - .1, .24, 5.86, w + .02, c, ''); } }
  // Seated woman: mantle from the shoulders to the seat, skirt over the knees, one arm raised to the star
  body([[0, 5.98, -.14, .33, .3], [0, 6.3, -.1, .3, .25], [0, 6.62, -.03, .265, .2], [0, 6.9, .04, .285, .17], [0, 7.04, .07, .2, .135], [0, 7.12, .09, .085, .08], [0, 7.2, .11, .07, .07]], { seg: 20 }); K.ball(h, 0, 7.31, .14, .125, 12, 1.25); K.ball(h, 0, 7.35, .05, .13, 10); K.ball(h, 0, 7.3, -.06, .075, 8); K.ball(h, 0, 7.29, .262, .018, 5, 1.4);
  for (const s of [-1, 1]) { body([[s * .15, 6.08, -.1, .17, .17], [s * .16, 6.14, .2, .165, .16], [s * .16, 6.08, .44, .14, .15], [s * .15, 5.8, .54, .12, .13], [s * .14, 5.45, .52, .13, .13], [s * .14, 5.26, .55, .1, .1], [s * .14, 5.22, .66, .06, .04]], { seg: 14 }); }
  body([[0, 6.16, .1, .26, .1], [0, 6.1, .42, .28, .09], [0, 5.75, .57, .26, .07], [0, 5.3, .5, .3, .09], [0, 5.24, .5, .3, .05]], { seg: 18 }); for (let k = 0; k < 9; k++) { const u = -.24 + k * .06; K.rod(h, [u, 6.02, .52], [u * 1.15, 5.3, .58], .022, 'carved', 6); } for (let k = 0; k < 8; k++) { const t = k / 7; K.rod(h, [.26 - t * .5, 6.95, .02 + Math.sin(t * 3) * .17], [-.3 + t * .1, 6.1 + t * .05, -.02 + t * .2], .02, 'carved', 6); K.rod(h, [-.22 + t * .44, 6.95, -.12], [-.28 + t * .56, 6, -.42], .024, 'carved', 6); }
  body([[.24, 6.93, .04, .07, .08], [.32, 7.02, .24, .085, .085], [.26, 7.2, .42, .06, .065], [.14, 7.42, .52, .045, .045], [.09, 7.52, .54, .045, .045], [.07, 7.6, .55, .004, .004]], { seg: 12 }); body([[.27, 7, .1, .03, .1], [.31, 6.75, .16, .045, .17], [.3, 6.45, .08, .04, .13], [.27, 6.15, .02, .01, .05]], { seg: 10 });
  body([[-.24, 6.93, .04, .07, .08], [-.34, 6.7, .06, .08, .085], [-.34, 6.48, .2, .06, .065], [-.24, 6.34, .38, .045, .045], [-.18, 6.3, .46, .04, .03], [-.16, 6.29, .5, .004, .004]], { seg: 12 });
  K.rod(h, [.08, 6.3, .5], [.08, 8.35, .57], .028, 'carved', 7); K.ball(h, .08, 8.52, .58, .11, 9); for (let i = 0; i < 22; i++) { const y = 1 - 2 * (i + .5) / 22, r = Math.sqrt(1 - y * y), a = i * 2.39996, l = i % 2 ? .24 : .34; loft(B, h, [[.08, 8.52, .58, .035, .035], [.08 + Math.cos(a) * r * l, 8.52 + y * l, .58 + Math.sin(a) * r * l, .004, .004]], c, { seg: 5, steps: 1, m: 'metal' }); }
  K.c = old;
}
